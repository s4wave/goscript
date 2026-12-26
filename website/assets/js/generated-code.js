// generatedMainGuard matches the end of a compiled main file. Fixtures that the
// compliance tests skip still call main() there.
const generatedMainGuard =
  /if\s*\(\s*\$\.isMainScript\s*\(\s*import\.meta\s*\)\s*\)\s*\{\s*(?:await\s+)?(?:\$\.runMain\s*\(\s*main\s*\)|main\s*\(\s*\));?\s*\}/g

export function stripGeneratedMainGuard(code) {
  return code.replace(generatedMainGuard, '')
}
