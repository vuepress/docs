import path from 'node:path'

import { defineHopeConfig } from 'oxc-config-hope/oxlint'

process.env.OXLINT_TSGOLINT_PATH ??= path.resolve(
  import.meta.dirname,
  `node_modules/.bin/tsrs-lint${process.platform === 'win32' ? '.cmd' : ''}`,
)
process.env.TSRS_LINT_RUN_EXTERNAL_CODE ??= '1'

export default defineHopeConfig({
  ignore: [
    'docs/.vuepress/.cache/**',
    'docs/.vuepress/.temp/**',
    'docs/.vuepress/dist/**',
  ],

  node: ['docs/.vuepress/**/*.ts', 'scripts/**/*.ts', '*.config.ts'],
  vue: true,

  options: {
    typeAware: true,
    typeCheck: true,
  },

  rules: {
    // we use warning comments like todo, fixme
    'no-warning-comments': 'off',
  },
})
