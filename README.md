# VeriLex — AI-Powered Fintech Demo Platform

A production-quality fintech SaaS demo with AI fraud detection, built with React + Vite + Tailwind CSS.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🔑 Demo Login

```
Email:    demo@verilex.com
Password: demo123
```

Or click **Register** to create a new account.

---

## 🏗️ Tech Stack

- **React 18** + **Vite 5** — Ultra-fast dev server
- **Tailwind CSS 3** — Utility-first styling
- **React Router v6** — Client-side routing
- **Framer Motion** — Animations
- **Lucide React** — Icons
- **React Hot Toast** — Notifications

---

## 📁 Project Structure

```
src/
├── App.jsx                    # Main app + routing
├── main.jsx                   # Entry point
├── index.css                  # Global styles + Tailwind
│
├── context/
│   ├── AuthContext.jsx         # Auth state (localStorage)
│   └── ThemeContext.jsx        # Dark/light mode
│
├── components/
│   ├── ErrorBoundary.jsx       # React error boundary
│   ├── layout/
│   │   ├── DashboardLayout.jsx # Dashboard shell
│   │   └── Sidebar.jsx         # Collapsible sidebar
│   └── shared/
│       └── UIComponents.jsx    # StatCard, Badge, ProgressBar...
│
├── pages/
│   ├── HomePage.jsx            # Landing page
│   ├── AuthPages.jsx           # Login + Register
│   ├── DashboardPage.jsx       # Overview
│   ├── KYCPage.jsx             # KYC with 4-step wizard
│   ├── LoanPage.jsx            # Loan application flow
│   ├── HistoryPage.jsx         # Verification history table
│   └── ProfilePage.jsx         # User profile
│
├── services/
│   └── mockFraudApi.js         # 3 AI model simulations
│
└── utils/
    ├── cn.js                   # Tailwind class merger
    └── storage.js              # localStorage helpers
```

---

## 🤖 AI Models Simulated

| Model | Name | Function |
|-------|------|----------|
| Model 1 | TamperShield v2.1 | Document tampering detection |
| Model 2 | OmniOCR Pro v3 | OCR + data extraction |
| Model 3 | FraudNet ML v4.2 | Fraud risk scoring |

All models run **asynchronously in parallel** with realistic delays (1.5–3s each).

### Pipeline Flow

```
Upload Document
     ↓
[Model 1] TamperShield  →  tampering_detected, confidence
[Model 2] OmniOCR Pro   →  extracted_data, confidence      (parallel)
[Model 3] FraudNet ML   →  fraud_score, risk_level
     ↓
Aggregate Results → Final Decision (verified / fraud_detected)
```

---

## ✨ Features

- 🏠 **Landing Page** — Hero, features, AI pipeline explainer, testimonials
- 🔐 **Auth** — Register/Login with localStorage persistence
- 📊 **Dashboard** — Razorpay-style sidebar, stats cards, recent activity
- 🧾 **KYC Flow** — 4-step wizard: personal details → upload → AI processing → result
- 💰 **Loan Application** — Multi-step with AI fraud check + EMI calculator
- 📋 **History Table** — All verifications with filters and fraud scores
- 👤 **Profile** — Edit name/phone, security settings
- 🌙 **Dark Mode** — Full dark/light theme toggle
- 📱 **Responsive** — Works on mobile, tablet, desktop
- 🛡️ **Error Boundaries** — App never crashes on unexpected errors
- 🔔 **Toast Notifications** — All user actions

---

## 📦 Build for Production

```bash
npm run build
npm run preview
```
