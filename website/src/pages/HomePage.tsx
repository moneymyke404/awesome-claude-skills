import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Zap,
  Database,
  Network,
  BrainCircuit,
  Container,
  BarChart3,
  Shield,
  CheckCircle,
  TrendingUp,
  Users,
  Award,
  Star,
} from 'lucide-react'
import { services } from '@/data/services'
import { techCategories } from '@/data/techStack'

const iconMap: Record<string, React.ElementType> = {
  Zap,
  Database,
  Network,
  BrainCircuit,
  Container,
  BarChart3,
  Shield,
}

const colorMap: Record<string, string> = {
  yellow: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  blue: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  green: 'text-green-400 bg-green-400/10 border-green-400/20',
  violet: 'text-violet-400 bg-violet-400/10 border-violet-400/20',
  cyan: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  orange: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  gold: 'text-gold bg-gold/10 border-gold/20',
}

const stats = [
  { icon: Users, value: '150+', label: 'Clients Served' },
  { icon: TrendingUp, value: '500+', label: 'Projects Delivered' },
  { icon: Star, value: '98%', label: 'Client Satisfaction' },
  { icon: Award, value: '10+', label: 'Years Experience' },
]

const whyMpe = [
  {
    title: 'End-to-End Ownership',
    description: 'We architect, build, and maintain — you never touch a half-finished integration again.',
  },
  {
    title: 'Modern Tech Stack',
    description: 'n8n, PostgreSQL, Docker, Vector DBs, AI agents — we use the right tools, not the trendy ones.',
  },
  {
    title: 'Business-First Thinking',
    description: 'Every technical decision maps to a business outcome. We measure in ROI, not complexity.',
  },
  {
    title: 'Secure & Compliant',
    description: 'Self-hosted options, data sovereignty, and asset-protection-aware architecture from day one.',
  },
]

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 bg-hero-gradient">
        {/* Decorative grid */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] pointer-events-none" />

        {/* Glow orbs */}
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-gold/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-blue-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="section-label mb-6 animate-fade-in">
              <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
              Consulting &amp; Management Services
            </div>

            <h1 className="section-heading mb-6 animate-slide-up animate-delay-100">
              Driving Growth Through{' '}
              <span className="text-gradient">Strategic Consulting</span>
              {' '}&amp; Intelligent Automation
            </h1>

            <p className="section-subheading mb-8 animate-slide-up animate-delay-200">
              MPE Consulting Group delivers expert management consulting across AI automation,
              data infrastructure, systems integration, and comprehensive asset protection —
              engineered to scale with your ambition.
            </p>

            <div className="flex flex-wrap gap-4 animate-slide-up animate-delay-300">
              <Link to="/contact" className="btn-primary">
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/services" className="btn-secondary">
                Explore Services
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-10 animate-slide-up animate-delay-400">
              {['AI Automation', 'Data Infrastructure', 'Asset Protection', 'Docker & DevOps'].map((badge) => (
                <span key={badge} className="flex items-center gap-1.5 text-sm text-slate-400">
                  <CheckCircle className="w-3.5 h-3.5 text-gold" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Floating tech stack pill */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-2 animate-float">
            {['n8n', 'PostgreSQL', 'Docker', 'JSON Schema', 'RAG', 'Webhooks'].map((tech) => (
              <span
                key={tech}
                className="tech-badge text-xs px-3 py-1.5 shadow-card"
                style={{ opacity: 0.85 }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────── */}
      <section className="border-y border-navy-500 bg-navy-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <Icon className="w-5 h-5 text-gold mx-auto mb-2" />
                <div className="text-3xl font-bold text-white font-serif">{value}</div>
                <div className="text-sm text-slate-400 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────── */}
      <section className="section-spacing py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-4">What We Do</div>
            <h2 className="section-heading mb-4">
              Consulting Services Built for{' '}
              <span className="text-gradient">Modern Business</span>
            </h2>
            <p className="section-subheading mx-auto">
              From intelligent automation and data architecture to asset protection —
              every engagement is scoped, delivered, and measured for business impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = iconMap[service.icon] ?? Zap
              const colors = colorMap[service.color] ?? colorMap.yellow
              const [textColor, bgColor, borderColor] = colors.split(' ')

              return (
                <Link
                  key={service.id}
                  to={service.path}
                  className="card-hover group"
                >
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${bgColor} ${borderColor}`}>
                    <Icon className={`w-6 h-6 ${textColor}`} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold tracking-wider text-gold/80 uppercase mb-3">
                    {service.tagline}
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-gold font-medium group-hover:gap-2 transition-all">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Technology Band ──────────────────────────────── */}
      <section className="py-16 bg-navy-800/40 border-y border-navy-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-10">
            <div className="max-w-xl">
              <div className="section-label mb-4">Our Stack</div>
              <h2 className="font-serif text-3xl font-bold text-white mb-3">
                Enterprise-Grade Technology,{' '}
                <span className="text-gradient">Practically Applied</span>
              </h2>
              <p className="text-slate-400 leading-relaxed">
                We implement the tools that leading engineering teams use —
                from n8n automation and PostgreSQL to Docker self-hosting and AI tool calling.
              </p>
            </div>
            <Link to="/technology" className="btn-secondary flex-shrink-0">
              See Full Tech Stack
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-3">
            {techCategories.flatMap((cat) =>
              cat.items.map((item) => (
                <span key={`${cat.id}-${item.name}`} className="tech-badge">
                  {item.name}
                </span>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── Asset Protection Callout ─────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden border border-gold/20 bg-navy-800">
            {/* BG glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-transparent pointer-events-none" />

            <div className="relative p-8 sm:p-12 lg:p-16">
              <div className="grid lg:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="section-label mb-5">Financial Services</div>
                  <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white mb-5 leading-tight">
                    Asset Protection &amp;{' '}
                    <span className="text-gradient">Family Office</span>{' '}
                    Services
                  </h2>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Beyond technology consulting, we deliver comprehensive asset protection
                    strategies and family office infrastructure for high-net-worth individuals
                    and business owners — including entity structuring, wealth transfer planning,
                    and dedicated family governance frameworks.
                  </p>
                  <Link to="/asset-protection" className="btn-primary">
                    Explore Asset Protection
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Shield, label: 'Asset Protection Strategies', desc: 'Entity structuring & creditor shields' },
                    { icon: Users, label: 'Family Office Setup', desc: 'Wealth management infrastructure' },
                    { icon: BarChart3, label: 'Corporate Structuring', desc: 'Holding company architecture' },
                    { icon: CheckCircle, label: 'Risk Management', desc: 'Insurance & exposure analysis' },
                  ].map(({ icon: Icon, label, desc }) => (
                    <div
                      key={label}
                      className="bg-navy-700/60 border border-gold/10 rounded-xl p-4"
                    >
                      <Icon className="w-5 h-5 text-gold mb-3" />
                      <div className="text-white text-sm font-semibold mb-1">{label}</div>
                      <div className="text-slate-400 text-xs">{desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why MPE ──────────────────────────────────────── */}
      <section className="py-20 bg-navy-800/30 border-y border-navy-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label mb-4">Why MPE</div>
            <h2 className="section-heading">
              Built on <span className="text-gradient">Outcomes</span>, Not Deliverables
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyMpe.map((item) => (
              <div key={item.title} className="card text-center">
                <div className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-5 justify-center">Start Today</div>
          <h2 className="section-heading mb-5">
            Ready to Build Something{' '}
            <span className="text-gradient">Exceptional?</span>
          </h2>
          <p className="section-subheading mx-auto mb-8">
            Whether you need a full automation overhaul, a single API integration, or a
            family office foundation — let's scope it together.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Book a Free Discovery Call
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services" className="btn-ghost">
              Browse All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
