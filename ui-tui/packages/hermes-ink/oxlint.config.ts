import { resolve } from 'node:path'

import { defineConfig } from 'oxlint'

import { createSharedConfig } from '../../../oxlint.config.shared.mts'

const config = defineConfig(
  createSharedConfig({
    tsRules: {
      'typescript/await-thenable': 'error',
      'typescript/consistent-type-imports': 'off',
      'no-constant-condition': 'off',
      'no-empty': 'off',
      'no-redeclare': 'off',
      'react-hooks/exhaustive-deps': 'off'
    }
  })
)

// Oxlint only accepts these options at the root. The TUI already supplies
// the same shared options when it lints this package from its workspace.
if (process.cwd() === resolve(import.meta.dirname, '../..')) {
  delete config.options
}

export default config
