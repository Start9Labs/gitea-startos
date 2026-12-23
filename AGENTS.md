# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **This package and `forgejo-startos` are near-identical by design.** A fix to one almost always belongs in the other — check before assuming it does not.
- **`gitea-runner-startos` imports this repo at `#next`:** `startos/actions/configure` (its task sets `GITEA__actions__ENABLED`) and `mainHostId`/`uiPort` from `startos/utils`, and it gates on the `primary` health check. Renaming any of them, or a `configure` input key, breaks the runner's build or its task.
- **Read Gitea's URL from `primaryUrl.bestUsable`, never from `store.json`'s `GITEA__server__ROOT_URL`.** Despite its name that key is only the user's choice, and it stays stale while the chosen address is unpublished.
- **Keep `GITEA__session__COOKIE_NAME`, and keep `SSH_PORT` read from the binding.** A generic cookie name collides with other services on the same host and 500s the login; a hardcoded 22 shows users a port that is not listening.
