# Content Brief

Single source of truth for copy. Anything marked `TODO(dulini)` needs Dulini to fill in —
do not invent facts. LinkedIn profile (login-walled, could not be fetched automatically):
https://www.linkedin.com/in/dulini-mendis-537aa11b/

## Identity

- **Name:** Dulini Mendis
- **Headline (hero):** `TODO(dulini)` — e.g. "Engineering leader who still ships."
- **Thesis line:** "I build products and the teams that ship them."
- **About (Intro section):** the TL;DR from Dulini's CV, used as-is.
- **Location / availability:** Melbourne, Australia. Open to engineering and leadership roles.
- **Links:** LinkedIn (above) · GitHub `TODO(dulini)` · Email `TODO(dulini)`

## Two threads

**Builder** — data-heavy, real-time UIs; generative-AI product surfaces; platform cost and
performance work. Proof: Seer Data Viewer, Leonardo Blueprints & Flow State, Canva cost reduction.

**Leader** — grows empowered, high-performance teams that sustain work-life balance. Proof:
Leonardo team-building story. `TODO(dulini)`: team sizes, tenure, outcomes you can cite.

## Career timeline

| Company | Role | Period |
|---|---|---|
| Canva | Engineering Manager (CV: Generative Foundations Platform) | May 2026 – Nov 2026 |
| Leonardo.ai | Frontend Tech Lead (LinkedIn: Technical Lead) | Oct 2024 – May 2026 (from CV; LinkedIn says Nov 2024 – Apr 2026) |
| Seer Medical | Software Engineer → Senior Engineering Manager → Staff Engineer | Jul 2017 – Oct 2024 |
| Outcome.Life | Web Developer (part-time) | Mar 2017 – Jun 2017 |
| IBM | Research Intern | Jun 2016 – Oct 2016 |
| University of Melbourne | PhD (Engineering), computational neuroscience | Jan 2014 – Sep 2017 |
| Virtusa (Sri Lanka) | Senior Engineer, Technology | Dec 2011 – Jul 2013 |

Source: LinkedIn experience page and CV, read 2026-11-08. Dates follow LinkedIn. Order on the
site: most recent first, by start date. Lives in `src/components/sections/Timeline.tsx`; the
three companies with project pages read role and period from `projects.ts`.

## Projects

### Seer Medical — slug `seer-medical`
- Role: Founding engineer to Senior Engineering Manager, 2017 – 2024. Full role list (from
  LinkedIn) is in `roles` in `src/content/projects.ts`.
- Copy for Data Viewer, Live monitoring and Clinic operations lives in `src/content/projects.ts`
  (drafted 2026-11-08 from Dulini's notes and LinkedIn, Rob Kerr's "Seer Cloud" Medium
  article, and public Seer Sense coverage).

### Leonardo.ai — slug `leonardo-ai`
- Role: Frontend Tech Lead. Period: Oct 2024 – May 2026 (CV).
- Copy for Flow State, Blueprints and Building the team lives in `src/content/projects.ts`
  (drafted 2026-11-08 from Leonardo's help centre, launch press and Dulini's notes).
- Also there, from Dulini's notes (2026-11-08) and the CV: Faster generation history (performance and
  decoupling the React components), Engineering standards (dos and don'ts with examples, knowledge-share
  talks; adopted company-wide per the CV), Secrets in one place (all secrets moved into AWS, built by a
  senior engineer reporting to Dulini, who oversaw and reviewed it), and Automatic security updates
  (package updates automated for security vulnerabilities, built by another senior engineer and
  supervised by Dulini). No metrics yet for any of these.

### Canva — slug `canva`
- Role: Engineering Manager. Period: May 2026 – Nov 2026.
- Worked in design generation, then a platform team supporting Canva AI.
- Copy for Cost reduction lives in `src/content/projects.ts` (drafted 2026-11-08 from Dulini's
  notes, with press links to Fortune and Forbes Australia coverage of Canva's 2026 AI costs).
  Outcome: Liberation's costs cut by 50% with no loss of design quality (Dulini, 2026-11-08).
- Copy for One-click bug reports (kind `build`: one-click Canva AI bug reports for staff, traces
  saved to Weights & Biases and Langfuse, Jira tickets, Slack alerts) also lives there. The
  project was never rolled out: it stopped when Canva made layoffs in November 2026.
- Copy for From pipelines to agent tools (kind `lead`: packaging pipelines as agent tools,
  retiring overtaken ones, negotiating timelines with internal teams during parallel Canva AI
  launches) also lives there. Outcome: one pipeline became three new tools in the tools service;
  the overtaken ones were retired and seven internal teams moved off them.
- AI automations (daily round-up, meeting slides, Jira weekly reporting) are a small mention in
  the Canva summary, not a case study: their impact was never measured (Dulini's call, 2026-11-08).

## Side projects

Projects section on the home page, after Builder. Copy, links and tags live in `src/content/sideProjects.ts`;
screenshots in `src/content/images/side-projects/`. Drafted 2026-11-16 from each repo's README, docs and
package.json, and screenshots of the live sites taken the same day.

- **Plant Defect Triage** — github.com/DuliniMendis/plant-defect-triage (public). Eval facts from `docs/evals.md`.
- **CareMatch** — taken off the section on 2026-11-16 until it's more polished (Dulini's call). The card's copy,
  tags and screenshot are in commit `744a22b` (`src/content/sideProjects.ts`, `images/side-projects/carematch.jpg`);
  restore both to bring it back. Repo is private, so it shows the live demo only.
- **Palimpsest** (map-demo) — github.com/DuliniMendis/map-demo (public). Card focuses on the Protectorate journals
  (Dulini's call, 2026-11-16): facts from `docs/workstreams/WS10-journal-diary.md` and `src/journal/`. The journal
  views shipped to the live site in its light-theme redesign, so the "still in progress" note came off on 2026-12-07.
  Screenshot of the live Interactive view (William Thomas, 4 Jan 1839 entry, 3D map) taken 2026-12-07.
- **Playdate** (~/Documents/livinu) — github.com/DuliniMendis/playdate-game (private), live at livinu-game.vercel.app.
  The game's default cast uses a real child's name, so the screenshot uses `profiles/example-family.json` and the
  copy names no one. Screenshot of the live site retaken 2026-12-07 after the hand-drawn art update.
- **Join the Trip** (~/Documents/Join-the-trip) — github.com/DuliniMendis/trip-planner (private), live at
  jointhetrip.vercel.app (the old trip-planner-phi-orpin address redirects there). Facts from GitHub main at
  `daf7eb5` (2026-12-07): the local folder was 29 commits behind, so read GitHub, not the folder. Anyone can sign up;
  starting a trip needs an access code or the owner's approval. The real trips hold friends' details, so the
  screenshot is a made-up Japan trip (fictional names) seeded into a throwaway local database, desktop layout with
  the Money panel open.
- **Holiday Lights Tour** (~/Documents/neighbourhood-holiday-tour, code only on GitHub) —
  github.com/DuliniMendis/neighbourhood-holiday-tour (private), live at followthelights.vercel.app. Added 2026-12-07
  from the README, `src/lib/route.ts` and `src/lib/communityMap.ts`, while the app is still being built; the note
  says it's in progress. Screenshots are of the live site; the tour starts at Eltham Library so no home address
  appears. Stops on the first map are imported from the public Eltham Christmas Lights community My Map.

## Tone

Confident, plain, specific. Short sentences. Outcomes over adjectives. First person.
