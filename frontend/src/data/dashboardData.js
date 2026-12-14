export const DEFAULT_STUDENT_PROFILE = {
  name: 'Alex Rivera',
  email: 'alex.rivera@university.edu',
  department: 'B.Sc. Computer Science · Year 3',
  citationStyle: 'APA 7th',
}

export const QUICK_RESEARCH_ACTIONS = [
  {
    id: 'find-literature',
    label: 'Find academic literature',
    description: 'Search peer-reviewed papers and related work',
    icon: 'search',
    variant: 'sky',
  },
  {
    id: 'summarise-paper',
    label: 'Summarise research papers',
    description: 'Extract methods, results, and core takeaways',
    icon: 'fileText',
    variant: 'sage',
  },
  {
    id: 'compare-approaches',
    label: 'Compare approaches',
    description: 'Contrast findings across multiple studies',
    icon: 'layers',
    variant: 'sky',
  },
  {
    id: 'verify-claims',
    label: 'Verify claims',
    description: 'Check evidence support & trace citations',
    icon: 'shieldCheck',
    variant: 'sage',
  },
]

export const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    name: 'Faithful RAG Literature Review',
    description:
      'Evaluating dense vector retrieval vs. knowledge-graph provenance for undergraduate research assistants.',
    conversationsCount: 4,
    documentsCount: 7,
    updatedAt: 'Dec 12, 2026',
    documents: [
      'Lewis et al. (2020) — Retrieval-Augmented Generation',
      'Edge et al. (2024) — GraphRAG Narrative Discovery',
      'Chen & Patel (2025) — Claim-Level Attribution',
    ],
  },
  {
    id: 'proj-2',
    name: 'Cognitive Memory & Sleep Study',
    description:
      'Synthesizing polysomnography trials on slow-wave sleep and declarative recall in university students.',
    conversationsCount: 3,
    documentsCount: 5,
    updatedAt: 'Dec 10, 2026',
    documents: [
      'Walker & Stickgold (2023) — Sleep Architecture',
      'Diekelmann & Born (2022) — Memory Consolidation',
    ],
  },
  {
    id: 'proj-3',
    name: 'AI Tutoring in STEM Seminars',
    description:
      'Comparing empirical learning gains and citation reliability of LLM tutors in introductory CS courses.',
    conversationsCount: 2,
    documentsCount: 4,
    updatedAt: 'Dec 06, 2026',
    documents: [
      'Kumar et al. (2025) — Guided AI Scaffolding',
      'Park & Morales (2024) — Systematic Review',
    ],
  },
]

export const INITIAL_RECENT_CONVERSATIONS = [
  {
    id: 'conv-1',
    title: 'Vector RAG vs. GraphRAG Claim Verification',
    projectId: 'proj-1',
    projectName: 'Faithful RAG Literature Review',
    lastAccessed: '2 hours ago',
  },
  {
    id: 'conv-2',
    title: 'Slow-Wave Sleep vs. REM for Exam Recall',
    projectId: 'proj-2',
    projectName: 'Cognitive Memory & Sleep Study',
    lastAccessed: 'Yesterday',
  },
  {
    id: 'conv-3',
    title: 'Contradictions in Hybrid BM25 + Dense Retrieval',
    projectId: 'proj-1',
    projectName: 'Faithful RAG Literature Review',
    lastAccessed: 'Dec 10, 2026',
  },
  {
    id: 'conv-4',
    title: 'Methodology Breakdown: Guided AI Scaffolding',
    projectId: 'proj-3',
    projectName: 'AI Tutoring in STEM Seminars',
    lastAccessed: 'Dec 08, 2026',
  },
  {
    id: 'conv-5',
    title: 'Quick Citation Check on Transformer Attention',
    projectId: null,
    projectName: null,
    lastAccessed: 'Dec 05, 2026',
  },
]

export const INITIAL_SAVED_RESEARCH = [
  {
    id: 'save-1',
    title: 'Hybrid Dense + BM25 Parity on Single-Passage Lookups',
    category: 'Key Finding',
    savedAt: 'Dec 12, 2026',
    excerpt:
      'Chen & Patel (2025) report hybrid dense+lexical retrieval matches GraphRAG accuracy (87.4% vs 86.9%) at 3.1x lower latency on single-paragraph queries.',
    source: 'Chen & Patel (2025), Table 3',
  },
  {
    id: 'save-2',
    title: 'Provenance Graph Design for Claim-to-Evidence Edges',
    category: 'AI Answer',
    savedAt: 'Dec 11, 2026',
    excerpt:
      'Explicitly separating extracted spans from verified claim nodes increases human-audited citation completeness by 24% across multi-paper syntheses.',
    source: 'Verified Workspace Synthesis',
  },
  {
    id: 'save-3',
    title: 'GraphRAG: Unlocking LLM Discovery on Narrative Private Data',
    category: 'Academic Source',
    savedAt: 'Dec 09, 2026',
    excerpt:
      'Edge et al. (2024) — Foundational paper introducing hierarchical community summaries for global sensemaking queries.',
    source: 'Microsoft Research · 24 pages',
  },
  {
    id: 'save-4',
    title: 'NREM Stage N3 Spindle-Ripple Coupling Summary',
    category: 'Key Finding',
    savedAt: 'Dec 07, 2026',
    excerpt:
      'Slow oscillations during N3 correlate with 24-hour declarative word-pair retention; semester-long STEM exam transfer still lacks direct cohort data.',
    source: 'Walker & Stickgold (2023), Sec. 2.4',
  },
  {
    id: 'save-5',
    title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP',
    category: 'Academic Source',
    savedAt: 'Dec 04, 2026',
    excerpt:
      'Lewis et al. (2020) — Core parametric + non-parametric memory architecture using Dense Passage Retrieval.',
    source: 'NeurIPS · 19 pages',
  },
]
