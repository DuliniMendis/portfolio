// Side projects shown in the Projects section on the home page. Facts come from each repo's README, docs and
// package.json on GitHub (read 2026-11-16). Screenshots were taken from the live sites the same day.
import type { StaticImageData } from "next/image";
import carematch from "./images/side-projects/carematch.jpg";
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
      "Drizzle ORM",
      "Vercel Blob",
      "Playwright",
    ],
    note: "Concept demo. All machine data is fictional.",
  },
  {
    slug: "carematch",
    title: "CareMatch",
    tagline: "Childcare, matched by conversation.",
    description: [
      "Families chat with an agent to find babysitters, nannies and au pairs. It remembers each family between visits, notices what has changed (a baby who is no longer a newborn, a plan that has ended) and explains why each carer fits.",
      "The agent runs on six tools bound to the current family. Hard limits like budget are never quietly relaxed, and requesting an introduction needs the family's approval. Ten gate evals test it against the real model.",
    ],
    image: {
      src: carematch,
      alt: "A CareMatch chat: the family confirms their details, the agent saves them to the profile and shows three babysitter cards with rates, distance, checks and gaps, then explains its picks.",
    },
    demo: "https://carematch-six.vercel.app",
    tags: [
      "AI agents",
      "AI SDK 7",
      "Tool calling",
      "Agent memory",
      "Human in the loop",
      "Claude",
      "Vercel AI Gateway",
      "LLM evals",
      "Next.js 16",
      "TypeScript",
      "Postgres",
      "Drizzle ORM",
      "Vitest",
    ],
    note: "Demo with five mock families. No real introductions are sent.",
  },
  {
    slug: "palimpsest",
    title: "Palimpsest",
    tagline: "First Nations of Australia, on a 3D map.",
    description: [
      "A 3D terrain map of Australia with the approximate locations of 455 Aboriginal and Torres Strait Islander nations and language groups. Pick one and the camera flies to that Country, then shows the nearest town and landmark so the names sit next to places you already know.",
      "A data pipeline joins AUSTLANG with ABS, Wikidata and OpenStreetMap. I planned the build as ten workstreams with shared contracts so they could run in parallel, and CI checks types, tests, bundle size and Lighthouse scores on every pull request.",
    ],
    image: {
      src: palimpsest,
      alt: "The Palimpsest map tilted in 3D over South Australia, with an info card for the Kaurna people: a pencil illustration, today's nearest town and river, and other spellings of the name.",
    },
    demo: "https://map-demo-orpin.vercel.app",
    repo: "https://github.com/DuliniMendis/map-demo",
    tags: [
      "React 19",
      "TypeScript",
      "MapLibre GL",
      "3D terrain",
      "WebGL",
      "Vite",
      "Zustand",
      "Data pipeline",
      "Open data",
      "AI image generation",
      "Accessibility",
      "Lighthouse CI",
      "Playwright",
    ],
    note: "Locations are approximate points from AUSTLANG (AIATSIS), not boundaries.",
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
];
