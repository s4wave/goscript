export function formatCompileError(err) {
  const diagnostics = err?.diagnostics
  if (!Array.isArray(diagnostics) || diagnostics.length === 0) {
    return err?.message || 'compile failed'
  }
  if (diagnostics.length === 1) {
    return formatDiagnostic(diagnostics[0])
  }
  let out = formatDiagnostic(diagnostics[0])
  for (let i = 1; i < diagnostics.length; i++) {
    out += '; ' + formatDiagnostic(diagnostics[i])
  }
  return out
}

export function formatDiagnostic(diagnostic) {
  let prefix = ''
  const position = diagnostic?.position
  if (position?.line > 0) {
    const file = position.displayFile || position.file
    if (file) {
      prefix =
        position.column > 0
          ? file + ':' + position.line + ':' + position.column
          : file + ':' + position.line
    }
  }
  const code = diagnostic?.code
  if (code) {
    prefix = prefix === '' ? code : prefix + ': ' + code
  }
  const message = diagnostic?.message || 'compile failed'
  let text = prefix === '' ? message : prefix + ': ' + message
  if (diagnostic?.detail) {
    text += ' (' + diagnostic.detail + ')'
  }
  return text
}
