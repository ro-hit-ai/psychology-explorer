// Text of "A starter guide to human psychology", by section. Edit here; the API serves it.
// Strings may hold simple markup (<b>, <i>, <a>) that was escaped when converted.
export default [
 {
  "title": "How to use this guide",
  "intro": [
   {
    "p": "This guide builds from the brain up to society, so each layer helps explain the next. It is organised around one question: how do biological, cognitive, psychological and social mechanisms interact to produce human behaviour?"
   },
   {
    "p": "Each of the 9 topic sections follows the same pattern:"
   },
   {
    "ul": [
     "<b>Core mechanism:</b> what is actually happening, not just the definition.",
     "<b>Key studies:</b> the famous evidence, with a label for how well it has held up.",
     "<b>Competing explanations:</b> other ways to account for the same findings.",
     "<b>Open questions:</b> what nobody knows yet.",
     "<b>Everyday example:</b> where you can see it in ordinary life.",
     "<b>Links to your interests:</b> connections to social conditioning, belief adoption, memory and other disciplines."
    ]
   },
   {
    "p": "After the 9 topics come reference sections on logical fallacies, cognitive biases, pop psychology myths, a checklist for judging any psychology claim, and a reading list."
   },
   {
    "p": "<b>Evidence labels used throughout:</b>"
   },
   {
    "table": {
     "head": [
      "Label",
      "Meaning"
     ],
     "rows": [
      [
       "Strong",
       "Replicated many times, across labs and often across cultures."
      ],
      [
       "Moderate",
       "Real effect, but smaller, narrower or more conditional than first claimed."
      ],
      [
       "Contested",
       "Serious researchers disagree, or large replications gave mixed results."
      ],
      [
       "Weak or failed",
       "Large, careful replications found little or nothing."
      ],
      [
       "Hypothesis",
       "An idea or framework that organises findings but is not directly proven."
      ]
     ]
    }
   },
   {
    "p": "A label describes the current state of the evidence, not a final verdict. Psychology changes as new data come in, and a few labels here will likely move within a decade."
   }
  ],
  "subs": []
 },
 {
  "title": "1. Biology: the hardware and its limits",
  "intro": [
   {
    "p": "Biology sets the range of what a mind can do, and experience decides where in that range a person ends up. Almost nothing in behaviour is “purely biological” or “purely learned”."
   }
  ],
  "subs": [
   {
    "title": "Core mechanism",
    "blocks": [
     {
      "ul": [
       "<b>Neurons and networks:</b> about 86 billion neurons pass signals electrically inside each cell and chemically across gaps called synapses. Learning is largely the strengthening and weakening of those connections (“cells that fire together wire together”, Hebb, 1949).",
       "<b>Neurotransmitters do jobs, not feelings:</b> dopamine is better described as a signal for learning and “wanting” (a prediction-error signal: reward was better or worse than expected) than as a pleasure chemical. Serotonin, noradrenaline and GABA each take part in many functions at once.",
       "<b>Hormones change the odds, not the outcome:</b> cortisol (the stress axis), testosterone and oxytocin shift how likely certain responses are, depending heavily on context.",
       "<b>Evolution shaped the starting kit:</b> fear learning, face recognition and a strong need for social belonging were likely shaped by survival in small groups.",
       "<b>Plasticity:</b> the brain physically changes with use. London taxi drivers who memorised the city’s streets had larger rear hippocampi, a memory region, than control groups (Maguire et al., 2000)."
      ]
     }
    ]
   },
   {
    "title": "Key studies and evidence status",
    "blocks": [
     {
      "table": {
       "head": [
        "Claim",
        "Status",
        "Note"
       ],
       "rows": [
        [
         "Brain areas specialise (language, vision, faces)",
         "Strong",
         "Specialised areas still work inside wide networks."
        ],
        [
         "Split-brain patients show two hemispheres with different skills (Sperry, Gazzaniga)",
         "Strong",
         "Applies to people whose hemispheres were surgically separated, not to typical brains."
        ],
        [
         "People are “left-brained” or “right-brained”",
         "Weak or failed",
         "A scan of over 1,000 people found no such whole-brain dominance (Nielsen et al., 2013)."
        ],
        [
         "Depression is caused by low serotonin (“chemical imbalance”)",
         "Contested",
         "A 2022 umbrella review found no consistent evidence for low serotonin in depression (Moncrieff et al.). Antidepressants can still help some people; why is debated."
        ],
        [
         "Sniffing oxytocin makes people more trusting",
         "Weak or failed",
         "The famous 2005 trust result did not hold up in later replications and reviews."
        ],
        [
         "Many traits are partly heritable",
         "Strong",
         "Twin studies across 50 years put average heritability near 50% (Polderman et al., 2015)."
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Competing explanations",
    "blocks": [
     {
      "ul": [
       "<b>Brain-centred view:</b> behaviour is best explained by neural circuits.",
       "<b>Embodied and situated view:</b> the body, other people and the environment are part of how thinking works, not just inputs to a brain.",
       "<b>Evolutionary psychology vs its critics:</b> evolutionary stories are useful for generating hypotheses, but critics warn many are “just-so stories” that cannot be tested."
      ]
     }
    ]
   },
   {
    "title": "Open questions",
    "blocks": [
     {
      "ul": [
       "How do billions of neuron-level events add up to a felt experience? (the “hard problem” of consciousness)",
       "Why do medications help some people with the same diagnosis and not others?"
      ]
     }
    ]
   },
   {
    "title": "Everyday example",
    "blocks": [
     {
      "p": "After a stressful exam, you snap at a friend over something small. Cortisol and an aroused nervous system lower your threshold for irritation, but your past habits and the relationship decide what you actually say."
     }
    ]
   },
   {
    "title": "Links to your interests",
    "blocks": [
     {
      "ul": [
       "<b>Biology + social conditioning:</b> heritability is a statistic about differences in a population, not about one person. A trait can be 50% heritable and still change a lot with environment.",
       "<b>Watch for brain talk as proof:</b> a claim that names “dopamine” or shows a brain scan sounds more convincing without being better supported (see the fallacies section)."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "2. Perception: the brain as a prediction machine",
  "intro": [
   {
    "p": "You don’t see the world directly. Your brain combines weak, noisy signals from the senses with strong expectations built from experience, and what you experience is its best guess."
   }
  ],
  "subs": [
   {
    "title": "Core mechanism",
    "blocks": [
     {
      "ul": [
       "<b>Expectations come first:</b> the brain constantly predicts what the senses are about to report. This idea goes back to Hermann von Helmholtz’s “unconscious inference” in the 1860s.",
       "<b>Errors update the model:</b> when the senses disagree with the prediction, the mismatch (a “prediction error”) travels upward and updates the guess. Modern versions are called predictive processing (Karl Friston, Andy Clark, Anil Seth).",
       "<b>Confidence decides who wins:</b> when sensory input is clear, it dominates. When it’s dark, noisy or ambiguous, expectations dominate. That is why you “see” a person in a coat hanger at night.",
       "<b>Attention is a filter, not a spotlight on everything:</b> you process a small part of what reaches your eyes in detail, and fill in the rest."
      ]
     }
    ]
   },
   {
    "title": "Key studies and evidence status",
    "blocks": [
     {
      "table": {
       "head": [
        "Study",
        "What it shows",
        "Status"
       ],
       "rows": [
        [
         "Hollow-mask illusion",
         "A concave mask looks convex because faces are “supposed” to bulge outward.",
         "Strong"
        ],
        [
         "McGurk effect (1976)",
         "Seeing lips say “ga” while hearing “ba” makes many people hear “da”. The senses merge into one guess.",
         "Strong"
        ],
        [
         "Invisible gorilla (Simons &amp; Chabris, 1999)",
         "About half of viewers counting basketball passes missed a person in a gorilla suit walking through.",
         "Strong"
        ],
        [
         "Change blindness",
         "People often miss large changes in a scene if they happen during a blink or a cut.",
         "Strong"
        ],
        [
         "Predictive processing as a theory of the whole brain",
         "Fits many findings, but it is a framework so flexible that it is hard to test directly.",
         "Hypothesis"
        ],
        [
         "Beliefs and desires directly change what you see (for example, hills look steeper when tired)",
         "Many such findings may be due to memory, judgment or demand effects rather than seeing itself (Firestone &amp; Scholl, 2016).",
         "Contested"
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Competing explanations",
    "blocks": [
     {
      "ul": [
       "<b>Bottom-up feature detection:</b> perception builds from simple features (edges, colours) to objects, with expectations playing a smaller role.",
       "<b>Ecological perception (James Gibson):</b> the environment already contains rich information, so the brain needs less guessing than predictive theories suggest."
      ]
     }
    ]
   },
   {
    "title": "Open questions",
    "blocks": [
     {
      "ul": [
       "Does predictive processing explain everything, or does it just redescribe it?",
       "Are some hallucinations and delusions best understood as expectations that are weighted too strongly?"
      ]
     }
    ]
   },
   {
    "title": "Everyday example",
    "blocks": [
     {
      "p": "You proofread your own essay and miss a typo that a friend spots at once. You know what the sentence should say, so your brain predicts it and skips the error. Your friend has no such prediction."
     }
    ]
   },
   {
    "title": "Links to your interests",
    "blocks": [
     {
      "ul": [
       "<b>Perception + social conditioning:</b> if expectations shape perception, then culture shapes expectations. Stereotypes can act as priors, which is one reason people “see” what they already believe.",
       "<b>Perception + philosophy:</b> this connects to old debates about whether we know the world as it is or only our model of it (Kant). It also offers one reading of “You can’t take the Mona Lisa home”: what you take home is your brain’s reconstruction, never the thing itself.",
       "<b>Perception + biases:</b> confirmation bias can be seen as perception’s prediction habit applied to beliefs."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "3. Memory: rebuilt every time you recall it",
  "intro": [
   {
    "p": "Memory works more like reconstruction than playback. Each time you remember something, your brain rebuilds it from fragments plus what it now knows, and the rebuilt version can be stored again with changes."
   }
  ],
  "subs": [
   {
    "title": "Core mechanism",
    "blocks": [
     {
      "ul": [
       "<b>Three stages:</b> encoding (getting it in), storage (keeping it, partly by strengthening synapses) and retrieval (getting it out). Most forgetting is a retrieval failure, not erasure.",
       "<b>Working memory is tiny:</b> you can hold roughly 4 chunks in mind at once (Cowan, 2001). The older “7 plus or minus 2” figure (Miller, 1956) is now seen as an overestimate.",
       "<b>Schemas fill the gaps:</b> you store the gist and the unusual details, then fill in the rest from general knowledge of how such events usually go.",
       "<b>Recall can rewrite:</b> recalling a memory makes it briefly changeable before it is stored again, a process called reconsolidation, first shown clearly in rats (Nader et al., 2000).",
       "<b>Sleep consolidates:</b> during sleep, the hippocampus replays recent experiences, which helps move them into longer-term storage in the cortex."
      ]
     }
    ]
   },
   {
    "title": "Key studies and evidence status",
    "blocks": [
     {
      "table": {
       "head": [
        "Study",
        "What it shows",
        "Status"
       ],
       "rows": [
        [
         "Bartlett’s “War of the Ghosts” (1932)",
         "People retelling an unfamiliar folk tale changed it to fit their own culture.",
         "Strong (as a general pattern)"
        ],
        [
         "Loftus &amp; Palmer (1974)",
         "Asking how fast cars “smashed” rather than “hit” raised speed estimates, and more people later falsely recalled broken glass.",
         "Strong"
        ],
        [
         "“Lost in the mall” false memory (Loftus &amp; Pickrell, 1995)",
         "About 25% of 24 people came to “remember” being lost as a child.",
         "Contested: a 2025 reanalysis of a larger 2023 replication found that very few, if any, recalled a wholly false event."
        ],
        [
         "Testing effect (Roediger &amp; Karpicke, 2006)",
         "Practising recall beats rereading for long-term retention.",
         "Strong"
        ],
        [
         "Spacing effect",
         "Study spread over days beats the same time crammed into one session.",
         "Strong"
        ],
        [
         "Flashbulb memories (for example, after major news events)",
         "People stay highly confident even as the details they report change over time.",
         "Strong"
        ],
        [
         "Method of loci / mind palace (Dresler et al., 2017)",
         "After six weeks of daily training, ordinary people’s word recall rose close to memory-athlete levels, held four months later, and their brain connectivity shifted toward the athletes’ pattern.",
         "Moderate (one strong study, plus centuries of practice)"
        ],
        [
         "Lucid dreaming (LaBerge; Konkoly et al., 2021)",
         "Dreamers can signal with eye movements from REM sleep, and some can even answer simple questions while dreaming.",
         "Moderate"
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Competing explanations",
    "blocks": [
     {
      "ul": [
       "<b>How false are false memories?</b> One camp holds that suggestion can create detailed false memories fairly easily. The other holds that most lab “false memories” are partial, uncertain or mixed with real events. This matters in courts.",
       "<b>Single store vs multiple systems:</b> most researchers separate explicit memory (facts, events) from implicit memory (skills, habits, conditioning), but where the boundaries lie is debated."
      ]
     }
    ]
   },
   {
    "title": "Open questions",
    "blocks": [
     {
      "ul": [
       "Can reconsolidation be used safely to weaken traumatic memories in humans?",
       "What exactly is the function of dreaming, if any?"
      ]
     }
    ]
   },
   {
    "title": "Everyday example",
    "blocks": [
     {
      "p": "Two siblings remember the same childhood holiday differently, and both feel certain. Each has rebuilt the memory many times, mixing in family stories, photos and later knowledge."
     }
    ]
   },
   {
    "title": "Links to your interests",
    "blocks": [
     {
      "ul": [
       "<b>Mind palace:</b> it works because it piggybacks on spatial memory, which is old and strong in evolutionary terms. You attach weak information (a list) to strong scaffolding (a route through a familiar place). Vivid, odd images help because unusual details are encoded better.",
       "<b>Knowledge reconstruction:</b> the testing effect suggests that rebuilding an idea from memory, as you do when explaining it in your own words, strengthens it more than rereading.",
       "<b>Memory + social conditioning:</b> groups shape memories. Conversations about an event can spread one person’s version to others, a process called social contagion of memory."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "4. Thinking: shortcuts, reasoning and where biases come from",
  "intro": [
   {
    "p": "Most biases are side effects of mental shortcuts that usually work well. A mind with limited time, attention and information has to guess, and guesses fail in predictable ways."
   }
  ],
  "subs": [
   {
    "title": "Core mechanism",
    "blocks": [
     {
      "ul": [
       "<b>Bounded rationality (Herbert Simon):</b> people don’t find the best answer. They find one that is good enough, given limited time and information.",
       "<b>Heuristics are shortcuts:</b> answer a hard question by quietly answering an easier one. “How common is shark attack?” becomes “How easily can I recall a shark attack?” (the availability heuristic).",
       "<b>Fast and slow thinking:</b> a popular model splits thinking into fast, automatic, intuitive processing (“System 1”) and slow, effortful, deliberate reasoning (“System 2”). Slow thinking can check fast thinking, but it is lazy and often just justifies the first answer.",
       "<b>Motivated reasoning:</b> when a conclusion matters to you, you search harder for supporting evidence and set a higher bar for unwelcome evidence (Kunda, 1990).",
       "<b>Metacognition:</b> your sense of how well you know something is a separate guess, built from cues like fluency and familiarity. It can be badly wrong."
      ]
     }
    ]
   },
   {
    "title": "Key studies and evidence status",
    "blocks": [
     {
      "table": {
       "head": [
        "Study",
        "What it shows",
        "Status"
       ],
       "rows": [
        [
         "Anchoring (Tversky &amp; Kahneman, 1974)",
         "A random number shifts later estimates toward it.",
         "Strong: a 36-lab replication found it even larger than first reported."
        ],
        [
         "Linda problem (representativeness)",
         "People judge “bank teller and feminist” as more likely than “bank teller”, which is logically impossible.",
         "Strong as a pattern; how to interpret it is debated."
        ],
        [
         "Framing (“Asian disease” problem, 1981)",
         "The same choice described as lives saved or lives lost changes which option people pick.",
         "Strong"
        ],
        [
         "Loss aversion",
         "Losses feel larger than equal gains.",
         "Moderate: real, but its size depends on the situation and some researchers think it is overstated."
        ],
        [
         "Social priming (for example, reading words about old age makes people walk slower)",
         "Subtle cues change behaviour without awareness.",
         "Weak or failed: flag and money priming failed in a 36-lab project, and Kahneman said he had “placed too much faith in underpowered studies” for his book’s priming chapter."
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Competing explanations",
    "blocks": [
     {
      "ul": [
       "<b>Heuristics and biases (Kahneman and Tversky):</b> shortcuts cause systematic errors, so humans are predictably irrational.",
       "<b>Ecological rationality (Gerd Gigerenzer):</b> shortcuts are often smart tools fitted to real environments. Many “biases” only look like errors in artificial lab puzzles.",
       "<b>Argumentative theory of reasoning (Hugo Mercier and Dan Sperber):</b> reasoning evolved mainly to persuade others and judge their arguments, not to find truth alone. That would explain why people are good at spotting flaws in others’ arguments and poor at spotting their own.",
       "<b>Two systems or one continuum?</b> Critics argue the System 1 / System 2 split is a useful metaphor, not two separate machines in the brain."
      ]
     }
    ]
   },
   {
    "title": "Open questions",
    "blocks": [
     {
      "ul": [
       "When do intuitions beat deliberate analysis? (Experts with fast, clear feedback, like chess players, develop reliable intuition. Stock pickers mostly don’t.)",
       "Can people be trained out of biases in a way that carries over to real life? Evidence so far is mixed."
      ]
     }
    ]
   },
   {
    "title": "Everyday example",
    "blocks": [
     {
      "p": "A shop shows a jacket “was ₹8,000, now ₹4,500”. The first price is an anchor, and ₹4,500 feels cheap compared with it, even if the jacket was never worth ₹8,000."
     }
    ]
   },
   {
    "title": "Links to your interests",
    "blocks": [
     {
      "ul": [
       "<b>Why people adopt beliefs without examining them:</b> checking every belief is costly, so minds rely on cheap cues such as “many people believe it”, “a trusted person said it” and “I’ve heard it before” (the illusory truth effect). This is efficient most of the time, and it is also how myths spread.",
       "<b>Thinking + linguistics:</b> framing effects show that the words chosen to describe a choice change the choice."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "5. Emotion and motivation: what moves behaviour",
  "intro": [
   {
    "p": "Emotions are fast summaries of what a situation means for you, and they push you to act before reasons arrive. Reasons often come afterwards, to explain an action that feeling already started."
   }
  ],
  "subs": [
   {
    "title": "Core mechanism",
    "blocks": [
     {
      "ul": [
       "<b>Body and meaning together:</b> an emotion combines bodily arousal (heart rate, breathing) with an interpretation of the situation. Theories disagree about which comes first and how much the interpretation matters.",
       "<b>Emotion as information:</b> feelings act as quick signals about value and danger. People with damage to brain areas that link feeling to decisions can reason well but struggle to choose, which suggests feeling is part of good decision-making, not just its enemy.",
       "<b>Wanting vs liking:</b> the brain’s dopamine system mainly drives wanting (craving, pursuit), which is separate from liking (the pleasure itself). That is why you can crave something you no longer enjoy, as with phone scrolling (Berridge).",
       "<b>Learning from surprise:</b> dopamine neurons fire when a reward is better than expected and dip when it is worse (Schultz, 1997). Unpredictable rewards, like notifications or slot machines, keep this system busy.",
       "<b>Three basic needs (self-determination theory):</b> people are most motivated when they feel autonomy (choice), competence (getting better) and relatedness (connection) (Deci &amp; Ryan).",
       "<b>Regulation:</b> reappraisal (rethinking what a situation means) usually works better than suppression (hiding the feeling) for wellbeing (James Gross)."
      ]
     }
    ]
   },
   {
    "title": "Key studies and evidence status",
    "blocks": [
     {
      "table": {
       "head": [
        "Study or idea",
        "What it shows",
        "Status"
       ],
       "rows": [
        [
         "Reward prediction error (Schultz, 1997)",
         "Dopamine signals the gap between expected and actual reward.",
         "Strong"
        ],
        [
         "Overjustification effect (Lepper et al., 1973)",
         "Children who expected a reward for drawing drew less afterwards when free to choose.",
         "Moderate: holds for expected, tangible rewards on tasks people already enjoy."
        ],
        [
         "Facial feedback (Strack et al., 1988, pen in mouth)",
         "Smiling makes you feel happier.",
         "Moderate: a 3,878-person study in 19 countries found small effects from posed smiles, but only equivocal evidence for the original pen-in-mouth method."
        ],
        [
         "Universal facial expressions (Paul Ekman)",
         "Six basic emotions are recognised across cultures.",
         "Contested: recognition is above chance in many cultures but weaker in remote groups and when people aren’t given word choices."
        ],
        [
         "Ego depletion (self-control as a fuel tank that runs out)",
         "Using self-control makes later self-control fail.",
         "Weak or failed: a 36-lab, 3,531-person test found an effect near zero (d = 0.06)."
        ],
        [
         "Maslow’s hierarchy of needs",
         "Needs are met in a fixed order, from body to self-actualisation.",
         "Weak as a strict order: Maslow never drew the pyramid, and people pursue several needs at once."
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Competing explanations",
    "blocks": [
     {
      "ul": [
       "<b>Basic emotions (Ekman):</b> a small set of built-in emotion programmes, each with its own face and body pattern.",
       "<b>Constructed emotion (Lisa Feldman Barrett):</b> the brain builds emotions from general bodily states plus learned concepts, so emotions vary by person and culture. This view fits with the predictive brain idea in section 2.",
       "<b>Appraisal theories:</b> emotion depends on how you evaluate a situation (Is it relevant? Can I cope? Who is responsible?)."
      ]
     }
    ]
   },
   {
    "title": "Open questions",
    "blocks": [
     {
      "ul": [
       "Are emotions natural categories, like species, or cultural categories, like constellations?",
       "How much of motivation is conscious goal pursuit, and how much is habit?"
      ]
     }
    ]
   },
   {
    "title": "Everyday example",
    "blocks": [
     {
      "p": "You’re nervous before an interview and your heart is pounding. Telling yourself “I’m excited” instead of “I’m anxious” is a form of reappraisal. Some studies suggest it helps performance, though the evidence is still limited."
     }
    ]
   },
   {
    "title": "Links to your interests",
    "blocks": [
     {
      "ul": [
       "<b>Behaving against stated beliefs:</b> strong emotion and immediate rewards can override long-term goals. Behaviour often follows the stronger, faster signal, not the belief you’d state if asked.",
       "<b>Emotion + culture:</b> if emotions are partly constructed, then cultures teach people which feelings exist and when to feel them, a form of social conditioning.",
       "<b>Brain talk caution:</b> “dopamine detox” and “dopamine hits” are pop phrases. Dopamine is about learning and wanting, and you can’t “detox” from it."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "6. The self: self-esteem, dissonance and explaining yourself",
  "intro": [
   {
    "p": "The self works partly like a press office. It keeps a story about who you are, protects that story from threat, and often explains your actions after the fact with reasons that sound right but may not be the real causes."
   }
  ],
  "subs": [
   {
    "title": "Core mechanism",
    "blocks": [
     {
      "ul": [
       "<b>Self-esteem as a gauge:</b> sociometer theory (Mark Leary) proposes that self-esteem tracks how accepted and valued you are by others. Low self-esteem is then a warning about social standing, not just a private mood.",
       "<b>Self-serving explanations:</b> people tend to credit themselves for success and blame circumstances for failure.",
       "<b>Cognitive dissonance (Leon Festinger, 1957):</b> holding two clashing thoughts, or acting against a belief, feels uncomfortable. People reduce the discomfort by changing a belief, adding a justification or downplaying the conflict.",
       "<b>The interpreter:</b> people often don’t have direct access to why they did something. They infer reasons, just as they would for someone else, and feel certain about them."
      ]
     }
    ]
   },
   {
    "title": "Key studies and evidence status",
    "blocks": [
     {
      "table": {
       "head": [
        "Study",
        "What it shows",
        "Status"
       ],
       "rows": [
        [
         "When Prophecy Fails (Festinger et al., 1956)",
         "Members of a group whose predicted apocalypse didn’t happen became more committed, not less.",
         "Moderate: a vivid case study, not an experiment."
        ],
        [
         "$1 vs $20 study (Festinger &amp; Carlsmith, 1959)",
         "People paid $1 to call a boring task fun later rated it more enjoyable than people paid $20.",
         "Contested: a 2024 replication across 39 labs and 4,898 people did not find the core effect. Dissonance as a broad idea still has support from other methods."
        ],
        [
         "“Telling more than we can know” (Nisbett &amp; Wilson, 1977)",
         "People confidently gave reasons for choices that were actually caused by things like an item’s position.",
         "Strong as a general finding."
        ],
        [
         "Choice blindness (Johansson &amp; Hall, 2005)",
         "Most people didn’t notice when a photo they’d chosen was swapped, and then explained why they had “chosen” it.",
         "Moderate"
        ],
        [
         "Split-brain “interpreter” (Gazzaniga)",
         "The language hemisphere invents explanations for actions started by the other hemisphere.",
         "Strong in split-brain patients."
        ],
        [
         "High self-esteem causes success",
         "Raising self-esteem improves grades, work and behaviour.",
         "Weak: a major 2003 review (Baumeister et al.) found self-esteem mostly follows success rather than causing it."
        ],
        [
         "Religiosity and self-esteem (Gebauer et al., 2012)",
         "Religious people had higher self-esteem only in countries where religion is widely valued (data from about 188,000 people in 11 European countries).",
         "Moderate: a large correlational study."
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Competing explanations",
    "blocks": [
     {
      "ul": [
       "<b>Dissonance vs self-perception (Daryl Bem, 1967):</b> you might change your attitude not because of inner discomfort, but because you watch your own behaviour and infer your attitude from it, the way an observer would.",
       "<b>Dissonance vs impression management:</b> people may only report changed attitudes to look consistent to the experimenter."
      ]
     }
    ]
   },
   {
    "title": "Open questions",
    "blocks": [
     {
      "ul": [
       "If the classic $1 vs $20 study doesn’t replicate, which dissonance findings are solid and which aren’t?",
       "Is self-esteem a cause of anything, or mainly a signal of how life is going?"
      ]
     }
    ]
   },
   {
    "title": "Everyday example",
    "blocks": [
     {
      "p": "You buy an expensive phone, then notice yourself reading positive reviews and dismissing negative ones. After a costly choice, people tend to justify it rather than question it."
     }
    ]
   },
   {
    "title": "Links to your interests",
    "blocks": [
     {
      "ul": [
       "<b>Your dissertation topic (religiosity and self-esteem):</b> the Gebauer study suggests the link depends on fit between the person and their culture. That’s a person-environment interaction, not a direct effect of belief. A survey design would need to measure the cultural context and could only show correlation, not causation.",
       "<b>Private vs public behaviour:</b> people manage how they look to others (self-presentation). Behaviour that differs between private and public often reflects who is watching, not a different “true self”.",
       "<b>Rationalisation:</b> dissonance and the interpreter together explain how people act against their beliefs and still feel consistent."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "7. Social behaviour: groups, norms and social conditioning",
  "intro": [
   {
    "p": "Other people are the most powerful part of anyone’s environment. Much of what feels like personal belief or choice is learned from, enforced by, or performed for the people around you."
   }
  ],
  "subs": [
   {
    "title": "Core mechanism",
    "blocks": [
     {
      "ul": [
       "<b>Two reasons to conform (Deutsch &amp; Gerard, 1955):</b> informational influence (“others probably know something I don’t”) and normative influence (“I want to fit in and avoid rejection”). The first changes what you believe. The second often changes only what you say.",
       "<b>Social identity (Henri Tajfel and John Turner, 1979):</b> part of your self-esteem comes from the groups you belong to. Once a group becomes part of who you are, you favour it and judge outsiders more harshly.",
       "<b>Norms as invisible rules:</b> descriptive norms (what people actually do) and injunctive norms (what people approve of) guide behaviour, often without anyone noticing them (Robert Cialdini).",
       "<b>Pluralistic ignorance:</b> everyone privately doubts a norm but assumes everyone else accepts it, so the norm survives with almost no real supporters.",
       "<b>Social learning (Albert Bandura):</b> people pick up behaviour by watching others, especially people with status or people similar to them.",
       "<b>Cultural learning shortcuts (Joseph Henrich):</b> humans copy successful and high-status people (prestige bias) and copy whatever most people do (conformist bias). These are cheap ways to learn in a complex world, and they explain why beliefs spread without examination."
      ]
     }
    ]
   },
   {
    "title": "Key studies and evidence status",
    "blocks": [
     {
      "table": {
       "head": [
        "Study",
        "What it shows",
        "Status"
       ],
       "rows": [
        [
         "Asch line judgments (1951)",
         "About 75% of people went along with a clearly wrong group answer at least once, and about a third of answers overall conformed. Having just one ally sharply reduced conformity.",
         "Strong, but varies: a review of 133 studies in 17 countries found conformity fell in the US since the 1950s and is higher in more collectivist cultures (Bond &amp; Smith, 1996)."
        ],
        [
         "Milgram obedience (1963)",
         "65% of people followed orders to give what they believed was a 450-volt shock.",
         "Moderate: a 2009 partial replication found about 70% continued past 150 volts, compared with 82.5% originally. Critics note many participants doubted the shocks were real, and results varied widely across the versions Milgram ran."
        ],
        [
         "Minimal group paradigm (Tajfel, 1970s)",
         "Boys split into groups by a trivial reason (which painting they preferred) still favoured their own group.",
         "Strong"
        ],
        [
         "Stanford Prison Experiment (Zimbardo, 1971)",
         "Ordinary students given guard roles became abusive.",
         "Weak or failed: guards were coached toward harshness, and it was never a controlled experiment. Treat it as a demonstration, not evidence."
        ],
        [
         "Bystander effect (Darley &amp; Latané, 1968)",
         "People are less likely to help when others are present.",
         "Moderate: real in lab settings, but CCTV from three countries showed someone intervened in about 9 of 10 real public fights, and more bystanders made help more likely (Philpot et al., 2020). The famous Kitty Genovese “38 witnesses” story was exaggerated."
        ],
        [
         "Bobo doll (Bandura, 1961)",
         "Children who watched an adult hit a doll copied the aggression.",
         "Strong for imitation; weaker as proof that media violence causes real-world violence."
        ],
        [
         "Groupthink (Irving Janis, 1972)",
         "Cohesive groups suppress dissent and make poor decisions.",
         "Contested: built mainly from historical case studies, with mixed experimental support."
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Competing explanations",
    "blocks": [
     {
      "ul": [
       "<b>Obedience vs engaged followership:</b> the classic reading of Milgram is that people obey authority blindly. Alex Haslam and Stephen Reicher argue instead that people continued when they identified with the scientific goal of the experimenter. Direct orders (“You have no other choice”) actually made people stop.",
       "<b>Deindividuation vs the SIDE model:</b> the classic idea is that anonymity in crowds makes people lose themselves. The social identity model of deindividuation effects argues anonymity makes people follow the group’s norms more strongly, which can be violent or peaceful depending on the group.",
       "<b>Situation vs person:</b> classic social psychology stressed the power of situations. Today most researchers think behaviour comes from the interaction: some people conform or obey more than others in the same situation."
      ]
     }
    ]
   },
   {
    "title": "Open questions",
    "blocks": [
     {
      "ul": [
       "Why do some norms change suddenly after decades of stability (tipping points)?",
       "How does social media change conformity, when people see huge, filtered and sometimes fake crowds?"
      ]
     }
    ]
   },
   {
    "title": "Everyday example",
    "blocks": [
     {
      "p": "In a class, the teacher asks “Any questions?” Nobody raises a hand, though many are confused. Each student assumes the others understand (pluralistic ignorance), and nobody wants to look slow (normative influence)."
     }
    ]
   },
   {
    "title": "Links to your interests",
    "blocks": [
     {
      "ul": [
       "<b>Social conditioning:</b> norms are learned by watching, rewarded by approval and punished by disapproval. Over time they become internalised, which means they feel like your own preferences rather than rules.",
       "<b>Adopting beliefs without examining them:</b> informational influence, prestige bias and identity together explain most of this. Questioning a group belief can feel like a threat to belonging, so people often protect beliefs that mark group membership (Dan Kahan calls this identity-protective cognition).",
       "<b>Private vs public:</b> normative conformity predicts exactly this gap. People say one thing in the group and believe another in private.",
       "<b>Psychology + linguistics:</b> phrases and slang spread through the same channels as norms, copied from high-status or similar people. Cultural evolution research studies ideas, words and practices as things that vary, get copied and get selected."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "8. Personality and development: dimensions, not boxes",
  "intro": [
   {
    "p": "Personality is best described as a set of continuous dimensions on which everyone has a position, and those positions shift slowly across life. Types and labels are convenient summaries that throw away most of the information."
   }
  ],
  "subs": [
   {
    "title": "Core mechanism",
    "blocks": [
     {
      "ul": [
       "<b>Traits are tendencies:</b> a trait describes how likely you are to think, feel and act in certain ways across many situations. It doesn’t decide any one action.",
       "<b>The Big Five came from language:</b> researchers collected the words people use to describe each other and found they clustered into five broad dimensions (the lexical hypothesis): openness, conscientiousness, extraversion, agreeableness and neuroticism (emotional instability). The HEXACO model adds a sixth, honesty-humility.",
       "<b>Most people sit near the middle:</b> trait scores follow a bell curve. Forcing them into two categories, as MBTI does with “introvert” vs “extravert”, puts two nearly identical people in opposite boxes.",
       "<b>Nature and nurture work together:</b> genes influence which environments you seek out and how people respond to you (gene-environment correlation), and environments change how genes are expressed.",
       "<b>Development has sensitive periods:</b> some skills, like learning the sounds of a language, come much more easily early in life."
      ]
     }
    ]
   },
   {
    "title": "Key studies and evidence status",
    "blocks": [
     {
      "table": {
       "head": [
        "Claim",
        "Status",
        "Note"
       ],
       "rows": [
        [
         "Big Five traits predict life outcomes (health, work, relationships)",
         "Strong",
         "A replication of 78 trait-outcome links found most (about 85%) held, though often weaker than first published (Soto, 2019)."
        ],
        [
         "Personality changes with age",
         "Strong",
         "On average people become more conscientious and agreeable and less neurotic through adulthood (the “maturity principle”)."
        ],
        [
         "MBTI types are stable and meaningful",
         "Weak",
         "The publisher reports scale reliability of 0.81 to 0.86, but because most people score near the middle, many get a different four-letter type on retest within weeks. Types predict outcomes worse than Big Five scores."
        ],
        [
         "Attachment (Bowlby; Ainsworth’s “strange situation”)",
         "Strong",
         "Early caregiving relationships shape expectations about closeness. Adult attachment is better measured as two dimensions (anxiety and avoidance) than as fixed types."
        ],
        [
         "Five love languages (Gary Chapman)",
         "Weak",
         "A 2024 review found weak support for one primary language per person, for exactly five, and for couples doing better when their languages match."
        ],
        [
         "Marshmallow test (Mischel)",
         "Moderate",
         "A 2018 replication found the link between waiting as a child and later achievement was about half as large, and much smaller after accounting for family background."
        ],
        [
         "Grit as a new trait (Duckworth)",
         "Contested",
         "A meta-analysis found grit largely overlaps with conscientiousness."
        ],
        [
         "Piaget’s fixed stages of development",
         "Moderate",
         "The order is broadly right, but children often show abilities earlier than Piaget thought, and progress is more gradual."
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Competing explanations",
    "blocks": [
     {
      "ul": [
       "<b>Trait view:</b> stable traits explain behaviour across situations.",
       "<b>Situationist challenge (Walter Mischel, 1968):</b> single traits predict single behaviours weakly. The answer most accept now is that traits predict averages over many situations well, and specific moments poorly.",
       "<b>Heritability debates:</b> twin studies find most traits are around 40% to 50% heritable, while growing up in the same family makes siblings surprisingly little more alike in adult personality. Critics question twin-study assumptions; supporters point to adoption studies and DNA-based methods."
      ]
     }
    ]
   },
   {
    "title": "Open questions",
    "blocks": [
     {
      "ul": [
       "Can people deliberately change their traits? Early studies suggest some change is possible with sustained effort, but results are preliminary.",
       "How much do the Big Five generalise to non-Western cultures? The structure appears widely but not perfectly."
      ]
     }
    ]
   },
   {
    "title": "Everyday example",
    "blocks": [
     {
      "p": "A friend calls themselves “an introvert” and avoids parties, yet loves running a small study group. On a dimension, they might be moderately low on extraversion, which fits both facts. As a type, the label makes the study group look like a contradiction."
     }
    ]
   },
   {
    "title": "Links to your interests",
    "blocks": [
     {
      "ul": [
       "<b>Your multidimensional model:</b> your preference for many dimensions over one type matches the research. Note that some items on your list (creativity, attention, metacognition) are abilities or skills rather than personality traits. Mixing them is fine for self-reflection, but they are measured differently.",
       "<b>MBTI as an instrument, not an identity:</b> if you use it, look at the strength of each preference score rather than the four letters, and treat it as a conversation starter.",
       "<b>Attachment and love languages:</b> this is where pop versions overreach. Attachment research is solid, but its pop form turns dimensions into fixed labels used to explain everything about a relationship."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "9. Methods: how to know what’s true, and the replication crisis",
  "intro": [
   {
    "p": "When 100 published psychology studies were repeated in 2015, 97% of the originals had reported significant results but only 36% of the repeats did, and the average effect was about half as large. Knowing why that happened is the single most useful skill for reading psychology."
   }
  ],
  "subs": [
   {
    "title": "Core mechanism: why false findings get published",
    "blocks": [
     {
      "ul": [
       "<b>Small samples:</b> a study with few participants can only detect large effects, so when it does find something, the estimate is often inflated by luck.",
       "<b>Flexible analysis (“p-hacking”):</b> trying several measures, dropping some participants or stopping data collection when results look good can make almost anything “significant”. One famous demonstration used these tricks to “show” that listening to a Beatles song made people younger (Simmons, Nelson &amp; Simonsohn, 2011).",
       "<b>Publication bias:</b> journals prefer surprising, positive results, so failed studies stay in drawers and the published record looks stronger than reality.",
       "<b>Hypothesising after results are known (HARKing):</b> a result found by accident is written up as if it had been predicted.",
       "<b>Incentives:</b> careers reward novel, eye-catching findings more than careful replications."
      ]
     }
    ]
   },
   {
    "title": "Research designs and what they can show",
    "blocks": [
     {
      "table": {
       "head": [
        "Design",
        "What it can show",
        "Main weakness"
       ],
       "rows": [
        [
         "Experiment (random assignment)",
         "Cause and effect, in that setting.",
         "Lab settings may not match real life."
        ],
        [
         "Correlational study or survey",
         "That two things go together.",
         "Can’t separate cause, reverse cause or a third factor."
        ],
        [
         "Longitudinal study (same people over years)",
         "What comes before what.",
         "Still not proof of cause; people drop out."
        ],
        [
         "Twin and adoption studies",
         "How much variation is linked to genes vs environment.",
         "Rely on assumptions about shared environments."
        ],
        [
         "Case study (one person or event)",
         "Rare phenomena and new ideas.",
         "Can’t generalise."
        ],
        [
         "Meta-analysis (combines many studies)",
         "The average effect across studies.",
         "Inherits publication bias from the studies it combines."
        ],
        [
         "Multi-lab preregistered replication",
         "The most trustworthy estimate available.",
         "Expensive and slow, so rare."
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Key evidence and status",
    "blocks": [
     {
      "table": {
       "head": [
        "Event",
        "What it showed"
       ],
       "rows": [
        [
         "Bem (2011), “Feeling the Future”",
         "A respected journal published nine experiments claiming precognition, using standard methods. If standard methods could “prove” that, the methods had a problem."
        ],
        [
         "Open Science Collaboration (2015)",
         "36% of 100 repeated studies came out significant again; effects averaged half the original size."
        ],
        [
         "Many Labs projects (2014 onward)",
         "Some effects (anchoring) were stronger than reported; some (flag and money priming) vanished."
        ],
        [
         "WEIRD samples (Henrich, Heine &amp; Norenzayan, 2010)",
         "96% of subjects in top journals came from Western industrialised countries, which hold about 12% of the world’s population."
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Competing explanations for failed replications",
    "blocks": [
     {
      "ul": [
       "<b>The original was a false positive:</b> the most common view for effects that fail in large, careful replications.",
       "<b>Hidden moderators:</b> the effect is real but depends on culture, time or small procedural details. This is sometimes true, but it can also become an excuse that makes a claim impossible to test.",
       "<b>Poor replications:</b> some replications changed important details. Multi-lab projects now ask original authors to approve the method in advance."
      ]
     }
    ]
   },
   {
    "title": "The reforms",
    "blocks": [
     {
      "ul": [
       "<b>Preregistration:</b> researchers publish their plan before collecting data.",
       "<b>Registered reports:</b> journals agree to publish a study based on its method, before results are known.",
       "<b>Open data and materials:</b> others can check the analysis.",
       "<b>Larger and more diverse samples</b>, often through collaboration across many labs and countries."
      ]
     }
    ]
   },
   {
    "title": "Everyday example",
    "blocks": [
     {
      "p": "A news headline says “People who drink coffee live longer”. It’s probably a correlational study. Coffee drinkers may differ in income, health or habits, so the headline’s implied advice (“drink coffee to live longer”) goes beyond what the study can show."
     }
    ]
   },
   {
    "title": "Links to your interests",
    "blocks": [
     {
      "ul": [
       "<b>Your dissertation methods:</b> a survey on religiosity and self-esteem can show association, not cause. Stating hypotheses before collecting data, reporting effect sizes and confidence intervals, and calculating the sample size you need in advance (a power analysis) would protect it from the problems above.",
       "<b>Root-cause thinking:</b> the replication crisis is itself a good systems problem. Individual researchers weren’t usually cheating; the incentives of the system produced unreliable results."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "Logical fallacies, grouped by how they trick you",
  "intro": [
   {
    "p": "A logical fallacy is an error in the structure of an argument, so the conclusion doesn’t follow even if it happens to be true. Most fallacies persuade because they exploit one of the mental shortcuts from section 4: they swap a hard question for an easy one."
   }
  ],
  "subs": [
   {
    "title": "Group 1: attacking the wrong target",
    "blocks": [
     {
      "p": "These work because rebutting a person or a weaker claim is easier, and feels like winning."
     },
     {
      "table": {
       "head": [
        "Fallacy",
        "What happens",
        "Example"
       ],
       "rows": [
        [
         "Strawman",
         "You twist someone’s argument into a weaker version, then attack that version.",
         "“You want screen-time limits? So you think all technology is evil.”"
        ],
        [
         "Ad hominem",
         "You attack the person instead of the argument.",
         "“Why listen to his climate views? He failed school.”"
        ],
        [
         "Tu quoque / whataboutism",
         "You answer criticism by pointing to the critic’s own faults.",
         "“You say I’m late, but what about the time you were late?”"
        ],
        [
         "Red herring",
         "You switch to a different topic to pull attention away.",
         "Asked about rising fees, a college talks about its new sports ground."
        ],
        [
         "Genetic fallacy",
         "You judge an idea by where it came from rather than its merits.",
         "“That idea came from a business, so it must be wrong.”"
        ]
       ]
      }
     },
     {
      "p": "The fix for a strawman is a <b>steelman</b>: restate the other person’s argument in its strongest form, so well that they’d agree with your summary, before you respond to it."
     }
    ]
   },
   {
    "title": "Group 2: borrowing support that doesn’t count",
    "blocks": [
     {
      "p": "These work because social proof, status and feelings are normally useful cues (section 7), so the mind accepts them as evidence."
     },
     {
      "table": {
       "head": [
        "Fallacy",
        "What happens",
        "Example"
       ],
       "rows": [
        [
         "Appeal to authority",
         "A claim is treated as true because of who said it, especially outside their expertise.",
         "“A famous actor says this diet cures anxiety.”"
        ],
        [
         "Bandwagon (appeal to popularity)",
         "A claim is treated as true because many believe it.",
         "“Millions use this app, so its personality test must be accurate.”"
        ],
        [
         "Appeal to nature",
         "Natural is assumed to be good or right.",
         "“It’s herbal, so it’s safe.”"
        ],
        [
         "Appeal to emotion",
         "Feelings replace reasons.",
         "A charity ad that uses only a sad image and no information about impact."
        ],
        [
         "Appeal to tradition",
         "Old is assumed to be correct.",
         "“We’ve always done it this way.”"
        ]
       ]
      }
     },
     {
      "p": "Note: relying on genuine experts in their field is reasonable. The fallacy is treating authority as proof, or borrowing authority from the wrong field."
     }
    ]
   },
   {
    "title": "Group 3: broken structure",
    "blocks": [
     {
      "p": "These work because the argument has the shape of reasoning, and minds check shape more easily than content."
     },
     {
      "table": {
       "head": [
        "Fallacy",
        "What happens",
        "Example"
       ],
       "rows": [
        [
         "Circular reasoning (begging the question)",
         "The conclusion is assumed in the premise.",
         "“This book is true because the book says so.”"
        ],
        [
         "False dilemma",
         "Only two options are offered when more exist.",
         "“Either you’re with us or against us.”"
        ],
        [
         "Slippery slope",
         "One step is claimed to lead inevitably to an extreme.",
         "“If we allow phones in class, soon nobody will learn anything.”"
        ],
        [
         "No true Scotsman",
         "A definition is changed to exclude counterexamples.",
         "“No real scientist doubts this.” “Dr X does.” “Then Dr X isn’t a real scientist.”"
        ],
        [
         "Moving the goalposts",
         "The standard of evidence is raised after it is met.",
         "“Show one study.” After you do: “Show ten.”"
        ],
        [
         "Equivocation",
         "A word changes meaning midway.",
         "“Evolution is just a theory” (a guess) vs a scientific theory (a well-tested explanation)."
        ],
        [
         "Loaded question",
         "The question assumes something unproven.",
         "“Have you stopped wasting your time?”"
        ]
       ]
      }
     },
     {
      "p": "Note: a slippery slope isn’t always a fallacy. It is fallacious when the chain of steps is asserted without evidence that each step is likely."
     }
    ]
   },
   {
    "title": "Group 4: faulty evidence and causation",
    "blocks": [
     {
      "p": "These work because the brain is a pattern detector that would rather see a false pattern than miss a real one."
     },
     {
      "table": {
       "head": [
        "Fallacy",
        "What happens",
        "Example"
       ],
       "rows": [
        [
         "Hasty generalisation",
         "A big conclusion from a few cases.",
         "“Two people from that city were rude, so people there are rude.”"
        ],
        [
         "Post hoc (false cause)",
         "B followed A, so A caused B.",
         "“I wore my lucky shirt and we won.”"
        ],
        [
         "Correlation as causation",
         "Two things move together, so one is assumed to cause the other.",
         "Ice-cream sales and drownings both rise in summer; heat drives both."
        ],
        [
         "Cherry-picking",
         "Only supporting evidence is shown.",
         "Quoting the two studies that agree and ignoring the twenty that don’t."
        ],
        [
         "Texas sharpshooter",
         "A pattern is found after the fact, then treated as predicted.",
         "Finding “hidden codes” in a long book."
        ],
        [
         "Gambler’s fallacy",
         "Independent events are thought to “balance out”.",
         "“Five reds in a row, so black is due.”"
        ],
        [
         "Anecdotal evidence",
         "A vivid personal story outweighs data.",
         "“My grandfather smoked and lived to 95.”"
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "One trap about fallacies themselves",
    "blocks": [
     {
      "p": "The <b>fallacy fallacy</b> is concluding that a claim is false because someone argued for it badly. A conclusion can be true even when the argument for it is a strawman. Spotting a fallacy tells you the argument fails, not that the opposite is true."
     }
    ]
   }
  ]
 },
 {
  "title": "Cognitive biases and psychological effects, explained by mechanism",
  "intro": [
   {
    "p": "A bias is a predictable direction in which judgment goes wrong. A fallacy is an error in an argument; a bias is an error in the mind producing it. Each table below groups effects by the mechanism that causes them, with an evidence label."
   }
  ],
  "subs": [
   {
    "title": "What you notice and remember",
    "blocks": [
     {
      "table": {
       "head": [
        "Effect",
        "Mechanism",
        "Status"
       ],
       "rows": [
        [
         "Confirmation bias",
         "You search for, notice and remember evidence that fits what you already believe, and question unwelcome evidence harder.",
         "Strong"
        ],
        [
         "Availability heuristic",
         "What comes to mind easily (vivid, recent, emotional) feels more common.",
         "Strong"
        ],
        [
         "Baader-Meinhof (frequency illusion)",
         "Once something is on your mind, attention picks it out more, so it seems to be everywhere.",
         "Moderate (well described, less formally tested)"
        ],
        [
         "Negativity bias",
         "Bad events grab attention and weigh more than equal good ones, likely because missing a threat was costlier than missing an opportunity.",
         "Strong"
        ],
        [
         "Illusory truth effect",
         "Repeated statements feel more true because familiar things are easier to process, and ease is mistaken for truth. Knowing the correct answer doesn’t fully protect you.",
         "Strong"
        ],
        [
         "Mere exposure effect",
         "You come to like things simply because you’ve seen them often.",
         "Strong"
        ],
        [
         "Hindsight bias",
         "Once you know the outcome, your memory of what you expected is rebuilt to match it (“I knew it all along”).",
         "Strong"
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "How you judge yourself",
    "blocks": [
     {
      "table": {
       "head": [
        "Effect",
        "Mechanism",
        "Status"
       ],
       "rows": [
        [
         "Dunning-Kruger effect",
         "People with low skill in an area overestimate their performance, partly because judging quality needs the same skill.",
         "Moderate: the pattern is real, but part of it is a statistical artefact (everyone tends to rate themselves above average). The popular “peak of confidence” curve is not in the original 1999 paper."
        ],
        [
         "Spotlight effect",
         "You know your own embarrassment vividly and assume others notice it too. In one study, students wearing an embarrassing T-shirt expected about half the room to notice; about a quarter did (Gilovich et al., 2000).",
         "Moderate"
        ],
        [
         "Self-serving bias",
         "Success is credited to yourself and failure to circumstances, which protects self-esteem.",
         "Strong"
        ],
        [
         "Optimism bias",
         "People expect good things to happen to them more than to others.",
         "Strong"
        ],
        [
         "Barnum (Forer) effect",
         "Vague, flattering statements feel personally accurate because you search your memory for confirming examples. Forer’s students rated a generic horoscope-style profile 4.3 out of 5 for accuracy (1949).",
         "Strong"
        ],
        [
         "Curse of knowledge",
         "Once you know something, it’s hard to imagine not knowing it, so experts explain badly.",
         "Strong"
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "How you judge other people",
    "blocks": [
     {
      "table": {
       "head": [
        "Effect",
        "Mechanism",
        "Status"
       ],
       "rows": [
        [
         "Fundamental attribution error",
         "You see another person’s behaviour but not their situation, so you blame their character. For yourself, you see the situation.",
         "Moderate: robust in Western samples, weaker in more collectivist cultures."
        ],
        [
         "Halo effect",
         "One visible good trait (looks, confidence) spills over onto judgments of unrelated traits.",
         "Strong"
        ],
        [
         "In-group bias",
         "Group membership becomes part of identity, so favouring the group protects self-esteem (section 7).",
         "Strong"
        ],
        [
         "False consensus effect",
         "You assume others share your views because you mostly talk to similar people and your own view feels obvious.",
         "Strong"
        ],
        [
         "Naive realism",
         "You believe you see the world objectively, so people who disagree must be biased or uninformed.",
         "Moderate"
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "How you decide",
    "blocks": [
     {
      "table": {
       "head": [
        "Effect",
        "Mechanism",
        "Status"
       ],
       "rows": [
        [
         "Anchoring",
         "A first number sets a starting point, and adjustments away from it are too small.",
         "Strong"
        ],
        [
         "Sunk cost fallacy",
         "Quitting makes a past loss feel final and wasteful, so you keep investing to avoid admitting it.",
         "Moderate: clear in surveys, weaker in some real decisions."
        ],
        [
         "Loss aversion",
         "Losses feel bigger than equal gains.",
         "Moderate (size is debated)"
        ],
        [
         "Framing effect",
         "The same facts described differently trigger different emotional responses.",
         "Strong"
        ],
        [
         "Status quo bias",
         "Changing feels riskier and more effortful than staying, so defaults stick.",
         "Strong"
        ],
        [
         "Gambler’s fallacy",
         "You expect random sequences to look “balanced” even in short runs.",
         "Strong"
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Effects around expectations and helping",
    "blocks": [
     {
      "table": {
       "head": [
        "Effect",
        "Mechanism",
        "Status"
       ],
       "rows": [
        [
         "Placebo effect",
         "Expectation changes how the brain processes symptoms.",
         "Moderate: real for subjective symptoms like pain and nausea, small or absent for objective measures like tumour size."
        ],
        [
         "Bystander effect",
         "Responsibility feels shared, and others’ calm suggests nothing is wrong.",
         "Moderate: see section 7 for the CCTV findings."
        ],
        [
         "Pygmalion effect (teacher expectations)",
         "Teachers’ expectations change how they treat students, which changes results.",
         "Contested: real but usually small."
        ],
        [
         "Stereotype threat",
         "Worry about confirming a stereotype harms performance.",
         "Contested: large replications and bias-corrected reviews found smaller effects than early studies."
        ],
        [
         "Hawthorne effect",
         "People change behaviour when they know they’re observed.",
         "Contested: the general idea is reasonable, but reanalysis of the original factory data found weak support."
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "A pattern worth noticing",
    "blocks": [
     {
      "p": "Many of these biases share one root: the mind treats ease of processing (familiarity, vividness, fluency) as a signal of truth, frequency or quality. That is usually a good guess, which is exactly why it’s hard to switch off."
     }
    ]
   }
  ]
 },
 {
  "title": "Pop psychology myths and why they spread",
  "intro": [
   {
    "p": "Most pop psychology myths are not invented from nothing. They start from a real finding, lose their conditions and limits as they are retold, and survive because the simple version is more satisfying than the true one."
   }
  ],
  "subs": [
   {
    "title": "Common myths and what the evidence says",
    "blocks": [
     {
      "table": {
       "head": [
        "Popular claim",
        "What the evidence says",
        "Status"
       ],
       "rows": [
        [
         "People are left-brained (logical) or right-brained (creative)",
         "The hemispheres specialise in some tasks, but people don’t have a dominant side (section 1).",
         "Myth"
        ],
        [
         "We use only 10% of our brains",
         "Brain scans show activity throughout the brain over a day, and damage to almost any area has effects.",
         "Myth"
        ],
        [
         "Teaching to your learning style (visual, auditory, kinaesthetic) improves learning",
         "People have preferences, but a 2008 review found no good evidence that matching teaching to them helps (Pashler et al.).",
         "Myth"
        ],
        [
         "MBTI tells you your true type",
         "Useful for reflection, but the types are unstable and weaker than Big Five scores (section 8).",
         "Overstated"
        ],
        [
         "Everyone has one love language",
         "Weak support for a single language, for exactly five, or for matching (section 8).",
         "Overstated"
        ],
        [
         "Power posing raises confidence hormones and success",
         "The hormone result didn’t replicate, and co-author Dana Carney said in 2016 she doesn’t believe the effects are real. A small effect on feeling powerful is still debated.",
         "Mostly failed"
        ],
        [
         "Willpower is a fuel tank that runs out (ego depletion)",
         "Large multi-lab tests found an effect near zero (section 5).",
         "Mostly failed"
        ],
        [
         "10,000 hours of practice makes anyone an expert",
         "Practice matters, but a 2014 meta-analysis found it explained about 26% of differences in games, 21% in music, 18% in sports and under 1% in professions (Macnamara et al.). Gladwell’s rule simplified Ericsson’s research.",
         "Overstated"
        ],
        [
         "Depression is a chemical imbalance (low serotonin)",
         "Not supported as a simple cause (section 1).",
         "Overstated"
        ],
        [
         "It takes 21 days to form a habit",
         "In one study, habits took an average of 66 days to become automatic, ranging from 18 days to a projected 254 (Lally et al., 2010).",
         "Myth"
        ],
        [
         "Venting anger (hitting a pillow) releases it",
         "Venting tends to keep anger going or increase aggression (Bushman, 2002).",
         "Myth"
        ],
        [
         "Opposites attract",
         "Similarity in values and background predicts attraction and relationship success better.",
         "Mostly myth"
        ],
        [
         "Liars look away or up to the right",
         "Eye direction doesn’t reveal lying, and people detect lies only slightly better than chance.",
         "Myth"
        ],
        [
         "Listening to Mozart makes you smarter",
         "The original effect was a short-lived boost on one spatial task, probably due to mood and arousal.",
         "Overstated"
        ],
        [
         "Narcissist, gaslighting, trauma, OCD for everyday behaviour",
         "These are clinical or specific terms. Used loosely, they turn ordinary conflict into diagnoses.",
         "Misuse of terms"
        ]
       ]
      }
     }
    ]
   },
   {
    "title": "Why myths spread: the mechanisms",
    "blocks": [
     {
      "ul": [
       "<b>Simplicity:</b> a single cause and a clean label are easier to remember and repeat than “it depends”.",
       "<b>A grain of truth:</b> each myth borrows credibility from a real finding (split-brain research, real practice effects).",
       "<b>Flattery and identity:</b> labels like “empath”, “INFJ” or “right-brained creative” give people a flattering story about themselves, and identity labels get defended (section 7).",
       "<b>The Barnum effect:</b> vague descriptions feel personal, so self-tests feel accurate whatever they say.",
       "<b>Actionability:</b> “do this pose for two minutes” is more appealing than “effects are small and depend on context”.",
       "<b>Repetition:</b> each retelling raises familiarity, and familiarity feels like truth (the illusory truth effect).",
       "<b>Commercial incentives:</b> tests, courses and books sell better with confident claims.",
       "<b>Media and science incentives:</b> surprising single studies make headlines; failed replications rarely do, so corrections never travel as far as the original claim.",
       "<b>Brain words as decoration:</b> mentioning “dopamine” or showing a brain scan makes explanations sound more scientific to non-experts, even when the brain part adds nothing."
      ]
     }
    ]
   },
   {
    "title": "Linking to your interests",
    "blocks": [
     {
      "p": "Myth spread is a good case study in exactly the social psychology you’re drawn to. A myth is a belief adopted without examination, passed through trusted and high-status sources, reinforced by repetition and protected because it has become part of people’s identity."
     }
    ]
   }
  ]
 },
 {
  "title": "How to evaluate a psychology claim",
  "intro": [
   {
    "p": "Run any claim, from a news headline, a book or a social media post, through these ten questions. A claim that passes most of them is worth taking seriously; one that fails several is probably a simplification or a myth."
   },
   {
    "ul": [
     "<b>What exactly is claimed?</b> Restate it precisely. “Smiling makes you happy” and “posing a smile slightly raises reported mood for a few minutes” are different claims.",
     "<b>What is the source?</b> A peer-reviewed study, a review of many studies, a book, a journalist’s summary, or a person’s experience? Each step away from the data loses detail.",
     "<b>What design produced it?</b> An experiment can show cause. A survey or correlation can’t, so check for reverse causation and third factors.",
     "<b>How many people, and who?</b> Small samples inflate effects. Students from one Western university may not represent people elsewhere.",
     "<b>Has it been replicated?</b> Search the claim’s name plus “replication”. One study is a lead, not a fact.",
     "<b>How big is the effect?</b> “Statistically significant” means unlikely to be pure chance, not large or important. Look for the effect size and what it means in practice.",
     "<b>Was it preregistered?</b> A plan published before data collection protects against flexible analysis.",
     "<b>What do the competing explanations say?</b> If you can’t name another explanation for the same result, you haven’t looked yet.",
     "<b>Does it use brain words or labels as proof?</b> “Dopamine”, “trauma response” or a type label adds authority without adding evidence.",
     "<b>Does it feel too satisfying?</b> Be most careful with claims that flatter you, confirm what you already believe or offer a simple fix. That’s where your own confirmation bias works hardest."
    ]
   }
  ],
  "subs": [
   {
    "title": "Quick red flags",
    "blocks": [
     {
      "ul": [
       "One study, big headline.",
       "A single cause for a complex behaviour.",
       "A test that sorts everyone into a few types.",
       "“Scientists have proven” with no study named.",
       "A product for sale attached to the finding."
      ]
     }
    ]
   },
   {
    "title": "Quick green flags",
    "blocks": [
     {
      "ul": [
       "A meta-analysis or a multi-lab preregistered study.",
       "Effect sizes reported and described honestly as small when they are.",
       "The authors discuss limits and alternative explanations.",
       "Independent groups found the same thing."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "Reading list",
  "intro": [
   {
    "p": "These books match the path in this guide. Popular books simplify too, so read them with the checklist above in mind."
   },
   {
    "table": {
     "head": [
      "Topic",
      "Book",
      "Why read it"
     ],
     "rows": [
      [
       "Biology to society",
       "<i>Behave</i> by Robert Sapolsky (2017)",
       "Explains one behaviour at every level, from the second before to evolution. Closest to your central research question."
      ],
      [
       "Perception",
       "<i>Being You</i> by Anil Seth (2021)",
       "The predictive brain and consciousness, clearly explained."
      ],
      [
       "Memory",
       "<i>The Seven Sins of Memory</i> by Daniel Schacter (2001)",
       "How and why memory fails in predictable ways."
      ],
      [
       "Mind palace",
       "<i>Moonwalking with Einstein</i> by Joshua Foer (2011)",
       "A journalist trains with memory champions."
      ],
      [
       "Learning",
       "<i>Make It Stick</i> by Brown, Roediger and McDaniel (2014)",
       "Testing, spacing and other well-supported study methods."
      ],
      [
       "Thinking",
       "<i>Thinking, Fast and Slow</i> by Daniel Kahneman (2011)",
       "The classic on heuristics and biases. Its priming chapter has not held up."
      ],
      [
       "Reasoning",
       "<i>The Enigma of Reason</i> by Hugo Mercier and Dan Sperber (2017)",
       "Why reasoning may have evolved for arguing."
      ],
      [
       "Emotion",
       "<i>How Emotions Are Made</i> by Lisa Feldman Barrett (2017)",
       "The constructed-emotion view, a challenge to basic emotions."
      ],
      [
       "Social influence",
       "<i>Influence</i> by Robert Cialdini",
       "Norms, social proof and persuasion, with real examples."
      ],
      [
       "Situations",
       "<i>The Person and the Situation</i> by Lee Ross and Richard Nisbett (1991)",
       "A careful classic on how situations shape behaviour."
      ],
      [
       "Culture and belief",
       "<i>The Secret of Our Success</i> by Joseph Henrich (2015)",
       "How humans learn culture by copying, and why beliefs spread unexamined."
      ],
      [
       "Moral and group belief",
       "<i>The Righteous Mind</i> by Jonathan Haidt (2012)",
       "Why groups divide over moral and political views. Some claims are debated."
      ],
      [
       "Personality",
       "<i>Personality</i> by Daniel Nettle (2007)",
       "A short, evidence-based introduction to the Big Five."
      ],
      [
       "Methods",
       "<i>Science Fictions</i> by Stuart Ritchie (2020)",
       "The replication crisis and how to read research."
      ],
      [
       "Myths",
       "<i>50 Great Myths of Popular Psychology</i> by Lilienfeld and colleagues (2010)",
       "Short chapters that debunk common beliefs."
      ]
     ]
    }
   },
   {
    "p": "Free textbooks: the <i>Noba Project</i> and <i>OpenStax Psychology</i> cover the basics of every topic here."
   }
  ],
  "subs": []
 },
 {
  "title": "Sources checked for this guide",
  "intro": [
   {
    "p": "These are the pages I read to check the evidence labels. Other claims come from well-established textbook knowledge."
   },
   {
    "ul": [
     "Biology: <a href=\"https://uofuhealth.utah.edu/newsroom/news/2013/no-evidence-right-brained-vs-left-brained\" target=\"_blank\" rel=\"noopener\">left- vs right-brain study</a>; <a href=\"https://www.ucl.ac.uk/news/2022/jul/no-evidence-depression-caused-low-serotonin-levels-finds-comprehensive-review\" target=\"_blank\" rel=\"noopener\">serotonin and depression review</a>",
     "Memory: <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC5439266\" target=\"_blank\" rel=\"noopener\">method of loci training (Dresler et al., 2017)</a>; <a href=\"https://med.stanford.edu/news/all-news/2017/03/memorization-tool-bulks-up-brains-internal-connections.html\" target=\"_blank\" rel=\"noopener\">Stanford summary of that study</a>; <a href=\"https://www.ucl.ac.uk/news/2025/jan/implanting-false-memories-much-harder-claimed-court\" target=\"_blank\" rel=\"noopener\">reanalysis of “lost in the mall”</a>",
     "Thinking: <a href=\"https://www.nature.com/articles/nature.2013.14232\" target=\"_blank\" rel=\"noopener\">Many Labs replication results</a>; <a href=\"https://retractionwatch.com/2017/02/20/placed-much-faith-und\" target=\"_blank\" rel=\"noopener\">Kahneman on the priming chapter</a>",
     "Emotion and motivation: <a href=\"https://experts.umn.edu/en/publications/a-multisite-preregistered-paradigmatic-test-of-the-ego-depletion-/\" target=\"_blank\" rel=\"noopener\">ego depletion multi-lab test</a>; <a href=\"https://www.bps.org.uk/research-digest/adopting-smile-can-make-you-feel-happier-large-global-study-finds\" target=\"_blank\" rel=\"noopener\">Many Smiles facial feedback study</a>",
     "The self: <a href=\"https://journals.sagepub.com/doi/10.1177/25152459231213375\" target=\"_blank\" rel=\"noopener\">dissonance multi-lab replication (2024)</a>; <a href=\"https://www.psychologicalscience.org/news/releases/are-religious-people-better-adjusted-psychologically.html\" target=\"_blank\" rel=\"noopener\">religiosity and self-esteem across countries</a>",
     "Social behaviour: <a href=\"https://www.apa.org/monitor/2009/03/milgram\" target=\"_blank\" rel=\"noopener\">Milgram partial replication</a>; <a href=\"https://sro.sussex.ac.uk/id/eprint/13956/\" target=\"_blank\" rel=\"noopener\">Asch conformity across cultures</a>; <a href=\"https://gwern.net/doc/crime/2020-philpot.pdf\" target=\"_blank\" rel=\"noopener\">CCTV bystander study</a>; <a href=\"https://thepsychologist.bps.org.uk/time-change-story\" target=\"_blank\" rel=\"noopener\">Stanford Prison Experiment reassessment</a>",
     "Personality: <a href=\"https://www.psychologicalscience.org/news/releases/personality-traits-life-outcomes-replication.html\" target=\"_blank\" rel=\"noopener\">personality outcomes replication</a>; <a href=\"https://www.myersbriggs.org/research-and-library/validity-reliability\" target=\"_blank\" rel=\"noopener\">MBTI publisher’s reliability figures</a>; <a href=\"https://www.utoronto.ca/news/little-evidence-linking-five-love-languages-healthy-relationships-researchers-say\" target=\"_blank\" rel=\"noopener\">love languages review</a>",
     "Methods: <a href=\"https://www.pure.ed.ac.uk/ws/files/21474290/RPP.pdf\" target=\"_blank\" rel=\"noopener\">Open Science Collaboration (2015)</a>; <a href=\"https://www.nature.com/articles/466029a\" target=\"_blank\" rel=\"noopener\">WEIRD samples</a>",
     "Myths: <a href=\"https://www.psychologicalscience.org/news/releases/becoming-an-expert-takes-more-than-practice.html\" target=\"_blank\" rel=\"noopener\">deliberate practice meta-analysis</a>; <a href=\"https://bps.org.uk/research-digest/how-form-habit\" target=\"_blank\" rel=\"noopener\">habit formation study</a>"
    ]
   }
  ],
  "subs": []
 }
];
