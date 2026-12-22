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

Every layer also has key concepts, a "Did it replicate?" check on its famous studies, and further reading from free textbooks and well-regarded books.

Study tools:

- **Replication tracker:** 24 famous findings, each paired with the large repeat that tested it (holds up, mixed, did not replicate, method discredited), with both citations.
- **Glossary:** 54 key concepts in plain words, filterable by layer.
- **Flashcards:** spaced review of the glossary with Leitner boxes (back after 1, 3, 7 and 21 days).
- **Library:** free materials (OpenStax *Psychology 2e*, the Noba modules, MIT's 9.00SC and Yale's PSYC 110 courses, the FReD replication database), 27 books sorted by layer, and every study cited.

Plus reference pages, each with its own game or tool: logical fallacies (spot the fallacy), cognitive biases (Ebbinghaus illusion, gambler's fallacy coin simulator), pop psychology myths ("myth or supported?" cards), a claim checker, an index of all 21 experiments, and full-text search.

Each page opens with a generative, animated network picture drawn for that layer (a brain, a neuron, an eye, memory shards, a crowd and so on).

## How it works

```
Browser (React)                       Node.js API (/api/*)
  pages, labs, hero art      ──────►    GET  /api/topics              topic list, no answers
  quiz UI                               GET  /api/guide               full guide text
                                        GET  /api/quiz/:topic         questions only
                                        POST /api/quiz/:topic/check   { index, choice } -> right answer + why
                                        POST /api/quiz/:topic/score   { answers } -> score + verdict
                                        GET  /api/library             sources, books, concepts, replications
                                        GET  /api/search?q=...        search across the guide, glossary and tracker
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
data/library.mjs     open sources, books, glossary concepts, replication tracker, readings per layer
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

### Publishing

The repository is public, so every push to `main` builds and publishes on Netlify automatically, whoever made the commit. (On Netlify's free plan, a private repository only builds commits from verified Netlify team members, which blocked Claude's commits while the repo was private.)

## Editing

- **Text:** edit `data/guide.mjs`. Strings may hold simple `<b>`, `<i>` and `<a>` markup.
- **Quiz questions:** add to a topic's `quiz` list in `data/topics.mjs` (`q` question, `a` answers, `c` index of the right one, `why` explanation).
- **Library, glossary, replications:** edit `data/library.mjs`. A study's link goes to its DOI when `doi` is set, otherwise to a search for its exact title.
- **A new lab:** add an entry to `LABS` in `src/lib/labs.js` with `title`, `line` and `run(el)`, then list its key in a topic's `labs` in `data/topics.mjs`.

Quiz scores and flashcard progress are kept in the browser's local storage on that device only.

## A note on what this is

The content comes from "A starter guide to human psychology" (December 2026), with concepts, replication results and reading lists written for this site from the original research. OpenStax *Psychology 2e* and the Noba modules (both CC BY-NC-SA 4.0) are linked and credited, not copied; copyrighted books are listed as further reading only. Evidence labels describe the current state of the evidence, not a final verdict, and some will move as new data come in. This is a learning tool, not a psychological assessment, and the forgetting-curve and dopamine labs use simple illustrative models, not real data.
