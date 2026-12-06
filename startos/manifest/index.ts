import { setupManifest } from '@start9labs/start-sdk'
import { short, long } from './i18n.js'

export const manifest = setupManifest({
  id: 'tang',
  title: 'Tang Key Server',
  license: 'GPL-3.0-or-later',
  packageRepo: 'https://github.com/iFadi/tang-startos',
  upstreamRepo: 'https://github.com/latchset/tang',
  marketingUrl: 'https://github.com/latchset/tang',
  donationUrl: null,
  description: { short, long },
  volumes: ['main'],
  images: {
    main: {
      source: {
        dockerBuild: {},
      },
      arch: ['x86_64'],
    },
  },
})
