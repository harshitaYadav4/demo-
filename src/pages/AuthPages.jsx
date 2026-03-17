import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Zap, ArrowRight, Mail, Lock, User, Phone } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const AuthLayout = ({ children, title, subtitle }) => (
  <div className="min-h-screen bg-dark-950 flex">
    {/* Left panel */}
    <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-brand-600 via-brand-700 to-purple-800 p-12 flex-col justify-between relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-48 translate-x-48" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 translate-y-32 -translate-x-32" />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      </div>
      <div className="relative">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-2xl text-white">VeriLex</span>
        </div>
        <h2 className="text-4xl font-display font-extrabold text-white mb-4">AI-Powered<br />Fraud Detection</h2>
        <p className="text-brand-200 text-lg leading-relaxed max-w-sm">Three parallel AI models analyze your documents with 99.2% accuracy for instant loan decisions.</p>
      </div>
      <div className="relative space-y-4">
        {[
          { num: '01', label: 'TamperShield Model', desc: 'Detects document tampering' },
          { num: '02', label: 'OmniOCR Pro Model', desc: 'Extracts document data' },
          { num: '03', label: 'FraudNet ML Model', desc: 'Scores fraud probability' },
        ].map(({ num, label, desc }) => (
          <div key={num} className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
            <span className="font-mono text-xs font-bold text-brand-300">{num}</span>
            <div>
              <p className="text-white text-sm font-semibold">{label}</p>
              <p className="text-brand-200 text-xs">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Right panel */}
    <div className="flex-1 flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-white">VeriLex</span>
        </div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">{title}</h1>
        <p className="text-dark-400 mb-8">{subtitle}</p>
        {children}
      </div>
    </div>
  </div>
)

const InputField = ({ icon: Icon, label, type = 'text', value, onChange, placeholder, required, extra }) => {
  const [show, setShow] = useState(false)
  const isPass = type === 'password'

  return (
    <div>
      <label className="block text-sm font-medium text-dark-300 mb-1.5">{label}</label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />}
        <input
          type={isPass ? (show ? 'text' : 'password') : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="w-full bg-dark-800 border border-dark-700 text-white placeholder:text-dark-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 transition-all"
          style={{ paddingLeft: Icon ? '2.75rem' : '1rem', paddingRight: isPass ? '2.75rem' : '1rem' }}
        />
        {isPass && (
          <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300">
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {extra}
    </div>
  )
}

export const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) return toast.error('Please fill in all fields')
    setLoading(true)
    try {
      await new Promise(r => setTimeout(r, 800))
      // Check if user exists in localStorage
      const stored = localStorage.getItem('verilex_registered_users')
      const users = stored ? JSON.parse(stored) : []
      const found = users.find(u => u.email === form.email && u.password === form.password)
      if (!found && !(form.email === 'demo@verilex.com' && form.password === 'demo123')) {
        throw new Error('Invalid email or password')
      }
      const userData = found || { name: 'Demo User', email: form.email, phone: '9999999999', kycStatus: 'pending', loanLimit: 500000 }
      login(userData)
      toast.success('Welcome back!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your VeriLex account">
      <form onSubmit={handleSubmit} className="space-y-5">
        <InputField icon={Mail} label="Email Address" type="email" value={form.email}
          onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="you@example.com" required />
        <InputField icon={Lock} label="Password" type="password" value={form.password}
          onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder="••••••••" required
          extra={<div className="text-right mt-1"><a href="#" className="text-xs text-brand-400 hover:text-brand-300">Forgot password?</a></div>} />

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 text-base mt-2">
          {loading ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Signing in...</span>
            : <><span>Sign In</span><ArrowRight className="w-4 h-4" /></>}
        </button>

        <div className="bg-dark-800 rounded-xl p-3 text-xs text-dark-400 text-center">
          Demo credentials: <span className="text-brand-400 font-mono">demo@verilex.com</span> / <span className="text-brand-400 font-mono">demo123</span>
        </div>

        <p className="text-center text-sm text-dark-400">
          Don't have an account?{' '}
          <Link to="/register" className="text-brand-400 hover:text-brand-300 font-medium">Create one</Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone || !form.password) return toast.error('Please fill in all fields')
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters')
    setLoading(true)
    try {
      await new Promise(r => setTimeout(r, 1000))
      // Save to "users db"
      const stored = localStorage.getItem('verilex_registered_users')
      const users = stored ? JSON.parse(stored) : []
      if (users.find(u => u.email === form.email)) throw new Error('Email already registered')
      users.push(form)
      localStorage.setItem('verilex_registered_users', JSON.stringify(users))
      register(form)
      toast.success('Account created successfully!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Create account" subtitle="Start your digital lending journey">
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField icon={User} label="Full Name" value={form.name} onChange={set('name')} placeholder="Rajesh Kumar" required />
        <InputField icon={Mail} label="Email Address" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" required />
        <InputField icon={Phone} label="Phone Number" type="tel" value={form.phone} onChange={set('phone')} placeholder="9876543210" required />
        <InputField icon={Lock} label="Password" type="password" value={form.password} onChange={set('password')} placeholder="Min. 6 characters" required />

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 text-base mt-2">
          {loading ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating account...</span>
            : <><span>Create Account</span><ArrowRight className="w-4 h-4" /></>}
        </button>

        <p className="text-center text-sm text-dark-400">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium">Sign in</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
