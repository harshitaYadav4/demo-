import React, { useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Upload, FileText, CheckCircle, XCircle, AlertTriangle,
  Brain, Shield, Eye, ChevronRight, RefreshCw, Download,
  User, MapPin, Calendar, Hash, Loader2
} from 'lucide-react'
import toast from 'react-hot-toast'
import { runFullVerificationPipeline } from '../services/mockFraudApi'
import { saveVerificationRecord } from '../utils/storage'
import { useAuth } from '../context/AuthContext'
import { Badge, ProgressBar } from '../components/shared/UIComponents'
import { cn } from '../utils/cn'

const STEPS = ['Personal Details', 'Upload Document', 'AI Processing', 'Result']

const stepIcons = [User, Upload, Brain, CheckCircle]

// Step 1 - Personal Details
const PersonalDetailsStep = ({ data, setData, onNext }) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!data.fullName || !data.dob || !data.address) return toast.error('Please fill all fields')
    onNext()
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">
      <div>
        <label className="label">Full Name</label>
        <input className="input-field" placeholder="As per your ID document" value={data.fullName}
          onChange={e => setData(d => ({ ...d, fullName: e.target.value }))} required />
      </div>
      <div>
        <label className="label">Date of Birth</label>
        <input type="date" className="input-field" value={data.dob}
          onChange={e => setData(d => ({ ...d, dob: e.target.value }))} required />
      </div>
      <div>
        <label className="label">Document Type</label>
        <select className="input-field" value={data.docType}
          onChange={e => setData(d => ({ ...d, docType: e.target.value }))}>
          <option value="aadhaar">Aadhaar Card</option>
          <option value="pan">PAN Card</option>
          <option value="passport">Passport</option>
          <option value="driving_license">Driving License</option>
        </select>
      </div>
      <div>
        <label className="label">Address</label>
        <textarea className="input-field resize-none" rows={3} placeholder="Your current address"
          value={data.address} onChange={e => setData(d => ({ ...d, address: e.target.value }))} required />
      </div>
      <button type="submit" className="btn-primary">
        Continue <ChevronRight className="w-4 h-4" />
      </button>
    </form>
  )
}

// Step 2 - Upload Document
const UploadStep = ({ file, setFile, onNext, onBack }) => {
  const [dragging, setDragging] = useState(false)
  const fileRef = useRef()

  const handleFile = (f) => {
    if (!f) return
    const valid = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf']
    if (!valid.includes(f.type)) return toast.error('Only PNG, JPG, or PDF allowed')
    if (f.size > 10 * 1024 * 1024) return toast.error('File size must be under 10MB')
    setFile(f)
    toast.success('Document uploaded successfully')
  }

  const onDrop = useCallback((e) => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }, [])

  return (
    <div className="max-w-lg space-y-6">
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => fileRef.current.click()}
        className={cn(
          'border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200',
          dragging ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20' : 'border-dark-200 dark:border-dark-700 hover:border-brand-400 dark:hover:border-brand-600 hover:bg-dark-50 dark:hover:bg-dark-800/50'
        )}
      >
        <input ref={fileRef} type="file" accept=".png,.jpg,.jpeg,.pdf" className="hidden"
          onChange={e => handleFile(e.target.files[0])} />
        {file ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
              <FileText className="w-7 h-7 text-emerald-500" />
            </div>
            <div>
              <p className="font-semibold text-dark-900 dark:text-white">{file.name}</p>
              <p className="text-sm text-dark-400 mt-1">{(file.size / 1024).toFixed(1)} KB · Click to change</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center">
              <Upload className="w-7 h-7 text-brand-500" />
            </div>
            <div>
              <p className="font-semibold text-dark-700 dark:text-dark-200">Drop your document here</p>
              <p className="text-sm text-dark-400 mt-1">or click to browse · PNG, JPG, PDF · Max 10MB</p>
            </div>
          </div>
        )}
      </div>

      {file && (
        <div className="card p-4 bg-dark-50 dark:bg-dark-800/50">
          <h4 className="text-sm font-semibold text-dark-700 dark:text-dark-300 mb-3">What our AI will analyze:</h4>
          <div className="space-y-2">
            {[
              { icon: Shield, label: 'Document tampering detection' },
              { icon: Eye, label: 'OCR data extraction & validation' },
              { icon: Brain, label: 'Fraud risk scoring (200+ signals)' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-dark-500 dark:text-dark-400">
                <Icon className="w-4 h-4 text-brand-500" />
                {label}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <button onClick={onBack} className="btn-secondary">Back</button>
        <button onClick={onNext} disabled={!file} className={cn('btn-primary', !file && 'opacity-50 cursor-not-allowed')}>
          Start AI Verification <Brain className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

// Step 3 - AI Processing
const ProcessingStep = ({ progress, steps }) => {
  const modelSteps = [
    { label: 'Uploading document', icon: Upload },
    { label: 'TamperShield Model 1', icon: Shield },
    { label: 'OmniOCR Model 2', icon: Eye },
    { label: 'FraudNet Model 3', icon: Brain },
    { label: 'Aggregating results', icon: CheckCircle },
  ]

  return (
    <div className="max-w-lg space-y-8">
      <div className="text-center">
        <div className="w-20 h-20 rounded-full bg-brand-500/10 flex items-center justify-center mx-auto mb-4 relative">
          <div className="absolute inset-0 rounded-full border-4 border-brand-500/20 border-t-brand-500 animate-spin" />
          <Brain className="w-8 h-8 text-brand-500" />
        </div>
        <h3 className="text-lg font-display font-bold text-dark-900 dark:text-white">AI Models Processing</h3>
        <p className="text-sm text-dark-400 mt-1">Three AI models are analyzing your document...</p>
      </div>

      <div>
        <div className="flex justify-between text-xs text-dark-400 mb-2">
          <span>Overall Progress</span>
          <span className="font-mono font-bold text-brand-500">{progress.percent || 0}%</span>
        </div>
        <ProgressBar value={progress.percent || 0} />
      </div>

      <div className="space-y-3">
        {modelSteps.map((step, i) => {
          const isActive = progress.step === i
          const isDone = progress.step > i
          const Icon = step.icon
          return (
            <div key={i} className={cn(
              'flex items-center gap-4 p-3.5 rounded-xl transition-all duration-300',
              isActive ? 'bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800' : 'bg-dark-50 dark:bg-dark-800/50',
              isDone ? 'opacity-60' : 'opacity-100'
            )}>
              <div className={cn(
                'w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all',
                isDone ? 'bg-emerald-500/10' : isActive ? 'bg-brand-500/10' : 'bg-dark-200 dark:bg-dark-700'
              )}>
                {isDone ? <CheckCircle className="w-4 h-4 text-emerald-500" /> :
                  isActive ? <Loader2 className="w-4 h-4 text-brand-500 animate-spin" /> :
                    <Icon className="w-4 h-4 text-dark-400" />}
              </div>
              <span className={cn(
                'text-sm font-medium transition-colors',
                isDone ? 'text-dark-400 line-through' : isActive ? 'text-brand-600 dark:text-brand-400' : 'text-dark-500 dark:text-dark-500'
              )}>
                {step.label}
              </span>
              {isActive && (
                <span className="ml-auto flex gap-1">
                  {[0, 1, 2].map(d => (
                    <span key={d} className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce"
                      style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </span>
              )}
              {isDone && <span className="ml-auto text-xs text-emerald-500 font-medium">Done</span>}
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { model: 'TamperShield', status: progress.step > 1 },
          { model: 'OmniOCR Pro', status: progress.step > 2 },
          { model: 'FraudNet ML', status: progress.step > 3 },
        ].map(({ model, status }) => (
          <div key={model} className="card p-3 text-center">
            <div className={cn('w-2 h-2 rounded-full mx-auto mb-2', status ? 'bg-emerald-500' : 'bg-dark-300 dark:bg-dark-600 animate-pulse-slow')} />
            <p className="text-xs font-mono text-dark-500 dark:text-dark-400">{model}</p>
            <p className={cn('text-xs font-semibold mt-0.5', status ? 'text-emerald-500' : 'text-dark-400')}>{status ? 'Done' : 'Running...'}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// Step 4 - Result
const ResultStep = ({ result, personalData, onRedo }) => {
  if (!result) return null
  const { aggregated, tamperingResult, ocrResult, fraudRiskResult } = result
  const isVerified = aggregated.status === 'verified'

  return (
    <div className="max-w-2xl space-y-6 animate-fade-in">
      {/* Status card */}
      <div className={cn(
        'card p-6 border-2 text-center',
        isVerified ? 'border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-900/10' : 'border-red-500/30 bg-red-50/50 dark:bg-red-900/10'
      )}>
        <div className={cn('w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4',
          isVerified ? 'bg-emerald-500/10' : 'bg-red-500/10')}>
          {isVerified
            ? <CheckCircle className="w-8 h-8 text-emerald-500" />
            : <XCircle className="w-8 h-8 text-red-500" />}
        </div>
        <h2 className={cn('text-2xl font-display font-bold mb-2', isVerified ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400')}>
          {isVerified ? 'Document Verified' : 'Fraud Detected'}
        </h2>
        <p className="text-sm text-dark-500 dark:text-dark-400">
          {isVerified
            ? 'Your document passed all AI verification checks. You are eligible for loan approval.'
            : 'Our AI models detected suspicious patterns. Your application has been flagged for review.'}
        </p>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Fraud Score', value: (aggregated.fraud_score * 100).toFixed(0) + '%', color: aggregated.fraud_score < 0.3 ? 'text-emerald-500' : aggregated.fraud_score < 0.5 ? 'text-amber-500' : 'text-red-500' },
          { label: 'AI Confidence', value: aggregated.ai_confidence + '%', color: 'text-brand-500' },
          { label: 'Tampering', value: aggregated.tampering ? 'Detected' : 'None', color: aggregated.tampering ? 'text-red-500' : 'text-emerald-500' },
          { label: 'OCR Status', value: ocrResult.extraction_status === 'success' ? 'Success' : 'Failed', color: ocrResult.extraction_status === 'success' ? 'text-emerald-500' : 'text-red-500' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card p-4 text-center">
            <p className={cn('text-xl font-display font-bold', color)}>{value}</p>
            <p className="text-xs text-dark-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Model breakdown */}
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-dark-900 dark:text-white mb-4">AI Model Breakdown</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50">
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-violet-500" />
              <div>
                <p className="text-sm font-medium text-dark-900 dark:text-white">{tamperingResult.model}</p>
                <p className="text-xs text-dark-400">Document Tampering Detector</p>
              </div>
            </div>
            <div className="text-right">
              <Badge status={tamperingResult.tampering_detected ? 'fraud_detected' : 'verified'} />
              <p className="text-xs text-dark-400 mt-1">{tamperingResult.confidence}% confidence</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50">
            <div className="flex items-center gap-3">
              <Eye className="w-4 h-4 text-brand-500" />
              <div>
                <p className="text-sm font-medium text-dark-900 dark:text-white">{ocrResult.model}</p>
                <p className="text-xs text-dark-400">OCR + Data Extraction</p>
              </div>
            </div>
            <div className="text-right">
              <Badge status={ocrResult.extraction_status === 'success' ? 'verified' : 'fraud_detected'} />
              <p className="text-xs text-dark-400 mt-1">{ocrResult.confidence}% confidence</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50">
            <div className="flex items-center gap-3">
              <Brain className="w-4 h-4 text-emerald-500" />
              <div>
                <p className="text-sm font-medium text-dark-900 dark:text-white">{fraudRiskResult.model}</p>
                <p className="text-xs text-dark-400">Fraud Risk Scoring</p>
              </div>
            </div>
            <div className="text-right">
              <Badge status={fraudRiskResult.risk_level} />
              <p className="text-xs text-dark-400 mt-1">Score: {(fraudRiskResult.fraud_score * 100).toFixed(0)}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Extracted data */}
      {ocrResult.extracted_data && (
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-dark-900 dark:text-white mb-4 flex items-center gap-2">
            <Eye className="w-4 h-4 text-brand-500" /> Extracted Document Data
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(ocrResult.extracted_data).map(([key, val]) => (
              <div key={key} className="bg-dark-50 dark:bg-dark-800/50 rounded-xl p-3">
                <p className="text-xs text-dark-400 capitalize">{key.replace(/_/g, ' ')}</p>
                <p className="text-sm font-medium text-dark-900 dark:text-white mt-0.5 font-mono">{val}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <button onClick={onRedo} className="btn-secondary flex items-center gap-2">
          <RefreshCw className="w-4 h-4" /> Verify Again
        </button>
      </div>
    </div>
  )
}

// Main KYC Page
const KYCPage = () => {
  const [step, setStep] = useState(0)
  const [personalData, setPersonalData] = useState({ fullName: '', dob: '', docType: 'aadhaar', address: '' })
  const [file, setFile] = useState(null)
  const [progress, setProgress] = useState({ step: -1, label: '', percent: 0 })
  const [result, setResult] = useState(null)
  const { updateUser } = useAuth()

  const runPipeline = async () => {
    setStep(2)
    try {
      const res = await runFullVerificationPipeline(file, (p) => setProgress(p))
      setResult(res)
      saveVerificationRecord({
        fraud_score: res.aggregated.fraud_score,
        risk_level: res.aggregated.risk_level,
        status: res.aggregated.status,
        ai_confidence: res.aggregated.ai_confidence,
        document_type: { aadhaar: 'Aadhaar Card', pan: 'PAN Card', passport: 'Passport', driving_license: 'Driving License' }[personalData.docType] || 'Document',
      })
      if (res.aggregated.status === 'verified') {
        updateUser({ kycStatus: 'verified', loanLimit: 1000000 })
        toast.success('KYC verification successful!')
      } else {
        toast.error('Fraud detected in document!')
      }
      setStep(3)
    } catch (err) {
      toast.error(err.message || 'Verification failed')
      setStep(1)
    }
  }

  const handleRedo = () => {
    setStep(0)
    setFile(null)
    setResult(null)
    setProgress({ step: -1, label: '', percent: 0 })
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-dark-900 dark:text-white">KYC Verification</h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">AI-powered identity document verification in under 5 minutes</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-0">
        {STEPS.map((s, i) => {
          const Icon = stepIcons[i]
          const isActive = step === i
          const isDone = step > i
          return (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center">
                <div className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300',
                  isDone ? 'bg-emerald-500 border-emerald-500' : isActive ? 'bg-brand-600 border-brand-600' : 'bg-white dark:bg-dark-800 border-dark-200 dark:border-dark-700'
                )}>
                  {isDone
                    ? <CheckCircle className="w-5 h-5 text-white" />
                    : <Icon className={cn('w-4 h-4', isActive ? 'text-white' : 'text-dark-400')} />}
                </div>
                <span className={cn('text-xs mt-2 font-medium hidden sm:block', isActive ? 'text-brand-600 dark:text-brand-400' : isDone ? 'text-emerald-500' : 'text-dark-400')}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={cn('flex-1 h-0.5 mx-2 transition-all duration-500', step > i ? 'bg-emerald-500' : 'bg-dark-200 dark:bg-dark-700')} />
              )}
            </React.Fragment>
          )
        })}
      </div>

      {/* Step content */}
      <div className="card p-8">
        {step === 0 && <PersonalDetailsStep data={personalData} setData={setPersonalData} onNext={() => setStep(1)} />}
        {step === 1 && <UploadStep file={file} setFile={setFile} onNext={runPipeline} onBack={() => setStep(0)} />}
        {step === 2 && <ProcessingStep progress={progress} />}
        {step === 3 && <ResultStep result={result} personalData={personalData} onRedo={handleRedo} />}
      </div>
    </div>
  )
}

export default KYCPage
