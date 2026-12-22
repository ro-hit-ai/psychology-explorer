// The explorer's library: open learning materials, books, a glossary of key concepts,
// a replication tracker and per-topic further reading. All descriptions are written
// for this site. Open materials are linked and credited, not copied.
// Links were checked in December 2026. A study with a `doi` links to it directly;
// any other study links to a title search.

// Free, openly licensed materials that cover every layer here.
export const OPEN = [
  {
    id: "openstax",
    name: "Psychology 2e",
    by: "Rose M. Spielman, William J. Jenkins and Marilyn D. Lovett, OpenStax (2020)",
    kind: "Open textbook",
    licence: "CC BY-NC-SA 4.0",
    url: "https://openstax.org/books/psychology-2e/pages/1-introduction",
    what: "A full introductory textbook, free to read online or download. It covers every layer on this site in 16 chapters, with review questions at the end of each section."
  },
  {
    id: "noba",
    name: "Noba psychology modules",
    by: "Diener Education Fund, founded by Ed and Carol Diener",
    kind: "Open textbook",
    licence: "CC BY-NC-SA 4.0",
    url: "https://www.noba.to/browse-content",
    what: "About a hundred short chapters, each written by a researcher in that field. Good when you want one topic explained by someone who studies it."
  },
  {
    id: "mit",
    name: "9.00SC Introduction to Psychology",
    by: "John Gabrieli, MIT OpenCourseWare (Fall 2011)",
    kind: "Open course",
    licence: "CC BY-NC-SA 4.0",
    url: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
    what: "A complete MIT course with lecture videos, notes and problem sets, taught by a cognitive neuroscientist. Strong on the brain end of the path."
  },
  {
    id: "yale",
    name: "PSYC 110 Introduction to Psychology",
    by: "Paul Bloom, Open Yale Courses (2007)",
    kind: "Open course",
    licence: "CC BY-NC-SA 3.0",
    url: "https://oyc.yale.edu/node/698",
    what: "Twenty lectures by a developmental psychologist, lively and full of examples. Some findings it presents have since been questioned, so check them against the replication tracker here."
  },
  {
    id: "fred",
    name: "FReD, the replication database",
    by: "FORRT (Framework for Open and Reproducible Research Training)",
    kind: "Open data",
    licence: "Open data",
    url: "https://forrt-replications.shinyapps.io/fred_explorer",
    what: "A searchable collection of replication attempts across psychology. Type in a famous effect and see how its repeats turned out."
  },
  {
    id: "osc",
    name: "Estimating the reproducibility of psychological science",
    by: "Open Science Collaboration, Science (2015)",
    kind: "Landmark paper",
    licence: "Open access",
    url: "https://doi.org/10.1126/science.aac4716",
    what: "About 270 researchers repeated 100 published studies. Roughly a third of the repeats found a clear effect, and effects were on average about half their original size."
  }
];

// Where each layer is covered in the open materials.
export const READINGS = {
  biology: [
    ["openstax", "Chapter 3: Biopsychology", "https://openstax.org/books/psychology-2e/pages/3-introduction"],
    ["noba", "Neurons", "https://www.noba.to/modules/neurons"],
    ["noba", "The Brain", "https://www.noba.to/modules/the-brain"]
  ],
  perception: [
    ["openstax", "Chapter 5: Sensation and Perception", "https://openstax.org/books/psychology-2e/pages/5-introduction"],
    ["noba", "Sensation and Perception", "https://www.noba.to/modules/sensation-and-perception"],
    ["noba", "Failures of Awareness: Inattentional Blindness", "https://www.noba.to/modules/failures-of-awareness-the-case-of-inattentional-blindness"]
  ],
  memory: [
    ["openstax", "Chapter 8: Memory", "https://openstax.org/books/psychology-2e/pages/8-introduction"],
    ["noba", "Memory (Encoding, Storage, Retrieval)", "https://www.noba.to/modules/memory-encoding-storage-retrieval"],
    ["noba", "Eyewitness Testimony and Memory Biases", "https://www.noba.to/modules/eyewitness-testimony-and-memory-biases"]
  ],
  thinking: [
    ["openstax", "Chapter 7: Thinking and Intelligence", "https://openstax.org/books/psychology-2e/pages/7-introduction"],
    ["noba", "Judgment and Decision Making", "https://www.noba.to/modules/judgment-and-decision-making"]
  ],
  emotion: [
    ["openstax", "Chapter 10: Motivation and Emotion", "https://openstax.org/books/psychology-2e/pages/10-introduction"],
    ["noba", "Functions of Emotions", "https://www.noba.to/modules/functions-of-emotions"],
    ["noba", "Culture and Emotion", "https://www.noba.to/modules/culture-and-emotion"]
  ],
  self: [
    ["openstax", "Section 12.2: Self-presentation", "https://openstax.org/books/psychology-2e/pages/12-2-self-presentation"],
    ["noba", "Self and Identity", "https://www.noba.to/modules/self-and-identity"],
    ["noba", "Social Comparison", "https://www.noba.to/modules/social-comparison"]
  ],
  social: [
    ["openstax", "Chapter 12: Social Psychology", "https://openstax.org/books/psychology-2e/pages/12-introduction"],
    ["noba", "Conformity and Obedience", "https://www.noba.to/modules/conformity-and-obedience"],
    ["noba", "Persuasion: So Easily Fooled", "https://www.noba.to/modules/persuasion-so-easily-fooled"]
  ],
  personality: [
    ["openstax", "Chapter 11: Personality", "https://openstax.org/books/psychology-2e/pages/11-introduction"],
    ["openstax", "Chapter 9: Lifespan Development", "https://openstax.org/books/psychology-2e/pages/9-introduction"],
    ["noba", "Personality Traits", "https://www.noba.to/modules/personality-traits"],
    ["noba", "Personality Stability and Change", "https://www.noba.to/modules/personality-stability-and-change"]
  ],
  methods: [
    ["openstax", "Chapter 2: Psychological Research", "https://openstax.org/books/psychology-2e/pages/2-introduction"],
    ["noba", "Research Designs", "https://www.noba.to/modules/research-designs"],
    ["noba", "Statistical Thinking", "https://www.noba.to/modules/statistical-thinking"],
    ["noba", "The Replication Crisis in Psychology", "https://www.noba.to/modules/the-replication-crisis-in-psychology"]
  ]
};

// Books, sorted by layer. level: intro (popular, start here), deep (popular but demanding),
// text (a university textbook).
export const BOOKS = [
  { topic: "biology", title: "Behave", by: "Robert Sapolsky", year: 2017, level: "deep", why: "Takes one act and explains it at every timescale, from the second before to evolution. The best single book for how the layers fit together." },
  { topic: "biology", title: "Blueprint", by: "Robert Plomin", year: 2018, level: "intro", why: "What twin and DNA studies show about heritability, from a leading behaviour geneticist. Its strongest claims about prediction are debated." },
  { topic: "biology", title: "Cognitive Neuroscience: The Biology of the Mind", by: "Michael Gazzaniga, Richard Ivry and George Mangun", year: 2018, level: "text", why: "The standard university textbook for how brain systems produce thought." },
  { topic: "perception", title: "Being You", by: "Anil Seth", year: 2021, level: "intro", why: "The brain as a prediction machine, and what that means for consciousness." },
  { topic: "perception", title: "The Invisible Gorilla", by: "Christopher Chabris and Daniel Simons", year: 2010, level: "intro", why: "By the authors of the gorilla study: why attention, memory and confidence mislead us." },
  { topic: "memory", title: "The Seven Sins of Memory", by: "Daniel Schacter", year: 2001, level: "intro", why: "Seven predictable ways memory fails, and why each one is a side effect of a useful system." },
  { topic: "memory", title: "Make It Stick", by: "Peter Brown, Henry Roediger and Mark McDaniel", year: 2014, level: "intro", why: "Retrieval practice, spacing and interleaving, from the researchers who tested them." },
  { topic: "memory", title: "Memory", by: "Alan Baddeley, Michael Eysenck and Michael Anderson", year: 2020, level: "text", why: "A thorough textbook by the scientist behind the working memory model." },
  { topic: "thinking", title: "Thinking, Fast and Slow", by: "Daniel Kahneman", year: 2011, level: "deep", why: "Heuristics, biases and prospect theory from a Nobel laureate. The chapter on priming has not held up." },
  { topic: "thinking", title: "Noise", by: "Daniel Kahneman, Olivier Sibony and Cass Sunstein", year: 2021, level: "intro", why: "Why judgements by doctors, judges and hiring panels vary so much, and how to reduce it." },
  { topic: "thinking", title: "The Enigma of Reason", by: "Hugo Mercier and Dan Sperber", year: 2017, level: "deep", why: "Argues that reasoning evolved for persuading others, which explains confirmation bias." },
  { topic: "thinking", title: "How We Know What Isn't So", by: "Thomas Gilovich", year: 1991, level: "intro", why: "A short classic on how sensible people come to believe false things." },
  { topic: "emotion", title: "How Emotions Are Made", by: "Lisa Feldman Barrett", year: 2017, level: "deep", why: "The constructed-emotion view, the main challenge to the idea of a few basic emotions." },
  { topic: "emotion", title: "The Expression of the Emotions in Man and Animals", by: "Charles Darwin", year: 1872, level: "deep", why: "The original case for universal emotional expressions. Free in the public domain." },
  { topic: "self", title: "Mistakes Were Made (But Not by Me)", by: "Carol Tavris and Elliot Aronson", year: 2007, level: "intro", why: "Cognitive dissonance in daily life, co-written by one of its pioneers." },
  { topic: "self", title: "Strangers to Ourselves", by: "Timothy Wilson", year: 2002, level: "intro", why: "Why introspection is a poor guide to our own motives." },
  { topic: "social", title: "Influence", by: "Robert Cialdini", year: 2021, level: "intro", why: "Social proof, reciprocity and the other levers of persuasion, with real cases." },
  { topic: "social", title: "The Person and the Situation", by: "Lee Ross and Richard Nisbett", year: 1991, level: "deep", why: "A careful classic on how strongly situations shape behaviour." },
  { topic: "social", title: "The Social Animal", by: "Elliot Aronson", year: 2018, level: "text", why: "A readable textbook of social psychology, updated across many editions." },
  { topic: "social", title: "The Secret of Our Success", by: "Joseph Henrich", year: 2015, level: "deep", why: "How humans learn culture by copying, and why beliefs spread without being examined." },
  { topic: "social", title: "The Righteous Mind", by: "Jonathan Haidt", year: 2012, level: "intro", why: "Why groups divide over moral and political views. Some of its claims are debated." },
  { topic: "personality", title: "Personality", by: "Daniel Nettle", year: 2007, level: "intro", why: "A short, evidence-based introduction to the Big Five." },
  { topic: "personality", title: "The Nurture Assumption", by: "Judith Rich Harris", year: 1998, level: "deep", why: "A provocative argument that peers shape children more than parenting style does." },
  { topic: "methods", title: "Science Fictions", by: "Stuart Ritchie", year: 2020, level: "intro", why: "Fraud, bias, negligence and hype in research, and how to read studies." },
  { topic: "methods", title: "How to Think Straight About Psychology", by: "Keith Stanovich", year: 2018, level: "intro", why: "The best short guide to judging psychology claims, used in many university courses." },
  { topic: "methods", title: "50 Great Myths of Popular Psychology", by: "Scott Lilienfeld, Steven Jay Lynn, John Ruscio and Barry Beyerstein", year: 2010, level: "intro", why: "Short chapters that test common beliefs against the evidence." },
  { topic: "methods", title: "Psychology", by: "David Myers and Nathan DeWall", year: 2021, level: "text", why: "One of the most widely used introductory textbooks, clear and well referenced." }
];

// Key concepts for the glossary and flashcards, in plain words.
export const CONCEPTS = [
  // Biology
  { topic: "biology", term: "Neuron", def: "A cell that carries signals as electrical pulses and passes them on with chemicals at junctions called synapses." },
  { topic: "biology", term: "Neurotransmitter", def: "A chemical a neuron releases to excite or quiet the next one. Examples are glutamate, GABA, dopamine and serotonin." },
  { topic: "biology", term: "Plasticity", def: "The brain's ability to change its connections and structure with experience, throughout life." },
  { topic: "biology", term: "Heritability", def: "The share of differences in a trait across a population that goes with genetic differences. It says nothing about one person." },
  { topic: "biology", term: "Reward prediction error", def: "The dopamine signal that fires when an outcome is better or worse than expected, and drives learning." },
  { topic: "biology", term: "HPA axis", def: "The stress chain from hypothalamus to pituitary to adrenal glands, which ends in the release of cortisol." },
  // Perception
  { topic: "perception", term: "Predictive processing", def: "The idea that the brain constantly guesses what it will sense and uses input mainly to correct the guess." },
  { topic: "perception", term: "Top-down processing", def: "Perception shaped by expectations, knowledge and context rather than by the raw signal alone." },
  { topic: "perception", term: "Inattentional blindness", def: "Failing to see something plainly visible because attention is on something else." },
  { topic: "perception", term: "Change blindness", def: "Missing a large change in a scene when it happens during a blink, cut or distraction." },
  { topic: "perception", term: "Signal detection theory", def: "A way to separate how sensitive someone is to a signal from how willing they are to say yes." },
  { topic: "perception", term: "Perceptual set", def: "A readiness to perceive things in a particular way, created by recent experience or expectation." },
  // Memory
  { topic: "memory", term: "Working memory", def: "The small, short-lived system that holds and works on a few pieces of information at once." },
  { topic: "memory", term: "Encoding", def: "Turning an experience into a lasting memory trace. Meaning and attention make encoding stronger." },
  { topic: "memory", term: "Reconsolidation", def: "When a recalled memory becomes changeable again before it is stored, so recall can alter it." },
  { topic: "memory", term: "Misinformation effect", def: "When information given after an event changes how the event is remembered." },
  { topic: "memory", term: "Testing effect", def: "Practising recall improves long-term memory more than rereading does. Also called retrieval practice." },
  { topic: "memory", term: "Spacing effect", def: "Study spread over time is remembered better than the same amount of study crammed together." },
  // Thinking
  { topic: "thinking", term: "Heuristic", def: "A mental shortcut that gives a fast, usually good-enough answer, and fails in predictable ways." },
  { topic: "thinking", term: "Availability heuristic", def: "Judging how likely something is by how easily examples come to mind." },
  { topic: "thinking", term: "Anchoring", def: "Estimates pulled toward a number seen first, even an irrelevant one." },
  { topic: "thinking", term: "Base-rate neglect", def: "Ignoring how common something is overall when judging a single case." },
  { topic: "thinking", term: "Loss aversion", def: "Losses feel larger than equal gains, so people avoid risks that could lose what they have." },
  { topic: "thinking", term: "Motivated reasoning", def: "Reasoning that works toward a conclusion you want, by searching for and trusting the evidence that fits." },
  // Emotion
  { topic: "emotion", term: "Appraisal", def: "Your evaluation of what a situation means for you, which shapes the emotion you feel." },
  { topic: "emotion", term: "Constructed emotion", def: "The view that the brain builds emotions from body signals, concepts and context rather than triggering fixed programmes." },
  { topic: "emotion", term: "Basic emotions", def: "The view that a few emotions, such as fear and anger, are universal with recognisable expressions." },
  { topic: "emotion", term: "Intrinsic motivation", def: "Doing something because it is interesting or satisfying in itself, not for a reward." },
  { topic: "emotion", term: "Emotion regulation", def: "The ways people change which emotions they have and how strongly, such as reappraisal or suppression." },
  { topic: "emotion", term: "Interoception", def: "Sensing the internal state of the body, such as heartbeat, breathing and hunger." },
  // Self
  { topic: "self", term: "Cognitive dissonance", def: "The discomfort of holding conflicting beliefs or acting against them, which pushes people to change one." },
  { topic: "self", term: "Self-serving bias", def: "Taking credit for success and blaming circumstances for failure." },
  { topic: "self", term: "Self-esteem", def: "How positively a person evaluates themselves overall. It relates to wellbeing but causes less than once thought." },
  { topic: "self", term: "Sociometer theory", def: "The idea that self-esteem works as a gauge of how accepted and valued you are by others." },
  { topic: "self", term: "Confabulation", def: "Giving a confident but invented explanation for your own behaviour without knowing you made it up." },
  { topic: "self", term: "Social comparison", def: "Judging your own abilities and worth by comparing yourself with other people." },
  // Social
  { topic: "social", term: "Conformity", def: "Changing behaviour or beliefs to match a group, from a wish to be right or to fit in." },
  { topic: "social", term: "Obedience", def: "Following direct orders from someone seen as an authority." },
  { topic: "social", term: "Social norm", def: "A shared expectation about how people in a group behave or should behave." },
  { topic: "social", term: "Fundamental attribution error", def: "Explaining other people's behaviour by their character while underrating the situation." },
  { topic: "social", term: "Bystander effect", def: "In the lab, each person is less likely to help when others are present. Real-world footage shows groups often do help." },
  { topic: "social", term: "In-group bias", def: "Favouring members of your own group, even when the groups are arbitrary." },
  // Personality
  { topic: "personality", term: "Big Five", def: "Five broad trait dimensions: openness, conscientiousness, extraversion, agreeableness and neuroticism." },
  { topic: "personality", term: "Trait", def: "A relatively stable tendency to think, feel and act in certain ways across situations." },
  { topic: "personality", term: "Rank-order stability", def: "How well people keep their position relative to others on a trait over the years." },
  { topic: "personality", term: "Maturity principle", def: "On average people grow more conscientious, agreeable and emotionally stable as they age." },
  { topic: "personality", term: "Person–situation debate", def: "The argument over how much behaviour follows from traits versus situations. The answer is both." },
  { topic: "personality", term: "Typology", def: "Sorting people into types such as in the MBTI. Traits are continuous, so types lose information." },
  // Methods
  { topic: "methods", term: "Replication", def: "Repeating a study to see whether its result holds. A direct replication copies the method as closely as possible." },
  { topic: "methods", term: "p-hacking", def: "Trying analyses until one gives a significant result, then reporting only that one." },
  { topic: "methods", term: "Preregistration", def: "Publicly recording the hypotheses and analysis plan before collecting data." },
  { topic: "methods", term: "Effect size", def: "How big a difference or relationship is, as opposed to whether it is statistically significant." },
  { topic: "methods", term: "Statistical power", def: "The chance a study will detect a real effect of a given size. Small samples have low power." },
  { topic: "methods", term: "Publication bias", def: "Positive results get published more than null ones, which makes effects look bigger than they are." }
];

// Famous findings and what happened when researchers tried to repeat them.
// status: holds (replicated well), mixed (smaller or narrower than claimed),
// failed (large repeats found no effect), discredited (serious problems with the original).
export const REPLICATIONS = [
  {
    id: "anchoring", topic: "thinking", name: "Anchoring", status: "holds",
    claim: "An arbitrary number pulls later estimates toward it.",
    original: { by: "Tversky and Kahneman", year: 1974, title: "Judgment under uncertainty: Heuristics and biases", in: "Science" },
    test: { by: "Klein and colleagues (Many Labs 1)", year: 2014, title: "Investigating variation in replicability: A “many labs” replication project", in: "Social Psychology" },
    verdict: "Repeated in 36 samples, with some of the largest effects in the project."
  },
  {
    id: "lossaversion", topic: "thinking", name: "Prospect theory and loss aversion", status: "holds",
    claim: "People weigh losses more than equal gains and treat risk differently for each.",
    original: { by: "Kahneman and Tversky", year: 1979, title: "Prospect theory: An analysis of decision under risk", in: "Econometrica" },
    test: { by: "Ruggeri and colleagues", year: 2020, title: "Replicating patterns of prospect theory for decision under risk", in: "Nature Human Behaviour" },
    verdict: "The main patterns repeated across 19 countries. How large loss aversion is, and when it appears, is still debated."
  },
  {
    id: "misinfo", topic: "memory", name: "The misinformation effect", status: "holds",
    claim: "A leading question after an event changes how it is remembered.",
    original: { by: "Loftus and Palmer", year: 1974, title: "Reconstruction of automobile destruction: An example of the interaction between language and memory", in: "Journal of Verbal Learning and Verbal Behavior" },
    test: { by: "Loftus", year: 2005, title: "Planting misinformation in the human mind: A 30-year investigation of the malleability of memory", in: "Learning & Memory" },
    verdict: "Repeated in hundreds of studies, and central to how eyewitness evidence is now handled."
  },
  {
    id: "testing", topic: "memory", name: "The testing effect", status: "holds",
    claim: "Practising recall beats rereading for long-term memory.",
    original: { by: "Roediger and Karpicke", year: 2006, title: "Test-enhanced learning: Taking memory tests improves long-term retention", in: "Psychological Science" },
    test: { by: "Rowland", year: 2014, title: "The effect of testing versus restudy on retention: A meta-analytic review of the testing effect", in: "Psychological Bulletin" },
    verdict: "A meta-analysis of over 150 comparisons found a reliable, moderate benefit."
  },
  {
    id: "gorilla", topic: "perception", name: "Inattentional blindness", status: "holds",
    claim: "People counting basketball passes often miss a person in a gorilla suit.",
    original: { by: "Simons and Chabris", year: 1999, title: "Gorillas in our midst: Sustained inattentional blindness for dynamic events", in: "Perception" },
    test: { by: "Simons", year: 2010, title: "Monkeying around with the gorillas in our midst: Familiarity with an inattentional-blindness task does not improve the detection of unexpected events", in: "i-Perception" },
    verdict: "Repeated many times. Expecting a gorilla helps you see it, but not other surprises."
  },
  {
    id: "asch", topic: "social", name: "Asch conformity", status: "holds",
    claim: "People often agree with a group's obviously wrong answer.",
    original: { by: "Asch", year: 1956, title: "Studies of independence and conformity: A minority of one against a unanimous majority", in: "Psychological Monographs" },
    test: { by: "Bond and Smith", year: 1996, title: "Culture and conformity: A meta-analysis of studies using Asch's line judgment task", in: "Psychological Bulletin" },
    verdict: "Found in 133 studies across 17 countries, stronger in collectivist cultures and weaker in the US over time."
  },
  {
    id: "milgram", topic: "social", name: "Milgram obedience", status: "mixed",
    claim: "Most people will give dangerous shocks when an authority insists.",
    original: { by: "Milgram", year: 1963, title: "Behavioral study of obedience", in: "Journal of Abnormal and Social Psychology" },
    test: { by: "Burger", year: 2009, title: "Replicating Milgram: Would people still obey today?", in: "American Psychologist" },
    verdict: "A partial repeat, stopped at 150 volts for ethics, found obedience only a little lower. Archive work shows many participants doubted the setup, and why people obeyed is debated."
  },
  {
    id: "bystander", topic: "social", name: "The bystander effect", status: "mixed",
    claim: "People are less likely to help when others are around.",
    original: { by: "Darley and Latané", year: 1968, title: "Bystander intervention in emergencies: Diffusion of responsibility", in: "Journal of Personality and Social Psychology" },
    test: { by: "Philpot and colleagues", year: 2020, title: "Would I be helped? Cross-national CCTV footage shows that intervention is the norm in public conflicts", in: "American Psychologist" },
    verdict: "Holds for each individual in lab studies. In real street conflicts on CCTV, someone helped in about 9 of 10 cases, and more bystanders made help more likely."
  },
  {
    id: "spe", topic: "social", name: "The Stanford prison experiment", status: "discredited",
    claim: "Ordinary people given the role of guard turn cruel on their own.",
    original: { by: "Haney, Banks and Zimbardo", year: 1973, title: "Interpersonal dynamics in a simulated prison", in: "International Journal of Criminology and Penology" },
    test: { by: "Le Texier", year: 2019, title: "Debunking the Stanford Prison Experiment", in: "American Psychologist" },
    verdict: "Archive recordings show guards were coached toward harshness. A later BBC prison study by Reicher and Haslam found no such slide into cruelty."
  },
  {
    id: "egodep", topic: "emotion", name: "Ego depletion", status: "failed",
    claim: "Self-control draws on a limited resource that runs down with use.",
    original: { by: "Baumeister and colleagues", year: 1998, title: "Ego depletion: Is the active self a limited resource?", in: "Journal of Personality and Social Psychology" },
    test: { by: "Vohs and colleagues", year: 2021, title: "A multisite preregistered paradigmatic test of the ego-depletion effect", in: "Psychological Science" },
    verdict: "Two large multi-lab tests, in 2016 and 2021, found effects close to zero."
  },
  {
    id: "facialfb", topic: "emotion", name: "Facial feedback", status: "mixed",
    claim: "Holding a pen in your teeth to force a smile makes cartoons funnier.",
    original: { by: "Strack, Martin and Stepper", year: 1988, title: "Inhibiting and facilitating conditions of the human smile", in: "Journal of Personality and Social Psychology" },
    test: { by: "Coles and colleagues (Many Smiles Collaboration)", year: 2022, title: "A multi-lab test of the facial feedback hypothesis by the Many Smiles Collaboration", in: "Nature Human Behaviour" },
    verdict: "The pen method failed in a 17-lab repeat (2016) and again in 2022. Deliberately posing or copying a smile did lift mood slightly, in 3,878 people across 19 countries."
  },
  {
    id: "powerpose", topic: "emotion", name: "Power posing", status: "failed",
    claim: "Two minutes in an expansive pose raises testosterone and risk-taking.",
    original: { by: "Carney, Cuddy and Yap", year: 2010, title: "Power posing: Brief nonverbal displays affect neuroendocrine levels and risk tolerance", in: "Psychological Science" },
    test: { by: "Ranehill and colleagues", year: 2015, title: "Assessing the robustness of power posing: No effect on hormones and risk tolerance in a large sample of men and women", in: "Psychological Science" },
    verdict: "No effect on hormones or risk. The original first author later said she no longer believes the effect. A small effect on feeling powerful may remain."
  },
  {
    id: "oxytocin", topic: "biology", name: "Oxytocin and trust", status: "failed",
    claim: "A sniff of oxytocin makes people more trusting.",
    original: { by: "Kosfeld and colleagues", year: 2005, title: "Oxytocin increases trust in humans", in: "Nature" },
    test: { by: "Nave, Camerer and McCullough", year: 2015, title: "Does oxytocin increase trust in humans? A critical review of research", in: "Perspectives on Psychological Science" },
    verdict: "Repeats were mostly null, and the review concluded that the evidence for a reliable effect on trust is weak."
  },
  {
    id: "twins", topic: "biology", name: "Heritability from twin studies", status: "holds",
    claim: "Most human traits are partly heritable.",
    original: { by: "Twin studies from the 1920s onward" },
    test: { by: "Polderman and colleagues", year: 2015, title: "Meta-analysis of the heritability of human traits based on fifty years of twin studies", in: "Nature Genetics" },
    verdict: "Across 17,804 traits from 2,748 studies, the average heritability was about 49%. No trait was zero."
  },
  {
    id: "serotonin", topic: "biology", name: "Depression as low serotonin", status: "failed",
    claim: "Depression is caused by a serotonin imbalance.",
    original: { by: "The monoamine hypothesis, popularised by antidepressant marketing in the 1990s" },
    test: { by: "Moncrieff and colleagues", year: 2022, title: "The serotonin theory of depression: A systematic umbrella review of the evidence", in: "Molecular Psychiatry" },
    verdict: "No consistent evidence that depression is caused by low serotonin. This review is itself debated, and antidepressants can still help some people."
  },
  {
    id: "elderly", topic: "thinking", name: "Elderly priming", status: "failed",
    claim: "Reading words about old age makes people walk more slowly.",
    original: { by: "Bargh, Chen and Burrows", year: 1996, title: "Automaticity of social behavior: Direct effects of trait construct and stereotype activation on action", in: "Journal of Personality and Social Psychology" },
    test: { by: "Doyen and colleagues", year: 2012, title: "Behavioral priming: It's all in the mind, but whose mind?", in: "PLoS ONE" },
    verdict: "With infrared timing there was no effect, unless the experimenters expected one. It became a symbol of the replication crisis."
  },
  {
    id: "dunning", topic: "self", name: "Dunning–Kruger effect", status: "mixed",
    claim: "The least skilled overrate themselves the most.",
    original: { by: "Kruger and Dunning", year: 1999, title: "Unskilled and unaware of it: How difficulties in recognizing one's own incompetence lead to inflated self-assessments", in: "Journal of Personality and Social Psychology" },
    test: { by: "Gignac and Zajenkowski", year: 2020, title: "The Dunning-Kruger effect is (mostly) a statistical artefact", in: "Intelligence" },
    verdict: "The well-known graph appears even with random data, through regression to the mean. A smaller real effect may remain."
  },
  {
    id: "dissonance", topic: "self", name: "Induced-compliance dissonance", status: "failed",
    claim: "Arguing for a view you disagree with, by choice, shifts your attitude toward it.",
    original: { by: "Festinger and Carlsmith", year: 1959, title: "Cognitive consequences of forced compliance", in: "Journal of Abnormal and Social Psychology" },
    test: { by: "Vaidis and colleagues", year: 2024, title: "A multilab replication of the induced-compliance paradigm of cognitive dissonance", in: "Advances in Methods and Practices in Psychological Science", doi: "10.1177/25152459231213375" },
    verdict: "In 39 labs across 19 countries, writing the essay shifted attitudes a little, but having a free choice made no difference, and that difference is what the theory predicts."
  },
  {
    id: "stthreat", topic: "self", name: "Stereotype threat", status: "mixed",
    claim: "Reminding people of a negative stereotype about their group lowers their test scores.",
    original: { by: "Steele and Aronson", year: 1995, title: "Stereotype threat and the intellectual test performance of African Americans", in: "Journal of Personality and Social Psychology" },
    test: { by: "Flore, Mulder and Wicherts", year: 2018, title: "The influence of gender stereotype threat on mathematics test scores of Dutch high school students: A registered report", in: "Comprehensive Results in Social Psychology", doi: "10.1080/23743603.2018.1559647" },
    verdict: "A large preregistered study of 2,064 Dutch high school students found no effect, and meta-analyses suggest publication bias. Smaller effects in some settings are still argued for."
  },
  {
    id: "mindset", topic: "personality", name: "Growth mindset interventions", status: "mixed",
    claim: "Teaching that ability can grow raises school grades.",
    original: { by: "Blackwell, Trzesniewski and Dweck", year: 2007, title: "Implicit theories of intelligence predict achievement across an adolescent transition", in: "Child Development" },
    test: { by: "Yeager and colleagues", year: 2019, title: "A national experiment reveals where a growth mindset improves achievement", in: "Nature" },
    verdict: "A short online lesson raised grades slightly for lower-achieving students. Meta-analyses find small average effects."
  },
  {
    id: "marshmallow", topic: "personality", name: "The marshmallow test", status: "mixed",
    claim: "A preschooler's ability to wait for a treat predicts success years later.",
    original: { by: "Shoda, Mischel and Peake", year: 1990, title: "Predicting adolescent cognitive and self-regulatory competencies from preschool delay of gratification", in: "Developmental Psychology" },
    test: { by: "Watts, Duncan and Quan", year: 2018, title: "Revisiting the marshmallow test: A conceptual replication investigating links between early delay of gratification and later outcomes", in: "Psychological Science" },
    verdict: "With a larger, more varied sample, the link was about half as strong, and mostly disappeared once family background was accounted for."
  },
  {
    id: "bigfive", topic: "personality", name: "Big Five traits predict life outcomes", status: "holds",
    claim: "Trait scores predict health, relationships and work.",
    original: { by: "Roberts and colleagues", year: 2007, title: "The power of personality: The comparative validity of personality traits, socioeconomic status, and cognitive ability for predicting important life outcomes", in: "Perspectives on Psychological Science" },
    test: { by: "Soto", year: 2019, title: "How replicable are links between personality traits and consequential life outcomes? The Life Outcomes of Personality Replication Project", in: "Psychological Science" },
    verdict: "87% of 78 trait–outcome links repeated, though often at a smaller size."
  },
  {
    id: "learningstyles", topic: "methods", name: "Learning styles", status: "failed",
    claim: "Teaching to a student's preferred style, such as visual, improves learning.",
    original: { by: "Popular teaching advice since the 1970s" },
    test: { by: "Pashler, McDaniel, Rohrer and Bjork", year: 2008, title: "Learning styles: Concepts and evidence", in: "Psychological Science in the Public Interest" },
    verdict: "Very few studies used a design that could test the idea, and those that did found no support."
  },
  {
    id: "osc", topic: "methods", name: "Psychology's reproducibility", status: "mixed",
    claim: "Published significant findings in top journals are usually real.",
    original: { by: "100 studies published in three leading psychology journals", year: 2008 },
    test: { by: "Open Science Collaboration", year: 2015, title: "Estimating the reproducibility of psychological science", in: "Science", doi: "10.1126/science.aac4716" },
    verdict: "About 36% of repeats were significant, and effects were about half the original size. Cognitive findings held up better than social ones."
  }
];

// Paper links: a DOI where one was checked, otherwise a search for the exact title.
export const paperUrl = p => p.doi ? "https://doi.org/" + p.doi : "https://scholar.google.com/scholar?q=" + encodeURIComponent(`"${p.title}"`);

// Three things to remember from each layer, shown at the top of its page.
export const TAKEAWAYS = {
  biology: [
    "Learning is mostly connections between neurons getting stronger or weaker with use.",
    "Brain chemicals do jobs, not feelings: dopamine signals that a result was better or worse than expected.",
    "Genes and hormones shift the odds of a behaviour. They rarely decide it alone."
  ],
  perception: [
    "Your brain predicts what it will see and hear, then uses the senses mostly to correct the guess.",
    "When the input is unclear, expectation wins. That is how illusions work.",
    "Attention lets in only a small part of the scene, so you can miss things in plain view."
  ],
  memory: [
    "Memories are rebuilt each time you recall them, so confidence is no proof of accuracy.",
    "Working memory holds about four chunks at once.",
    "Testing yourself and spacing out study beat rereading."
  ],
  thinking: [
    "Heuristics swap a hard question for an easier one. They are usually good enough and fail in predictable ways.",
    "Slow, careful thinking can check fast intuition, but often it just defends the first answer.",
    "When a conclusion matters to you, you look harder for evidence that supports it."
  ],
  emotion: [
    "An emotion combines a body state with how you read the situation.",
    "Feelings carry information about value and danger, and good decisions need them.",
    "Wanting and liking are separate systems, which is why you can crave what you no longer enjoy."
  ],
  self: [
    "Self-esteem may work as a gauge of how accepted you feel by others.",
    "When actions and beliefs clash, people often change the belief to fit the action.",
    "People often don't know why they acted, and invent a reason after the fact."
  ],
  social: [
    "People conform to be right and to fit in. The second often changes only what they say.",
    "Groups become part of who you are, which makes you favour insiders.",
    "Situations shape behaviour more than people expect, and the most dramatic classic studies are weaker than their fame."
  ],
  personality: [
    "Traits are tendencies that change the odds of a behaviour. They don't decide any one act.",
    "The Big Five are continuous dimensions, and most people sit near the middle of each.",
    "Personality is fairly stable, yet most people grow kinder and calmer with age."
  ],
  methods: [
    "Small samples, flexible analysis and publication bias let false findings into print.",
    "A single study is a clue. Large repeats with plans fixed in advance are the test.",
    "Ask how big an effect is, not only whether it is significant."
  ]
};
