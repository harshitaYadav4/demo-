// Mock AI Fraud Detection API Service
// Simulates 3 parallel AI models processing documents

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const randomBetween = (min, max) => Math.random() * (max - min) + min

// Model 1: Document Tampering Detector
export const runTamperingModel = async (file) => {
  await delay(randomBetween(1200, 2000))

  const tamperingDetected = Math.random() < 0.15 // 15% chance of tampering
  const confidence = Math.round(randomBetween(88, 98))

  return {
    model: 'TamperShield-v2.1',
    tampering_detected: tamperingDetected,
    confidence,
    details: {
      metadata_integrity: tamperingDetected ? 'compromised' : 'intact',
      pixel_analysis: tamperingDetected ? 'anomalies_detected' : 'clean',
      font_consistency: tamperingDetected ? 'irregular' : 'consistent',
      compression_artifacts: tamperingDetected ? 'suspicious' : 'normal',
    },
    processing_time_ms: Math.round(randomBetween(800, 1500)),
  }
}

// Model 2: OCR + Data Extraction
export const runOCRModel = async (file) => {
  await delay(randomBetween(1500, 2500))

  const confidence = Math.round(randomBetween(85, 99))
  const names = ['Rajesh Kumar', 'Priya Sharma', 'Amit Patel', 'Sunita Verma', 'Vikram Singh']
  const randomName = names[Math.floor(Math.random() * names.length)]
  const idNum = `IND${Math.random().toString(36).substr(2, 9).toUpperCase()}`

  return {
    model: 'OmniOCR-Pro-v3',
    extraction_status: 'success',
    confidence,
    extracted_data: {
      name: randomName,
      id_number: idNum,
      date_of_birth: `${Math.floor(randomBetween(1, 28))}/0${Math.floor(randomBetween(1, 9))}/${Math.floor(randomBetween(1975, 2000))}`,
      address: '123, MG Road, Bangalore, Karnataka - 560001',
      document_type: 'Aadhaar Card',
      issue_date: '15/03/2019',
      expiry_date: '14/03/2029',
    },
    processing_time_ms: Math.round(randomBetween(1000, 2000)),
  }
}

// Model 3: Fraud Risk Scoring Model
export const runFraudRiskModel = async (file) => {
  await delay(randomBetween(2000, 3000))

  const fraudScore = parseFloat(randomBetween(0.05, 0.35).toFixed(2))
  let riskLevel, riskColor
  if (fraudScore < 0.2) { riskLevel = 'low'; riskColor = 'green' }
  else if (fraudScore < 0.5) { riskLevel = 'medium'; riskColor = 'amber' }
  else { riskLevel = 'high'; riskColor = 'red' }

  return {
    model: 'FraudNet-ML-v4.2',
    fraud_score: fraudScore,
    risk_level: riskLevel,
    risk_color: riskColor,
    risk_factors: {
      identity_mismatch: fraudScore > 0.4 ? 'detected' : 'none',
      document_age: fraudScore > 0.5 ? 'suspicious' : 'valid',
      behavioral_signals: fraudScore > 0.3 ? 'moderate' : 'normal',
      cross_reference_check: 'passed',
      watchlist_match: fraudScore > 0.6 ? 'found' : 'none',
    },
    processing_time_ms: Math.round(randomBetween(1500, 2500)),
  }
}

// Aggregate results from all 3 models
export const aggregateResults = (tamperingResult, ocrResult, fraudRiskResult) => {
  const isFraud = tamperingResult.tampering_detected || fraudRiskResult.fraud_score > 0.5
  const avgConfidence = Math.round(
    (tamperingResult.confidence + ocrResult.confidence + 90) / 3
  )

  return {
    status: isFraud ? 'fraud_detected' : 'verified',
    fraud_score: fraudRiskResult.fraud_score,
    risk_level: fraudRiskResult.risk_level,
    tampering: tamperingResult.tampering_detected,
    ocr_status: ocrResult.extraction_status,
    extracted_data: ocrResult.extracted_data,
    ai_confidence: avgConfidence,
    models_used: [tamperingResult.model, ocrResult.model, fraudRiskResult.model],
    risk_factors: fraudRiskResult.risk_factors,
    metadata_integrity: tamperingResult.details.metadata_integrity,
    timestamp: new Date().toISOString(),
  }
}

// Full pipeline
export const runFullVerificationPipeline = async (file, onProgress) => {
  try {
    onProgress?.({ step: 0, label: 'Uploading document...', percent: 5 })
    await delay(800)

    onProgress?.({ step: 1, label: 'Running TamperShield Model 1...', percent: 20 })
    const tamperingResult = await runTamperingModel(file)

    onProgress?.({ step: 2, label: 'Running OmniOCR Model 2...', percent: 50 })
    const ocrResult = await runOCRModel(file)

    onProgress?.({ step: 3, label: 'Running FraudNet Model 3...', percent: 75 })
    const fraudRiskResult = await runFraudRiskModel(file)

    onProgress?.({ step: 4, label: 'Aggregating AI results...', percent: 90 })
    await delay(600)

    const aggregated = aggregateResults(tamperingResult, ocrResult, fraudRiskResult)

    onProgress?.({ step: 5, label: 'Verification complete!', percent: 100 })
    await delay(400)

    return {
      success: true,
      tamperingResult,
      ocrResult,
      fraudRiskResult,
      aggregated,
    }
  } catch (err) {
    console.error('Pipeline error:', err)
    throw new Error('Verification pipeline failed. Please try again.')
  }
}

// Mock loan evaluation
export const evaluateLoanApplication = async (loanData, kycResult) => {
  await delay(1500)
  const fraudScore = kycResult?.aggregated?.fraud_score ?? 0.1
  const isFraud = kycResult?.aggregated?.status === 'fraud_detected'

  if (isFraud || fraudScore > 0.5) {
    return { approved: false, reason: 'Application rejected due to high fraud risk detected by AI models.', details: 'Our AI fraud detection system flagged suspicious activity in your submitted documents.' }
  }

  const income = parseInt(loanData.monthly_income) || 0
  const amount = parseInt(loanData.loan_amount) || 0
  if (amount > income * 50) {
    return { approved: false, reason: 'Loan amount exceeds eligible limit based on income.', details: 'Maximum eligible amount is 50x your monthly income.' }
  }

  return {
    approved: true,
    loan_id: `VLX${Date.now().toString(36).toUpperCase()}`,
    approved_amount: amount,
    interest_rate: '10.5% p.a.',
    tenure: '36 months',
    emi: Math.round((amount * 0.105) / 12 + amount / 36),
    disbursement_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
  }
}
