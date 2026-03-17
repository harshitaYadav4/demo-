import React, { useState, useRef } from 'react'
import {
  CreditCard, Upload, Brain, CheckCircle, XCircle,
  DollarSign, Briefcase, TrendingUp, ChevronRight,
  FileText, AlertTriangle, RefreshCw, Loader2
} from 'lucide-react'
import toast from 'react-hot-toast'
import { runFullVerificationPipeline, evaluateLoanApplication } from '../services/mockFraudApi'
import { saveLoanRecord } from '../utils/storage'
import { Badge, ProgressBar } from '../components/shared/UIComponents'
import { cn } from '../utils/cn'

const STEPS = ['Loan Details', 'Document Upload', 'AI Verification', 'Decision']

const LoanPage = () => {
  const [step, setStep] = useState(0)
  const [loanForm, setLoanForm] = useState({ loan_amount: '', monthly_income: '', employment_type: 'salaried', purpose: 'personal' })
  const [file, setFile] = useState(null)
  const [progress, setProgress] = useState({ step: -1, percent: 0 })
  const [kycResult, setKycResult] = useState(null)
  const [loanResult, setLoanResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const fileRef = useRef()

  const setField = f => e => setLoanForm(d => ({ ...d, [f]: e.target.value }))

  const handleLoanSubmit = (e) => {
    e.preventDefault()
    const amt = parseInt(loanForm.loan_amount)
    const inc = parseInt(loanForm.monthly_income)
    if (!amt || amt < 10000) return toast.error('Minimum loan amount is ₹10,000')
    if (amt > 5000000) return toast.error('Maximum loan amount is ₹50,00,000')
    if (!inc || inc < 5000) return toast.error('Minimum monthly income is ₹5,000')
    setStep(1)
  }

  const handleFile = (f) => {
    if (!f) return
    const valid = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf']
    if (!valid.includes(f.type)) return toast.error('Only PNG, JPG, or PDF allowed')
    setFile(f)
    toast.success('Document ready')
  }

  const runVerification = async () => {
    if (!file) return toast.error('Please upload a document')
    setStep(2)
    setLoading(true)
    try {
      const res = await runFullVerificationPipeline(file, p => setProgress(p))
      setKycResult(res)
      const decision = await evaluateLoanApplication(loanForm, res)
      setLoanResult(decision)
      saveLoanRecord({
        loan_id: decision.loan_id || 'N/A',
        amount: loanForm.loan_amount,
        approved_amount: decision.approved_amount,
        status: decision.approved ? 'approved' : 'rejected',
        emi: decision.emi,
      })
      if (decision.approved) toast.success('Congratulations! Loan Approved!')
      else toast.error('Loan application rejected')
      setStep(3)
    } catch (err) {
      toast.error(err.message || 'Verification failed')
      setStep(1)
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setStep(0); setLoanForm({ loan_amount: '', monthly_income: '', employment_type: 'salaried', purpose: 'personal' })
    setFile(null); setProgress({ step: -1, percent: 0 }); setKycResult(null); setLoanResult(null)
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-display font-bold text-dark-900 dark:text-white">Apply for Loan</h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">Get instant loan approval with AI-powered document verification</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-0">
        {STEPS.map((s, i) => {
          const icons = [CreditCard, Upload, Brain, CheckCircle]
          const Icon = icons[i]
          const isActive = step === i, isDone = step > i
          return (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center">
                <div className={cn('w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300',
                  isDone ? 'bg-emerald-500 border-emerald-500' : isActive ? 'bg-brand-600 border-brand-600' : 'bg-white dark:bg-dark-800 border-dark-200 dark:border-dark-700')}>
                  {isDone ? <CheckCircle className="w-5 h-5 text-white" /> : <Icon className={cn('w-4 h-4', isActive ? 'text-white' : 'text-dark-400')} />}
                </div>
                <span className={cn('text-xs mt-2 font-medium hidden sm:block', isActive ? 'text-brand-600 dark:text-brand-400' : isDone ? 'text-emerald-500' : 'text-dark-400')}>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={cn('flex-1 h-0.5 mx-2', step > i ? 'bg-emerald-500' : 'bg-dark-200 dark:bg-dark-700')} />}
            </React.Fragment>
          )
        })}
      </div>

      <div className="card p-8">
        {/* Step 0: Loan Details */}
        {step === 0 && (
          <form onSubmit={handleLoanSubmit} className="space-y-5 max-w-lg">
            <h3 className="text-lg font-display font-bold text-dark-900 dark:text-white mb-2">Loan Details</h3>
            <div>
              <label className="label">Loan Amount (₹)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 text-sm font-mono">₹</span>
                <input type="number" className="input-field pl-8" placeholder="e.g. 250000" min="10000" max="5000000"
                  value={loanForm.loan_amount} onChange={setField('loan_amount')} required />
              </div>
            </div>
            <div>
              <label className="label">Monthly Income (₹)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 text-sm font-mono">₹</span>
                <input type="number" className="input-field pl-8" placeholder="e.g. 50000" min="5000"
                  value={loanForm.monthly_income} onChange={setField('monthly_income')} required />
              </div>
            </div>
            <div>
              <label className="label">Employment Type</label>
              <select className="input-field" value={loanForm.employment_type} onChange={setField('employment_type')}>
                <option value="salaried">Salaried</option>
                <option value="self_employed">Self Employed</option>
                <option value="business">Business Owner</option>
                <option value="freelancer">Freelancer</option>
              </select>
            </div>
            <div>
              <label className="label">Loan Purpose</label>
              <select className="input-field" value={loanForm.purpose} onChange={setField('purpose')}>
                <option value="personal">Personal</option>
                <option value="business">Business</option>
                <option value="education">Education</option>
                <option value="home">Home Renovation</option>
                <option value="medical">Medical</option>
              </select>
            </div>

            {loanForm.loan_amount && loanForm.monthly_income && (
              <div className="bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800 rounded-xl p-4">
                <p className="text-sm text-brand-700 dark:text-brand-300 font-medium">Estimated EMI</p>
                <p className="text-2xl font-display font-bold text-brand-600 dark:text-brand-400 mt-1">
                  ₹{Math.round((parseInt(loanForm.loan_amount) * 0.105) / 12 + parseInt(loanForm.loan_amount) / 36).toLocaleString('en-IN')}
                  <span className="text-sm font-normal text-brand-500">/month</span>
                </p>
                <p className="text-xs text-brand-500 mt-0.5">36 months · 10.5% p.a.</p>
              </div>
            )}

            <button type="submit" className="btn-primary">
              Continue to Document Upload <ChevronRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Step 1: Upload */}
        {step === 1 && (
          <div className="max-w-lg space-y-5">
            <h3 className="text-lg font-display font-bold text-dark-900 dark:text-white">Upload Identity Document</h3>
            <p className="text-sm text-dark-500 dark:text-dark-400">Upload your Aadhaar, PAN, Passport, or Driving License for AI verification.</p>

            <div
              onClick={() => fileRef.current.click()}
              className={cn('border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all',
                'border-dark-200 dark:border-dark-700 hover:border-brand-400 dark:hover:border-brand-600 hover:bg-dark-50 dark:hover:bg-dark-800/50')}
            >
              <input ref={fileRef} type="file" accept=".png,.jpg,.jpeg,.pdf" className="hidden"
                onChange={e => handleFile(e.target.files[0])} />
              {file ? (
                <div className="flex flex-col items-center gap-2">
                  <FileText className="w-10 h-10 text-emerald-500" />
                  <p className="font-semibold text-dark-900 dark:text-white">{file.name}</p>
                  <p className="text-sm text-dark-400">Click to change</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Upload className="w-10 h-10 text-brand-400" />
                  <p className="font-semibold text-dark-700 dark:text-dark-200">Click to upload document</p>
                  <p className="text-sm text-dark-400">PNG, JPG or PDF · Max 10MB</p>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(0)} className="btn-secondary">Back</button>
              <button onClick={runVerification} disabled={!file} className={cn('btn-primary', !file && 'opacity-50 cursor-not-allowed')}>
                Run AI Verification <Brain className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Processing */}
        {step === 2 && (
          <div className="max-w-lg space-y-6 text-center">
            <div className="w-20 h-20 rounded-full bg-brand-500/10 flex items-center justify-center mx-auto relative">
              <div className="absolute inset-0 rounded-full border-4 border-brand-500/20 border-t-brand-500 animate-spin" />
              <Brain className="w-8 h-8 text-brand-500" />
            </div>
            <div>
              <h3 className="text-lg font-display font-bold text-dark-900 dark:text-white">Analyzing Your Application</h3>
              <p className="text-sm text-dark-400 mt-1">Running fraud detection + evaluating loan eligibility...</p>
            </div>
            <div>
              <div className="flex justify-between text-xs text-dark-400 mb-2">
                <span>{progress.label || 'Processing...'}</span>
                <span className="font-mono font-bold text-brand-500">{progress.percent || 0}%</span>
              </div>
              <ProgressBar value={progress.percent || 0} />
            </div>
            <div className="flex justify-center gap-2">
              {[0,1,2].map(i => <span key={i} className="w-2 h-2 rounded-full bg-brand-500 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
            </div>
          </div>
        )}

        {/* Step 3: Result */}
        {step === 3 && loanResult && kycResult && (
          <div className="max-w-2xl space-y-6 animate-fade-in">
            {/* Decision banner */}
            <div className={cn('card p-6 border-2 text-center',
              loanResult.approved ? 'border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-900/10' : 'border-red-500/30 bg-red-50/50 dark:bg-red-900/10')}>
              <div className={cn('w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4',
                loanResult.approved ? 'bg-emerald-500/10' : 'bg-red-500/10')}>
                {loanResult.approved ? <CheckCircle className="w-8 h-8 text-emerald-500" /> : <XCircle className="w-8 h-8 text-red-500" />}
              </div>
              <h2 className={cn('text-2xl font-display font-bold mb-2', loanResult.approved ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400')}>
                {loanResult.approved ? '🎉 Loan Approved!' : 'Application Rejected'}
              </h2>
              <p className="text-sm text-dark-500 dark:text-dark-400">{loanResult.reason || loanResult.details}</p>
            </div>

            {/* Loan details if approved */}
            {loanResult.approved && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: 'Approved Amount', value: `₹${Number(loanResult.approved_amount).toLocaleString('en-IN')}` },
                  { label: 'Monthly EMI', value: `₹${Number(loanResult.emi).toLocaleString('en-IN')}` },
                  { label: 'Interest Rate', value: loanResult.interest_rate },
                  { label: 'Tenure', value: loanResult.tenure },
                  { label: 'Disbursement', value: loanResult.disbursement_date },
                  { label: 'Loan ID', value: loanResult.loan_id },
                ].map(({ label, value }) => (
                  <div key={label} className="card p-4">
                    <p className="text-xs text-dark-400">{label}</p>
                    <p className="text-sm font-bold text-dark-900 dark:text-white mt-1 font-mono">{value}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Fraud summary */}
            <div className="card p-5">
              <h3 className="text-sm font-semibold text-dark-900 dark:text-white mb-3">AI Fraud Detection Summary</h3>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className={cn('text-lg font-display font-bold', kycResult.aggregated.fraud_score < 0.3 ? 'text-emerald-500' : 'text-red-500')}>
                    {(kycResult.aggregated.fraud_score * 100).toFixed(0)}%
                  </p>
                  <p className="text-xs text-dark-400">Fraud Score</p>
                </div>
                <div>
                  <p className="text-lg font-display font-bold text-brand-500">{kycResult.aggregated.ai_confidence}%</p>
                  <p className="text-xs text-dark-400">AI Confidence</p>
                </div>
                <div>
                  <Badge status={kycResult.aggregated.status} />
                  <p className="text-xs text-dark-400 mt-1">Document Status</p>
                </div>
              </div>
            </div>

            <button onClick={reset} className="btn-secondary flex items-center gap-2">
              <RefreshCw className="w-4 h-4" /> New Application
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default LoanPage
