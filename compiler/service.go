package compiler

import (
	"context"
	"maps"
	"slices"

	"golang.org/x/tools/go/packages"
)

// CompileService owns the v2 compiler pipeline.
type CompileService struct {
	requestOwner  *CompileRequestOwner
	graphOwner    *PackageGraphOwner
	semanticOwner *SemanticModelOwner
	loweringOwner *LoweringOwner
	emitterOwner  *TypeScriptEmitOwner
	cacheOwner    *CompilerCacheOwner
	runtimeOwner  *RuntimeContractOwner
	overrideOwner *OverrideRegistryOwner
	parityOwner   *OverrideParityVerifier
}

// NewCompileService creates a compile service with every pipeline owner.
func NewCompileService(overrideDirs ...string) *CompileService {
	overrideOwner := NewOverrideRegistryOwner(overrideDirs...)
	runtimeOwner := NewRuntimeContractOwner()
	return &CompileService{
		requestOwner:  NewCompileRequestOwner(),
		graphOwner:    NewPackageGraphOwner(overrideOwner),
		semanticOwner: NewSemanticModelOwner(overrideOwner),
		loweringOwner: NewLoweringOwner(runtimeOwner),
		emitterOwner:  NewTypeScriptEmitOwner(runtimeOwner),
		cacheOwner:    NewCompilerCacheOwner(),
		runtimeOwner:  runtimeOwner,
		overrideOwner: overrideOwner,
		parityOwner:   NewOverrideParityVerifier(),
	}
}

// NewRequest builds a compile request from a Config and package patterns.
func (s *CompileService) NewRequest(cfg Config, patterns []string) *CompileRequest {
	return s.requestOwner.NewRequest(cfg, patterns)
}

// LoadTestGraph loads the package test graph for one compile request.
func (s *CompileService) LoadTestGraph(ctx context.Context, req *CompileRequest) (*PackageTestGraph, []Diagnostic) {
	return s.graphOwner.LoadTestGraph(ctx, req)
}

// CompileGraphToMemory runs semantic analysis, lowering, and in-memory
// TypeScript emission for an already-loaded package graph.
func (s *CompileService) CompileGraphToMemory(
	ctx context.Context,
	graph *PackageGraph,
	loweringOpts LoweringOptions,
) (map[string]string, *LoweredProgram, []Diagnostic) {
	// Build the semantic model for the loaded package graph.
	model, diagnostics := s.semanticOwner.Build(ctx, graph, SemanticBuildOptions{})
	if diagnosticsHaveErrors(diagnostics) {
		return nil, nil, diagnostics
	}

	// Lower the semantic model into a TypeScript-ready program.
	program, loweringDiagnostics := s.loweringOwner.Build(ctx, model, loweringOpts)
	diagnostics = append(diagnostics, loweringDiagnostics...)
	if diagnosticsHaveErrors(diagnostics) {
		return nil, program, diagnostics
	}

	// Emit the lowered program to in-memory TypeScript files.
	files, emitDiagnostics := s.emitterOwner.EmitToMemory(ctx, program)
	diagnostics = append(diagnostics, emitDiagnostics...)
	return files, program, diagnostics
}

// Compile runs one request through the v2 pipeline.
func (s *CompileService) Compile(ctx context.Context, req *CompileRequest) (*CompilationResult, error) {
	if err := ctx.Err(); err != nil {
		return nil, err
	}

	result := &CompilationResult{}
	if req != nil {
		result.OriginalPackages = slices.Clone(req.Patterns)
	}

	diagnostics := s.requestOwner.Validate(req)
	if diagnosticsHaveErrors(diagnostics) {
		result.Diagnostics = diagnostics
		return result, NewCompileError(diagnostics)
	}
	if !slices.Equal(s.overrideOwner.overrideDirs, req.OverrideDirs) {
		return NewCompileService(req.OverrideDirs...).Compile(ctx, req)
	}
	defer s.cacheOwner.Trim(req)

	graph, graphDiagnostics := s.graphOwner.LoadIdentity(ctx, req)
	diagnostics = append(diagnostics, graphDiagnostics...)
	if graph != nil {
		result.OriginalPackages = slices.Clone(graph.RequestedPackagePaths)
		result.InitPlan = BuildPackageInitPlan(graph)
	}
	if diagnosticsHaveErrors(diagnostics) {
		result.Diagnostics = diagnostics
		return result, NewCompileError(diagnostics)
	}

	overridePlan, overrideDiagnostics := s.overrideOwner.CopyPlan(ctx, req, graph)
	diagnostics = append(diagnostics, overrideDiagnostics...)
	if diagnosticsHaveErrors(diagnostics) {
		result.Diagnostics = diagnostics
		return result, NewCompileError(diagnostics)
	}
	sources := s.cacheOwner.Entries(req, graph, overridePlan)

	// The program key covers every input of the override parity check, so a
	// program stored after a verified compile replays without the full check.
	// An async report needs the analysis, so it does not replay the program.
	programReplayTried := req.ReportAsync
	if req.DependencyMode == DependencyModeAll && !programReplayTried {
		if cached, ok := s.cacheOwner.ReplayProgram(ctx, req, sources); ok {
			cached.OriginalPackages = slices.Clone(result.OriginalPackages)
			cached.InitPlan = result.InitPlan
			cached.Diagnostics = diagnostics
			return cached, nil
		}
		programReplayTried = true
	}

	overrideFacts, factsDiagnostics := s.overrideOwner.Facts(ctx)
	diagnostics = append(diagnostics, factsDiagnostics...)
	if diagnosticsHaveErrors(diagnostics) {
		result.Diagnostics = diagnostics
		return result, NewCompileError(diagnostics)
	}
	overrideFacts = graph.overrideFacts(overrideFacts)

	// A package with a stored body summary checks without bodies. When its
	// summary does not apply, or its artifact misses so it must be lowered,
	// the program is checked again with that package's bodies. An async
	// report needs the causes the body walk finds, so it checks every body.
	summaries := make(map[string][]byte)
	if !req.ReportAsync {
		summaries = s.cacheOwner.Summaries(req, sources)
	}

	// The semantic build extracts a summary for each generated package
	// without one.
	summarize := make(map[string]bool)
	for _, entry := range sources.packages {
		if entry.kind == compilerCacheEntryGenerated && summaries[entry.packagePath] == nil {
			summarize[entry.packagePath] = true
		}
	}

	// A program built with dead code elimination keeps only reachable code.
	// The protobuf binding runtime is an override package, so the methods it
	// calls on bound messages are among the override roots.
	eliminateDeadCode := req.EliminateDeadCode && wholeProgramBuild(req, graph)
	var deadCodeRoots deadCodeRoots
	if eliminateDeadCode {
		deadCodeRoots = overrideDeadCodeRoots(overrideFacts, graph)
		deadCodeRoots.functions = req.DeferredFunctions
		deadCodeRoots.addTestPackages(req, graph)
	}

	// Each pass checks the program, then builds and lowers it.
	checkDiagnostics := diagnostics
	var semanticModel *SemanticModel
	var artifactEntries []compilerCacheEntry
	var replayed map[string]bool
	var trimTypeInfo bool
	for {
		diagnostics = slices.Clone(checkDiagnostics)
		bodiless := make(map[string]bool, len(summaries))
		for pkgPath := range summaries {
			bodiless[pkgPath] = true
		}
		diagnostics = append(diagnostics, s.graphOwner.Check(ctx, graph, bodiless)...)
		if diagnosticsHaveErrors(diagnostics) {
			result.Diagnostics = diagnostics
			return result, NewCompileError(diagnostics)
		}
		diagnostics = append(diagnostics, s.parityOwner.Verify(ctx, graph, overrideFacts)...)
		if diagnosticsHaveErrors(diagnostics) {
			result.Diagnostics = diagnostics
			return result, NewCompileError(diagnostics)
		}
		if !programReplayTried {
			if cached, ok := s.cacheOwner.ReplayProgram(ctx, req, sources); ok {
				cached.OriginalPackages = slices.Clone(result.OriginalPackages)
				cached.Diagnostics = diagnostics
				return cached, nil
			}
			programReplayTried = true
		}

		var semanticDiagnostics []Diagnostic
		semanticModel, semanticDiagnostics = s.semanticOwner.Build(ctx, graph, SemanticBuildOptions{
			DeferredFunctions: req.DeferredFunctions,
			Summaries:         summaries,
			Summarize:         summarize,
			WholeProgram:      wholeProgramBuild(req, graph),
			ReportAsync:       req.ReportAsync,
			EliminateDeadCode: eliminateDeadCode,
		})
		diagnostics = append(diagnostics, semanticDiagnostics...)
		if diagnosticsHaveErrors(diagnostics) {
			result.Diagnostics = diagnostics
			return result, NewCompileError(diagnostics)
		}
		semanticModel.runtimePackageNames = sharedPackageNames(graph)
		if len(semanticModel.staleSummaries) != 0 {
			for _, pkgPath := range semanticModel.staleSummaries {
				delete(summaries, pkgPath)
				summarize[pkgPath] = true
			}
			// The next pass builds a new model; free this one first.
			semanticModel = nil
			continue
		}

		if eliminateDeadCode {
			semanticModel.liveCode = collectLiveCode(semanticModel, deadCodeRoots)
		}

		// Packages whose closure sources and closure facts are unchanged,
		// and whose reachability answers hold, replay from the cache; only
		// the rest are lowered and emitted.
		trimTypeInfo = !packageGraphContainsPackage(graph, "reflect")
		artifactEntries = s.cacheOwner.ArtifactEntries(graph, sources, semanticModel, trimTypeInfo)
		replayed, artifactEntries = s.cacheOwner.ReplayGenerated(ctx, req, artifactEntries, semanticModel)
		var unreplayed bool
		for pkgPath := range summaries {
			if !replayed[pkgPath] {
				delete(summaries, pkgPath)
				summarize[pkgPath] = true
				unreplayed = true
			}
		}
		if !unreplayed {
			break
		}
		semanticModel = nil
	}

	// Only the lowered packages' syntax is read from here on, and only
	// until lowering ends.
	graph.ReleaseSyntax(func(pkg *packages.Package) bool {
		node := graph.NodesByPackagePath[pkg.PkgPath]
		return node != nil && !node.OverrideCandidate && graph.packagesByPath[pkg.PkgPath] == pkg
	})
	loweredProgram, loweringDiagnostics := s.loweringOwner.Build(ctx, semanticModel, LoweringOptions{
		SourceRoot:                protobufTypeScriptBindingRoot(req.Dir),
		DisplayRoot:               req.Dir,
		ProtobufTypeScriptBinding: req.ProtobufTypeScriptBinding,
		AdditionalBindingRoots:    slices.Clone(req.AdditionalBindingRoots),
		TrimTypeInfo:              trimTypeInfo,
		SkipPackages:              replayed,
		ExternalEmbeds:            req.ExternalEmbeds,
	})
	diagnostics = append(diagnostics, loweringDiagnostics...)
	if diagnosticsHaveErrors(diagnostics) {
		result.Diagnostics = diagnostics
		return result, NewCompileError(diagnostics)
	}

	// The lowered program holds what emit needs, so the syntax and the
	// model are freed before the output is rendered.
	graph.ReleaseSyntax(nil)
	asyncReport, bodySummaries := semanticModel.asyncReport, semanticModel.summaries
	semanticModel = nil

	// Each package is stored in the cache as it is written.
	generated := s.cacheOwner.StoreGenerated(req, artifactEntries)
	compiledPackages, writeDiagnostics := s.emitterOwner.Emit(ctx, req, loweredProgram, generated.store)
	diagnostics = append(diagnostics, writeDiagnostics...)
	if diagnosticsHaveErrors(diagnostics) {
		result.Diagnostics = diagnostics
		return result, NewCompileError(diagnostics)
	}
	result.CompiledPackages = append(result.CompiledPackages, compiledPackages...)
	result.AsyncReport = asyncReport.relativeTo(req.Dir)
	result.CompiledPackages = slices.AppendSeq(result.CompiledPackages, maps.Keys(replayed))
	slices.Sort(result.CompiledPackages)
	artifactEntries = generated.entries

	copiedPackages, copyDiagnostics := s.overrideOwner.CopyPackages(ctx, req, overridePlan)
	result.CopiedPackages = append(result.CopiedPackages, copiedPackages...)
	diagnostics = append(diagnostics, copyDiagnostics...)
	if diagnosticsHaveErrors(diagnostics) {
		result.Diagnostics = diagnostics
		return result, NewCompileError(diagnostics)
	}
	s.cacheOwner.StoreCopied(req, artifactEntries, overridePlan)
	s.cacheOwner.StoreProgram(req, sources, artifactEntries)
	s.cacheOwner.StoreSummaries(req, sources, bodySummaries)

	result.Diagnostics = diagnostics
	return result, nil
}
