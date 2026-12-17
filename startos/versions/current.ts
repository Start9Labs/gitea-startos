import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '28.4.0:3',
  releaseNotes: {
    en_US: 'The Web Interface health check is more reliable.',
    es_ES: 'La comprobación del estado de la interfaz web es más fiable.',
    de_DE: 'Die Statusprüfung der Weboberfläche ist zuverlässiger.',
    pl_PL: 'Sprawdzanie stanu interfejsu WWW jest bardziej niezawodne.',
    fr_FR: 'La vérification de l’état de l’interface web est plus fiable.',
  },
  migrations: {
    down: IMPOSSIBLE,
  },
})
