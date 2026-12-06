import { i18n } from './i18n/index.js'
import { sdk } from './sdk.js'
import { dataMountpoint, tangPort } from './utils.js'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Tang key server'))

  const mounts = sdk.Mounts.of().mountVolume({
    volumeId: 'main',
    subpath: null,
    mountpoint: dataMountpoint,
    readonly: false,
  })
  const sub = await sdk.SubContainer.of(
    effects,
    { imageId: 'main' },
    mounts,
    'tang-sub',
  )

  return sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: sub,
    exec: {
      command: ['/usr/local/bin/entrypoint.sh'],
      env: { TANG_PORT: String(tangPort) },
    },
    ready: {
      display: i18n('Key server'),
      fn: async () => {
        const res = await sub.exec(['/usr/local/bin/health-check.sh'], {
          timeout: 10_000,
        })
        return res.exitCode === 0
          ? {
              result: 'success',
              message: i18n('Tang is answering with its advertisement'),
            }
          : { result: 'starting', message: i18n('Tang is not answering yet') }
      },
    },
    requires: [],
  })
})
