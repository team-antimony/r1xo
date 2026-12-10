import type { APIRoute } from "astro";
import { DOC_MODULES } from "../data/docs";
import { INSTALL_GUIDES } from "../data/install";
import { getLiveReleases } from "../data/releases";
import { SITE_CONFIG } from "../data/site";

export const prerender = false;

export const GET: APIRoute = async ({ locals }) => {
  const base = SITE_CONFIG.siteUrl;
  const releases = await getLiveReleases(locals.runtime?.env?.GITHUB_TOKEN);
  const artifacts = [
    releases.launcherX64,
    releases.launcherX86,
    releases.launcherLinuxX64,
    releases.launcherLinuxArm64,
    releases.client,
    releases.server,
  ];
  const clientModules = DOC_MODULES.filter((m) => m.category === "client");
  const serverModules = DOC_MODULES.filter((m) => m.category === "server");

  const lines: string[] = [
    `# ${SITE_CONFIG.brand}`,
    "",
    `> Community multiplayer client and dedicated server for ${SITE_CONFIG.gameTitle} (${SITE_CONFIG.gameTitleZh}), targeting the final retail release (${SITE_CONFIG.supportedBuild.label}, build ${SITE_CONFIG.supportedBuild.build}). No copyrighted game files are distributed; players and hosts supply their own clean retail installation.`,
    "",
    "## Latest Published Release",
    "",
    `- Launcher Version: \`${releases.launcherVersion}\` (tag \`${releases.launcherTag}\`)`,
    `- Client & Server Version: \`${releases.version}\` (tag \`${releases.tag}\`, released \`${releases.date}\`)`,
    `- Protocol compatibility: \`r1_compat = ${SITE_CONFIG.compat}\``,
    `- Downloads: ${base}/download`,
    "",
    `### Release Artifacts (${releases.launcherTag} / ${releases.tag})`,
    "",
    ...artifacts.map(
      (a) => `- \`${a.id}\` (\`${a.filename}\`, ${a.sizeLabel}, SHA-256 \`${a.sha256}\`): ${a.notes}`
    ),
    "",
    "## Endpoints & Master Server",
    "",
    `- Website: ${base}/`,
    `- Downloads: ${base}/download`,
    `- Live Server Browser: ${base}/servers`,
    `- Community (${SITE_CONFIG.discord.name} Discord): ${SITE_CONFIG.urls.discord}`,
    `- Master Server (UDP heartbeats & queries): \`${SITE_CONFIG.master.udpAddress}\``,
    `- Master Server HTTP API: \`${SITE_CONFIG.master.httpBase}/api/v1/servers\` (proxied same-origin at \`/api/servers\`)`,
    "",
    "## Documentation — Start Here",
    "",
    `- [Documentation Overview](${base}/docs): Unified quick-start and reference index`,
    ...INSTALL_GUIDES.map((g) => `- [${g.title}](${base}${g.href}): ${g.summary}`),
    "",
    "## Documentation — Client & Gameplay",
    "",
    ...clientModules.map((m) => `- [${m.title}](${base}/docs/${m.id}): ${m.lead}`),
    "",
    "## Documentation — Hosting & Modding",
    "",
    ...serverModules.map(
      (m) =>
        `- [${m.title}${m.experimental ? " (Experimental / WIP)" : ""}](${base}/docs/${m.id}): ${m.lead}`
    ),
    `- [FAQ](${base}/faq): Supported build, port forwarding, Linux/Proton, antivirus notes, and troubleshooting`,
    "",
    "## Source Repositories & Licenses",
    "",
    `- Distribution & Website: ${SITE_CONFIG.urls.clientRepo}`,
    `- Client Source (${SITE_CONFIG.license}): ${SITE_CONFIG.urls.clientSourceRepo}`,
    `- Server Source (${SITE_CONFIG.serverLicense}): ${SITE_CONFIG.urls.serverRepo}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
