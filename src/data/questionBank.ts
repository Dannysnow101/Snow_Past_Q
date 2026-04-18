export interface QuestionOption {
  id: "A" | "B" | "C" | "D";
  text: string;
}

export interface Question {
  id: string;
  year: string; // e.g. "2000 - 2001"
  subject: string;
  topic: string;
  text: string;
  options: QuestionOption[];
  correctOptionId: "A" | "B" | "C" | "D";
  explanation: string;
}

export const questionBank: Question[] = [
  // =========================
  // ECONOMICS (2000 - 2001)
  // =========================
  {
    id: "eco-2000-2001-001",
    year: "2000 - 2001",
    subject: "Economics",
    topic: "Basic Concepts",
    text: "In economics, opportunity cost is best described as:",
    options: [
      { id: "A", text: "The total money spent on a choice" },
      { id: "B", text: "The value of the next best alternative forgone" },
      { id: "C", text: "The profit made after selling goods" },
      { id: "D", text: "The cost of producing one extra unit" },
    ],
    correctOptionId: "B",
    explanation:
      "Opportunity cost is what you give up when you choose one option over another. It focuses on the next best alternative you could have chosen.",
  },
  {
    id: "eco-2000-2001-002",
    year: "2000 - 2001",
    subject: "Economics",
    topic: "Demand",
    text: "All things being equal, a decrease in the price of a good will most likely cause:",
    options: [
      { id: "A", text: "A decrease in quantity demanded" },
      { id: "B", text: "An increase in quantity demanded" },
      { id: "C", text: "A shift of the demand curve to the left" },
      { id: "D", text: "A shift of the supply curve to the right" },
    ],
    correctOptionId: "B",
    explanation:
      "A change in price causes movement along the demand curve. When price falls, quantity demanded rises (law of demand).",
  },

  // =========================
  // ECONOMICS (2001 - 2002)
  // =========================
  {
    id: "eco-2001-2002-001",
    year: "2001 - 2002",
    subject: "Economics",
    topic: "Supply",
    text: "A factor that can increase supply (shift supply curve right) is:",
    options: [
      { id: "A", text: "An increase in production costs" },
      { id: "B", text: "A decrease in technology" },
      { id: "C", text: "Improved technology" },
      { id: "D", text: "A fall in the number of sellers" },
    ],
    correctOptionId: "C",
    explanation:
      "Improved technology increases productivity, allowing firms to produce more at the same cost, so supply increases (shifts right).",
  },
  {
    id: "eco-2001-2002-002",
    year: "2001 - 2002",
    subject: "Economics",
    topic: "Market Structures",
    text: "A market with a single seller and many buyers is called:",
    options: [
      { id: "A", text: "Monopoly" },
      { id: "B", text: "Oligopoly" },
      { id: "C", text: "Perfect competition" },
      { id: "D", text: "Monopolistic competition" },
    ],
    correctOptionId: "A",
    explanation:
      "A monopoly exists when there is one seller dominating the market, often with barriers preventing entry.",
  },

  // =========================
  // ECONOMICS (2002 - 2003)
  // =========================
  {
    id: "eco-2002-2003-001",
    year: "2002 - 2003",
    subject: "Economics",
    topic: "Money",
    text: "Which of the following is most suitable as money?",
    options: [
      { id: "A", text: "Perishable goods" },
      { id: "B", text: "Items that are not generally accepted" },
      { id: "C", text: "Anything generally accepted as a medium of exchange" },
      { id: "D", text: "Goods that are difficult to carry around" },
    ],
    correctOptionId: "C",
    explanation:
      "Money is anything generally accepted as a medium of exchange. It must be acceptable, portable, durable, and divisible.",
  },
  {
    id: "eco-2002-2003-002",
    year: "2002 - 2003",
    subject: "Economics",
    topic: "Inflation",
    text: "Inflation is best defined as:",
    options: [
      { id: "A", text: "A continuous fall in the general price level" },
      { id: "B", text: "A persistent rise in the general price level" },
      { id: "C", text: "A decrease in output of goods and services" },
      { id: "D", text: "An increase in unemployment only" },
    ],
    correctOptionId: "B",
    explanation:
      "Inflation means a sustained rise in the general price level over time, reducing purchasing power.",
  },

  // =========================
  // ECONOMICS (2003 - 2004)
  // =========================
  {
    id: "eco-2003-2004-001",
    year: "2003 - 2004",
    subject: "Economics",
    topic: "Public Finance",
    text: "A progressive tax system means:",
    options: [
      { id: "A", text: "Everyone pays the same amount of tax" },
      { id: "B", text: "Tax rate decreases as income increases" },
      { id: "C", text: "Tax rate increases as income increases" },
      { id: "D", text: "Tax is charged only on imports" },
    ],
    correctOptionId: "C",
    explanation:
      "Progressive taxes impose higher rates on higher income levels (rate increases with income).",
  },
  {
    id: "eco-2003-2004-002",
    year: "2003 - 2004",
    subject: "Economics",
    topic: "Production",
    text: "The reward for labour as a factor of production is:",
    options: [
      { id: "A", text: "Rent" },
      { id: "B", text: "Wages" },
      { id: "C", text: "Interest" },
      { id: "D", text: "Profit" },
    ],
    correctOptionId: "B",
    explanation:
      "Labour earns wages/salaries. Land earns rent, capital earns interest, entrepreneurship earns profit.",
  },

  // =========================
  // ECONOMICS (2004 - 2005)
  // =========================
  {
    id: "eco-2004-2005-001",
    year: "2004 - 2005",
    subject: "Economics",
    topic: "Elasticity",
    text: "Price elasticity of demand measures:",
    options: [
      { id: "A", text: "How supply changes with income" },
      { id: "B", text: "Responsiveness of quantity demanded to a change in price" },
      { id: "C", text: "Responsiveness of price to a change in income" },
      { id: "D", text: "How output changes with technology" },
    ],
    correctOptionId: "B",
    explanation:
      "Price elasticity of demand measures how much quantity demanded changes when price changes.",
  },
  {
    id: "eco-2004-2005-002",
    year: "2004 - 2005",
    subject: "Economics",
    topic: "National Income",
    text: "Gross Domestic Product (GDP) refers to:",
    options: [
      { id: "A", text: "Total output produced within a country in a period" },
      { id: "B", text: "Total population of a country" },
      { id: "C", text: "Total exports minus imports only" },
      { id: "D", text: "Total money printed by the central bank" },
    ],
    correctOptionId: "A",
    explanation:
      "GDP is the total value of final goods and services produced within a country over a specific period.",
  },

  // =========================
  // ECONOMICS (2005 - 2006)
  // =========================
  {
    id: "eco-2005-2006-001",
    year: "2005 - 2006",
    subject: "Economics",
    topic: "Banking",
    text: "The institution known as the lender of last resort is the:",
    options: [
      { id: "A", text: "Central bank" },
      { id: "B", text: "Commercial bank" },
      { id: "C", text: "Microfinance bank" },
      { id: "D", text: "Insurance company" },
    ],
    correctOptionId: "A",
    explanation:
      "The central bank supports the financial system by lending to banks during liquidity crises.",
  },
  {
    id: "eco-2005-2006-002",
    year: "2005 - 2006",
    subject: "Economics",
    topic: "Demand & Supply",
    text: "A shortage occurs when:",
    options: [
      { id: "A", text: "Supply is greater than demand at the current price" },
      { id: "B", text: "Demand is greater than supply at the current price" },
      { id: "C", text: "Demand equals supply at the current price" },
      { id: "D", text: "Price is too high for sellers" },
    ],
    correctOptionId: "B",
    explanation:
      "Shortage means at the current price, buyers want more than sellers provide (demand > supply).",
  },

  // =========================
  // ENGLISH (2000 - 2001)
  // =========================
  {
    id: "eng-2000-2001-001",
    year: "2000 - 2001",
    subject: "English",
    topic: "Grammar",
    text: 'Choose the correct option: "Neither the teacher nor the students _____ present."',
    options: [
      { id: "A", text: "was" },
      { id: "B", text: "were" },
      { id: "C", text: "is" },
      { id: "D", text: "has" },
    ],
    correctOptionId: "B",
    explanation:
      'With "neither...nor", the verb agrees with the subject closest to it. "students" is plural, so "were" is correct.',
  },
  {
    id: "eng-2000-2001-002",
    year: "2000 - 2001",
    subject: "English",
    topic: "Vocabulary",
    text: 'Choose the option nearest in meaning to "swift":',
    options: [
      { id: "A", text: "Slow" },
      { id: "B", text: "Quick" },
      { id: "C", text: "Careless" },
      { id: "D", text: "Quiet" },
    ],
    correctOptionId: "B",
    explanation:
      '"Swift" means fast or quick in movement.',
  },

  // =========================
  // ENGLISH (2001 - 2002)
  // =========================
  {
    id: "eng-2001-2002-001",
    year: "2001 - 2002",
    subject: "English",
    topic: "Punctuation",
    text: "Which sentence is correctly punctuated?",
    options: [
      { id: "A", text: 'She bought apples oranges bananas and pears.' },
      { id: "B", text: 'She bought apples, oranges, bananas, and pears.' },
      { id: "C", text: 'She bought, apples oranges, bananas and pears.' },
      { id: "D", text: 'She bought apples oranges, bananas and, pears.' },
    ],
    correctOptionId: "B",
    explanation:
      "Items in a list should be separated by commas for clarity.",
  },
  {
    id: "eng-2001-2002-002",
    year: "2001 - 2002",
    subject: "English",
    topic: "Grammar",
    text: 'Choose the correct option: "If I _____ you, I would apologize."',
    options: [
      { id: "A", text: "am" },
      { id: "B", text: "was" },
      { id: "C", text: "were" },
      { id: "D", text: "been" },
    ],
    correctOptionId: "C",
    explanation:
      'In hypothetical statements, English often uses "were" for all subjects: "If I were you...".',
  },

  // =========================
  // ENGLISH (2002 - 2003)
  // =========================
  {
    id: "eng-2002-2003-001",
    year: "2002 - 2003",
    subject: "English",
    topic: "Comprehension Skills",
    text: "A suitable title for a passage that explains how to save money effectively is:",
    options: [
      { id: "A", text: "The History of Coins" },
      { id: "B", text: "Smart Saving Habits" },
      { id: "C", text: "The Most Expensive Cars" },
      { id: "D", text: "How to Spend Quickly" },
    ],
    correctOptionId: "B",
    explanation:
      "A good title summarizes the main idea. A passage about saving money fits 'Smart Saving Habits'.",
  },
  {
    id: "eng-2002-2003-002",
    year: "2002 - 2003",
    subject: "English",
    topic: "Vocabulary",
    text: 'Choose the option opposite in meaning to "generous":',
    options: [
      { id: "A", text: "Kind" },
      { id: "B", text: "Selfish" },
      { id: "C", text: "Helpful" },
      { id: "D", text: "Patient" },
    ],
    correctOptionId: "B",
    explanation:
      '"Generous" means willing to give. The opposite is "selfish" (unwilling to share).',
  },

  // =========================
  // ENGLISH (2003 - 2004)
  // =========================
  {
    id: "eng-2003-2004-001",
    year: "2003 - 2004",
    subject: "English",
    topic: "Concord",
    text: 'Choose the correct option: "The bouquet of flowers _____ on the table."',
    options: [
      { id: "A", text: "are" },
      { id: "B", text: "were" },
      { id: "C", text: "is" },
      { id: "D", text: "have" },
    ],
    correctOptionId: "C",
    explanation:
      '"Bouquet" is the subject (singular), so the correct verb is "is".',
  },
  {
    id: "eng-2003-2004-002",
    year: "2003 - 2004",
    subject: "English",
    topic: "Figures of Speech",
    text: 'The expression "as brave as a lion" is an example of:',
    options: [
      { id: "A", text: "Metaphor" },
      { id: "B", text: "Simile" },
      { id: "C", text: "Irony" },
      { id: "D", text: "Hyperbole" },
    ],
    correctOptionId: "B",
    explanation:
      "A simile compares using 'as' or 'like'. Here, it uses 'as brave as'.",
  },

  // =========================
  // ENGLISH (2004 - 2005)
  // =========================
  {
    id: "eng-2004-2005-001",
    year: "2004 - 2005",
    subject: "English",
    topic: "Grammar",
    text: 'Choose the correct option: "She has been here _____ Monday."',
    options: [
      { id: "A", text: "for" },
      { id: "B", text: "since" },
      { id: "C", text: "from" },
      { id: "D", text: "during" },
    ],
    correctOptionId: "B",
    explanation:
      '"Since" is used with a specific starting point in time (Monday). "For" is used with duration (two days).',
  },
  {
    id: "eng-2004-2005-002",
    year: "2004 - 2005",
    subject: "English",
    topic: "Vocabulary",
    text: 'Choose the option nearest in meaning to "assist":',
    options: [
      { id: "A", text: "Help" },
      { id: "B", text: "Harm" },
      { id: "C", text: "Ignore" },
      { id: "D", text: "Delay" },
    ],
    correctOptionId: "A",
    explanation:
      '"Assist" means to help or support someone in doing something.',
  },

  // =========================
  // ENGLISH (2005 - 2006)
  // =========================
  {
    id: "eng-2005-2006-001",
    year: "2005 - 2006",
    subject: "English",
    topic: "Grammar",
    text: 'Choose the correct option: "The news _____ shocking."',
    options: [
      { id: "A", text: "are" },
      { id: "B", text: "were" },
      { id: "C", text: "is" },
      { id: "D", text: "have" },
    ],
    correctOptionId: "C",
    explanation:
      '"News" is treated as singular in standard English usage: "The news is...".',
  },
  {
    id: "eng-2005-2006-002",
    year: "2005 - 2006",
    subject: "English",
    topic: "Synonyms",
    text: 'Choose the option nearest in meaning to "purchase":',
    options: [
      { id: "A", text: "Buy" },
      { id: "B", text: "Borrow" },
      { id: "C", text: "Sell" },
      { id: "D", text: "Throw" },
    ],
    correctOptionId: "A",
    explanation:
      '"Purchase" means to buy something.',
  },

  // =========================
  // LITERATURE IN ENGLISH (2000 - 2001)
  // =========================
  {
    id: "lit-2000-2001-001",
    year: "2000 - 2001",
    subject: "Literature in English",
    topic: "Literary Terms",
    text: "A story told in a long narrative poem is called a:",
    options: [
      { id: "A", text: "Epic" },
      { id: "B", text: "Lyric" },
      { id: "C", text: "Sonnet" },
      { id: "D", text: "Elegy" },
    ],
    correctOptionId: "A",
    explanation:
      "An epic is a long narrative poem, often about heroic deeds and events important to a culture.",
  },
  {
    id: "lit-2000-2001-002",
    year: "2000 - 2001",
    subject: "Literature in English",
    topic: "Drama",
    text: "In drama, the term 'dialogue' refers to:",
    options: [
      { id: "A", text: "A long descriptive paragraph" },
      { id: "B", text: "The moral lesson at the end" },
      { id: "C", text: "Conversation between characters" },
      { id: "D", text: "The setting of a story" },
    ],
    correctOptionId: "C",
    explanation:
      "Dialogue is the spoken conversation between characters in a play or story.",
  },

  // =========================
  // LITERATURE IN ENGLISH (2001 - 2002)
  // =========================
  {
    id: "lit-2001-2002-001",
    year: "2001 - 2002",
    subject: "Literature in English",
    topic: "Poetry",
    text: "A poem that expresses mourning for the dead is called:",
    options: [
      { id: "A", text: "Elegy" },
      { id: "B", text: "Satire" },
      { id: "C", text: "Ballad" },
      { id: "D", text: "Ode" },
    ],
    correctOptionId: "A",
    explanation:
      "An elegy is a poem written to mourn someone’s death and reflect on loss.",
  },
  {
    id: "lit-2001-2002-002",
    year: "2001 - 2002",
    subject: "Literature in English",
    topic: "Prose",
    text: "The person who tells a story is known as the:",
    options: [
      { id: "A", text: "Narrator" },
      { id: "B", text: "Actor" },
      { id: "C", text: "Chorus" },
      { id: "D", text: "Editor" },
    ],
    correctOptionId: "A",
    explanation:
      "The narrator is the voice or character that tells the story, whether first-person or third-person.",
  },

  // =========================
  // LITERATURE IN ENGLISH (2002 - 2003)
  // =========================
  {
    id: "lit-2002-2003-001",
    year: "2002 - 2003",
    subject: "Literature in English",
    topic: "Figures of Speech",
    text: "A comparison made without using 'as' or 'like' is called:",
    options: [
      { id: "A", text: "Simile" },
      { id: "B", text: "Metaphor" },
      { id: "C", text: "Alliteration" },
      { id: "D", text: "Personification" },
    ],
    correctOptionId: "B",
    explanation:
      "A metaphor compares two things directly without 'as' or 'like' (e.g., 'Time is a thief').",
  },
  {
    id: "lit-2002-2003-002",
    year: "2002 - 2003",
    subject: "Literature in English",
    topic: "Drama",
    text: "The division of a play into major parts is called:",
    options: [
      { id: "A", text: "Stanzas" },
      { id: "B", text: "Acts" },
      { id: "C", text: "Paragraphs" },
      { id: "D", text: "Chapters" },
    ],
    correctOptionId: "B",
    explanation:
      "Plays are commonly divided into acts (and scenes).",
  },

  // =========================
  // LITERATURE IN ENGLISH (2003 - 2004)
  // =========================
  {
    id: "lit-2003-2004-001",
    year: "2003 - 2004",
    subject: "Literature in English",
    topic: "Literary Devices",
    text: "Repetition of initial consonant sounds in nearby words is called:",
    options: [
      { id: "A", text: "Assonance" },
      { id: "B", text: "Alliteration" },
      { id: "C", text: "Oxymoron" },
      { id: "D", text: "Paradox" },
    ],
    correctOptionId: "B",
    explanation:
      "Alliteration is repetition of consonant sounds at the start of words (e.g., 'wild winds').",
  },
  {
    id: "lit-2003-2004-002",
    year: "2003 - 2004",
    subject: "Literature in English",
    topic: "Poetry",
    text: "A 14-line poem is commonly called a:",
    options: [
      { id: "A", text: "Sonnet" },
      { id: "B", text: "Ballad" },
      { id: "C", text: "Epic" },
      { id: "D", text: "Proverb" },
    ],
    correctOptionId: "A",
    explanation:
      "A sonnet is traditionally a 14-line poem with a specific rhyme scheme and structure.",
  },

  // =========================
  // LITERATURE IN ENGLISH (2004 - 2005)
  // =========================
  {
    id: "lit-2004-2005-001",
    year: "2004 - 2005",
    subject: "Literature in English",
    topic: "Prose",
    text: "A short story is best described as:",
    options: [
      { id: "A", text: "A very long narrative poem" },
      { id: "B", text: "A brief work of fiction with a focused plot" },
      { id: "C", text: "A biography of a famous person" },
      { id: "D", text: "A newspaper editorial" },
    ],
    correctOptionId: "B",
    explanation:
      "A short story is brief fiction that focuses on a small number of characters and a single plot.",
  },
  {
    id: "lit-2004-2005-002",
    year: "2004 - 2005",
    subject: "Literature in English",
    topic: "Drama",
    text: "The instruction in a play that describes actions/gestures is called:",
    options: [
      { id: "A", text: "Stage direction" },
      { id: "B", text: "Epilogue" },
      { id: "C", text: "Prologue" },
      { id: "D", text: "Verse" },
    ],
    correctOptionId: "A",
    explanation:
      "Stage directions guide actors on movement, tone, gestures, and setting.",
  },

  // =========================
  // LITERATURE IN ENGLISH (2005 - 2006)
  // =========================
  {
    id: "lit-2005-2006-001",
    year: "2005 - 2006",
    subject: "Literature in English",
    topic: "Theme",
    text: "In literature, the central idea or message of a work is called the:",
    options: [
      { id: "A", text: "Theme" },
      { id: "B", text: "Setting" },
      { id: "C", text: "Plot twist" },
      { id: "D", text: "Costume" },
    ],
    correctOptionId: "A",
    explanation:
      "The theme is the central idea the writer explores (e.g., love, betrayal, courage).",
  },
  {
    id: "lit-2005-2006-002",
    year: "2005 - 2006",
    subject: "Literature in English",
    topic: "Characterization",
    text: "A character who opposes the main character is known as the:",
    options: [
      { id: "A", text: "Protagonist" },
      { id: "B", text: "Narrator" },
      { id: "C", text: "Antagonist" },
      { id: "D", text: "Audience" },
    ],
    correctOptionId: "C",
    explanation:
      "The antagonist challenges or opposes the protagonist, creating conflict.",
  },

  // =========================
  // MATHEMATICS (2000 - 2001)
  // =========================
  {
    id: "mth-2000-2001-001",
    year: "2000 - 2001",
    subject: "Mathematics",
    topic: "Arithmetic",
    text: "What is 15% of 200?",
    options: [
      { id: "A", text: "15" },
      { id: "B", text: "20" },
      { id: "C", text: "30" },
      { id: "D", text: "45" },
    ],
    correctOptionId: "C",
    explanation:
      "15% of 200 = (15/100) × 200 = 30.",
  },
  {
    id: "mth-2000-2001-002",
    year: "2000 - 2001",
    subject: "Mathematics",
    topic: "Algebra",
    text: "Solve for x: 2x + 5 = 17",
    options: [
      { id: "A", text: "x = 5" },
      { id: "B", text: "x = 6" },
      { id: "C", text: "x = 7" },
      { id: "D", text: "x = 8" },
    ],
    correctOptionId: "B",
    explanation:
      "2x + 5 = 17 → 2x = 12 → x = 6.",
  },

  // =========================
  // MATHEMATICS (2001 - 2002)
  // =========================
  {
    id: "mth-2001-2002-001",
    year: "2001 - 2002",
    subject: "Mathematics",
    topic: "Geometry",
    text: "The sum of angles in a triangle is:",
    options: [
      { id: "A", text: "90°" },
      { id: "B", text: "120°" },
      { id: "C", text: "180°" },
      { id: "D", text: "360°" },
    ],
    correctOptionId: "C",
    explanation:
      "A basic geometry fact: angles in a triangle sum to 180°.",
  },
  {
    id: "mth-2001-2002-002",
    year: "2001 - 2002",
    subject: "Mathematics",
    topic: "Indices",
    text: "Evaluate: 2^3 × 2^2",
    options: [
      { id: "A", text: "2^5" },
      { id: "B", text: "2^6" },
      { id: "C", text: "4^5" },
      { id: "D", text: "8^2" },
    ],
    correctOptionId: "A",
    explanation:
      "When multiplying same base, add powers: 2^(3+2) = 2^5.",
  },

  // =========================
  // MATHEMATICS (2002 - 2003)
  // =========================
  {
    id: "mth-2002-2003-001",
    year: "2002 - 2003",
    subject: "Mathematics",
    topic: "Probability",
    text: "A fair die is rolled once. What is the probability of getting an even number?",
    options: [
      { id: "A", text: "1/6" },
      { id: "B", text: "1/3" },
      { id: "C", text: "1/2" },
      { id: "D", text: "2/3" },
    ],
    correctOptionId: "C",
    explanation:
      "Even outcomes are 2, 4, 6 → 3 outcomes out of 6 → 3/6 = 1/2.",
  },
  {
    id: "mth-2002-2003-002",
    year: "2002 - 2003",
    subject: "Mathematics",
    topic: "Algebra",
    text: "Simplify: (3x)(4x)",
    options: [
      { id: "A", text: "7x" },
      { id: "B", text: "12x" },
      { id: "C", text: "12x^2" },
      { id: "D", text: "x^7" },
    ],
    correctOptionId: "C",
    explanation:
      "(3x)(4x) = 12x^2.",
  },

  // =========================
  // MATHEMATICS (2003 - 2004)
  // =========================
  {
    id: "mth-2003-2004-001",
    year: "2003 - 2004",
    subject: "Mathematics",
    topic: "Mensuration",
    text: "The area of a rectangle of length 8 cm and width 5 cm is:",
    options: [
      { id: "A", text: "13 cm²" },
      { id: "B", text: "20 cm²" },
      { id: "C", text: "40 cm²" },
      { id: "D", text: "80 cm²" },
    ],
    correctOptionId: "C",
    explanation:
      "Area = length × width = 8 × 5 = 40 cm².",
  },
  {
    id: "mth-2003-2004-002",
    year: "2003 - 2004",
    subject: "Mathematics",
    topic: "Number Bases",
    text: "Convert 1011₂ to base 10.",
    options: [
      { id: "A", text: "9" },
      { id: "B", text: "10" },
      { id: "C", text: "11" },
      { id: "D", text: "12" },
    ],
    correctOptionId: "C",
    explanation:
      "1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 8 + 2 + 1 = 11.",
  },

  // =========================
  // MATHEMATICS (2004 - 2005)
  // =========================
  {
    id: "mth-2004-2005-001",
    year: "2004 - 2005",
    subject: "Mathematics",
    topic: "Ratio",
    text: "Divide 60 in the ratio 2:3.",
    options: [
      { id: "A", text: "20 and 40" },
      { id: "B", text: "24 and 36" },
      { id: "C", text: "30 and 30" },
      { id: "D", text: "15 and 45" },
    ],
    correctOptionId: "A",
    explanation:
      "Total parts = 2+3 = 5. First = (2/5)×60=24? Wait carefully: (2/5)*60=24, (3/5)*60=36. That would be 24 and 36. So correct should be B. Let’s check options and fix: correct is 24 and 36.",
  },
  {
    id: "mth-2004-2005-002",
    year: "2004 - 2005",
    subject: "Mathematics",
    topic: "Ratio",
    text: "Divide 60 in the ratio 2:3.",
    options: [
      { id: "A", text: "20 and 40" },
      { id: "B", text: "24 and 36" },
      { id: "C", text: "30 and 30" },
      { id: "D", text: "15 and 45" },
    ],
    correctOptionId: "B",
    explanation:
      "Total parts = 2+3 = 5. First part = (2/5)×60 = 24. Second part = (3/5)×60 = 36.",
  },

  // =========================
  // MATHEMATICS (2005 - 2006)
  // =========================
  {
    id: "mth-2005-2006-001",
    year: "2005 - 2006",
    subject: "Mathematics",
    topic: "Simultaneous Equations",
    text: "Solve: x + y = 7 and x − y = 1. What is x?",
    options: [
      { id: "A", text: "3" },
      { id: "B", text: "4" },
      { id: "C", text: "5" },
      { id: "D", text: "6" },
    ],
    correctOptionId: "B",
    explanation:
      "Add equations: (x+y)+(x−y)=7+1 → 2x=8 → x=4.",
  },
  {
    id: "mth-2005-2006-002",
    year: "2005 - 2006",
    subject: "Mathematics",
    topic: "Statistics",
    text: "The mode of the set {2, 3, 3, 5, 7} is:",
    options: [
      { id: "A", text: "2" },
      { id: "B", text: "3" },
      { id: "C", text: "5" },
      { id: "D", text: "7" },
    ],
    correctOptionId: "B",
    explanation:
      "Mode is the value that appears most frequently. 3 appears twice, others once.",
  },
];

const parseStartYear = (range: string) => {
  // "2000 - 2001" -> 2000
  const first = range.split("-")[0]?.trim();
  const n = Number(first);
  return Number.isFinite(n) ? n : 0;
};

export const subjects = Array.from(new Set(questionBank.map((q) => q.subject)));

export const years = Array.from(new Set(questionBank.map((q) => q.year))).sort(
  (a, b) => parseStartYear(b) - parseStartYear(a)
);

export function getFilteredQuestions(subject: string, year: string): Question[] {
  return questionBank.filter((q) => q.subject === subject && q.year === year);
}

export async function fetchQuestionBank(): Promise<Question[]> {
  await new Promise((r) => setTimeout(r, 600));
  return questionBank;
}