import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  CheckCircle,
  Award,
  Users,
  Briefcase,
} from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Outcome-Driven',
    description: 'Every engagement is scoped to a measurable business outcome. We don\'t charge for hours — we charge for impact.',
  },
  {
    icon: Eye,
    title: 'Full Transparency',
    description: 'No black-box solutions. We document everything, transfer knowledge, and make sure your team can own what we build.',
  },
  {
    icon: Heart,
    title: 'Long-Term Partnership',
    description: 'Our best client relationships span years. We invest in understanding your business so advice compounds over time.',
  },
  {
    icon: CheckCircle,
    title: 'Technical Excellence',
    description: 'We don\'t cut corners. Schema design, error handling, monitoring, and documentation are standard — not optional.',
  },
]

const capabilities = [
  'n8n Workflow Automation',
  'PostgreSQL & Vector Databases',
  'RAG Pipeline Architecture',
  'AI Tool Calling & Agents',
  'Docker Self-Hosting',
  'Webhook & API Engineering',
  'JSON Schema Design',
  'Google Sheets / Airtable / CRM',
  'Asset Protection Structuring',
  'Family Office Setup',
  'Corporate Entity Design',
  'Risk & Insurance Strategy',
  'JavaScript / TypeScript',
  'SQL Query Optimization',
  'Fractional CTO Advisory',
]

const milestones = [
  { year: '2014', event: 'MPE Consulting Group founded — technology and financial advisory.' },
  { year: '2017', event: 'Expanded into automation-first consulting as API ecosystems matured.' },
  { year: '2020', event: 'Launched dedicated asset protection and family office practice.' },
  { year: '2022', event: 'Pioneered n8n + Vector DB + AI agent stacks for mid-market clients.' },
  { year: '2024', event: 'Scaled to 150+ clients across technology, finance, healthcare, and real estate.' },
  { year: '2026', event: 'Introducing AI Tool Calling, RAG, and next-gen automation architectures.' },
]

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="section-label mb-5">About MPE</div>
            <h1 className="section-heading mb-5">
              Expert Consulting for the{' '}
              <span className="text-gradient">Modern Enterprise</span>
            </h1>
            <p className="section-subheading">
              MPE Consulting Group brings together technology engineering, AI automation,
              and financial strategy to help businesses operate smarter, grow faster,
              and protect what they've built.
            </p>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="card border-gold/20">
              <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-2xl flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-gold" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-white mb-3">Our Mission</h2>
              <p className="text-slate-400 leading-relaxed">
                To give every ambitious business access to enterprise-grade technology consulting
                and financial strategy — regardless of size. We bridge the gap between complex
                modern infrastructure and real-world business outcomes.
              </p>
            </div>
            <div className="card border-blue-400/20">
              <div className="w-12 h-12 bg-blue-400/10 border border-blue-400/20 rounded-2xl flex items-center justify-center mb-5">
                <Eye className="w-6 h-6 text-blue-400" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-white mb-3">Our Vision</h2>
              <p className="text-slate-400 leading-relaxed">
                A world where businesses operate on intelligent, self-improving systems —
                and where the wealth those systems create is protected, structured, and
                transferred with intentionality and excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-navy-800/30 border-y border-navy-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label mb-4 justify-center">What Drives Us</div>
            <h2 className="section-heading">
              Our <span className="text-gradient">Core Values</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card text-center">
                <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label mb-4 justify-center">History</div>
            <h2 className="section-heading">
              Over a Decade of{' '}
              <span className="text-gradient">Expert Delivery</span>
            </h2>
          </div>
          <div className="max-w-2xl mx-auto relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-navy-500" />
            <div className="space-y-6">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-6 relative">
                  <div className="w-16 h-16 flex-shrink-0 bg-navy-800 border border-gold/30 rounded-2xl flex items-center justify-center z-10">
                    <span className="text-gold text-xs font-bold">{m.year}</span>
                  </div>
                  <div className="flex-1 card py-4 self-center">
                    <p className="text-slate-300 text-sm">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 bg-navy-800/30 border-y border-navy-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="section-label mb-4 justify-center">Full Capabilities</div>
            <h2 className="section-heading">
              <span className="text-gradient">Everything</span> We Bring to the Table
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {capabilities.map((cap) => (
              <span
                key={cap}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-navy-800 border border-navy-500 rounded-xl text-sm text-slate-300 hover:border-gold/40 hover:text-gold transition-colors"
              >
                <CheckCircle className="w-3.5 h-3.5 text-gold" />
                {cap}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users,    value: '150+', label: 'Clients Served' },
              { icon: Briefcase, value: '500+', label: 'Projects Delivered' },
              { icon: Award,    value: '98%',  label: 'Client Satisfaction' },
              { icon: CheckCircle, value: '10+', label: 'Years in Business' },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="card text-center">
                <Icon className="w-6 h-6 text-gold mx-auto mb-3" />
                <div className="text-3xl font-serif font-bold text-white mb-1">{value}</div>
                <div className="text-slate-400 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-800/40 border-t border-navy-500">
        <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading mb-4">
            Ready to work with us?
          </h2>
          <p className="section-subheading mx-auto mb-8">
            Let's talk about your goals and figure out the fastest path to results.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Book a Discovery Call
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services" className="btn-ghost">
              View Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
