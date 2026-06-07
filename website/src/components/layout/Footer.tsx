import { Link } from 'react-router-dom'
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  ArrowRight,
} from 'lucide-react'

const footerLinks = {
  Services: [
    { label: 'AI & Workflow Automation', path: '/services#automation' },
    { label: 'Data Infrastructure', path: '/services#data' },
    { label: 'API & Integrations', path: '/services#integrations' },
    { label: 'AI Tool Calling', path: '/services#ai-tools' },
    { label: 'Docker & Self-Hosting', path: '/services#devops' },
    { label: 'Technology Strategy', path: '/services#consulting' },
  ],
  Protection: [
    { label: 'Asset Protection', path: '/asset-protection#strategies' },
    { label: 'Family Office', path: '/asset-protection#family-office' },
    { label: 'Corporate Structuring', path: '/asset-protection#corporate' },
    { label: 'Risk Management', path: '/asset-protection#risk' },
  ],
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Technology Stack', path: '/technology' },
    { label: 'Case Studies', path: '/about#case-studies' },
    { label: 'Careers', path: '/about#careers' },
    { label: 'Contact', path: '/contact' },
  ],
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 border-t border-navy-500">
      {/* Newsletter band */}
      <div className="border-b border-navy-500 bg-navy-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-xl text-white font-bold mb-1">
                Stay ahead of the curve
              </h3>
              <p className="text-slate-400 text-sm">
                Insights on AI automation, data infrastructure, and asset strategy.
              </p>
            </div>
            <form
              className="flex gap-2 w-full md:w-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-2.5 bg-navy-700 border border-navy-500 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold/60 transition-colors"
              />
              <button type="submit" className="btn-primary text-sm py-2.5 px-4">
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl font-serif">M</span>
              </div>
              <div>
                <div className="text-white font-bold text-base">MPE Consulting Group</div>
                <div className="text-gold text-[10px] tracking-[0.2em] uppercase">Consulting & Management</div>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              Expert consulting management services across AI automation, data infrastructure,
              integration engineering, and comprehensive asset protection.
            </p>
            <div className="space-y-2.5 text-sm text-slate-400">
              <a href="mailto:info@mpeconsultinggroup.com" className="flex items-center gap-2 hover:text-gold transition-colors">
                <Mail className="w-4 h-4" />
                info@mpeconsultinggroup.com
              </a>
              <a href="tel:+18005551234" className="flex items-center gap-2 hover:text-gold transition-colors">
                <Phone className="w-4 h-4" />
                Schedule a consultation
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Nationwide &amp; Remote
              </span>
            </div>
            <div className="flex gap-3 mt-6">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-navy-700 border border-navy-500 rounded-lg flex items-center justify-center text-slate-400 hover:text-gold hover:border-gold/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-navy-700 border border-navy-500 rounded-lg flex items-center justify-center text-slate-400 hover:text-gold hover:border-gold/40 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-slate-400 text-sm hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <span>© {year} MPE Consulting Group. All rights reserved.</span>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
