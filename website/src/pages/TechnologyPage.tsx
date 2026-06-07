import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { techCategories, techStats } from '@/data/techStack'

const categoryColorMap: Record<string, { icon: string; bg: string; border: string; heading: string }> = {
  automation:   { icon: 'text-yellow-400', bg: 'bg-yellow-400/10',  border: 'border-yellow-400/20',  heading: 'text-yellow-300' },
  data:         { icon: 'text-blue-400',   bg: 'bg-blue-400/10',    border: 'border-blue-400/20',    heading: 'text-blue-300' },
  api:          { icon: 'text-green-400',  bg: 'bg-green-400/10',   border: 'border-green-400/20',   heading: 'text-green-300' },
  ai:           { icon: 'text-violet-400', bg: 'bg-violet-400/10',  border: 'border-violet-400/20',  heading: 'text-violet-300' },
  infra:        { icon: 'text-cyan-400',   bg: 'bg-cyan-400/10',    border: 'border-cyan-400/20',    heading: 'text-cyan-300' },
  integrations: { icon: 'text-orange-400', bg: 'bg-orange-400/10',  border: 'border-orange-400/20',  heading: 'text-orange-300' },
}

const deepDiveItems = [
  {
    title: 'n8n Workflow Automation',
    body: 'We design, deploy, and maintain n8n instances — self-hosted on Docker or managed — to automate everything from lead nurturing and invoice processing to cross-platform data syncs. Our n8n workflows include error handling, retry logic, webhook triggers, and monitoring hooks.',
    tags: ['Self-hosted', 'Docker', 'Webhooks', 'Cron', 'API nodes'],
  },
  {
    title: 'JSON & JSON Schema',
    body: 'Proper data contracts prevent integration failures. We design JSON Schemas for API payloads, webhook bodies, database records, and AI tool definitions — enabling automated validation, documentation generation, and type-safe transformations at every layer.',
    tags: ['Validation', 'OpenAPI', 'TypeScript types', 'ajv', 'Zod'],
  },
  {
    title: 'SQL + PostgreSQL',
    body: 'We model, optimize, and operate production PostgreSQL databases: multi-tenant schemas, JSONB indexing, pg_partman for partitioned tables, and read-replica strategies. We also implement full-text search, Row-Level Security, and logical replication for downstream consumers.',
    tags: ['Schemas', 'Indexing', 'RLS', 'pgvector', 'Replication'],
  },
  {
    title: 'Vector Databases & RAG',
    body: 'Retrieval-Augmented Generation transforms your documents into queryable intelligence. We build embedding pipelines (chunking → embedding → storage), configure vector search with pgvector or Qdrant, and wire everything to your LLM of choice with re-ranking and context compression.',
    tags: ['pgvector', 'Qdrant', 'Pinecone', 'Embeddings', 'Re-ranking'],
  },
  {
    title: 'Docker & Self-Hosting',
    body: 'We containerize applications from scratch or migrate existing services into Docker Compose stacks. Our self-hosting packages include reverse proxy (Traefik/Nginx), Let\'s Encrypt SSL, automated daily backups to S3-compatible storage, and Uptime Kuma monitoring.',
    tags: ['Compose', 'Traefik', 'SSL', 'Backups', 'Monitoring'],
  },
  {
    title: 'Google Sheets / Airtable / CRM',
    body: 'Bidirectional sync, automated data enrichment, and reporting pipelines between spreadsheets, Airtable bases, and CRM platforms. We use Sheets API v4, Airtable REST API, and native webhooks to keep records consistent in real time without manual exports.',
    tags: ['Sheets API', 'Airtable', 'HubSpot', 'Salesforce', 'Zapier-free'],
  },
]

export default function TechnologyPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="section-label mb-5">Our Stack</div>
            <h1 className="section-heading mb-5">
              Technology Expertise
              <br />
              <span className="text-gradient">That Delivers Results</span>
            </h1>
            <p className="section-subheading">
              We don't chase trends — we deploy proven tools with precision.
              Every technology in our stack has been battle-tested across
              real-world consulting engagements.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-navy-500 bg-navy-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {techStats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-white font-serif">{stat.value}</div>
                <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech categories grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-4 justify-center">Technology Categories</div>
            <h2 className="section-heading mb-4">
              Six Domains,{' '}
              <span className="text-gradient">One Unified Stack</span>
            </h2>
            <p className="section-subheading mx-auto">
              We operate across automation, data, APIs, AI, infrastructure, and integrations —
              often combining all six in a single engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techCategories.map((cat) => {
              const c = categoryColorMap[cat.id] ?? categoryColorMap.automation
              return (
                <div key={cat.id} className="card h-full">
                  <div className={`inline-block text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full border mb-4 ${c.bg} ${c.border} ${c.heading}`}>
                    {cat.title}
                  </div>
                  <p className="text-slate-400 text-sm mb-5">{cat.description}</p>
                  <div className="space-y-3">
                    {cat.items.map((item) => (
                      <div
                        key={item.name}
                        className="bg-navy-700/50 border border-navy-500/60 rounded-xl p-3.5"
                      >
                        <div className={`font-semibold text-sm mb-1 ${c.icon}`}>{item.name}</div>
                        <div className="text-slate-400 text-xs leading-relaxed">{item.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Deep dives */}
      <section className="py-16 lg:py-24 bg-navy-800/30 border-y border-navy-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-4 justify-center">Deep Dives</div>
            <h2 className="section-heading">
              How We Use These Tools{' '}
              <span className="text-gradient">In Practice</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {deepDiveItems.map((item) => (
              <div key={item.title} className="card">
                <h3 className="font-serif text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{item.body}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 bg-navy-700 border border-navy-500 rounded-lg text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow diagram section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label mb-4 justify-center">Integration Pattern</div>
            <h2 className="section-heading mb-4">
              A Typical MPE{' '}
              <span className="text-gradient">Automation Stack</span>
            </h2>
          </div>

          {/* Visual pipeline */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-4 overflow-x-auto pb-4">
            {[
              { label: 'Trigger', sub: 'Webhook / Cron', color: 'border-yellow-400/40 text-yellow-300' },
              { label: 'Orchestration', sub: 'n8n Workflow', color: 'border-green-400/40 text-green-300' },
              { label: 'AI Processing', sub: 'LLM + Tool Calling', color: 'border-violet-400/40 text-violet-300' },
              { label: 'Data Layer', sub: 'PostgreSQL + pgvector', color: 'border-blue-400/40 text-blue-300' },
              { label: 'Output', sub: 'CRM / Sheets / API', color: 'border-orange-400/40 text-orange-300' },
            ].map((step, i, arr) => (
              <div key={step.label} className="flex items-center gap-4 flex-shrink-0">
                <div className={`border rounded-2xl px-6 py-4 text-center min-w-[140px] bg-navy-800 ${step.color}`}>
                  <div className={`text-sm font-bold mb-0.5 ${step.color.split(' ')[1]}`}>
                    {step.label}
                  </div>
                  <div className="text-slate-400 text-xs">{step.sub}</div>
                </div>
                {i < arr.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-slate-500 flex-shrink-0 hidden lg:block" />
                )}
              </div>
            ))}
          </div>

          <p className="text-center text-slate-400 text-sm mt-8 max-w-xl mx-auto">
            Each step is containerized via Docker, monitored in real time, and fully documented —
            so your team can own and extend it after delivery.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-800/40 border-t border-navy-500">
        <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading mb-4">
            Want to see this stack{' '}
            <span className="text-gradient">in action?</span>
          </h2>
          <p className="section-subheading mx-auto mb-8">
            We'll walk you through a live demo tailored to your use case — free, no commitment.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Request a Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services" className="btn-ghost">
              Browse Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
