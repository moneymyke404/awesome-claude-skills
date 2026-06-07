export interface TechItem {
  name: string
  description: string
  category: string
  icon?: string
}

export interface TechCategory {
  id: string
  title: string
  description: string
  color: string
  items: TechItem[]
}

export const techCategories: TechCategory[] = [
  {
    id: 'automation',
    title: 'Automation & Orchestration',
    description: 'Low-code and pro-code workflow automation platforms',
    color: 'yellow',
    items: [
      {
        name: 'n8n',
        description: 'Open-source workflow automation for API integrations, scheduled jobs, and event-driven pipelines',
        category: 'automation',
      },
      {
        name: 'Webhooks',
        description: 'Real-time HTTP push notifications for event-driven system integration',
        category: 'automation',
      },
      {
        name: 'Cron Jobs',
        description: 'Time-based scheduling for automated reports, syncs, and maintenance tasks',
        category: 'automation',
      },
      {
        name: 'Event Queues',
        description: 'Async message processing with Redis, RabbitMQ, or cloud pub/sub',
        category: 'automation',
      },
    ],
  },
  {
    id: 'data',
    title: 'Data & Databases',
    description: 'Relational, vector, and analytical data stores',
    color: 'blue',
    items: [
      {
        name: 'SQL',
        description: 'Structured query language for relational data modeling and complex analytics',
        category: 'data',
      },
      {
        name: 'PostgreSQL',
        description: 'Advanced open-source RDBMS with JSON support, full-text search, and extensions',
        category: 'data',
      },
      {
        name: 'Vector Databases',
        description: 'Semantic similarity search with pgvector, Pinecone, Qdrant, and Weaviate',
        category: 'data',
      },
      {
        name: 'RAG Systems',
        description: 'Retrieval-Augmented Generation pipelines for grounded, context-aware AI responses',
        category: 'data',
      },
    ],
  },
  {
    id: 'api',
    title: 'APIs & Data Formats',
    description: 'Standards for data exchange and API design',
    color: 'green',
    items: [
      {
        name: 'REST APIs',
        description: 'Resource-oriented HTTP APIs with standardized request/response patterns',
        category: 'api',
      },
      {
        name: 'JSON',
        description: 'Lightweight data interchange format for APIs, configuration, and storage',
        category: 'api',
      },
      {
        name: 'JSON Schema',
        description: 'Vocabulary for annotating and validating JSON document structure and types',
        category: 'api',
      },
      {
        name: 'GraphQL',
        description: 'Query language for APIs enabling precise data fetching and real-time subscriptions',
        category: 'api',
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    description: 'Large language models and AI tool integration',
    color: 'violet',
    items: [
      {
        name: 'AI Tool Calling',
        description: 'Function calling and tool-use for LLMs to take structured, real-world actions',
        category: 'ai',
      },
      {
        name: 'LLM APIs',
        description: 'Integration with OpenAI, Anthropic Claude, Mistral, and open-weight models',
        category: 'ai',
      },
      {
        name: 'Embeddings',
        description: 'Semantic vector representations for similarity search and classification',
        category: 'ai',
      },
      {
        name: 'Prompt Engineering',
        description: 'Systematic prompt design, chaining, and optimization for reliable AI outputs',
        category: 'ai',
      },
    ],
  },
  {
    id: 'infra',
    title: 'Infrastructure & DevOps',
    description: 'Containerized, self-hosted, and cloud deployment',
    color: 'cyan',
    items: [
      {
        name: 'Docker',
        description: 'Containerization for consistent, portable deployments across environments',
        category: 'infra',
      },
      {
        name: 'Docker Compose',
        description: 'Multi-container application definition and orchestration',
        category: 'infra',
      },
      {
        name: 'Self-Hosting',
        description: 'On-premise deployment of n8n, Supabase, Minio, and other open-source tools',
        category: 'infra',
      },
      {
        name: 'Nginx / Traefik',
        description: 'Reverse proxy, load balancing, and automated SSL certificate management',
        category: 'infra',
      },
    ],
  },
  {
    id: 'integrations',
    title: 'Business Integrations',
    description: 'Connect the tools your team already uses',
    color: 'orange',
    items: [
      {
        name: 'Google Sheets',
        description: 'Two-way sync, automated reports, and data collection via Sheets API and webhooks',
        category: 'integrations',
      },
      {
        name: 'Airtable',
        description: 'Relational database integrations for project management, CRM, and operations',
        category: 'integrations',
      },
      {
        name: 'CRM Platforms',
        description: 'HubSpot, Salesforce, and Pipedrive integrations for sales and customer data',
        category: 'integrations',
      },
      {
        name: 'JavaScript',
        description: 'Custom scripting for transformation, validation, and business logic in any pipeline',
        category: 'integrations',
      },
    ],
  },
]

export const techTagline = 'We speak the language of modern infrastructure — and build systems that last.'

export const techStats = [
  { value: '40+', label: 'Tech integrations delivered' },
  { value: '99.9%', label: 'Pipeline uptime SLA' },
  { value: '10×', label: 'Average efficiency gain' },
  { value: '< 48h', label: 'Typical integration delivery' },
]
