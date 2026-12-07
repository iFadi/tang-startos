export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting Tang key server': 0,
  'Key server': 1,
  'Tang is answering with its advertisement': 2,
  'Tang is not answering yet': 3,
  // interfaces.ts
  'Key Server': 4,
  'Plain-HTTP endpoint that Clevis clients contact at boot. Restrict who can reach it on your router.': 5,
  // actions/showThumbprints.ts
  'Show Key Thumbprints': 6,
  'Shows the thumbprint of each signing key. Compare it with what clevis shows when you bind a server.': 7,
  'Signing key thumbprints': 8,
  'No signing keys found. Start the service once to create them.': 9,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
