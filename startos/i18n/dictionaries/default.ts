export const DEFAULT_LANG = 'en_US'

/**
 * Every user-facing string, in display order. Append new strings at the end:
 * `setupI18n` keys translations by index.
 */
const keys = [
  'Starting Tang key server',
  'Key server',
  'Tang is answering with its advertisement',
  'Tang is not answering yet',
  'Key Server',
  'Plain-HTTP endpoint that Clevis clients contact at boot. Restrict who can reach it on your router.',
  'Show Key Thumbprints',
  'Shows the thumbprint of each signing key. Compare it with what clevis shows when you bind a server.',
  'Signing key thumbprints',
  'No signing keys found. Start the service once to create them.',
] as const

type Key = (typeof keys)[number]

export const defaultDict = Object.fromEntries(
  keys.map((key, index) => [key, index]),
) as Record<Key, number>

export const translations = {
  en_US: Object.fromEntries(keys.map((key, index) => [index, key])) as Record<
    number,
    string
  >,
}
