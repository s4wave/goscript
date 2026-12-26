// PathSeparator OS-specific path separator.
export let PathSeparator: number = 47

// PathListSeparator OS-specific path list separator.
export let PathListSeparator: number = 58

// IsPathSeparator reports whether c is a directory separator character.
export function IsPathSeparator(c: number): boolean {
	return 47 == c
}

// splitPath returns the base name and parent directory.
export function splitPath(path: string): [string, string] {
	const len = path.length
	let start = 0
	// Remove all but one leading slash.
	while (len - start > 1 && path.charCodeAt(start) === 47 && path.charCodeAt(start + 1) === 47) {
		start++
	}

	let end = len
	// Remove trailing slashes, keeping a lone leading slash.
	while (end - start > 1 && path.charCodeAt(end - 1) === 47) {
		end--
	}

	if (end - start <= 1) {
		return [".", start === 0 && end === len ? path : path.slice(start, end)]
	}

	const slash = path.lastIndexOf("/", end - 2)
	if (slash < start) {
		return [".", start === 0 && end === len ? path : path.slice(start, end)]
	}
	if (slash === start) {
		return ["/", path.slice(slash + 1, end)]
	}
	return [path.slice(start, slash), path.slice(slash + 1, end)]
}
