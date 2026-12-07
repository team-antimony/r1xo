/**
 * Frequently Asked Questions.
 * High-level user questions only; operational and technical reference lives in docs.js.
 */

export const FAQ_ITEMS = [
  {
    id: "builds",
    q: "Which game version do I need?",
    a: "<strong>3.19.26.22</strong> (retail, build <code>1649370</code>) is required. The game is also known as 使命召唤OL / 使命召唤Online. Older test builds are not supported."
  },
  {
    id: "game-files",
    q: "Does r1xo include game files?",
    a: "No. Neither the client nor the server repository distributes copyrighted game files. You must supply your own game installation."
  },
  {
    id: "linux",
    q: "Does r1xo work on Linux or Steam Deck?",
    a: "Yes. The client runs through Proton, Lutris, or Wine, and the dedicated server (<code>r1xo-server</code>) is also confirmed to work under Wine. The <a href=\"./install.html\">Install Guide</a> covers the Linux setup."
  },
  {
    id: "antivirus",
    q: "Why does my antivirus flag the client files?",
    a: "Security software sometimes flags unsigned game mods as false positives. Add the r1xo folder to your antivirus exclusions, or build from source with <code>build.bat</code>."
  },
  {
    id: "hosting",
    q: "Can I host my own matches or a dedicated server?",
    a: "Yes. Starting a Custom Game room in-game can automatically spin up a local match server, or you can run a public dedicated server and list it for other players. See <a href=\"./docs.html#servers\">Servers &amp; Hosting</a> in the documentation."
  },
  {
    id: "social",
    q: "Does r1xo support Discord Rich Presence or Steam?",
    a: "Yes. Discord Rich Presence works out of the box over local IPC (localized map names and live 3.19 match player counts; Discord invites and direct joins are wired up but currently untested). Optional Steamworks integration (<code>steam=auto</code>) is also supported in the local backend for Steam friends, presence, and lobby joins when you supply your own Steamworks SDK. See <a href=\"./docs.html#social\">Discord &amp; Steam Integration</a>."
  }
];
