import { T } from '@start9labs/start-sdk'
import { createAdmin } from './actions/createAdmin'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { primaryUrl } from './primaryUrl'
import { sdk } from './sdk'
import { httpInterfaceId, mainHostId, mount, sshInterfaceId } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  /**
   * ======================== Setup (optional) ========================
   *
   * In this section, we fetch any resources or run any desired preliminary commands.
   */
  console.info(i18n('Starting Gitea!'))

  const store = await storeJson.read().const(effects)

  if (!store) {
    throw new Error(i18n('Store not found'))
  }

  const {
    GITEA__security__SECRET_KEY,
    GITEA__service__DISABLE_REGISTRATION,
    smtp,
    config,
    signing,
    signingKey,
  } = store

  let smtpCredentials: T.SmtpValue | null = null

  if (smtp.selection === 'system') {
    smtpCredentials = await sdk.getSystemSmtp(effects).const()
    const customFrom = smtp.value.customFrom as string | undefined
    if (smtpCredentials && customFrom) smtpCredentials.from = customFrom
  } else if (smtp.selection === 'custom') {
    const p = smtp.value.provider.value
    smtpCredentials = {
      host: p.host,
      port: Number(p.security.value.port),
      from: p.from,
      username: p.username,
      password: p.password,
      security: p.security.selection,
    }
  }

  let mailer: GiteaMailer = {
    GITEA__mailer__ENABLED: 'false',
  }
  if (smtpCredentials) {
    mailer = {
      GITEA__mailer__ENABLED: 'true',
      GITEA__mailer__PROTOCOL:
        smtpCredentials.security === 'tls' ? 'smtps' : 'smtp+starttls',
      GITEA__mailer__SMTP_ADDR: smtpCredentials.host,
      GITEA__mailer__SMTP_PORT: String(smtpCredentials.port),
      GITEA__mailer__FROM: smtpCredentials.from,
      GITEA__mailer__USER: smtpCredentials.username,
    }
    if (smtpCredentials.password)
      mailer.GITEA__mailer__PASSWD = smtpCredentials.password
  }

  const rootUrl = await primaryUrl.bestUsable(effects).const()
  if (!rootUrl) {
    throw new Error(i18n('Gitea has no address to use as its primary URL'))
  }

  // Gitea's `main` host carries both interfaces, so one subscription resolves
  // everything we need off it: the ssh external port (for SSH_PORT) and our own
  // http bridge URL for the in-box health check. The bridge URL replaces the
  // retired `gitea.startos` DNS name so the check no longer rides the Tor/DNS
  // layer; returning just these two values keeps `main` from re-running on
  // unrelated host churn.
  const { sshPort, healthUrl } = await sdk.host
    .getOwn(effects, mainHostId, (host) => {
      if (!host) return { sshPort: null, healthUrl: undefined }
      const ifaces = Object.values(host.bindings).flatMap((b) =>
        Object.values(b.interfaces),
      )
      const http = ifaces.find((i) => i.id === httpInterfaceId)
      const ssh = ifaces.find((i) => i.id === sshInterfaceId)
      return {
        sshPort: ssh
          ? (ssh.addressInfo.filter({ exclude: { kind: 'plugin' } })
              .hostnames?.[0]?.port ?? null)
          : null,
        healthUrl: http
          ? http.addressInfo
              .filter({ kind: 'bridge', predicate: (h) => !h.ssl })
              .format('urlstring')[0]
          : undefined,
      }
    })
    .const()

  const env: GiteaEnv = {
    GITEA__lfs__PATH: '/data/git/lfs',
    GITEA__server__LFS_START_SERVER: 'true',
    GITEA__server__ROOT_URL: rootUrl,
    GITEA__server__SSH_DOMAIN: new URL(rootUrl).hostname,
    ...(sshPort ? { GITEA__server__SSH_PORT: String(sshPort) } : {}),
    GITEA__service__DISABLE_REGISTRATION: String(
      GITEA__service__DISABLE_REGISTRATION,
    ),
    GITEA__security__INSTALL_LOCK: 'true',
    GITEA__security__SECRET_KEY,
    // Gitea's default session cookie is the generic `session`, which collides
    // with other services on the same StartOS LAN host (cookies are host-scoped,
    // port-agnostic). Pin a unique name so a stale cookie can't 500 the login.
    GITEA__session__COOKIE_NAME: 'i_like_gitea',
    GITEA__repository_0X2E_signing__SIGNING_KEY:
      signing.enabled && signingKey ? signingKey.fingerprint : 'none',
    GITEA__repository_0X2E_signing__SIGNING_NAME: signing.name,
    GITEA__repository_0X2E_signing__SIGNING_EMAIL: signing.email,
    GITEA__repository_0X2E_signing__MERGES: signing.merges,
    GITEA__repository_0X2E_signing__CRUD_ACTIONS: signing.crudActions
      ? 'always'
      : 'never',
    ...Object.fromEntries(
      Object.entries(config).map(([k, v]) => [k, String(v ?? '')]),
    ),
    ...(mailer || {}),
  }

  const subcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'gitea' },
    mount,
    'gitea-sub',
  )

  /**
   * ======================== Daemons ========================
   *
   * In this section, we create one or more daemons that define the service runtime.
   *
   * Each daemon defines its own health check, which can optionally be exposed to the user.
   */
  return sdk.Daemons.of(effects)
    .addDaemon('primary', {
      subcontainer,
      exec: {
        command: sdk.useEntrypoint(),
        env,
      },
      ready: {
        display: i18n('Web Interface'),
        gracePeriod: 120000,
        fn: async (signal) => {
          const starting = i18n(
            'Gitea is still starting. If this persists, please check the logs.',
          )
          if (!healthUrl)
            return { result: 'starting' as const, message: starting }
          const { exitCode } = await subcontainer.exec(
            [
              'curl',
              '--fail',
              '--silent',
              '--max-time',
              '5',
              `${healthUrl}/api/healthz`,
            ],
            { abort: signal },
          )
          return exitCode === 0
            ? { result: 'success' as const, message: i18n('Gitea is ready') }
            : { result: 'failure' as const, message: starting }
        },
      },
      requires: [],
    })
    .addOneshot('admin-user', {
      subcontainer,
      exec: {
        fn: async () => {
          const res = await subcontainer.execFail(
            [
              'gitea',
              'admin',
              'user',
              'list',
              '--admin',
              '--work-path',
              '/data',
            ],
            {
              user: 'git',
            },
          )
          const lines = (res.stdout as string).trim().split('\n')
          if (lines.length <= 1) {
            await sdk.action.createOwnTask(effects, createAdmin, 'important', {
              reason: i18n('Create your first admin user and password'),
            })
          }
          return null
        },
      },
      requires: ['primary'],
    })
})

type GiteaEnv = GiteaMailer & {
  GITEA__lfs__PATH: '/data/git/lfs'
  GITEA__server__LFS_START_SERVER: 'true'
  GITEA__server__ROOT_URL: string
  GITEA__server__SSH_DOMAIN: string
  GITEA__server__SSH_PORT?: string
  GITEA__security__INSTALL_LOCK: 'true'
  GITEA__security__SECRET_KEY: string
  GITEA__session__COOKIE_NAME: 'i_like_gitea'
  GITEA__service__DISABLE_REGISTRATION: string
  GITEA__repository_0X2E_signing__SIGNING_KEY: string
  GITEA__repository_0X2E_signing__SIGNING_NAME: string
  GITEA__repository_0X2E_signing__SIGNING_EMAIL: string
  GITEA__repository_0X2E_signing__MERGES: string
  GITEA__repository_0X2E_signing__CRUD_ACTIONS: 'always' | 'never'
}

type GiteaMailer =
  | {
      GITEA__mailer__ENABLED: 'false'
    }
  | {
      GITEA__mailer__ENABLED: 'true'
      GITEA__mailer__PROTOCOL: 'smtps' | 'smtp+starttls'
      GITEA__mailer__SMTP_ADDR: string
      GITEA__mailer__SMTP_PORT: string
      GITEA__mailer__FROM: string
      GITEA__mailer__USER: string
      GITEA__mailer__PASSWD?: string
    }
