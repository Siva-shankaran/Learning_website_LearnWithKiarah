// ============================================================
// ADVANCED LESSON DATA — LearnWithKiarah
// Content: Roles & Personas, Meta-Prompting, Chaining, Agents
// ============================================================

export const advancedLesson01 = {
  id: 'advanced-01',
  title: 'Role & Persona Prompting',
  subtitle: 'Shape AI response style, safety constraints, and expertise',
  module: 'advanced',
  order: 1,
  duration: '15 min',
  difficulty: 'intermediate',
  hasQuiz: true,
  hasDiagram: true,
  tags: ['personas', 'role-prompting', 'steering'],

  sections: [
    {
      id: 'intro',
      type: 'intro',
      title: 'Steering with Personas',
      content: 'Instructing an LLM to act as a specific expert (e.g. "Senior Dev" or "Cardiologist") changes the probability weights of its vocab dictionary lookup, pulling context-relevant terminology and formatting styles forward.',
    },
    {
      id: 'personas-details',
      type: 'text',
      body: 'Role prompting helps align the model\'s tone, vocabulary depth, and structural conventions with what is expected from a human professional in that field. It also helps set implicit boundaries on safety and validation steps.',
    },
  ],

  examples: {
    easy: {
      title: 'Simple Tone Steering',
      description: 'Act as a teacher to explain simple concepts.',
      prompt: 'Role: Grade 5 Teacher.\nExplain gravity.',
      response: 'Gravity is like an invisible glue that pulls things down. When you throw a ball in the air, gravity is what pulls it back!'
    },
    medium: {
      title: 'Expert Code Auditor',
      description: 'Injecting performance expectations.',
      prompt: 'Role: Senior Staff Performance Engineer.\nReview: "for i in range(len(arr)): print(arr[i])"',
      response: 'Optimizations:\n1. O(N) console prints block the event loop. Batch print statements.\n2. In Python, prefer: `for item in arr:`'
    },
    advanced: {
      title: 'Medical Diagnostic Assistant',
      description: 'Enforcing clinical reasoning formats.',
      prompt: 'Role: Chief Resident of Internal Medicine.\nAnalyze: Patient presents with high fever, neck stiffness, photophobia.',
      response: 'Differential Diagnosis:\n1. Acute Bacterial Meningitis (Urgent LP indicated)\n2. Viral Meningitis\n3. Subarachnoid Hemorrhage\n\nRecommendation: Immediate empirical IV antibiotics.'
    },
    industry: {
      title: 'Staff Security Engineer Code Audit',
      description: 'Steering code audits for vulnerability checks in Python REST endpoints.',
      prompt: 'Role: Principal Application Security Engineer.\nTask: Audit Flask query endpoint for SQL Injection.\nCode: `query = f"SELECT * FROM users WHERE name = \'{user_input}\'"`',
      response: 'Severity: CRITICAL\nDetails: The endpoint constructs raw SQL queries using f-strings, creating a classic SQL Injection vector.\nRemediation: Refactor using parameterized queries or SQLAlchemy ORM bind parameters: `db.session.execute("SELECT * FROM users WHERE name = :name", {"name": user_input})`'
    },
    comparison: {
      title: 'Generic Assistant vs. Expert Architect',
      description: 'Generic assistants write basic setups; expert roles steer toward scalable system design.',
      isComparison: true,
      weakPrompt: 'Write a node.js web server.',
      weakResponse: 'Draft: const express = require("express"); const app = express(); app.listen(3000); (A bare-minimum setup)',
      strongPrompt: 'Role: Senior Node.js System Architect.\nTask: Write a production-ready web server template.\nConstraints: Include error handling middleware, rate limiter, and healthcheck route.',
      strongResponse: 'Draft: Includes helmet security headers, rate-limiting middlewares, database check status endpoints, graceful shutdown SIGTERM handlers, and cluster configs.'
    },
    interview: {
      title: 'Role Prompting Mechanics',
      description: 'Why instructing roles works in probability mechanics.',
      prompt: 'How does instructing a role actually steer LLM outputs?',
      response: 'It acts as a prefix anchor that narrows the latent concept space. When you say "You are a Linux Kernel Developer", the probability vectors for subsequent tokens shift toward technical programming terminology, system libraries, and low-level code patterns, raising the likelihood of accurate, professional developer output.'
    }
  },

  quiz: [
    {
      id: 'q1',
      question: 'How does role prompting affect the internal mathematics of the LLM?',
      options: [
        'It changes the underlying python code of the system',
        'It anchors the context prefix, shifting vocab token probabilities toward the targeted domain expertise',
        'It reduces the temperature parameter automatically',
        'It deletes python packages'
      ],
      correct: 1,
      explanation: 'Role prompts serve as context anchors that alter the probability distributions of output tokens, favoring domain-specific terminology.',
    },
    {
      id: 'q2',
      question: 'Which role prompt would likely produce the most secure and scalable server code review?',
      options: [
        'You are a high school student learning Javascript',
        'You are a general helpful virtual assistant',
        'You are a Principal AppSec Engineer and Infrastructure Architect',
        'Act as a translator'
      ],
      correct: 2,
      explanation: 'A specialized role like "Principal AppSec Engineer" selects for rigorous security audits and architectural constraints.',
    }
  ]
}

export const advancedLesson02 = {
  id: 'advanced-02',
  title: 'Meta-Prompting & Self-Correction',
  subtitle: 'Get AI to critique, audit, and improve its own outputs',
  module: 'advanced',
  order: 2,
  duration: '12 min',
  difficulty: 'intermediate',
  hasQuiz: true,
  hasDiagram: true,
  tags: ['meta-prompting', 'self-correction', 'critique-loop'],

  sections: [
    {
      id: 'intro',
      type: 'intro',
      title: 'Critique & Refinement Loops',
      content: 'LLMs can critique their own work if prompted. Instead of accepting the first completion, we can create a feedback loop: Generate -> Critique against constraints -> Rewrite.',
    },
    {
      id: 'meta-prompting',
      type: 'text',
      body: '**Meta-Prompting** involves prompting the model to write prompts, audit templates, or reflect on its thinking process. This helps locate flaws in its own reasoning or constraints validation.',
    },
  ],

  examples: {
    easy: {
      title: 'Simple Self-Correction',
      description: 'Instructing AI to check its own grammar.',
      prompt: 'Review your previous paragraph. Locate spelling errors and rewrite.',
      response: 'Audit: Found 1 spelling error ("antigraviti").\nCorrection: "antravity" corrected to "antigravity".'
    },
    medium: {
      title: 'Critique Against Constraints',
      description: 'Verifying constraints match output exactly.',
      prompt: 'Draft summary. Then audit: Is it under 50 words? If not, condense.',
      response: 'Initial draft: 62 words. Audit failed.\nCondensed: 38 words summary.'
    },
    advanced: {
      title: 'Code Security Self-Audit',
      description: 'Performing vulnerability reviews on generated code.',
      prompt: 'Write Python encryption function. Then act as security auditor to check for vulnerabilities. Correct them.',
      response: 'Code: Uses AES-ECB.\nSecurity Audit: ECB mode reveals block patterns. Recommend CBC or GCM.\nCorrection: Refactored code to use AES-GCM with secure IV.'
    },
    industry: {
      title: 'Production API Performance Review',
      description: 'Generating SQL updates and self-correcting them for transaction lock risks.',
      prompt: 'Write SQL migration script to update user status in production.\n\nNow, critique this SQL for locks. If it updates 10 million rows in a single transaction, rewrite it to run in batches with sleep cycles.',
      response: 'Initial Draft: `UPDATE users SET status = \'active\' WHERE registered_date < \'2026-01-01\';`\n\nPerformance Critique: Executing a single UPDATE on 10 million rows will saturate database memory, lock the table, and block production transactions.\n\nRefactored migration:\n`WHILE (SELECT COUNT(*) FROM users WHERE status = \'pending\' AND registered_date < \'2026-01-01\') > 0\nBEGIN\n  UPDATE TOP (5000) users SET status = \'active\' WHERE status = \'pending\';\n  WAITFOR DELAY \'00:00:01\';\nEND;`'
    },
    comparison: {
      title: 'Accepted First Draft vs. Self-Corrected Output',
      description: 'First draft can contain subtle violations; self-correction catches them.',
      isComparison: true,
      weakPrompt: 'Write a response to the customer about their delayed delivery.',
      weakResponse: 'Draft: We are sorry your package is late. We are looking into it. (Unpolished)',
      strongPrompt: 'Draft a response. Then critique: Does it sound empathetic? Does it provide a concrete next step? Rewrite accordingly.',
      strongResponse: 'Draft: We sincerely apologize for the delay. We have upgraded your shipping to overnight express at no cost. You can track it here: [URL].'
    },
    interview: {
      title: 'Self-Correction Limitations',
      description: 'Evaluating why self-correction can sometimes fail.',
      prompt: 'Can an LLM catch all of its own hallucinations during self-correction?',
      response: 'No. If the model lacks the semantic knowledge to know that a fact is wrong, it will often critique its output and assert that its wrong fact is correct. Self-correction is highly effective for constraints, formatting, and structural checks, but less reliable for factual veracity without external RAG validation.'
    }
  },

  quiz: [
    {
      id: 'q1',
      question: 'What is the core benefit of designing a Critique & Refinement loop in a prompt workflow?',
      options: [
        'It speeds up API execution speed',
        'It forces the model to verify its output against constraints, correcting formatting and logic flaws',
        'It reduces context window sizes',
        'It bypasses the API key billing checks'
      ],
      correct: 1,
      explanation: 'Critique loops allow the model to evaluate its output against explicit instructions and rewrite it if checks fail.',
    },
    {
      id: 'q2',
      question: 'In which scenario is self-correction LEAST reliable?',
      options: [
        'Checking if output is under 3 paragraphs',
        'Verifying if output is in JSON',
        'Checking the factual correctness of a obscure historical event without search tools',
        'Ensuring Python code has correct indentations'
      ],
      correct: 2,
      explanation: 'If the model hallucinated a fact due to missing training data, it will likely repeat that hallucination during self-reflection unless given external search tools.',
    }
  ]
}

export const advancedLesson03 = {
  id: 'advanced-03',
  title: 'Prompt Chaining & Pipelines',
  subtitle: 'Connect prompts sequentially for complex multi-stage tasks',
  module: 'advanced',
  order: 3,
  duration: '18 min',
  difficulty: 'advanced',
  hasQuiz: true,
  hasDiagram: true,
  tags: ['prompt-chaining', 'pipelines', 'workflows'],

  sections: [
    {
      id: 'intro',
      type: 'intro',
      title: 'Prompt Pipelines',
      content: 'For complex tasks, a single large prompt often fails. Instead, we break the task into a chain of prompts, where the output of Prompt 1 becomes the input for Prompt 2.',
    },
    {
      id: 'chaining',
      type: 'text',
      body: '**Prompt Chaining** keeps each task focused. This reduces context noise, improves reasoning accuracy, and allows you to enforce format checks (like JSON validation) at each step of the pipeline.',
    },
  ],

  examples: {
    easy: {
      title: 'Simple Chaining',
      description: 'Chaining translation and summarization.',
      prompt: 'Prompt 1: Translate text to English.\nPrompt 2: Summarize English text to 1 sentence.',
      response: 'Stage 1 Output: "Yesterday, the server went down."\nStage 2 Output: "A server crash occurred yesterday."'
    },
    medium: {
      title: 'Extract-and-Format Chain',
      description: 'Structuring text before analysis.',
      prompt: 'Prompt 1: Extract all numbers from logs.\nPrompt 2: Calculate average of those numbers.',
      response: 'Stage 1: [50, 150, 100]\nStage 2: Average is 100.'
    },
    advanced: {
      title: 'JSON API Pipeline',
      description: 'Ensuring JSON complies with schemas.',
      prompt: 'Stage 1: Extract data to JSON.\nStage 2: Audit JSON against schema. If fail, fix.',
      response: 'Stage 1: {"name": "Alice"}\nStage 2: JSON conforms to schema. Output validated.'
    },
    industry: {
      title: 'Enterprise Customer Ticket Automator',
      description: 'Building a multi-stage pipeline to triage, translate, audit, and reply to customer tickets.',
      prompt: 'Pipeline design:\n1. Triage: Classify incoming ticket category.\n2. Translate: If ticket is not in English, translate.\n3. Draft: Write resolution code.\n4. Audit: Security check drafts against leaks.',
      response: 'Stage 1 Classify: "Refund Request"\nStage 2 Translation: "German translated to English: I want my refund."\nStage 3 Draft: "Approved. Draft refund JSON payload."\nStage 4 Audit: "No API keys leaked. Forwarding payload to billing gateway."'
    },
    comparison: {
      title: 'Monolithic Prompt Failure vs. Chained Pipeline Success',
      description: 'Monolithic prompts struggle with context overload; chaining isolates tasks for perfect execution.',
      isComparison: true,
      weakPrompt: 'Read this 5000-word contract, translate it to Spanish, summarize clauses 3-5, write a formal email response, and check for liabilities.',
      weakResponse: 'Result: Model runs out of output tokens, truncates the translation, and ignores the email request entirely. (Monolith failure)',
      strongPrompt: 'Execute pipeline: Stage 1: Extract clauses 3-5. -> Stage 2: Translate extracts to Spanish. -> Stage 3: Audit Spanish summaries for liability risks.',
      strongResponse: 'Result: Stage 1, 2, and 3 execute sequentially in separate API calls, returning accurate, modular responses for each task.'
    },
    interview: {
      title: 'Chaining vs. Context Injection',
      description: 'Evaluating architectural tradeoffs.',
      prompt: 'Why is prompt chaining preferred over injecting all instructions into a single large prompt?',
      response: 'Chaining isolates tasks, reducing "attention dilution" where the model ignores instructions in the middle of long prompts. It also allows developers to insert code logic (e.g. databases, custom validators, conditionals) between prompt stages.'
    }
  },

  quiz: [
    {
      id: 'q1',
      question: 'What is a key architectural advantage of Prompt Chaining over a single monolithic prompt?',
      options: [
        'It reduces the number of API calls',
        'It isolates distinct tasks, reducing attention dilution and allowing intermediate code validation',
        'It makes code syntax highlighting faster',
        'It bypasses the need for tokenization'
      ],
      correct: 1,
      explanation: 'Chaining isolates steps, which allows you to inspect, validate, and write conditional logic (e.g. database lookups) between prompts.',
    },
    {
      id: 'q2',
      question: 'In a prompt pipeline, what is the best practice for data exchange between stages?',
      options: [
        'Exchange raw paragraph formats',
        'Exchange structured formats like JSON or XML',
        'Convert to binary base64 strings',
        'Ask the user to copy-paste manually'
      ],
      correct: 1,
      explanation: 'Structured formats like JSON allow intermediate code parsers to easily validate, filter, and feed outputs into subsequent prompt stages.',
    }
  ]
}

export const advancedLesson04 = {
  id: 'advanced-04',
  title: 'AI Agent Workflows',
  subtitle: 'Autonomous loops, tool usage, and cooperative multi-agent teams',
  module: 'advanced',
  order: 4,
  duration: '20 min',
  difficulty: 'advanced',
  hasQuiz: true,
  hasDiagram: true,
  tags: ['ai-agents', 'react-loop', 'tool-use', 'multi-agent'],

  sections: [
    {
      id: 'intro',
      type: 'intro',
      title: 'AI Agents & Tool Execution',
      content: 'An **AI Agent** is a system that uses an LLM to decide actions, write tool inputs (like SQL queries, web searches, or sandbox execution), and reflect on results in an autonomous loop.',
    },
    {
      id: 'agent-loops',
      type: 'text',
      body: 'Common agent architectures include the **ReAct** (Reason + Action) loop: Thought -> Action -> Observation -> Thought. More complex setups deploy **Multi-Agent Teams**, where specialist agents cooperate to resolve complex software tasks.',
    },
  ],

  examples: {
    easy: {
      title: 'Simple Tool Calling',
      description: 'Writing search commands to fetch weather.',
      prompt: 'Agent Task: Check weather in Paris.\nAvailable tools: google_search(query)',
      response: 'Thought: I need to query weather.\nAction: Call google_search("Paris weather")\nObservation: "18C, Sunny"\nThought: I have the info.\nFinal Answer: It is 18C in Paris.'
    },
    medium: {
      title: 'ReAct Reasoning Loop',
      description: 'Tracing decision paths in log auditing.',
      prompt: 'Task: Find user auth logs on server.\nTools: list_dir(), grep_search()',
      response: 'Thought: I must find where auth logs reside.\nAction: list_dir("/var/log")\nObservation: [auth.log, syslog]\nThought: I will search auth.log.\nAction: grep_search("auth.log", "failed password")'
    },
    advanced: {
      title: 'Self-Correcting Code Agent',
      description: 'Running and fixing code in a sandbox loop.',
      prompt: 'Task: Optimize list sorting in python.\nTools: run_code()',
      response: 'Thought: Run sorting algorithm.\nAction: run_code("def sort()...")\nObservation: "SyntaxError: invalid syntax on line 3"\nThought: Fix indentation on line 3.\nAction: run_code("corrected...")\nObservation: "Success"'
    },
    industry: {
      title: 'Incident Resolution Agent Team',
      description: 'Coordinating a multi-agent team to patch a production endpoint.',
      prompt: 'Task: Hotfix SQL Injection on production API.\nAgents:\n1. Auditor Agent: Finds security vulnerabilities.\n2. Coding Agent: Writes safety patches.\n3. CI/CD Agent: Runs unit tests and builds bundle.',
      response: 'Auditor Agent: "Vulnerability located in query.py:L45."\nCoding Agent: "Patch written using SQLAlchemy parameters."\nCI/CD Agent: "Patch compiled. All unit tests passed. Production deploy safe. Closing ticket."'
    },
    comparison: {
      title: 'Static Prompt vs. Dynamic ReAct Agent Loop',
      description: 'Static prompts guess outputs; ReAct agents fetch live facts and correct issues dynamically.',
      isComparison: true,
      weakPrompt: 'Who won the soccer world cup final in 2026? (Static context lookup)',
      weakResponse: 'Answer: I cannot answer because my knowledge cutoff is in 2025. (Static limitation)',
      strongPrompt: 'Agent Task: Determine the 2026 World Cup champion.\nTools: [web_search, read_url]',
      strongResponse: 'Thought: Search for 2026 World Cup final.\nAction: web_search("2026 World Cup winner")\nObservation: "Final: Argentina vs France, Argentina wins."\nThought: Argentina won. Final Answer: Argentina.'
    },
    interview: {
      title: 'Agent Loop Failure Modes',
      description: 'Handling infinite loops in autonomous agents.',
      prompt: 'What is the "infinite loop" failure mode in AI agents and how do you prevent it?',
      response: 'Infinite loop occurs when the agent repeatedly performs the same action (e.g. searching the same term, or hitting compilation errors) without changing its strategy. It is prevented by setting a maximum step count (max_iterations limit), writing strict feedback prompts, and using structured parser rules.'
    }
  },

  quiz: [
    {
      id: 'q1',
      question: 'What is the ReAct loop framework in agent design?',
      options: [
        'A frontend framework for React.js application renders',
        'Reasoning + Action loop: Thought, Action, Observation, Thought sequence',
        'An encryption standards protocol',
        'A token compression algorithm'
      ],
      correct: 1,
      explanation: 'ReAct stands for Reason + Action, where the model explains its reasoning before writing a tool call, and reflects on the observation return.',
    },
    {
      id: 'q2',
      question: 'Which tool is essential for a Code Developer Agent to verify its code executes correctly?',
      options: ['web_search', 'run_command (sandbox environment)', 'translator', 'image_generation'],
      correct: 1,
      explanation: 'A sandboxed run_command tool is critical to compile, execute, and verify code blocks output without compromising production environments.',
    }
  ]
}

export const allAdvancedLessons = [
  advancedLesson01,
  advancedLesson02,
  advancedLesson03,
  advancedLesson04,
]
