export interface DocQuickItem {
  key: string;
  label: string;
}

export interface DocTable {
  headers: string[];
  rows: string[][];
}

export interface DocCodeBlock {
  label: string;
  content: string;
}

export interface DocBanner {
  tone: "info" | "caution";
  label: string;
  title: string;
  bodyHtml: string;
}

export interface DocBlock {
  heading: string;
  introHtml?: string;
  table?: DocTable;
  code?: DocCodeBlock;
  noteHtml?: string;
  noteTone?: "info" | "tip" | "caution";
  noteLabel?: string;
}

export interface DocContext {
  title: string;
  bodyHtml: string;
}

export interface DocLink {
  label: string;
  href: string;
}

export type DocCategory = "client" | "server";

export interface DocModule {
  id: string;
  category: DocCategory;
  title: string;
  badge?: string;
  experimental?: boolean;
  lead: string;
  banner?: DocBanner;
  quick?: DocQuickItem[];
  guideLink?: DocLink;
  blocks: DocBlock[];
  context?: DocContext;
}

export interface RepoDoc {
  label: string;
  repo: "client" | "server";
  path: string;
}

export const REPO_DOCS: RepoDoc[] = [
  { label: "Client Reference", repo: "client", path: "docs/CLIENT.md" },
  { label: "Architecture", repo: "client", path: "docs/ARCHITECTURE.md" },
  { label: "Protocol Compat", repo: "client", path: "docs/COMPATIBILITY.md" },
  { label: "Steam Adapter", repo: "client", path: "docs/STEAM.md" },
  { label: "Client Changelog", repo: "client", path: "CHANGELOG.md" },
  { label: "Server README", repo: "server", path: "README.md" },
  { label: "Server Port Status", repo: "server", path: "docs/CODOL_PORT.md" },
  { label: "GSC Reference", repo: "server", path: "scripts/r1/README-gsc.md" },
  { label: "Server Changelog", repo: "server", path: "CHANGELOG.md" },
];

export const DOC_MODULES: DocModule[] = [
  {
    id: "launcher",
    category: "client",
    title: "Launcher, Config & Profiles",
    badge: "r1xo.exe",
    lead:
      "Cross-platform native launcher managing OS staging, release updates, retail build verification, local backend startup, and schema-1 r1xo.ini profiles.",
    guideLink: {
      label: "Read the Client Quick-Start Guide",
      href: "/install",
    },
    quick: [
      { key: "r1xo.ini", label: "Active profile config ([r1xo])" },
      { key: "profiles/", label: "Saved profile copies" },
      { key: "--profile <name>", label: "Switch or clone profile" },
      { key: "game_server=auto", label: "On-demand Custom Games" },
    ],
    blocks: [
      {
        heading: "Launcher Tabs & Staging Locations",
        table: {
          headers: ["Area / OS", "Details"],
          rows: [
            [
              "<strong>Play</strong> tab",
              "Profile selector (<code>+ New</code>), Player Name, Game Directory picker with build <code>1649370</code> SHA-256 verification, display options (<code>r_mode</code>, <code>r_displayMode</code>, <code>r_displayRefresh</code>), <strong>PLAY CLIENT</strong>, <strong>HOST SERVER</strong>, and Log drawer with <strong>Export Support Logs</strong>.",
            ],
            [
              "<strong>Releases</strong> tab",
              "Independent update cards for <strong>r1xo Launcher</strong>, <strong>r1xo Client</strong>, and <strong>r1xo Dedicated Server</strong>, integrity verify actions, and live master status.",
            ],
            [
              "<strong>Settings</strong> tab",
              "Match Server, Master Server, Game Arguments, Localization, In-Game Theme, raw input / gamepad / CEF toggles, Steam &amp; Discord integrations, release channel (<code>release</code> / <code>beta</code>) + auto-update switches, and custom <code>themes/*.toml</code> appearance controls.",
            ],
            [
              "Windows staging",
              "<code>C:\\ProgramData\\r1xo</code> (falls back to <code>%LOCALAPPDATA%\\r1xo</code> only if ProgramData is not writable).",
            ],
            [
              "Linux / macOS staging",
              "<code>/var/lib/r1xo</code> or <code>~/.local/share/r1xo</code> on Linux; <code>/Library/Application Support/r1xo</code> or <code>~/Library/Application Support/r1xo</code> on macOS.",
            ],
          ],
        },
      },
      {
        heading: "CLI Flags & Environment Overrides",
        table: {
          headers: ["Flag / Env", "What it does"],
          rows: [
            [
              "<code>--gui</code> / <code>--cli</code>",
              "Force the graphical window or run headlessly from a terminal.",
            ],
            [
              "<code>--game-dir &lt;path&gt;</code><br><code>R1XO_GAME_DIR</code>",
              "Override your Call of Duty: Online game directory.",
            ],
            [
              "<code>--staging-dir &lt;path&gt;</code><br><code>R1XO_STAGING_DIR</code>",
              "Override the OS staging root (fails fast if non-writable). Also <code>--client-dir</code> / <code>--server-dir</code>.",
            ],
            [
              "<code>--master &lt;host:port&gt;</code><br><code>R1XO_MASTER</code>",
              "Override the master server address (default <code>master.imaginary.network:20810</code>).",
            ],
            [
              "<code>--channel &lt;release|beta&gt;</code>",
              "Select release channel, paired with <code>--check-updates</code>, <code>--update-client</code>, <code>--update-server</code>, <code>--auto-update</code> / <code>--no-auto-update</code>.",
            ],
            [
              "<code>--launch-server</code>",
              "Start the staged dedicated server (<code>codoMP_319.exe</code>) directly.",
            ],
            [
              "<code>--wine &lt;bin&gt;</code> / <code>--wineprefix</code>",
              "Specify Wine/Proton/CrossOver/Whisky binary or prefix on Linux and macOS.",
            ],
            [
              "<code>--profile &lt;name&gt;</code> / <code>--list-profiles</code>",
              "Switch active profile (new names clone the active profile) or list profiles in <code>profiles\\</code>.",
            ],
            [
              "<code>--set key=value</code>",
              "Set an <code>[r1xo]</code> key in the active profile (repeatable, saved). Pair with <code>--no-launch</code> to apply without starting.",
            ],
            [
              "<code>--skip-intro</code> / <code>--intro</code> / <code>--no-wait</code>",
              "Override intro playback for this launch, or return immediately after spawning.",
            ],
          ],
        },
      },
      {
        heading: "Core r1xo.ini Settings (Schema 1)",
        table: {
          headers: ["Key", "Default &amp; purpose"],
          rows: [
            [
              "<code>player_name</code>",
              "<code>player</code> — display name (up to 31 bytes). Renaming keeps your stats and classes.",
            ],
            [
              "<code>game_dir</code>",
              "Path to your clean Call of Duty: Online game folder.",
            ],
            [
              "<code>game_server</code> / <code>game_zm_server</code>",
              "<code>auto</code> — spawns a local match server on demand for Custom Games (<code>game_custom_port=28971</code>, <code>game_custom_idle=300</code>s). Set <code>ip:port</code> for a fixed server; <code>game_zm_server</code> optionally overrides Zombies rooms.",
            ],
            [
              "<code>master</code> / <code>net_master</code>",
              "UDP master server (<code>master.imaginary.network:20810</code>).",
            ],
            [
              "<code>text_english</code> / <code>text_files</code>",
              "<code>text_english=1</code> loads <code>r1_english_319.txt</code> / <code>custom_localization.txt</code>; <code>text_files=</code> overrides with custom semicolon-separated files or folders.",
            ],
            [
              "<code>ui_theme</code> / <code>ui_hide_unsupported</code>",
              "In-game theme <code>0..6</code> (CODO, ESport, SDP, Dystopic, Battle City, Space Station, Custom); <code>ui_hide_unsupported=1</code> hides buttons with no backend (Supply Drops, Crafting, Esports, Global Chat).",
            ],
            [
              "<code>client_disable_cef</code> / <code>client_overlay</code>",
              "<code>client_disable_cef=1</code> skips the retail embedded Chromium browser; <code>client_overlay=0</code> disables Direct3D9 frame hooks for render troubleshooting.",
            ],
            [
              "<code>input_raw</code> / <code>input_gamepad</code>",
              "<code>1</code> (default on) enables raw mouse counts and native Xbox/DualSense/DualShock 4 controller support.",
            ],
            [
              "<code>net_max_packets</code>",
              "Keeps <code>cl_maxpackets</code> at <code>100</code> instead of stock <code>30</code> (<code>15..100</code>, or <code>0</code> for stock).",
            ],
          ],
        },
      },
    ],
    context: {
      title: "Under the hood: profiles, retail verification, and safe game preparation",
      bodyHtml: `<p><strong>Profiles &amp; Identity:</strong> <code>r1xo.ini</code> (<code>[r1xo]</code>, schema 1) in your staging root is always the active profile. Switching profiles saves <code>r1xo.ini</code> into <code>profiles\\&lt;name&gt;.ini</code> and copies the target profile over it. Each profile keeps its own <code>launcher_account</code> id, so changing your display name never resets your loadouts or stats. Legacy <code>r1-mod.ini</code> files are backed up once as <code>r1-mod.ini.bak</code> and migrated automatically.</p>
      <p><strong>Safe Game-Folder Setup:</strong> Before launch, <code>r1xo.exe</code> verifies that <code>codoMP_client_shipRetail.exe</code> matches build <code>1649370</code> and its retail SHA-256 (rejecting unpacked/modified binaries), writes loopback <code>dwauth.ini</code>, <code>stun.ini</code>, <code>iips.ini</code>, <code>buildconfig.ini</code>, and <code>cacert.pem</code> (backing up stock files once as <code>*.orig</code>), and installs <code>r1-version.dll</code> as <code>version.dll</code> with SHA-256 verification. Retail executables remain untouched on disk.</p>`,
    },
  },
  {
    id: "console",
    category: "client",
    title: "Console, Commands & UI",
    badge: "In-Game Overlay",
    lead:
      "Dear ImGui drop-down console with Tab autocomplete, persistent keybinds, IW-style chat, custom colors/emojis, playercard sync, and live localization.",
    quick: [
      { key: "` / ~", label: "Console (Shift+` tall)" },
      { key: "F6", label: "Server browser" },
      { key: "F7", label: "Stats & wallet" },
      { key: "F8", label: "DevGui" },
    ],
    blocks: [
      {
        heading: "Joining, Hosting & Server Control",
        table: {
          headers: ["Command", "What it does"],
          rows: [
            [
              "<code>connect &lt;ip&gt;[:port] [pw]</code>",
              "Join a dedicated server (fallback port <code>28960</code> if omitted; dedicated servers default to <code>28962</code>). Alias: <code>cx_match</code>.",
            ],
            [
              "<code>devmap &lt;map&gt; [gametype]</code>",
              "Launch a local <code>sv_cheats 1</code> server on port <code>28970</code> and join automatically. Stop with <code>cx_stopserver</code>.",
            ],
            [
              "<code>host &lt;map&gt; [mode] [public] [pw]</code>",
              "Start a hosted match on port <code>28970</code> (no cheats), optionally binding <code>0.0.0.0</code> and listing on the master (<code>public</code>).",
            ],
            [
              "<code>map &lt;map&gt; [mode]</code>",
              "Start a private match via the local backend (<code>game_server=auto</code>) on port <code>28971</code>; shuts down automatically when empty.",
            ],
            [
              "<code>cx_rcon &lt;cmd&gt;</code>",
              "Send an RCON command to the connected server using <code>net_rcon_password</code>.",
            ],
            [
              "<code>cx_god</code> / <code>cx_noclip</code> / <code>cx_ufo</code> / <code>cx_devmap</code> / <code>cx_endgame</code>",
              "Host RCON shortcuts forwarded directly to the active server.",
            ],
            [
              "<code>dvar &lt;name&gt;</code> / <code>cmdlist [filter]</code>",
              "Inspect a dvar's type, bounds, and default, or search registered commands.",
            ],
          ],
        },
      },
      {
        heading: "Binds, Chat, Profile & Localization",
        table: {
          headers: ["Command", "What it does"],
          rows: [
            [
              "<code>cx_name [name]</code>",
              "Show or change your name. Supports IW4x color codes (<code>^0..^9</code>, <code>^a</code>, <code>^:</code> rainbow, <code>^;</code> server color, <code>^=..^K</code>).",
            ],
            [
              "<code>cx_fps [n|off]</code> / <code>cx_packets [n|off]</code>",
              "Cap frame rate up to <code>1000</code> (default game cap raised) and set <code>cl_maxpackets</code> (default <code>100</code>).",
            ],
            [
              "<code>cx_bind &lt;key&gt; &lt;cmd&gt;</code> / <code>bind</code>",
              "<code>cx_bind</code> binds any command (saved in <code>r1-mod_binds.txt</code>); console <code>bind</code> persists engine binds in <code>r1-mod_gamebinds.txt</code>. Clear with <code>cx_unbind</code> / <code>cx_bindforget</code>.",
            ],
            [
              "<code>cx_chatbox [0|1]</code> / <code>cx_chatsize</code>",
              "<code>0</code> (default) uses the IW-style <code>Say:</code> line (<kbd>T</kbd>/<kbd>Y</kbd>); <code>1</code> restores Scaleform chat. <code>cx_chatsize 6..24</code> scales text.",
            ],
            [
              "<code>cx_emoji [0|1]</code> / <code>cx_textcolors</code>",
              "Toggle inline chat emojis (e.g. <code>:heart:</code>) and color palettes (<code>game</code> / <code>iw4x</code> / <code>iw4</code>).",
            ],
            [
              "<code>cx_card [0|1|send|list]</code>",
              "Sync your local rank, prestige, emblem, title, background, nameplate, and frame so killcams display your playercard.",
            ],
            [
              "<code>cx_playerdata [reset|list|restore n]</code>",
              "Manage offline loadouts and automatic backups (last 20 stored in <code>playerdata_backups\\</code>).",
            ],
            [
              "<code>cx_stats</code> / <kbd>F7</kbd> (<code>cx_statspanel</code>)",
              "Non-destructive offline level, prestige, unlock-flag, and weapon XP overlay; also inspect/edit classes via <code>cx_loadout</code> and <code>cx_operator</code>.",
            ],
            [
              "<code>cx_loc [on|off|files|dump|playlists]</code>",
              "Toggle English/custom text live, list loaded text files, dump missing strings to translate, or toggle English playlist names.",
            ],
            [
              "<code>cx_inspect</code> / <code>cx_thirdperson</code>",
              "Play weapon inspect animations; toggle third-person camera (cheats-gated on live servers).",
            ],
          ],
        },
      },
    ],
    context: {
      title: "Under the hood: command pipe, offline progression, and localization precedence",
      bodyHtml: `<p><strong>External Console Pipe:</strong> Any complete line appended to <code>r1-mod_in.txt</code> while the game runs executes on the game thread (one line per frame). Console history persists across restarts in <code>r1-mod_history.txt</code>.</p>
      <p><strong>Localization Order:</strong> With <code>text_english=1</code>, r1xo loads <code>r1_english_319.txt</code> (falling back to <code>r1_english.txt</code>) at startup, then layers <code>custom_localization.txt</code> (or <code>text_files</code>) on top so fixes or alternate languages override cleanly. Lines whose <code>&amp;&amp;1..&amp;&amp;9</code> format placeholders do not match the game's string are skipped automatically.</p>
      <p><strong>Offline Stats &amp; Store:</strong> The local backend starts with catalogue items unlocked plus 500,000 COD points and coins, skipping first-run onboarding automatically.</p>`,
    },
  },
  {
    id: "servers",
    category: "server",
    title: "Dedicated Servers & Admin",
    badge: "r1xo-server",
    lead:
      "Launch, configure, port-forward, monitor, and administer dedicated servers on Windows or Linux (headless under Wine), including RCON and IW4M-Admin.",
    guideLink: {
      label: "Read the Server Host Quick-Start Guide",
      href: "/install/server",
    },
    quick: [
      { key: "UDP 28962", label: "Public MP default port" },
      { key: "server.cfg", label: "Direct launch config" },
      { key: "CODOL_HEADLESS=1", label: "Linux Wine / service mode" },
      { key: "r1xo_status", label: "RCON status command" },
    ],
    blocks: [
      {
        heading: "Launch Methods & Wrapper Flags",
        table: {
          headers: ["Option / Method", "Behavior"],
          rows: [
            [
              "<code>codoMP_319.exe +exec server.cfg</code>",
              "Direct launch with zero wrapper flags when <code>data\\local.json</code>, <code>R1_GAME_DIR</code>, or a nearby <code>r1xo.ini</code> points to your game install. Uses <code>data\\base\\main\\server.cfg</code>.",
            ],
            [
              "<code>host.cmd</code> / <code>start-server.ps1</code>",
              "Windows launcher wrapper. Saves <code>-GameDir</code> to <code>data\\local.json</code>, builds <code>codomp319.cfg</code> per port, and supports <code>-Mode mp|private</code>.",
            ],
            [
              "<code>./host.sh</code> / <code>./start-server.sh</code>",
              "POSIX launcher for Linux hosts. Automatically runs <code>bin/codoMP_319.exe</code> via Wine (WoW64) with <code>CODOL_HEADLESS=1</code> and <code>Z:</code>-mapped paths.",
            ],
            [
              "<code>-BindIp 0.0.0.0</code> / <code>-Port &lt;n&gt;</code>",
              "Wrappers default <code>-BindIp</code> to <code>127.0.0.1</code> — set <code>0.0.0.0</code> for public servers (<code>server.cfg</code> sets <code>net_ip \"0.0.0.0\"</code> already).",
            ],
            [
              "<code>-Map</code> / <code>-Gametype</code> / <code>-JoinPassword</code>",
              "Set initial map, gametype, and optional <code>r1_joinPassword</code>.",
            ],
            [
              "<code>-Master</code> / <code>-NoMaster</code>",
              "Override master endpoint (default <code>master.imaginary.network:20810</code>) or disable master heartbeats for LAN/unlisted play.",
            ],
            [
              "<code>-Mod &lt;name&gt;</code> / <code>-FastDl &lt;url&gt;</code>",
              "Load a script/asset mod and advertise HTTP(S) FastDL (<code>sv_wwwDownload 1</code>, <code>sv_wwwBaseURL</code>).",
            ],
            [
              "<code>-Hidden</code> / <code>-Background</code> / <code>-DryRun</code>",
              "Run hidden (Windows) or backgrounded (Linux), or print the resolved command line without starting.",
            ],
          ],
        },
      },
      {
        heading: "Key Server Dvars & Gametypes",
        table: {
          headers: ["Setting", "Purpose &amp; notes"],
          rows: [
            [
              "<code>g_gametype</code>",
              "Multiplayer modes: <code>war</code> (TDM), <code>dm</code> (FFA), <code>dom</code>, <code>sd</code>, <code>conf</code>, <code>koth</code>, <code>ctf</code>, <code>hq</code>, <code>sab</code>, <code>dd</code>, plus <code>coop</code> / <code>survival</code>. Note: <code>-Mode zm</code> is reserved and not yet shipped.",
            ],
            [
              "<code>sv_maxclients</code> / <code>scr_codol_bots</code>",
              "Up to <code>18</code> total player slots; bots can fill up to <code>17</code> slots (<code>0..17</code>) using <code>botnames.txt</code>.",
            ],
            [
              "<code>sv_hostname</code> / <code>sv_motd</code> / <code>sv_customTextColor</code>",
              "Server browser name, loading-screen MOTD tip, and custom RGB color (<code>\"r g b\"</code> from <code>0..1</code>) for <code>^;</code> text.",
            ],
            [
              "<code>rcon_password</code> / <code>r1_joinPassword</code>",
              "Admin RCON password (change from default before exposing publicly) and optional player join password.",
            ],
            [
              "<code>sv_mapRotation</code>",
              "Rotation list consumed by <code>map_rotate</code> (e.g. <code>\"gametype war map mp_nuked map mp_raid\"</code>).",
            ],
            [
              "<code>codol_quitAfterMatch</code>",
              "Set automatically in private matches to shut down once the match concludes; keep <code>0</code> on dedicated servers.",
            ],
          ],
        },
      },
      {
        heading: "Admin, RCON & IW4M-Admin Integration",
        code: {
          label: "server.cfg — IW4M-Admin & Graceful Logs",
          content: `set logfile 1
set g_logsync 1                // flush kill/chat log lines immediately
set g_disabledefcmdprefix 1    // forward !commands in chat to IW4M-Admin`,
        },
        noteHtml:
          "Copy <code>ParserR1Server.js</code> (or <code>.cs</code>) into IW4M-Admin's <code>Plugins</code> folder and set <code>RConParserVersion</code> / <code>EventParserVersion</code> to <code>r1-server</code>. For in-game Game Interface commands (<code>!giveweapon</code>, <code>!switchteam</code>, <code>!noclip</code>), copy <code>_integration_base.gsc</code> and <code>_integration_shared.gsc</code> into <code>server/userraw/scripts/</code>. External RCON callers should use <code>r1xo_status</code>.",
      },
    ],
    context: {
      title: "Under the hood: zero-config game loading, IIPS caching, and client join checks",
      bodyHtml: `<p><strong>In-Place IIPS Decoding:</strong> <code>codoMP_319.exe</code> reads start-up zones, map zones, and streamed models directly from your game's <code>IIPS\\IIPSDownload\\</code> archives, caching extracted map zones under <code>server\\data\\cache\\zones\\</code> on demand. If <code>-GameDir</code> is omitted, the server resolves <code>R1_GAME_DIR</code> &rarr; <code>data/local.json</code> &rarr; nearby <code>r1xo.ini</code> automatically.</p>
      <p><strong>Browser Preflight &amp; Match Handoff:</strong> Before joining, the client checks <code>gamename</code> (<code>CoDOL319</code>), <code>r1_compat</code>, and composed weapon indexing (<code>r1_wfirst</code> / <code>r1_ncs</code>) via <code>getinfo</code> so incompatible servers are greyed out instead of failing mid-load. The local backend then requests a match key via <code>getmatchkey</code> and hands off over <code>bdDTLS</code>.</p>`,
    },
  },
  {
    id: "master-server",
    category: "server",
    title: "Master Server & Protocol",
    badge: "Network + ACLs",
    lead:
      "How the master server handles UDP heartbeats, reachability probes, access/publish policies, and HTTP/UDP browser queries — plus how to run your own standalone master.",
    quick: [
      { key: "UDP 20810", label: "Master heartbeat & query port" },
      { key: "--require-reachable", label: "Hide NAT-blocked servers" },
      { key: "127.0.0.1:20811", label: "Local HTTP JSON API" },
      { key: "r1_compat 1", label: "Client/server wire contract" },
    ],
    blocks: [
      {
        heading: "Public Master Endpoints & Reachability",
        introHtml:
          "Dedicated servers register over UDP using <code>sv_master1</code>, while clients query the server list from the <kbd>F6</kbd> overlay or <code>net_master</code>. The master stays stateless on disk and tracks active servers purely from live heartbeats and reachability probes.",
        table: {
          headers: ["Surface", "Details"],
          rows: [
            [
              "Default Master (UDP)",
              "<code>master.imaginary.network:20810</code> — receives server <code>heartbeat</code> / <code>infoResponse</code> packets and answers client <code>getservers</code> / <code>getreach</code> queries.",
            ],
            [
              "HTTP JSON API",
              "<code>https://master.imaginary.network/api/v1/servers</code> and <code>/health</code> (also proxied on the <a href=\"/servers\">Servers page</a>). Locally bound to <code>127.0.0.1:20811</code> behind Caddy or nginx.",
            ],
            [
              "Reachability Probing",
              "With <code>--require-reachable</code> enabled, the master probes each heartbeating server from a second UDP socket (ephemeral by default, or fixed via <code>--probe-port</code>). Servers behind closed NAT or bound to <code>127.0.0.1</code> stay hidden from <code>getservers</code> and <code>/api/v1/servers</code>. Hosts can query <code>getreach &lt;port&gt;</code> to test reachability.",
            ],
            [
              "Protocol &amp; Game Filtering",
              "Use <code>--allow-gamename CoDOL319</code> and <code>--require-compat</code> to restrict listings to compatible r1xo servers and reject stale or foreign heartbeats.",
            ],
            [
              "Client Loopback Ports",
              "The client's local backend binds <code>127.0.0.1</code> only: Auth TLS <code>8443</code>, Lobby TCP <code>3075</code>, Discovery UDP <code>3074</code>, STUN/Content <code>8000</code>, Control TCP <code>20812</code>. Never forward these on your router.",
            ],
          ],
        },
      },
      {
        heading: "Hosting a Standalone Master Server",
        introHtml:
          "<code>backend/local_auth/master.py</code> is a single-file Python 3 server using only the standard library (no pip dependencies). Deployment templates — including the systemd unit, Caddyfile, ACL examples, and <code>smoke_test.py</code> — live under <code>backend/deploy/master/</code> in <code>r1xo-client</code>.",
        code: {
          label: "Python 3 standalone master (matches r1xo-master.service)",
          content: `python3 -m local_auth.master \\
  --bind 0.0.0.0 --port 20810 \\
  --require-reachable --require-compat --allow-gamename CoDOL319 \\
  --http-bind 127.0.0.1 --http-port 20811 \\
  --deny-file /etc/r1xo-master/deny.txt \\
  --access-mode blacklist --access-exclude-file /etc/r1xo-master/access-exclude.txt \\
  --publish-mode blacklist --publish-exclude-file /etc/r1xo-master/publish-exclude.txt

# Verify remotely from another host:
python3 smoke_test.py --master master.yourdomain.tld:20810 --http-url https://master.yourdomain.tld`,
        },
        noteHtml:
          "Allow inbound <code>UDP 20810</code> (plus <code>--probe-port</code> if your stateful firewall requires a fixed outbound/return probe port) and TCP <code>80/443</code> when reverse-proxying <code>127.0.0.1:20811</code> through Caddy or nginx.",
        noteTone: "tip",
        noteLabel: "Firewall & Smoke Test",
      },
      {
        heading: "Access, Publish & Deny Policies",
        introHtml:
          "Two independent ACL policies run on top of the global <code>--deny-file</code> hard block. Every list accepts one IPv4 address, CIDR block (<code>203.0.113.0/24</code>), or <code>IP:port</code> per line.",
        table: {
          headers: ["Control", "How it works"],
          rows: [
            [
              "<strong>Access policy</strong><br><code>--access-mode</code>",
              "Gates client queries (<code>getservers</code>, <code>getreach</code>). In <code>blacklist</code> mode (default) all clients can browse except excluded IPs; <code>whitelist</code> fails closed to included IPs.",
            ],
            [
              "<strong>Publish policy</strong><br><code>--publish-mode</code>",
              "Gates server registration (<code>heartbeat</code>, <code>infoResponse</code>, reachability probes) and visibility. The shipped <code>r1xo-master.service</code> defaults to <code>--publish-mode whitelist</code> for controlled testing — switch to <code>blacklist</code> to open public hosting.",
            ],
            [
              "<strong>Global deny file</strong><br><code>--deny-file</code>",
              "Hard-blocks matching IPs/CIDRs across both queries and server publishing regardless of allowlists.",
            ],
            [
              "<strong>Zero-downtime reload</strong>",
              "Edit any list under <code>/etc/r1xo-master/</code> or run <code>systemctl reload r1xo-master</code>. File mtimes reload within 5 seconds and newly disallowed servers are evicted immediately.",
            ],
          ],
        },
        noteHtml:
          "Players can point their client at a custom master without rebuilding by setting <code>master=host:20810</code> under <code>[r1xo]</code> in <code>r1xo.ini</code> (or Settings &rarr; Network). Dedicated servers override via <code>+set sv_master1 host:20810</code> or <code>-Master host:20810</code>.",
        noteTone: "info",
        noteLabel: "Custom Master Override",
      },
    ],
    context: {
      title: "Under the hood: r1_compat protocol contract",
      bodyHtml: `<p>Client and server declare <code>r1_compat</code> (currently <code>1</code>; inspect with <code>cx_compat</code> in-game). Any wire-breaking change bumps <code>r1_compat</code> across both repositories so mismatched builds are flagged clearly in the server browser. Full field-level details live in <a href="https://github.com/team-antimony/r1xo-client/blob/main/docs/COMPATIBILITY.md" target="_blank" rel="noopener"><code>docs/COMPATIBILITY.md</code></a>.</p>`,
    },
  },
  {
    id: "mods-fastdl",
    category: "server",
    title: "Mods, Usermaps & FastDL",
    badge: "Experimental",
    experimental: true,
    lead:
      "Server-side script mods, mod.ff mounting, client asset overrides, unsigned custom maps, pre-join and mid-session HTTP FastDL syncing, and asset-pool diagnostics.",
    banner: {
      tone: "caution",
      label: "Caution — Work in Progress",
      title: "Experimental Modding & FastDL Pipeline",
      bodyHtml:
        "Client asset mods, unsigned usermaps, and HTTP FastDL are <strong>experimental and under active development</strong>. File formats, manifest schemas, and asset-pool limits may change between releases. Always test mods and custom maps on an isolated local server before hosting publicly.",
    },
    quick: [
      { key: "server/userraw/scripts/", label: "Stable server GSC mods" },
      { key: "codol_modPath / mod.ff", label: "Server & client mod zones" },
      { key: "cx_usermaps rescan_fs", label: "Unsigned usermaps & IWI reload" },
      { key: "r1_allowDownload 1", label: "Pre-join & mid-session FastDL" },
    ],
    blocks: [
      {
        heading: "Current Support Status",
        introHtml:
          "Different parts of the modding pipeline are at different stages of maturity. Server-only GSC scripts work reliably today with zero client setup; server/client <code>mod.ff</code> mounting, loose asset overrides, unsigned usermaps, and HTTP FastDL are functional but still experimental.",
        table: {
          headers: ["Layer", "Status", "How it works today"],
          rows: [
            [
              "<strong>Server GSC scripts</strong><br><code>server/userraw/scripts/</code>",
              "<strong>Stable</strong>",
              "Auto-loaded via <code>codol_scriptMods</code> and preserved across launcher updates. Runs purely on the server — players need zero downloads.",
            ],
            [
              "<strong>Server <code>mod.ff</code> &amp; layered mods</strong><br><code>codol_modPath</code> / <code>cx_mod</code>",
              "<strong>Experimental</strong>",
              "Mounts <code>&lt;mod&gt;/mod.ff</code> (or <code>&lt;mod&gt;/zone/mod.ff</code>, including unsigned <code>IWffu100</code> zones) above stock archives and map zones, applying mod string tables automatically. Wired into <code>start-server.ps1</code> / <code>start-server.sh</code> via <code>-Mod</code>; <code>cx_mod</code> stacks folders from <code>mods/&lt;name&gt;</code> and checks <code>mod.ini</code> (<code>requires=</code>, <code>init=</code>, <code>uses=</code>).",
            ],
            [
              "<strong>Client asset overrides</strong><br><code>cx_clientmod</code> / <code>r1_clientMod</code>",
              "<strong>Experimental</strong>",
              "Loads client <code>mod.ff</code> and hooks the archive reader so loose <code>.iwi</code>, <code>.cfg</code>, <code>.wav</code>, <code>.mp3</code>, and streamed <code>models/</code> load from disk while retail archives stay untouched. Waits deterministically for <code>FS_Restart</code> and <code>mod.ff</code> completion. Directory enumeration is not hooked, so loose assets must be opened by exact path.",
            ],
            [
              "<strong>Unsigned usermaps</strong><br><code>usermaps/&lt;map&gt;/*.ff</code>",
              "<strong>Experimental</strong>",
              "Indexed by zone name with unsigned fastfiles (<code>IWffu100</code>) enabled by default (<code>mod_unsigned_zones=0</code> restores signature enforcement). Servers support semicolon-separated <code>codol_usermapsPath</code> roots for <code>r1_usermap</code> advertisement. Subject to engine asset-pool limits.",
            ],
            [
              "<strong>HTTP FastDL</strong><br><code>sv_wwwDownload</code> / <code>sv_wwwBaseURL</code>",
              "<strong>Experimental</strong>",
              "Pre-join and mid-session WinHTTP downloader. Syncs both client mods and usermaps against <code>manifest.json</code> SHA-256 digests (so updated <code>.ff</code> or <code>images/*.iwi</code> files re-download automatically instead of being skipped), validates <code>IWff</code> headers, stages atomically, and triggers <code>FS_Restart</code> so new textures enter search paths immediately.",
            ],
          ],
        },
      },
      {
        heading: "Client & Server Mod, Usermap & FastDL Commands",
        table: {
          headers: ["Command / Dvar", "Usage"],
          rows: [
            [
              "<code>cx_mod [name|add|remove|off]</code>",
              "List active server mods, load a mod (and its <code>requires=</code> chain) over RCON, stack/remove mods, or revert to stock server scripts. Verifies the server can see the folder before restarting.",
            ],
            [
              "<code>cx_clientmod [name|off]</code>",
              "Activate or unload a client-side asset mod folder (waits deterministically for <code>FS_Restart</code> + <code>mod.ff</code> load and runs <code>client_off.cfg</code> on unload).",
            ],
            [
              "<code>cx_usermaps [rescan|rescan_fs]</code>",
              "List or re-index custom maps in <code>&lt;game_dir&gt;\\usermaps\\&lt;map&gt;\\*.ff</code> (or <code>mod_usermaps_dir</code> in <code>r1xo.ini</code>). Use <code>rescan_fs</code> to also trigger <code>FS_Restart</code> so newly added <code>images/*.iwi</code> enter search paths.",
            ],
            [
              "<code>cx_fastdl [status|cancel|test]</code>",
              "Check or abort an active download (toggle globally with <code>r1_allowDownload 0|1</code>). Use <code>cx_fastdl test &lt;url&gt; &lt;mod|usermap&gt; &lt;name&gt;</code> to validate a FastDL manifest without joining.",
            ],
            [
              "<code>cx_zone [load|loaded|asset|pools]</code>",
              "Frontend zone inspection and read-only <code>cx_zone pools [all]</code> diagnostics to check asset-pool headroom when testing custom mods or usermaps.",
            ],
            [
              "<code>codol_modPath</code> / <code>codol_usermapsPath</code>",
              "Server dvars setting the active mod folder for <code>mod.ff</code> mounting and semicolon-separated usermap search roots for <code>r1_usermap</code> advertisement.",
            ],
          ],
        },
      },
      {
        heading: "FastDL Sync Flow & Transfer Overlay",
        introHtml:
          "When <code>r1_allowDownload 1</code> is enabled on the client, FastDL runs automatically before map load and on mid-session mod/map switches whenever a server advertises <code>r1_fastdl</code> alongside <code>r1_clientMod</code> or <code>r1_usermap</code>.",
        table: {
          headers: ["Stage", "Behavior"],
          rows: [
            [
              "1. Manifest &amp; Hash Diff",
              "Fetches <code>&lt;baseURL&gt;/mods/&lt;name&gt;/manifest.json</code> or <code>usermaps/&lt;name&gt;/manifest.json</code> and compares every listed file against local SHA-256 digests. Unchanged files are skipped; updated or missing <code>.ff</code> and <code>images/*.iwi</code> files are queued.",
            ],
            [
              "2. Transfer Window",
              "Displays overall and per-file progress bars, live throughput (<code>MB/s</code> or <code>KB/s</code>), ETA, and persistent error messages with <strong>Retry</strong> / <strong>Close</strong> controls.",
            ],
            [
              "3. Verification &amp; Mount",
              "Validates SHA-256 digests and <code>IWff0100</code> / <code>IWffu100</code> magic on <code>.ff</code> files, moves staged files atomically, runs <code>FS_Restart</code> (<code>rescan_fs</code>) for new usermap textures, and resumes the join or mid-session mod switch.",
            ],
          ],
        },
        noteHtml:
          "If a server switches <code>r1_clientMod</code> mid-session (for example during a map rotation) and the client does not have that mod locally, r1xo automatically routes through FastDL when <code>r1_allowDownload 1</code> is set.",
        noteTone: "tip",
        noteLabel: "Mid-Session Sync",
      },
      {
        heading: "Packaging a Mod & Generating a FastDL Manifest",
        introHtml:
          "FastDL serves plain static files over HTTP/HTTPS alongside a generated <code>manifest.json</code>. Generate manifests with <code>tools/make-fastdl-manifest.py</code> from <code>r1xo-server</code> so only allowed extensions (<code>.ff</code>, <code>.iwi</code>, <code>.cfg</code>, <code>.wav</code>, <code>.mp3</code>, <code>.txt</code>, and extensionless <code>models/&lt;name&gt;</code>) and exact SHA-256 hashes are included.",
        code: {
          label: "Manifest generation, mod.ini & server.cfg",
          content: `# 1. Generate FastDL manifest.json for a mod or usermap
python tools/make-fastdl-manifest.py mods/my_mod
python tools/make-fastdl-manifest.py usermaps/mp_custom

# 2. Optional mods/<name>/mod.ini (server script layering)
[mod]
init=maps/mp/gametypes/_my_mod
requires=r1dbg
uses=ternary preprocessor insert replacefunc mods

# 3. Upload static files to your web host:
#    https://cdn.example.com/r1xo-fastdl/mods/my_mod/manifest.json
#    https://cdn.example.com/r1xo-fastdl/usermaps/mp_custom/manifest.json

# 4. Enable in server.cfg (or pass -Mod / -FastDl to start-server.ps1 / start-server.sh)
set sv_wwwDownload 1
set sv_wwwBaseURL "https://cdn.example.com/r1xo-fastdl"
set r1_clientMod "my_mod"
set codol_modPath "mods/my_mod"`,
        },
        noteHtml:
          "<strong>Quoting &amp; limits:</strong> Always set <code>sv_wwwBaseURL</code> inside <code>server.cfg</code> / <code>codomp319.cfg</code> (or via <code>-FastDl</code>)—passing <code>+set sv_wwwBaseURL https://...</code> directly on a raw command line can truncate at <code>//</code> as a console comment. FastDL enforces a <strong>512 MB per-file</strong> and <strong>2 GB per-package</strong> cap, rejects path traversal and unlisted extensions, and requires <code>IWff0100</code> / <code>IWffu100</code> magic on <code>.ff</code> files.",
        noteTone: "caution",
        noteLabel: "Caution & Limits",
      },
      {
        heading: "Diagnostics & Troubleshooting",
        table: {
          headers: ["Check", "How to verify"],
          rows: [
            [
              "Test FastDL before joining",
              "Run <code>cx_fastdl test &lt;url&gt; mod &lt;name&gt;</code> or <code>cx_fastdl test &lt;url&gt; usermap &lt;name&gt;</code> in the in-game console to verify HTTP reachability, manifest schema, and file hashes.",
            ],
            [
              "Inspect asset-pool headroom",
              "Run <code>cx_zone pools</code> (or <code>cx_zone pools all</code>) to see current usage vs pool limits across weapons, materials, images, models, and sounds before shipping a heavy custom map or <code>mod.ff</code>.",
            ],
            [
              "Refresh loose textures",
              "If you drop new <code>images/*.iwi</code> into an existing usermap folder manually, run <code>cx_usermaps rescan_fs</code> to restart the search path without restarting the game.",
            ],
            [
              "Clean mod unload",
              "Include an optional <code>mod.cfg</code> (server commands run before restart) and <code>client_off.cfg</code> (resets client dvars when <code>cx_clientmod off</code> runs).",
            ],
          ],
        },
      },
    ],
    context: {
      title: "Under the hood: cx_zone testing, mod.ff mounting, and failure modes",
      bodyHtml: `<p><strong>Script compile errors:</strong> A GSC syntax or compile error halts level load on the server and requires a process restart. Always test mod scripts on a spare port before touching a live server.</p>
      <p><strong>Server <code>mod.ff</code> mounting:</strong> When <code>codol_modPath</code> is set, the server checks <code>&lt;mod&gt;/mod.ff</code> and <code>&lt;mod&gt;/zone/mod.ff</code> and mounts the zone above stock archives and map zones so custom assets and string tables take precedence.</p>
      <p><strong>Frontend zone inspection:</strong> <code>cx_zone load &lt;name&gt;</code>, <code>cx_zone loaded &lt;name&gt;</code>, and <code>cx_zone asset &lt;type&gt; &lt;name&gt;</code> queue custom fastfiles for inspection in the frontend menu only; those zones are automatically freed when a match starts.</p>`,
    },
  },
  {
    id: "gsc-scripting",
    category: "server",
    title: "GSC Scripting & Server Extensions",
    badge: "r1xo-server VM",
    lead:
      "Full reference for r1xo-server's GSC dialect and VM extensions: C-style preprocessor, lowered ternary operator, live function hooking, chat & identity hooks, sandboxed storage, bot control, and r1\\util.",
    quick: [
      { key: "#define / #if / #insert", label: "Preprocessor directives" },
      { key: "replaceFunc(old, new)", label: "Live function hooking" },
      { key: "onPlayerSay / storage*", label: "Chat hooks & persistence" },
      { key: "#include r1\\util", label: "Array & string utilities" },
    ],
    blocks: [
      {
        heading: "Script Loading Order & Mod Entry Points",
        introHtml:
          "Server-side GSC scripts require zero client downloads. Drop loose overrides into <code>server/userraw/scripts/</code> (preserved across launcher updates) or package a folder under <code>mods/&lt;name&gt;/</code> with an optional <code>mod.ini</code>. Every script resolves from the first root containing it:",
        table: {
          headers: ["Priority / Control", "Behavior"],
          rows: [
            [
              "1. <code>codol_scriptMods</code>",
              "<code>|</code>-separated mod roots searched first (left to right), including auto-loaded <code>userraw/scripts/</code>. Per-category subfolders (<code>mp/</code>, <code>coop/</code>, <code>zm/</code>) are checked before the root.",
            ],
            [
              "2. Server Overlays &amp; Library",
              "<code>codol_scriptNativeOverlay</code> &rarr; <code>codol_scriptOverlay</code> &rarr; <code>scripts/overlay319/</code> &rarr; <code>scripts/r1/</code> (hosts <code>r1\\util</code> and built-in admin/MOTD scripts).",
            ],
            [
              "<code>codol_scriptModInit</code>",
              "Space-separated entry points (up to 8) loaded after the gametype and server start scripts: <code>path</code> (calls <code>init</code>) or <code>path::func</code>.",
            ],
            [
              "<code>codol_scriptDialect</code>",
              "Read-only capability string published by the server: <code>ternary preprocessor insert replacefunc mods</code>. Mods declare <code>uses=</code> in <code>mod.ini</code> so <code>cx_mod</code> validates compatibility before restart.",
            ],
          ],
        },
        code: {
          label: "mods/my_mod/mod.ini + _my_mod.gsc",
          content: `# mods/my_mod/mod.ini
[mod]
init=maps/mp/gametypes/_my_mod::init
uses=ternary preprocessor insert replacefunc mods

// mods/my_mod/maps/mp/gametypes/_my_mod.gsc
#include r1\\util;

init()
{
    level thread onPlayerConnect();
}

onPlayerConnect()
{
    for ( ;; )
    {
        level waittill( "connected", player );
        player iprintlnbold( "Welcome to " + getDvar( "sv_hostname" ) );
    }
}`,
        },
        noteHtml:
          "<strong>Safe testing rule:</strong> A GSC syntax or compile error halts level load and requires a server restart. Always test new scripts on a spare port (e.g. <code>host.cmd -Port 28969</code>) before deploying to a live public server.",
        noteTone: "caution",
        noteLabel: "Caution",
      },
      {
        heading: "Preprocessor Directives & Rules",
        introHtml:
          "A C-style preprocessor runs before compilation without shifting line numbers, so compile and runtime errors always point to your exact source line. Native GSC <code>#include</code>, <code>#using_animtree</code>, and <code>#animtree</code> pass through untouched.",
        table: {
          headers: ["Directive / Macro", "Syntax &amp; behavior"],
          rows: [
            [
              "<code>#define NAME</code><br><code>#define NAME text</code>",
              "Flag macro (evaluates to <code>1</code> in <code>#if</code>, expands to nothing in code) or object-like macro replaced across subsequent lines.",
            ],
            [
              "<code>#define NAME(a, b) text</code>",
              "Function-like macro (the <code>(</code> immediately follows <code>NAME</code>). Substitutes arguments <code>a</code>, <code>b</code> into <code>text</code>.",
            ],
            [
              "<code>#undef NAME</code>",
              "Removes a definition from that line onward; lines above keep the previous expansion.",
            ],
            [
              "<code>#if</code> / <code>#elif</code> / <code>#else</code> / <code>#endif</code>",
              "Supports integer literals, <code>defined(NAME)</code>, macros, unary <code>! ~ - +</code>, arithmetic, comparisons, bitwise <code>&amp; |</code>, logical <code>&amp;&amp; ||</code>, and parentheses. Undefined names evaluate to <code>0</code>. Legacy <code>#if [!]isSyscallDefined &lt;name&gt;</code> also works.",
            ],
            [
              "<code>#ifdef</code> / <code>#ifndef</code>",
              "Shorthand for <code>#if defined(NAME)</code> and <code>#if !defined(NAME)</code>.",
            ],
            [
              "<code>#insert \"path\"</code>",
              "Loads a directive-only header (<code>#define</code>, <code>#if</code>) through the script roots. Code statements are disallowed in inserted headers so line numbers never drift.",
            ],
            [
              "<code>#error message</code>",
              "Aborts script load immediately with <code>message</code>.",
            ],
            [
              "Predefined macros",
              "<code>R1_SERVER</code> (<code>1</code>) and <code>R1_GSC</code> (<code>1</code>) are available inside <code>#if</code> expressions only and never expand in regular code.",
            ],
          ],
        },
        code: {
          label: "maps/mp/gametypes/_mod_defs.gsh & usage in .gsc",
          content: `// maps/mp/gametypes/_mod_defs.gsh (directives only)
#define MOD_TAG "^5[r1xo]^7 "
#define MAX_STREAK 5
#define CLAMP01(x) ((x) < 0 ? 0 : ((x) > 1 ? 1 : (x)))

// maps/mp/gametypes/_my_mod.gsc
#insert "maps/mp/gametypes/_mod_defs.gsh"
#if !defined(R1_GSC) || R1_GSC < 1
#error This mod requires r1xo-server R1_GSC >= 1
#endif`,
        },
        noteHtml:
          "Macro names are <strong>case-sensitive</strong> (unlike GSC identifiers) and are never expanded inside strings, after <code>.</code> (fields), <code>::</code> (function pointers), <code>\\</code>, before <code>::</code> or <code>\\</code> (paths), or after <code>#</code> / <code>%</code> (animtrees). Each file starts with a clean macro table.",
        noteTone: "info",
        noteLabel: "Expansion Rules",
      },
      {
        heading: "Forward-Slash Paths & Ternary Operator (?:)",
        introHtml:
          "Both conveniences are lowered before the compiler runs so scripts remain readable without breaking line numbers.",
        table: {
          headers: ["Feature", "Rules &amp; caveats"],
          rows: [
            [
              "Forward-Slash Paths",
              "<code>common_scripts/utility::flag_set</code> and <code>#include common_scripts/utility;</code> match their backslash equivalents. A <code>name/name</code> sequence is treated as a path only when followed immediately by <code>::</code> or used with <code>#include</code> / <code>#using_animtree</code>; division (<code>a / b</code>, <code>a/b</code>) is unaffected.",
            ],
            [
              "Ternary (<code>cond ? a : b</code>)",
              "Standard C precedence (lower than all binary operators, right-associative) with true short-circuit evaluation: <code>isDefined(x) ? x.score : 0</code> never evaluates <code>x.score</code> when <code>x</code> is undefined.",
            ],
            [
              "Ternary Caveats",
              "Each ternary lowers into a helper appended at the end of the file (called with the same <code>self</code>), so runtime errors inside a branch report at end-of-file. Avoid thousands of ternaries in one file, and use explicit <code>if</code>/<code>else</code> if targeting external raw compilers.",
            ],
          ],
        },
        code: {
          label: "maps/mp/gametypes/_paths_ternary.gsc",
          content: `#include common_scripts/utility;

formatStatus( player )
{
    team = isDefined( player.pers["team"] ) ? player.pers["team"] : "spectator";
    state = player isBot() ? "BOT" : ( isAlive( player ) ? "ALIVE" : "DEAD" );
    return team + " (" + state + ")";
}`,
        },
      },
      {
        heading: "Runtime Function Hooking (replaceFunc & getFunction)",
        introHtml:
          "Hook or wrap stock gametype functions at runtime without duplicating entire retail script files. Replacements persist until the next map load or <code>map_restart</code>.",
        table: {
          headers: ["Builtin", "Signature &amp; behavior"],
          rows: [
            [
              "<code>replaceFunc</code>",
              "<code>replaceFunc( &lt;old&gt;, &lt;new&gt; )</code> — redirects every call, thread, function-pointer call, and engine callback targeting script function <code>old</code> to <code>new</code> with identical arguments and <code>self</code>. Re-replacing updates the target; cycles (<code>a &rarr; b &rarr; a</code>) are rejected.",
            ],
            [
              "<code>restoreFunc</code>",
              "<code>restoreFunc( &lt;fn&gt; )</code> — restores <code>fn</code> to its original bytecode and returns <code>true</code> if it was replaced, <code>false</code> otherwise.",
            ],
            [
              "<code>isFuncReplaced</code>",
              "<code>isFuncReplaced( &lt;fn&gt; )</code> — returns <code>true</code> if <code>fn</code> currently has an active replacement.",
            ],
            [
              "<code>getFunction</code>",
              "<code>getFunction( &lt;scriptPath&gt;, &lt;funcName&gt; )</code> — looks up any compiled script function by path and name at runtime (case-insensitive, slashes normalized, optional <code>.gsc</code>) and returns a function pointer or <code>undefined</code>.",
            ],
          ],
        },
        code: {
          label: "maps/mp/gametypes/_hook_example.gsc",
          content: `init()
{
    target = getFunction( "common_scripts/utility", "flag_set" );
    if ( isDefined( target ) && !isFuncReplaced( target ) )
        replaceFunc( target, ::flag_set_logged );
}

flag_set_logged( flagname )
{
    printConsole( "[flag] ", flagname );
    level.flag[ flagname ] = 1;
    level notify( flagname );
    common_scripts/utility::set_trigger_flag_permissions( flagname );
}`,
        },
        noteHtml:
          "Only <strong>script functions</strong> can be replaced—engine builtins cannot. Taking a pointer to a builtin (<code>::getEnt</code>) produces a tiny per-file wrapper, so replacing it affects only pointer calls in that file. Calls already executing inside <code>old</code> finish normally.",
        noteTone: "info",
        noteLabel: "Scope & Limits",
      },
      {
        heading: "Strings, Types, 64-Bit Math & Casting",
        introHtml:
          "Extends the inherited CoD4x library (<code>strTok</code>, <code>strRepl</code>, <code>toLower</code>, <code>getSubStr</code>, <code>sha256</code>, <code>getRealTime</code>) with byte-exact string helpers, type inspection, casting, and signed 64-bit integer operations (represented as decimal strings so values never truncate in 32-bit GSC ints).",
        table: {
          headers: ["Builtin", "Signature &amp; return value"],
          rows: [
            [
              "<code>typeOf</code>",
              "<code>typeOf( val )</code> — returns <code>\"undefined\"</code>, <code>\"int\"</code>, <code>\"float\"</code>, <code>\"string\"</code>, <code>\"istring\"</code>, <code>\"vector\"</code>, <code>\"array\"</code>, <code>\"struct\"</code>, <code>\"entity\"</code>, <code>\"function\"</code>, or <code>\"animation\"</code>.",
            ],
            [
              "<code>strFind</code>",
              "<code>strFind( str, search [, start] )</code> — 0-based index of the first case-sensitive match at or after <code>start</code>, or <code>-1</code>.",
            ],
            [
              "<code>strStartsWith</code> / <code>strEndsWith</code>",
              "<code>strStartsWith( str, prefix )</code> / <code>strEndsWith( str, suffix )</code> — case-sensitive boolean check.",
            ],
            [
              "<code>strICmp</code>",
              "<code>strICmp( a, b )</code> — case-insensitive compare: <code>0</code> when equal, negative if <code>a &lt; b</code>, positive if <code>a &gt; b</code>.",
            ],
            [
              "<code>strTrim</code> / <code>getChar</code>",
              "<code>strTrim( str )</code> strips leading/trailing spaces, tabs, and newlines (max 1,023 chars). <code>getChar( str, idx )</code> returns a 1-character string or <code>\"\"</code> if out of range.",
            ],
            [
              "<code>castFloat</code> / <code>strtol</code>",
              "<code>castFloat( val )</code> converts int/float/string to float (<code>0.0</code> on non-numeric string). <code>strtol( str [, base] )</code> parses a signed 32-bit int (base <code>0</code> or <code>2..36</code>, default <code>10</code>).",
            ],
            [
              "<code>int64Op</code>",
              "<code>int64Op( a, op, b )</code> — accepts int, float, or decimal string. Arithmetic/bitwise ops (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code>, <code>&amp;</code>, <code>|</code>, <code>^</code>, <code>&lt;&lt;</code>, <code>&gt;&gt;</code>, <code>min</code>, <code>max</code>) return a decimal string; comparisons (<code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>) return a boolean.",
            ],
            [
              "<code>int64ToInt</code> / <code>int64IsInt</code>",
              "<code>int64IsInt( val )</code> checks whether <code>val</code> fits in signed 32-bit range; <code>int64ToInt( val )</code> narrows to a 32-bit GSC int.",
            ],
          ],
        },
        code: {
          label: "maps/mp/gametypes/_types_math.gsc",
          content: `parseHexColor( raw )
{
    clean = strTrim( raw );
    if ( strStartsWith( clean, "#" ) )
        clean = getSubStr( clean, 1 );
    return strtol( clean, 16 );
}

addBigXp( currentStr, bonus )
{
    total = int64Op( currentStr, "+", bonus );
    return int64IsInt( total ) ? int64ToInt( total ) : total;
}`,
        },
      },
      {
        heading: "Chat Hooks, Console Logging & Player Identity",
        introHtml:
          "Intercept or rewrite chat messages, write production-safe server logs, and inspect or customize player names and clan tags.",
        table: {
          headers: ["Builtin / Method", "Signature &amp; behavior"],
          rows: [
            [
              "<code>onPlayerSay</code>",
              "<code>onPlayerSay( ::callback )</code> — registers up to 32 deduplicated chat hooks (cleared on map reload). Called on the speaker as <code>self [[ cb ]]( message, mode )</code> with control bytes stripped. Return <code>0</code>/<code>false</code> or <code>\"\"</code> to suppress the message, a non-empty string to rewrite it, or <code>undefined</code>/<code>1</code> to pass through.",
            ],
            [
              "<code>printConsole</code>",
              "<code>printConsole( arg1 [, arg2, ...] )</code> — concatenates arguments (up to 2,047 bytes) and prints a line to the server console in both debug and release builds (unlike developer-only <code>println</code>).",
            ],
            [
              "<code>&lt;player&gt; getIP()</code>",
              "Returns the player's remote IP string (without port), or <code>\"0.0.0.0\"</code> for bots.",
            ],
            [
              "<code>&lt;player&gt; setName( name )</code><br><code>&lt;player&gt; resetName()</code>",
              "Changes the player's live display name (strips control bytes, <code>\\</code>, <code>;</code>, <code>\"</code>) and caches their original name for <code>resetName()</code>.",
            ],
            [
              "<code>&lt;player&gt; setClanTag( tag )</code>",
              "Sets or clears (<code>\"\"</code>) the player's clan tag (sanitized, up to 15 chars) and broadcasts updated userinfo.",
            ],
          ],
        },
        code: {
          label: "maps/mp/gametypes/_chat_commands.gsc",
          content: `init()
{
    onPlayerSay( ::handleChat );
}

handleChat( msg, mode )
{
    clean = strTrim( msg );
    if ( !strStartsWith( clean, "!" ) )
        return undefined;

    args = strTok( clean, " " );
    if ( strICmp( args[0], "!whoami" ) == 0 )
    {
        self iprintln( "Name: " + self.name + " | IP: " + self getIP() );
        return false; // hide command from public chat
    }
    if ( strICmp( args[0], "!tag" ) == 0 && args.size >= 2 )
    {
        self setClanTag( args[1] );
        self iprintln( "Clan tag updated." );
        return false;
    }
    return undefined;
}`,
        },
        noteHtml:
          "<code>onPlayerSay</code> guards against re-entrancy if a callback triggers chat output, and resets automatically on map change or <code>map_restart</code>. Register hooks inside your mod's <code>init()</code>.",
        noteTone: "tip",
        noteLabel: "Tip",
      },
      {
        heading: "Sandboxed File I/O & Key-Value Storage",
        introHtml:
          "Persist match stats, allowlists, or mod settings safely on disk. Every path is confined to <code>codol_scriptDataPath</code> (defaults to <code>&lt;fs_homepath&gt;/scriptdata</code>); absolute paths, <code>..</code>, drive letters, wildcards, and depths beyond 3 subdirectories are rejected.",
        table: {
          headers: ["Builtin", "Signature &amp; behavior"],
          rows: [
            [
              "<code>fileRead</code>",
              "<code>fileRead( path )</code> — reads a sandboxed file up to <strong>1 MiB</strong> and returns its contents as a string (<code>\"\"</code> if missing or invalid path).",
            ],
            [
              "<code>fileWrite</code>",
              "<code>fileWrite( path, data [, append] )</code> — writes or appends (when <code>append != 0</code>) up to <strong>1 MiB</strong> total, creating parent directories automatically. Returns boolean.",
            ],
            [
              "<code>fileExists</code> / <code>fileRemove</code>",
              "<code>fileExists( path )</code> and <code>fileRemove( path )</code> check or delete a sandboxed file and return a boolean.",
            ],
            [
              "<code>storageSet</code> / <code>storageGet</code>",
              "<code>storageSet( key, value )</code> stores a stringified value in the in-memory KV store (max <strong>8,192</strong> entries, 256-byte keys, 8,192-byte values). <code>storageGet( key )</code> returns the string or <code>undefined</code>.",
            ],
            [
              "<code>storageHas</code> / <code>storageRemove</code>",
              "<code>storageHas( key )</code> checks existence; <code>storageRemove( key )</code> deletes an entry and returns whether it existed.",
            ],
            [
              "<code>storageDump</code> / <code>storageLoad</code>",
              "<code>storageDump( [filename] )</code> atomically writes all KV entries (default <code>storage.kv</code>) via a <code>.tmp</code> rename and returns a boolean. <code>storageLoad( [filename] )</code> loads entries and returns the count loaded.",
            ],
          ],
        },
        code: {
          label: "maps/mp/gametypes/_kv_persistence.gsc",
          content: `init()
{
    count = storageLoad( "mymod/scores.kv" );
    printConsole( "[mymod] Loaded ", count, " saved records" );
}

recordWin( player )
{
    key = "wins:" + player getGuid();
    cur = storageHas( key ) ? strtol( storageGet( key ), 10 ) : 0;
    storageSet( key, cur + 1 );
    storageDump( "mymod/scores.kv" );
}`,
        },
      },
      {
        heading: "Script-Driven Bot Control",
        introHtml:
          "Drive plain or combat bots directly through the server's usercmd input pipeline for custom AI, training ranges, or automated tests.",
        table: {
          headers: ["Method", "Signature &amp; behavior"],
          rows: [
            [
              "<code>&lt;player&gt; isBot()</code>",
              "Returns <code>true</code> if the player slot is a bot, <code>false</code> for human clients.",
            ],
            [
              "<code>&lt;bot&gt; botMovement( fwd, right )</code>",
              "Sets analog movement axes clamped to <code>-127..127</code> (positive <code>fwd</code> moves forward, positive <code>right</code> strafes right).",
            ],
            [
              "<code>&lt;bot&gt; botAction( action )</code>",
              "Prefix <code>+</code> to hold, <code>-</code> to release, or omit prefix to pulse once. Supported actions: <code>attack</code>/<code>fire</code>, <code>melee</code>, <code>reload</code>, <code>use</code>/<code>activate</code>, <code>prone</code>, <code>crouch</code>/<code>stance</code>, <code>jump</code>/<code>gostand</code>, <code>ads</code>/<code>speed_throw</code>, <code>sprint</code>/<code>holdbreath</code>, <code>frag</code>, <code>smoke</code>.",
            ],
            [
              "<code>&lt;bot&gt; botWeapon( weaponName )</code>",
              "Switches to an owned weapon (also matches composed 3.19 variants by base internal name). Returns <code>true</code> on success.",
            ],
            [
              "<code>&lt;bot&gt; botStop()</code>",
              "Clears all scripted movement axes and held button inputs for this bot.",
            ],
          ],
        },
        code: {
          label: "maps/mp/gametypes/_bot_drill.gsc",
          content: `runBurstDrill( bot )
{
    if ( !bot isBot() )
        return;

    bot botMovement( 127, 0 );      // move forward
    bot botAction( "+ads" );        // hold aim-down-sights
    wait 0.4;
    bot botAction( "+fire" );       // burst fire
    wait 0.35;
    bot botStop();                  // release movement & buttons
}`,
        },
      },
      {
        heading: "Standard Utility Library (#include r1\\util;)",
        introHtml:
          "Include <code>#include r1\\util;</code> in any script to use 15 non-mutating array, string, and math helpers for 0-indexed lists (<code>0 .. size - 1</code>). Every array helper returns a new array without modifying its input.",
        table: {
          headers: ["Category", "Functions"],
          rows: [
            [
              "Search &amp; Removal",
              "<code>arrayContains( list, val )</code>, <code>arrayIndexOf( list, val )</code> (<code>-1</code> if absent), <code>arrayRemoveValue( list, val )</code>, <code>arrayRemoveIndex( list, idx )</code>.",
            ],
            [
              "Transform &amp; Slice",
              "<code>arrayCombine( a, b )</code>, <code>arrayReverse( list )</code>, <code>arraySlice( list, start [, end] )</code>, <code>arrayRandom( list )</code>, <code>arrayShuffle( list )</code>.",
            ],
            [
              "Higher-Order",
              "<code>arrayFilter( list, ::predicate )</code> keeps elements where <code>[[ predicate ]]( elem )</code> is true; <code>arrayMap( list, ::fn )</code> maps elements (omitting <code>undefined</code> results).",
            ],
            [
              "Strings &amp; Math",
              "<code>strJoin( list [, sep] )</code>, <code>strRepeat( str, count )</code>, <code>strPadLeft( str, len [, pad] )</code>, <code>clampValue( val, low, high )</code>.",
            ],
          ],
        },
        code: {
          label: "maps/mp/gametypes/_util_example.gsc",
          content: `#include r1\\util;

isAliveHuman( p )
{
    return isAlive( p ) && !p isBot();
}

getPlayerName( p )
{
    return p.name;
}

listAliveHumans()
{
    alive = arrayFilter( level.players, ::isAliveHuman );
    names = arrayMap( alive, ::getPlayerName );
    return strJoin( names, ", " );
}`,
        },
      },
    ],
    context: {
      title: "Under the hood: compile workflow, logging, and reload lifecycle",
      bodyHtml: `<p><strong>Compile &amp; Debug Workflow:</strong> Two source-preserving passes (preprocessor + ternary lowering) run before the retained script compiler, keeping line numbers exact. Because any syntax error aborts level load, validate edits on an isolated server port (<code>host.cmd -Port 28969</code>) before restarting a live server. Use <code>printConsole(...)</code> for logs that must appear in release builds, since stock <code>println</code> is developer-only.</p>
      <p><strong>Reload Lifecycle:</strong> <code>replaceFunc</code> hooks, <code>getFunction</code> lookups, and <code>onPlayerSay</code> callbacks are bound to the active compiled script program and clear automatically on map change or <code>map_restart</code>. Key-value entries in <code>storageSet</code> persist in memory until overwritten or cleared, and survive server restarts once saved with <code>storageDump()</code>.</p>
      <p><strong>Full Source Reference:</strong> Browse <a href="https://github.com/team-antimony/r1xo-server/blob/main/scripts/r1/README-gsc.md" target="_blank" rel="noopener"><code>scripts/r1/README-gsc.md</code></a> and <a href="https://github.com/team-antimony/r1xo-server/blob/main/scripts/r1/r1/util.gsc" target="_blank" rel="noopener"><code>scripts/r1/r1/util.gsc</code></a> in the server repository.</p>`,
    },
  },
  {
    id: "mechanics",
    category: "client",
    title: "Movement & Legacy Mechanics",
    badge: "Server-Authoritative",
    lead:
      "Classic movement physics and legacy weapon timing/animation switches. Servers push every setting via match variables so client prediction matches server physics.",
    quick: [
      { key: "bg_bounces", label: "Classic surface bouncing" },
      { key: "bg_legacyTimings", label: "Legacy weapon timings" },
      { key: "bg_legacyAnims", label: "Bolt cuts & quick-drop" },
      { key: "cx_movement", label: "Inspect active server values" },
    ],
    blocks: [
      {
        heading: "Movement Dvars",
        table: {
          headers: ["Dvar", "Effect"],
          rows: [
            [
              "<code>bg_bounces</code> / <code>bg_bouncesAllAngles</code>",
              "Enable classic surface bouncing (<code>1</code> standard, <code>2</code> double bounces, or all-angle).",
            ],
            [
              "<code>bg_disableLandingSlowdown</code>",
              "Remove landing velocity penalty.",
            ],
            [
              "<code>bg_bunnyHopAuto</code>",
              "Queue jumps automatically while jump is held.",
            ],
            [
              "<code>bg_playerCollision</code> / <code>bg_climbAnything</code>",
              "Toggle player-to-player collision and arbitrary surface mantling.",
            ],
            [
              "<code>player_duckedSpeedScale</code> / <code>player_proneSpeedScale</code>",
              "Override crouch and prone movement speed multipliers.",
            ],
            [
              "<code>cg_noclip_scaler</code> / <code>cg_ufo_scaler</code>",
              "Scale noclip and ufo flight speed on cheats-enabled servers.",
            ],
          ],
        },
      },
      {
        heading: "Legacy Weapon Switches",
        table: {
          headers: ["Dvar", "Effect (0 = retail default)"],
          rows: [
            [
              "<code>bg_legacyTimings</code>",
              "Applies legacy reload, add-ammo, rechamber/bolt, raise/drop, ADS, sprint, and melee timings across supported weapons, skins, and attachments.",
            ],
            [
              "<code>bg_legacyDoubleTap</code>",
              "Switching back to the weapon being stowed cancels the swap immediately.",
            ],
            [
              "<code>bg_legacyAnims</code>",
              "Rebolts bolt-actions at the bolt point (allowing reload cuts), restores below-the-hip quick raise/drop clips, and lets offhands cancel melee.",
            ],
            [
              "<code>bg_weaponSwapStyle</code> / <code>bg_weaponAnimFix</code>",
              "Controls swap interpolation and viewmodel animation fixes.",
            ],
          ],
        },
      },
    ],
    context: {
      title: "Under the hood: prediction parity and quick-drop rules",
      bodyHtml: `<p>The server is authoritative over player movement and weapon state while the client predicts locally. Because servers publish these switches as match variables and reset them to retail defaults (<code>0</code>) when you disconnect, vanilla servers stay vanilla and trickshot/custom servers stay rubberband-free.</p>
      <p>With <code>bg_legacyTimings</code> or <code>bg_legacyAnims</code> active, quick-drop classification follows legacy class rules (for example, TMP, G18, and PP2000 count as SMGs rather than pistols).</p>`,
    },
  },
  {
    id: "social",
    category: "client",
    title: "Discord & Steam Integration",
    badge: "Presence + Friends",
    lead:
      "Optional social adapters that stay completely out of your way when disabled: native Discord Rich Presence over local IPC pipes (zero third-party SDK) and a 64-bit Steamworks backend adapter for Steam identity, rich presence, friends list, and lobby invites.",
    quick: [
      { key: "discord=1", label: "Opt-in Discord presence" },
      { key: "discord_invite=1", label: "Party & Join buttons" },
      { key: "steam=auto", label: "64-bit Steamworks adapter" },
      { key: "steam_tcls=1", label: "In-game Friends panel" },
    ],
    blocks: [
      {
        heading: "Discord Rich Presence",
        introHtml:
          "<code>r1xo.dll</code> speaks Discord's local IPC protocol directly over <code>\\\\.\\pipe\\discord-ipc-0..9</code> with no Discord SDK shipped or loaded. It stays off by default (<code>discord=0</code>), polls every 5 seconds, sends updates only when your map, mode, or party count changes, and reconnects automatically if Discord restarts.",
        table: {
          headers: ["Feature", "Behavior &amp; settings"],
          rows: [
            [
              "Enabling Discord Presence",
              "Turn on <strong>Discord Rich Presence</strong> under <strong>Settings &rarr; Integrations</strong> in the launcher, set <code>discord=1</code> in <code>r1xo.ini</code>, or toggle live in-game with <code>cx_discord 1</code> (<code>cx_discord</code> alone prints the connection state).",
            ],
            [
              "Map Names, Modes &amp; Counts",
              "Shows <em>In the menus</em> while idle, or <em>&lt;mode&gt; on &lt;map&gt;</em> using localized map titles from <code>mp/coMapList.csv</code>, elapsed match time, and live player counts.",
            ],
            [
              "Party &amp; Join Invites",
              "Publishes party size and a <code>r1xo:&lt;host&gt;:&lt;port&gt;</code> join secret while connected to a server. Accepted Discord join invites are strictly parsed before entering the normal join queue; set <code>discord_invite=0</code> (or uncheck <strong>Party / Join invites</strong>) to hide join buttons.",
            ],
          ],
        },
      },
      {
        heading: "Optional Steamworks Adapter (No Bridge Required)",
        introHtml:
          "Steam integration runs on a single dedicated worker thread inside r1xo's <strong>64-bit Python local backend</strong> — neither <code>r1xo.dll</code> nor the 32-bit game process ever loads a Valve DLL. Because the backend calls the official Steamworks C flat API directly via <code>steam_api64.dll</code>, any modern 64-bit <code>steam_api64.dll</code> built on <strong>Steamworks SDK 1.50 or newer</strong> (exporting <code>SteamAPI_ManualDispatch_*</code> and <code>SteamUser_v021+</code>) works directly with no 32-bit/64-bit bridge.",
        table: {
          headers: ["Setting / Behavior", "How it works"],
          rows: [
            [
              "Supplying <code>steam_api64.dll</code>",
              "Searched in order: <code>steam_sdk_dir</code> in <code>r1xo.ini</code> &rarr; <code>$STEAM_SDK_DIR</code> &rarr; staged <code>client\\steam_api64.dll</code>. 32-bit <code>steam_api.dll</code> files are refused automatically.",
            ],
            [
              "Compatible Game DLLs",
              "Besides <strong>Team Fortress 2</strong> (64-bit) and <strong>WEBFISHING</strong>, many free-to-play and popular 64-bit Steam games ship a directly compatible <code>steam_api64.dll</code> (SDK 1.50+) — for example <strong>Counter-Strike 2</strong>, <strong>Dota 2</strong>, <strong>VRChat</strong>, <strong>Warframe</strong>, <strong>Lethal Company</strong>, or <strong>Stardew Valley</strong> (64-bit).",
            ],
            [
              "App ID (<code>steam_app_id</code>)",
              "No implicit App ID is assumed. Configure <code>steam_app_id</code> in <code>r1xo.ini</code> (or <code>--steam-app-id</code>); <code>480</code> (Spacewar) is accepted for development testing only when set explicitly.",
            ],
            [
              "Identity, Friends &amp; Lobby Joins",
              "Maps SteamID64 and persona read-only to your local profile, creates a friends-only lobby (up to 18 members), and — with <code>steam_tcls=1</code> (default) — unlocks the in-game Friends panel so Steam friends appear alongside local players and invites route through validated <code>connect &lt;host&gt;:&lt;port&gt;</code> lines.",
            ],
          ],
        },
        noteHtml:
          "<strong>Quick setup:</strong> (1) Copy a 64-bit <code>steam_api64.dll</code> (SDK 1.50+) from a Steam game you own under <code>steamapps\\common\\</code> (e.g. TF2, CS2, Dota 2, VRChat, Warframe, or Lethal Company). (2) Place it in <code>C:\\ProgramData\\r1xo\\client\\steam_api64.dll</code> (preserved across client updates) or point <code>steam_sdk_dir</code> at it in <code>r1xo.ini</code>. (3) Keep Steam running with <code>steam=auto</code> and <code>steam_app_id=480</code> configured.",
        noteTone: "tip",
        noteLabel: "Quick Setup",
      },
      {
        heading: "Limitations & Caveats",
        introHtml:
          "Both integrations deliberately avoid invasive hooks, third-party account logins, and proprietary transport layers. Keep these limits in mind:",
        table: {
          headers: ["Limitation", "Details"],
          rows: [
            [
              "Discord desktop client required",
              "Discord must be running locally on the desktop for IPC pipes (<code>discord-ipc-0..9</code>) to exist. Browser Discord cannot receive Rich Presence, and Linux/Proton users need a Wine-to-host Discord IPC bridge for presence inside Proton.",
            ],
            [
              "No Steam cold-launch under App ID <code>480</code>",
              "App ID <code>480</code> (Spacewar) is shared across every Steam account. Accepting a Steam invite cannot launch r1xo from cold (Steam would launch Spacewar instead) — friends must already have r1xo open. Lobby membership is never treated as trust; build, channel, owner, and <code>connect</code> syntax are all re-verified.",
            ],
            [
              "No Steam P2P relay or Steam Overlay",
              "<code>ISteamNetworkingMessages</code> (Steam P2P transport) and the in-game Steam Overlay are out of scope. Invites pass your server's normal UDP <code>host:port</code> address, so on-demand local hosts (<code>game_server=auto</code>) do not advertise a public <code>connect</code> key.",
            ],
            [
              "Single-instance &amp; sandboxed Steam",
              "Running a second Steam instance on one machine, Flatpak/Snap sandboxed Steam namespaces on Linux, and host migration are not handled by the Steam adapter.",
            ],
          ],
        },
        noteHtml:
          "If a friend clicks Join in Discord or Steam and nothing happens, confirm both players are on the same r1xo build/channel and that the target server is reachable from the internet (not bound to <code>127.0.0.1</code>).",
        noteTone: "tip",
        noteLabel: "Troubleshooting Invites",
      },
    ],
    context: {
      title: "Under the hood: TCLS gate & invite validation rules",
      bodyHtml: `<p><strong>In-game Friends panel:</strong> When Steam is active and <code>steam_tcls=1</code>, r1xo unlocks the client's Friends UI gate only after the local Demonware login completes — no TCLS service or Tencent shared memory is created. Set <code>steam_tcls=0</code> to keep the panel hidden.</p>
      <p><strong>Strict invite validation:</strong> Discord join secrets must match <code>r1xo:&lt;host&gt;:&lt;port&gt;</code>, and Steam lobby joins verify matching <code>r1xo</code> build, <code>r1xo_channel</code>, lobby ownership, and a strict <code>connect &lt;host&gt;[:&lt;port&gt;] [password]</code> whitelist before touching the game.</p>`,
    },
  },
  {
    id: "input-hud",
    category: "client",
    title: "Input, HUD & Troubleshooting",
    badge: "Controls + Logs",
    lead:
      "Raw mouse input, native Xbox/DualSense/DualShock 4 controllers with rumble, cheats-gated movement visuals, support log export, and common error fixes.",
    quick: [
      { key: "cx_rawinput", label: "Stutter-free raw mouse" },
      { key: "cx_gpad", label: "XInput + DualSense / DS4" },
      { key: "Export Support Logs", label: "One-click diagnostic zip" },
      { key: "r1-mod.log", label: "Primary client DLL log" },
    ],
    blocks: [
      {
        heading: "Mouse & Controller",
        table: {
          headers: ["Command / Dvar", "Behavior"],
          rows: [
            [
              "<code>cx_rawinput [0|1]</code>",
              "Reads raw <code>WM_INPUT</code> mouse counts directly so Windows pointer acceleration and high-polling-rate message-pump lag never affect aiming.",
            ],
            [
              "<code>cx_gpad [0|1]</code>",
              "Native XInput + USB/Bluetooth DualSense, DualSense Edge, and DualShock 4 support — no DS4Windows required.",
            ],
            [
              "<code>cx_gpadset &lt;opt&gt; &lt;val&gt;</code>",
              "Tune <code>deadzone</code>, <code>curve</code>, hip/ADS yaw &amp; pitch sensitivity, button prompts (auto/Xbox/PlayStation), and synthesized <code>rumble 0..1</code>.",
            ],
            [
              "<code>cx_gpadbind</code>",
              "Rebind controller buttons; inspect live sticks, triggers, and motors in DevGui (<kbd>F8</kbd> &rarr; Controller tab).",
            ],
          ],
        },
      },
      {
        heading: "HUD, DevGui & Cheats-Gated Diagnostics",
        table: {
          headers: ["Dvar / Panel", "Behavior &amp; gating"],
          rows: [
            [
              "<code>r1_drawFps 1..4</code> / <code>r1_drawNet 1..4</code> / <code>r1_drawCompass</code>",
              "FPS/frametime counter (mode <code>4</code> shows min/max/hitch), ping readout, and directional compass. Always available.",
            ],
            [
              "<code>r1_drawCgaz</code> / <code>cx_cgaz</code>",
              "Quake-style CGaz strafe bar and wish-speed delta. <strong>Requires <code>sv_cheats 1</code></strong>.",
            ],
            [
              "<code>r1_drawCollision</code> / <code>cx_collision</code>",
              "Translucent clip-brush overlay (filter by contents, material, or index). <strong>Requires <code>sv_cheats 1</code></strong>.",
            ],
            [
              "<code>r1_drawPath</code> / <code>cx_path</code>",
              "Speed-colored 3D movement trail. <strong>Requires <code>sv_cheats 1</code></strong>.",
            ],
            [
              "DevGui (<kbd>F8</kbd>, <code>cx_devgui</code>)",
              "Renderer lighting/fog/sun controls, collision inspector, and controller tester. Renderer tweaks require <code>sv_cheats 1</code> in matches.",
            ],
          ],
        },
      },
      {
        heading: "Troubleshooting & Log Files",
        table: {
          headers: ["Symptom / File", "Where to check &amp; how to fix"],
          rows: [
            [
              "<strong>Export Support Logs</strong> (Launcher Log drawer)",
              "Creates <code>r1xo-support-logs.zip</code> containing <code>launcher.log</code>, redacted <code>r1xo.ini</code>, <code>backend.log</code>, and the latest server <code>qconsole.log</code>.",
            ],
            [
              "<code>&lt;staging&gt;\\logs\\launcher.log</code> &amp; <code>backend.log</code>",
              "Check launcher staging, retail SHA-256 verification verdicts, port conflicts on <code>8443</code>/<code>3075</code>/<code>8000</code>, and TLS auth events.",
            ],
            [
              "<code>&lt;staging&gt;\\client\\r1-mod.log</code>",
              "Primary in-game mod log (<code>r1-mod.log.old</code> keeps the previous run). Check here for hook errors, FastDL issues, or crash reports.",
            ],
            [
              "<code>&lt;game_dir&gt;\\r1-iips.log</code>",
              "Logs administrator-free IIPS shimming. If IIPS fails to initialize, close any leftover elevated <code>IIPSHostApp.exe</code> process and relaunch.",
            ],
            [
              "<code>server\\data\\home\\&lt;mode&gt;\\main\\qconsole.log</code>",
              "Dedicated server startup, zone loading, master heartbeats, RCON, and GSC script compile diagnostics.",
            ],
            [
              "<code>LIVE_DISCONNECTED</code> (~20s after login)",
              "Another process is holding UDP port <code>3074</code> or the local backend exited. Check <code>backend.log</code> and run <code>cx_backend</code> in console.",
            ],
            [
              "Input stutter or DX9/CEF issues",
              "Try <code>client_disable_cef=1</code> to skip embedded Chromium, <code>cx_pumpfix 1</code> (default) for message-pump stutter, or <code>client_overlay=0</code> to isolate DX9 hooks.",
            ],
          ],
        },
      },
    ],
    context: {
      title: "Under the hood: cheats gating and automatic crash recovery",
      bodyHtml: `<p>Every diagnostic overlay that confers a gameplay advantage (CGaz strafe bars, clip-brush x-ray, path trails, third-person, and DevGui renderer tweaks) checks <code>sv_cheats</code> every frame and restores modified dvars automatically when cheats turn off or when you leave the match.</p>
      <p>Unexpected client crashes write minidumps automatically next to <code>r1xo.dll</code>, and fatal main-thread faults after the first frame attempt safe recovery back to the menu so logs flush cleanly.</p>`,
    },
  },
];
