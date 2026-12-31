import { configDefaults, defineConfig } from 'vitest/config'
import { existsSync, globSync } from 'node:fs'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

// Type checking builds the native dependencies once. Keep handwritten
// packages in gs/ so all tests share the same runtime and type registry.
const root = fileURLToPath(new URL('.', import.meta.url))
const native = resolve(root, '.tmp/http-native/@goscript')
const nativeAliases = globSync('**/*.ts', { cwd: native })
  .filter(path => !existsSync(resolve(root, 'gs', path)))
  .map(path => ({
    find: '@goscript/' + path.replaceAll('\\', '/').replace(/\.ts$/, '.js'),
    replacement: resolve(native, path),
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
      {
        find: '@goscript/crypto/index.js',
        replacement: resolve(
          fileURLToPath(new URL('.', import.meta.url)),
          'tests/deps/crypto/index.ts',
        ),
      },
      {
        find: '@goscript/regexp/index.js',
        replacement: resolve(
          fileURLToPath(new URL('.', import.meta.url)),
          'tests/deps/regexp/index.ts',
        ),
      },
      {
        find: '@goscript/regexp/syntax/index.js',
        replacement: resolve(
          fileURLToPath(new URL('.', import.meta.url)),
          'tests/deps/regexp/syntax/index.ts',
        ),
      },
      ...nativeAliases,
      // Map @goscript/*.js to gs/*.ts for existing handwritten sources
      {
        find: /^@goscript\/(.*)\.js$/,
        replacement: resolve(
          fileURLToPath(new URL('.', import.meta.url)),
          'gs/$1.ts',
        ),
      },
      // Map @goscript/* to gs/*, including explicit .ts specifiers from compiler output
      {
        find: /^@goscript\/(.*)$/,
        replacement: resolve(
          fileURLToPath(new URL('.', import.meta.url)),
          'gs/$1',
        ),
      },
    ],
  },
})
