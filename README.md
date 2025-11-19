# 🎓 EduScale Engine - DigiEduHack 2025 Submission

**EduScale Engine** is an intelligent data infrastructure that transforms messy, diverse educational data into actionable insights - automatically adapting to any data format without manual configuration.

> Built for **Eduzměna Foundation** to scale educational impact across 5,000+ Czech schools.

---

## 📋 One-Sentence Description

EduScale Engine is a production-ready, GDPR-compliant data infrastructure platform that automatically ingests, processes, and analyzes diverse educational data formats (CSV, Excel, DOCX, markdown, audio) with AI-powered insights, enabling cross-regional performance tracking and intervention impact measurement for Czech schools.

---

## 🛠️ Technology Stack

### Backend
- **Language:** Python 3.10+
- **Framework:** FastAPI (async, production-ready)
- **Data Processing:** Pandas, openpyxl, python-docx
- **AI/LLM:** Ollama (self-hosted, recommended), heuristic fallback, Azure OpenAI EU (optional)
- **Database:** PostgreSQL (optional), SQLite for development
- **Format:** TONE format (40-50% token reduction)

### Frontend
- **Framework:** React 18+ with TypeScript
- **UI Library:** Chakra UI
- **Routing:** TanStack Router
- **Data Fetching:** TanStack Query
- **Charts:** Chart.js / Recharts

### Infrastructure
- **Containerization:** Docker & Docker Compose
- **Deployment:** Google Cloud Run (EU region), Azure Container Apps (EU region)
- **Package Management:** uv (Python), npm (Node.js)

### Key Libraries
- FastAPI, Uvicorn, SQLModel, Pydantic
- Pandas, openpyxl, python-docx
- Ollama (self-hosted LLM), toneformat
- React, Chakra UI, TanStack Router/Query

---

## 🔒 Data Privacy Statement

**REQUIRED BY HACKATHON RULES:**

- **Where does data get processed?** 
  - **Default:** Local server (no external processing)
  - **Optional:** EU cloud (Ollama self-hosted on EU server, or Azure OpenAI EU region)
  
- **Which AI services were used?**
  - **Recommended:** Self-hosted Ollama with Llama 3 / Mistral (runs locally, no data leaves your infrastructure)
  - **Fallback:** Heuristic keyword extraction (no AI, zero privacy risk)
  - **Optional (requires EU deployment):** Azure OpenAI (EU region) - **NOT US-based OpenAI API**
  
- **Does data leave the EU?**
  - **Default:** No - all processing is local
  - **With Ollama:** No - self-hosted, data never leaves your infrastructure
  - **With Azure OpenAI EU:** No - processed in EU region only
  - **⚠️ IMPORTANT:** US-based OpenAI API is NOT used. If OpenAI is needed, only Azure OpenAI (EU region) with proper data protection agreements.
  
- **Monthly cost estimate:** 
  - **Default (heuristic):** €0 - no external services
  - **Ollama (self-hosted):** €0 - runs on your infrastructure
  - **Azure OpenAI EU (if configured):** ~€5-20/month depending on usage (EU region pricing)

**GDPR Compliance:**
- PII masking happens **before** any storage or processing
- All data processing is local-first by default
- No real educational data is sent to external, public, or third-party services
- Audit trails in `data/logs/ingest.log` for compliance tracking

---

## 📁 Project Structure

```
TeamAOS/
├── README.md              # This file (CRITICAL)
├── requirements.txt       # Python dependencies
├── .env.example          # Environment variables template (NO SECRETS!)
├── docker-compose.yml    # Docker configuration
├── src/
│   ├── backend/          # FastAPI backend (swx_api/)
│   └── frontend/         # React frontend
├── docs/
│   ├── ARCHITECTURE.md   # System architecture
│   └── DATA_FLOW.md      # Data flow diagram
└── tests/                # Test files
```

---

## ⚙️ Prerequisites

- **Python:** 3.10 or higher
- **Node.js:** 18+ (for frontend)
- **Docker & Docker Compose** (recommended)
- **PostgreSQL** (optional, for full features)
- **Ollama** (optional, for LLM features - recommended for EU compliance)

---

## 🚀 Setup Instructions

### Option 1: Docker (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd TeamAOS

# Copy environment template
cp .env.example .env
# Edit .env with your configuration (see .env.example for details)

# Start services
docker-compose up --build

# Backend will be available at http://localhost:8000
# Frontend will be available at http://localhost:3000
```

### Option 2: Local Development

#### Backend Setup

```bash
cd src/backend

# Install dependencies (using uv - recommended)
uv venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
uv pip install -r ../../requirements.txt

# Or using pip
pip install -r ../../requirements.txt

# Set up environment variables
cp ../../.env.example .env
# Edit .env with your configuration

# Run migrations (if using database)
alembic upgrade head

# Start backend server
uvicorn swx_api.core.main:app --reload
```

#### Frontend Setup

```bash
cd src/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 🏃 How to Run Locally

### Backend Only

```bash
cd src/backend
uvicorn swx_api.core.main:app --reload --port 8000
```

Backend API will be available at:
- API: http://localhost:8000/api
- Docs: http://localhost:8000/docs
- Health: http://localhost:8000/healthz

### Frontend Only

```bash
cd src/frontend
npm run dev
```

Frontend will be available at http://localhost:5173

### Full Stack (Docker)

```bash
docker-compose up
```

---

## 🚢 How to Deploy to Production

### Google Cloud Run (EU Region - Recommended)

```bash
# Build and push container
gcloud builds submit --tag gcr.io/PROJECT_ID/eduscale-engine

# Deploy to Cloud Run (EU region)
gcloud run deploy eduscale-engine \
  --image gcr.io/PROJECT_ID/eduscale-engine \
  --region europe-west1 \
  --platform managed \
  --allow-unauthenticated
```

### Azure Container Apps (EU Region)

```bash
# Build and push to Azure Container Registry
az acr build --registry REGISTRY_NAME --image eduscale-engine:latest .

# Deploy to Container Apps (West Europe)
az containerapp create \
  --name eduscale-engine \
  --resource-group RESOURCE_GROUP \
  --image REGISTRY_NAME.azurecr.io/eduscale-engine:latest \
  --location westeurope
```

### Environment Variables for Production

Set these in your cloud platform:
- `INGESTION_LLM_PROVIDER=ollama` (recommended) or `heuristic`
- `OLLAMA_ENDPOINT=http://your-ollama-instance:11434` (if using Ollama)
- `DATABASE_URL=postgresql://...` (if using database)
- `ENVIRONMENT=production`

---

## 📊 Known Limitations

1. **Audio Processing:** Audio file transcription (Whisper) is planned but not yet implemented
2. **Database:** Full features require PostgreSQL; SQLite used for development
3. **Concurrency:** Tested up to 200 concurrent users (FastAPI handles more, but not load-tested)
4. **Czech NLP:** Uses generic LLM models (works with Czech, but not Czech-specific optimized)
5. **Real-time:** Batch processing (not real-time streaming)

---

## 🧪 Testing

```bash
# Backend tests
cd src/backend
pytest

# Frontend tests
cd src/frontend
npm test
```

---

## 📚 Documentation

- **Architecture:** See `docs/ARCHITECTURE.md`
- **Data Flow:** See `docs/DATA_FLOW.md`
- **API Documentation:** Available at `/docs` when backend is running

---

## 🎯 Key Features

✅ **All 4 Hackathon Requirements Met:**
1. Data Input Layer - Multi-format ingestion, validation, PII masking
2. AI-Powered Processing Core - Full-text search, classification, LLM themes
3. BI & Analytics Engine - Cost-benefit analysis, metrics, trends
4. User Dashboard Interface - Multi-level filtering, real-time updates

✅ **Unique Differentiators:**
- TONE format (40% token savings)
- Production-ready (tests, logging, Docker)
- GDPR-first (PII masking before storage)
- Zero-config (works with any data format)

---

## 📝 License

MIT License - See LICENSE file for details

---

## 👥 Team

Team AOS - DigiEduHack 2025

---

## 🔗 Resources

- [Hackathon Guidelines](./resources/DigiEduHack_solution_guidelines.pdf)
- [Solution Canvas Template](./resources/Digi_Edu_Hack_Solution_Canvas_2025.pdf)
- [Data Samples](https://drive.google.com/drive/folders/1KVzBOg1ktjgJd16rlyVDPniwRMDWNYYt?usp=sharing)
