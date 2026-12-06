import { sdk } from './sdk.js'

// The Tang keys are the whole state of this package and must be in every backup.
export const { createBackup, restoreInit } = sdk.setupBackups(
  async ({ effects }) => sdk.Backups.ofVolumes('main'),
)
