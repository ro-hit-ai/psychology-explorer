// Topic settings and quizzes. Quiz answers (c) and explanations (why) stay on the server:
// the API sends questions only and checks answers.
export const TOPICS = [
 {
  "id": "biology",
  "n": 1,
  "short": "Biology",
  "tag": "The hardware and its limits",
  "hue": 168,
  "art": "neuron",
  "labs": [
   "hebb"
  ],
  "quiz": [
   {
    "q": "A trait is 50% heritable. What does that tell you about one person?",
    "a": [
     "Half of their trait comes from genes",
     "Nothing directly: heritability describes differences across a population",
     "The trait cannot change with environment",
     "Their parents share 50% of the trait"
    ],
    "c": 1,
    "why": "Heritability is a population statistic about variation. A trait can be 50% heritable and still change a lot with environment."
   },
   {
    "q": "Which description of dopamine fits the evidence best?",
    "a": [
     "The brain's pleasure chemical",
     "A signal for learning and wanting: reward was better or worse than expected",
     "A hormone that makes people trusting",
     "A chemical that is low in depression"
    ],
    "c": 1,
    "why": "Dopamine neurons signal prediction error, which drives learning and wanting more than pleasure itself."
   },
   {
    "q": "London taxi drivers had larger rear hippocampi than controls. What idea does this support?",
    "a": [
     "Left-brain dominance",
     "Plasticity: the brain changes physically with use",
     "Fixed brain structure after childhood",
     "Oxytocin effects on memory"
    ],
    "c": 1,
    "why": "Maguire et al. (2000) is a classic plasticity finding: heavy use of spatial memory went with structural change."
   },
   {
    "q": "What is the evidence status of “people are left-brained or right-brained”?",
    "a": [
     "Strong",
     "Moderate",
     "Contested",
     "Weak or failed"
    ],
    "c": 3,
    "why": "A scan of over 1,000 people found no whole-brain dominance (Nielsen et al., 2013)."
   },
   {
    "q": "An article explains anxiety with a colourful brain scan. What should you do?",
    "a": [
     "Trust it more because it shows the brain",
     "Judge the evidence, since brain pictures make claims sound better without making them better supported",
     "Ignore all neuroscience",
     "Assume the scan proves cause"
    ],
    "c": 1,
    "why": "Brain talk and scans raise how convincing a claim feels, not how well supported it is."
   }
  ]
 },
 {
  "id": "perception",
  "n": 2,
  "short": "Perception",
  "tag": "The brain as a prediction machine",
  "hue": 28,
  "art": "eye",
  "labs": [
   "mullerlyer",
   "cafewall",
   "contrast",
   "kanizsa",
   "necker",
   "grid"
  ],
  "quiz": [
   {
    "q": "In predictive processing, what happens when the senses disagree with the brain's prediction?",
    "a": [
     "The senses are ignored",
     "A prediction error travels upward and updates the guess",
     "You always see the prediction",
     "Attention shuts down"
    ],
    "c": 1,
    "why": "Mismatches update the model. How much they win depends on how reliable the input is."
   },
   {
    "q": "Why do you “see” a person in a coat hanger at night?",
    "a": [
     "Night vision is broken",
     "When input is dark and noisy, expectations dominate",
     "Ghosts",
     "Your eyes are tired of colour"
    ],
    "c": 1,
    "why": "Confidence decides who wins: weak input lets priors fill in more."
   },
   {
    "q": "Why are you worse than a friend at catching typos in your own essay?",
    "a": [
     "You are less careful",
     "You predict what each sentence should say, so the brain skips the error",
     "Friends have better eyesight",
     "Reading speed"
    ],
    "c": 1,
    "why": "Your knowledge of the intended text becomes a strong prediction that overrides what is on the page."
   },
   {
    "q": "About half of viewers missed a gorilla walking through a basketball game. What does this show?",
    "a": [
     "People are lazy",
     "Attention is a filter: you process a small part of the scene in detail",
     "The video was edited",
     "Colour blindness"
    ],
    "c": 1,
    "why": "Inattentional blindness (Simons & Chabris, 1999) is a Strong finding."
   },
   {
    "q": "“Tired people see hills as steeper.” What is the status of findings like this?",
    "a": [
     "Strong",
     "Contested: many may reflect judgment or demand effects, not seeing itself",
     "Proven by predictive processing",
     "Failed in every study"
    ],
    "c": 1,
    "why": "Firestone & Scholl (2016) argued many such effects are not changes in perception."
   }
  ]
 },
 {
  "id": "memory",
  "n": 3,
  "short": "Memory",
  "tag": "Rebuilt every time you recall it",
  "hue": 205,
  "art": "shards",
  "labs": [
   "drm",
   "forgetting"
  ],
  "quiz": [
   {
    "q": "Roughly how many chunks can working memory hold at once?",
    "a": [
     "About 4",
     "Exactly 7",
     "About 20",
     "Unlimited with focus"
    ],
    "c": 0,
    "why": "Cowan (2001) puts it near 4. Miller's 7 plus or minus 2 is now seen as an overestimate."
   },
   {
    "q": "Witnesses asked how fast cars “smashed” gave higher speeds. What does it show?",
    "a": [
     "Memory is a recording",
     "Wording at recall can reshape the memory",
     "People lie to please researchers",
     "Speed is hard to judge"
    ],
    "c": 1,
    "why": "Loftus & Palmer (1974): more people later falsely recalled broken glass too."
   },
   {
    "q": "Which study method has the strongest support?",
    "a": [
     "Rereading notes many times",
     "Practising recall and spacing sessions over days",
     "Highlighting",
     "Cramming the night before"
    ],
    "c": 1,
    "why": "Testing and spacing effects are both labelled Strong."
   },
   {
    "q": "Why does a mind palace work?",
    "a": [
     "It uses spatial memory, an old and strong system, as scaffolding",
     "It increases brain size",
     "It works only for geniuses",
     "It is a placebo"
    ],
    "c": 0,
    "why": "Weak information is attached to strong spatial structure, and vivid odd images encode well."
   },
   {
    "q": "What did the 2025 reanalysis say about the “lost in the mall” false memory?",
    "a": [
     "About 25% fully believed it",
     "Very few, if any, recalled a wholly false event",
     "It proved memories cannot be changed",
     "It was never replicated"
    ],
    "c": 1,
    "why": "The status is Contested: suggestion shapes memory, but wholly false detailed memories may be rarer than claimed."
   }
  ]
 },
 {
  "id": "thinking",
  "n": 4,
  "short": "Thinking",
  "tag": "Shortcuts, reasoning and biases",
  "hue": 48,
  "art": "maze",
  "labs": [
   "crt",
   "anchor"
  ],
  "quiz": [
   {
    "q": "What is a heuristic?",
    "a": [
     "A reasoning error",
     "A shortcut that answers a hard question by quietly answering an easier one",
     "A type of memory",
     "A personality trait"
    ],
    "c": 1,
    "why": "“How common are shark attacks?” becomes “How easily can I recall one?”"
   },
   {
    "q": "What did Kahneman say about his book's priming chapter?",
    "a": [
     "It was fully replicated",
     "He had placed too much faith in underpowered studies",
     "Priming is the strongest effect",
     "Nothing"
    ],
    "c": 1,
    "why": "Social priming is labelled Weak or failed after large replication projects."
   },
   {
    "q": "Which theory says reasoning evolved mainly to persuade and judge others?",
    "a": [
     "Bounded rationality",
     "Argumentative theory (Mercier & Sperber)",
     "Ecological rationality",
     "Predictive processing"
    ],
    "c": 1,
    "why": "It explains why we spot flaws in others' arguments far better than in our own."
   },
   {
    "q": "A jacket says “was ₹8,000, now ₹4,500”. Which effect is at work?",
    "a": [
     "Anchoring",
     "Halo effect",
     "Placebo",
     "Hindsight bias"
    ],
    "c": 0,
    "why": "The first number sets a starting point, and adjustments from it are too small."
   },
   {
    "q": "When is intuition most trustworthy?",
    "a": [
     "Always",
     "For experts with fast, clear feedback, like chess players",
     "For stock pickers",
     "When you feel very confident"
    ],
    "c": 1,
    "why": "Reliable intuition needs a regular environment and quick feedback."
   }
  ]
 },
 {
  "id": "emotion",
  "n": 5,
  "short": "Emotion",
  "tag": "What moves behaviour",
  "hue": 350,
  "art": "ripples",
  "labs": [
   "dopamine"
  ],
  "quiz": [
   {
    "q": "Why can you crave something you no longer enjoy, like scrolling?",
    "a": [
     "Wanting and liking are separate systems",
     "Dopamine detox failed",
     "Willpower ran out",
     "It is always addiction"
    ],
    "c": 0,
    "why": "Berridge: dopamine mainly drives wanting, not the pleasure itself."
   },
   {
    "q": "What did a 36-lab test of ego depletion find?",
    "a": [
     "A large effect",
     "An effect near zero (d = 0.06)",
     "That willpower doubles with rest",
     "It only works in children"
    ],
    "c": 1,
    "why": "The fuel-tank model of self-control is labelled Weak or failed."
   },
   {
    "q": "Which regulation strategy usually works better for wellbeing?",
    "a": [
     "Suppression (hiding the feeling)",
     "Reappraisal (rethinking what the situation means)",
     "Venting by hitting a pillow",
     "Ignoring the body"
    ],
    "c": 1,
    "why": "James Gross's research favours reappraisal. Venting tends to keep anger going."
   },
   {
    "q": "Why are notifications and slot machines so gripping?",
    "a": [
     "They are loud",
     "Unpredictable rewards keep prediction-error signals busy",
     "They release serotonin",
     "People are bored"
    ],
    "c": 1,
    "why": "Dopamine neurons respond most to rewards that are better than expected."
   },
   {
    "q": "Which view says emotions are built from bodily states plus learned concepts?",
    "a": [
     "Basic emotions (Ekman)",
     "Constructed emotion (Barrett)",
     "Behaviourism",
     "Maslow's hierarchy"
    ],
    "c": 1,
    "why": "It predicts that emotions vary by person and culture, and fits the predictive brain."
   }
  ]
 },
 {
  "id": "self",
  "n": 6,
  "short": "The self",
  "tag": "Self-esteem, dissonance and explaining yourself",
  "hue": 265,
  "art": "mirror",
  "labs": [
   "barnum"
  ],
  "quiz": [
   {
    "q": "What happened when 39 labs repeated the $1 vs $20 dissonance study in 2024?",
    "a": [
     "The effect doubled",
     "The core effect was not found",
     "It worked only in the US",
     "It was never run"
    ],
    "c": 1,
    "why": "The classic study is now Contested, though dissonance as a broad idea has other support."
   },
   {
    "q": "In choice blindness studies, what did most people do when their chosen photo was swapped?",
    "a": [
     "Noticed at once",
     "Didn't notice, and explained why they had “chosen” it",
     "Refused to answer",
     "Picked randomly"
    ],
    "c": 1,
    "why": "People infer reasons for their own choices and feel sure of them."
   },
   {
    "q": "What did Baumeister's 2003 review conclude about self-esteem?",
    "a": [
     "It mostly follows success rather than causing it",
     "Raising it improves grades",
     "It is fixed at birth",
     "It is unrelated to anything"
    ],
    "c": 0,
    "why": "The claim that high self-esteem causes success is labelled Weak."
   },
   {
    "q": "Religious people had higher self-esteem only in countries that value religion. This is an example of:",
    "a": [
     "A direct effect of belief",
     "A person-environment fit, found in correlational data",
     "An experiment",
     "A myth"
    ],
    "c": 1,
    "why": "Gebauer et al. (2012): the link depends on fit with the culture, and the design can't show cause."
   },
   {
    "q": "Bem's self-perception theory says you might change an attitude because:",
    "a": [
     "Of inner discomfort",
     "You watch your own behaviour and infer your attitude, as an observer would",
     "Of money",
     "Your genes changed"
    ],
    "c": 1,
    "why": "It is a competing explanation for dissonance findings."
   }
  ]
 },
 {
  "id": "social",
  "n": 7,
  "short": "Social",
  "tag": "Groups, norms and social conditioning",
  "hue": 140,
  "art": "crowd",
  "labs": [
   "asch"
  ],
  "quiz": [
   {
    "q": "Which type of conformity changes what you say but often not what you believe?",
    "a": [
     "Informational influence",
     "Normative influence",
     "Prestige bias",
     "Social learning"
    ],
    "c": 1,
    "why": "Normative influence is about fitting in. Informational influence changes belief."
   },
   {
    "q": "In Asch's studies, what sharply reduced conformity?",
    "a": [
     "Paying people",
     "Having just one ally",
     "Bigger groups",
     "Harder lines"
    ],
    "c": 1,
    "why": "A single dissenter breaks the pressure of unanimity."
   },
   {
    "q": "What did CCTV from three countries show about real public fights?",
    "a": [
     "Nobody helped",
     "Someone intervened in about 9 of 10, and more bystanders made help more likely",
     "Only police helped",
     "Help fell with group size"
    ],
    "c": 1,
    "why": "Philpot et al. (2020) complicate the classic bystander effect."
   },
   {
    "q": "Everyone privately doubts a norm but thinks others accept it. This is:",
    "a": [
     "Groupthink",
     "Pluralistic ignorance",
     "Deindividuation",
     "Halo effect"
    ],
    "c": 1,
    "why": "The silent classroom after “Any questions?” is the everyday example."
   },
   {
    "q": "What is the status of the Stanford Prison Experiment?",
    "a": [
     "Strong",
     "Moderate",
     "Weak or failed: guards were coached, and it was never a controlled experiment",
     "Contested"
    ],
    "c": 2,
    "why": "Treat it as a demonstration, not evidence."
   }
  ]
 },
 {
  "id": "personality",
  "n": 8,
  "short": "Personality",
  "tag": "Dimensions, not boxes",
  "hue": 300,
  "art": "aurora",
  "labs": [
   "mbti"
  ],
  "quiz": [
   {
    "q": "Where do most people sit on a Big Five trait?",
    "a": [
     "At the extremes",
     "Near the middle of a bell curve",
     "In one of 16 types",
     "Exactly on 50"
    ],
    "c": 1,
    "why": "That is why cutting a dimension into two boxes misclassifies so many people."
   },
   {
    "q": "Why do many people get a different MBTI type on retest within weeks?",
    "a": [
     "They are lying",
     "Most score near the middle, so small changes flip a letter",
     "MBTI changes its questions",
     "Personality changes weekly"
    ],
    "c": 1,
    "why": "Types are labelled Weak; Big Five scores predict outcomes better."
   },
   {
    "q": "Where did the Big Five come from?",
    "a": [
     "Brain scans",
     "Clustering the words people use to describe each other (lexical hypothesis)",
     "Jung's theory",
     "Astrology"
    ],
    "c": 1,
    "why": "Openness, conscientiousness, extraversion, agreeableness and neuroticism emerged from language."
   },
   {
    "q": "How does personality tend to change through adulthood?",
    "a": [
     "It doesn't",
     "People become more conscientious and agreeable and less neurotic",
     "People become more neurotic",
     "Only in childhood"
    ],
    "c": 1,
    "why": "This is the “maturity principle”, labelled Strong."
   },
   {
    "q": "What did a 2018 replication find about the marshmallow test?",
    "a": [
     "The link was twice as large",
     "The link was about half as large, and much smaller after accounting for family background",
     "No children waited",
     "It predicted IQ perfectly"
    ],
    "c": 1,
    "why": "Status: Moderate."
   }
  ]
 },
 {
  "id": "methods",
  "n": 9,
  "short": "Methods",
  "tag": "How to know what's true",
  "hue": 190,
  "art": "scatter",
  "labs": [
   "phack"
  ],
  "quiz": [
   {
    "q": "In the 2015 Open Science Collaboration, how many repeated studies came out significant again?",
    "a": [
     "97%",
     "About 36%",
     "About 80%",
     "None"
    ],
    "c": 1,
    "why": "97% of originals were significant; 36% of repeats were, with effects about half as large."
   },
   {
    "q": "What is p-hacking?",
    "a": [
     "Hacking journals",
     "Flexible analysis choices that make almost anything “significant”",
     "Using large samples",
     "Preregistration"
    ],
    "c": 1,
    "why": "Trying several measures, dropping people or stopping early inflates false positives."
   },
   {
    "q": "Which design can show cause and effect?",
    "a": [
     "A survey",
     "An experiment with random assignment",
     "A case study",
     "A correlational study"
    ],
    "c": 1,
    "why": "Random assignment separates cause from third factors."
   },
   {
    "q": "What share of subjects in top journals came from WEIRD countries?",
    "a": [
     "12%",
     "50%",
     "96%",
     "70%"
    ],
    "c": 2,
    "why": "Those countries hold about 12% of the world's population."
   },
   {
    "q": "“Coffee drinkers live longer.” What is the main problem with the implied advice?",
    "a": [
     "Coffee is unhealthy",
     "It is probably correlational: coffee drinkers may differ in income, health or habits",
     "Sample was too big",
     "Nothing"
    ],
    "c": 1,
    "why": "A correlation can't separate cause from reverse cause or a third factor."
   }
  ]
 }
];

export const REF_PAGES = [
 {
  "id": "fallacies",
  "short": "Fallacies",
  "find": "Logical fallacies",
  "hue": 15,
  "art": "maze",
  "labs": [
   "fallacyGame"
  ]
 },
 {
  "id": "biases",
  "short": "Biases",
  "find": "Cognitive biases",
  "hue": 55,
  "art": "ripples",
  "labs": [
   "ebbinghaus",
   "gambler"
  ]
 },
 {
  "id": "myths",
  "short": "Myths",
  "find": "Pop psychology",
  "hue": 330,
  "art": "shards",
  "labs": [
   "mythGame"
  ]
 },
 {
  "id": "checker",
  "short": "Claim checker",
  "find": "How to evaluate",
  "hue": 160,
  "art": "scatter",
  "labs": [
   "checker"
  ]
 },
 {
  "id": "books",
  "short": "Reading",
  "find": "Reading list",
  "hue": 35,
  "art": "aurora",
  "labs": []
 }
];
