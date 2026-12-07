import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '15:4',
  releaseNotes: {
    en_US:
      'The service is now also available in Spanish, German, Polish and French, and its Instructions tab links to the Tang documentation. Your keys and the servers bound to them are not affected.',
    es_ES:
      'El servicio ahora también está disponible en español, alemán, polaco y francés, y su pestaña de instrucciones enlaza con la documentación de Tang. Tus claves y los servidores vinculados a ellas no se ven afectados.',
    de_DE:
      'Der Dienst ist jetzt auch auf Spanisch, Deutsch, Polnisch und Französisch verfügbar, und der Reiter mit der Anleitung verlinkt die Tang-Dokumentation. Deine Schlüssel und die daran gebundenen Server sind nicht betroffen.',
    pl_PL:
      'Usługa jest teraz dostępna także po hiszpańsku, niemiecku, polsku i francusku, a karta z instrukcjami zawiera odnośniki do dokumentacji Tang. Twoje klucze i powiązane z nimi serwery pozostają bez zmian.',
    fr_FR:
      'Le service est désormais aussi disponible en espagnol, allemand, polonais et français, et son onglet Instructions renvoie à la documentation de Tang. Vos clés et les serveurs qui y sont liés ne sont pas affectés.',
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})
