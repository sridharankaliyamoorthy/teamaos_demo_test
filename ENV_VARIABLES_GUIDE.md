# 🔧 Environment Variables Guide

## 📋 Required vs Optional Variables

### ✅ REQUIRED Variables (Minimum Setup)

These are the **minimum** variables needed to run the application:

```bash
# Core Application
PROJECT_NAME=EduScale Engine
PROJECT_VERSION=1.0.0
ENVIRONMENT=local
LOG_LEVEL=warning

# API Configuration
ROUTE_PREFIX=/api
BACKEND_HOST=http://localhost:8000
FRONTEND_HOST=http://localhost:5173

# Security (generate strong keys!)
SECRET_KEY=your-random-secret-key-min-32-chars
REFRESH_SECRET_KEY=another-random-secret-key-min-32-chars

# LLM Configuration (Hackathon Compliance)
INGESTION_LLM_PROVIDER=heuristic  # Default: no external AI ✅
INGESTION_LLM_MODEL=llama3
```

**Note:** With just these variables, the app will run with:
- ✅ File ingestion (CSV, Excel, DOCX, MD)
- ✅ PII masking
- ✅ Analytics (metrics, trends, cost-benefit)
- ✅ Full-text search
- ✅ Heuristic theme extraction (no external AI)

---

## 🎯 Hackathon-Compliant Configuration

### Option 1: Heuristic (Default - No External AI) ✅

```bash
INGESTION_LLM_PROVIDER=heuristic
# No other LLM variables needed
```

**Status:** ✅ **Compliant** - Zero privacy risk, no external services

---

### Option 2: Ollama (Self-Hosted - Recommended) ✅

```bash
INGESTION_LLM_PROVIDER=ollama
INGESTION_LLM_MODEL=llama3.2:1b  # or llama3, mistral, etc.
OLLAMA_ENDPOINT=http://localhost:11434
```

**Prerequisites:**
- Install Ollama: https://ollama.ai
- Start Ollama: `ollama serve`
- Pull model: `ollama pull llama3.2:1b`

**Status:** ✅ **Compliant** - Self-hosted, EU-compliant, data stays local

---

### Option 3: Azure OpenAI EU (Optional) ⚠️

```bash
INGESTION_LLM_PROVIDER=openai
INGESTION_LLM_MODEL=gpt-4o-mini
OPENAI_API_KEY=your_azure_openai_eu_key
OPENAI_API_BASE=https://your-resource.openai.azure.com
```

**Status:** ⚠️ **Requires EU deployment** - Must use Azure OpenAI EU region

---

## 📝 Complete Variable Reference

### Core Application Settings

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `PROJECT_NAME` | ✅ Yes | - | Application name |
| `PROJECT_VERSION` | ✅ Yes | `1.0.0` | Version number |
| `ENVIRONMENT` | ✅ Yes | `local` | `local`, `staging`, or `production` |
| `LOG_LEVEL` | ✅ Yes | `warning` | `debug`, `info`, `warning`, `error`, `critical` |

---

### API Configuration

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `ROUTE_PREFIX` | ✅ Yes | `/api` | Base API route prefix |
| `API_VERSIONS` | Optional | `v1` | Comma-separated API versions |
| `BACKEND_HOST` | ✅ Yes | `http://localhost:8000` | Backend URL |
| `FRONTEND_HOST` | ✅ Yes | `http://localhost:5173` | Frontend URL |

---

### LLM Configuration (Hackathon Compliance)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `INGESTION_LLM_PROVIDER` | ✅ Yes | `heuristic` | `heuristic`, `ollama`, or `openai` |
| `INGESTION_LLM_MODEL` | Optional | `llama3` | Model name (depends on provider) |
| `OLLAMA_ENDPOINT` | Optional | `http://localhost:11434` | Ollama server URL |
| `OPENAI_API_KEY` | Optional | - | Azure OpenAI EU key (if using OpenAI) |
| `OPENAI_API_BASE` | Optional | - | Azure OpenAI EU endpoint (if using OpenAI) |

---

### Security & Authentication

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `SECRET_KEY` | ✅ Yes | Auto-generated | JWT secret key (min 32 chars) |
| `REFRESH_SECRET_KEY` | ✅ Yes | Auto-generated | Refresh token secret (min 32 chars) |
| `PASSWORD_SECURITY_ALGORITHM` | Optional | `HS256` | JWT algorithm |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Optional | `10080` | Access token expiry (7 days) |
| `REFRESH_TOKEN_EXPIRE_DAYS` | Optional | `30` | Refresh token expiry |

**Generate Secret Keys:**
```bash
# Generate random secret keys
openssl rand -hex 32
```

---

### Database Configuration (Optional)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DATABASE_TYPE` | Optional | `postgres` | `sqlite`, `postgres`, or `mysql` |
| `DB_HOST` | Optional | `localhost` | Database host |
| `DB_PORT` | Optional | `5432` | Database port |
| `DB_USER` | Optional | `swx_user` | Database username |
| `DB_PASSWORD` | Optional | `changeme` | Database password |
| `DB_NAME` | Optional | `swx_db` | Database name |

**Note:** Database is **optional** for basic ingestion/analytics. Required only for:
- User authentication
- API key management
- Session management

---

### Redis Configuration (Optional)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `REDIS_URL` | Optional | `redis://localhost:6379` | Redis connection URL |
| `REDIS_HOST` | Optional | `localhost` | Redis host |
| `REDIS_PORT` | Optional | `6379` | Redis port |
| `SESSION_SECRET_KEY` | Optional | Auto-generated | Session encryption key |
| `SESSION_COOKIE_NAME` | Optional | `session_id` | Session cookie name |
| `SESSION_TIMEOUT` | Optional | `900` | Session timeout (seconds) |

**Note:** Redis is **optional**. Only needed for:
- User session management
- Caching (if implemented)

---

### CORS Configuration (Optional)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `BACKEND_CORS_ORIGINS` | Optional | Auto | Comma-separated allowed origins |

**Example:**
```bash
BACKEND_CORS_ORIGINS=http://localhost:5173,http://localhost:3000,https://yourdomain.com
```

---

### Email Configuration (Optional)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `SMTP_HOST` | Optional | - | SMTP server host |
| `SMTP_PORT` | Optional | `587` | SMTP port |
| `SMTP_USER` | Optional | - | SMTP username |
| `SMTP_PASSWORD` | Optional | - | SMTP password |
| `SMTP_TLS` | Optional | `true` | Use TLS |
| `SMTP_SSL` | Optional | `false` | Use SSL |
| `EMAILS_FROM_EMAIL` | Optional | - | From email address |
| `EMAILS_FROM_NAME` | Optional | - | From name |

**Note:** Email is **optional**. Only needed for:
- Password reset emails
- Account creation emails

---

### Development Tools (Optional)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `USE_NGROK` | Optional | `false` | Enable ngrok tunneling |
| `NGROK_AUTH_TOKEN` | Optional | - | Ngrok auth token |

---

### Monitoring (Optional)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `SENTRY_DSN` | Optional | - | Sentry DSN for error tracking |

---

## 🚀 Quick Start Configurations

### Minimal Setup (No Database, No Auth)

```bash
# .env
PROJECT_NAME=EduScale Engine
PROJECT_VERSION=1.0.0
ENVIRONMENT=local
LOG_LEVEL=warning
ROUTE_PREFIX=/api
BACKEND_HOST=http://localhost:8000
FRONTEND_HOST=http://localhost:5173
SECRET_KEY=$(openssl rand -hex 32)
REFRESH_SECRET_KEY=$(openssl rand -hex 32)
INGESTION_LLM_PROVIDER=heuristic
```

**This works for:**
- ✅ File ingestion
- ✅ Analytics
- ✅ Search
- ✅ Cost-benefit analysis
- ✅ All hackathon features

---

### With Ollama (Recommended for Production)

```bash
# .env (includes minimal + Ollama)
PROJECT_NAME=EduScale Engine
PROJECT_VERSION=1.0.0
ENVIRONMENT=local
LOG_LEVEL=warning
ROUTE_PREFIX=/api
BACKEND_HOST=http://localhost:8000
FRONTEND_HOST=http://localhost:5173
SECRET_KEY=$(openssl rand -hex 32)
REFRESH_SECRET_KEY=$(openssl rand -hex 32)

# Ollama Configuration
INGESTION_LLM_PROVIDER=ollama
INGESTION_LLM_MODEL=llama3.2:1b
OLLAMA_ENDPOINT=http://localhost:11434
```

**Prerequisites:**
```bash
# Install and start Ollama
ollama serve
ollama pull llama3.2:1b
```

---

### Full Setup (With Database & Auth)

```bash
# .env (includes all optional features)
PROJECT_NAME=EduScale Engine
PROJECT_VERSION=1.0.0
ENVIRONMENT=local
LOG_LEVEL=warning
ROUTE_PREFIX=/api
BACKEND_HOST=http://localhost:8000
FRONTEND_HOST=http://localhost:5173
SECRET_KEY=$(openssl rand -hex 32)
REFRESH_SECRET_KEY=$(openssl rand -hex 32)

# LLM
INGESTION_LLM_PROVIDER=heuristic

# Database
DATABASE_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USER=swx_user
DB_PASSWORD=changeme
DB_NAME=swx_db

# Redis (optional)
REDIS_URL=redis://localhost:6379

# Superuser
FIRST_SUPERUSER=admin@example.com
FIRST_SUPERUSER_PASSWORD=changeme
```

---

## 🔒 Security Best Practices

### 1. Generate Strong Secret Keys

```bash
# Generate secret keys
openssl rand -hex 32
```

### 2. Never Commit .env

```bash
# Ensure .env is in .gitignore
echo ".env" >> .gitignore
```

### 3. Use Different Keys for Production

- Never use default values in production
- Generate unique keys for each environment
- Rotate keys periodically

---

## 📋 Hackathon Compliance Checklist

### ✅ Required for Hackathon

- [x] `INGESTION_LLM_PROVIDER` set to `heuristic` or `ollama`
- [x] No US-based OpenAI API keys
- [x] Data privacy statement in README
- [x] `.env.example` present (no secrets)

### ✅ Recommended

- [x] Use Ollama for better results (self-hosted)
- [x] Set strong `SECRET_KEY` and `REFRESH_SECRET_KEY`
- [x] Configure `FRONTEND_HOST` for CORS

---

## 🎯 For Hackathon Demo

### Minimal .env (Recommended)

```bash
PROJECT_NAME=EduScale Engine
PROJECT_VERSION=1.0.0
ENVIRONMENT=local
LOG_LEVEL=warning
ROUTE_PREFIX=/api
BACKEND_HOST=http://localhost:8000
FRONTEND_HOST=http://localhost:5173
SECRET_KEY=your-generated-secret-key-here
REFRESH_SECRET_KEY=your-generated-refresh-key-here
INGESTION_LLM_PROVIDER=heuristic
```

**That's it!** This is enough to run all hackathon features.

---

## 📝 Summary

**Minimum Required:**
- Core settings (PROJECT_NAME, VERSION, etc.)
- API configuration (ROUTE_PREFIX, HOSTS)
- Security keys (SECRET_KEY, REFRESH_SECRET_KEY)
- LLM provider (INGESTION_LLM_PROVIDER)

**Everything else is optional!**

The app works with just the minimum variables for all hackathon features.

