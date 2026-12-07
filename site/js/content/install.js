/**
 * Install guide content, verified against src/launcher/main.c and backend/README.md.
 * Direct steps up front; collapsible "Under the hood" context for readers who want the full picture.
 */

export const INSTALL_TABS = [
  {
    id: "windows-319",
    label: "Windows (3.19 Retail)",
    badge: "Recommended",
    summary:
      "For the retail 3.19.26.22 game (build 1649370). Runs the stock game directly — no unpacking or administrator rights.",
    callout: {
      tone: "amber",
      title: "Before You Start",
      body: "Place your own clean 3.19.26.22 game install in a short ASCII path outside Program Files (for example <code>C:\\Games\\codol</code>). There is no bundled/portable game release; <code>r1xo-client.zip</code> is a drop-in archive that already includes embedded Python for the local backend."
    },
    steps: [
      {
        title: "Extract r1xo to its own folder",
        body: "Keep <code>r1xo.exe</code> and its DLLs in their own folder. Do not copy them into the game folder; the launcher sets up the game automatically."
      },
      {
        title: "Prepare the local certificate (only if needed)",
        body: "If your download does not already include a <code>pki\\</code> folder, run these commands once from <code>backend\\</code>. Skip this if <code>ca.pem</code> and <code>server.pem</code> already exist.",
        code: {
          label: "PowerShell",
          content: `cd backend
uv run --with cryptography python make_ca.py
uv run python make_publisher319.py`
        }
      },
      {
        title: "Run r1xo.exe and point it at your 3.19 game folder",
        body: "Double-click <code>r1xo.exe</code> to open the launcher window and set your player name and 3.19 game folder (<code>game_dir</code>). Or edit the generated <code>r1xo.ini</code> directly:",
        code: {
          label: "r1xo.ini (minimal)",
          content: `[r1xo]
player_name=YourName
game_dir=C:\\Games\\codol
text_english=1
game_skip_intro=1`
        }
      },
      {
        title: "Launch and play",
        body: "Press Launch (or run <code>r1xo.exe</code> from a terminal). Open the server browser with <kbd>F6</kbd>, the console with <kbd>`</kbd>, or start a Custom Game room in-game — with <code>game_server=auto</code> (default), r1xo spins up a local match server automatically.",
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
      "Host your own server for the supported 3.19.26.22 game on Windows or Linux (confirmed working under Wine). Point it at your game install; no Python or build tools required.",
    callout: {
      tone: "blue",
      title: "Server files and setup",
      body: "The server archive is distributed separately from GitHub and carries game-derived tables and zones for private use: <a href=\"/download\" target=\"_blank\" rel=\"noopener\">server data download &#8599;</a>. Server-generation instructions and source notes are in the <a href=\"https://github.com/team-antimony/r1xo-server\" target=\"_blank\" rel=\"noopener\">r1xo-server repository &#8599;</a>."
    },
    steps: [
      {
        title: "Extract the server",
        body: "Unzip <code>r1xo-server.zip</code> to a short ASCII path outside Program Files (e.g. <code>C:\\Games\\r1xo-server</code>). To let in-game Custom Games start it automatically, extract it into the same folder as the client instead — the archive's <code>server\\</code> then sits beside <code>client\\</code> and <code>backend\\</code>."
      },
      {
        title: "Point it at your 3.19 install (first run)",
        body: "Run <code>host.cmd</code> with your game folder; the path is saved to <code>server\\data\\local.json</code>, so later launches need no arguments.",
        code: {
          label: "cmd",
          content: `host.cmd -GameDir "C:\\Games\\codol"`
        }
      },
      {
        title: "Start hosting",
        body: "Defaults: multiplayer, <code>war</code> on <code>mp_nuked</code>, UDP <code>28962</code>, listed on the default master (<code>master.imaginary.network:20810</code>).",
        code: {
          label: "cmd",
          content: `host.cmd                              :: multiplayer, UDP 28962
host.cmd -Map mp_raid -Gametype dm    :: pick the map and mode
host.cmd -Mode zm                     :: zombies, UDP 28966
host.cmd -Mode private                :: private match with cheats, UDP 28970
host.cmd -BindIp 0.0.0.0 -NoMaster    :: all interfaces, not listed
host.cmd -DryRun                      :: print the command line only`
        }
      },
      {
        title: "Join from a client",
        body: "The server shows up in the in-game server browser (<kbd>F6</kbd>) through the same master; join directly with <code>cx_match &lt;ip&gt; 28962</code>. A server started with <code>-NoMaster</code> is listed nowhere, so connect by address.",
      },
      {
        title: "Stop it and read logs",
        body: "<code>stop.cmd</code> ends every client, backend and server started from that folder. Server log: <code>server\\data\\home\\&lt;mode&gt;\\main\\qconsole.log</code>; the client writes <code>client\\r1xo.log</code> and <code>client\\backend.log</code>.",
      }
    ]
  },
  {
    id: "linux-proton",
    label: "Linux / Proton",
    badge: "Proton / Wine",
    summary:
      "Runs through Steam Proton, Lutris, or Wine. No UAC prompts or extra runtime.",
    callout: {
      tone: "blue",
      title: "Native Linux Backend",
      body: "Running the Python backend natively on Linux is faster and avoids setting up Python inside your Wine prefix. Set <code>backend_start=0</code> in <code>r1xo.ini</code> so the launcher connects to your host backend."
    },
    steps: [
      {
        title: "Add r1xo.exe to Steam or Lutris",
        body: "Add <code>r1xo.exe</code> as a Non-Steam Game using Proton (or point Lutris at it). Keep both the r1xo folder and the 3.19 install on a cleanly cased path."
      },
      {
        title: "Start the 3.19 backend natively on Linux",
        body: "All 3.19 backend ports (<code>8443</code>, <code>3075</code>, <code>3074</code>, <code>8000</code>, <code>20810</code>, <code>20812</code>) are unprivileged — no <code>setcap</code> or root needed:",
        code: {
          label: "bash",
          content: `cd backend
uv run --with cryptography python -m local_auth.server \\
  --player YourName \\
  --port 8443 --lobby-port 3075 --discovery-port 3074 --stun-port 8000 \\
  --certificate ../build/pki319/pki/server.pem \\
  --database ../build/profiles319.sqlite3`
        }
      },
      {
        title: "Point r1xo.ini at the host backend",
        body: "Tell the launcher not to spawn or kill a Wine-side Python process:",
        code: {
          label: "r1xo.ini",
          content: `[r1xo]
backend_start=0`
        }
      }
    ]
  },
  {
    id: "build-source",
    label: "Build from Source",
    badge: "Developer",
    summary:
      "32-bit x86 Windows target built with MSVC (Visual Studio 2022 or Build Tools with C++ x86) and bundled Premake 5.",
    steps: [
      {
        title: "Build Release or Debug binaries",
        body: "Output lands in <code>build\\bin\\Win32\\Release\\</code> (<code>r1xo.exe</code>, <code>r1xo.dll</code>, <code>r1-iips.dll</code>).",
        code: {
          label: "cmd",
          content: `build.bat
# Debug build:
build.bat debug
# Generate build\\r1xo.sln for Visual Studio only:
generate.bat`
        }
      },
      {
        title: "Run from build output or deploy",
        body: "The launcher installs <code>r1-version.dll</code> as the game's <code>version.dll</code> and loads the mod DLLs in place, so <code>build\\bin\\Win32\\Release\\r1xo.exe</code> runs without locking a rebuild. If you keep a launcher inside your game folder, deploy with:",
        code: {
          label: "cmd",
          content: `build.bat deploy
# Or target a specific directory:
build.bat deploy "C:\\Games\\codol"`
        }
      },
      {
        title: "Run verification tests",
        body: "Check the protocol compatibility number and run the backend unit tests before committing:",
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
