# Psychology explorer

An interactive way to learn psychology from the ground up: nine layers that build from a single neuron to a whole society, organised around one question.

> How do biological, cognitive, psychological and social mechanisms interact to produce human behaviour?

Every topic explains the **mechanism** rather than the definition, puts an **evidence label** on each famous study (Strong, Moderate, Contested, Weak or failed, Hypothesis), lays out **competing explanations** and **open questions**, and ends with a **quiz**. Each one also has something to play with.

Built with a **React** front end (Vite) and a **Node.js** back end that runs as a Netlify Function.

## What's inside

| Layer | Topic | Things to play with |
| --- | --- | --- |
| 1 | Biology: the hardware and its limits | Hebbian learning network ("fire together, wire together") |
| 2 | Perception: the brain as a prediction machine | Müller-Lyer, café wall, simultaneous contrast, Kanizsa triangle, Necker cube, scintillating grid |
| 3 | Memory: rebuilt every time you recall it | False memory word list (DRM task), spacing and the forgetting curve |
| 4 | Thinking: shortcuts, reasoning and biases | Three "fast thinking" puzzles (bat and ball and friends), anchoring wheel |
| 5 | Emotion and motivation | Reward prediction error (dopamine) simulator |
| 6 | The self | Barnum (Forer) personality profile |
| 7 | Social behaviour | Asch line test with a simulated group, with or without an ally |
| 8 | Personality and development | Why MBTI types flip on retest when dimensions don't |
| 9 | Methods and the replication crisis | p-hacking simulator: 1,000 studies of an effect that doesn't exist |

Plus reference pages, each with its own game or tool: logical fallacies (spot the fallacy), cognitive biases (Ebbinghaus illusion, gambler's fallacy coin simulator), pop psychology myths ("myth or supported?" cards), a claim checker, the reading list, an index of all 21 experiments, and full-text search.

Each page opens with a generative, animated network picture drawn for that layer (a brain, a neuron, an eye, memory shards, a crowd and so on).

## How it works

```
Browser (React)                       Node.js API (/api/*)
  pages, labs, hero art      ──────►    GET  /api/topics              topic list, no answers
  quiz UI                               GET  /api/guide               full guide text
                                        GET  /api/quiz/:topic         questions only
                                        POST /api/quiz/:topic/check   { index, choice } -> right answer + why
                                        POST /api/quiz/:topic/score   { answers } -> score + verdict
                                        GET  /api/search?q=...        search across the guide
```

Quiz answers and explanations never ship to the browser: the API checks each answer and scores the attempt.

```
src/                 React app
  App.jsx            shell, navigation, hash routing (#biology, #search …)
  pages/Pages.jsx    home, topic, reference, experiments and search views
  components/        hero art, labs, quiz, guide text blocks
  lib/labs.js        every illusion, experiment, simulator and game
  lib/art.js         generative hero pictures (canvas)
  styles.css         all styling (light and dark themes, topic colours)
api/core.mjs         the Node.js API: routing and logic, shared by both servers below
netlify/functions/   Netlify Function that serves api/core.mjs at /api/* in production
server/index.mjs     local Node server: API + Vite dev server, or API + built site
data/guide.mjs       the guide's text: sections, studies, evidence labels, tables
data/topics.mjs      topic settings (colour, picture, labs) and quizzes with answers
tests/               API tests (node --test)
netlify.toml         build and functions settings
```

## Run it locally

Needs Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:8787 with hot reload
npm test           # API tests
npm run build      # production build into dist/
npm start          # serve dist/ plus the API on http://localhost:8787
```

## Deploy

On Netlify, `netlify.toml` does the work: it runs `npm run build`, publishes `dist/`, and deploys `netlify/functions/api.mjs` as the API at `/api/*`. Connect the repository in Netlify, or run `netlify deploy --prod` with the Netlify CLI.

### Netlify's free plan and this private repo

On Netlify's free plan, a private repository only builds commits made by a verified member of the Netlify team. Commits made by Claude are signed as Claude, so Netlify blocks them ("Unrecognized Git contributor"). To publish Claude's changes, have Claude push them to a branch and open a pull request, then merge it on GitHub yourself with **Create a merge commit**. The merge commit is yours, so Netlify builds and publishes it.

## Editing

- **Text:** edit `data/guide.mjs`. Strings may hold simple `<b>`, `<i>` and `<a>` markup.
- **Quiz questions:** add to a topic's `quiz` list in `data/topics.mjs` (`q` question, `a` answers, `c` index of the right one, `why` explanation).
- **A new lab:** add an entry to `LABS` in `src/lib/labs.js` with `title`, `line` and `run(el)`, then list its key in a topic's `labs` in `data/topics.mjs`.

Quiz scores are kept in the browser's local storage on that device only.

## A note on what this is

The content comes from "A starter guide to human psychology" (December 2026). Evidence labels describe the current state of the evidence, not a final verdict, and some will move as new data come in. This is a learning tool, not a psychological assessment, and the forgetting-curve and dopamine labs use simple illustrative models, not real data.
