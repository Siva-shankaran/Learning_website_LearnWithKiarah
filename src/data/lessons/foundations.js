// ============================================================
// FOUNDATIONS LESSON DATA — How LLMs Process Your Prompt
// Content: Tokenization, Token IDs, Subword Splitting, Typos
// ============================================================

export const foundationsLesson01 = {
  id: 'foundations-01',
  title: 'How LLMs Process Your Prompt',
  subtitle: 'Understanding the Mechanics of How LLMs Receive and Digest Your Text',
  module: 'foundations',
  order: 1,
  duration: '15 min',
  difficulty: 'beginner',
  hasQuiz: true,
  hasDiagram: true,
  tags: ['tokenization', 'llm', 'fundamentals', 'token-ids'],

  sections: [
    {
      id: 'intro',
      type: 'intro',
      title: 'Before You Begin',
      content: 'Before you write your first advanced prompt, you need to understand what actually happens the moment you hit "Enter." This module covers the foundation everything else is built on.',
    },

    {
      id: 'pipeline',
      type: 'text-with-flow',
      title: '1. How LLMs Process Your Prompt',
      heading: 'The core question: When you give a prompt to an AI model (ChatGPT, Claude, Gemini), how does it actually "read" your text?',
      content: [
        {
          type: 'text',
          body: 'An LLM cannot read a sentence the way a human does. It has no eyes, no concept of English grammar, and no built-in understanding of words. Instead, it deploys a **Tokenizer** — a program that chops your sentence into numerical chunks called **tokens** before the model ever "sees" it.',
        },
        {
          type: 'example-prompt',
          label: 'Your Prompt:',
          body: '"How far is Jupiter from our Earth?"',
        },
        {
          type: 'callout',
          variant: 'info',
          body: 'The flow is always the same three-step pipeline:',
        },
        {
          type: 'flow-simple',
          steps: [
            { icon: '📝', label: 'Text Input', desc: '"How far is Jupiter from our Earth?"' },
            { icon: '✂️', label: 'Subword Splitting', desc: 'Breaks the sentence into known word/subword pieces' },
            { icon: '🔢', label: 'ID Assignment', desc: 'Every chunk gets matched to a fixed number from the model\'s dictionary' },
          ],
        },
        {
          type: 'text',
          body: 'Once your sentence becomes a list of ID numbers, that\'s the *only* thing the model actually works with. Everything downstream — meaning, reasoning, the reply you get back — is built on top of these numbers, not on the words themselves.',
        },
      ],
    },

    {
      id: 'token-def',
      type: 'concept',
      title: '2. What Is a "Numerical Chunk" (Token)?',
      flow: [
        '"Jupiter"',
        'Dictionary Lookup',
        'Matched Token',
        'Number the AI can compute with',
      ],
      content: [
        {
          type: 'text',
          body: 'A **numerical chunk**, or **token**, is the smallest unit of text an AI can understand. The process of breaking text into these chunks and assigning them numbers is called **Tokenization**.',
        },
        {
          type: 'analogy',
          icon: '🧮',
          title: 'Simple Analogy: An LLM is like a calculator',
          points: [
            'You can\'t type "one + four + four" into a calculator and expect it to work.',
            'You *have* to feed it numbers: 1 + 4 + 4 = 9.',
            'In the exact same way, an AI can\'t process the word "Jupiter" — it must first convert "Jupiter" into a number it can do math with.',
            'Tokens are that conversion. They\'re the "numbers" version of your words.',
          ],
        },
      ],
    },

    {
      id: 'tokenization-steps',
      type: 'steps',
      title: '3. How Tokenization Works — In 3 Core Steps',
      flow: [
        'Build Vocabulary File',
        'Assign Fixed Index Number',
        'Scan Incoming Text',
        'Output Matched ID',
      ],
      steps: [
        {
          number: 1,
          title: 'The Vocabulary List',
          body: 'Before any AI model is trained, engineers build a massive, permanent dictionary called a **Vocabulary File**. This usually contains **32,000 to 100,000+** unique text fragments — whole words, word-pieces, punctuation, symbols, even emojis.',
        },
        {
          number: 2,
          title: 'The Indexing',
          body: 'Every single entry in that dictionary is given a **permanent index number**, starting from 0. This number never changes for that model. "Jupiter" might always be ID `5187` inside that specific model\'s dictionary — it\'s fixed, not guessed on the fly.',
        },
        {
          number: 3,
          title: 'The Matching',
          body: 'When you submit a prompt, the tokenizer scans your text and matches each fragment against the dictionary, outputting the pre-assigned ID number for each match.',
        },
      ],
    },

    {
      id: 'live-example',
      type: 'token-table',
      title: '4. Live Visual Example: Tokenizing "How far is Jupiter from our Earth?"',
      input: 'How far is Jupiter from our Earth?',
      tokens: [
        { chunk: '_How',     id: 1042 },
        { chunk: '_far',     id: 2871 },
        { chunk: '_is',      id: 305  },
        { chunk: '_Jupiter', id: 5187 },
        { chunk: '_from',    id: 1190 },
        { chunk: '_our',     id: 873  },
        { chunk: '_Earth',   id: 6624 },
        { chunk: '?',        id: 8    },
      ],
      notes: [
        'The underscore `_` before a word represents the space that came before it. Spaces are treated as *part of* the next token, not a separate character.',
        '"Jupiter" is common enough in the training data to be **one single token** — no splitting needed.',
        'The `?` at the end gets its own token, because punctuation is treated as a hard boundary, not glued to the last word.',
      ],
      summary: 'This 7-word question equals **8 tokens**. Nothing was split here because every word is common — but that changes fast with rare or misspelled words (see Section 6).',
    },

    {
      id: 'fixed-address',
      type: 'diagram-text',
      title: '5. Why This ID Is Not a "Guess" — It\'s a Fixed Address',
      flow: [
        'Text Fragment',
        'Scan Every Dictionary Row',
        'Exact Row Match Found',
        'Return That Row\'s Fixed ID',
      ],
      content: [
        {
          type: 'text',
          body: 'This is the part people misunderstand most. The numbers `1042`, `2871`, `5187`, etc. are **not calculated live** and they are **not assumptions**. They are permanent row-addresses inside the model\'s dictionary, decided once — during training — and never recalculated afterward.',
        },
        {
          type: 'dictionary-visual',
          entries: [
            { id: 8,    text: '"?"',        match: 'Matches "?"' },
            { id: 305,  text: '" is"',      match: 'Matches "is"' },
            { id: 873,  text: '" our"',     match: 'Matches "our"' },
            { id: 1042, text: '"How"',      match: 'Matches "How"' },
            { id: 1190, text: '" from"',    match: 'Matches "from"' },
            { id: 2871, text: '" far"',     match: 'Matches "far"' },
            { id: 5187, text: '" Jupiter"', match: 'Matches "Jupiter"' },
            { id: 6624, text: '" Earth"',   match: 'Matches "Earth"' },
          ],
        },
        {
          type: 'callout',
          variant: 'analogy',
          body: 'Think of it like a phone book. "Jupiter" living at row 5187 is no different from a person\'s name living on page 218 of a phone book — the position is fixed the moment the book was printed.',
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Why rare words split apart:',
          body: 'The dictionary can\'t contain every word in every language. So instead, it uses **Subword Tokenization**. A rare word (like "Engineering") that isn\'t in the dictionary as a whole gets broken into smaller known pieces (`_Engine` + `ering`) that *do* exist.',
        },
      ],
    },

    {
      id: 'typos',
      type: 'cases',
      title: '6. What Happens When You Type a Typo',
      intro: 'The tokenizer does **not** auto-correct your spelling before reading it. It forces the misspelled word through the same lookup process — and depending on *what kind* of mistake you made, very different things happen.',
      cases: [
        {
          label: 'Case A — Correct Word (baseline)',
          variant: 'success',
          input: '" Jupiter"',
          division: '[ _Jupiter ]',
          ids: '[   5187   ]',
          tokens: 1,
          note: '1 token (clean, efficient)',
        },
        {
          label: 'Case B — Letter Swap (fragments, obviously "broken")',
          variant: 'warning',
          input: '" Jupitar"',
          division: '[ _Jupi ] [ tar ]',
          ids: '[  411  ] [ 902 ]',
          tokens: 2,
          note: 'Split into 2 tokens',
        },
        {
          label: 'Case C — Keyboard Mash (fragments harder)',
          variant: 'error',
          input: '" Jup1ter"',
          division: '[ _Jup ] [ 1 ] [ ter ]',
          ids: '[ 220 ] [ 55 ] [ 780 ]',
          tokens: 3,
          note: 'Split into 3 tokens',
        },
        {
          label: 'Case D — The Dangerous One: A Real-Word Typo',
          variant: 'danger',
          badge: '⚠️ Most Dangerous',
          input: '"form" instead of "from"',
          division: '[ _form ]',
          ids: '[  3390  ]',
          tokens: 1,
          note: '1 clean token — looks totally normal, but WRONG word\'s ID',
          explanation: 'With "Jupitar", the tokenizer *knows* something is wrong and fragments it. With "form" vs "from", there\'s no error at all. The tokenizer confidently hands the model a perfectly valid token — just for the wrong concept.',
        },
      ],
      extras: [
        {
          title: 'More Examples of Aggressive Subword Splitting',
          code: `Text Input:      " asdkfjqp"
Token Division:  [ _as ] [ d ] [ k ] [ f ] [ j ] [ q ] [ p ]   <- 7 tokens for 1 "word"

Text Input:      " Hyperparameter"
Token Division:  [ _Hyper ] [ param ] [ eter ]                 <- 3 tokens`,
        },
      ],
    },

    {
      id: 'token-inflation',
      type: 'code-concept',
      title: '7. Token Inflation — Explained Like a try / catch',
      intro: 'If you\'ve seen exception handling in code, this maps almost exactly onto what the tokenizer does internally:',
      code: `function tokenize(word) {
  try {
    return matchWholeWord(word);        // fast path: 1 token, dictionary has it
  } catch (NotFoundError) {
    return splitIntoKnownFragments(word); // fallback: 2, 3, 7+ tokens
  }
}`,
      language: 'javascript',
      points: [
        '**The `try` block** is the fast, cheap path — a full-word match costs you exactly 1 token.',
        '**The `catch` block** is the expensive fallback — every time it triggers, your token cost for that single "word" jumps to 2, 3, or more.',
        '**Token inflation** is simply what happens when your prompt keeps forcing the tokenizer into that `catch` block: typos, invented words, and gibberish all throw the same "not found" condition.',
        'Multiply this across a long prompt full of typos, and you can burn through **20–30% more tokens** than the same prompt typed cleanly.',
      ],
    },

    {
      id: 'vector-distortion',
      type: 'diagram-comparison',
      title: '8. Vector Distortion — What It Actually Looks Like',
      intro: 'Once a word is fragmented, each fragment gets its own point in the model\'s concept map (the **Vector Space**). A clean, whole-word token lands close to where it *should* — but a fragmented token can land somewhere completely unrelated.',
      steps: [
        { number: 1, body: '**Correct token → correct coordinates.** "Jupiter" as one clean token has a single, well-trained embedding vector that sits firmly inside the "planets / astronomy" region of the concept map.' },
        { number: 2, body: '**Fragmented token → scattered coordinates.** `_Jupi` and `tar` are trained on completely different contexts (prefixes/suffixes shared with unrelated words), so they land in unrelated regions.' },
        { number: 3, body: '**Attention tries to pull them back together.** The Attention Mechanism sees `_Jupi` + `tar` sitting next to each other and, using the surrounding words ("far", "from", "Earth"), mathematically pulls their combined meaning back toward "Jupiter".' },
        { number: 4, body: '**But it\'s extra work, not a guarantee.** This reconstruction usually succeeds in a normal sentence — but the more fragments involved, the higher the chance the model locks onto the wrong nearby concept instead.' },
      ],
      contextExample: {
        text: '"Please tell me how far Jupitar is from Earth"',
        explanation: 'Surrounding words "how far... from Earth" are overwhelmingly linked to the planet "Jupiter" → Model infers intent anyway.',
      },
    },

    {
      id: 'recap',
      type: 'summary',
      title: 'Quick Recap — Key Takeaways',
      points: [
        'Text → **Tokens** (numerical chunks) → **Token IDs** (fixed dictionary addresses)',
        'Common words = 1 token. Rare/complex words = multiple tokens (subword splitting).',
        'Nonsense typos get **caught and fragmented** — visible, but costs extra tokens.',
        'Real-word typos (`form` vs `from`) get **silently accepted** — no fragmentation, but the wrong meaning slips through.',
        'Token inflation = the tokenizer\'s `catch` block firing repeatedly — every fallback split adds token cost.',
        'Fragmented tokens land in the **wrong region** of the concept map; Attention tries to recover using context.',
        'Token IDs are **fixed lookups**, not live guesses — the "thinking" happens *after* this stage.',
      ],
    },
  ],

  quiz: [
    {
      id: 'q1',
      question: 'What does a tokenizer do to your text before the AI model processes it?',
      options: [
        'It translates your text to another language',
        'It breaks text into numerical chunks called tokens',
        'It checks your spelling and grammar',
        'It summarizes your prompt',
      ],
      correct: 1,
      explanation: 'The tokenizer converts your text into tokens — numerical chunks that the model can process mathematically.',
    },
    {
      id: 'q2',
      question: 'How many tokens does "How far is Jupiter from our Earth?" produce?',
      options: ['6 tokens', '7 tokens', '8 tokens', '9 tokens'],
      correct: 2,
      explanation: '8 tokens: each of the 7 words becomes one token, plus the "?" becomes its own token as punctuation.',
    },
    {
      id: 'q3',
      question: 'Which type of typo is the MOST DANGEROUS for prompt accuracy?',
      options: [
        'A keyboard mash like "asdkfjqp"',
        'A letter swap like "Jupitar"',
        'A real-word typo like "form" instead of "from"',
        'Missing punctuation',
      ],
      correct: 2,
      explanation: 'Real-word typos are most dangerous because they produce valid tokens silently — the model gets a clean, wrong token with no indication that an error occurred.',
    },
    {
      id: 'q4',
      question: 'Are Token IDs calculated fresh each time you send a prompt?',
      options: [
        'Yes, the model calculates them based on context',
        'No, they are fixed addresses set during model training',
        'They change based on your API settings',
        'They depend on the prompt length',
      ],
      correct: 1,
      explanation: 'Token IDs are permanent row-addresses in the vocabulary dictionary, set once during training and never recalculated.',
    },
    {
      id: 'q5',
      question: 'What is "token inflation"?',
      options: [
        'When the AI generates more tokens than expected',
        'When typos and rare words force the tokenizer into its fallback split path, burning extra tokens',
        'When you exceed your API token limit',
        'When the model repeats itself',
      ],
      correct: 1,
      explanation: 'Token inflation happens when the tokenizer\'s "catch" block (fallback splitter) fires repeatedly for typos/gibberish, costing 2–7+ tokens per word instead of 1.',
    },
  ],
}

// ============================================================
// PLACEHOLDER LESSONS — Content Coming Soon
// ============================================================
// TODO: Replace these placeholder entries with your actual lesson content.
// Follow the same schema as foundationsLesson01 above.

export const foundationsLesson02 = {
  id: 'foundations-02',
  title: 'Vector Embeddings & Concept Space',
  subtitle: 'How meaning becomes math — the geometry of understanding',
  module: 'foundations',
  order: 2,
  duration: '12 min',
  difficulty: 'beginner',
  sections: [
    {
      id: 'placeholder',
      type: 'coming-soon',
      title: 'Content Coming Soon',
      // TODO: Paste your Vector Embeddings lesson content here.
      // Use the same section schema as foundationsLesson01.
    },
  ],
  quiz: [],
}

export const foundationsLesson03 = {
  id: 'foundations-03',
  title: 'Attention Mechanisms Explained',
  subtitle: 'How the model decides what matters in your prompt',
  module: 'foundations',
  order: 3,
  duration: '18 min',
  difficulty: 'intermediate',
  sections: [
    {
      id: 'placeholder',
      type: 'coming-soon',
      title: 'Content Coming Soon',
      // TODO: Paste your Attention Mechanism lesson content here.
    },
  ],
  quiz: [],
}

export const foundationsLesson04 = {
  id: 'foundations-04',
  title: 'Temperature, Top-P & Sampling',
  subtitle: 'Control the creativity and consistency of AI responses',
  module: 'foundations',
  order: 4,
  duration: '10 min',
  difficulty: 'intermediate',
  sections: [
    {
      id: 'placeholder',
      type: 'coming-soon',
      title: 'Content Coming Soon',
      // TODO: Paste your Temperature & Sampling lesson content here.
    },
  ],
  quiz: [],
}

export const allFoundationsLessons = [
  foundationsLesson01,
  foundationsLesson02,
  foundationsLesson03,
  foundationsLesson04,
]
