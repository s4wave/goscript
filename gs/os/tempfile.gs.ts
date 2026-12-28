import * as $ from "@goscript/builtin/index.js";
import { ErrUnimplemented } from "./error.gs.js";
import { O_CREATE, O_EXCL, O_RDWR, TempDir } from "./file_constants_js.gs.js";
import { Mkdir } from "./file_js.gs.js";
import { createHostFile, File, getDeno, getNodeFS, newHostError } from "./types_js.gs.js";
import { getCallbackFS } from "./callbackfs.js";
import { openFileNolog } from "./file_unix_js.gs.js";

const tempRandomBytes = new Uint8Array(4)

export function joinPath(dir: string, file: string): string {
  if (dir === "" || dir === ".") {
    return file
  }
  if (file === "") {
    return dir
  }
  const dirSlash = dir.charCodeAt(dir.length - 1) === 47
  const fileSlash = file.charCodeAt(0) === 47
  if (dirSlash && fileSlash) {
    return dir + file.slice(1)
  }
  if (dirSlash || fileSlash) {
    return dir + file
  }
  return dir + "/" + file
}

function nextTempPath(dir: string, pattern: string): [string, $.GoError] {
  const baseDir = dir === "" ? TempDir() : dir
  const [suffix, err] = nextRandom()
  if (err !== null) {
    return ["", err]
  }
  const star = pattern.lastIndexOf("*")
  const name =
    star >= 0
      ? pattern.slice(0, star) + suffix + pattern.slice(star + 1)
      : pattern + suffix
  return [joinPath(baseDir, name), null]
}

function nextRandom(): [string, $.GoError] {
  const crypto = globalThis.crypto
  if (!crypto || typeof crypto.getRandomValues !== "function") {
    return ["", ErrUnimplemented]
  }
  crypto.getRandomValues(tempRandomBytes)
  const value =
    tempRandomBytes[0] |
    (tempRandomBytes[1] << 8) |
    (tempRandomBytes[2] << 16) |
    (tempRandomBytes[3] << 24)
  return [(value >>> 0).toString(10), null]
}

async function createTempFile(path: string): Promise<[File | null, $.GoError]> {
  const denoObj = getDeno()
  if (denoObj?.openSync) {
    try {
      const handle = denoObj.openSync(path, {
        createNew: true,
        mode: 0o600,
        read: true,
        write: true,
      })
      return [createHostFile(path, handle?.rid ?? -1, handle), null]
    } catch (err) {
      return [null, newHostError(err, "open", path)]
    }
  }

  const nodeFS = getNodeFS()
  if (nodeFS?.openSync) {
    try {
      return [createHostFile(path, nodeFS.openSync(path, "wx+", 0o600)), null]
    } catch (err) {
      return [null, newHostError(err, "open", path)]
    }
  }

  if (getCallbackFS() !== null) {
    return openFileNolog(path, O_RDWR | O_CREATE | O_EXCL, 0o600)
  }

  return [null, ErrUnimplemented]
}

export async function CreateTemp(dir: string, pattern: string): Promise<[File | null, $.GoError]> {
  const template = pattern === "" ? "tmp-*" : pattern
  let lastErr: $.GoError = ErrUnimplemented
  for (let i = 0; i < 16; i++) {
    const [path, randErr] = nextTempPath(dir, template)
    if (randErr !== null) {
      return [null, randErr]
    }
    const [file, err] = await createTempFile(path)
    if (err === null) {
      return [file, null]
    }
    lastErr = err
  }
  return [null, lastErr]
}

export async function MkdirTemp(dir: string, pattern: string): Promise<[string, $.GoError]> {
  const template = pattern === "" ? "tmp-*" : pattern
  let lastErr: $.GoError = ErrUnimplemented
  for (let i = 0; i < 16; i++) {
    const [path, randErr] = nextTempPath(dir, template)
    if (randErr !== null) {
      return ["", randErr]
    }
    const err = await Mkdir(path, 0o700)
    if (err === null) {
      return [path, null]
    }
    lastErr = err
  }
  return ["", lastErr]
}
