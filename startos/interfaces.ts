import { i18n } from './i18n/index.js'
import { sdk } from './sdk.js'
import { tangHostId, tangInterfaceId, tangPort } from './utils.js'

/**
 * One raw TCP binding without TLS. Tang's protocol is safe over plain HTTP by design, and the
 * initramfs clients (Clevis) do not carry the StartOS root CA, so a TLS-wrapped port would be
 * unusable for them.
 */
export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const multi = sdk.MultiHost.of(effects, tangHostId)
  const origin = await multi.bindPort(tangPort, {
    protocol: null,
    addSsl: null,
    preferredExternalPort: tangPort,
    secure: { ssl: false },
  })
  const tang = sdk.createInterface(effects, {
    name: i18n('Key Server'),
    id: tangInterfaceId,
    description: i18n(
      'Plain-HTTP endpoint that Clevis clients contact at boot. Restrict who can reach it on your router.',
    ),
    type: 'api',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })
  return [await origin.export([tang])]
})
