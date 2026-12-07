# r1xo distribution

Release distribution for **r1xo**, a custom client for Call of Duty: Online 3.19.26.22, and **r1xo-server**,
its dedicated server.

This repository carries the public site source, release metadata, Turnstile-gated Cloudflare Pages download
functions, and install notes. It contains no game files, keys, zones or extracted assets.

| Project | Source | License |
|---|---|---|
| r1xo (custom client & launcher) | [team-antimony/r1xo-client](https://github.com/team-antimony/r1xo-client) | GPL-3.0 |
| r1xo-server | [team-antimony/r1xo-server](https://github.com/team-antimony/r1xo-server) | AGPL-3.0-or-later |

## Downloads

- The **r1xo launcher** is downloaded from the main webpage
  ([r1xo.imaginary.network](https://r1xo.imaginary.network)) via a Turnstile-verified Cloudflare R2 endpoint.
- Independent **Launcher**, **Client**, and **Server** updates are served from Cloudflare R2
  (`https://releases.imaginary.network/channels/{release,beta}.json`); see
  [docs/DISTRIBUTION.md](docs/DISTRIBUTION.md).

Call of Duty: Online belongs to Activision and Tencent. This repository contains none of its files.
