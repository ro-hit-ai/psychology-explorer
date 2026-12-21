# Psychology explorer

An interactive way to learn psychology from the ground up: nine layers that build from a single neuron to a whole society, organised around one question.

> How do biological, cognitive, psychological and social mechanisms interact to produce human behaviour?

Every topic explains the **mechanism** rather than the definition, puts an **evidence label** on each famous study (Strong, Moderate, Contested, Weak or failed, Hypothesis), lays out **competing explanations** and **open questions**, and ends with a **quiz**. Each one also has something to play with.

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

Plus reference pages, each with its own game or tool:

- **Logical fallacies**, grouped by how they trick you, with a "spot the fallacy" game
- **Cognitive biases**, explained by mechanism, with the Ebbinghaus illusion and a gambler's fallacy coin simulator
- **Pop psychology myths** and why they spread, with a "myth or supported?" card game
- **Claim checker**: run any headline through ten questions
- **Reading list** and the sources checked for the evidence labels

Each topic page opens with a generative, animated network picture drawn for that layer (a brain, a neuron, an eye, memory shards, a crowd and so on).

## Run it

It's a static site with no build step and no dependencies.

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly from disk also works in most browsers.

To deploy, any static host works (GitHub Pages, Netlify, Cloudflare Pages). The repository is private for now.

## How it's organised

```
index.html        page shell, top navigation, footer
css/style.css     all styling (light and dark themes, topic colours)
js/content.js     the guide's text: sections, studies, evidence labels, tables
js/extras.js      topic settings (colour, picture, labs) and the quizzes
js/art.js         generative hero pictures (canvas)
js/labs.js        every illusion, experiment, simulator and game
js/app.js         routing (#biology, #perception …) and page rendering
```

- To fix or extend the text, edit `js/content.js`. The app renders it as it is.
- To add a quiz question, add an entry to that topic's `quiz` list in `js/extras.js` (`q` question, `a` answers, `c` index of the right one, `why` explanation).
- To add a lab, add an entry to `LABS` in `js/labs.js` with `title`, `line` and `run(el)`, then list its key in a topic's `labs` in `js/extras.js`.

Quiz scores are kept in the browser's local storage on that device only.

## A note on what this is

The content comes from "A starter guide to human psychology" (December 2026). Evidence labels describe the current state of the evidence, not a final verdict, and some will move as new data come in. This is a learning tool, not a psychological assessment, and the forgetting-curve and dopamine labs use simple illustrative models, not real data.
