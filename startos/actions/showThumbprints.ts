import { i18n } from '../i18n/index.js'
import { sdk } from '../sdk.js'
import { dataMountpoint } from '../utils.js'

/**
 * Shows the signing key thumbprints, so the value `clevis luks bind` asks to trust can be
 * compared against the server itself instead of being accepted blindly over the network.
 */
export const showThumbprints = sdk.Action.withoutInput(
  'show-thumbprints',
  async ({ effects }) => ({
    name: i18n('Show Key Thumbprints'),
    description: i18n(
      'Shows the thumbprint of each signing key. Compare it with what clevis shows when you bind a server.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  async ({ effects }) => {
    const mounts = sdk.Mounts.of().mountVolume({
      volumeId: 'main',
      subpath: null,
      mountpoint: dataMountpoint,
      readonly: true,
    })
    const out = await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'main' },
      mounts,
      'tang-thumbprints',
      async (sub) =>
        sub.exec([
          '/usr/local/bin/tang-show-keys-dir',
          `${dataMountpoint}/keys`,
        ]),
    )
    const value = out.stdout.toString().trim()
    return {
      version: '1',
      title: i18n('Signing key thumbprints'),
      message: value
        ? null
        : i18n('No signing keys found. Start the service once to create them.'),
      result: value
        ? {
            type: 'single',
            value,
            copyable: true,
            qr: false,
            masked: false,
            launchable: false,
          }
        : null,
    }
  },
)
