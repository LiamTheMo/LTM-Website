export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  title: string;
  /** Short context shown above the title. Team work must say so. */
  kind: string;
  description: string;
  stack: string[];
  links?: { label: string; href: string }[];
  shots?: Shot[];
  /** Shown in place of a screenshot when the code or prompt is the proof. */
  snippet?: { caption: string; text: string };
}

const shot = (name: string, width: number, height: number, alt: string): Shot => ({
  src: `/work/${name}.webp`,
  alt,
  width,
  height,
});

// Array order is display order.
export const projects: Project[] = [
  {
    id: "dice-defenders",
    title: "Dice Defenders",
    kind: "Roblox game, my biggest project",
    description:
      "A dice-merging lane defense: summon dice, merge them to make them stronger, and hold the lane. Solo worlds, two-player co-op, ranked 1v1 duels, raids and timed challenges. The server decides every outcome; the client only sends choices.",
    stack: ["Luau", "Roblox", "Rojo", "Blender"],
    shots: [
      shot("dice-solo", 1600, 975, "Dice Defenders solo match: dice on the board while enemies walk the lane through a night-time town."),
      shot("dice-duel", 1600, 975, "Dice Defenders ranked duel with two lanes side by side."),
      shot("dice-evolve", 1600, 976, "Dice Defenders evolve menu upgrading a die with collected materials."),
    ],
  },
  {
    id: "the-lash-resort",
    title: "The Lash Resort",
    kind: "Paid client work",
    description:
      "The full website and booking system for a lash studio in Chestermere: customer accounts, online booking where the database itself blocks double-bookings, Stripe deposits confirmed by signed webhook, and an admin page for the owner.",
    stack: ["Next.js", "Supabase", "Stripe", "Cloudflare Workers"],
    links: [{ label: "Visit site", href: "https://thelashresort.ca" }],
    shots: [shot("lash-resort", 1600, 1000, "The Lash Resort home page with a Book Your Session button and service prices.")],
  },
  {
    id: "ltm-todo",
    title: "LTM Todo",
    kind: "Web app",
    description:
      "An offline-first planner with tasks, recurrence, reminders and a calendar. Changes are stored on the device and synced across devices with conflict resolution. Imports tasks from PDF, DOCX and CSV with a review step.",
    stack: ["Next.js", "TypeScript", "IndexedDB", "Cloudflare D1", "Durable Objects"],
    links: [
      { label: "Open app", href: "https://todo.liamthemo.com" },
      { label: "Code", href: "https://github.com/LiamTheMo/LTM-Todo-App" },
    ],
    shots: [shot("todo", 1200, 800, "LTM Todo dashboard with day-by-day planning.")],
  },
  {
    id: "ltm-email",
    title: "LTM Email",
    kind: "Web app",
    description:
      "My own webmail: custom-domain and Gmail inboxes, passkeys guarding admin actions, audit logs, and raw messages and attachments kept in object storage.",
    stack: ["React", "Cloudflare Workers", "D1", "R2", "WebAuthn"],
    links: [
      { label: "Open app", href: "https://email.liamthemo.com" },
      { label: "Code", href: "https://github.com/LiamTheMo/LTM-Email-Service" },
    ],
    shots: [shot("email", 1600, 1031, "LTM Mail inbox with folders, account switcher and message view.")],
  },
  {
    id: "tank-duels",
    title: "Tank Duels",
    kind: "University project, team of 3",
    description:
      "A monochrome tank game for the Atari ST with ten arenas, written in C and 68000 assembly. I wrote the keyboard and mouse interrupt handling and the assembly routines that draw pixels, lines and rectangles.",
    stack: ["68000 assembly", "C", "Atari ST"],
    snippet: {
      caption: "ikbd_asm.s, the keyboard and mouse interrupt handler",
      text: `_ikbd_isr:
        movem.l   d0-d2/a0-a2,-(sp)
        btst.b    #ACIA_IRQ,IKBD_STATUS
        beq.s     ikbd_finish
        btst.b    #ACIA_RDRF,IKBD_STATUS
        beq.s     ikbd_finish
        moveq     #0,d0
        move.b    IKBD_DATA,d0
        move.w    d0,-(sp)
        jsr       _ikbd_handle_byte
        addq.l    #2,sp
ikbd_finish:
        movem.l   (sp)+,d0-d2/a0-a2
        bclr.b    #ACIA_BIT_B,MFP_ISRB
        rte`,
    },
  },
  {
    id: "bazaar-tracker",
    title: "Bazaar Tracker",
    kind: "Web app",
    description:
      "Market analytics for the Hypixel SkyBlock Bazaar: price history, craft profit and volume-adjusted comparisons. Data collection is currently paused to control database usage.",
    stack: ["React", "TypeScript", "Cloudflare Workers", "D1", "KV", "R2"],
    links: [{ label: "Code", href: "https://github.com/LiamTheMo/HYSB-Bazaar-Tracker" }],
    shots: [shot("bazaar", 1600, 1000, "Bazaar Tracker table of weekly price bands and spreads.")],
  },
  {
    id: "tank-blast",
    title: "Tank Blast",
    kind: "Roblox game, in development",
    description:
      "A tank-combat roguelite with ricocheting shells, room-based levels, tanks to collect and upgrades each run. Combat is server-authoritative with responsive movement on the client.",
    stack: ["Luau", "Roblox", "Rojo"],
    shots: [shot("tank-blast", 1280, 720, "Tank Blast lobby with a tank, a portal and shop buildings.")],
  },
  {
    id: "fuse-factory",
    title: "Fuse Factory",
    kind: "Roblox game, in development",
    description:
      "Sort the Boomies into the right bins before time runs out. They spawn faster every round, and rare ones drop by weighted odds.",
    stack: ["Luau", "Roblox"],
    shots: [shot("fuse-factory", 1536, 1024, "Fuse Factory thumbnail showing how to sort Boomies into bins.")],
  },
  {
    id: "bookin5",
    title: "Bookin 5",
    kind: "University project, team of 4",
    description:
      "An MCP server that lets an AI assistant find free study rooms at the Mount Royal library and open the booking page. I wrote much of the library client, the booking-time rules and the tests.",
    stack: ["TypeScript", "Node.js", "MCP"],
    links: [{ label: "Code", href: "https://github.com/LiamTheMo/COMP-2633-Bookin5" }],
    snippet: {
      caption: "What you ask it",
      text: "Find a room for 4 people tomorrow\nbetween 1 and 5 pm for 2 hours,\nthen open it.",
    },
  },
  {
    id: "sales-parser",
    title: "Restaurant Sales Parser",
    kind: "Automation",
    description:
      "Turns long server-performance PDF reports into a readable weekly summary.",
    stack: ["Python"],
    shots: [shot("sales-parser", 1536, 1024, "Diagram of a PDF sales report being parsed into a summary table.")],
  },
  {
    id: "orangecheasy",
    title: "OrangeCheasy",
    kind: "YouTube channel",
    description:
      "Edited videos and grew the channel from 300 to 2,000 subscribers in 3 months.",
    stack: ["DaVinci Resolve", "CapCut"],
    links: [{ label: "Watch", href: "https://youtube.com/orangecheasy" }],
    shots: [shot("youtube", 1600, 1133, "OrangeCheasy channel page showing 2.06k subscribers.")],
  },
  {
    id: "pc-builds",
    title: "PC Builds & Repairs",
    kind: "Hardware",
    description:
      "11 custom desktops built, plus ongoing repairs and upgrades for friends, family and paying clients.",
    stack: ["PC hardware", "BIOS", "Windows", "Networking"],
  },
];
