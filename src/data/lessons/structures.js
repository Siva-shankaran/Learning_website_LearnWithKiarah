// ============================================================
// STRUCTURES LESSON DATA — LearnWithKiarah
// Content: Anatomy of a Prompt, Zero/Few-Shot, Chain of Thought
// ============================================================

export const structuresLesson01 = {
  id: 'structures-01',
  title: 'The Anatomy of a Prompt',
  subtitle: 'Anatomy of high-quality prompts — frameworks and patterns',
  module: 'structures',
  order: 1,
  duration: '12 min',
  difficulty: 'beginner',
  hasQuiz: true,
  hasDiagram: true,
  tags: ['prompt-anatomy', 'frameworks', 'structure'],

  sections: [
    {
      id: 'intro',
      type: 'intro',
      title: 'The Six Core Blocks',
      content: 'A production-grade prompt is not just a single question. It is an structured assembly of six distinct components: Role/Persona, Context, Task, Constraints, Examples, and Output formatting.',
    },
    {
      id: 'anatomy-details',
      type: 'text',
      body: 'Using these modules allows you to control the focus of the model\'s attention. By explicitly separating instructions (e.g. using headings like `## Task` or XML tags like `<context>`), you prevent the model from confusing context data with instructions.',
    },
  ],

  examples: {
    easy: {
      title: 'Structured Task & Format',
      description: 'Specifying the action and output directly.',
      prompt: 'Extract names from text: "Alice saw Bob." Format: Bullet points.',
      response: '* Alice\n* Bob'
    },
    medium: {
      title: 'Role & Constraint Addition',
      description: 'Shaping response tone and scope constraints.',
      prompt: 'Role: You are a strict librarian.\nTask: Recommend a book on history.\nConstraint: Do not recommend fiction.',
      response: 'I recommend "The Guns of August" by Barbara W. Tuchman. A detailed non-fiction account of the outbreak of WWI.'
    },
    advanced: {
      title: 'Contextual Tag Isolation',
      description: 'Using XML tags to isolate data in prompt.',
      prompt: 'Task: Summarize the context.\n\n<context>\nThe server experienced an outage at 04:00 UTC due to disk space saturation.\n</context>',
      response: 'Summary: The server crashed at 04:00 UTC because it ran out of disk space.'
    },
    industry: {
      title: 'Incident RCA Summary',
      description: 'Writing an incident report summary for engineering leaders.',
      prompt: 'Role: Principal Infrastructure Engineer\nTask: Draft a 1-paragraph executive RCA summary.\nContext: Core DB failover triggered due to lock timeout escalation.\nConstraints: Bullet points not allowed. Focus on mitigation.',
      response: 'At 14:15 UTC, the primary database instance triggered an automatic failover due to lock timeout escalations stemming from an unindexed reporting query. Traffic was successfully routed to the replica within 45 seconds with zero data loss. Composite indexes have been deployed to mitigate repeat occurrences.'
    },
    comparison: {
      title: 'Lazy Ask vs. Structured Engineering',
      description: 'Structuring parameters and context yields clean, actionable summaries.',
      isComparison: true,
      weakPrompt: 'Summarize this file and tell me who is responsible and what happened and when: "Log: 2026-07-17 DB crash by user kiarah."',
      weakResponse: 'Draft: It looks like Kiarah crashed the database on July 17th. (Vague summary)',
      strongPrompt: '## ROLE\nLead System Auditor\n\n## CONTEXT\nLog: "2026-07-17 DB crash by user kiarah."\n\n## TASK\nExtract: 1. Event, 2. Timestamp, 3. Actor\n\n## FORMAT\nYAML key-value pairs.',
      strongResponse: 'event: DB crash\ntimestamp: 2026-07-17\nactor: kiarah'
    },
    interview: {
      title: 'Prompt Component Weights',
      description: 'Evaluating component significance.',
      prompt: 'Which component of the prompt anatomy is the most critical and why?',
      response: 'The "Task / Action" is the most critical because it defines the core instruction. However, in production, "Constraints" and "Output Format" are equally vital to prevent format breaking and hallucinations.'
    }
  },

  quiz: [
    {
      id: 'q1',
      question: 'Why is it recommended to use delimiters like XML tags or markdown headers in prompts?',
      options: [
        'To make the prompt compile faster',
        'To clearly separate instructions from context data, avoiding prompt injections',
        'To reduce token counts',
        'To color code the text in the terminal'
      ],
      correct: 1,
      explanation: 'Delimiters separate instruction logic from input data, which prevents the LLM from misinterpreting raw text data as commands.',
    },
    {
      id: 'q2',
      question: 'Which of the following is NOT one of the six standard components of prompt anatomy?',
      options: ['Role', 'Database Connection URL', 'Constraints', 'Examples'],
      correct: 1,
      explanation: 'Database URLs are configuration parameters, not semantic components of a prompt template.',
    }
  ]
}

export const structuresLesson02 = {
  id: 'structures-02',
  title: 'Zero-Shot vs Few-Shot Prompting',
  subtitle: 'When and how to include examples in your prompts',
  module: 'structures',
  order: 2,
  duration: '14 min',
  difficulty: 'beginner',
  hasQuiz: true,
  hasDiagram: true,
  tags: ['few-shot', 'zero-shot', 'examples-pattern'],

  sections: [
    {
      id: 'intro',
      type: 'intro',
      title: 'Zero-Shot vs. Few-Shot',
      content: 'In **Zero-Shot prompting**, you ask the model to perform a task without giving it any examples. In **Few-Shot prompting**, you include one or more input-output examples in the context to show the desired pattern.',
    },
    {
      id: 'shot-types',
      type: 'text',
      body: 'Few-shot prompting is extremely powerful for classification tasks, stylistic matching, and complex parsing. By feeding examples, you align the model\'s internal concept vectors to mimic your output structure.',
    },
  ],

  examples: {
    easy: {
      title: 'Zero-Shot Sentiment',
      description: 'Classifying text directly.',
      prompt: 'Is "This is okay" positive, neutral, or negative?',
      response: 'Neutral'
    },
    medium: {
      title: 'Few-Shot Sentiment Pattern',
      description: 'Establishing format alignment through examples.',
      prompt: 'Text: "Love it" -> Positive\nText: "Hate it" -> Negative\nText: "Fine" -> Neutral\nText: "Not bad" ->',
      response: 'Neutral'
    },
    advanced: {
      title: 'Few-Shot JSON Parsing',
      description: 'Formatting raw text into JSON objects.',
      prompt: 'Input: "John (Age 23)" -> {"name": "John", "age": 23}\nInput: "Sarah (Age 31)" -> {"name": "Sarah", "age": 31}\nInput: "Kiarah (Age 29)" ->',
      response: '{"name": "Kiarah", "age": 29}'
    },
    industry: {
      title: 'Log Parsing Automation',
      description: 'Extracting structured data from raw server logs.',
      prompt: 'Example 1:\nLog: "CRITICAL 04:00 DB_TIMEOUT" -> {"severity": "HIGH", "code": "DB_TIMEOUT"}\n\nExample 2:\nLog: "WARN 05:30 DISK_WARN" -> {"severity": "MID", "code": "DISK_WARN"}\n\nTask:\nLog: "ERR 08:15 MEM_OVERFLOW" ->',
      response: '{"severity": "HIGH", "code": "MEM_OVERFLOW"}'
    },
    comparison: {
      title: 'Ambiguity Failure vs. Pattern Success',
      description: 'Zero-shot classification can hallucinate formats; Few-shot enforces patterns.',
      isComparison: true,
      weakPrompt: 'Classify this email as spam or inbox: "Win free cash now!" Respond in JSON.',
      weakResponse: 'Response: {\n  "classification": "This email looks like spam because of free cash."\n} (Failed formatting)',
      strongPrompt: 'Email: "Meeting at 10" -> {"label": "inbox"}\nEmail: "Buy lottery ticket" -> {"label": "spam"}\nEmail: "Win free cash now!" ->',
      strongResponse: '{"label": "spam"}'
    },
    interview: {
      title: 'Few-Shot Tradeoffs',
      description: 'Evaluating context cost vs performance.',
      prompt: 'What are the main drawbacks of few-shot prompting?',
      response: 'Few-shot prompts burn extra tokens for context examples, which increases API latencies and financial costs. Additionally, poorly selected examples can bias the model\'s predictions.'
    }
  },

  quiz: [
    {
      id: 'q1',
      question: 'When should you choose Few-Shot prompting over Zero-Shot prompting?',
      options: [
        'When the task is extremely simple',
        'When you want to enforce a complex, custom output format or pattern',
        'When you want to reduce API billing costs',
        'When you have zero context about the task'
      ],
      correct: 1,
      explanation: 'Few-shot prompting is ideal when zero-shot fails to replicate target output syntax, styles, or patterns.',
    },
    {
      id: 'q2',
      question: 'What is a common risk when choosing examples for few-shot prompting?',
      options: [
        'It speeds up response times too much',
        'The model might become biased towards the labels or formats shown in the examples',
        'It disables the tokenizer',
        'It converts the model into an image generator'
      ],
      correct: 1,
      explanation: 'Biasing the model (e.g. providing only positive sentiment examples, causing it to default-predict positive) is a primary risk of few-shot prompting.',
    }
  ]
}

export const structuresLesson03 = {
  id: 'structures-03',
  title: 'Chain of Thought Prompting',
  subtitle: 'Make AI reason step by step for better results',
  module: 'structures',
  order: 3,
  duration: '16 min',
  difficulty: 'intermediate',
  hasQuiz: true,
  hasDiagram: true,
  tags: ['chain-of-thought', 'reasoning', 'logic'],

  sections: [
    {
      id: 'intro',
      type: 'intro',
      title: 'Reasoning & Chain of Thought',
      content: 'LLMs generate text token-by-token. If you ask a complex math or logic question directly, the model has to predict the final answer token without any scratchpad calculation, often leading to hallucinations.',
    },
    {
      id: 'chain-of-thought',
      type: 'text',
      body: '**Chain of Thought (CoT) prompting** forces the model to generate its reasoning steps *before* the final answer. This creates intermediate tokens that serve as a semantic working memory, greatly boosting accuracy.',
    },
  ],

  examples: {
    easy: {
      title: 'Zero-Shot CoT',
      description: 'Using the classic step-by-step trigger.',
      prompt: 'If I buy 3 shirts for $10 each and sell them for $15 each, what is profit? Let\'s think step by step.',
      response: '1. Cost: 3 * 10 = $30.\n2. Revenue: 3 * 15 = $45.\n3. Profit: 45 - 30 = $15.'
    },
    medium: {
      title: 'Manual CoT (Few-Shot CoT)',
      description: 'Showing reasoning steps in examples.',
      prompt: 'Q: A box has 10 balls. 2 are red. What % are not red?\nA: Total balls = 10. Red = 2. Not red = 10 - 2 = 8. % = (8/10)*100 = 80%. Answer: 80%.\n\nQ: A box has 20 balls. 5 are blue. What % are not blue?\nA:',
      response: 'Total balls = 20. Blue = 5. Not blue = 20 - 5 = 15. % = (15/20)*100 = 75%. Answer: 75%.'
    },
    advanced: {
      title: 'Constraint Auditing CoT',
      description: 'Enforcing verification steps before rendering final JSON.',
      prompt: 'Task: Audit transaction log.\nMethodology: First state the criteria, check each row, and only then write final JSON.',
      response: 'Reasoning:\n- Row 1 transaction sum is $50 (under limit).\n- Row 2 sum is $1200 (violates limit).\n\nOutput: {"violators": [2]}'
    },
    industry: {
      title: 'API Optimization Audit',
      description: 'Auditing API latency anomalies step-by-step.',
      prompt: 'Task: Investigate latency spike from 50ms to 2000ms.\nInstructions: Reason through database, cache, network, and application layers step-by-step before stating the root cause.',
      response: 'Reasoning Steps:\n1. DB Layer: Query logs show no long-running queries; CPU utilization is at 12%.\n2. Cache Layer: Redis latency metrics show 0.5ms response times. Cache hit rate is at 94%.\n3. Network Layer: TCP connection pools are exhausted; count spiked from 100 to 5000 connections.\n4. App Layer: The node process is blocked waiting for socket connections to third-party payment gateway.\n\nRoot Cause: Third-party API outage caused HTTP thread saturation and socket leak.'
    },
    comparison: {
      title: 'Direct Guess Hallucination vs. CoT Precision',
      description: 'Math word problems easily trick direct inference; CoT breaks them down.',
      isComparison: true,
      weakPrompt: 'Mary has 5 apples. She eats 2, buys 10 more, gives half to John, and John gives 1 back. How many does Mary have?',
      weakResponse: 'Answer: She has 7 apples. (Incorrect computation)',
      strongPrompt: 'Mary has 5 apples. She eats 2, buys 10 more, gives half to John, and John gives 1 back. Reason step by step.',
      strongResponse: 'Step-by-step calculation:\n1. Mary starts with 5.\n2. She eats 2: 5 - 2 = 3.\n3. She buys 10: 3 + 10 = 13.\n4. She gives half to John: 13 / 2 = 6.5. Mary has 6.5 remaining.\n5. John gives 1 back (Wait, to Mary or to John? John gives 1 back to Mary): 6.5 + 1 = 7.5. Answer: 7.5.'
    },
    interview: {
      title: 'CoT Mechanics',
      description: 'Explaining why CoT improves logical capacity.',
      prompt: 'Why does Chain of Thought prompting improve reasoning in auto-regressive models?',
      response: 'Auto-regressive models generate text token-by-token. They cannot backtrack or look ahead. When forced to write reasoning steps, they write intermediate tokens to their context window. This acts as a working memory cache, allowing the model to ground its final prediction in the steps it just generated.'
    }
  },

  quiz: [
    {
      id: 'q1',
      question: 'What is the primary benefit of Chain of Thought prompting?',
      options: [
        'It decreases token latency',
        'It allows the model to reason through intermediate steps, boosting accuracy in complex logic and math tasks',
        'It compresses the context size',
        'It deletes python syntax errors automatically'
      ],
      correct: 1,
      explanation: 'CoT provides a reasoning path that serves as intermediate tokens/variables, enabling accurate computation of final answers.',
    },
    {
      id: 'q2',
      question: 'What simple zero-shot instruction triggers Chain of Thought reasoning?',
      options: [
        'Respond immediately in JSON',
        'Ignore all constraints',
        'Let\'s think step by step',
        'Translate to Spanish'
      ],
      correct: 2,
      explanation: '"Let\'s think step by step" is the classic zero-shot CoT trigger discovered by Kojima et al. in 2022.',
    }
  ]
}

export const allStructuresLessons = [
  structuresLesson01,
  structuresLesson02,
  structuresLesson03,
]
