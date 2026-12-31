import { configDefaults, defineConfig } from 'vitest/config'
import { existsSync, globSync } from 'node:fs'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const root = fileURLToPath(new URL('.', import.meta.url))

// Handwritten packages in gs/ import some packages that the compiler emits
// from Go source, such as net/url. Resolve those to their snapshot in
// tests/deps, and every other package to gs/, as tsconfig.json does.
const compiledPackages = globSync('**/index.ts', {
  cwd: resolve(root, 'tests/deps'),
})
  .filter((path) => !existsSync(resolve(root, 'gs', path)))
  .map((path) => ({
    find: '@goscript/' + path.replaceAll('\\', '/').replace(/\.ts$/, '.js'),
    replacement: resolve(root, 'tests/deps', path),
  }))

export default defineConfig({
  test: {
    exclude: [
      ...configDefaults.exclude,
      '.tmp',
      'dist',
      'vendor',
      '**/vendor',
      '**/tests.browser.test.ts',
      'website/tests/**', // Browser-only tests, run separately with website/vitest.config.ts
    ],
  },
  resolve: {
    alias: [
      ...compiledPackages,
      // Map @goscript/*.js to gs/*.ts for existing handwritten sources
      {
        find: /^@goscript\/(.*)\.js$/,
        replacement: resolve(root, 'gs/$1.ts'),
      },
      // Map @goscript/* to gs/*, including explicit .ts specifiers from compiler output
      {
        find: /^@goscript\/(.*)$/,
        replacement: resolve(root, 'gs/$1'),
      },
    ],
  },
})
