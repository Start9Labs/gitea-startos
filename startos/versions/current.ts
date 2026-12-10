import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '28.4.0:1',
  releaseNotes: {
    en_US:
      'Backups leave out Gitea’s search indexes and server logs. Copies made by earlier backups stay on the backup target.',
    es_ES:
      'Las copias de seguridad no incluyen los índices de búsqueda ni los registros del servidor de Gitea. Las copias hechas por copias de seguridad anteriores permanecen en el destino.',
    de_DE:
      'Sicherungen enthalten die Suchindizes und Serverprotokolle von Gitea nicht. Von früheren Sicherungen angelegte Kopien bleiben auf dem Sicherungsziel.',
    pl_PL:
      'Kopie zapasowe nie obejmują indeksów wyszukiwania ani dzienników serwera Gitea. Kopie utworzone przez wcześniejsze kopie zapasowe pozostają w miejscu docelowym.',
    fr_FR:
      'Les sauvegardes n’incluent pas les index de recherche ni les journaux du serveur Gitea. Les copies faites par les sauvegardes précédentes restent sur la destination.',
  },
  migrations: {
    down: IMPOSSIBLE,
  },
})
