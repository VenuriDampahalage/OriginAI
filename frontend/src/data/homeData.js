export const NAV_LINKS = [
  { label: 'Home', href: '#top', type: 'anchor', active: true },
  { label: 'Chat', href: '/workspace', type: 'route' },
  { label: 'Features', href: '#features', type: 'anchor' },
  { label: 'Use Cases', href: '#prompt-bar', type: 'anchor' },
  { label: 'About', href: '#how-it-works', type: 'anchor' },
]

export const TRY_ASKING_SUGGESTIONS = [
  {
    id: 'summarize',
    label: 'Summarize a research paper',
    icon: 'graduation',
    variant: 'sky',
    samplePrompt:
      'Summarize the methodology and key findings of Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks.',
  },
  {
    id: 'compare',
    label: 'Compare two approaches',
    icon: 'layers',
    variant: 'sky',
    samplePrompt:
      'Compare dense vector retrieval vs. knowledge-graph-assisted RAG for claim-level verification in academic papers.',
  },
  {
    id: 'related',
    label: 'Find related work',
    icon: 'sprout',
    variant: 'sage',
    samplePrompt:
      'Find related work on multi-agent fact verification and citation provenance in scientific literature.',
  },
]

export const SPARKLE_SAMPLE_PROMPTS = [
  'What evidence supports or contradicts transformer scaling laws in small domain-specific corpora?',
  'Trace the primary peer-reviewed claims linking sleep deprivation to undergraduate memory consolidation.',
  'Compare LangGraph multi-agent orchestration with single-prompt RAG pipelines on citation faithfulness.',
  'Identify contradictions across recent 2024-2026 systematic reviews on AI tutoring in university STEM courses.',
]

export const FEATURE_CARDS = [
  {
    id: 'multi-agent',
    title: 'Multi-Agent Research',
    description: 'Collaborating agents for in-depth, reliable results.',
    icon: 'messages',
    variant: 'sky',
  },
  {
    id: 'verification',
    title: 'Source Verification',
    description: 'Grounded in trusted academic sources.',
    icon: 'shield',
    variant: 'sage',
  },
  {
    id: 'organization',
    title: 'Knowledge Organization',
    description: 'Save and revisit your research.',
    icon: 'book',
    variant: 'sky',
  },
  {
    id: 'citations',
    title: 'Traceable Citations',
    description: 'See where the information comes from.',
    icon: 'provenance',
    variant: 'sage',
  },
]

export const WORKFLOW_STEPS = [
  {
    id: 'explore',
    title: 'Explore',
    description: 'Understand your question.',
    icon: 'search',
    variant: 'sky',
  },
  {
    id: 'analyze',
    title: 'Analyze',
    description: 'Find and process relevant sources.',
    icon: 'layers',
    variant: 'sage',
  },
  {
    id: 'synthesize',
    title: 'Synthesize',
    description: 'Deliver a clear, verified answer.',
    icon: 'fileCheck',
    variant: 'sky',
  },
]

export const PLATFORM_STATS = [
  {
    id: 'sources',
    title: '250K+',
    subtitle: 'Academic Sources',
    icon: 'book',
  },
  {
    id: 'agents',
    title: '3+',
    subtitle: 'Specialized Agents',
    icon: 'users',
  },
  {
    id: 'speed',
    title: 'Fast & Reliable',
    subtitle: 'Responses',
    icon: 'zap',
  },
  {
    id: 'audience',
    title: 'Built for',
    subtitle: 'Students & Researchers',
    icon: 'heart',
  },
]
