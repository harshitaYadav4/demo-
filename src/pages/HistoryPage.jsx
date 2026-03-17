import React, { useState } from 'react'
import { History, Filter, Search, AlertTriangle, CheckCircle } from 'lucide-react'
import { getVerificationHistory } from '../utils/storage'
import { Badge, SectionHeader, EmptyState } from '../components/shared/UIComponents'

const HistoryPage = () => {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const history = getVerificationHistory()

  const filtered = history.filter(item => {
    const matchSearch = item.document_type?.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || item.status === filter
    return matchSearch && matchFilter
  })

  const stats = {
    total: history.length,
    verified: history.filter(h => h.status === 'verified').length,
    fraud: history.filter(h => h.status === 'fraud_detected').length,
    avgConfidence: history.length ? Math.round(history.reduce((a, h) => a + (h.ai_confidence || 90), 0) / history.length) : 0,
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-display font-bold text-dark-900 dark:text-white">Verification History</h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">All your document verification attempts and AI analysis results</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Checks', value: stats.total, color: 'text-brand-500' },
          { label: 'Verified', value: stats.verified, color: 'text-emerald-500' },
          { label: 'Fraud Detected', value: stats.fraud, color: 'text-red-500' },
          { label: 'Avg Confidence', value: stats.avgConfidence + '%', color: 'text-purple-500' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card p-4 text-center">
            <p className={`text-2xl font-display font-bold ${color}`}>{value}</p>
            <p className="text-xs text-dark-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
          <input
            className="input-field pl-10"
            placeholder="Search by document type..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {['all', 'verified', 'fraud_detected'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === f ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25' : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-dark-200 dark:hover:bg-dark-700'}`}
            >
              {f === 'all' ? 'All' : f === 'verified' ? '✓ Verified' : '✗ Fraud'}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-100 dark:border-dark-700 bg-dark-50 dark:bg-dark-800/50">
                {['Date & Time', 'Document Type', 'Fraud Score', 'Risk Level', 'AI Confidence', 'Status'].map(col => (
                  <th key={col} className="text-left text-xs font-semibold text-dark-500 dark:text-dark-400 uppercase tracking-wider px-5 py-3.5">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="py-16">
                  <EmptyState icon={History} title="No verifications found" subtitle="Try adjusting your search or filters" />
                </td></tr>
              ) : (
                filtered.map((item, idx) => (
                  <tr key={item.id} className="border-b border-dark-50 dark:border-dark-800 hover:bg-dark-50 dark:hover:bg-dark-800/40 transition-colors">
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-dark-900 dark:text-white">{item.date}</p>
                      <p className="text-xs text-dark-400">{item.time}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${item.status === 'verified' ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
                          {item.status === 'verified' ? <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> : <AlertTriangle className="w-3.5 h-3.5 text-red-500" />}
                        </div>
                        <span className="text-sm text-dark-700 dark:text-dark-300">{item.document_type}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-dark-100 dark:bg-dark-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${item.fraud_score < 0.3 ? 'bg-emerald-500' : item.fraud_score < 0.5 ? 'bg-amber-500' : 'bg-red-500'}`}
                            style={{ width: `${item.fraud_score * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-mono text-dark-700 dark:text-dark-300">{(item.fraud_score * 100).toFixed(0)}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <Badge status={item.risk_level} />
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-sm font-mono text-brand-500">{item.ai_confidence}%</span>
                    </td>
                    <td className="px-5 py-4">
                      <Badge status={item.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default HistoryPage
