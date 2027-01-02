<div align="center">
  <h3>GoScript: a Go to TypeScript compiler</h3>

  <p>
    Run your Go code anywhere TypeScript runs: in the browser, Node, and Bun.
  </p>

  <div align="center">
    <img src="./docs/assets/readme-transpile-demo.svg?cachebuster=4" alt="GoScript side-by-side Go source and generated TypeScript output showing a channel send, goroutine scheduling, and awaited channel receive." />
  </div>

  <p>
    <a href="https://pkg.go.dev/github.com/s4wave/goscript"><img src="https://pkg.go.dev/badge/github.com/s4wave/goscript.svg" alt="Go Reference" /></a>
    <a href="https://deepwiki.com/s4wave/goscript"><img src="https://img.shields.io/badge/DeepWiki-Ask-blue" alt="Ask DeepWiki" /></a>
  </p>

</div>

GoScript compiles Go packages into readable TypeScript modules. You write
ordinary Go with its standard library, third-party packages, and concurrency,
and run the result in a web browser, Node, or Bun. Goroutines, channels,
`select`, `defer`, pointers, and struct copies behave as they do in Go. The
generated files are plain TypeScript that you can import, bundle, and step
through in a debugger.

```bash
go install github.com/s4wave/goscript/cmd/goscript@latest
goscript compile --package . --output ./output
```

## Why GoScript

With GoScript, you keep Go's standard library, package ecosystem, simple
modules, and concurrency without shipping a WebAssembly runtime. The compiled
output is plain TypeScript, a fraction of the size of the same Go program
compiled to WebAssembly:

| Program                              | GoScript | Go WebAssembly | Smaller by |
| ------------------------------------ | -------: | -------------: | ---------: |
| Hello world with `fmt`               |    47 KB |         543 KB |        12x |
| `encoding/json`, `sort`, `strings`   |    71 KB |         904 KB |        13x |
| Spacewave browser core, with go-git  |   3.7 MB |        14.4 MB |         4x |

Sizes are Brotli-compressed. GoScript output is bundled with Bun and minified
with oxc. The WebAssembly builds use Go 1.27.1 with
`-trimpath -ldflags='-s -w'` and exclude the 17 KB `wasm_exec.js` loader.

Blocking Go functions compile to standard JavaScript `async` functions.
TypeScript callers await them directly, and a blocking `js.FuncOf` callback
returns a `Promise`. Goroutines run as async tasks on the JavaScript event loop
alongside the rest of the page.

Generated code uses the JavaScript engine's garbage collector and JIT. Because
Go values compile to ordinary JavaScript objects, the engine optimizes hot
paths and reclaims dropped values. A Go WebAssembly build runs its own
collector inside linear memory, which grows but never shrinks, so the page
keeps its peak heap until reload.

Use GoScript when Go is your source of truth and part of your product runs in
JavaScript or TypeScript: shared validation and domain logic, TypeScript
libraries published from Go packages, or a Go application running in the
browser without a rewrite.

[Spacewave](https://github.com/s4wave/spacewave), a large Go and TypeScript
application framework, compiles its browser core with GoScript, including
`go-git` and the `go-mysql-server` SQL engine, and runs its core package tests
through `goscript test` in CI.

[GopherJS](https://github.com/gopherjs/gopherjs) also compiles Go to JavaScript
and ships its own goroutine scheduler. GoScript emits readable TypeScript
modules and maps goroutines onto JavaScript `async` functions.

## Install

GoScript requires the Go toolchain. Install the CLI with Go:

```bash
go install github.com/s4wave/goscript/cmd/goscript@latest
```

Or add it to a JavaScript project. The npm package invokes the same compiler
through your local Go toolchain and exposes the TypeScript API:

```bash
bun add -d goscript
```

[Bun](https://bun.sh) runs generated TypeScript directly. For Node and
browsers, use a bundler that resolves `tsconfig.json` paths, such as Bun, Vite,
or esbuild.

## Quick start

Create a small Go module and `main.go`:

```bash
mkdir hello && cd hello
go mod init example.com/hello
```

```go
// main.go
package main

import "fmt"

type Greeter struct{ Name string }

func (g Greeter) Greet() string { return "Hello, " + g.Name + "!" }

func main() {
	ch := make(chan string)
	go func() { ch <- Greeter{Name: "GoScript"}.Greet() }()
	fmt.Println(<-ch)
}
```

Compile the package. GoScript also emits the packages it imports, here `fmt`,
so the output runs on its own:

```bash
goscript compile --package . --output ./output
```

Map `@goscript/*` imports to the generated directory in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": { "@goscript/*": ["./output/@goscript/*"] }
  }
}
```

Run the generated program with Bun:

```bash
$ bun run output/@goscript/example.com/hello/main.gs.ts
Hello, GoScript!
```

Each Go package becomes a directory under `output/@goscript/` named after its
import path, with one `.gs.ts` file per Go file and an `index.ts` that exports
the package. A `package main` runs directly. Any other package is a standard
TypeScript module you can import:

```ts
import { NewUser } from '@goscript/example.com/my/module/index.js'
```

See [docs/typescript.md](./docs/typescript.md) for the full `tsconfig.json`
setup for typechecking and bundling generated code.

## Usage

### Compile packages

```bash
goscript compile --package ./pkg/... --output ./output
```

`--package` accepts any Go package pattern and can be repeated. By default,
GoScript compiles the requested packages and every package they import. Pass
`--skip-dependencies` to emit only the requested packages and the runtime when
you compile dependencies separately.

See [docs/cli.md](./docs/cli.md) for every CLI option, including build tags,
dead-code elimination, deferred package loading, and host-source builds.

### Run Go tests

`goscript test` compiles your package's Go tests to TypeScript and runs them in
Bun, or in Chromium with `--browser`. Its output matches `go test`:

```bash
goscript test --tags goscript ./...
```

### Compile from TypeScript

```ts
import { compile } from 'goscript'

await compile({
  pkg: '.',
  output: './output',
  dir: process.cwd(),
})
```

### Compile from Go

```go
comp, err := compiler.NewCompiler(&compiler.Config{
	Dir:        ".",
	OutputPath: "./output",
}, nil, nil)
if err != nil {
	return err
}
_, err = comp.CompilePackages(ctx, ".")
```

### Compile in the browser

`github.com/s4wave/goscript/compiler/wasm` builds to WebAssembly so you can
compile a single self-contained Go file to TypeScript directly in a web page,
as the [website playground](./website) does:

```go
ts, err := wasm.CompileSource(src, "main")
```

## Features

- **Go language.** Structs, interfaces, generics, closures, slices, maps, and
  value copies.
- **Pointers.** `&x`, pointers to pointers, and pointer receivers work as in
  Go.
- **Concurrency.** Goroutines, channels, `select`, `sync`, `defer`, `panic`,
  and `recover`.
- **Exact 64-bit integers.** `int64` and `uint64` compile to `bigint` and wrap
  as in Go.
- **Control flow.** `goto`, labels, type switches, and `range` over iterator
  functions.
- **Standard library.** Broad coverage across packages such as `fmt`,
  `strings`, `sync`, `time`, `encoding/json`, `crypto`, and `reflect`.
- **Third-party packages.** Compiles real-world Go libraries including
  `go-git`, `klauspost/compress`, `blake3`, and `protobuf-go-lite`.
- **Go tests.** `goscript test` runs your existing Go tests and benchmarks in
  Bun or Chromium.
- **Async interop.** Blocking Go functions compile to `async` functions that
  TypeScript callers can `await`.

## How it works

```text
Go packages -> type check -> semantic model -> lowered IR -> TypeScript
                                                         + runtime + overrides
```

GoScript loads packages through the Go toolchain and type-checks them. Before
writing any output, the compiler determines which variables need a pointer box,
which functions must become `async`, and how each Go type maps to TypeScript.
The emitter then writes the `.gs.ts` files and copies the
[`@goscript/builtin`](./gs/builtin) runtime along with any handwritten
[overrides](./gs/README.md) for packages such as `sync`, `os`, and `reflect`.

Any function that can block on a channel, `select`, or lock compiles to an
`async` function, and every function that calls it becomes `async` as well.
Goroutines run as async tasks on the JavaScript event loop with no WebAssembly
runtime attached.

Read [docs/explainer.md](./docs/explainer.md) for a walkthrough of each stage
with generated output for structs, pointers, channels, and `defer`. Read
[docs/performance.md](./docs/performance.md) for where Go semantics add runtime
work in JavaScript and how GopherJS and WebAssembly compare.

## Limitations

GoScript compiles most pure Go code as written. Keep these boundaries in mind:

- **No cgo.** GoScript always builds with `CGO_ENABLED=0`, so packages that
  call C code through cgo cannot compile.
- **Partial `unsafe`.** `unsafe.Pointer` conversions and `unsafe.Add` work on
  numbers, booleans, arrays, and structs using their Go byte layout, but
  strings, slices, pointers, and other references have no raw bytes to read.
- **`int` and `uint` precision.** `int` and `uint` compile to JavaScript
  `number`s, so they lose precision past 2^53 and do not wrap at 64 bits. Use
  `int64` or `uint64` when you need exact 64-bit arithmetic; both compile to
  `bigint` and wrap as in Go.
- **JavaScript host limits.** OS features such as raw sockets, subprocesses,
  and Go `plugin`s work only where the host runtime provides them.

## Development

```bash
bun install
bun run test
bun run lint
bun run build
```

Run `bun run example` to compile and run [example/simple](./example/simple), or
`bun run website:build` to build the website and playground. See
[example/app](./example/app) for a full-stack application built on generated
TypeScript.

The [compliance tests](./tests/README.md) under [tests/tests](./tests/tests)
compile, typecheck, and run Go programs against expected output.

## Contributing

To fix a missing Go behavior, add a focused compiler or compliance test that
reproduces it, then implement the fix in the compiler or runtime stage
responsible for it.

Open an issue if you hit Go code that fails to compile, runtime gaps, or
missing standard-library behavior.

## License

MIT
