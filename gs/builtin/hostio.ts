import { jsString, stringToBytes } from './slice.js'

export class HostUnsupportedError extends Error {
  constructor() {
    super('operation not implemented in JavaScript environment')
  }
}

export type NodeFSModule = {
  readSync(
    fd: number,
    buffer: Uint8Array,
    offset?: number,
    length?: number,
    position?: number | null,
  ): number
  writeSync(
    fd: number,
    buffer: Uint8Array,
    offset?: number,
    length?: number,
    position?: number | null,
  ): number
  closeSync?(fd: number): void
  fstatSync?(fd: number): any
  fsyncSync?(fd: number): void
  ftruncateSync?(fd: number, len?: number): void
  openSync?(path: string, flags: number | string, mode?: number): number
  constants?: Record<string, number>
  chmodSync?(path: string, mode: number): void
  chownSync?(path: string, uid: number, gid: number): void
  lchownSync?(path: string, uid: number, gid: number): void
  linkSync?(existingPath: string, newPath: string): void
  lstatSync?(path: string): any
  mkdirSync?(
    path: string,
    options?: number | { mode?: number; recursive?: boolean },
  ): void
  readFileSync?(path: string): Uint8Array
  readdirSync?(path: string, options?: { withFileTypes?: boolean }): any[]
  readlinkSync?(path: string): string
  renameSync?(oldPath: string, newPath: string): void
  rmSync?(
    path: string,
    options?: { force?: boolean; recursive?: boolean },
  ): void
  rmdirSync?(path: string): void
  statSync?(path: string): any
  symlinkSync?(target: string, path: string): void
  truncateSync?(path: string, len?: number): void
  unlinkSync?(path: string): void
  utimesSync?(path: string, atime: Date | number, mtime: Date | number): void
  writeFileSync?(
    path: string,
    data: Uint8Array,
    options?: { mode?: number },
  ): void
}

export type NodeCryptoHash = {
  copy?(): NodeCryptoHash
  update(data: Uint8Array): NodeCryptoHash
  digest(): Uint8Array
}

export type NodeCryptoModule = {
  createHash(algorithm: string): NodeCryptoHash
}

export type DenoStream = {
  readSync?(buffer: Uint8Array): number | null
  writeSync?(buffer: Uint8Array): number
}

export type DenoFileLike = DenoStream & {
  close?(): void
  rid?: number
  seekSync?(offset: number, whence: number): number
  syncSync?(): void
  statSync?(): any
  truncateSync?(len?: number): void
}

type HostReadFD = (fd: number, buffer: Uint8Array) => number | null
type HostWriteFD = (fd: number, buffer: Uint8Array) => number
// HostTextWrite writes a Go string: its UTF-8 bytes to a file descriptor, or
// its decoded text to the console.
type HostTextWrite = (data: string) => void

export type HostRuntime = {
  deno: any | null
  nodeCrypto: NodeCryptoModule | null
  nodeFS: NodeFSModule | null
  platform: string
  processObj: any | null
  getEnv(name: string): string
  getStdioHandle(fd: number): DenoFileLike | null
  readFD: HostReadFD
  writeFD: HostWriteFD
  writeStderrText: HostTextWrite
  writeStdoutText: HostTextWrite
}

export type HostRuntimeDetector = () => HostRuntime

export type MainScriptMeta = {
  url: string
  main?: boolean
}

const decoder = new TextDecoder()

function getDynamicRequire(): ((specifier: string) => unknown) | null {
  try {
    return Function(
      "return typeof require !== 'undefined' ? require : null",
    )() as ((specifier: string) => unknown) | null
  } catch {
    return null
  }
}

function writeAllSync(
  writeChunk: (chunk: Uint8Array) => number,
  buffer: Uint8Array,
): number {
  let offset = 0
  while (offset < buffer.length) {
    const n = writeChunk(buffer.subarray(offset))
    if (!Number.isFinite(n) || n < 0) {
      throw new Error(`invalid write result: ${n}`)
    }
    if (n === 0) {
      throw new Error('short write')
    }
    offset += n
  }
  return buffer.length
}

// writeAllText writes the Go bytes of data, so invalid UTF-8 reaches the
// host unchanged.
function writeAllText(
  writeChunk: (chunk: Uint8Array) => number,
  data: string,
): void {
  const bytes = stringToBytes(data)
  if (bytes.length === 0) {
    return
  }
  writeAllSync(writeChunk, bytes)
}

function detectNodeFS(processObj: any | null): NodeFSModule | null {
  if (processObj && typeof processObj.getBuiltinModule === 'function') {
    const module = processObj.getBuiltinModule('fs')
    if (
      module &&
      typeof module.readSync === 'function' &&
      typeof module.writeSync === 'function'
    ) {
      return module as NodeFSModule
    }
  }

  const requireFn = getDynamicRequire()
  if (requireFn) {
    for (const specifier of ['node:fs', 'fs']) {
      try {
        const module = requireFn(specifier) as NodeFSModule | null
        if (
          module &&
          typeof module.readSync === 'function' &&
          typeof module.writeSync === 'function'
        ) {
          return module
        }
      } catch {
        // Try the next fallback.
      }
    }
  }

  return null
}

function detectNodeCrypto(processObj: any | null): NodeCryptoModule | null {
  if (processObj && typeof processObj.getBuiltinModule === 'function') {
    const module = processObj.getBuiltinModule('crypto')
    if (module && typeof module.createHash === 'function') {
      return module as NodeCryptoModule
    }
  }

  const requireFn = getDynamicRequire()
  if (requireFn) {
    for (const specifier of ['node:crypto', 'crypto']) {
      try {
        const module = requireFn(specifier) as NodeCryptoModule | null
        if (module && typeof module.createHash === 'function') {
          return module
        }
      } catch {
        // Try the next fallback.
      }
    }
  }

  return null
}

function isASCIIAlpha(c: number): boolean {
  return (c >= 65 && c <= 90) || (c >= 97 && c <= 122)
}

function hasURLScheme(path: string): boolean {
  const len = path.length
  if (len < 2 || !isASCIIAlpha(path.charCodeAt(0))) {
    return false
  }
  for (let i = 1; i < len; i++) {
    const c = path.charCodeAt(i)
    if (c === 58) {
      return true
    }
    if (
      !isASCIIAlpha(c) &&
      (c < 48 || c > 57) &&
      c !== 43 &&
      c !== 45 &&
      c !== 46
    ) {
      return false
    }
  }
  return false
}

function isAbsoluteScriptPath(path: string): boolean {
  if (path.length === 0) return false
  const c0 = path.charCodeAt(0)
  if (c0 === 47) return true
  if (path.length >= 3 && isASCIIAlpha(c0) && path.charCodeAt(1) === 58) {
    const c2 = path.charCodeAt(2)
    return c2 === 47 || c2 === 92
  }
  return false
}

function normalizePath(path: string): string {
  return path.indexOf('\\') < 0 ? path : path.replaceAll('\\', '/')
}

function absolutePathToFileURL(path: string, isDirectory: boolean): string {
  const normalized = normalizePath(path)
  const suffix = isDirectory && !normalized.endsWith('/') ? '/' : ''
  if (
    normalized.length >= 3 &&
    isASCIIAlpha(normalized.charCodeAt(0)) &&
    normalized.charCodeAt(1) === 58 &&
    normalized.charCodeAt(2) === 47
  ) {
    return new URL('file:///' + normalized + suffix).href
  }
  return new URL('file://' + normalized + suffix).href
}

export function getCurrentWorkingDirectory(): string | null {
  const runtime = getHostRuntime()
  try {
    if (typeof runtime.processObj?.cwd === 'function') {
      return runtime.processObj.cwd()
    }
  } catch {
    // Fall through to Deno cwd.
  }

  try {
    if (typeof runtime.deno?.cwd === 'function') {
      return runtime.deno.cwd()
    }
  } catch {
    // No cwd fallback available.
  }

  return null
}

function fileURLFromScriptPath(path: string): string | null {
  try {
    if (hasURLScheme(path)) {
      return new URL(path).href
    }

    if (isAbsoluteScriptPath(path)) {
      return absolutePathToFileURL(path, false)
    }

    const cwd = getCurrentWorkingDirectory()
    if (!cwd) {
      return null
    }
    return new URL(normalizePath(path), absolutePathToFileURL(cwd, true)).href
  } catch {
    return null
  }
}

function fallbackConsoleLogWriter(): HostTextWrite {
  return (data: string) => {
    const consoleMethod = (globalThis as any).console?.log
    if (!consoleMethod) {
      return
    }
    if (data.endsWith('\n')) {
      consoleMethod.call((globalThis as any).console, data.slice(0, -1))
      return
    }
    consoleMethod.call((globalThis as any).console, data)
  }
}

// detectHostRuntime inspects globalObj for Deno and Node/Bun host capabilities
// and constructs the HostRuntime adapter used by host I/O and process control.
export function detectHostRuntime(
  globalObj: { Deno?: any; process?: any } = globalThis as any,
): HostRuntime {
  const deno = globalObj.Deno ?? null
  const processObj = globalObj.process ?? null
  const nodeFS = detectNodeFS(processObj)
  const nodeCrypto = detectNodeCrypto(processObj)

  const getStdioHandle = (fd: number): DenoFileLike | null => {
    if (!deno) {
      return null
    }
    switch (fd) {
      case 0:
        return deno.stdin ?? null
      case 1:
        return deno.stdout ?? null
      case 2:
        return deno.stderr ?? null
      default:
        return null
    }
  }

  const platform = deno?.build?.os ?? processObj?.platform ?? 'unknown'

  const getEnv = (name: string): string => {
    if (deno?.env?.get) {
      try {
        return deno.env.get(name) ?? ''
      } catch {
        return ''
      }
    }
    return processObj?.env?.[name] ?? ''
  }

  const readFD: HostReadFD = (
    fd: number,
    buffer: Uint8Array,
  ): number | null => {
    const handle = getStdioHandle(fd)
    if (handle && typeof handle.readSync === 'function') {
      return handle.readSync(buffer)
    }
    if (nodeFS) {
      return nodeFS.readSync(fd, buffer, 0, buffer.length, null)
    }
    throw new HostUnsupportedError()
  }
  const writeFD: HostWriteFD = (fd: number, buffer: Uint8Array): number => {
    const handle = getStdioHandle(fd)
    if (handle && typeof handle.writeSync === 'function') {
      return writeAllSync(
        (chunk: Uint8Array) => handle.writeSync!(chunk),
        buffer,
      )
    }
    if (nodeFS) {
      return writeAllSync(
        (chunk: Uint8Array) =>
          nodeFS.writeSync(fd, chunk, 0, chunk.length, null),
        buffer,
      )
    }
    if (fd === 1 || fd === 2) {
      fallbackConsoleLogWriter()(decoder.decode(buffer))
      return buffer.length
    }
    throw new HostUnsupportedError()
  }
  const writeStdoutText: HostTextWrite = (data: string) => {
    const handle = getStdioHandle(1)
    if (handle && typeof handle.writeSync === 'function') {
      writeAllText((chunk: Uint8Array) => handle.writeSync!(chunk), data)
      return
    }
    if (nodeFS) {
      writeAllText(
        (chunk: Uint8Array) =>
          nodeFS.writeSync(1, chunk, 0, chunk.length, null),
        data,
      )
      return
    }
    fallbackConsoleLogWriter()(jsString(data))
  }
  const writeStderrText: HostTextWrite = (data: string) => {
    const handle = getStdioHandle(2)
    if (handle && typeof handle.writeSync === 'function') {
      writeAllText((chunk: Uint8Array) => handle.writeSync!(chunk), data)
      return
    }
    if (nodeFS) {
      writeAllText(
        (chunk: Uint8Array) =>
          nodeFS.writeSync(2, chunk, 0, chunk.length, null),
        data,
      )
      return
    }
    fallbackConsoleLogWriter()(jsString(data))
  }

  return {
    deno,
    getEnv,
    getStdioHandle,
    nodeCrypto,
    nodeFS,
    platform,
    processObj,
    readFD,
    writeFD,
    writeStderrText,
    writeStdoutText,
  }
}

export class HostRuntimeOwner {
  private runtime: HostRuntime
  private detector: HostRuntimeDetector

  constructor(detector: HostRuntimeDetector = detectHostRuntime) {
    this.detector = detector
    this.runtime = detector()
  }

  current(): HostRuntime {
    return this.runtime
  }

  reset(): void {
    this.runtime = this.detector()
  }

  // setDetector installs detector as the runtime probe and refreshes the cached
  // host runtime immediately.
  setDetector(detector: HostRuntimeDetector): void {
    this.detector = detector
    this.runtime = detector()
  }
}

export const hostRuntimeOwner = new HostRuntimeOwner()

export function getHostRuntime(): HostRuntime {
  return hostRuntimeOwner.current()
}

const initialDeno = (globalThis as any).Deno
const initialProcess = (globalThis as any).process

export function resetHostRuntimeForTests(): void {
  hostRuntimeOwner.reset()
}

// setHostRuntimeDetectorForTests overrides the host runtime detector on
// hostRuntimeOwner so tests can simulate browser or runtime globals without
// mutating globalThis.process.
export function setHostRuntimeDetectorForTests(
  detector: HostRuntimeDetector = detectHostRuntime,
): void {
  hostRuntimeOwner.setDetector(detector)
}

export function restoreHostGlobalsForTests(): void {
  if (initialDeno === undefined) {
    delete (globalThis as any).Deno
  } else {
    ;(globalThis as any).Deno = initialDeno
  }
  if (initialProcess === undefined) {
    delete (globalThis as any).process
  } else {
    ;(globalThis as any).process = initialProcess
  }
  hostRuntimeOwner.setDetector(detectHostRuntime)
}

// writeHostStdoutText writes a Go string to standard output.
export function writeHostStdoutText(data: string): void {
  getHostRuntime().writeStdoutText(data)
}

// writeHostStderrText writes a Go string to standard error.
export function writeHostStderrText(data: string): void {
  getHostRuntime().writeStderrText(data)
}

// hostProcessExit returns the function that ends the host's process, or null
// where the program has no process of its own: in a page, even one where a
// bundler defines a process object, in a web worker, and in an Electron
// renderer, whose process belongs to the window.
function hostProcessExit(): ((code: number) => void) | null {
  // A worker shares the process of the program that started it.
  const { WorkerGlobalScope: workerScope } = globalThis as {
    WorkerGlobalScope?: unknown
  }
  if (typeof workerScope === 'function' && globalThis instanceof workerScope) {
    return null
  }

  // An Electron renderer has a Node process object.
  const { deno, processObj } = getHostRuntime()
  if (processObj?.type === 'renderer') {
    return null
  }

  // Deno exits through its own namespace, Node and Bun through process.
  if (typeof deno?.exit === 'function') {
    return (code) => deno.exit(code)
  }
  if (processObj?.versions?.node && typeof processObj.exit === 'function') {
    return (code) => processObj.exit(code)
  }
  return null
}

// hasHostProcess reports whether exitHostProcess can end a process.
export function hasHostProcess(): boolean {
  return hostProcessExit() !== null
}

// exitHostProcess ends the process of Node, Bun or Deno with status code. It
// returns false where the program has no process to end.
export function exitHostProcess(code: number): boolean {
  const exit = hostProcessExit()
  exit?.(code)
  return exit !== null
}

// isMainScript reports whether the module of meta is the script that the host
// was started with, rather than one that another module imported.
export function isMainScript(meta: MainScriptMeta): boolean {
  if (meta.main === true) {
    return true
  }

  const entryPath = getHostRuntime().processObj?.argv?.[1]
  if (typeof entryPath !== 'string' || entryPath === '') {
    return false
  }

  const entryURL = fileURLFromScriptPath(entryPath)
  if (!entryURL) {
    return false
  }

  try {
    return new URL(meta.url).href === entryURL
  } catch {
    return meta.url === entryURL
  }
}
