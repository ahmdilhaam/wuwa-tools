# Environment

Findings from inspection on 2026-12-15. Anything not observed is `UNVERIFIED`.

## This project's needs

- Runtime: **bun** (VERIFIED 1.3.3 installed) as package manager and script runner; Node v24.13.0 is also installed. Scripts are run with `bun`, `import.meta.dir` (`convert-characters.ts`) is bun-specific.
- No containers, database, cache, queue or other services are required. There is no `Dockerfile`, `docker-compose.yml` or `.env`. `.github/workflows/ci.yml` is the only CI file (ubuntu runner, bun 1.3.3).
- Environment variables: none read (`process.env`, `import.meta.env`, `PUBLIC_*` grep found nothing in `src/`, `scripts/`, `vite.config.ts`). `.gitignore` reserves `.env*` anyway.
- Network access is needed for `bun run sync` (to `https://api-v2.encore.moe/api`). `sync` also downloads icons from `https://api.encore.moe/resource/...`. At runtime the site makes no third-party requests.

## Host (VERIFIED)

| Item                   | Value                                                                                                                                                                                                                                                                           |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OS                     | Windows 11 (10.0.26300), x64                                                                                                                                                                                                                                                    |
| WSL                    | WSL2; single distro `kiri` (state Running, version 2). No other distro listed                                                                                                                                                                                                   |
| Container runtime      | **Kiri 0.3.0**, engine reports `Server: Kiri`, Docker Engine API 1.47 (min 1.24), `OS/Arch linux/amd64`, Kernel 6.6.87.2-microsoft-standard-WSL2, storage driver overlayfs, default runtime `kiri`                                                                              |
| Kiri CLI               | `C:\Users\HYPE-R\AppData\Local\Kiri\bin\kiri.exe` (also provides docker CLI plugins directory)                                                                                                                                                                                  |
| Docker CLI             | 29.9.2, client negotiated down to API 1.47                                                                                                                                                                                                                                      |
| Compose                | Docker Compose v5.8.0 (plugin in the Kiri bin dir); buildx v0.38.1                                                                                                                                                                                                              |
| Active Docker context  | `kiri` -> `npipe:////./pipe/kiri` ("Kiri (WSL2)")                                                                                                                                                                                                                               |
| Other contexts present | `default` (DOCKER_HOST based) and `desktop-linux` ("Docker Desktop", `npipe:////./pipe/dockerDesktopLinuxEngine`) are _listed_ but **not active**. The `desktop-linux` entry is a leftover context definition; Docker Desktop is **not used** and must not be installed/started |

**Docker Desktop is not used.** Do not run `docker context use`, do not reconfigure Kiri/WSL2 without explicit approval.

## Kiri / Docker state on the machine

The Kiri engine hosts 24 containers (14 running) belonging to **other projects** (e.g. Supabase stacks, MCP search helpers) and networks such as `backend_default`. None belong to this repository. `docker compose ps` in this repo returns "no configuration file provided". Do not stop, remove or prune anything.

Container networking, volumes and ports for this project: not applicable (no services). Kiri-specific networking details beyond the above: `UNVERIFIED`.

### Read-only inspection commands (safe)

```bash
docker context show
docker context ls
docker version
docker info
docker ps -a
docker compose version
kiri doctor            # Kiri's own health check (listed in `kiri --help`; not executed during this audit)
kiri engine status
```

### Starting/stopping Kiri (from `kiri --help`; not executed)

`kiri start`, `kiri engine start|stop|restart|status`. Only use if the engine is down and the developer approves; this project does not need it.

## Setup from a fresh clone / worktree

```sh
bun install        # ~30 s; 74 packages
bun run test
bun run check
bun run dev
```

The repo may be an Orca/git worktree (`.git` is a file pointing at a `worktrees/` directory of the main clone at `D:/Sandbox/wuwa-tools`). `node_modules`, `.svelte-kit`, `build`, `.cache` are not shared between worktrees.

## Tooling files not part of the app

- `.serena/` (Serena MCP project config, `project_name: gramma`, language server `svelte`) is excluded through the main clone's `.git/info/exclude`, so it does not appear in `git status`.
- `.vscode/extensions.json` recommends `svelte.svelte-vscode`.

## Troubleshooting

| Symptom                          | Fix                                                                                                   |
| -------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `bun: command not found: vitest` | `bun install`                                                                                         |
| `engine-strict` warnings         | `.npmrc` sets `engine-strict=true` but `package.json` has no `engines`; harmless today                |
| Stale preview                    | restart `vite preview` after rebuild                                                                  |
| `bun run sync` network failures  | script retries 3x with 30 s timeout, concurrency 4; re-run, cached responses live in `.cache/encore/` |
| Docker commands hang or fail     | check `docker context show` is `kiri` and `kiri engine status`; do not switch to `desktop-linux`      |
| Windows path issues in scripts   | scripts use `node:path` `resolve`; run from repo root                                                 |
