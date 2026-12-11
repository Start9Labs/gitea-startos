import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '28.4.0:2',
  releaseNotes: {
    en_US:
      'Backups now remove the copies of Gitea’s search indexes and server logs that earlier backups left on the backup target.',
    es_ES:
      'Las copias de seguridad ahora eliminan las copias de los índices de búsqueda y los registros del servidor de Gitea que dejaron en el destino las copias de seguridad anteriores.',
    de_DE:
      'Sicherungen entfernen jetzt die Kopien der Suchindizes und Serverprotokolle von Gitea, die frühere Sicherungen auf dem Sicherungsziel hinterlassen haben.',
    pl_PL:
      'Kopie zapasowe usuwają teraz kopie indeksów wyszukiwania i dzienników serwera Gitea pozostawione w miejscu docelowym przez wcześniejsze kopie zapasowe.',
    fr_FR:
      'Les sauvegardes suppriment désormais les copies des index de recherche et des journaux du serveur Gitea laissées sur la destination par les sauvegardes précédentes.',
  },
  migrations: {
    down: IMPOSSIBLE,
  },
})
