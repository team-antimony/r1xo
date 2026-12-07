/**
 * Install guide content for r1xo 0.5.0.
 */

export const INSTALL_TABS = [
  {
    id: "windows-319",
    label: "Windows (Play)",
    badge: "Recommended",
    summary:
      "For Call of Duty: Online 3.19.26.22 (build 1649370). Runs the stock retail client directly.",
    callout: {
      tone: "amber",
      title: "Before You Start",
      body: "Place your clean retail <code>3.19.26.22</code> game folder outside Program Files (for example <code>C:\\Games\\codol</code>)."
    },
    steps: [
      {
        title: "Download and run r1xo.exe",
        body: "Download the Windows launcher from the <a href=\"./download.html\">Download page</a> and run <code>r1xo.exe</code>."
      },
      {
        title: "Download the Client",
        body: "Open the <strong>Releases</strong> tab and click <strong>Download</strong> on <strong>r1xo Client</strong>."
      },
      {
        title: "Select your Game Directory",
        body: "On the <strong>Play</strong> tab, click <strong>Browse…</strong> and select your retail <code>3.19.26.22</code> folder. Unpacked or modified executables are rejected."
      },
      {
        title: "Play",
        body: "Set your player name and video options, then click <strong>PLAY CLIENT</strong>. Press <kbd>F6</kbd> for the server browser or <kbd>`</kbd> for the console.",
        code: {
          label: "In-Game Console",
          content: `connect <ip>[:port] [password]
devmap mp_seatown war`
        }
      }
    ],
    context: {
      title: "Advanced options & staging path",
      body: `<p>Client and server files stage in <code>C:\\ProgramData\\r1xo</code>. For CLI/env overrides (<code>--staging-dir</code>, <code>--game-dir</code>) and <code>r1xo.ini</code> keys, see <a href="./docs.html">Documentation</a>.</p>`
    }
  },
  {
    id: "dedicated-server",
    label: "Dedicated Server",
    badge: "Server",
    summary:
      "Host your own 3.19.26.22 server.",
    steps: [
      {
        title: "Stage the Server",
        body: "In <code>r1xo.exe</code> &rarr; <strong>Releases</strong>, click <strong>Download</strong> on <strong>r1xo Dedicated Server</strong>. Game-derived server data is on the <a href=\"./download.html\">Download page</a>."
      },
      {
        title: "Start hosting",
        body: "Click <strong>HOST SERVER</strong> on the <strong>Play</strong> tab, or run <code>start-server.ps1</code> directly:",
        code: {
          label: "PowerShell",
          content: `.\\start-server.ps1 -GameDir "C:\\Games\\codol"
.\\start-server.ps1 -Map mp_raid -Gametype dm
.\\start-server.ps1 -Mode zm`
        }
      },
      {
        title: "Join",
        body: "Listed servers appear in <kbd>F6</kbd> (UDP <code>28962</code> multiplayer, <code>28966</code> zombies, <code>28970</code> private), or join directly with <code>connect &lt;ip&gt;:28962</code>."
      }
    ]
  },
  {
    id: "linux-macos",
    label: "Linux & macOS",
    badge: "Cross-Platform",
    summary:
      "Runs via Wine, Proton, CrossOver, or Whisky with automatic WINEDLLOVERRIDES=\"version=n,b\".",
    steps: [
      {
        title: "Get the launcher",
        body: "Download the Linux or macOS build from the <a href=\"./download.html\">Download page</a> (when published) or build <code>launcher/</code> with <code>cargo build --release</code>."
      },
      {
        title: "Stage Client & pick Game Directory",
        body: "Download <strong>r1xo Client</strong> in <strong>Releases</strong> and select your retail <code>3.19.26.22</code> folder on <strong>Play</strong>."
      },
      {
        title: "Override Wine (optional)",
        body: "The launcher auto-detects Wine, Proton, CrossOver, Whisky, and GPTK. Override via CLI or environment:",
        code: {
          label: "bash",
          content: `r1xo --game-dir ~/Games/codol --wine /usr/bin/wine`
        }
      }
    ]
  },
  {
    id: "build-source",
    label: "Build from Source",
    badge: "Developer",
    summary:
      "Build the Rust launcher and 32-bit MSVC client mod DLLs.",
    steps: [
      {
        title: "Build the launcher",
        body: "Requires Rust 1.80+:",
        code: {
          label: "PowerShell",
          content: `cd launcher
cargo build --release`
        }
      },
      {
        title: "Build the mod DLLs",
        body: "Requires Visual Studio 2022 (C++ x86) and outputs to <code>build\\bin\\Win32\\Release\\</code>:",
        code: {
          label: "cmd",
          content: `build.bat`
        }
      },
      {
        title: "Run checks",
        body: "Verify launcher tests and protocol compatibility:",
        code: {
          label: "PowerShell",
          content: `cargo test --manifest-path launcher\\Cargo.toml --all-targets
uv run python tools\\check_compat.py`
        }
      }
    ]
  }
];
