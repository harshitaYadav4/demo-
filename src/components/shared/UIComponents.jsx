import React from 'react'
import { cn } from '../../utils/cn'
import { TrendingUp, TrendingDown } from 'lucide-react'

// Stat Card
export const StatCard = ({ title, value, subtitle, icon: Icon, iconBg = 'bg-brand-500/10', iconColor = 'text-brand-500', trend, trendLabel }) => (
  <div className="card p-5 hover:shadow-md transition-shadow duration-200">
    <div className="flex items-start justify-between mb-4">
      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', iconBg)}>
        <Icon className={cn('w-5 h-5', iconColor)} />
      </div>
      {trend !== undefined && (
        <span className={cn('flex items-center gap-1 text-xs font-medium', trend >= 0 ? 'text-emerald-500' : 'text-red-500')}>
          {trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div>
      <p className="text-2xl font-display font-bold text-dark-900 dark:text-white">{value}</p>
      <p className="text-sm font-medium text-dark-600 dark:text-dark-300 mt-0.5">{title}</p>
      {subtitle && <p className="text-xs text-dark-400 mt-1">{subtitle}</p>}
      {trendLabel && <p className="text-xs text-dark-400 mt-1">{trendLabel}</p>}
    </div>
  </div>
)

// Badge
export const Badge = ({ status }) => {
  const map = {
    verified: 'badge-verified',
    fraud_detected: 'badge-fraud',
    pending: 'badge-pending',
    processing: 'badge-processing',
    approved: 'badge-verified',
    rejected: 'badge-fraud',
    low: 'badge-verified',
    medium: 'badge-pending',
    high: 'badge-fraud',
  }
  const labels = {
    verified: '✓ Verified',
    fraud_detected: '✗ Fraud Detected',
    pending: '⏳ Pending',
    processing: '⟳ Processing',
    approved: '✓ Approved',
    rejected: '✗ Rejected',
    low: '● Low Risk',
    medium: '● Medium Risk',
    high: '● High Risk',
  }
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold', map[status] || 'badge-pending')}>
      {labels[status] || status}
    </span>
  )
}

// Skeleton loaders
export const SkeletonCard = () => (
  <div className="card p-5">
    <div className="w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-700 shimmer-bg mb-4" />
    <div className="h-7 w-24 rounded-lg bg-dark-100 dark:bg-dark-700 shimmer-bg mb-2" />
    <div className="h-4 w-32 rounded-md bg-dark-100 dark:bg-dark-700 shimmer-bg" />
  </div>
)

// Progress Bar
export const ProgressBar = ({ value, max = 100, color = 'brand' }) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  const colorMap = { brand: 'bg-brand-500', green: 'bg-emerald-500', red: 'bg-red-500', amber: 'bg-amber-500' }
  return (
    <div className="w-full h-2 bg-dark-100 dark:bg-dark-700 rounded-full overflow-hidden">
      <div
        className={cn('h-full rounded-full transition-all duration-700', colorMap[color] || colorMap.brand)}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

// Section Header
export const SectionHeader = ({ title, subtitle, action }) => (
  <div className="flex items-start justify-between mb-6">
    <div>
      <h2 className="text-xl font-display font-bold text-dark-900 dark:text-white">{title}</h2>
      {subtitle && <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{subtitle}</p>}
    </div>
    {action}
  </div>
)

// Empty State
export const EmptyState = ({ icon: Icon, title, subtitle }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="w-14 h-14 rounded-2xl bg-dark-100 dark:bg-dark-800 flex items-center justify-center mb-4">
      <Icon className="w-7 h-7 text-dark-400" />
    </div>
    <h3 className="text-base font-semibold text-dark-700 dark:text-dark-300 mb-1">{title}</h3>
    <p className="text-sm text-dark-400">{subtitle}</p>
  </div>
)
