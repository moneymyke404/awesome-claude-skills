import { Link } from 'react-router-dom'
import {
  Shield,
  Users,
  Building2,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Lock,
  TrendingUp,
  FileText,
  Globe,
} from 'lucide-react'
import { assetProtectionServices } from '@/data/services'

const serviceIconMap: Record<string, React.ElementType> = {
  'protection-strategies': Shield,
  'family-office': Users,
  'corporate-structuring': Building2,
  'risk-management': AlertTriangle,
}

const familyOfficeFeatures = [
  {
    icon: TrendingUp,
    title: 'Investment Oversight',
    description: 'Consolidated portfolio monitoring across all asset classes — equities, real estate, private equity, and alternatives.',
  },
  {
    icon: FileText,
    title: 'Consolidated Reporting',
    description: 'Unified financial dashboards and quarterly reports giving every family member a complete picture of wealth.',
  },
  {
    icon: Users,
    title: 'Governance Frameworks',
    description: 'Family charters, investment committees, and decision-making processes that prevent conflict and preserve legacy.',
  },
  {
    icon: Globe,
    title: 'Succession Planning',
    description: 'Wealth transfer strategies, trust structures, and next-generation education programs aligned with family values.',
  },
  {
    icon: Lock,
    title: 'Privacy & Security',
    description: 'Discreet administration with institutional-grade security for financial records, legal documents, and communications.',
  },
  {
    icon: Building2,
    title: 'Entity Management',
    description: 'Operating, holding, and charitable entity administration with complete compliance calendars and record-keeping.',
  },
]

const whySection = [
  { stat: '47%', label: 'of family wealth is lost by the third generation without a governance plan' },
  { stat: '73%', label: 'of HNW individuals lack a coordinated asset protection structure' },
  { stat: '$2M+', label: 'average net worth threshold where dedicated family office infrastructure becomes cost-effective' },
  { stat: '3×', label: 'return on structured wealth management vs. ad-hoc advisory relationships' },
]

export default function AssetProtectionPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-hero-gradient overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-gold/8 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="section-label mb-5">Financial Services</div>
            <h1 className="section-heading mb-5">
              Asset Protection &amp;{' '}
              <span className="text-gradient">Family Office</span>
            </h1>
            <p className="section-subheading mb-8">
              Comprehensive structures to protect, grow, and transfer wealth across generations —
              from creditor-proof entity design to full-service family office infrastructure.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">
                Schedule a Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#family-office" className="btn-ghost">
                Family Office Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-navy-500 bg-navy-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {whySection.map((item) => (
              <div key={item.stat}>
                <div className="text-3xl font-bold text-gradient font-serif">{item.stat}</div>
                <div className="text-xs text-slate-400 mt-2 leading-relaxed max-w-[180px] mx-auto">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-16 lg:py-24" id="strategies">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-4 justify-center">Core Practice Areas</div>
            <h2 className="section-heading mb-4">
              Four Pillars of{' '}
              <span className="text-gradient">Wealth Protection</span>
            </h2>
            <p className="section-subheading mx-auto">
              Each engagement is tailored — we start with a comprehensive wealth exposure assessment
              before recommending any structure.
            </p>
          </div>

          <div className="space-y-8">
            {assetProtectionServices.map((service, idx) => {
              const Icon = serviceIconMap[service.id] ?? Shield
              const isEven = idx % 2 === 0

              return (
                <div
                  key={service.id}
                  id={service.id === 'family-office' ? 'family-office' : service.id}
                  className={`scroll-mt-28 card flex flex-col lg:flex-row gap-8 lg:gap-12 ${
                    !isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className="lg:w-80 flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5">
                      <Icon className="w-7 h-7 text-gold" />
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-white mb-3">
                      {service.title}
                    </h2>
                    <p className="text-slate-400 leading-relaxed text-sm">
                      {service.description}
                    </p>
                    <Link to="/contact" className="btn-primary mt-6 text-sm py-2.5 inline-flex">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xs font-semibold tracking-widest uppercase text-slate-500 mb-4">
                      What's included
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {service.features.map((feat) => (
                        <div
                          key={feat}
                          className="flex items-start gap-3 bg-navy-700/50 border border-navy-500/70 rounded-xl px-4 py-3"
                        >
                          <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold" />
                          <span className="text-slate-300 text-sm">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Family Office Deep Dive */}
      <section
        id="family-office"
        className="scroll-mt-28 py-16 lg:py-24 bg-navy-800/30 border-y border-navy-500"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-4 justify-center">Family Office</div>
            <h2 className="section-heading mb-4">
              Your Family's{' '}
              <span className="text-gradient">Financial Command Center</span>
            </h2>
            <p className="section-subheading mx-auto">
              A dedicated family office consolidates investment management, estate planning,
              philanthropy, tax strategy, and governance under one coordinated structure —
              preserving wealth across generations.
            </p>
          </div>

          {/* Types of family office */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                title: 'Single Family Office',
                desc: 'Fully dedicated infrastructure for one ultra-high-net-worth family. Complete control, maximum privacy, and bespoke service for families with $20M+ in investable assets.',
                tag: '$20M+ AUM',
              },
              {
                title: 'Virtual Family Office',
                desc: 'Professional family office capabilities without the full overhead. Ideal for families with $2M–$20M in assets seeking institutional-grade coordination and reporting.',
                tag: '$2M–$20M AUM',
                featured: true,
              },
              {
                title: 'Multi-Family Office',
                desc: 'Shared-cost structure that delivers family office services across a select group of aligned families, reducing overhead while maintaining personalised service.',
                tag: 'Multiple Families',
              },
            ].map((type) => (
              <div
                key={type.title}
                className={`card ${type.featured ? 'border-gold/30 shadow-gold' : ''}`}
              >
                {type.featured && (
                  <div className="text-xs font-semibold text-gold mb-3">Most Popular</div>
                )}
                <div className="text-xs font-semibold px-2.5 py-1 bg-gold/10 border border-gold/20 text-gold rounded-full inline-block mb-4">
                  {type.tag}
                </div>
                <h3 className="font-serif text-xl font-bold text-white mb-3">{type.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{type.desc}</p>
              </div>
            ))}
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {familyOfficeFeatures.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4 card">
                <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1.5">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label mb-4 justify-center">Our Process</div>
            <h2 className="section-heading mb-4">
              How We Build Your{' '}
              <span className="text-gradient">Protection Structure</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Discovery', desc: 'Complete review of assets, liabilities, entity structures, and goals across all wealth holders.' },
              { step: '02', title: 'Assessment', desc: 'Map exposure gaps, creditor risks, tax inefficiencies, and succession vulnerabilities.' },
              { step: '03', title: 'Structure', desc: 'Design and implement the optimal entity, trust, and insurance architecture.' },
              { step: '04', title: 'Maintain', desc: 'Ongoing administration, compliance filings, annual reviews, and strategy updates.' },
            ].map((step) => (
              <div key={step.step} className="card text-center">
                <div className="text-4xl font-serif font-bold text-gradient mb-3">{step.step}</div>
                <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-800/40 border-t border-navy-500">
        <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Shield className="w-10 h-10 text-gold mx-auto mb-5" />
          <h2 className="section-heading mb-4">
            Protect What You've Built
          </h2>
          <p className="section-subheading mx-auto mb-8">
            A 30-minute wealth exposure assessment reveals exactly where you're vulnerable —
            and what it takes to close those gaps.
          </p>
          <Link to="/contact" className="btn-primary">
            Book a Wealth Assessment
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
