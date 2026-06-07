import { Link } from 'react-router-dom'
import {
  Zap, Database, Network, BrainCircuit, Container, BarChart3,
  CheckCircle, ArrowRight,
} from 'lucide-react'
import { services } from '@/data/services'

const iconMap: Record<string, React.ElementType> = {
  Zap, Database, Network, BrainCircuit, Container, BarChart3,
}

const colorMap: Record<string, { icon: string; bg: string; border: string; badge: string }> = {
  yellow:  { icon: 'text-yellow-400', bg: 'bg-yellow-400/10',  border: 'border-yellow-400/20',  badge: 'bg-yellow-400/10 text-yellow-300 border-yellow-400/20' },
  blue:    { icon: 'text-blue-400',   bg: 'bg-blue-400/10',    border: 'border-blue-400/20',    badge: 'bg-blue-400/10 text-blue-300 border-blue-400/20' },
  green:   { icon: 'text-green-400',  bg: 'bg-green-400/10',   border: 'border-green-400/20',   badge: 'bg-green-400/10 text-green-300 border-green-400/20' },
  violet:  { icon: 'text-violet-400', bg: 'bg-violet-400/10',  border: 'border-violet-400/20',  badge: 'bg-violet-400/10 text-violet-300 border-violet-400/20' },
  cyan:    { icon: 'text-cyan-400',   bg: 'bg-cyan-400/10',    border: 'border-cyan-400/20',    badge: 'bg-cyan-400/10 text-cyan-300 border-cyan-400/20' },
  orange:  { icon: 'text-orange-400', bg: 'bg-orange-400/10',  border: 'border-orange-400/20',  badge: 'bg-orange-400/10 text-orange-300 border-orange-400/20' },
}

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="section-label mb-5 justify-center">What We Deliver</div>
          <h1 className="section-heading mb-5">
            Consulting &amp; Management Services
            <br />
            <span className="text-gradient">Built to Scale</span>
          </h1>
          <p className="section-subheading mx-auto">
            Six core practice areas covering the full spectrum of modern business technology —
            from intelligent automation and data engineering to strategic advisory.
          </p>
        </div>
      </section>

      {/* Services detail */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] ?? Zap
            const c = colorMap[service.color] ?? colorMap.yellow
            const isEven = idx % 2 === 0

            return (
              <div
                id={service.id}
                key={service.id}
                className={`scroll-mt-28 card flex flex-col lg:flex-row gap-8 lg:gap-12 ${
                  !isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Icon + heading side */}
                <div className="lg:w-80 flex-shrink-0">
                  <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center mb-5 ${c.bg} ${c.border}`}>
                    <Icon className={`w-8 h-8 ${c.icon}`} />
                  </div>
                  <div className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border mb-3 ${c.badge}`}>
                    {service.tagline}
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h2>
                  <p className="text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                  <Link to="/contact" className="btn-primary mt-6 text-sm py-2.5 inline-flex">
                    Get a Quote
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Features side */}
                <div className="flex-1">
                  <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-500 mb-4">
                    What's included
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-3 bg-navy-700/50 border border-navy-500/70 rounded-xl px-4 py-3"
                      >
                        <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${c.icon}`} />
                        <span className="text-slate-300 text-sm">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-800/40 border-t border-navy-500">
        <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading mb-4">
            Not sure which service you need?
          </h2>
          <p className="section-subheading mx-auto mb-8">
            Book a free 30-minute discovery call — we'll scope the right solution for your goals.
          </p>
          <Link to="/contact" className="btn-primary">
            Book Discovery Call
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
