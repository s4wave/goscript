package compiler

import (
	"cmp"
	"path"
	"slices"
	"strings"

	"github.com/pkg/errors"
	gs "github.com/s4wave/goscript"
)

// RuntimeHelperCategory names a runtime helper family owned by the contract.
type RuntimeHelperCategory string

const (
	RuntimeHelperCategoryBuiltin RuntimeHelperCategory = "builtin"
	RuntimeHelperCategoryValue   RuntimeHelperCategory = "value"
	RuntimeHelperCategoryVarRef  RuntimeHelperCategory = "varref"
	RuntimeHelperCategorySlice   RuntimeHelperCategory = "slice"
	RuntimeHelperCategoryMap     RuntimeHelperCategory = "map"
	RuntimeHelperCategoryError   RuntimeHelperCategory = "error"
	RuntimeHelperCategoryType    RuntimeHelperCategory = "type"
	RuntimeHelperCategoryChannel RuntimeHelperCategory = "channel"
	RuntimeHelperCategoryDefer   RuntimeHelperCategory = "defer"
	RuntimeHelperCategoryHost    RuntimeHelperCategory = "host"
)

// RuntimeHelper identifies one compiler-visible helper exported by @goscript/builtin.
type RuntimeHelper string

const (
	// RuntimeHelperLoadDeferredPackage shares a deferred package's import result.
	RuntimeHelperLoadDeferredPackage RuntimeHelper = "builtin.loadDeferredPackage"

	RuntimeHelperGo      RuntimeHelper = "builtin.go"
	RuntimeHelperPrintln RuntimeHelper = "builtin.println"
	RuntimeHelperPrint   RuntimeHelper = "builtin.print"
	// The print operand helpers return the text of the float and complex
	// operands of print and println, whose Go type their values do not hold.
	RuntimeHelperPrintNumber    RuntimeHelper = "builtin.printNumber"
	RuntimeHelperPrintNumbers   RuntimeHelper = "builtin.printNumbers"
	RuntimeHelperPrintGeneric   RuntimeHelper = "builtin.printGeneric"
	RuntimeHelperInt            RuntimeHelper = "builtin.int"
	RuntimeHelperUint           RuntimeHelper = "builtin.uint"
	RuntimeHelperIntFromWide    RuntimeHelper = "builtin.intFromWide"
	RuntimeHelperUintFromWide   RuntimeHelper = "builtin.uintFromWide"
	RuntimeHelperInt64ToNumber  RuntimeHelper = "builtin.int64ToNumber"
	RuntimeHelperUint64ToNumber RuntimeHelper = "builtin.uint64ToNumber"
	RuntimeHelperInt64          RuntimeHelper = "builtin.int64"
	RuntimeHelperUint64         RuntimeHelper = "builtin.uint64"
	RuntimeHelperByte           RuntimeHelper = "builtin.byte"
	RuntimeHelperFloat32        RuntimeHelper = "builtin.float32"
	RuntimeHelperGenericConvert RuntimeHelper = "builtin.genericConvert"
	// The generic operator helpers apply an operator to a value of a type
	// parameter whose type set holds integer types, dispatching on the type
	// argument the descriptor describes.
	RuntimeHelperGenericBinary      RuntimeHelper = "builtin.genericBinary"
	RuntimeHelperGenericFloat       RuntimeHelper = "builtin.genericFloat"
	RuntimeHelperGenericCompare     RuntimeHelper = "builtin.genericCompare"
	RuntimeHelperGenericEqual       RuntimeHelper = "builtin.genericEqual"
	RuntimeHelperGenericUnary       RuntimeHelper = "builtin.genericUnary"
	RuntimeHelperGenericConvertFrom RuntimeHelper = "builtin.genericConvertFrom"
	// RuntimeHelperGenericIndexNumber converts an index, bound or count of a
	// type parameter, which is a bigint for an int64 or uint64 type argument,
	// to the number the slice, string and make helpers count with.
	RuntimeHelperGenericIndexNumber RuntimeHelper = "builtin.genericIndexNumber"
	// RuntimeHelperShiftCount converts a shift count of a type parameter,
	// which may be a bigint, to the number the shift helpers count with.
	RuntimeHelperShiftCount RuntimeHelper = "builtin.shiftCount"
	RuntimeHelperLen        RuntimeHelper = "builtin.len"
	RuntimeHelperCap        RuntimeHelper = "builtin.cap"
	RuntimeHelperClear      RuntimeHelper = "builtin.clear"
	RuntimeHelperPanic      RuntimeHelper = "builtin.panic"
	RuntimeHelperRecover    RuntimeHelper = "builtin.recover"
	RuntimeHelperRecovered  RuntimeHelper = "builtin.recovered"
	RuntimeHelperRecovering RuntimeHelper = "builtin.recovering"
	RuntimeHelperMin        RuntimeHelper = "builtin.min"
	RuntimeHelperMax        RuntimeHelper = "builtin.max"
	RuntimeHelperComplex    RuntimeHelper = "builtin.complex"
	RuntimeHelperComplex64  RuntimeHelper = "builtin.complex64"
	RuntimeHelperComplexAdd RuntimeHelper = "builtin.complexAdd"
	RuntimeHelperComplexSub RuntimeHelper = "builtin.complexSub"
	RuntimeHelperComplexMul RuntimeHelper = "builtin.complexMul"
	RuntimeHelperComplexDiv RuntimeHelper = "builtin.complexDiv"
	RuntimeHelperComplexNeg RuntimeHelper = "builtin.complexNeg"
	RuntimeHelperReal       RuntimeHelper = "builtin.real"
	RuntimeHelperImag       RuntimeHelper = "builtin.imag"
	RuntimeHelperUint64Shl  RuntimeHelper = "builtin.uint64Shl"
	RuntimeHelperUint64Shr  RuntimeHelper = "builtin.uint64Shr"
	RuntimeHelperInt64Shl   RuntimeHelper = "builtin.int64Shl"
	RuntimeHelperInt64Shr   RuntimeHelper = "builtin.int64Shr"
	RuntimeHelperUint64Bit  RuntimeHelper = "builtin.uint64Bit"
	RuntimeHelperInt64Bit   RuntimeHelper = "builtin.int64Bit"
	RuntimeHelperUintShr    RuntimeHelper = "builtin.uintShr"
	// RuntimeHelperIntQuo divides integers that are numbers, panicking on zero.
	RuntimeHelperIntQuo RuntimeHelper = "builtin.intQuo"
	// RuntimeHelperIntRem is the remainder of integers that are numbers,
	// panicking on zero.
	RuntimeHelperIntRem         RuntimeHelper = "builtin.intRem"
	RuntimeHelperIntAnd         RuntimeHelper = "builtin.intAnd"
	RuntimeHelperIntOr          RuntimeHelper = "builtin.intOr"
	RuntimeHelperIntXor         RuntimeHelper = "builtin.intXor"
	RuntimeHelperIntAndNot      RuntimeHelper = "builtin.intAndNot"
	RuntimeHelperIntShl         RuntimeHelper = "builtin.intShl"
	RuntimeHelperIntShr         RuntimeHelper = "builtin.intShr"
	RuntimeHelperNarrowShl      RuntimeHelper = "builtin.narrowShl"
	RuntimeHelperNarrowShr      RuntimeHelper = "builtin.narrowShr"
	RuntimeHelperUint64Div      RuntimeHelper = "builtin.uint64Div"
	RuntimeHelperUint64Mod      RuntimeHelper = "builtin.uint64Mod"
	RuntimeHelperUint64Mul      RuntimeHelper = "builtin.uint64Mul"
	RuntimeHelperUint64Add      RuntimeHelper = "builtin.uint64Add"
	RuntimeHelperUint64Sub      RuntimeHelper = "builtin.uint64Sub"
	RuntimeHelperUint64And      RuntimeHelper = "builtin.uint64And"
	RuntimeHelperUint64AndNot   RuntimeHelper = "builtin.uint64AndNot"
	RuntimeHelperUint64Or       RuntimeHelper = "builtin.uint64Or"
	RuntimeHelperUint64Xor      RuntimeHelper = "builtin.uint64Xor"
	RuntimeHelperInt64Div       RuntimeHelper = "builtin.int64Div"
	RuntimeHelperInt64Mod       RuntimeHelper = "builtin.int64Mod"
	RuntimeHelperInt64Mul       RuntimeHelper = "builtin.int64Mul"
	RuntimeHelperInt64Add       RuntimeHelper = "builtin.int64Add"
	RuntimeHelperInt64Sub       RuntimeHelper = "builtin.int64Sub"
	RuntimeHelperInt64And       RuntimeHelper = "builtin.int64And"
	RuntimeHelperInt64AndNot    RuntimeHelper = "builtin.int64AndNot"
	RuntimeHelperInt64Or        RuntimeHelper = "builtin.int64Or"
	RuntimeHelperInt64Xor       RuntimeHelper = "builtin.int64Xor"
	RuntimeHelperWideUintAdd    RuntimeHelper = "builtin.wideUintAdd"
	RuntimeHelperWideUintSub    RuntimeHelper = "builtin.wideUintSub"
	RuntimeHelperWideUintMul    RuntimeHelper = "builtin.wideUintMul"
	RuntimeHelperWideUintDiv    RuntimeHelper = "builtin.wideUintDiv"
	RuntimeHelperWideUintMod    RuntimeHelper = "builtin.wideUintMod"
	RuntimeHelperWideUintAnd    RuntimeHelper = "builtin.wideUintAnd"
	RuntimeHelperWideUintAndNot RuntimeHelper = "builtin.wideUintAndNot"
	RuntimeHelperWideUintOr     RuntimeHelper = "builtin.wideUintOr"
	RuntimeHelperWideUintXor    RuntimeHelper = "builtin.wideUintXor"
	RuntimeHelperWideUintShl    RuntimeHelper = "builtin.wideUintShl"
	RuntimeHelperWideUintShr    RuntimeHelper = "builtin.wideUintShr"

	RuntimeHelperAssignStruct          RuntimeHelper = "value.assignStruct"
	RuntimeHelperAssignFieldValue      RuntimeHelper = "value.assignFieldValue"
	RuntimeHelperGenericPointerRef     RuntimeHelper = "value.genericPointerRef"
	RuntimeHelperMarkAsStructValue     RuntimeHelper = "value.markAsStructValue"
	RuntimeHelperAnonymousStructValue  RuntimeHelper = "value.anonymousStructValue"
	RuntimeHelperCloneStructValue      RuntimeHelper = "value.cloneStructValue"
	RuntimeHelperCloneArrayValue       RuntimeHelper = "value.cloneArrayValue"
	RuntimeHelperCopyElement           RuntimeHelper = "value.copyElement"
	RuntimeHelperArrayValue            RuntimeHelper = "value.arrayValue"
	RuntimeHelperPointerValue          RuntimeHelper = "value.pointerValue"
	RuntimeHelperPointerTarget         RuntimeHelper = "value.pointerTarget"
	RuntimeHelperPointerValueOrNil     RuntimeHelper = "value.pointerValueOrNil"
	RuntimeHelperArrayEqual            RuntimeHelper = "value.arrayEqual"
	RuntimeHelperNamedStructConversion RuntimeHelper = "value.namedStructConversion"
	RuntimeHelperUnsafePointerCast     RuntimeHelper = "value.unsafePointerCast"
	// RuntimeHelperUnsafeByteView aliases fixed-layout values over byte storage.
	RuntimeHelperUnsafeByteView RuntimeHelper = "value.unsafeByteView"
	// RuntimeHelperUnsafePointer keeps the layout of the data of a pointer
	// that is converted to an unsafe.Pointer.
	RuntimeHelperUnsafePointer RuntimeHelper = "value.unsafePointer"
	// RuntimeHelperFieldPart, RuntimeHelperElementPart and
	// RuntimeHelperPointedPart return a struct or array that a field, element
	// or pointer holds and record what holds it, for the address of a part of it.
	RuntimeHelperFieldPart   RuntimeHelper = "value.fieldPart"
	RuntimeHelperElementPart RuntimeHelper = "value.elementPart"
	RuntimeHelperPointedPart RuntimeHelper = "value.pointedPart"
	// RuntimeHelperTypeTargetLayout describes the data that a pointer is
	// converted to point to, for a type that depends on type arguments.
	RuntimeHelperTypeTargetLayout RuntimeHelper = "value.typeTargetLayout"
	// RuntimeHelperTypeStoredLayout describes the data that a pointer refers to,
	// for a type that depends on type arguments.
	RuntimeHelperTypeStoredLayout RuntimeHelper = "value.typeStoredLayout"
	// RuntimeHelperTypeSize, RuntimeHelperTypeAlign and
	// RuntimeHelperTypeFieldOffset are unsafe.Sizeof, Alignof and Offsetof of a
	// type that depends on type arguments.
	RuntimeHelperTypeSize        RuntimeHelper = "value.typeSize"
	RuntimeHelperTypeAlign       RuntimeHelper = "value.typeAlign"
	RuntimeHelperTypeFieldOffset RuntimeHelper = "value.typeFieldOffset"
	// RuntimeHelperTypeArgInfo keeps the type information of a type made of type
	// arguments.
	RuntimeHelperTypeArgInfo RuntimeHelper = "value.typeArgInfo"
	// RuntimeHelperUnsafePointerAt converts a uintptr to an unsafe.Pointer.
	RuntimeHelperUnsafePointerAt RuntimeHelper = "value.unsafePointerAt"
	// RuntimeHelperUnsafeAddress converts an unsafe.Pointer to a uintptr.
	RuntimeHelperUnsafeAddress      RuntimeHelper = "value.unsafeAddress"
	RuntimeHelperComparableEqual    RuntimeHelper = "value.comparableEqual"
	RuntimeHelperStructEqual        RuntimeHelper = "value.structEqual"
	RuntimeHelperPointerEqual       RuntimeHelper = "value.pointerEqual"
	RuntimeHelperPointerAliasesMade RuntimeHelper = "value.pointerAliasesMade"
	RuntimeHelperUnsafePointerEqual RuntimeHelper = "value.unsafePointerEqual"

	RuntimeHelperVarRef                RuntimeHelper = "varref.varRef"
	RuntimeHelperFieldRef              RuntimeHelper = "varref.fieldRef"
	RuntimeHelperTransientFieldRef     RuntimeHelper = "varref.transientFieldRef"
	RuntimeHelperCallPointerMethod     RuntimeHelper = "varref.callPointerMethod"
	RuntimeHelperUnref                 RuntimeHelper = "varref.unref"
	RuntimeHelperIsVarRef              RuntimeHelper = "varref.isVarRef"
	RuntimeHelperUnsupportedPointerRef RuntimeHelper = "varref.unsupportedPointerRef"

	RuntimeHelperMakeSlice                    RuntimeHelper = "slice.makeSlice"
	RuntimeHelperGoSlice                      RuntimeHelper = "slice.goSlice"
	RuntimeHelperArrayToSlice                 RuntimeHelper = "slice.arrayToSlice"
	RuntimeHelperArrayPointerFromIndexRef     RuntimeHelper = "slice.arrayPointerFromIndexRef"
	RuntimeHelperSliceToArray                 RuntimeHelper = "slice.sliceToArray"
	RuntimeHelperSliceToArrayPointer          RuntimeHelper = "slice.sliceToArrayPointer"
	RuntimeHelperAppend                       RuntimeHelper = "slice.append"
	RuntimeHelperSliceElems                   RuntimeHelper = "slice.sliceElems"
	RuntimeHelperSliceSlot                    RuntimeHelper = "slice.sliceSlot"
	RuntimeHelperWindowSlot                   RuntimeHelper = "slice.windowSlot"
	RuntimeHelperBytesFromBase64              RuntimeHelper = "slice.bytesFromBase64"
	RuntimeHelperBytesFromText                RuntimeHelper = "slice.bytesFromText"
	RuntimeHelperAppendOne                    RuntimeHelper = "slice.appendOne"
	RuntimeHelperAppendValues                 RuntimeHelper = "slice.appendValues"
	RuntimeHelperAppendSlice                  RuntimeHelper = "slice.appendSlice"
	RuntimeHelperByteSliceHint                RuntimeHelper = "slice.byteSliceHint"
	RuntimeHelperTypedSliceHints              RuntimeHelper = "slice.typedSliceHints"
	RuntimeHelperTypedSliceOf                 RuntimeHelper = "slice.typedSliceOf"
	RuntimeHelperAppendZero                   RuntimeHelper = "slice.appendZero"
	RuntimeHelperAppendZeros                  RuntimeHelper = "slice.appendZeros"
	RuntimeHelperCopy                         RuntimeHelper = "slice.copy"
	RuntimeHelperCopyByteRanges               RuntimeHelper = "slice.copyByteRanges"
	RuntimeHelperAsArray                      RuntimeHelper = "slice.asArray"
	RuntimeHelperStringToRunes                RuntimeHelper = "slice.stringToRunes"
	RuntimeHelperStringRunes                  RuntimeHelper = "slice.stringRunes"
	RuntimeHelperStringToRune                 RuntimeHelper = "slice.stringToRune"
	RuntimeHelperRunesToString                RuntimeHelper = "slice.runesToString"
	RuntimeHelperRuneToString                 RuntimeHelper = "slice.runeToString"
	RuntimeHelperStringToBytes                RuntimeHelper = "slice.stringToBytes"
	RuntimeHelperBytesToString                RuntimeHelper = "slice.bytesToString"
	RuntimeHelperStringEqual                  RuntimeHelper = "slice.stringEqual"
	RuntimeHelperStringCompare                RuntimeHelper = "slice.stringCompare"
	RuntimeHelperStringHeaderRef              RuntimeHelper = "slice.stringHeaderRef"
	RuntimeHelperSliceHeaderRef               RuntimeHelper = "slice.sliceHeaderRef"
	RuntimeHelperGenericBytesOrStringToString RuntimeHelper = "slice.genericBytesOrStringToString"
	RuntimeHelperIndexByteString              RuntimeHelper = "slice.indexByteString"
	RuntimeHelperIndexStringOrBytes           RuntimeHelper = "slice.indexStringOrBytes"
	RuntimeHelperSliceRange                   RuntimeHelper = "slice.sliceRange"
	RuntimeHelperSliceLen                     RuntimeHelper = "slice.sliceLen"
	RuntimeHelperStringLen                    RuntimeHelper = "slice.stringLen"
	RuntimeHelperIndexString                  RuntimeHelper = "slice.indexString"
	RuntimeHelperArrayIndex                   RuntimeHelper = "slice.arrayIndex"
	RuntimeHelperCheckArrayIndex              RuntimeHelper = "slice.checkArrayIndex"
	RuntimeHelperTypedSliceIndex              RuntimeHelper = "slice.typedSliceIndex"
	RuntimeHelperPlainSliceIndex              RuntimeHelper = "slice.plainSliceIndex"
	RuntimeHelperSliceStringOrBytes           RuntimeHelper = "slice.sliceStringOrBytes"
	RuntimeHelperSliceStringEqual             RuntimeHelper = "slice.sliceStringEqual"
	RuntimeHelperIndexRef                     RuntimeHelper = "slice.indexRef"
	RuntimeHelperIndexAddress                 RuntimeHelper = "slice.indexAddress"
	RuntimeHelperIndexByteAddress             RuntimeHelper = "slice.indexByteAddress"
	RuntimeHelperArrayPointerByteAddress      RuntimeHelper = "slice.arrayPointerByteAddress"
	RuntimeHelperPointerByteAddress           RuntimeHelper = "slice.pointerByteAddress"
	RuntimeHelperUnsafePointerRef             RuntimeHelper = "slice.unsafePointerRef"
	RuntimeHelperUnsafeNumericRef             RuntimeHelper = "slice.unsafeNumericRef"

	RuntimeHelperMakeMap        RuntimeHelper = "map.makeMap"
	RuntimeHelperMapGet         RuntimeHelper = "map.mapGet"
	RuntimeHelperMapSet         RuntimeHelper = "map.mapSet"
	RuntimeHelperMapHas         RuntimeHelper = "map.mapHas"
	RuntimeHelperDeleteMapEntry RuntimeHelper = "map.deleteMapEntry"

	RuntimeHelperNewError  RuntimeHelper = "error.newError"
	RuntimeHelperToGoError RuntimeHelper = "error.toGoError"

	RuntimeHelperBasicType                      RuntimeHelper = "type.basicType"
	RuntimeHelperChannelType                    RuntimeHelper = "type.channelType"
	RuntimeHelperMapType                        RuntimeHelper = "type.mapType"
	RuntimeHelperArrayType                      RuntimeHelper = "type.arrayType"
	RuntimeHelperSliceType                      RuntimeHelper = "type.sliceType"
	RuntimeHelperPointerType                    RuntimeHelper = "type.pointerType"
	RuntimeHelperMethodSignature                RuntimeHelper = "type.methodSignature"
	RuntimeHelperPromotedMethod                 RuntimeHelper = "type.promotedMethod"
	RuntimeHelperStructField                    RuntimeHelper = "type.structField"
	RuntimeHelperTypeKind                       RuntimeHelper = "type.TypeKind"
	RuntimeHelperRegisterStructType             RuntimeHelper = "type.registerStructType"
	RuntimeHelperRegisterInterfaceType          RuntimeHelper = "type.registerInterfaceType"
	RuntimeHelperRegisterTypePackagePath        RuntimeHelper = "type.registerTypePackagePath"
	RuntimeHelperRegisterNamedValueType         RuntimeHelper = "type.registerNamedValueType"
	RuntimeHelperOverrideTypeMethods            RuntimeHelper = "type.overrideTypeMethods"
	RuntimeHelperRegisterNamedType              RuntimeHelper = "type.registerNamedType"
	RuntimeHelperGetTypeByName                  RuntimeHelper = "type.getTypeByName"
	RuntimeHelperTypeAssert                     RuntimeHelper = "type.typeAssert"
	RuntimeHelperTypeSwitchSite                 RuntimeHelper = "type.typeSwitchSite"
	RuntimeHelperTypeSwitchCase                 RuntimeHelper = "type.typeSwitchCase"
	RuntimeHelperTypeAssertTuple                RuntimeHelper = "type.typeAssertTuple"
	RuntimeHelperMustTypeAssert                 RuntimeHelper = "type.mustTypeAssert"
	RuntimeHelperIs                             RuntimeHelper = "type.is"
	RuntimeHelperTypeSwitch                     RuntimeHelper = "type.typeSwitch"
	RuntimeHelperTypedNil                       RuntimeHelper = "type.typedNil"
	RuntimeHelperInterfaceValue                 RuntimeHelper = "type.interfaceValue"
	RuntimeHelperStructInterfaceValue           RuntimeHelper = "type.structInterfaceValue"
	RuntimeHelperGenericInterfaceValue          RuntimeHelper = "type.genericInterfaceValue"
	RuntimeHelperBasicInterfaceValue            RuntimeHelper = "type.basicInterfaceValue"
	RuntimeHelperNamedValueInterfaceValue       RuntimeHelper = "type.namedValueInterfaceValue"
	RuntimeHelperTypeParamInterfaceValue        RuntimeHelper = "type.typeParamInterfaceValue"
	RuntimeHelperTypeParamPointerInterfaceValue RuntimeHelper = "type.typeParamPointerInterfaceValue"
	RuntimeHelperCallInterfaceMethod            RuntimeHelper = "type.callInterfaceMethod"
	RuntimeHelperFunctionValue                  RuntimeHelper = "type.functionValue"
	RuntimeHelperSyncResult                     RuntimeHelper = "type.syncResult"
	RuntimeHelperSyncFunction                   RuntimeHelper = "type.syncFunction"
	RuntimeHelperNamedFunction                  RuntimeHelper = "type.namedFunction"
	RuntimeHelperGoFunc                         RuntimeHelper = "type.goFunc"
	RuntimeHelperSetReflectTwin                 RuntimeHelper = "type.setReflectTwin"
	RuntimeHelperCallReflectTwin                RuntimeHelper = "type.callReflectTwin"
	RuntimeHelperGenericZero                    RuntimeHelper = "type.genericZero"
	RuntimeHelperGenericSliceTypeHint           RuntimeHelper = "type.genericSliceTypeHint"
	RuntimeHelperGenericArrayValue              RuntimeHelper = "type.genericArrayValue"
	RuntimeHelperGenericNew                     RuntimeHelper = "type.genericNew"
	RuntimeHelperGenericTypeArgsMarker          RuntimeHelper = "type.genericTypeArgsMarker"
	RuntimeHelperGenericTypeArgsBrand           RuntimeHelper = "type.genericTypeArgsBrand"
	RuntimeHelperStripGenericTypeArgs           RuntimeHelper = "type.stripGenericTypeArgs"
	RuntimeHelperGenericInstance                RuntimeHelper = "type.genericInstance"
	RuntimeHelperCopyGenericInstance            RuntimeHelper = "type.copyGenericInstance"
	RuntimeHelperGenericStructType              RuntimeHelper = "type.genericStructType"
	RuntimeHelperGenericTypeName                RuntimeHelper = "type.genericTypeName"
	RuntimeHelperCallGenericMethod              RuntimeHelper = "type.callGenericMethod"

	RuntimeHelperMakeChannel     RuntimeHelper = "channel.makeChannel"
	RuntimeHelperMakeChannelRef  RuntimeHelper = "channel.makeChannelRef"
	RuntimeHelperChanSend        RuntimeHelper = "channel.chanSend"
	RuntimeHelperChanRecv        RuntimeHelper = "channel.chanRecv"
	RuntimeHelperCloseChannel    RuntimeHelper = "channel.closeChannel"
	RuntimeHelperChanRecvWithOk  RuntimeHelper = "channel.chanRecvWithOk"
	RuntimeHelperSelectStatement RuntimeHelper = "channel.selectStatement"

	RuntimeHelperDisposableStack      RuntimeHelper = "defer.DisposableStack"
	RuntimeHelperAsyncDisposableStack RuntimeHelper = "defer.AsyncDisposableStack"

	RuntimeHelperGetHostRuntime      RuntimeHelper = "host.getHostRuntime"
	RuntimeHelperWriteHostStdoutText RuntimeHelper = "host.writeHostStdoutText"
	RuntimeHelperWriteHostStderrText RuntimeHelper = "host.writeHostStderrText"
	RuntimeHelperIsMainScript        RuntimeHelper = "host.isMainScript"
	RuntimeHelperRunMain             RuntimeHelper = "host.runMain"
)

// RuntimeImport is a generated TypeScript import owned by the runtime contract.
type RuntimeImport struct {
	Alias  string
	Source string
}

// RuntimeHelperContract describes one helper exported by the runtime package.
type RuntimeHelperContract struct {
	Helper   RuntimeHelper
	Export   string
	Category RuntimeHelperCategory
}

// RuntimeContractOwner owns generated-code helper names and runtime capabilities.
type RuntimeContractOwner struct {
	helpers map[RuntimeHelper]RuntimeHelperContract
}

// NewRuntimeContractOwner creates the runtime contract owner.
func NewRuntimeContractOwner() *RuntimeContractOwner {
	owner := &RuntimeContractOwner{
		helpers: make(map[RuntimeHelper]RuntimeHelperContract),
	}
	for _, helper := range runtimeHelperContracts() {
		owner.helpers[helper.Helper] = helper
	}
	return owner
}

// BuiltinImport returns the runtime import used by generated package modules.
func (o *RuntimeContractOwner) BuiltinImport() RuntimeImport {
	return RuntimeImport{
		Alias:  "$",
		Source: "@goscript/builtin/index.js",
	}
}

// Helpers returns every compiler-visible runtime helper contract.
func (o *RuntimeContractOwner) Helpers() []RuntimeHelperContract {
	helpers := make([]RuntimeHelperContract, 0, len(o.helpers))
	for _, helper := range o.helpers {
		helpers = append(helpers, helper)
	}
	slices.SortFunc(helpers, compareRuntimeHelperContract)
	return helpers
}

// HelpersByCategory returns helper contracts in a category.
func (o *RuntimeContractOwner) HelpersByCategory(category RuntimeHelperCategory) []RuntimeHelperContract {
	var helpers []RuntimeHelperContract
	for _, helper := range o.helpers {
		if helper.Category == category {
			helpers = append(helpers, helper)
		}
	}
	slices.SortFunc(helpers, compareRuntimeHelperContract)
	return helpers
}

// Helper returns one runtime helper contract.
func (o *RuntimeContractOwner) Helper(helper RuntimeHelper) (RuntimeHelperContract, bool) {
	contract, ok := o.helpers[helper]
	return contract, ok
}

// HelperName returns the exported runtime symbol for a helper.
func (o *RuntimeContractOwner) HelperName(helper RuntimeHelper) (string, bool) {
	contract, ok := o.Helper(helper)
	if !ok {
		return "", false
	}
	return contract.Export, true
}

// QualifiedHelper returns a generated-code reference to a runtime helper.
func (o *RuntimeContractOwner) QualifiedHelper(helper RuntimeHelper) string {
	name, ok := o.HelperName(helper)
	if !ok {
		panic("missing runtime helper contract: " + string(helper))
	}
	return o.BuiltinImport().Alias + "." + name
}

// MissingRuntimeExports returns helper exports absent from the real runtime source.
func (o *RuntimeContractOwner) MissingRuntimeExports() ([]string, error) {
	exports, err := scanBuiltinRuntimeExports()
	if err != nil {
		return nil, err
	}
	var missing []string
	for _, helper := range o.Helpers() {
		if !exports[helper.Export] {
			missing = append(missing, helper.Export)
		}
	}
	slices.Sort(missing)
	return missing, nil
}

func compareRuntimeHelperContract(a RuntimeHelperContract, b RuntimeHelperContract) int {
	if c := cmp.Compare(a.Category, b.Category); c != 0 {
		return c
	}
	if c := cmp.Compare(a.Export, b.Export); c != 0 {
		return c
	}
	return cmp.Compare(a.Helper, b.Helper)
}

func runtimeHelperContracts() []RuntimeHelperContract {
	return []RuntimeHelperContract{
		runtimeHelper(RuntimeHelperLoadDeferredPackage, "loadDeferredPackage", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperGo, "go", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperPrintln, "println", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperPrint, "print", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperPrintNumber, "printNumber", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperPrintNumbers, "printNumbers", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperPrintGeneric, "printGeneric", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt, "int", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint, "uint", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperIntFromWide, "intFromWide", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUintFromWide, "uintFromWide", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64ToNumber, "int64ToNumber", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64ToNumber, "uint64ToNumber", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64, "int64", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64, "uint64", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperByte, "byte", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperFloat32, "float32", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperGenericConvert, "genericConvert", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperGenericBinary, "genericBinary", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperGenericFloat, "genericFloat", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperGenericCompare, "genericCompare", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperGenericEqual, "genericEqual", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperGenericUnary, "genericUnary", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperGenericConvertFrom, "genericConvertFrom", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperGenericIndexNumber, "genericIndexNumber", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperShiftCount, "shiftCount", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperLen, "len", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperCap, "cap", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperClear, "clear", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperPanic, "panic", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperRecover, "recover", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperRecovered, "recovered", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperRecovering, "recovering", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperMin, "min", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperMax, "max", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperComplex, "complex", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperComplex64, "complex64", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperComplexAdd, "complexAdd", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperComplexSub, "complexSub", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperComplexMul, "complexMul", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperComplexDiv, "complexDiv", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperComplexNeg, "complexNeg", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperReal, "real", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperImag, "imag", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64Shl, "uint64Shl", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64Shr, "uint64Shr", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64Shl, "int64Shl", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64Shr, "int64Shr", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64Bit, "uint64Bit", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64Bit, "int64Bit", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUintShr, "uintShr", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperIntQuo, "intQuo", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperIntRem, "intRem", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperIntAnd, "intAnd", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperIntOr, "intOr", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperIntXor, "intXor", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperIntAndNot, "intAndNot", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperIntShl, "intShl", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperIntShr, "intShr", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperNarrowShl, "narrowShl", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperNarrowShr, "narrowShr", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64Div, "uint64Div", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64Mod, "uint64Mod", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64Mul, "uint64Mul", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64Add, "uint64Add", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64Sub, "uint64Sub", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64And, "uint64And", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64AndNot, "uint64AndNot", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64Or, "uint64Or", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperUint64Xor, "uint64Xor", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64Div, "int64Div", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64Mod, "int64Mod", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64Mul, "int64Mul", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64Add, "int64Add", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64Sub, "int64Sub", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64And, "int64And", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64AndNot, "int64AndNot", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64Or, "int64Or", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperInt64Xor, "int64Xor", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperWideUintAdd, "wideUintAdd", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperWideUintSub, "wideUintSub", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperWideUintMul, "wideUintMul", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperWideUintDiv, "wideUintDiv", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperWideUintMod, "wideUintMod", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperWideUintAnd, "wideUintAnd", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperWideUintAndNot, "wideUintAndNot", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperWideUintOr, "wideUintOr", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperWideUintXor, "wideUintXor", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperWideUintShl, "wideUintShl", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperWideUintShr, "wideUintShr", RuntimeHelperCategoryBuiltin),
		runtimeHelper(RuntimeHelperAssignStruct, "assignStruct", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperAssignFieldValue, "assignFieldValue", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperGenericPointerRef, "genericPointerRef", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperMarkAsStructValue, "markAsStructValue", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperAnonymousStructValue, "anonymousStructValue", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperCloneStructValue, "cloneStructValue", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperCloneArrayValue, "cloneArrayValue", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperCopyElement, "copyElement", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperArrayValue, "arrayValue", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperPointerValue, "pointerValue", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperPointerTarget, "pointerTarget", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperNamedStructConversion, "namedStructConversion", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperUnsafePointerCast, "unsafePointerCast", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperUnsafeByteView, "unsafeByteView", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperUnsafePointer, "unsafePointer", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperFieldPart, "fieldPart", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperElementPart, "elementPart", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperPointedPart, "pointedPart", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperTypeTargetLayout, "typeTargetLayout", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperTypeStoredLayout, "typeStoredLayout", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperTypeSize, "typeSize", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperTypeAlign, "typeAlign", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperTypeFieldOffset, "typeFieldOffset", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperTypeArgInfo, "typeArgInfo", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperUnsafePointerAt, "unsafePointerAt", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperUnsafeAddress, "unsafeAddress", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperPointerValueOrNil, "pointerValueOrNil", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperArrayEqual, "arrayEqual", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperComparableEqual, "comparableEqual", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperStructEqual, "structEqual", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperPointerEqual, "pointerEqual", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperUnsafePointerEqual, "unsafePointerEqual", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperPointerAliasesMade, "pointerAliasesMade", RuntimeHelperCategoryValue),
		runtimeHelper(RuntimeHelperVarRef, "varRef", RuntimeHelperCategoryVarRef),
		runtimeHelper(RuntimeHelperFieldRef, "fieldRef", RuntimeHelperCategoryVarRef),
		runtimeHelper(RuntimeHelperTransientFieldRef, "transientFieldRef", RuntimeHelperCategoryVarRef),
		runtimeHelper(RuntimeHelperCallPointerMethod, "callPointerMethod", RuntimeHelperCategoryVarRef),
		runtimeHelper(RuntimeHelperUnref, "unref", RuntimeHelperCategoryVarRef),
		runtimeHelper(RuntimeHelperIsVarRef, "isVarRef", RuntimeHelperCategoryVarRef),
		runtimeHelper(RuntimeHelperUnsupportedPointerRef, "unsupportedPointerRef", RuntimeHelperCategoryVarRef),
		runtimeHelper(RuntimeHelperMakeSlice, "makeSlice", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperGoSlice, "goSlice", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperArrayToSlice, "arrayToSlice", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperArrayPointerFromIndexRef, "arrayPointerFromIndexRef", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperSliceToArray, "sliceToArray", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperSliceToArrayPointer, "sliceToArrayPointer", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperAppend, "append", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperSliceElems, "sliceElems", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperSliceSlot, "sliceSlot", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperWindowSlot, "windowSlot", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperBytesFromBase64, "bytesFromBase64", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperBytesFromText, "bytesFromText", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperAppendOne, "appendOne", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperAppendValues, "appendValues", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperAppendSlice, "appendSlice", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperByteSliceHint, "byteSliceHint", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperTypedSliceHints, "typedSliceHints", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperTypedSliceOf, "typedSliceOf", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperAppendZero, "appendZero", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperAppendZeros, "appendZeros", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperCopy, "copy", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperCopyByteRanges, "copyByteRanges", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperAsArray, "asArray", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperStringToRunes, "stringToRunes", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperStringRunes, "stringRunes", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperStringToRune, "stringToRune", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperRunesToString, "runesToString", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperRuneToString, "runeToString", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperStringToBytes, "stringToBytes", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperBytesToString, "bytesToString", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperStringEqual, "stringEqual", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperStringCompare, "stringCompare", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperStringHeaderRef, "stringHeaderRef", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperSliceHeaderRef, "sliceHeaderRef", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperGenericBytesOrStringToString, "genericBytesOrStringToString", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperIndexByteString, "indexByteString", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperIndexStringOrBytes, "indexStringOrBytes", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperSliceRange, "sliceRange", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperSliceLen, "sliceLen", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperStringLen, "stringLen", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperIndexString, "indexString", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperArrayIndex, "arrayIndex", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperCheckArrayIndex, "checkArrayIndex", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperTypedSliceIndex, "typedSliceIndex", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperPlainSliceIndex, "plainSliceIndex", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperSliceStringOrBytes, "sliceStringOrBytes", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperSliceStringEqual, "sliceStringEqual", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperIndexRef, "indexRef", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperIndexAddress, "indexAddress", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperIndexByteAddress, "indexByteAddress", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperArrayPointerByteAddress, "arrayPointerByteAddress", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperPointerByteAddress, "pointerByteAddress", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperUnsafePointerRef, "unsafePointerRef", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperUnsafeNumericRef, "unsafeNumericRef", RuntimeHelperCategorySlice),
		runtimeHelper(RuntimeHelperMakeMap, "makeMap", RuntimeHelperCategoryMap),
		runtimeHelper(RuntimeHelperMapGet, "mapGet", RuntimeHelperCategoryMap),
		runtimeHelper(RuntimeHelperMapSet, "mapSet", RuntimeHelperCategoryMap),
		runtimeHelper(RuntimeHelperMapHas, "mapHas", RuntimeHelperCategoryMap),
		runtimeHelper(RuntimeHelperDeleteMapEntry, "deleteMapEntry", RuntimeHelperCategoryMap),
		runtimeHelper(RuntimeHelperNewError, "newError", RuntimeHelperCategoryError),
		runtimeHelper(RuntimeHelperToGoError, "toGoError", RuntimeHelperCategoryError),
		runtimeHelper(RuntimeHelperBasicType, "basicType", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperChannelType, "channelType", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperMapType, "mapType", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperArrayType, "arrayType", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperSliceType, "sliceType", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperPointerType, "pointerType", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperMethodSignature, "methodSignature", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperPromotedMethod, "promotedMethod", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperStructField, "structField", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperTypeKind, "TypeKind", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperRegisterStructType, "registerStructType", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperRegisterInterfaceType, "registerInterfaceType", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperRegisterNamedValueType, "registerNamedValueType", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperOverrideTypeMethods, "overrideTypeMethods", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperRegisterNamedType, "registerNamedType", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperRegisterTypePackagePath, "registerTypePackagePath", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGetTypeByName, "getTypeByName", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperTypeAssert, "typeAssert", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperTypeSwitchSite, "typeSwitchSite", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperTypeSwitchCase, "typeSwitchCase", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperTypeAssertTuple, "typeAssertTuple", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperMustTypeAssert, "mustTypeAssert", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperIs, "is", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperTypeSwitch, "typeSwitch", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperTypedNil, "typedNil", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperInterfaceValue, "interfaceValue", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperStructInterfaceValue, "structInterfaceValue", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGenericInterfaceValue, "genericInterfaceValue", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperBasicInterfaceValue, "basicInterfaceValue", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperNamedValueInterfaceValue, "namedValueInterfaceValue", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperTypeParamInterfaceValue, "typeParamInterfaceValue", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperTypeParamPointerInterfaceValue, "typeParamPointerInterfaceValue", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperCallInterfaceMethod, "callInterfaceMethod", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperFunctionValue, "functionValue", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperSyncResult, "syncResult", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperSyncFunction, "syncFunction", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperNamedFunction, "namedFunction", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGoFunc, "goFunc", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperSetReflectTwin, "setReflectTwin", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperCallReflectTwin, "callReflectTwin", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGenericZero, "genericZero", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGenericSliceTypeHint, "genericSliceTypeHint", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGenericArrayValue, "genericArrayValue", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGenericNew, "genericNew", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGenericTypeArgsMarker, "genericTypeArgsMarker", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGenericTypeArgsBrand, "genericTypeArgsBrand", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperStripGenericTypeArgs, "stripGenericTypeArgs", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGenericInstance, "genericInstance", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperCopyGenericInstance, "copyGenericInstance", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGenericStructType, "genericStructType", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperGenericTypeName, "genericTypeName", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperCallGenericMethod, "callGenericMethod", RuntimeHelperCategoryType),
		runtimeHelper(RuntimeHelperMakeChannel, "makeChannel", RuntimeHelperCategoryChannel),
		runtimeHelper(RuntimeHelperMakeChannelRef, "makeChannelRef", RuntimeHelperCategoryChannel),
		runtimeHelper(RuntimeHelperChanSend, "chanSend", RuntimeHelperCategoryChannel),
		runtimeHelper(RuntimeHelperChanRecv, "chanRecv", RuntimeHelperCategoryChannel),
		runtimeHelper(RuntimeHelperCloseChannel, "closeChannel", RuntimeHelperCategoryChannel),
		runtimeHelper(RuntimeHelperChanRecvWithOk, "chanRecvWithOk", RuntimeHelperCategoryChannel),
		runtimeHelper(RuntimeHelperSelectStatement, "selectStatement", RuntimeHelperCategoryChannel),
		runtimeHelper(RuntimeHelperDisposableStack, "DisposableStack", RuntimeHelperCategoryDefer),
		runtimeHelper(RuntimeHelperAsyncDisposableStack, "AsyncDisposableStack", RuntimeHelperCategoryDefer),
		runtimeHelper(RuntimeHelperGetHostRuntime, "getHostRuntime", RuntimeHelperCategoryHost),
		runtimeHelper(RuntimeHelperWriteHostStdoutText, "writeHostStdoutText", RuntimeHelperCategoryHost),
		runtimeHelper(RuntimeHelperWriteHostStderrText, "writeHostStderrText", RuntimeHelperCategoryHost),
		runtimeHelper(RuntimeHelperIsMainScript, "isMainScript", RuntimeHelperCategoryHost),
		runtimeHelper(RuntimeHelperRunMain, "runMain", RuntimeHelperCategoryHost),
	}
}

func runtimeHelper(
	helper RuntimeHelper,
	export string,
	category RuntimeHelperCategory,
) RuntimeHelperContract {
	return RuntimeHelperContract{
		Helper:   helper,
		Export:   export,
		Category: category,
	}
}

func scanBuiltinRuntimeExports() (map[string]bool, error) {
	exports := make(map[string]bool)
	visited := make(map[string]bool)
	var scan func(module string) error
	scan = func(module string) error {
		if visited[module] {
			return nil
		}
		visited[module] = true
		data, err := gs.GsOverrides.ReadFile("gs/builtin/" + module + ".ts")
		if err != nil {
			return errors.Wrapf(err, "read builtin export module %s", module)
		}
		src := string(data)
		for _, name := range sourceExportNames(src) {
			exports[name] = true
		}
		for _, child := range builtinReexportModules(src) {
			resolved := path.Clean(path.Join(path.Dir(module), child))
			if err := scan(resolved); err != nil {
				return err
			}
		}
		return nil
	}
	if err := scan("index"); err != nil {
		return nil, err
	}
	return exports, nil
}

func builtinReexportModules(index string) []string {
	var modules []string
	for line := range strings.SplitSeq(index, "\n") {
		line = strings.TrimSpace(line)
		if !strings.HasPrefix(line, "export * from ") {
			continue
		}
		module := quotedModulePath(line)
		module = strings.TrimPrefix(module, "./")
		module = strings.TrimSuffix(module, ".js")
		if module != "" {
			modules = append(modules, module)
		}
	}
	slices.Sort(modules)
	return modules
}

func quotedModulePath(line string) string {
	for _, quote := range []string{"'", "\""} {
		_, remaining, ok := strings.Cut(line, quote)
		if !ok {
			continue
		}
		module, _, ok := strings.Cut(remaining, quote)
		if ok {
			return module
		}
	}
	return ""
}

func sourceExportNames(data string) []string {
	names := make(map[string]bool)
	inExportBlock := false
	for line := range strings.SplitSeq(data, "\n") {
		line = strings.TrimSpace(line)
		if inExportBlock {
			if idx := strings.IndexByte(line, '}'); idx >= 0 {
				addNamedExports(names, line[:idx])
				inExportBlock = false
			} else {
				addNamedExports(names, line)
			}
			continue
		}
		if strings.HasPrefix(line, "export {") || strings.HasPrefix(line, "export type {") {
			_, after, _ := strings.Cut(line, "{")
			if idx := strings.IndexByte(after, '}'); idx >= 0 {
				addNamedExports(names, after[:idx])
			} else {
				addNamedExports(names, after)
				inExportBlock = true
			}
			continue
		}
		for _, prefix := range []string{
			"export async function ",
			"export function ",
			"export const ",
			"export let ",
			"export class ",
			"export enum ",
			"export type ",
			"export interface ",
		} {
			if !strings.HasPrefix(line, prefix) {
				continue
			}
			name := exportNameAfterPrefix(line, prefix)
			if name != "" {
				names[name] = true
			}
		}
	}
	result := make([]string, 0, len(names))
	for name := range names {
		result = append(result, name)
	}
	slices.Sort(result)
	return result
}

func addNamedExports(names map[string]bool, clause string) {
	for item := range strings.SplitSeq(clause, ",") {
		item = strings.TrimSpace(item)
		item = strings.TrimPrefix(item, "type ")
		item = strings.TrimSpace(item)
		if item == "" {
			continue
		}
		if _, alias, ok := strings.Cut(item, " as "); ok {
			item = strings.TrimSpace(alias)
		}
		if name := exportNameAfterPrefix(item, ""); name != "" {
			names[name] = true
		}
	}
}

func exportNameAfterPrefix(line, prefix string) string {
	remaining := strings.TrimSpace(strings.TrimPrefix(line, prefix))
	for idx, char := range remaining {
		if char == '_' || char == '$' ||
			(char >= 'a' && char <= 'z') ||
			(char >= 'A' && char <= 'Z') ||
			(idx > 0 && char >= '0' && char <= '9') {
			continue
		}
		return remaining[:idx]
	}
	return remaining
}
