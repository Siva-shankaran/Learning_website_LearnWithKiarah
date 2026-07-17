// ============================================================
// FOUNDATIONS LESSON DATA — LearnWithKiarah
// Content: Tokenization, Vector Embeddings, Attention, Sampling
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
      type: 'text',
      body: 'An LLM cannot read a sentence the way a human does. It has no built-in understanding of words. Instead, it deploys a **Tokenizer** — a program that chops your sentence into numerical chunks called **tokens** before the model ever "sees" it.',
    },
  ],

  examples: {
    easy: {
      title: 'Token Separation',
      description: 'Understanding how simple punctuation divides tokens.',
      prompt: 'Is Jupiter far?',
      response: 'Tokens: ["Is", " Jupiter", " far", "?"]\nTotal Count: 4 tokens.'
    },
    medium: {
      title: 'Compound Word Splitting',
      description: 'How tokenizers break down complex words.',
      prompt: 'Antigravity systems',
      response: 'Tokens: ["Anti", "gravity", " systems"]\nTotal Count: 3 tokens.'
    },
    advanced: {
      title: 'Code Token Efficiency',
      description: 'Indentation spacing counts as individual tokens in python.',
      prompt: 'def hello():\n    print("Hi")',
      response: 'Tokens: ["def", " hello", "():", "\\n", "   ", " print", "(\\"Hi\\")"]\nTotal Count: 7 tokens.'
    },
    industry: {
      title: 'Prompt Size Optimization',
      description: 'Cleaning prompt comments to save API billing costs.',
      prompt: 'Task: Optimize code. # This is a comment explaining python recursion limits',
      response: 'Tokens: ["Task", ":", " Optimize", " code", ".", " #", " This", " is", " a", " comment", " explaining", " python", " recursion", " limits"]\nCost: 14 tokens. Clean comments before sending at scale.'
    },
    comparison: {
      title: 'Typo Impact Comparison',
      description: 'Typos inflate token usage by forcing subword fallbacks.',
      isComparison: true,
      weakPrompt: 'Explain quantum antigraviti physics.',
      weakResponse: 'Tokens: ["Explain", " quantum", " anti", "grav", "i", "ti", " physics", "."] (8 tokens due to typo "antigraviti")',
      strongPrompt: 'Explain quantum antigravity physics.',
      strongResponse: 'Tokens: ["Explain", " quantum", " antigravity", " physics", "."] (5 tokens, clean and efficient)'
    },
    interview: {
      title: 'Tokenization Mechanics',
      description: 'Standard question on Byte-Pair Encoding.',
      prompt: 'Explain how BPE tokenization prevents Out-Of-Vocabulary (OOV) errors.',
      response: 'Byte-Pair Encoding (BPE) starts with individual characters and merges common pairs. Because it can fall back to characters if it encounters an unknown word, it splits rare words into small subwords (like "anti" + "grav") instead of failing, completely eliminating OOV errors.'
    }
  },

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
    }
  ]
}

export const foundationsLesson02 = {
  id: 'foundations-02',
  title: 'Vector Embeddings & Concept Space',
  subtitle: 'How meaning becomes math — the geometry of understanding',
  module: 'foundations',
  order: 2,
  duration: '12 min',
  difficulty: 'beginner',
  hasQuiz: true,
  hasDiagram: true,
  tags: ['embeddings', 'vector-space', 'cosine-similarity'],

  sections: [
    {
      id: 'intro',
      type: 'intro',
      title: 'Vectors & Concept Space',
      content: 'Once text is tokenized, the LLM converts tokens into list of numbers called **Embeddings**. These numbers represent coordinates in a multi-dimensional concept space.',
    },
    {
      id: 'vectors',
      type: 'text',
      body: 'In concept space, words with similar meanings are positioned close together. For example, "king" and "queen" are close, while "king" and "spatula" are far apart. We measure this distance using **Cosine Similarity**.',
    },
  ],

  examples: {
    easy: {
      title: 'Semantic Proximity',
      description: 'Matching fruits by concept overlap.',
      prompt: 'Find vector neighbor for "apple".',
      response: 'Closest coordinates: "pear" (0.89 similarity), "banana" (0.78 similarity), "computer" (0.12 similarity).'
    },
    medium: {
      title: 'Sentiment Matching',
      description: 'Understanding query intent through embeddings.',
      prompt: 'Compare sentiment vector of "This is amazing!" vs "Terrible experience."',
      response: 'Vector distance is maximum (opposite directions on sentiment dimension).'
    },
    advanced: {
      title: 'Conceptual Math',
      description: 'Adding and subtracting vector coordinates.',
      prompt: 'King - Man + Woman',
      response: 'Resulting vector: Queen (Nearest neighbor match in coordinates space).'
    },
    industry: {
      title: 'Semantic Product Search',
      description: 'Locating products based on descriptions rather than keyword matching.',
      prompt: 'Query: "warm winter footwear"',
      response: 'Matches: "insulated snow boots" (0.87 similarity), "wool socks" (0.75 similarity). Keyword "footwear" was not needed due to concept lookup.'
    },
    comparison: {
      title: 'Keyword vs. Vector Semantic Search',
      description: 'Keyword search fails on synonyms; Semantic vector search succeeds.',
      isComparison: true,
      weakPrompt: 'Search catalog for: "automobile repairs" (Keyword match only)',
      weakResponse: 'Results: 0 matches (Catalog contains "car servicing" but matches literal word "automobile" only)',
      strongPrompt: 'Search catalog using Embeddings: "automobile repairs"',
      strongResponse: 'Results: Found "Car maintenance and servicing" (0.91 similarity, synonyms resolved in vector space)'
    },
    interview: {
      title: 'Embedding Dimensions',
      description: 'How dimensions capture nuanced contexts.',
      prompt: 'What do the dimensions in an embedding represent?',
      response: 'Dimensions do not map to human labels (like "sweetness" or "size"). Instead, they represent abstract features discovered during training that capture grammatical, topical, and contextual relationships.'
    }
  },

  quiz: [
    {
      id: 'q1',
      question: 'What does a vector embedding represent?',
      options: [
        'A compressed ZIP file of the prompt text',
        'Coordinates positioning a text concept in a multi-dimensional space',
        'A spelling corrector rules list',
        'An encryption key'
      ],
      correct: 1,
      explanation: 'Embeddings are lists of coordinates that map text segments into a multi-dimensional concept space.',
    },
    {
      id: 'q2',
      question: 'Which operation demonstrates vector alignment of concepts?',
      options: [
        'Multiplication of sentence lengths',
        'Subtracting tokens index numbers',
        'King - Man + Woman = Queen',
        'Uppercase conversion'
      ],
      correct: 2,
      explanation: 'King - Man + Woman = Queen is the classic example showing that embeddings retain relational math concepts.',
    }
  ]
}

export const foundationsLesson03 = {
  id: 'foundations-03',
  title: 'Attention Mechanisms Explained',
  subtitle: 'How the model decides what matters in your prompt',
  module: 'foundations',
  order: 3,
  duration: '18 min',
  difficulty: 'intermediate',
  hasQuiz: true,
  hasDiagram: true,
  tags: ['attention', 'transformers', 'self-attention'],

  sections: [
    {
      id: 'intro',
      type: 'intro',
      title: 'Transformers & Self-Attention',
      content: 'Attention is the core mechanism that allows LLMs to connect words in your prompt. Instead of reading words independently, the model computes relationships between ALL tokens.',
    },
    {
      id: 'self-attention',
      type: 'text',
      body: 'Through **Self-Attention**, the model determines how much weight to assign to other tokens when processing a target token. This allows it to resolve pronouns (like "it") and select the correct meaning of ambiguous words.',
    },
  ],

  examples: {
    easy: {
      title: 'Pronoun Resolution',
      description: 'Using attention linkages to resolve what "it" represents.',
      prompt: 'The dog didn\'t cross the street because it was tired.',
      response: 'Token "it" attention focus: "dog" (92% weight), "street" (4% weight).'
    },
    medium: {
      title: 'Word Disambiguation',
      description: 'Selecting context-appropriate definitions.',
      prompt: 'He went to deposit money at the bank.',
      response: 'Token "bank" attention links: "deposit" (45%), "money" (38%). Context resolved as financial institution.'
    },
    advanced: {
      title: 'Context Focus Management',
      description: 'Directing attention using headings.',
      prompt: '# Technical Spec\nReview the database design for locks.',
      response: 'Token "locks" attention links: "database" (85%), "design" (78%). Excludes key/padlock concepts.'
    },
    industry: {
      title: 'Legal Document Auditing',
      description: 'Resolving liability linkages across long clauses.',
      prompt: 'Clause 9: The contractor is liable for damages unless clause 4 exceptions apply.',
      response: 'Token "contractor" attention links directly to "clause 4 exceptions", enabling correct compliance parsing.'
    },
    comparison: {
      title: 'Attention Noise vs. Focused Structure',
      description: 'Structured formatting reduces attention noise in long prompts.',
      isComparison: true,
      weakPrompt: 'Review this code and tell me if there are any SQL injections or formatting errors or naming convention violations.',
      weakResponse: 'Result: Model gives formatting advice but misses the critical SQL injection because attention was scattered.',
      strongPrompt: '## CRITICAL SECURITY TASK\nAudit code for SQL injection vulnerabilities only.',
      strongResponse: 'Result: Found SQL injection on line 42. (Attention focused strictly on security keywords)'
    },
    interview: {
      title: 'Attention Vectors',
      description: 'Query, Key, and Value vectors.',
      prompt: 'Explain the Query, Key, and Value vectors in Self-Attention.',
      response: 'A token creates a Query (what I search for), compares it to Keys (what other tokens contain) using dot products to get weights, and multiplies weights by Values (content of other tokens) to produce the output vector.'
    }
  },

  quiz: [
    {
      id: 'q1',
      question: 'What is the primary function of Self-Attention in LLMs?',
      options: [
        'To speed up text typing speeds',
        'To compute relationships and weights between all tokens in a prompt',
        'To delete unused database tables',
        'To measure the user response times'
      ],
      correct: 1,
      explanation: 'Self-attention allows the model to compute weights indicating how tokens relate to and depend on other tokens in the context.',
    },
    {
      id: 'q2',
      question: 'Which word gets the highest attention weight from "it" in: "The animal did not cross the street because it was too tired"?',
      options: ['street', 'animal', 'cross', 'tired'],
      correct: 1,
      explanation: 'The word "it" attention weights link heavily to "animal" because the surrounding context ("tired", "did not cross") is semantically closer to an animal.',
    }
  ]
}

export const foundationsLesson04 = {
  id: 'foundations-04',
  title: 'Temperature, Top-P & Sampling',
  subtitle: 'Control the creativity and consistency of AI responses',
  module: 'foundations',
  order: 4,
  duration: '10 min',
  difficulty: 'intermediate',
  hasQuiz: true,
  hasDiagram: true,
  tags: ['temperature', 'top-p', 'sampling', 'parameters'],

  sections: [
    {
      id: 'intro',
      type: 'intro',
      title: 'Sampling Parameters',
      content: 'Once the model calculates probabilities for next tokens, sampling parameters control how it selects the final token. This determines the creativity vs. determinism of the output.',
    },
    {
      id: 'sampling',
      type: 'text',
      body: '**Temperature** scales the confidence distribution. Lower temperature makes the highest probability token much more likely (deterministic). **Top-P** (Nucleus) restricts the candidate tokens list to the top cumulative percentage, discarding the low-probability tail.',
    },
  ],

  examples: {
    easy: {
      title: 'Strict Factual Lookup',
      description: 'Using Temperature 0.0 for deterministic outputs.',
      prompt: 'What is capital of Japan? (Temp = 0.0)',
      response: 'Output: "Tokyo" (Consistent, zero hallucination variance).'
    },
    medium: {
      title: 'Unit Test Generation',
      description: 'Lower temperature ensures valid syntax structure.',
      prompt: 'Write Python unit tests for userauth.py (Temp = 0.1)',
      response: 'Output: Stable, syntax-correct assertion cases.'
    },
    advanced: {
      title: 'Creative Slogan Writing',
      description: 'Higher temperature introduces diverse candidates.',
      prompt: 'Brainstorm slogans for eco-friendly solar charger. (Temp = 0.9)',
      response: 'Outputs: "SunJuice", "SolarSip", "RayCharge" (High variance).'
    },
    industry: {
      title: 'RAG Pipeline Deployment',
      description: 'Configuring API parameters for enterprise search engines.',
      prompt: 'Summarize financial logs under RAG constraints. (Temp=0.1, Top-P=0.85)',
      response: 'Ensures factual summaries, cutting off random token hallucinations.'
    },
    comparison: {
      title: 'High Temp Code Fail vs. Low Temp Success',
      description: 'High temperature disrupts code formatting and structures.',
      isComparison: true,
      weakPrompt: 'Write python binary search function (Temp = 1.1)',
      weakResponse: 'Result: SyntaxError (Indentation errors and mixed variables due to picking low-probability tokens)',
      strongPrompt: 'Write python binary search function (Temp = 0.1)',
      strongResponse: 'Result: Def binary_search(arr, x): ... (Flawless indentations and correct logic)'
    },
    interview: {
      title: 'Temperature vs. Top-P',
      description: 'Difference between distribution scaling and cutoff.',
      prompt: 'What is difference between Temperature and Top-P?',
      response: 'Temperature flattens or sharpens the entire probability curve, affecting all candidates. Top-P acts as a filter threshold, selecting only the top tokens whose cumulative probability sum meets the cutoff (e.g. top 90%), ignoring the rest.'
    }
  },

  quiz: [
    {
      id: 'q1',
      question: 'Which parameter settings are best for writing production Java unit tests?',
      options: [
        'Temp = 0.9, Top-P = 1.0',
        'Temp = 0.0, Top-P = 0.2',
        'Temp = 1.2, Top-P = 0.5',
        'No parameters'
      ],
      correct: 1,
      explanation: 'Coding tasks require high precision and consistency; Temperature 0.0 (or near-zero) is best.',
    },
    {
      id: 'q2',
      question: 'What happens when you reduce Top-P from 1.0 to 0.5?',
      options: [
        'The response length increases by 50%',
        'The model only samples from tokens representing the top 50% cumulative probability',
        'The model ignores the first half of your prompt',
        'The API shuts down'
      ],
      correct: 1,
      explanation: 'Reducing Top-P to 0.5 narrows selection to the top cumulative 50% probability candidates, cutting out 50% of the creative tail.',
    }
  ]
}

export const allFoundationsLessons = [
  foundationsLesson01,
  foundationsLesson02,
  foundationsLesson03,
  foundationsLesson04,
]
