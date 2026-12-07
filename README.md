# r1xo distribution

Release distribution for **r1xo**, a custom client and launcher for Call of Duty: Online 3.19.26.22, and
**r1xo-server**, its dedicated server.

This repository carries the public site source, release metadata, Cloudflare Pages download endpoints, and
install documentation. It contains no game files, keys, zones, or extracted assets.

| Project | Source | License |
|---|---|---|
| r1xo (custom client & launcher) | [team-antimony/r1xo-client](https://github.com/team-antimony/r1xo-client) | GPL-3.0 |
| r1xo-server | [team-antimony/r1xo-server](https://github.com/team-antimony/r1xo-server) | AGPL-3.0-or-later |

## Downloads

- **r1xo Launcher (`r1xo.exe`)**: Hosted on Cloudflare R2 and downloaded via
  [r1xo.imaginary.network/download](https://r1xo.imaginary.network/download) (not distributed on GitHub Releases).
- **Client mod payloads (`r1xo-client-<version>.zip`, no launcher binary)**: Published on
  [team-antimony/r1xo-client Releases](https://github.com/team-antimony/r1xo-client/releases) and mirrored on
  Cloudflare R2 (`client/<version>/`) for automatic updates inside the launcher.
- **Dedicated server**: **Not** distributed as release archives on GitHub (`team-antimony/r1xo-server` is
  source-only). The launcher fetches server updates from Cloudflare R2 (`server/<version>/`), and private
  server data is available via [r1xo.imaginary.network/download](https://r1xo.imaginary.network/download).
  See [docs/DISTRIBUTION.md](docs/DISTRIBUTION.md).

Call of Duty: Online belongs to Activision and Tencent. This repository contains none of its files.
