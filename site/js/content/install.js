/**
 * Install guide content for r1xo 0.5.0 (Native WebView launcher + Cloudflare R2 staging).
 */

export const INSTALL_TABS = [
  {
    id: "windows-319",
    label: "Windows (3.19 Retail)",
    badge: "Recommended",
    summary:
      "For the clean retail Call of Duty: Online 3.19.26.22 client (build 1649370). Runs the stock retail binary directly — unpacked or modified executables are rejected.",
    callout: {
      tone: "amber",
      title: "Before You Start",
      body: "Place your own clean retail 3.19.26.22 install in a short ASCII path outside Program Files (for example <code>C:\\Games\\codol</code>). The <code>0.5.0</code> launcher manages client, server, and embedded Python backend files automatically in <code>C:\\ProgramData\\r1xo</code>."
    },
    steps: [
      {
        title: "Download the r1xo launcher",
        body: "Download <code>r1xo-launcher-0.5.0-windows-x86_64.zip</code> (or <code>windows-x86</code> for 32-bit Windows) directly from the <a href=\"/#download\">main r1xo webpage</a> after completing the Turnstile check, and extract <code>r1xo.exe</code> anywhere you like (e.g. <code>C:\\Games\\r1xo\\</code>)."
      },
      {
        title: "Launch r1xo.exe and download the client mod",
        body: "Double-click <code>r1xo.exe</code> (opens the native WebView launcher with zero background console window). On startup, r1xo checks <code>https://releases.imaginary.network</code> for updates. Open the <strong>Releases</strong> tab and click <strong>Download</strong> on <strong>r1xo Client</strong> to stage the mod DLLs and local backend into <code>C:\\ProgramData\\r1xo\\client\\</code> (verified by SHA-256)."
      },
      {
        title: "Select your retail 3.19.26.22 Game Directory",
        body: "On the <strong>Play</strong> tab, click <strong>Browse…</strong> next to <strong>Game Directory</strong> and select your retail <code>3.19.26.22</code> folder (containing <code>codoMP_client_shipRetail.exe</code>). r1xo automatically inspects the PE build number (<code>1649370</code>), structure, and SHA-256 hash — unpacked or modified executables are strictly rejected."
      },
      {
        title: "Configure optional settings and Play",
        body: "Set your player name, video options, and optional Steam/Discord toggles in <strong>Settings</strong>, then click <strong>PLAY CLIENT</strong>. Open the server browser with <kbd>F6</kbd>, the console with <kbd>`</kbd>, or start a Custom Game room in-game.",
        code: {
          label: "In-Game Console",
          content: `connect <ip>[:port] [password]
# or start a local cheats-enabled match:
devmap mp_seatown war`
        }
      }
    ]
  },
  {
    id: "dedicated-server",
    label: "Dedicated Server",
    badge: "Server",
    summary:
      "Host your own dedicated server for 3.19.26.22 on Windows or Linux (under Wine). Stage directly from the launcher's Releases tab or run standalone.",
    callout: {
      tone: "blue",
      title: "Server files and setup",
      body: "The dedicated server binary and scripts are staged via the launcher's <strong>Releases</strong> tab (from Cloudflare R2), while game-derived server data is available separately on the <a href=\"/download\" target=\"_blank\" rel=\"noopener\">server data download page &#8599;</a>. Source code is in <a href=\"https://github.com/team-antimony/r1xo-server\" target=\"_blank\" rel=\"noopener\">r1xo-server &#8599;</a>."
    },
    steps: [
      {
        title: "Stage the server from the launcher (or extract manually)",
        body: "In <code>r1xo.exe</code> &rarr; <strong>Releases</strong>, click <strong>Download</strong> on <strong>r1xo Dedicated Server</strong> to stage it into <code>C:\\ProgramData\\r1xo\\server\\</code>, or extract <code>r1xo-server-0.5.0.zip</code> to a short ASCII path outside Program Files."
      },
      {
        title: "Point it at your 3.19 install (first run)",
        body: "Run <code>start-server.ps1</code> (or <code>START-PRIVATE.cmd</code>) with your retail 3.19 game folder; or click <strong>HOST SERVER</strong> directly from the launcher's <strong>Play</strong> tab once staged.",
        code: {
          label: "PowerShell",
          content: `.\\start-server.ps1 -GameDir "C:\\Games\\codol"`
        }
      },
      {
        title: "Start hosting",
        body: "Defaults: multiplayer, <code>war</code> on <code>mp_nuked</code>, UDP <code>28962</code>, listed on the default master (<code>master.imaginary.network:20810</code>).",
        code: {
          label: "PowerShell",
          content: `.\\start-server.ps1                             # multiplayer, UDP 28962
.\\start-server.ps1 -Map mp_raid -Gametype dm  # pick the map and mode
.\\start-server.ps1 -Mode zm                    # zombies, UDP 28966
.\\start-server.ps1 -Mode private               # private match with cheats, UDP 28970
.\\start-server.ps1 -BindIp 0.0.0.0 -NoMaster   # all interfaces, not listed
.\\start-server.ps1 -DryRun                     # print the command line only`
        }
      },
      {
        title: "Join from a client",
        body: "The server shows up in the in-game server browser (<kbd>F6</kbd>) through the master; join directly with <code>connect &lt;ip&gt;:28962</code> (or <code>cx_match</code>)."
      }
    ]
  },
  {
    id: "linux-macos",
    label: "Linux & macOS",
    badge: "Cross-Platform",
    summary:
      "Native Linux (x86_64 / aarch64) and macOS (Apple Silicon) launcher builds using Wine/Proton/CrossOver/Whisky with WINEDLLOVERRIDES=\"version=n,b\".",
    callout: {
      tone: "blue",
      title: "Staging & Wine Behavior",
      body: "On Linux, the launcher stages into <code>/var/lib/r1xo</code> (if pre-existing and writable) or <code>~/.local/share/r1xo</code>. On macOS, it uses <code>/Library/Application Support/r1xo</code> (if writable) or <code>~/Library/Application Support/r1xo</code>. When spawning the 32-bit Windows game, it automatically injects <code>WINEDLLOVERRIDES=\"version=n,b\"</code>."
    },
    steps: [
      {
        title: "Download or build the native launcher",
        body: "Grab the Linux or macOS launcher package from the <a href=\"/#download\">main r1xo webpage</a> (when published for your target), or build from <code>launcher/</code> with <code>cargo build --release</code>."
      },
      {
        title: "Select your retail 3.19 folder and stage Client",
        body: "Open the launcher, download <strong>r1xo Client</strong> in <strong>Releases</strong>, and pick your retail <code>3.19.26.22</code> directory on the <strong>Play</strong> tab (or pass <code>--game-dir</code> / <code>R1XO_GAME_DIR</code>)."
      },
      {
        title: "Override Wine / Prefix if needed",
        body: "The launcher auto-detects Wine, Proton, CrossOver, Whisky, or GPTK. Override them explicitly via CLI or environment variables:",
        code: {
          label: "bash",
          content: `r1xo --game-dir ~/Games/codol --wine /usr/bin/wine
# or via environment variables:
R1XO_GAME_DIR=~/Games/codol WINEPREFIX=~/.wine-codol r1xo`
        }
      }
    ]
  },
  {
    id: "build-source",
    label: "Build from Source",
    badge: "Developer",
    summary:
      "Build the native Rust launcher (x86_64 / i686 / Linux / macOS) and the 32-bit MSVC client mod DLLs.",
    steps: [
      {
        title: "Build the cross-platform Rust launcher",
        body: "Requires Rust (1.80+). Outputs <code>target\\&lt;triple&gt;\\release\\r1xo.exe</code> (or <code>r1xo</code> on Unix):",
        code: {
          label: "PowerShell",
          content: `cd launcher
cargo build --release --target x86_64-pc-windows-msvc
cargo build --release --target i686-pc-windows-msvc
cargo clippy --all-targets -- -D warnings
cargo test --all-targets`
        }
      },
      {
        title: "Build the 32-bit client mod DLLs & backend",
        body: "Requires Visual Studio 2022 (C++ x86 tools) and Premake 5. Outputs <code>r1xo.dll</code>, <code>r1-iips.dll</code>, and <code>r1-version.dll</code> in <code>build\\bin\\Win32\\Release\\</code>:",
        code: {
          label: "cmd",
          content: `build.bat
# Debug build:
build.bat debug`
        }
      },
      {
        title: "Run verification tests",
        body: "Check the protocol compatibility number and run the backend unit tests:",
        code: {
          label: "PowerShell",
          content: `uv run python tools\\check_compat.py
cd backend
uv run --with cryptography python -m unittest discover -s tests -v`
        }
      }
    ]
  }
];
