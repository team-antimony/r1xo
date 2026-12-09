# Release and server distribution

This repository publishes the public r1xo site (`r1xo.imaginary.network`) and Cloudflare Pages download
endpoints. Source code lives in `team-antimony/r1xo-launcher`, `team-antimony/r1xo-client`, and
`team-antimony/r1xo-server`; game-derived data never belongs in this repository.

## Artifact classes

| Artifact | Where | Contains |
|---|---|---|
| `r1xo-launcher-<version>-<target>.zip` | `team-antimony/r1xo-launcher` GitHub Releases, [r1xo.imaginary.network/download](https://r1xo.imaginary.network/download) & R2 `launcher/<version>/` | standalone native `r1xo` launcher (`windows-x86_64`, `windows-x86`, `linux-x86_64`, `linux-aarch64`, `macos-aarch64`) |
| `r1xo-client-<version>.zip` | `team-antimony/r1xo-client` GitHub Releases & R2 `client/<version>/` | client mod DLLs (`r1xo.dll`, `r1-iips.dll`, `r1-version.dll`), `backend/`, embedded `python/`, `mods/`, branding, docs (**no `r1xo.exe` launcher binary**) |
| `r1xo-server-<version>.zip` | `team-antimony/r1xo-server` GitHub Releases & R2 `server/<version>/` | `bin/codoMP_319.exe`, configs, scripts, clean `data/` |
| `r1xo_c1_compat.zip` | private host link | 1.1.1.13-derived compatibility data, game-derived |
| server data drop | [r1xo.imaginary.network/download](https://r1xo.imaginary.network/download) | zones, IWDs and tables for a ready-to-run server, game-derived |

Every release directory carries `SHA256SUMS.txt`. Source availability: `r1xo-launcher` and `r1xo-client` are GPL-3.0, and
`r1xo-server` is AGPL-3.0-or-later.

## Cloudflare R2 Manifest (`channels/{release,beta}.json`, `schema: 2`)

The launcher checks `https://releases.imaginary.network/channels/{release,beta}.json` on startup (overridable via
`--manifest-url` / `R1XO_MANIFEST_URL`) to track **Launcher**, **Client**, and **Server** versions independently:

```json
{
  "schema": 2,
  "channel": "release",
  "base_url": "https://releases.imaginary.network",
  "compat": 1,
  "default_master": "master.imaginary.network:20810",
  "launcher": {
    "version": "0.5.0",
    "targets": {
      "windows-x86_64": { "name": "r1xo-launcher-0.5.0-windows-x86_64.zip", "path": "launcher/0.5.0/r1xo-launcher-0.5.0-windows-x86_64.zip", "size": 0, "sha256": "..." },
      "windows-x86": { "name": "r1xo-launcher-0.5.0-windows-x86.zip", "path": "launcher/0.5.0/r1xo-launcher-0.5.0-windows-x86.zip", "size": 0, "sha256": "..." }
    }
  },
  "client": {
    "version": "0.5.0",
    "asset": { "name": "r1xo-client-0.5.0.zip", "path": "client/0.5.0/r1xo-client-0.5.0.zip", "size": 0, "sha256": "..." }
  },
  "server": {
    "version": "0.5.0",
    "asset": { "name": "r1xo-server-0.5.0.zip", "path": "server/0.5.0/r1xo-server-0.5.0.zip", "size": 0, "sha256": "..." }
  }
}
```

## Server files

`r1xo-server-<version>.zip` is staged from R2 by the launcher and is not published on GitHub. It excludes game
executables, zones, keys, caches, profiles and logs. A host points `start-server.ps1 -GameDir` at a retail
`3.19.26.22` installation. Game-data links are never published in R2 manifests; every R2 artifact is verified by
SHA-256 before staging.
