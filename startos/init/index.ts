import { actions } from '../actions/index.js'
import { restoreInit } from '../backups.js'
import { dependencies } from '../dependencies.js'
import { setInterfaces } from '../interfaces.js'
import { sdk } from '../sdk.js'
import { versionGraph } from '../versions/index.js'

export const init = sdk.setupInit(
  restoreInit,
  versionGraph,
  setInterfaces,
  actions,
  dependencies,
)

// Required by the StartOS 0.4 lifecycle for update, uninstall and shutdown.
export const uninit = sdk.setupUninit(versionGraph)
