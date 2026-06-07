import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

const inquiryTypes = [
  'AI & Workflow Automation',
  'Data Infrastructure',
  'API & Integration Services',
  'AI Tool Calling / Agents',
  'Docker & Self-Hosting',
  'Technology Strategy',
  'Asset Protection',
  'Family Office Services',
  'Other',
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    inquiryType: '',
    budget: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production: POST to API endpoint or form service
    setSubmitted(true)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="section-label mb-5 justify-center">Let's Talk</div>
          <h1 className="section-heading mb-4">
            Start the Conversation
          </h1>
          <p className="section-subheading mx-auto">
            Tell us about your goals and we'll respond within one business day
            with a tailored proposal or discovery call invitation.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Info sidebar */}
            <div className="space-y-6">
              <div className="card">
                <h2 className="font-serif text-xl font-bold text-white mb-5">Contact Info</h2>
                <div className="space-y-4 text-sm">
                  <a href="mailto:info@mpeconsultinggroup.com" className="flex items-start gap-3 text-slate-400 hover:text-gold transition-colors">
                    <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold" />
                    info@mpeconsultinggroup.com
                  </a>
                  <a href="tel:+18005551234" className="flex items-start gap-3 text-slate-400 hover:text-gold transition-colors">
                    <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold" />
                    Schedule a call via form →
                  </a>
                  <span className="flex items-start gap-3 text-slate-400">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold" />
                    Nationwide &amp; Remote — serving clients across the US
                  </span>
                  <span className="flex items-start gap-3 text-slate-400">
                    <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold" />
                    Responses within 1 business day
                  </span>
                </div>
              </div>

              <div className="card">
                <h3 className="font-semibold text-white mb-4">What happens next?</h3>
                <div className="space-y-4">
                  {[
                    { step: '1', text: 'We review your inquiry and match you with the right consultant.' },
                    { step: '2', text: 'You receive a 30-min discovery call invitation within 24 hours.' },
                    { step: '3', text: 'We provide a scoped proposal with timeline and investment.' },
                    { step: '4', text: 'We start — with clear milestones and a dedicated point of contact.' },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0 text-gold text-xs font-bold">
                        {item.step}
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card border-gold/20 bg-gold/5">
                <h3 className="font-semibold text-white mb-2">Free Discovery Call</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  No commitment, no sales pitch. Just a focused conversation about your goals
                  and whether MPE is the right fit.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="card flex flex-col items-center justify-center text-center py-20">
                  <div className="w-16 h-16 bg-green-400/10 border border-green-400/20 rounded-full flex items-center justify-center mb-5">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-white mb-3">
                    Message Received!
                  </h2>
                  <p className="text-slate-400 max-w-md">
                    Thank you for reaching out. We'll review your inquiry and get back to you
                    within one business day with next steps.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card space-y-5">
                  <h2 className="font-serif text-2xl font-bold text-white mb-1">
                    Tell us about your project
                  </h2>
                  <p className="text-slate-400 text-sm">
                    The more detail you share, the more tailored our response will be.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className="w-full px-4 py-2.5 bg-navy-700 border border-navy-500 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-gold/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full px-4 py-2.5 bg-navy-700 border border-navy-500 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-gold/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Acme Corp"
                      className="w-full px-4 py-2.5 bg-navy-700 border border-navy-500 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-gold/60 transition-colors"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">
                        Service of Interest
                      </label>
                      <select
                        name="inquiryType"
                        value={form.inquiryType}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-navy-700 border border-navy-500 rounded-lg text-white text-sm focus:outline-none focus:border-gold/60 transition-colors appearance-none"
                      >
                        <option value="">Select a service...</option>
                        {inquiryTypes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">
                        Estimated Budget
                      </label>
                      <select
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-navy-700 border border-navy-500 rounded-lg text-white text-sm focus:outline-none focus:border-gold/60 transition-colors appearance-none"
                      >
                        <option value="">Select range...</option>
                        <option value="under-5k">Under $5,000</option>
                        <option value="5k-15k">$5,000 – $15,000</option>
                        <option value="15k-50k">$15,000 – $50,000</option>
                        <option value="50k-plus">$50,000+</option>
                        <option value="retainer">Monthly Retainer</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      Project Description *
                    </label>
                    <textarea
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Describe your goals, current challenges, and what success looks like for this project..."
                      className="w-full px-4 py-2.5 bg-navy-700 border border-navy-500 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-gold/60 transition-colors resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center">
                    Send Inquiry
                    <Send className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-slate-500 text-center">
                    We respect your privacy. Your information is never shared or sold.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
