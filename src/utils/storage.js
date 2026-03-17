export const getVerificationHistory = () => {
  try {
    const data = localStorage.getItem('verilex_history')
    return data ? JSON.parse(data) : getMockHistory()
  } catch {
    return getMockHistory()
  }
}

export const saveVerificationRecord = (record) => {
  try {
    const history = getVerificationHistory()
    const newRecord = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-IN'),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      document_type: 'Aadhaar Card',
      ...record,
    }
    const updated = [newRecord, ...history].slice(0, 20)
    localStorage.setItem('verilex_history', JSON.stringify(updated))
    return updated
  } catch {
    return []
  }
}

const getMockHistory = () => [
  {
    id: 1,
    date: '15/03/2024',
    time: '10:32 AM',
    document_type: 'Aadhaar Card',
    fraud_score: 0.12,
    risk_level: 'low',
    status: 'verified',
    ai_confidence: 94,
  },
  {
    id: 2,
    date: '14/03/2024',
    time: '02:15 PM',
    document_type: 'PAN Card',
    fraud_score: 0.67,
    risk_level: 'high',
    status: 'fraud_detected',
    ai_confidence: 91,
  },
  {
    id: 3,
    date: '13/03/2024',
    time: '11:45 AM',
    document_type: 'Passport',
    fraud_score: 0.09,
    risk_level: 'low',
    status: 'verified',
    ai_confidence: 97,
  },
  {
    id: 4,
    date: '12/03/2024',
    time: '04:20 PM',
    document_type: 'Driving License',
    fraud_score: 0.31,
    risk_level: 'medium',
    status: 'verified',
    ai_confidence: 88,
  },
  {
    id: 5,
    date: '10/03/2024',
    time: '09:10 AM',
    document_type: 'Aadhaar Card',
    fraud_score: 0.18,
    risk_level: 'low',
    status: 'verified',
    ai_confidence: 95,
  },
]

export const getLoanHistory = () => {
  try {
    const data = localStorage.getItem('verilex_loans')
    return data ? JSON.parse(data) : getMockLoans()
  } catch {
    return getMockLoans()
  }
}

export const saveLoanRecord = (record) => {
  try {
    const history = getLoanHistory()
    const newRecord = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-IN'),
      ...record,
    }
    const updated = [newRecord, ...history].slice(0, 20)
    localStorage.setItem('verilex_loans', JSON.stringify(updated))
    return updated
  } catch {
    return []
  }
}

const getMockLoans = () => [
  { id: 1, date: '15/03/2024', loan_id: 'VLX3A7B2C', amount: 250000, status: 'approved', emi: 8200 },
  { id: 2, date: '10/03/2024', loan_id: 'VLX9D4E1F', amount: 100000, status: 'rejected', emi: null },
]
