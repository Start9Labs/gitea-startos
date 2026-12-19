import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '28.5.0:0',
  releaseNotes: {
    en_US: `Updated Gitea to 28.5.0, a maintenance release.

- Security: one-time TOTP codes can no longer be reused, SSH-signed commits from non-collaborators are no longer shown as trusted, and Terraform state is no longer readable from owner visibility alone.
- Fixes an error on the first push to an empty repository with protected file patterns, and when pushing unsigned commits to a branch that requires signed commits.
- Push mirrors now sync when a branch or tag is deleted.
- Verifies OpenPGP v6 commit signatures.

Full release notes: https://github.com/go-gitea/gitea/releases/tag/v28.5.0`,
    es_ES: `Gitea actualizado a 28.5.0, una versión de mantenimiento.

- Seguridad: los códigos TOTP de un solo uso ya no se pueden reutilizar, los commits firmados con SSH por personas que no colaboran ya no se muestran como de confianza y el estado de Terraform ya no es legible solo por la visibilidad del propietario.
- Corrige un error en el primer push a un repositorio vacío con patrones de archivos protegidos, y al enviar commits sin firmar a una rama que exige commits firmados.
- Los espejos de push ahora se sincronizan cuando se elimina una rama o etiqueta.
- Verifica las firmas de commits OpenPGP v6.

Notas de la versión completas: https://github.com/go-gitea/gitea/releases/tag/v28.5.0`,
    de_DE: `Gitea auf 28.5.0 aktualisiert, ein Wartungsrelease.

- Sicherheit: Einmalige TOTP-Codes können nicht mehr wiederverwendet werden, SSH-signierte Commits von Nicht-Mitarbeitenden werden nicht mehr als vertrauenswürdig angezeigt, und der Terraform-Status ist nicht mehr allein über die Sichtbarkeit des Eigentümers lesbar.
- Behebt einen Fehler beim ersten Push in ein leeres Repository mit geschützten Dateimustern sowie beim Pushen unsignierter Commits in einen Branch, der signierte Commits verlangt.
- Push-Spiegel werden jetzt synchronisiert, wenn ein Branch oder Tag gelöscht wird.
- Prüft OpenPGP-v6-Commit-Signaturen.

Vollständige Versionshinweise: https://github.com/go-gitea/gitea/releases/tag/v28.5.0`,
    pl_PL: `Zaktualizowano Gitea do wersji 28.5.0 (wydanie konserwacyjne).

- Bezpieczeństwo: jednorazowych kodów TOTP nie można już użyć ponownie, commity podpisane SSH przez osoby niebędące współpracownikami nie są już oznaczane jako zaufane, a stan Terraform nie jest już dostępny wyłącznie na podstawie widoczności właściciela.
- Naprawia błąd przy pierwszym pushu do pustego repozytorium z chronionymi wzorcami plików oraz przy wypychaniu niepodpisanych commitów do gałęzi wymagającej podpisanych commitów.
- Lustra push synchronizują się teraz po usunięciu gałęzi lub tagu.
- Weryfikuje podpisy commitów OpenPGP v6.

Pełne informacje o wydaniu: https://github.com/go-gitea/gitea/releases/tag/v28.5.0`,
    fr_FR: `Gitea mis à jour vers 28.5.0, une version de maintenance.

- Sécurité : les codes TOTP à usage unique ne peuvent plus être réutilisés, les commits signés en SSH par des non-collaborateurs ne sont plus affichés comme fiables, et l’état Terraform n’est plus lisible sur la seule base de la visibilité du propriétaire.
- Corrige une erreur lors du premier push vers un dépôt vide avec des motifs de fichiers protégés, et lors de l’envoi de commits non signés vers une branche qui exige des commits signés.
- Les miroirs push se synchronisent désormais lorsqu’une branche ou une étiquette est supprimée.
- Vérifie les signatures de commits OpenPGP v6.

Notes de version complètes : https://github.com/go-gitea/gitea/releases/tag/v28.5.0`,
  },
  migrations: {
    down: IMPOSSIBLE,
  },
})
