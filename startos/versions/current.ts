import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '15.0.0:3',
  releaseNotes: [
    'First public release.',
    'Built with StartOS SDK 4.1.0 (needs StartOS 0.4.1 or later).',
    "The package now carries Tang's own license, GPL-3.0-or-later.",
    'Signed with the key published at https://github.com/iFadi/startos-signing-key.',
  ].join('\n'),
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})
