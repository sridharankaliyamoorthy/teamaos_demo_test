# ⚡ Quick .env Setup Guide

## 🎯 Minimum Required Variables

For hackathon demo, you only need these:

```bash
# Copy to .env file
PROJECT_NAME=EduScale Engine
PROJECT_VERSION=1.0.0
ENVIRONMENT=local
LOG_LEVEL=warning
ROUTE_PREFIX=/api
BACKEND_HOST=http://localhost:8000
FRONTEND_HOST=http://localhost:5173
SECRET_KEY=change-me-to-random-32-char-key
REFRESH_SECRET_KEY=change-me-to-another-random-32-char-key
INGESTION_LLM_PROVIDER=heuristic
```

**Generate secret keys:**
```bash
openssl rand -hex 32
```

---

## 🚀 Quick Setup Commands

### 1. Create .env from template

```bash
cd TeamAOS
cp .env.example .env
```

### 2. Generate secret keys

```bash
# Generate SECRET_KEY
echo "SECRET_KEY=$(openssl rand -hex 32)" >> .env

# Generate REFRESH_SECRET_KEY
echo "REFRESH_SECRET_KEY=$(openssl rand -hex 32)" >> .env
```

### 3. Edit .env

```bash
# Set minimum required variables
nano .env  # or use your favorite editor
```

---

## 📋 Variable Categories

### ✅ Required (Minimum)
- `PROJECT_NAME` - Application name
- `PROJECT_VERSION` - Version number
- `ENVIRONMENT` - `local`, `staging`, or `production`
- `LOG_LEVEL` - `warning`, `info`, `debug`, etc.
- `ROUTE_PREFIX` - `/api`
- `BACKEND_HOST` - `http://localhost:8000`
- `FRONTEND_HOST` - `http://localhost:5173`
- `SECRET_KEY` - Random 32+ char string
- `REFRESH_SECRET_KEY` - Random 32+ char string
- `INGESTION_LLM_PROVIDER` - `heuristic` (default) or `ollama`

### ⚙️ Optional (LLM - Ollama)
- `INGESTION_LLM_MODEL` - `llama3.2:1b` or `llama3`
- `OLLAMA_ENDPOINT` - `http://localhost:11434`

### ⚙️ Optional (Database)
- `DATABASE_TYPE` - `postgres`, `sqlite`, or `mysql`
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`

### ⚙️ Optional (Redis)
- `REDIS_URL` - `redis://localhost:6379`
- `REDIS_HOST`, `REDIS_PORT`

### ⚙️ Optional (Email)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`
- `EMAILS_FROM_EMAIL`, `EMAILS_FROM_NAME`

### ⚙️ Optional (Other)
- `USE_NGROK` - `true` or `false`
- `NGROK_AUTH_TOKEN` - Ngrok token
- `SENTRY_DSN` - Sentry error tracking
- `BACKEND_CORS_ORIGINS` - Comma-separated origins

---

## 🎯 Hackathon-Compliant Configs

### Config 1: Heuristic (Default - No External AI) ✅

```bash
INGESTION_LLM_PROVIDER=heuristic
# No other LLM config needed
```

**Status:** ✅ Compliant, works immediately

---

### Config 2: Ollama (Self-Hosted) ✅

```bash
INGESTION_LLM_PROVIDER=ollama
INGESTION_LLM_MODEL=llama3.2:1b
OLLAMA_ENDPOINT=http://localhost:11434
```

**Prerequisites:**
```bash
ollama serve
ollama pull llama3.2:1b
```

**Status:** ✅ Compliant, EU-compliant, better results

---

## 📝 Complete .env Template

See `.env.example` file for complete template with all variables and descriptions.

---

## ✅ Verification

After setting up .env:

```bash
# Test backend loads
cd src/backend
uvicorn swx_api.core.main:app --reload

# Should start without errors
```

---

## 🔒 Security Notes

1. **Never commit .env** - It's in .gitignore
2. **Use strong keys** - Generate with `openssl rand -hex 32`
3. **Different keys per environment** - Don't reuse keys

---

## 📚 Full Documentation

See `ENV_VARIABLES_GUIDE.md` for complete variable reference.

