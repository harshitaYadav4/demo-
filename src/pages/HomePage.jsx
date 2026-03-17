import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Zap, Shield, Brain, TrendingUp, ArrowRight, CheckCircle,
  Star, ChevronRight, Lock, Globe, BarChart3, Moon, Sun
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const features = [
  { icon: Brain, title: 'AI Fraud Detection', desc: '3 parallel AI models analyze documents for tampering, forgery, and fraud patterns in real-time.', color: 'from-violet-500 to-purple-600' },
  { icon: Shield, title: 'Secure Identity Verification', desc: 'Military-grade encryption with multi-layer biometric and document authentication.', color: 'from-brand-500 to-cyan-500' },
  { icon: TrendingUp, title: 'Fast Loan Approval', desc: 'Get loan decisions in under 5 minutes with automated AI-powered risk assessment.', color: 'from-emerald-500 to-teal-500' },
  { icon: BarChart3, title: 'Risk Scoring Engine', desc: 'Real-time credit scoring using 200+ behavioral and financial data points.', color: 'from-orange-500 to-amber-500' },
  { icon: Lock, title: 'Bank-Grade Security', desc: 'ISO 27001 certified infrastructure with end-to-end data encryption.', color: 'from-red-500 to-rose-600' },
  { icon: Globe, title: 'Pan-India Coverage', desc: 'Instant loans available across 500+ cities with same-day disbursement.', color: 'from-pink-500 to-fuchsia-600' },
]

const stats = [
  { value: '2.4M+', label: 'Loans Disbursed' },
  { value: '₹8,200 Cr', label: 'Total Lending' },
  { value: '99.2%', label: 'Fraud Detection Rate' },
  { value: '< 4 min', label: 'Avg. Approval Time' },
]

const testimonials = [
  { name: 'Priya Sharma', role: 'Entrepreneur, Mumbai', text: 'Got ₹5 lakh approved in 3 minutes. The AI verification was seamless!', rating: 5 },
  { name: 'Rajesh Kumar', role: 'Freelancer, Bangalore', text: 'Best digital lending experience I have had. Zero paperwork, instant decision.', rating: 5 },
  { name: 'Anita Patel', role: 'Doctor, Ahmedabad', text: 'VeriLex\'s AI fraud protection gave me confidence in the platform\'s security.', rating: 5 },
]

const HomePage = () => {
  const { user } = useAuth()
  const { isDark, toggle } = useTheme()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-dark-950/80 backdrop-blur-xl border-b border-dark-100 dark:border-dark-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/30">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-dark-900 dark:text-white">VeriLex</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-dark-600 dark:text-dark-400">
            <a href="#features" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">How it Works</a>
            <a href="#testimonials" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Reviews</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggle} className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors">
              {isDark ? <Sun className="w-4 h-4 text-dark-400" /> : <Moon className="w-4 h-4 text-dark-500" />}
            </button>
            {user ? (
              <button onClick={() => navigate('/dashboard')} className="btn-primary">
                Dashboard <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <Link to="/login" className="btn-secondary text-sm px-4 py-2">Sign In</Link>
                <Link to="/register" className="btn-primary text-sm px-4 py-2">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* BG decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-gradient-to-b from-brand-500/10 to-purple-500/5 blur-3xl" />
          <div className="absolute top-40 left-10 w-64 h-64 rounded-full bg-cyan-500/5 blur-3xl" />
          <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-purple-500/8 blur-3xl" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800 text-brand-600 dark:text-brand-400 text-xs font-semibold mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            Powered by 3 Parallel AI Models
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-extrabold text-dark-900 dark:text-white leading-none mb-6">
            Apply for Instant
            <span className="block gradient-text mt-1">Digital Loans</span>
          </h1>

          <p className="text-lg md:text-xl text-dark-500 dark:text-dark-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            AI-powered document fraud detection with 99.2% accuracy. Get loan decisions in minutes with our three-model verification system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/register" className="btn-primary text-base px-8 py-3.5 shadow-2xl shadow-brand-500/30">
              Get Started Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/dashboard/apply-loan" className="btn-outline text-base px-8 py-3.5">
              Apply Loan
            </Link>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl md:text-3xl font-display font-extrabold text-dark-900 dark:text-white">{value}</div>
                <div className="text-xs text-dark-500 dark:text-dark-400 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Pipeline visualization */}
      <section id="how-it-works" className="py-20 bg-dark-50 dark:bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">How Our AI Pipeline Works</h2>
            <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">Three specialized AI models run in parallel to deliver the most accurate fraud detection in the industry.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { model: 'Model 1', name: 'TamperShield', desc: 'Detects document tampering, pixel manipulation, and metadata inconsistencies', tags: ['Pixel Analysis', 'Metadata Check', 'Font Detection'], color: 'from-violet-500 to-purple-600', num: '01' },
              { model: 'Model 2', name: 'OmniOCR Pro', desc: 'Extracts and validates identity information with 98% accuracy using advanced OCR', tags: ['Name Extraction', 'ID Validation', 'Data Cross-Check'], color: 'from-brand-500 to-cyan-500', num: '02' },
              { model: 'Model 3', name: 'FraudNet ML', desc: 'Scores fraud probability using 200+ risk signals and behavioral patterns', tags: ['Risk Scoring', 'Behavioral AI', 'Watchlist Check'], color: 'from-emerald-500 to-teal-600', num: '03' },
            ].map(({ model, name, desc, tags, color, num }) => (
              <div key={num} className="card p-6 hover:shadow-lg transition-shadow duration-200 relative overflow-hidden group">
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-to-br ${color} opacity-5 group-hover:opacity-10 transition-opacity -translate-y-16 translate-x-16`} />
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-dark-400 dark:text-dark-500">{model}</span>
                    <span className={`text-4xl font-display font-black bg-gradient-to-br ${color} bg-clip-text text-transparent opacity-30`}>{num}</span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-dark-900 dark:text-white mb-2">{name}</h3>
                  <p className="text-sm text-dark-500 dark:text-dark-400 mb-4 leading-relaxed">{desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-lg bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 text-xs font-medium">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">Everything You Need</h2>
            <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">Enterprise-grade features built for modern digital lending.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 group cursor-pointer">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-display font-bold text-dark-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-dark-500 dark:text-dark-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-dark-50 dark:bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark-900 dark:text-white mb-4">Trusted by Millions</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, text, rating }) => (
              <div key={name} className="card p-6">
                <div className="flex mb-4">
                  {[...Array(rating)].map((_, i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-sm text-dark-600 dark:text-dark-300 mb-4 leading-relaxed">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                    {name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-dark-900 dark:text-white">{name}</p>
                    <p className="text-xs text-dark-400">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="card p-12 bg-gradient-to-br from-brand-600 to-purple-700 border-0 shadow-2xl shadow-brand-500/30">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Ready to Apply?</h2>
            <p className="text-brand-100 mb-8 text-lg">Join 2.4 million users who trust VeriLex for their lending needs.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-brand-600 bg-white hover:bg-brand-50 transition-all duration-200 hover:scale-[1.02]">
                Create Account <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/login" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white border-2 border-white/30 hover:border-white hover:bg-white/10 transition-all duration-200">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-100 dark:border-dark-800 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-bold text-dark-900 dark:text-white">VeriLex</span>
          </div>
          <p className="text-sm text-dark-400">© 2024 VeriLex Technologies. AI-Powered Digital Lending Platform.</p>
          <div className="flex items-center gap-2 text-xs text-emerald-500">
            <CheckCircle className="w-3.5 h-3.5" /> RBI Registered NBFC
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
