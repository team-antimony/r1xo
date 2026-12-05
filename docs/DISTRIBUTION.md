# Release and server distribution

This repository publishes r1xo release metadata and the public site. Source code lives in the project
repositories; game-derived data never belongs in this repository.

## Artifact classes

| Artifact | Where | Contains |
|---|---|---|
| `r1xo-client-<version>.zip` | GitHub Releases | launcher, mod DLLs, backend, overlay, skins |
| `r1xo-client-<version>-symbols.zip` | GitHub Releases | release PDBs |
| `r1xo-server-<version>.zip` | GitHub Releases | `codoMP_319.exe`, configs, scripts, clean `data/` |
| `r1xo-server-<version>-symbols.zip` | GitHub Releases | debug symbol map |
| `r1xo_c1_compat.zip` | private host link | 1.1.1.13-derived compatibility data, game-derived |
| server data drop | private host link | zones, IWDs and tables for a ready-to-run server, game-derived |

Every public release also carries `SHA256SUMS.txt` and `RELEASE_NOTES.md`, titled
`vX.Y.Z (beta N)`. Both source repositories use the same tag.

## Server files

`r1xo-server-<version>.zip` is the clean drop-in package. It excludes game executables, zones, keys, caches,
profiles and logs. A host extracts it and points `host.cmd -GameDir` at a retail 3.19.26.22 installation.

Hosts that do not want to build `data/` with `tools/import-data.ps1` use the private game-data drop. That
archive is hosted off GitHub, is linked from the release notes, and is never attached to a public release.
The `r1xo_c1_compat.zip` supplement is distributed the same way.

Source availability: r1xo-client is GPL-3.0 and r1xo-server is AGPL-3.0-or-later. Publish the corresponding
source before advertising binaries; for the server the source repository is the AGPL network source.

## `latest.json`

The distribution index is served from this repository:

```json
{
  "version": "0.1.0",
  "channel": "beta",
  "tag": "v0.1.0",
  "client": { "url": "...", "sha256": "...", "size": 0 },
  "server": { "url": "...", "sha256": "...", "size": 0 },
  "compat": { "url": "...", "sha256": "...", "size": 0 }
}
```

Game-data links are intentionally not published in `latest.json`; release notes carry the private host link
and every asset is verified by SHA-256.
