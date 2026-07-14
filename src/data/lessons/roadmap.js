// ============================================================
// ROADMAP DATA — LearnWithKiarah Prompt Engineering Course
// ============================================================

export const roadmapModules = [
  {
    id: 'foundations',
    title: 'Beginning Fundamentals',
    subtitle: 'Core concepts every prompt engineer must know',
    icon: '🧠',
    color: '#6366F1',
    order: 1,
    locked: false,
    lessons: [
      {
        id: 'foundations-01',
        title: 'How LLMs Process Your Prompt',
        subtitle: 'Tokenization, the 3-step pipeline, and what the model actually sees',
        duration: '15 min',
        order: 1,
        locked: false,
        completed: false,
        type: 'lesson',
        hasQuiz: true,
        hasDiagram: true,
        route: '/prompt-engineering/foundations/llm-processing',
      },
      {
        id: 'foundations-02',
        title: 'Vector Embeddings & Concept Space',
        subtitle: 'How meaning becomes math — the geometry of understanding',
        duration: '12 min',
        order: 2,
        locked: true,
        completed: false,
        type: 'lesson',
        hasQuiz: true,
        hasDiagram: true,
        route: '/prompt-engineering/foundations/vector-embeddings',
        // TODO: Paste your Vector Embeddings content here
      },
      {
        id: 'foundations-03',
        title: 'Attention Mechanisms Explained',
        subtitle: 'How the model decides what matters in your prompt',
        duration: '18 min',
        order: 3,
        locked: true,
        completed: false,
        type: 'lesson',
        hasQuiz: true,
        hasDiagram: true,
        route: '/prompt-engineering/foundations/attention',
        // TODO: Paste your Attention Mechanism content here
      },
      {
        id: 'foundations-04',
        title: 'Temperature, Top-P & Sampling',
        subtitle: 'Control the creativity and consistency of AI responses',
        duration: '10 min',
        order: 4,
        locked: true,
        completed: false,
        type: 'lesson',
        hasQuiz: false,
        hasDiagram: false,
        route: '/prompt-engineering/foundations/sampling',
        // TODO: Paste your Temperature & Sampling content here
      },
    ],
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary',
    subtitle: '200+ essential terms every prompt engineer should know',
    icon: '📚',
    color: '#F5B400',
    order: 2,
    locked: true,
    route: '/prompt-engineering/vocabulary',
    lessons: [],
    isPage: true,
  },
  {
    id: 'structures',
    title: 'Prompt Structures',
    subtitle: 'Anatomy of high-quality prompts — frameworks and patterns',
    icon: '🏗️',
    color: '#10B981',
    order: 3,
    locked: true,
    lessons: [
      {
        id: 'structures-01',
        title: 'The Anatomy of a Prompt',
        subtitle: 'Role, context, task, constraints, and output format',
        duration: '12 min',
        order: 1,
        locked: true,
        type: 'lesson',
        route: '/prompt-engineering/structures/anatomy',
        // TODO: Paste your Prompt Anatomy content here
      },
      {
        id: 'structures-02',
        title: 'Zero-Shot vs Few-Shot Prompting',
        subtitle: 'When and how to include examples in your prompts',
        duration: '14 min',
        order: 2,
        locked: true,
        type: 'lesson',
        route: '/prompt-engineering/structures/shot-types',
        // TODO: Paste your Shot Types content here
      },
      {
        id: 'structures-03',
        title: 'Chain of Thought Prompting',
        subtitle: 'Make AI reason step by step for better results',
        duration: '16 min',
        order: 3,
        locked: true,
        type: 'lesson',
        route: '/prompt-engineering/structures/chain-of-thought',
        // TODO: Paste your Chain of Thought content here
      },
    ],
  },
  {
    id: 'examples',
    title: 'Examples',
    subtitle: 'Real prompts across 15+ categories with AI models',
    icon: '✨',
    color: '#EC4899',
    order: 4,
    locked: true,
    route: '/prompt-engineering/examples',
    lessons: [],
    isPage: true,
  },
  {
    id: 'flows',
    title: 'Prompt Flows',
    subtitle: 'Animated visual diagrams of prompt pipelines',
    icon: '🔄',
    color: '#3B82F6',
    order: 5,
    locked: true,
    route: '/prompt-engineering/flows',
    lessons: [],
    isPage: true,
  },
  {
    id: 'real-world',
    title: 'Real World Cases',
    subtitle: 'Storytelling scenarios across 10 professional roles',
    icon: '🌍',
    color: '#8B5CF6',
    order: 6,
    locked: true,
    route: '/prompt-engineering/real-world',
    lessons: [],
    isPage: true,
  },
  {
    id: 'exercises',
    title: 'Exercises',
    subtitle: 'Practice what you have learned with guided challenges',
    icon: '🎯',
    color: '#EF4444',
    order: 7,
    locked: true,
    lessons: [],
    isComingSoon: true,
    // TODO: Add exercise content here
  },
  {
    id: 'construction',
    title: 'Construction Zone',
    subtitle: 'More chapters coming soon — stay tuned!',
    icon: '🚧',
    color: '#6B7280',
    order: 8,
    locked: true,
    route: '/construction',
    lessons: [],
    isComingSoon: true,
    isPage: true,
  },
]

export const getAllLessons = () => {
  return roadmapModules.flatMap(m => m.lessons || [])
}

export const getLessonById = (id) => {
  return getAllLessons().find(l => l.id === id)
}

export const getModuleById = (id) => {
  return roadmapModules.find(m => m.id === id)
}
