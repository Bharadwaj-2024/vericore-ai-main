# 🛡️ VibeTrust AI Guardian

**AI Trust & Compliance Checker for High-Stakes GenAI Outputs**

![VibeTrust Banner](https://img.shields.io/badge/VibeTrust-AI%20Guardian-blue?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3.9+-green?style=flat-square)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=flat-square)

---

## 🎯 The Problem

Enterprises using GenAI face critical risks:

- **Hallucinations**: AI models confidently generate false information
- **Compliance Violations**: AI outputs may violate legal/regulatory requirements
- **Audit Gaps**: No paper trail for AI-generated decisions
- **Trust Deficit**: Business users can't verify AI accuracy

**Industries at risk**: Banks, Law Firms, Healthcare, Insurance, Government

---

## 💡 The Solution

**VibeTrust AI Guardian** is a trust layer that sits between GenAI outputs and business decisions:

1. **Multi-Model Consensus**: Simulates 3 expert AI reviewers analyzing every output
2. **Hallucination Detection**: Identifies potentially fabricated claims
3. **Compliance Risk Scoring**: Flags regulatory and legal concerns
4. **Audit Trail**: Generates compliance reports for documentation
5. **Voice Audit Ready**: Supports voice-activated compliance queries

---

## 🏗️ Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   React UI      │────▶│  FastAPI Backend │────▶│   OpenAI API    │
│   (TypeScript)  │◀────│  (Python)        │◀────│   (GPT-4)       │
└─────────────────┘     └──────────────────┘     └─────────────────┘
        │                       │
        │                       ▼
        │               ┌──────────────────┐
        │               │  In-Memory Store │
        │               │  (History/Stats) │
        └──────────────▶└──────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- Python 3.9+
- Node.js 18+
- OpenAI API Key

### 1. Clone and Setup

```bash
cd vericore-ai-main
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
.\venv\Scripts\activate

# Activate (Mac/Linux)
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file with your API key
echo OPENAI_API_KEY=your_key_here > .env

# Run the backend
uvicorn app.main:app --reload --port 8000
```

### 3. Frontend Setup (new terminal)

```bash
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```

### 4. Open the App

Navigate to: **http://localhost:5173**

---

## 🎮 Usage Guide

### Basic Flow

1. **Select Context**: Choose Legal, Finance, or Compliance
2. **Paste AI Output**: Enter the AI-generated text to verify
3. **Run Trust Check**: Click to analyze
4. **Review Results**:
   - Trust Score (0-100)
   - Flagged Issues with explanations
   - Compliance Report
   - Audit Notes

### Voice Audit Mode

Toggle "Voice Audit Mode" to simulate voice-activated compliance queries. This displays a transcript showing how the system would respond verbally.

### Sample Inputs

Click "Load sample" to try pre-built examples for each context type.

---

## 📊 API Reference

### POST /analyze

Analyze AI-generated text for trust and compliance.

**Request:**
```json
{
  "answerText": "The contract is governed by...",
  "contextType": "legal" | "finance" | "compliance",
  "voiceMode": false
}
```

**Response:**
```json
{
  "success": true,
  "result": {
    "score": 65,
    "label": "Medium",
    "issues": [
      {
        "snippet": "governed by Universal Commercial Code",
        "riskType": "hallucination",
        "explanation": "The UCC reference may be incorrect...",
        "humanCheckHint": "Verify the applicable statute"
      }
    ],
    "complianceReport": "This AI output contains...",
    "ndaauditNote": "Trust analysis performed...",
    "consensusSummary": "Models A and B agree..."
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### GET /stats

Get dashboard statistics.

### GET /health

Health check endpoint.

---

## 🎤 Demo Script (2 Minutes)

### Introduction (20 seconds)
> "Hi, I'm [Name]. Every enterprise using GenAI faces a critical problem: how do you trust AI outputs for high-stakes decisions? A single hallucination in a legal document or compliance report could cost millions. VibeTrust AI Guardian is the solution."

### Problem Statement (20 seconds)
> "Banks, law firms, and regulated industries are adopting GenAI, but they can't blindly trust outputs. They need a trust layer that catches hallucinations and flags compliance risks before decisions are made."

### Demo (60 seconds)
> "Let me show you VibeTrust in action."

1. Select "Legal / Contract Review"
2. Click "Load sample" to get a legal text
3. Click "Run Trust Check"

> "Notice how VibeTrust simulates a multi-model consensus—three AI experts reviewing the same text. It flags potential hallucinations like this made-up legal citation."

Show the results:
> "We get a Trust Score of [X], flagged issues with human verification hints, and a compliance report ready for audit documentation."

Toggle Voice Mode:
> "For enterprise users, we've built voice audit support—compliance officers can query verbally and get instant assessments."

### Business Value (20 seconds)
> "VibeTrust reduces AI risk for enterprises. Banks avoid regulatory fines. Law firms prevent malpractice. Every check creates an audit trail. We're not replacing GenAI—we're making it trustworthy."

### Close (10 seconds)
> "VibeTrust AI Guardian: Trust, but verify. Thank you!"

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, TypeScript, Tailwind CSS, Vite |
| Backend | Python 3.9+, FastAPI, Pydantic |
| AI | OpenAI GPT-4 API |
| State | In-memory (demo) |

---

## 📁 Project Structure

```
vericore-ai-main/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # FastAPI app & routes
│   │   ├── analyzer.py      # OpenAI integration
│   │   ├── prompts.py       # System prompts
│   │   ├── models.py        # Pydantic models
│   │   └── config.py        # Configuration
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.tsx          # Main app
│   │   ├── api.ts           # API client
│   │   ├── types.ts         # TypeScript types
│   │   └── index.css        # Styles
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

---

## 🔮 Future Roadmap

- [ ] Real multi-model calls (Claude, Llama, Gemini)
- [ ] Document upload (PDF, DOCX)
- [ ] Integration APIs for enterprise workflows
- [ ] Real-time voice transcription
- [ ] Persistent database for audit trails
- [ ] Role-based access control
- [ ] Custom compliance rule engines

---

## ⚠️ Disclaimer

This is a **hackathon prototype**. It simulates multi-model consensus using a single OpenAI call with sophisticated prompting. For production use:

- Implement actual multi-model verification
- Add proper authentication
- Use persistent storage for audit trails
- Consult legal/compliance experts for domain rules

---

## 📄 License

MIT License - Built for Hackathon Demo

---

## 👥 Team

**VibeTrust AI** - Making GenAI Trustworthy for Enterprises

---

*Built with ❤️ for the future of trustworthy AI*
