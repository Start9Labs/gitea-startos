import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '29.0.0:0',
  releaseNotes: {
    en_US: `Updated Gitea to 29.0.0, a major release with more than 150 security fixes. Back up before updating: returning to an older version requires a backup made beforehand.

**What to expect**

- Everyone has to sign in again.
- Gitea repacks most active repositories after the update, so expect higher CPU and disk load for a while.

**Breaking changes**

- Access tokens in URLs (\`?token=\` or \`?access_token=\`) are ignored by default. Send them in the \`Authorization\` header instead.
- \`pull_request\` workflows run on a test merge with the target branch, and \`pull_request_target\` workflows always run from the default branch. Expressions in \`uses\` are rejected.
- Repositories with the Code unit disabled can no longer be cloned.
- Imports and pull mirrors no longer support local paths or \`file://\` URLs. To keep a pull mirror syncing, change its address to an HTTPS or SSH URL in the repository settings.
- Teams sharing a name within an organization are renamed, keeping the oldest one's name.
- New repositories delete a pull request's branch after merging by default.
- The API lists only open pull requests unless you pass a \`state\`.
- DSA SSH keys, OpenID 2.0 sign-in, and Git's dumb HTTP protocol are no longer supported. OpenID Connect still works.

**Features**

- Merge queues, code suggestions, and multi-line review comments
- Runner groups and OpenID Connect tokens for Actions
- Automated project boards, immutable releases, a dashboard overview, and wiki directories
- Mirrors and migrations over SSH, and expiration dates for access tokens and deploy keys

Full release notes: https://github.com/go-gitea/gitea/releases/tag/v29.0.0`,
    es_ES: `Gitea actualizado a 29.0.0, una versión principal con más de 150 correcciones de seguridad. Haz una copia de seguridad antes de actualizar: para volver a una versión anterior se necesita una copia hecha previamente.

**Qué esperar**

- Todos los usuarios deben volver a iniciar sesión.
- Gitea reempaqueta la mayoría de los repositorios activos tras la actualización, por lo que durante un tiempo aumentará la carga de CPU y disco.

**Cambios incompatibles**

- De forma predeterminada, se ignoran los tokens de acceso en las URL (\`?token=\` o \`?access_token=\`). Envíalos en la cabecera \`Authorization\`.
- Los flujos de trabajo \`pull_request\` se ejecutan sobre una fusión de prueba con la rama de destino, y los \`pull_request_target\` siempre desde la rama predeterminada. Se rechazan las expresiones en \`uses\`.
- Ya no se pueden clonar los repositorios con la unidad de código desactivada.
- Las importaciones y los espejos de pull ya no admiten rutas locales ni URL \`file://\`. Para que un espejo de pull siga sincronizándose, cambia su dirección a una URL HTTPS o SSH en los ajustes del repositorio.
- Los equipos con el mismo nombre dentro de una organización se renombran; el más antiguo conserva el suyo.
- Los repositorios nuevos eliminan por defecto la rama de un pull request tras fusionarlo.
- La API solo lista los pull requests abiertos si no se indica \`state\`.
- Ya no se admiten las claves SSH DSA, el inicio de sesión con OpenID 2.0 ni el protocolo HTTP «dumb» de Git. OpenID Connect sigue funcionando.

**Funciones**

- Colas de fusión, sugerencias de código y comentarios de revisión de varias líneas
- Grupos de runners y tokens OpenID Connect para Actions
- Tableros de proyecto automatizados, versiones inmutables, un resumen en el panel y directorios en la wiki
- Réplicas y migraciones por SSH, y fechas de caducidad para tokens de acceso y claves de despliegue

Notas de la versión completas: https://github.com/go-gitea/gitea/releases/tag/v29.0.0`,
    de_DE: `Gitea auf 29.0.0 aktualisiert, ein Hauptrelease mit mehr als 150 Sicherheitskorrekturen. Erstelle vor dem Update ein Backup: Die Rückkehr zu einer älteren Version erfordert ein zuvor erstelltes Backup.

**Was dich erwartet**

- Alle müssen sich erneut anmelden.
- Gitea packt nach dem Update die meisten aktiven Repositories neu, daher ist eine Zeit lang mit höherer CPU- und Festplattenlast zu rechnen.

**Inkompatible Änderungen**

- Zugriffstoken in URLs (\`?token=\` oder \`?access_token=\`) werden standardmäßig ignoriert. Sende sie stattdessen im \`Authorization\`-Header.
- \`pull_request\`-Workflows laufen auf einem Test-Merge mit dem Zielbranch, \`pull_request_target\`-Workflows immer vom Standardbranch. Ausdrücke in \`uses\` werden abgelehnt.
- Repositories mit deaktivierter Code-Einheit können nicht mehr geklont werden.
- Importe und Pull-Spiegel unterstützen keine lokalen Pfade oder \`file://\`-URLs mehr. Damit ein Pull-Spiegel weiter synchronisiert wird, ändere seine Adresse in den Repository-Einstellungen auf eine HTTPS- oder SSH-URL.
- Teams mit gleichem Namen innerhalb einer Organisation werden umbenannt; das älteste behält seinen Namen.
- Neue Repositories löschen den Branch eines Pull Requests nach dem Merge standardmäßig.
- Die API listet ohne Angabe von \`state\` nur offene Pull Requests auf.
- DSA-SSH-Schlüssel, die Anmeldung mit OpenID 2.0 und Gits „Dumb HTTP“-Protokoll werden nicht mehr unterstützt. OpenID Connect funktioniert weiterhin.

**Funktionen**

- Merge-Warteschlangen, Codevorschläge und mehrzeilige Review-Kommentare
- Runner-Gruppen und OpenID-Connect-Token für Actions
- Automatisierte Projektboards, unveränderliche Releases, eine Dashboard-Übersicht und Wiki-Verzeichnisse
- Spiegel und Migrationen über SSH sowie Ablaufdaten für Zugriffstoken und Deploy-Schlüssel

Vollständige Versionshinweise: https://github.com/go-gitea/gitea/releases/tag/v29.0.0`,
    pl_PL: `Zaktualizowano Gitea do wersji 29.0.0, głównego wydania z ponad 150 poprawkami bezpieczeństwa. Przed aktualizacją wykonaj kopię zapasową: powrót do starszej wersji wymaga kopii utworzonej wcześniej.

**Czego się spodziewać**

- Wszyscy muszą zalogować się ponownie.
- Po aktualizacji Gitea przepakowuje większość aktywnych repozytoriów, więc przez pewien czas obciążenie procesora i dysku będzie większe.

**Zmiany niezgodne wstecz**

- Tokeny dostępu w adresach URL (\`?token=\` lub \`?access_token=\`) są domyślnie ignorowane. Wysyłaj je w nagłówku \`Authorization\`.
- Przepływy pracy \`pull_request\` działają na próbnym scaleniu z gałęzią docelową, a \`pull_request_target\` zawsze z gałęzi domyślnej. Wyrażenia w \`uses\` są odrzucane.
- Nie można już klonować repozytoriów z wyłączoną sekcją kodu.
- Importy i kopie lustrzane typu pull nie obsługują już ścieżek lokalnych ani adresów \`file://\`. Aby kopia nadal się synchronizowała, zmień jej adres na URL HTTPS lub SSH w ustawieniach repozytorium.
- Zespoły o tej samej nazwie w jednej organizacji otrzymują nowe nazwy; najstarszy zachowuje swoją.
- Nowe repozytoria domyślnie usuwają gałąź pull requesta po scaleniu.
- API zwraca tylko otwarte pull requesty, jeśli nie podano \`state\`.
- Klucze SSH DSA, logowanie OpenID 2.0 i protokół „dumb HTTP” Gita nie są już obsługiwane. OpenID Connect nadal działa.

**Funkcje**

- Kolejki scalania, sugestie kodu i wielowierszowe komentarze w recenzjach
- Grupy runnerów i tokeny OpenID Connect dla Actions
- Automatyzacja tablic projektów, niezmienne wydania, przegląd na pulpicie i katalogi w wiki
- Kopie lustrzane i migracje przez SSH oraz daty wygaśnięcia tokenów dostępu i kluczy wdrożeniowych

Pełne informacje o wydaniu: https://github.com/go-gitea/gitea/releases/tag/v29.0.0`,
    fr_FR: `Gitea mis à jour vers 29.0.0, une version majeure avec plus de 150 correctifs de sécurité. Faites une sauvegarde avant la mise à jour : revenir à une version antérieure nécessite une sauvegarde effectuée au préalable.

**À quoi s’attendre**

- Tout le monde doit se reconnecter.
- Gitea recompresse la plupart des dépôts actifs après la mise à jour ; attendez-vous à une charge processeur et disque plus élevée pendant un certain temps.

**Changements incompatibles**

- Les jetons d’accès dans les URL (\`?token=\` ou \`?access_token=\`) sont ignorés par défaut. Envoyez-les dans l’en-tête \`Authorization\`.
- Les workflows \`pull_request\` s’exécutent sur une fusion de test avec la branche cible, et les workflows \`pull_request_target\` toujours depuis la branche par défaut. Les expressions dans \`uses\` sont refusées.
- Les dépôts dont l’unité Code est désactivée ne peuvent plus être clonés.
- Les imports et les miroirs pull ne prennent plus en charge les chemins locaux ni les URL \`file://\`. Pour qu’un miroir pull continue à se synchroniser, remplacez son adresse par une URL HTTPS ou SSH dans les paramètres du dépôt.
- Les équipes portant le même nom dans une organisation sont renommées ; la plus ancienne garde le sien.
- Les nouveaux dépôts suppriment par défaut la branche d’une pull request après la fusion.
- L’API ne liste que les pull requests ouvertes si \`state\` n’est pas indiqué.
- Les clés SSH DSA, la connexion OpenID 2.0 et le protocole « dumb HTTP » de Git ne sont plus pris en charge. OpenID Connect fonctionne toujours.

**Fonctionnalités**

- Files de fusion, suggestions de code et commentaires de revue sur plusieurs lignes
- Groupes de runners et jetons OpenID Connect pour Actions
- Tableaux de projet automatisés, versions immuables, vue d’ensemble du tableau de bord et répertoires dans le wiki
- Miroirs et migrations via SSH, et dates d’expiration pour les jetons d’accès et les clés de déploiement

Notes de version complètes : https://github.com/go-gitea/gitea/releases/tag/v29.0.0`,
  },
  migrations: {
    down: IMPOSSIBLE,
  },
})
