// buildVersion is the Go version of the standard library the program was
// compiled against, which runtime.Version reports. The compiler replaces this
// module in each runtime it emits with a program, as Go's linker writes
// runtime.buildVersion. A runtime referenced without emission was compiled
// against no standard library and reports a development version.
export const buildVersion: string = 'devel'
