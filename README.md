# r1xo Hub & Distribution

Public website ([r1xo.imaginary.network](https://r1xo.imaginary.network)), documentation, and release distribution
metadata for **r1xo** — the community launcher, custom client, and dedicated server for **Call of Duty: Online
3.19.26.22** (build `1649370`).

This repository contains the public site source, Cloudflare Pages endpoints, and install/hosting documentation. It
contains no game files, keys, zones, or extracted assets.

## Repositories

| Project | Source | Role | License |
|---|---|---|---|
| **r1xo-launcher** | [team-antimony/r1xo-launcher](https://github.com/team-antimony/r1xo-launcher) | Standalone cross-platform Rust WebView launcher (`r1xo.exe` / `r1xo`) | GPL-3.0-only |
| **r1xo-client** | [team-antimony/r1xo-client](https://github.com/team-antimony/r1xo-client) | 3.19 client mod DLLs (`r1xo.dll`, `r1-iips.dll`, `r1-version.dll`), local backend, FastDL, mods & usermaps | GPL-3.0 |
| **r1xo-server** | [team-antimony/r1xo-server](https://github.com/team-antimony/r1xo-server) | 3.19-native dedicated server (`codoMP_319.exe`), GSC VM extensions, `mod.ff` & usermap hosting | AGPL-3.0-or-later |

## Downloads & Updates

All three projects publish versioned release archives with `SHA256SUMS.txt` on GitHub Releases, with Cloudflare R2
mirrors (`releases.imaginary.network`) as fallback for the launcher's built-in updater:

- **Launcher (`r1xo-launcher-<version>-<target>.zip`)**: Download from
  [r1xo.imaginary.network/download](https://r1xo.imaginary.network/download) or
  [team-antimony/r1xo-launcher Releases](https://github.com/team-antimony/r1xo-launcher/releases).
- **Client payload (`r1xo-client-<version>.zip`)**: Published on
  [team-antimony/r1xo-client Releases](https://github.com/team-antimony/r1xo-client/releases) and fetched automatically
  by the launcher.
- **Dedicated server (`r1xo-server-<version>.zip`)**: Published on
  [team-antimony/r1xo-server Releases](https://github.com/team-antimony/r1xo-server/releases) and fetched automatically
  by the launcher. The server runs 100% natively against a local retail `3.19.26.22` installation (`start-server.ps1` /
  `start-server.sh`) with no legacy 1.1.1.13/QA compatibility packs required.

See [docs/DISTRIBUTION.md](docs/DISTRIBUTION.md) for artifact layout and update-channel details.

---

Call of Duty: Online belongs to Activision and Tencent. This repository contains none of its files.
