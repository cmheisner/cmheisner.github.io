export type Screenshot = {
  /** Path relative to src/assets/projects/, e.g. "mech/hangar.png" */
  file: string;
  alt: string;
  caption?: string;
};

export type Project = {
  name: string;
  /** URL segment for /projects/<slug> */
  slug: string;
  description: string;
  tags: string[];
  url?: string;
  status?: "archived" | "fork";
  category: "oss" | "personal";
  /** Shown in the Featured strip on the home page */
  featured?: boolean;
  /** Longer write-up for the project's detail page */
  details?: string;
  /** First screenshot is used as the cover image */
  screenshots?: Screenshot[];
  /** Live demo link, e.g. a publicly shared Claude artifact */
  demoUrl?: string;
};

export const projects: Project[] = [
  // Open source / public
  {
    name: "MovieBot",
    slug: "moviebot",
    description:
      "Discord bot for scheduling movie nights, pulling metadata, and organizing watch lists for a server.",
    tags: ["Python", "Docker", "Discord API"],
    url: "https://github.com/cmheisner/MovieBot",
    category: "oss",
  },
  {
    name: "decky-speech-to-text",
    slug: "decky-speech-to-text",
    featured: true,
    description:
      "Speech-to-text plugin for Steam Deck's Decky Loader — dictate text directly into any game or app overlay.",
    tags: ["Python", "TypeScript", "Decky Loader"],
    url: "https://github.com/cmheisner/decky-speech-to-text",
    category: "oss",
  },
  {
    name: "deckyLoader-timestamp",
    slug: "deckyloader-timestamp",
    description:
      "Decky Loader plugin for Steam Deck that toggles a timestamp overlay on and off the screen.",
    tags: ["TypeScript", "Decky Loader"],
    url: "https://github.com/cmheisner/deckyLoader-timestamp",
    category: "oss",
  },

  // Personal (private repos, described without a repo link)
  {
    name: "Dungeon Bastards",
    slug: "dungeon-bastards",
    featured: true,
    description:
      "Browser multiplayer roguelite crime-crawl: steal weird loot, betray your crew, die ugly. PS1-style low-poly 3D for 1–4 players.",
    tags: ["TypeScript", "Three.js", "WebRTC"],
    category: "personal",
    details:
      "Hit Start a crew and send the room code to up to three friends. There's no game server: the host's browser runs the whole dungeon in a Web Worker, and everybody else connects to it peer-to-peer over WebRTC. Keyboard and mouse, gamepad and touch all work.",
    demoUrl: "/dungeon-bastards/",
  },
  {
    name: "Blade Proto",
    slug: "blade-proto",
    featured: true,
    description:
      "Third-person melee prototype in the browser: Souls-style controls, Blade of Darkness-style dismemberment, a bow, a staff of spells, a town to sneak through. Co-op for two.",
    tags: ["TypeScript", "Three.js", "Rapier", "WebRTC"],
    category: "personal",
    details:
      "Every swing is a blade swept against the bones it meets, so limbs come off where they're cut. Fight waves in the arena, practise in the training hall, sneak past guards in the keep. Keyboard and mouse or a gamepad. For co-op, press Host co-op on the start screen and send your friend the code or link: your browser runs the fight, and theirs connects to it peer-to-peer over WebRTC. (The townsfolk's AI conversation needs a local server, so on this page they stay quiet.)",
    demoUrl: "/blade-proto/",
  },
  {
    name: "EmuSync",
    slug: "emusync",
    featured: true,
    description:
      "Keeps emulator saves and savestates in sync between a Steam Deck, Google Drive and an Android phone, with a web dashboard and an emu command for moving games around.",
    tags: ["Bash", "Python", "rclone", "systemd", "JavaScript"],
    category: "personal",
    details:
      "The Deck is the source of truth, and the sync is built so that nothing is lost. Deletes never propagate, 'newest wins' is never used, and a conflict keeps both copies. Every file it replaces is backed up first, on the Deck, on Drive and on the phone. On the Deck, a systemd watcher starts a three-way sync (Deck, Drive, last-agreed manifest) about 15 seconds after an emulator closes. The phone runs rclone bisync from Termux.\n\nThe dashboard lists every game with Deck, Phone and Drive badges, shows recent syncs and conflicts, and can pull a ROM from Drive onto a device. An encrypted, view-only copy is published to GitHub Pages.",
  },
  {
    name: "Meal Prep",
    slug: "meal-prep",
    featured: true,
    description:
      "Meal-prep web app for phone and PC: recipes, a live-shared grocery list, a weekly meal plan, per-person food diaries, and calorie and macro targets.",
    tags: ["JavaScript", "Python", "FastAPI", "SQLite", "PWA"],
    url: "https://github.com/cmheisner/meal-prep",
    category: "personal",
    details:
      "The front end is a static PWA on GitHub Pages with no build step, and it holds no data. The data sits in SQLite on a home PC behind a small FastAPI server. A cloudflared tunnel makes that server reachable from anywhere. The PC publishes the tunnel's current address to a Gist, and the site looks it up again whenever the old address stops working. Open pages poll for changes every few seconds, so an item checked off the grocery list on one phone disappears from the other. Daily calorie targets use Mifflin-St Jeor and come with macro and per-meal budgets. The database and photos are backed up to Google Drive every night.",
  },
  {
    name: "voice-soundboard",
    slug: "voice-soundboard",
    description:
      "Browser-based soundboard app for triggering audio clips on demand during calls and streams.",
    tags: ["JavaScript", "Python", "HTML/CSS"],
    category: "personal",
  },
  {
    name: "STALKER 2 Co-op Mod",
    slug: "stalker-2-coop",
    featured: true,
    description:
      "Native co-op mod for S.T.A.L.K.E.R. 2, built against the game's Unreal Engine modding toolchain.",
    tags: ["C++", "Lua", "CMake"],
    category: "personal",
  },
  {
    name: "mech",
    slug: "mech",
    featured: true,
    description:
      "Unity game project with custom shaders and a companion web tool — a mech-combat game built from the ground up.",
    tags: ["C#", "Unity", "HLSL", "ShaderLab"],
    category: "personal",
  },
  {
    name: "SmartCamper",
    slug: "smartcamper",
    description:
      "Home-automation integration controlling a camper's AC, heater, and sensors through SmartLife, MOES, Tuya, and IR.",
    tags: ["Kotlin", "Python", "IoT"],
    category: "personal",
  },
  {
    name: "Myth-Remake",
    slug: "myth-remake",
    description:
      "Fan remake of the classic RTS games Myth: The Fallen Lords and Myth II: Soulblighter.",
    tags: ["C#", "Unity", "HLSL"],
    category: "personal",
  },
  {
    name: "Financier",
    slug: "financier",
    description:
      "Expense, savings, mortgage, and loan calculator for personal financial planning.",
    tags: ["JavaScript", "HTML/CSS"],
    category: "personal",
  },
  {
    name: "CarMaintenance",
    slug: "car-maintenance",
    description:
      "Simple web app for tracking vehicle maintenance history and upcoming service reminders.",
    tags: ["HTML", "JavaScript", "Python"],
    category: "personal",
  },
  {
    name: "samsWorkSchedule",
    slug: "sams-work-schedule",
    description:
      "Utility that turns a screenshot of a scheduled work week into calendar events automatically.",
    tags: ["Kotlin", "OCR"],
    category: "personal",
  },
];
