// ============================================================
// REAL WORLD CASES — LearnWithKiarah Prompt Engineering
// ============================================================

export const characters = [
  {
    id: 'student',
    name: 'Aisha',
    role: 'University Student',
    field: 'Computer Science',
    icon: '🎓',
    avatar: 'student',
    color: '#6366F1',
    bio: 'Final year CS student working on her thesis about machine learning applications.',
    scenario: {
      title: 'Writing a Literature Review',
      situation: 'Aisha needs to write a 3,000-word literature review for her thesis on "Transformer architectures in NLP" but does not know how to structure it efficiently.',
      weakPrompt: 'Write a literature review about transformers in NLP.',
      weakResult: 'Here is a general overview of transformer models in natural language processing...',
      strongPrompt: `Act as an academic writing coach with expertise in NLP research.

I am a 4th-year Computer Science student writing a literature review for my thesis titled "Transformer Architectures and Their Impact on Modern NLP Tasks."

Help me structure a 3,000-word literature review that:
- Covers the evolution from RNNs to attention mechanisms (2015–2017)
- Analyzes the original "Attention Is All You Need" paper (Vaswani et al., 2017)  
- Covers BERT, GPT, and T5 architectures with critical comparison
- Discusses limitations and current open problems
- Uses IEEE citation format

Provide:
1. A hierarchical outline with section headers
2. 3 key papers to cite per section
3. Transition phrases between sections
4. Word count targets per section`,
      strongResult: 'Here is a structured outline for your literature review:\n\n## 1. Introduction (300 words)\nBegin by framing the shift from sequential to parallel language modeling...\n\n## 2. Pre-Transformer Era: Sequential Models (500 words)\n**Key papers:** Hochreiter & Schmidhuber (1997), Cho et al. (2014), Bahdanau et al. (2015)...',
      improvement: 'Adding specific paper titles and a draft abstract she wanted to improve further refined the output by 60%.',
      tokens: 312,
      complexity: 'Medium',
      successRate: '94%',
      difficulty: 'intermediate',
    },
  },
  {
    id: 'engineer',
    name: 'Marcus',
    role: 'Software Engineer',
    field: 'Backend Development',
    icon: '💻',
    avatar: 'engineer',
    color: '#10B981',
    bio: 'Senior backend engineer at a fintech startup, building payment processing systems.',
    scenario: {
      title: 'Architecture Decision Review',
      situation: 'Marcus needs to choose between microservices and a modular monolith for a new payment processing feature, and wants to pressure-test his thinking.',
      weakPrompt: 'Should I use microservices or monolith?',
      weakResult: 'Both have pros and cons. Microservices offer scalability while monoliths are simpler...',
      strongPrompt: `You are a principal software architect specializing in distributed systems and fintech.

Pressure-test my architecture decision for our team. Context:
- **Company stage:** 40-person fintech startup, Series A
- **Feature:** Real-time payment processing with fraud detection
- **Current system:** Rails monolith, 500k users, 98.5% uptime
- **Team size:** 4 backend engineers
- **Decision:** Microservices vs. Modular Monolith for new payment module

My current thinking: Modular Monolith because we lack DevOps capacity.

Challenge my reasoning by:
1. Arguing the strongest case FOR microservices
2. Identifying the 3 biggest risks in my modular monolith choice
3. Proposing a third hybrid option I may not have considered
4. Recommending the decision with specific conditions ("Choose X if Y, choose Z if W")`,
      strongResult: '## Challenging Your Modular Monolith Reasoning\n\n**Strongest case FOR microservices:**\nFraud detection specifically benefits from independent deployment — a fraud model update should never require a payment service restart...\n\n**3 risks in your monolith choice:**\n1. **Database coupling**: Payment and fraud detection sharing a DB creates a single point of failure for your highest-stakes operations...',
      improvement: 'Marcus got a decisive recommendation instead of a generic comparison, saving 3 hours of deliberation.',
      tokens: 445,
      complexity: 'High',
      successRate: '91%',
      difficulty: 'advanced',
    },
  },
  {
    id: 'doctor',
    name: 'Dr. Priya',
    role: 'Medical Doctor',
    field: 'Internal Medicine',
    icon: '🩺',
    avatar: 'doctor',
    color: '#EF4444',
    bio: 'Physician using AI to help draft patient education materials and streamline administrative tasks.',
    scenario: {
      title: 'Patient Education Material',
      situation: 'Dr. Priya needs to create simple, non-frightening educational content about Type 2 diabetes management for patients with low health literacy.',
      weakPrompt: 'Write patient education material about diabetes.',
      weakResult: 'Type 2 diabetes mellitus is a chronic metabolic disorder characterized by insulin resistance...',
      strongPrompt: `You are a medical writer specializing in plain-language patient education with a background in health literacy.

Create patient education material about Type 2 Diabetes Management with these requirements:

**Audience:** Adults aged 45–70, many with only a high school education, newly diagnosed
**Reading level:** 6th grade maximum (use Flesch-Kincaid score as guide)
**Tone:** Warm, encouraging, never alarming — avoid medical jargon entirely
**Format:** One A4 page (approx. 350 words + visual cue placeholders)

Cover:
1. What is happening in their body (simple analogy — NO medical terms)
2. 3 daily habits that make the biggest difference
3. Warning signs that need a doctor call TODAY (bold and boxed)
4. One encouraging closing message

Important: This will be reviewed by a physician before use. Flag any medical accuracy concerns in [REVIEW NOTES] at the end.`,
      strongResult: '# Your Body & Blood Sugar: A Simple Guide\n\n**Think of insulin as a key.** Your body makes sugar from food for energy. Insulin is the "key" that unlocks your cells so sugar can get in. With Type 2 diabetes, your keys don\'t work as well — so sugar builds up in your blood instead of going where it\'s needed...\n\n[REVIEW NOTES: Paragraph 3 simplifies metformin mechanism — recommend pharmacist review before printing]',
      improvement: 'The structured output was 90% ready to use, requiring only minor physician edits — saving 2 hours per material.',
      tokens: 398,
      complexity: 'Medium',
      successRate: '96%',
      difficulty: 'intermediate',
    },
  },
  {
    id: 'teacher',
    name: 'Sarah',
    role: 'High School Teacher',
    field: 'Mathematics',
    icon: '📐',
    avatar: 'teacher',
    color: '#F59E0B',
    bio: 'High school math teacher creating engaging, differentiated lesson plans.',
    scenario: {
      title: 'Differentiated Lesson Plan',
      situation: 'Sarah needs to teach quadratic equations to a class with mixed ability levels, from struggling students to advanced learners.',
      weakPrompt: 'Create a lesson plan for quadratic equations.',
      weakResult: 'Lesson Plan: Quadratic Equations. Objective: Students will learn to solve quadratic equations...',
      strongPrompt: `You are an experienced high school math educator and curriculum designer.

Create a 50-minute differentiated lesson plan for quadratic equations:

**Grade:** 10th grade (age 15–16)
**Class profile:**
- 8 students below grade level (struggling with factoring)
- 15 students at grade level
- 5 advanced students (ready for complex roots)
**Standard:** CCSS.MATH.CONTENT.HSA.REI.B.4

Structure the lesson with:
1. **Hook (5 min):** Real-world application that creates curiosity
2. **Direct Instruction (15 min):** Core concept with 2 worked examples
3. **Tiered Practice (20 min):** 3 levels of problems (Tier 1/2/3 clearly labeled)
4. **Exit Ticket (10 min):** Assessment with differentiated questions

For each tier, provide 3 practice problems. Include teacher notes for common misconceptions.`,
      strongResult: '# 50-Minute Lesson: Solving Quadratic Equations\n\n## Hook (5 min) — The Angry Birds Connection\n*"Angry Birds uses quadratic equations to calculate projectile paths. Today you\'ll learn the math behind the game."*\nShow a 30-second clip, then ask: "What shape does the bird\'s path make?"\n\n## Tier 1 Problems (Below Grade Level)\n1. Factor: x² + 5x + 6 = 0\n2. Factor: x² - 4 = 0...',
      improvement: 'Adding "Include a 5-minute extension challenge for early finishers" completed the differentiation perfectly.',
      tokens: 467,
      complexity: 'Medium',
      successRate: '93%',
      difficulty: 'intermediate',
    },
  },
  {
    id: 'lawyer',
    name: 'James',
    role: 'Corporate Lawyer',
    field: 'Contract Law',
    icon: '⚖️',
    avatar: 'lawyer',
    color: '#8B5CF6',
    bio: 'Corporate attorney who uses AI to speed up contract review and first-draft preparation.',
    scenario: {
      title: 'Contract Clause Risk Analysis',
      situation: 'James needs to quickly identify risk clauses in a 40-page vendor contract before a client meeting.',
      weakPrompt: 'Review this contract for problems.',
      weakResult: 'This contract contains several provisions that should be reviewed...',
      strongPrompt: `You are a corporate attorney specializing in commercial contracts and vendor agreements.

Analyze the following contract clause for legal risk. Note: This is for preliminary internal review only — not legal advice to any client.

**Clause:**
---
[PASTE CLAUSE HERE]
---

**Context:**
- My client is the BUYER in this agreement
- Jurisdiction: California, USA
- Contract value: ~$500,000/year
- Vendor is a SaaS company

Analyze for:
1. **Red Flags** (deal-breakers that require negotiation)
2. **Amber Flags** (risks worth discussing but not deal-breaking)
3. **Missing Protections** (standard clauses that should be here but aren't)
4. **Suggested Alternative Language** for each red flag

Format: Risk level, issue description, recommended action, suggested language.`,
      strongResult: '## Contract Clause Risk Analysis\n\n**🔴 RED FLAG: Unlimited Liability Waiver (Section 8.3)**\n*Risk Level: CRITICAL*\nThe clause as written caps vendor liability at "fees paid in the last 30 days" — approximately $41,000 — with no floor and no carve-out for data breaches or willful misconduct...\n\n**Suggested language:** "Notwithstanding the foregoing, the limitation of liability shall not apply to..."',
      improvement: 'Specifying the contract type (SaaS vs. services) and jurisdiction narrowed the analysis to jurisdiction-specific risks.',
      tokens: 512,
      complexity: 'High',
      successRate: '89%',
      difficulty: 'advanced',
    },
  },
  {
    id: 'marketer',
    name: 'Elena',
    role: 'Marketing Manager',
    field: 'Digital Marketing',
    icon: '📣',
    avatar: 'marketer',
    color: '#EC4899',
    bio: 'Marketing manager at a SaaS company running multi-channel campaigns.',
    scenario: {
      title: 'A/B Testing Campaign Copy',
      situation: 'Elena needs to create multiple ad copy variations for an email campaign for a new product launch with measurable CTR goals.',
      weakPrompt: 'Write marketing copy for our new product.',
      weakResult: 'Introducing our revolutionary new product that will transform the way you work...',
      strongPrompt: `You are a direct-response copywriter with a track record of high-converting email campaigns.

Create 3 A/B test variations for this email campaign:

**Product:** [PRODUCT NAME] — [ONE-SENTENCE DESCRIPTION]
**Target audience:** [ICP — e.g., "SaaS founders with 1–50 employees who struggle with churn"]
**Key differentiator:** [WHAT MAKES IT UNIQUE]
**Goal:** Drive trial signups (primary CTA)
**Tone:** Professional but not corporate — think peer-to-peer

For each variation, write:
- **Subject line** (under 45 characters)
- **Preview text** (under 90 characters)  
- **Email body** (under 150 words)
- **CTA button text** (under 5 words)
- **Why this variant works** (1 sentence hypothesis)

Variation A: Pain-focused
Variation B: Curiosity/Intrigue-led  
Variation C: Social proof / FOMO`,
      strongResult: '## Variation A: Pain-Focused\n**Subject:** Stop losing customers after month 1\n**Preview:** The one thing 87% of SaaS companies overlook\n**Body:** Your trial converts. Your onboarding looks great. But something happens at day 30...\n**CTA:** Fix Your Churn\n**Why:** Directly names the pain before offering the solution — highest resonance with churned-customer-aware founders.',
      improvement: 'Including 3 real customer testimonials allowed Elena to build a 4th social-proof variation with authentic voice.',
      tokens: 423,
      complexity: 'Medium',
      successRate: '95%',
      difficulty: 'intermediate',
    },
  },
  {
    id: 'ceo',
    name: 'David',
    role: 'CEO / Founder',
    field: 'Tech Startup',
    icon: '🚀',
    avatar: 'ceo',
    color: '#F5B400',
    bio: 'Founder of a growing B2B SaaS startup making strategic decisions daily.',
    scenario: {
      title: 'Board Meeting Prep',
      situation: 'David has a board meeting in 48 hours and needs to structure a compelling narrative around mixed metrics — strong growth but increasing burn rate.',
      weakPrompt: 'Help me prepare for a board meeting.',
      weakResult: 'To prepare for a board meeting, you should review your key metrics and financials...',
      strongPrompt: `You are a seasoned startup advisor who has helped 50+ founders present to boards. Think like a board member, not a CEO.

Help me prepare a board narrative for the following situation:

**Company:** B2B SaaS, Series A ($4M raised)
**Strong metrics:**
- MRR: $180K (↑ 22% QoQ)
- Net Revenue Retention: 118%
- New logo adds: 14 this quarter

**Concerning metrics:**
- Burn rate: $280K/month (↑ from $190K)
- Runway: 14 months
- Sales cycle extended from 45 → 67 days

**My narrative goal:** Show we're investing in deliberate growth infrastructure, not losing control of spending

Provide:
1. **Opening frame** (how to set context in first 60 seconds)
2. **The "hero story" arc** — turn mixed metrics into a coherent strategic narrative
3. **Pre-empt the 3 hardest questions** they'll ask about burn
4. **The ask** — how to frame any resource/support requests
5. **One slide** structure for each topic`,
      strongResult: '## Opening Frame (60 seconds)\n*"I want to start with what I\'m most proud of, then have a direct conversation about the one number I know is on everyone\'s mind."*\n\nLead with NRR=118%. This is your proof point that the product works and customers agree...\n\n## Pre-empt Q1: "Why is burn up 47%?"\n**Answer structure:** Acknowledge → Explain → Show control → Project\n"Burn increased by design. Here\'s exactly what we invested in and what we expect from it by Q3..."',
      improvement: 'Including the actual board members and their known concerns personalized the prep significantly.',
      tokens: 567,
      complexity: 'High',
      successRate: '92%',
      difficulty: 'advanced',
    },
  },
  {
    id: 'recruiter',
    name: 'Natasha',
    role: 'Technical Recruiter',
    field: 'Tech Hiring',
    icon: '🔍',
    avatar: 'recruiter',
    color: '#06B6D4',
    bio: 'Technical recruiter placing senior engineers at fast-growing startups.',
    scenario: {
      title: 'Job Description Optimizer',
      situation: 'Natasha needs to rewrite job descriptions that are failing to attract diverse senior engineering candidates.',
      weakPrompt: 'Improve this job description.',
      weakResult: 'Here is an improved version of your job description with better formatting...',
      strongPrompt: `You are a DEI-focused technical recruiting expert who has optimized 200+ JDs for inclusive language and conversion.

Rewrite the following job description to:
1. **Attract senior engineers** from underrepresented groups without tokenizing
2. **Remove exclusionary language** — identify any phrases that signal "culture fit" bias
3. **Lead with impact** — what the engineer will build, not what they need to have
4. **Use skills-based requirements** — separate must-haves from nice-to-haves
5. **Include compensation transparency** — salary bands, equity, benefits

**Original JD:**
---
[PASTE JOB DESCRIPTION HERE]
---

For each change you make, explain WHY it will improve diversity without sacrificing quality signals.`,
      strongResult: '## Rewritten Job Description\n\n**Senior Software Engineer — Payments Infrastructure**\n\n*What you\'ll build:* The payment system that processes $2M daily for 50,000 merchants...\n\n**[Change log]**\n❌ Removed: "Culture fit" — signals in-group bias\n✅ Replaced with: "Values alignment" with specific examples...\n❌ Removed: "10+ years experience" — proxy for age discrimination\n✅ Replaced with: Specific technical skills demonstrated through examples',
      improvement: 'Adding the actual candidate drop-off data at each funnel stage identified the specific barrier to address.',
      tokens: 434,
      complexity: 'Medium',
      successRate: '94%',
      difficulty: 'intermediate',
    },
  },
  {
    id: 'designer',
    name: 'Zara',
    role: 'UI/UX Designer',
    field: 'Product Design',
    icon: '🎨',
    avatar: 'designer',
    color: '#A78BFA',
    bio: 'Product designer working on a mobile-first fintech app redesign.',
    scenario: {
      title: 'Design Critique & Feedback',
      situation: 'Zara needs structured design critique on a checkout flow she designed to prepare for a stakeholder presentation.',
      weakPrompt: 'Review my design.',
      weakResult: 'The design looks clean and modern. Here are some suggestions for improvement...',
      strongPrompt: `You are a principal product designer with 12 years of experience in e-commerce and fintech UX.

Provide structured design critique for my checkout flow. I will describe the current design:

**Product:** Mobile checkout flow for a fintech app (iOS)
**User goal:** Complete a bank transfer in under 60 seconds
**Current flow:** [DESCRIBE OR PASTE FIGMA LINK / SCREENSHOT]
**Known issues I want feedback on:**
- Drop-off rate: 34% at step 3 (beneficiary confirmation)
- Accessibility: Unknown (not tested)
- Trust signals: Feel weak according to user testing

Critique using:
1. **Nielsen's 10 Usability Heuristics** — score each (1–5) with specific examples from my design
2. **WCAG 2.1 AA** — list any likely violations based on my description
3. **Conversion optimization** — what specifically drives the 34% drop-off
4. **Competitive benchmarking** — how top fintech apps (Wise, Revolut, Cash App) handle this step differently
5. **Priority fix list** — ranked by user impact, with effort estimate`,
      strongResult: '## Nielsen Heuristics Audit\n\n**1. Visibility of System Status: 2/5**\nThe beneficiary confirmation step lacks a clear progress indicator. Users don\'t know if they\'re on step 3/5 or 3/10. This directly explains your drop-off — uncertainty kills conversions at high-stakes moments...\n\n**Priority Fix #1 (HIGH impact, LOW effort):**\nAdd a 3-step progress bar with clear labels. Estimated: 2 hours dev, 30 min design. Expected drop-off improvement: 8–15%.',
      improvement: 'Sharing actual screenshots of the 3 competitor apps allowed more specific comparative analysis.',
      tokens: 489,
      complexity: 'High',
      successRate: '90%',
      difficulty: 'advanced',
    },
  },
  {
    id: 'creator',
    name: 'Leo',
    role: 'Content Creator',
    field: 'YouTube / Social Media',
    icon: '🎬',
    avatar: 'creator',
    color: '#F87171',
    bio: 'Tech YouTuber with 150k subscribers creating educational content about AI and programming.',
    scenario: {
      title: 'Video Script Outline',
      situation: 'Leo needs a compelling script outline for a video about "Why Your AI Prompts Fail" that balances education with entertainment.',
      weakPrompt: 'Write a YouTube script about AI prompting.',
      weakResult: 'Introduction: Hey everyone, today we\'re talking about AI prompting. This is a really important topic...',
      strongPrompt: `You are a YouTube content strategist and scriptwriter who specializes in tech education channels (think Fireship, Theo, Primeagen style).

Create a video script outline for:

**Title options:** Generate 5 title options (clickbait that doesn't lie)
**Topic:** Why most people's AI prompts fail — and the specific fixes
**Target audience:** Developers and tech enthusiasts aged 20–35
**Length:** 8–12 minutes (ideal for retention)
**Channel vibe:** Fast-paced, slightly sarcastic, technically credible, no fluff
**Goal:** 60%+ retention rate, high like-to-view ratio

Script structure:
1. **Hook (0:00–0:30):** Pattern interrupt opening — not "Hey guys!"
2. **Problem setup (0:30–2:00):** Make the viewer feel seen
3. **Core content (2:00–9:00):** 3 main points with demo moments
4. **Demo moments:** Timestamps where I show real prompt before/after
5. **CTA (9:00–10:00):** Organic, not desperate
6. **Thumbnail concept:** What image + text combo will maximize CTR

For each section, include: What to say, what to show on screen, pacing notes.`,
      strongResult: '## 5 Title Options\n1. "Your AI Prompts Are Bad. Here\'s Why." (Direct)\n2. "I Tested 200 AI Prompts So You Don\'t Have To" (Authority)\n3. "Why ChatGPT Lies to Bad Prompters" (Provocative + accurate)\n4. "The Prompt Engineering Mistake 90% of Devs Make" (Specificity)\n5. "Stop Blaming AI. Your Prompts Are the Problem." (Confrontational)\n\n## Hook (0:00–0:30)\n*On screen: Side-by-side bad prompt → gibberish output*\n"Most developers blame the AI when their prompts fail. The AI isn\'t broken. Your mental model of how it works is."',
      improvement: 'Showing 3 thumbnails from his previous top-performing videos helped match the exact visual language his audience expects.',
      tokens: 478,
      complexity: 'Medium',
      successRate: '93%',
      difficulty: 'intermediate',
    },
  },
]

export const getCharacterById = (id) => characters.find(c => c.id === id)
