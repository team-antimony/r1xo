export type ArtifactId =
  | "launcher-x64"
  | "launcher-x86"
  | "launcher-linux-x64"
  | "launcher-linux-arm64"
  | "client"
  | "server";

export interface ReleaseEntry {
  id: ArtifactId;
  name: string;
  version: string;
  date: string;
  filename: string;
  sizeBytes: number;
  sizeLabel: string;
  sha256: string;
  notes: string;
  requiresTurnstile: boolean;
  externalUrl?: string;
}

export interface ReleaseBundle {
  version: string;
  tag: string;
  launcherVersion: string;
  launcherTag: string;
  channel: string;
  date: string;
  launcherX64: ReleaseEntry;
  launcherX86: ReleaseEntry;
  launcherLinuxX64: ReleaseEntry;
  launcherLinuxArm64: ReleaseEntry;
  client: ReleaseEntry;
  server: ReleaseEntry;
}

export const RELEASES: ReleaseBundle = {
  version: "0.6.2",
  tag: "v0.6.2",
  launcherVersion: "0.6.2",
  launcherTag: "v0.6.2",
  channel: "Release",
  date: "2026-12-09",
  launcherX64: {
    id: "launcher-x64",
    name: "r1xo Launcher (Windows 64-bit)",
    version: "0.6.2",
    date: "2026-12-09",
    filename: "r1xo-launcher-0.6.2-windows-x86_64.zip",
    sizeBytes: 2200594,
    sizeLabel: "2.1 MB",
    sha256: "f6f8fc1b5684cdfb31edf0d6c1f85aeb6054b6c2a103261bb23d71f2725d46e2",
    notes:
      "Windows 64-bit launcher. Installs, self-updates, and manages the r1xo client and dedicated server automatically.",
    requiresTurnstile: true,
    externalUrl:
      "https://github.com/team-antimony/r1xo-launcher/releases/download/v0.6.2/r1xo-launcher-0.6.2-windows-x86_64.zip",
  },
  launcherX86: {
    id: "launcher-x86",
    name: "r1xo Launcher (Windows 32-bit)",
    version: "0.6.2",
    date: "2026-12-09",
    filename: "r1xo-launcher-0.6.2-windows-x86.zip",
    sizeBytes: 1895922,
    sizeLabel: "1.8 MB",
    sha256: "ce006b6308e45034132d71bea577b3736d90e4d4dcde916da7419ad3c3f062aa",
    notes:
      "Windows 32-bit launcher. Installs, self-updates, and manages the r1xo client and dedicated server automatically.",
    requiresTurnstile: true,
    externalUrl:
      "https://github.com/team-antimony/r1xo-launcher/releases/download/v0.6.2/r1xo-launcher-0.6.2-windows-x86.zip",
  },
  launcherLinuxX64: {
    id: "launcher-linux-x64",
    name: "r1xo Launcher (Linux x86_64)",
    version: "0.6.2",
    date: "2026-12-09",
    filename: "r1xo-launcher-0.6.2-linux-x86_64.zip",
    sizeBytes: 2929830,
    sizeLabel: "2.8 MB",
    sha256: "d4645f100b8a464b63575f4521d0c21d310ec66c858bfa610d52c1bca3409d1c",
    notes:
      "Native Linux x86_64 launcher (built on Ubuntu 22.04, glibc 2.35+, requires GTK3 + WebKit2GTK 4.1). Launches Call of Duty: Online via Proton or Wine.",
    requiresTurnstile: true,
    externalUrl:
      "https://github.com/team-antimony/r1xo-launcher/releases/download/v0.6.2/r1xo-launcher-0.6.2-linux-x86_64.zip",
  },
  launcherLinuxArm64: {
    id: "launcher-linux-arm64",
    name: "r1xo Launcher (Linux ARM64)",
    version: "0.6.2",
    date: "2026-12-09",
    filename: "r1xo-launcher-0.6.2-linux-aarch64.zip",
    sizeBytes: 2797431,
    sizeLabel: "2.7 MB",
    sha256: "2fc5ec08c524e946f1149452019f67e6ad06e967151f45b745c9d08cee7a4012",
    notes:
      "Native Linux ARM64 (aarch64) launcher (requires GTK3 + WebKit2GTK 4.1).",
    requiresTurnstile: true,
    externalUrl:
      "https://github.com/team-antimony/r1xo-launcher/releases/download/v0.6.2/r1xo-launcher-0.6.2-linux-aarch64.zip",
  },
  client: {
    id: "client",
    name: "r1xo Standalone Client",
    version: "0.6.2",
    date: "2026-12-09",
    filename: "r1xo-client-0.6.2.zip",
    sizeBytes: 24423636,
    sizeLabel: "23.3 MB",
    sha256: "dcc6500d5a5586bf139b2cb71220aba4baf74c0b2df17901aa11c724e7976305",
    notes:
      "Standalone client package (r1xo.dll, overlay, local backend, embedded Python; no launcher binary). Requires your own clean retail game install.",
    requiresTurnstile: true,
    externalUrl:
      "https://github.com/team-antimony/r1xo-client/releases/download/v0.6.2/r1xo-client-0.6.2.zip",
  },
  server: {
    id: "server",
    name: "r1xo Dedicated Server",
    version: "0.6.2",
    date: "2026-12-09",
    filename: "r1xo-server-0.6.2.zip",
    sizeBytes: 11218207,
    sizeLabel: "10.7 MB",
    sha256: "4dbb27765d36fff9e9fff4dd754e9c3f1fd97cee300f36872d09a3cb92493278",
    notes:
      "Dedicated server package (codoMP_319.exe, configs, scripts, userraw/scripts/) for Windows or Linux under Wine. Requires your own clean retail game install.",
    requiresTurnstile: true,
    externalUrl:
      "https://github.com/team-antimony/r1xo-server/releases/download/v0.6.2/r1xo-server-0.6.2.zip",
  },
};

const GITHUB_REPOS = {
  launcher: "team-antimony/r1xo-launcher",
  client: "team-antimony/r1xo-client",
  server: "team-antimony/r1xo-server",
} as const;

const CACHE_TTL_MS = 5 * 60 * 1000;
let cachedReleases: { bundle: ReleaseBundle; fetchedAt: number } | null = null;

interface GitHubAsset {
  name: string;
  size: number;
  browser_download_url: string;
  digest?: string | null;
}

interface GitHubRelease {
  tag_name: string;
  published_at?: string;
  assets?: GitHubAsset[];
}

function formatSizeMb(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function cleanSha256(digest?: string | null): string | undefined {
  if (!digest) return undefined;
  const cleaned = digest.replace(/^sha256:/i, "").trim().toLowerCase();
  return /^[0-9a-f]{64}$/.test(cleaned) ? cleaned : undefined;
}

function applyAsset(
  fallback: ReleaseEntry,
  release: GitHubRelease,
  asset: GitHubAsset | undefined,
): ReleaseEntry {
  if (!asset) return fallback;
  const version = release.tag_name.replace(/^v/i, "");
  const date = release.published_at?.slice(0, 10) || fallback.date;
  return {
    ...fallback,
    version,
    date,
    filename: asset.name,
    sizeBytes: asset.size,
    sizeLabel: formatSizeMb(asset.size),
    sha256: cleanSha256(asset.digest) ?? fallback.sha256,
    externalUrl: asset.browser_download_url,
  };
}

async function fetchLatestGitHubRelease(
  repo: string,
  githubToken?: string,
): Promise<GitHubRelease | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "r1xo-site",
  };
  if (githubToken?.trim()) {
    headers.Authorization = `Bearer ${githubToken.trim()}`;
  }
  const resp = await fetch(
    `https://api.github.com/repos/${repo}/releases/latest`,
    { headers },
  );
  if (!resp.ok) return null;
  return (await resp.json()) as GitHubRelease;
}

/**
 * Fetches the latest published GitHub Releases for r1xo-launcher, r1xo-client,
 * and r1xo-server with a 5-minute in-isolate cache, falling back per-repo to
 * the static RELEASES snapshot if GitHub is unreachable or rate-limited.
 */
export async function getLiveReleases(
  githubToken?: string,
): Promise<ReleaseBundle> {
  const now = Date.now();
  if (cachedReleases && now - cachedReleases.fetchedAt < CACHE_TTL_MS) {
    return cachedReleases.bundle;
  }

  const [launcherRes, clientRes, serverRes] = await Promise.allSettled([
    fetchLatestGitHubRelease(GITHUB_REPOS.launcher, githubToken),
    fetchLatestGitHubRelease(GITHUB_REPOS.client, githubToken),
    fetchLatestGitHubRelease(GITHUB_REPOS.server, githubToken),
  ]);

  let bundle: ReleaseBundle = { ...RELEASES };

  if (launcherRes.status === "fulfilled" && launcherRes.value) {
    const rel = launcherRes.value;
    const assets = rel.assets ?? [];
    const find = (suffix: string) =>
      assets.find((a) => a.name.toLowerCase().endsWith(suffix));
    const version = rel.tag_name.replace(/^v/i, "");
    bundle = {
      ...bundle,
      launcherVersion: version,
      launcherTag: rel.tag_name,
      launcherX64: applyAsset(
        bundle.launcherX64,
        rel,
        find("-windows-x86_64.zip"),
      ),
      launcherX86: applyAsset(
        bundle.launcherX86,
        rel,
        find("-windows-x86.zip"),
      ),
      launcherLinuxX64: applyAsset(
        bundle.launcherLinuxX64,
        rel,
        find("-linux-x86_64.zip"),
      ),
      launcherLinuxArm64: applyAsset(
        bundle.launcherLinuxArm64,
        rel,
        find("-linux-aarch64.zip"),
      ),
    };
  }

  if (clientRes.status === "fulfilled" && clientRes.value) {
    const rel = clientRes.value;
    const asset = (rel.assets ?? []).find(
      (a) =>
        a.name.toLowerCase().startsWith("r1xo-client-") &&
        a.name.toLowerCase().endsWith(".zip"),
    );
    const updated = applyAsset(bundle.client, rel, asset);
    bundle = {
      ...bundle,
      version: updated.version,
      tag: rel.tag_name,
      date: updated.date,
      client: updated,
    };
  }

  if (serverRes.status === "fulfilled" && serverRes.value) {
    const rel = serverRes.value;
    const asset = (rel.assets ?? []).find(
      (a) =>
        a.name.toLowerCase().startsWith("r1xo-server-") &&
        a.name.toLowerCase().endsWith(".zip"),
    );
    bundle = {
      ...bundle,
      server: applyAsset(bundle.server, rel, asset),
    };
  }

  cachedReleases = { bundle, fetchedAt: now };
  return bundle;
}
