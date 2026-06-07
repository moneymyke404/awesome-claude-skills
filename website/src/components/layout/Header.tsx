import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, Phone } from 'lucide-react'

interface NavItem {
  label: string
  path: string
  dropdown?: { label: string; path: string }[]
}

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  {
    label: 'Services',
    path: '/services',
    dropdown: [
      { label: 'AI & Workflow Automation', path: '/services#automation' },
      { label: 'Data Infrastructure', path: '/services#data' },
      { label: 'API & Integrations', path: '/services#integrations' },
      { label: 'AI Tool Calling & Agents', path: '/services#ai-tools' },
      { label: 'Docker & Self-Hosting', path: '/services#devops' },
      { label: 'Technology Strategy', path: '/services#consulting' },
    ],
  },
  { label: 'Technology', path: '/technology' },
  { label: 'Asset Protection', path: '/asset-protection' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-950/96 backdrop-blur-md border-b border-navy-500 shadow-card'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center shadow-gold group-hover:shadow-gold-lg transition-shadow">
              <span className="text-white font-bold text-xl font-serif">M</span>
            </div>
            <div className="leading-none">
              <div className="text-white font-bold text-base tracking-tight">MPE Consulting</div>
              <div className="text-gold text-[10px] tracking-[0.2em] uppercase font-medium mt-0.5">Group</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              item.dropdown ? (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive(item.path)
                        ? 'text-gold'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${
                        activeDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div
                    className={`absolute top-full left-0 mt-1 w-56 bg-navy-800 border border-navy-500 rounded-xl shadow-card overflow-hidden transition-all duration-200 origin-top ${
                      activeDropdown === item.label
                        ? 'opacity-100 scale-100 translate-y-0'
                        : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                    }`}
                  >
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        className="block px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-gold/10 transition-colors border-b border-navy-500/50 last:border-0"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'text-gold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                  {isActive(item.path) && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-gold rounded-full" />
                  )}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+1-800-MPE-CONSULTING"
              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Schedule a Call</span>
            </a>
            <Link to="/contact" className="btn-primary text-sm py-2.5 px-5">
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-slate-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden border-t border-navy-500 overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        } bg-navy-900/98 backdrop-blur-md`}
      >
        <div className="px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <div key={item.path}>
              <Link
                to={item.path}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'text-gold bg-gold/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
              {item.dropdown?.map((sub) => (
                <Link
                  key={sub.path}
                  to={sub.path}
                  className="block pl-8 pr-3 py-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="pt-3">
            <Link to="/contact" className="btn-primary w-full justify-center text-sm">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
