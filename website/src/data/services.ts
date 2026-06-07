export interface Service {
  id: string
  icon: string
  title: string
  tagline: string
  description: string
  features: string[]
  color: string
  path: string
}

export const services: Service[] = [
  {
    id: 'automation',
    icon: 'Zap',
    title: 'AI & Workflow Automation',
    tagline: 'Intelligent automation at scale',
    description:
      'Build end-to-end automated workflows using n8n, custom AI agents, and event-driven architectures. We eliminate manual bottlenecks and design self-healing pipelines that adapt to business logic.',
    features: [
      'n8n workflow design & deployment',
      'AI agent orchestration',
      'Event-driven automation triggers',
      'Scheduled & real-time processing',
      'Error handling & retry logic',
      'Multi-step approval workflows',
    ],
    color: 'yellow',
    path: '/services#automation',
  },
  {
    id: 'data',
    icon: 'Database',
    title: 'Data Infrastructure',
    tagline: 'Scalable, queryable, AI-ready',
    description:
      'Design and deploy production-grade SQL/PostgreSQL databases, vector stores for semantic search, and retrieval-augmented generation (RAG) pipelines. Your data becomes a strategic asset.',
    features: [
      'PostgreSQL schema design & optimization',
      'Vector database setup (pgvector, Pinecone, Qdrant)',
      'RAG pipeline architecture',
      'Data migration & ETL pipelines',
      'Query optimization & indexing',
      'Real-time sync & CDC patterns',
    ],
    color: 'blue',
    path: '/services#data',
  },
  {
    id: 'integrations',
    icon: 'Network',
    title: 'API & Integration Services',
    tagline: 'Connect everything, seamlessly',
    description:
      'Engineer robust integrations between your tools using webhooks, REST APIs, and purpose-built connectors. We bridge Google Sheets, Airtable, CRMs, ERPs, and custom platforms into a unified data ecosystem.',
    features: [
      'Webhook ingestion & fan-out',
      'REST & GraphQL API design',
      'Google Sheets / Airtable sync',
      'CRM & ERP integrations (HubSpot, Salesforce)',
      'Third-party OAuth & auth flows',
      'API rate-limit management',
    ],
    color: 'green',
    path: '/services#integrations',
  },
  {
    id: 'ai-tools',
    icon: 'BrainCircuit',
    title: 'AI Tool Calling & Agents',
    tagline: 'LLMs that take real-world action',
    description:
      'Implement function-calling, tool-use, and multi-agent systems powered by leading LLMs. We architect AI systems that reason, retrieve, and execute across your infrastructure safely and reliably.',
    features: [
      'Function calling & structured outputs',
      'Multi-agent coordination (CrewAI, LangGraph)',
      'LLM integration (OpenAI, Anthropic, Mistral)',
      'Memory & context management',
      'Tool routing & safety guardrails',
      'Streaming & async agent execution',
    ],
    color: 'violet',
    path: '/services#ai-tools',
  },
  {
    id: 'devops',
    icon: 'Container',
    title: 'Docker & Self-Hosting',
    tagline: 'Own your infrastructure',
    description:
      'Containerize, deploy, and manage your applications with Docker. We design self-hosted solutions that give you full control, reduce cloud costs, and meet compliance requirements.',
    features: [
      'Docker Compose & multi-service stacks',
      'Container orchestration',
      'Self-hosted tool deployment (n8n, Supabase, etc.)',
      'Reverse proxy & SSL (Traefik, Nginx)',
      'Automated backups & monitoring',
      'CI/CD pipeline setup',
    ],
    color: 'cyan',
    path: '/services#devops',
  },
  {
    id: 'consulting',
    icon: 'BarChart3',
    title: 'Technology Strategy',
    tagline: 'Build with purpose',
    description:
      'Fractional CTO and technology advisory services for growing companies. We audit existing stacks, design JSON schemas, create technical roadmaps, and guide teams through complex modernization projects.',
    features: [
      'Technology stack audits',
      'JSON & JSON Schema design',
      'API architecture reviews',
      'Technical roadmap planning',
      'Vendor evaluation & selection',
      'Team upskilling & documentation',
    ],
    color: 'orange',
    path: '/services#consulting',
  },
]

export const assetProtectionServices = [
  {
    id: 'protection-strategies',
    title: 'Asset Protection Strategies',
    description:
      'Comprehensive legal and financial structures to shield personal and business assets from creditors, litigation, and unforeseen liabilities.',
    features: [
      'Entity structuring (LLCs, Series LLCs, Corps)',
      'Charging order protection planning',
      'Homestead exemption optimization',
      'Exempt asset repositioning',
      'Fraudulent transfer risk analysis',
      'State vs. offshore structure comparison',
    ],
  },
  {
    id: 'family-office',
    title: 'Family Office Services',
    description:
      'Dedicated family office infrastructure for high-net-worth families — from investment oversight and consolidated reporting to governance frameworks and succession planning.',
    features: [
      'Single & multi-family office setup',
      'Investment policy statement (IPS) design',
      'Consolidated portfolio reporting',
      'Wealth transfer & estate coordination',
      'Family governance & constitution',
      'Next-generation wealth education',
    ],
  },
  {
    id: 'corporate-structuring',
    title: 'Corporate Structuring',
    description:
      'Strategic entity formation and holding company architecture designed to separate risk, optimize taxes, and facilitate growth or exit.',
    features: [
      'Holding company design',
      'Operating entity isolation',
      'IP holding structures',
      'Tax-efficient ownership layers',
      'Buy-sell agreement design',
      'Exit & liquidity planning',
    ],
  },
  {
    id: 'risk-management',
    title: 'Risk Management & Insurance',
    description:
      'Identify exposure gaps and build integrated risk management programs that protect business and personal wealth against catastrophic loss.',
    features: [
      'Risk exposure assessment',
      'Captive insurance feasibility',
      'Directors & officers liability',
      'Key-person and life insurance strategies',
      'Business interruption planning',
      'Umbrella & excess liability review',
    ],
  },
]
