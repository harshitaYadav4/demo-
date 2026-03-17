import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, CreditCard, Activity, CheckCircle, AlertTriangle, ArrowRight, TrendingUp } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { StatCard, Badge, SectionHeader } from '../components/shared/UIComponents'
import { getVerificationHistory, getLoanHistory } from '../utils/storage'

const DashboardPage = () => {
  const { user } = useAuth()
  const history = getVerificationHistory().slice(0, 3)
  const loans = getLoanHistory().slice(0, 3)

  const kycStatusColor = {
    pending: 'text-amber-500',
    verified: 'text-emerald-500',
    fraud_detected: 'text-red-500',
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-dark-900 dark:text-white">
            Good morning, {user?.name?.split(' ')[0] || 'User'} 👋
          </h1>
          <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">Here's what's happening with your account today.</p>
        </div>
        <Link to="/dashboard/kyc" className="btn-primary text-sm">
          Start KYC <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Account Status"
          value="Active"
          subtitle={`Member since ${new Date(user?.createdAt || Date.now()).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}`}
          icon={CheckCircle}
          iconBg="bg-emerald-500/10"
          iconColor="text-emerald-500"
        />
        <StatCard
          title="KYC Status"
          value={user?.kycStatus === 'verified' ? 'Verified' : 'Pending'}
          subtitle="Identity verification"
          icon={Shield}
          iconBg={user?.kycStatus === 'verified' ? 'bg-emerald-500/10' : 'bg-amber-500/10'}
          iconColor={user?.kycStatus === 'verified' ? 'text-emerald-500' : 'text-amber-500'}
        />
        <StatCard
          title="Loan Limit"
          value={`₹${((user?.loanLimit || 500000) / 100000).toFixed(1)}L`}
          subtitle="Pre-approved limit"
          icon={CreditCard}
          iconBg="bg-brand-500/10"
          iconColor="text-brand-500"
          trend={12}
        />
        <StatCard
          title="Verifications"
          value={getVerificationHistory().length}
          subtitle="Total documents checked"
          icon={Activity}
          iconBg="bg-purple-500/10"
          iconColor="text-purple-500"
        />
      </div>

      {/* KYC Banner if pending */}
      {user?.kycStatus !== 'verified' && (
        <div className="card p-5 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10 border-amber-200 dark:border-amber-800/50 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-amber-800 dark:text-amber-400">Complete KYC to unlock full loan access</p>
            <p className="text-xs text-amber-600 dark:text-amber-500 mt-0.5">Upload your identity document to get AI-verified in under 5 minutes.</p>
          </div>
          <Link to="/dashboard/kyc" className="flex-shrink-0 btn-primary text-xs px-4 py-2 bg-amber-500 hover:bg-amber-600 shadow-amber-500/30">
            Complete KYC
          </Link>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Verifications */}
        <div className="card p-6">
          <SectionHeader
            title="Recent Verifications"
            subtitle="Your latest AI document checks"
            action={<Link to="/dashboard/history" className="text-xs text-brand-500 hover:text-brand-600 font-medium flex items-center gap-1">View all <ArrowRight className="w-3 h-3" /></Link>}
          />
          {history.length === 0 ? (
            <p className="text-sm text-dark-400 text-center py-8">No verifications yet</p>
          ) : (
            <div className="space-y-3">
              {history.map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-50 dark:bg-dark-700/50 hover:bg-dark-100 dark:hover:bg-dark-700 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.status === 'verified' ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
                      {item.status === 'verified' ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <AlertTriangle className="w-4 h-4 text-red-500" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-dark-900 dark:text-white">{item.document_type}</p>
                      <p className="text-xs text-dark-400">{item.date} · {item.time}</p>
                    </div>
                  </div>
                  <Badge status={item.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Loans */}
        <div className="card p-6">
          <SectionHeader
            title="Loan Applications"
            subtitle="Your loan history"
            action={<Link to="/dashboard/apply-loan" className="text-xs text-brand-500 hover:text-brand-600 font-medium flex items-center gap-1">Apply now <ArrowRight className="w-3 h-3" /></Link>}
          />
          {loans.length === 0 ? (
            <p className="text-sm text-dark-400 text-center py-8">No loan applications yet</p>
          ) : (
            <div className="space-y-3">
              {loans.map(loan => (
                <div key={loan.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-50 dark:bg-dark-700/50 hover:bg-dark-100 dark:hover:bg-dark-700 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${loan.status === 'approved' ? 'bg-brand-500/10' : 'bg-red-500/10'}`}>
                      <CreditCard className={`w-4 h-4 ${loan.status === 'approved' ? 'text-brand-500' : 'text-red-500'}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-dark-900 dark:text-white">₹{Number(loan.amount || loan.approved_amount || 0).toLocaleString('en-IN')}</p>
                      <p className="text-xs text-dark-400 font-mono">{loan.loan_id} · {loan.date}</p>
                    </div>
                  </div>
                  <Badge status={loan.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="text-sm font-semibold text-dark-500 dark:text-dark-400 mb-3 uppercase tracking-wide">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { to: '/dashboard/kyc', icon: Shield, label: 'Verify Document', desc: 'Run AI fraud detection', color: 'from-brand-500 to-purple-600' },
            { to: '/dashboard/apply-loan', icon: CreditCard, label: 'Apply for Loan', desc: 'Get instant approval', color: 'from-emerald-500 to-teal-600' },
            { to: '/dashboard/history', icon: TrendingUp, label: 'View Reports', desc: 'Verification analytics', color: 'from-orange-500 to-amber-500' },
          ].map(({ to, icon: Icon, label, desc, color }) => (
            <Link key={to} to={to} className="card p-5 hover:shadow-md transition-all hover:-translate-y-0.5 group">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3 shadow-lg`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm font-semibold text-dark-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{label}</p>
              <p className="text-xs text-dark-400 mt-0.5">{desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
