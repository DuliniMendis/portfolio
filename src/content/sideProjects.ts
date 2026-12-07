// Side projects shown in the Projects section on the home page. Facts come from each repo's README, docs and
// package.json on GitHub (read 2026-11-16). Screenshots were taken from the live sites the same day.
import type { StaticImageData } from "next/image";
import holidayLightsTour from "./images/side-projects/holiday-lights-tour.jpg";
import joinTheTrip from "./images/side-projects/join-the-trip.jpg";
import palimpsest from "./images/side-projects/palimpsest.jpg";
import plantDefectTriage from "./images/side-projects/plant-defect-triage.jpg";
import playdate from "./images/side-projects/playdate.jpg";

export type SideProject = {
  slug: string;
  title: string;
  /** One line under the title. */
  tagline: string;
  /** Short paragraphs: what it does, then what's interesting about how it's built. */
  description: string[];
  image: { src: StaticImageData; alt: string };
  /** Live site. */
  demo: string;
  /** Public GitHub repo. Leave out while the repo is private. */
  repo?: string;
  /** Main technologies and the ideas the project shows, most important first. */
  tags: string[];
  /** Small print, e.g. that the data is fictional. */
  note?: string;
};

export const sideProjects: SideProject[] = [
  {
    slug: "plant-defect-triage",
    title: "Plant Defect Triage",
    tagline: "AI drafts the work order. A person approves it.",
    description: [
      "A mechanic reports a fault on a machine with photos and a dictated note. AI drafts the issue, rates its severity, checks the machine's history for repeat failures and proposes a work order. Nothing is saved until a person reviews and approves it.",
      "I built an eval suite to pick the model: Claude Haiku 5.5 matched Sonnet 5.5 on every case, ran faster and cost about an eighteenth as much. An insights page tracks the cost, speed and reviewer edits of every AI draft.",
    ],
    image: {
      src: plantDefectTriage,
      alt: "An excavator's page in Plant Defect Triage: key facts, service history with an AI-drafted work order, and a form to report a defect with photos, dictation and a Draft with AI button.",
    },
    demo: "https://plant-defect-triage.vercel.app",
    repo: "https://github.com/DuliniMendis/plant-defect-triage",
    tags: [
      "Next.js 16",
      "TypeScript",
      "AI SDK",
      "Vercel AI Gateway",
      "Claude",
      "Structured output",
      "LLM evals",
      "Human in the loop",
      "Multimodal",
      "Neon Postgres",
      "Vercel Blob",
      "Playwright",
    ],
    note: "Concept demo. All machine data is fictional.",
  },
  {
    slug: "palimpsest",
    title: "Palimpsest",
    tagline: "Colonial journals from 1839, read like a diary beside a 3D map.",
    description: [
      "The journals of the Port Phillip Aboriginal Protectorate, read day by day. Each entry sits on an open book: the transcription on one page, a pencil illustration and the original manuscript page on the other. Turn a page and a 3D map flies to where it was written and shows whose Country that was.",
      "Transcriptions keep the writer's crossings-out, margin notes and uncertain readings, and an AI voice can read each entry aloud. A warning comes before the journals, and sensitive entries stay hidden until a reader asks. Behind it, I'm building an AI handwriting-recognition pipeline, scored against hand-checked pages, to transcribe the hundreds of pages still to go.",
    ],
    image: {
      src: palimpsest,
      alt: "Palimpsest's interactive view: William Thomas's journal entry for Friday 4 January 1839 on an open book, with a pencil sketch of tents by the Yarra, beside a 3D satellite map of Melbourne marking the camp on the south bank of the Yarra (Birrarung) in Kulin Country.",
    },
    demo: "https://map-demo-orpin.vercel.app",
    repo: "https://github.com/DuliniMendis/map-demo",
    tags: [
      "Digital humanities",
      "OCR",
      "LLM evals",
      "React 19",
      "TypeScript",
      "MapLibre GL",
      "3D terrain",
      "AI image generation",
      "Text to speech",
      "Vercel AI Gateway",
    ],
    note: "The journal views are still in progress. The live demo shows the 3D map of 455 nations and language groups for now.",
  },
  {
    slug: "playdate",
    title: "Playdate",
    tagline: "A whole playdate's worth of games, with no way to lose.",
    description: [
      "Three friends spend a playdate in the backyard, out the back gate and around the house. There are 20 mini games, from trampoline flips and darts to potion making, piano and bath time, each with a fun list of challenges to tick off.",
      "A set-up screen lets grown-ups choose the friends, their names, the house colours and which games are on. It's plain JavaScript drawn on a canvas, and the same game runs in the browser, as an installable offline web app and as an Android tablet app.",
    ],
    image: {
      src: playdate,
      alt: "Playdate's backyard: two friends bounce on a trampoline while a third waits by the roses, with a cat, a dog, fruit trees and a front yard fun list of challenges.",
    },
    demo: "https://livinu-game.vercel.app",
    tags: [
      "JavaScript",
      "HTML Canvas",
      "Game development",
      "Web Audio",
      "PWA",
      "Offline-first",
      "Service worker",
      "Capacitor",
      "Android",
      "Touch controls",
      "Design for kids",
    ],
    note: "Best on a computer or tablet in landscape. Arrow keys and space, or tap.",
  },
  {
    slug: "join-the-trip",
    title: "Join the Trip",
    tagline: "A group chat for planning a trip, with an AI that keeps the records.",
    description: [
      "Friends plan a trip together in a shared chat with Mirth, an AI travel assistant. Mirth reads every message and keeps the records: what the group agreed and what's still an idea, a shared calendar that syncs to everyone's own, who's bringing what, each traveller's needs and kids' ages, and shared costs shown in each person's home currency. Weather and local tips sit beside the chat.",
      "Mirth stays quiet unless someone names it, asks something it can answer, or a new idea clashes with the plan, the budget, the weather or someone's needs. Then it says so in a sentence or two and offers a fix. It has 17 tools, from weather and web search to flight and stay links, and it keeps its own notes and searches the full chat history, so it doesn't forget older messages. It runs on a phone, on desktop or as an installable offline app, with PDF exports and daily backups.",
    ],
    image: {
      src: joinTheTrip,
      alt: "Join the Trip on desktop for a made-up family trip to Japan: the group chat, where Mirth points out that a late ghost walk in Kyoto means a late train back to Osaka with the kids, beside the Money panel showing who owes what in Australian dollars, yen, Singapore dollars and pounds.",
    },
    demo: "https://jointhetrip.vercel.app",
    tags: [
      "Next.js 16",
      "TypeScript",
      "AI SDK",
      "Vercel AI Gateway",
      "Claude",
      "AI agents",
      "Tool calling",
      "Agent memory",
      "Streaming",
      "Neon Postgres",
      "Drizzle ORM",
      "Better Auth",
      "PWA",
    ],
    note: "Anyone can sign up and join a trip by invite link. Starting a new trip needs my approval, because it spends the AI budget. The screenshot shows a made-up trip.",
  },
  {
    slug: "holiday-lights-tour",
    title: "Holiday Lights Tour",
    tagline: "Neighbours map the best-lit houses. The app plans the drive.",
    description: [
      "Neighbours pin decorated houses for Christmas or Halloween, rate them and post live wait times and traffic notes. Pick a starting point and how many stops, and the app plans a driving route through the top-rated displays, then hands it to Google Maps to drive.",
      "Street addresses never appear, only pins, and photos are resized on the phone, which strips their GPS data. There are no logins: whoever adds a pin gets a private edit token on their phone, and a pin reported by three phones hides itself. The first map pulls in its stops every hour from a local community Google My Map. Route order comes from real driving times, tidied with a 2-opt pass, and falls back to straight-line estimates if the routing server is down.",
    ],
    image: {
      src: holidayLightsTour,
      alt: "Holiday Lights Tour on three phones: the home page with an illustrated street of decorated houses; a stop called St Helena court of lights with its rating, opening time and an Add to my tour button; and a planned eight-stop driving tour drawn on a map of Eltham, 34 minutes and 18.3 km.",
    },
    demo: "https://followthelights.vercel.app",
    tags: [
      "Next.js 16",
      "TypeScript",
      "React 19",
      "Google Maps",
      "Route optimisation",
      "OSRM",
      "Neon Postgres",
      "Vercel Blob",
      "Scheduled sync",
      "Privacy by design",
      "No-login",
      "Mobile-first",
    ],
    note: "Work in progress for this year's lights. The first map covers Eltham and nearby suburbs in Melbourne.",
  },
];
