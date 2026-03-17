import React, { useState } from 'react'
import { User, Mail, Phone, Shield, Edit2, Save, X, CheckCircle, Clock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const ProfilePage = () => {
  const { user, updateUser } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' })
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    if (!form.name.trim()) return toast.error('Name cannot be empty')
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    updateUser(form)
    toast.success('Profile updated!')
    setEditing(false)
    setSaving(false)
  }

  return (
    <div className="space-y-8 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-display font-bold text-dark-900 dark:text-white">Profile</h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">Manage your account information</p>
      </div>

      {/* Avatar + name */}
      <div className="card p-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-400 to-purple-600 flex items-center justify-center text-white text-3xl font-display font-bold shadow-xl shadow-brand-500/30">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <h2 className="text-xl font-display font-bold text-dark-900 dark:text-white">{user?.name}</h2>
            <p className="text-sm text-dark-400 mt-0.5">{user?.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${user?.kycStatus === 'verified' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                {user?.kycStatus === 'verified' ? <><CheckCircle className="w-3 h-3" /> KYC Verified</> : <><Clock className="w-3 h-3" /> KYC Pending</>}
              </span>
            </div>
          </div>
          <div className="ml-auto">
            {!editing ? (
              <button onClick={() => setEditing(true)} className="btn-secondary flex items-center gap-2 text-sm">
                <Edit2 className="w-3.5 h-3.5" /> Edit
              </button>
            ) : (
              <div className="flex gap-2">
                <button onClick={handleSave} disabled={saving} className="btn-primary text-sm px-4 py-2">
                  {saving ? <span className="flex items-center gap-1"><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving</span> : <><Save className="w-3.5 h-3.5" /> Save</>}
                </button>
                <button onClick={() => { setEditing(false); setForm({ name: user?.name || '', phone: user?.phone || '' }) }} className="btn-secondary text-sm px-3 py-2">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="card p-6 space-y-5">
        <h3 className="text-sm font-semibold text-dark-700 dark:text-dark-300">Account Information</h3>
        <div className="grid gap-4">
          <div>
            <label className="label flex items-center gap-2"><User className="w-3.5 h-3.5" /> Full Name</label>
            {editing ? (
              <input className="input-field" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            ) : (
              <div className="input-field bg-dark-50 dark:bg-dark-900 cursor-default">{user?.name}</div>
            )}
          </div>
          <div>
            <label className="label flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Email Address</label>
            <div className="input-field bg-dark-50 dark:bg-dark-900 cursor-default text-dark-500">{user?.email}</div>
          </div>
          <div>
            <label className="label flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> Phone Number</label>
            {editing ? (
              <input className="input-field" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="Phone number" />
            ) : (
              <div className="input-field bg-dark-50 dark:bg-dark-900 cursor-default">{user?.phone || '—'}</div>
            )}
          </div>
        </div>
      </div>

      {/* Account stats */}
      <div className="card p-6">
        <h3 className="text-sm font-semibold text-dark-700 dark:text-dark-300 mb-4">Account Summary</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'KYC Status', value: user?.kycStatus === 'verified' ? 'Verified' : 'Pending', color: user?.kycStatus === 'verified' ? 'text-emerald-500' : 'text-amber-500' },
            { label: 'Loan Limit', value: `₹${((user?.loanLimit || 500000) / 100000).toFixed(1)}L`, color: 'text-brand-500' },
            { label: 'Member Since', value: new Date(user?.createdAt || Date.now()).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }), color: 'text-dark-600 dark:text-dark-300' },
            { label: 'Account ID', value: `VLX-${String(user?.id || 0).slice(-6)}`, color: 'text-purple-500 font-mono text-xs' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-dark-50 dark:bg-dark-800/50 rounded-xl p-4">
              <p className="text-xs text-dark-400 mb-1">{label}</p>
              <p className={`text-sm font-bold ${color}`}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="card p-6">
        <h3 className="text-sm font-semibold text-dark-700 dark:text-dark-300 mb-4 flex items-center gap-2"><Shield className="w-4 h-4 text-brand-500" /> Security</h3>
        <div className="space-y-3">
          {[
            { label: 'Two-Factor Authentication', status: 'Enabled', color: 'text-emerald-500' },
            { label: 'Email Notifications', status: 'Enabled', color: 'text-emerald-500' },
            { label: 'Login Alerts', status: 'Enabled', color: 'text-emerald-500' },
          ].map(({ label, status, color }) => (
            <div key={label} className="flex items-center justify-between py-2.5 border-b border-dark-100 dark:border-dark-700 last:border-0">
              <span className="text-sm text-dark-700 dark:text-dark-300">{label}</span>
              <span className={`text-xs font-semibold ${color}`}>{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
