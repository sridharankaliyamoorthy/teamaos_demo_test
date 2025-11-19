# 📋 Environment Variables Summary

## ✅ Required Variables (Minimum Setup)

These **MUST** be set for the application to run:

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

# Security (generate with: openssl rand -hex 32)
SECRET_KEY=your-random-32-char-secret-key-here
REFRESH_SECRET_KEY=another-random-32-char-secret-key-here

# LLM Configuration (Hackathon Compliance)
INGESTION_LLM_PROVIDER=heuristic  # Options: heuristic, ollama, openai
```

**Total:** 10 required variables

---

## ⚙️ Optional Variables (By Feature)

### LLM Configuration (If using Ollama)

```bash
INGESTION_LLM_MODEL=llama3.2:1b  # or llama3, mistral, etc.
OLLAMA_ENDPOINT=http://localhost:11434
```

### LLM Configuration (If using Azure OpenAI EU)

```bash
INGESTION_LLM_PROVIDER=openai
INGESTION_LLM_MODEL=gpt-4o-mini
OPENAI_API_KEY=your_azure_openai_eu_key
OPENAI_API_BASE=https://your-resource.openai.azure.com
```

### Database (Optional - for user auth, API keys)

```bash
DATABASE_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USER=swx_user
DB_PASSWORD=changeme
DB_NAME=swx_db
```

### Redis (Optional - for sessions)

```bash
REDIS_URL=redis://localhost:6379
REDIS_HOST=localhost
REDIS_PORT=6379
SESSION_SECRET_KEY=session-secret-key
SESSION_COOKIE_NAME=session_id
SESSION_TIMEOUT=900
```

### CORS (Optional)

```bash
BACKEND_CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Email (Optional - for password reset)

```bash
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASSWORD=your-password
EMAILS_FROM_EMAIL=noreply@example.com
EMAILS_FROM_NAME=EduScale Engine
```

### Development Tools (Optional)

```bash
USE_NGROK=false
NGROK_AUTH_TOKEN=your-ngrok-token
```

### Monitoring (Optional)

```bash
SENTRY_DSN=your-sentry-dsn
```

---

## 🎯 Hackathon Quick Setup

### Minimal .env (Recommended for Hackathon)

```bash
# Core (Required)
PROJECT_NAME=EduScale Engine
PROJECT_VERSION=1.0.0
ENVIRONMENT=local
LOG_LEVEL=warning
ROUTE_PREFIX=/api
BACKEND_HOST=http://localhost:8000
FRONTEND_HOST=http://localhost:5173

# Security (Generate with: openssl rand -hex 32)
SECRET_KEY=generate-with-openssl-rand-hex-32
REFRESH_SECRET_KEY=generate-with-openssl-rand-hex-32

# LLM (Hackathon Compliant - No External AI)
INGESTION_LLM_PROVIDER=heuristic
```

**That's it!** This is enough for all hackathon features.

---

## 🔧 Generate Secret Keys

```bash
# Generate SECRET_KEY
openssl rand -hex 32

# Generate REFRESH_SECRET_KEY
openssl rand -hex 32
```

---

## 📝 Variable Reference Table

| Variable | Required | Default | Used For |
|----------|----------|---------|----------|
| `PROJECT_NAME` | ✅ Yes | - | App name |
| `PROJECT_VERSION` | ✅ Yes | `1.0.0` | Version |
| `ENVIRONMENT` | ✅ Yes | `local` | Environment |
| `LOG_LEVEL` | ✅ Yes | `warning` | Logging level |
| `ROUTE_PREFIX` | ✅ Yes | `/api` | API prefix |
| `BACKEND_HOST` | ✅ Yes | `http://localhost:8000` | Backend URL |
| `FRONTEND_HOST` | ✅ Yes | `http://localhost:5173` | Frontend URL |
| `SECRET_KEY` | ✅ Yes | Auto | JWT tokens |
| `REFRESH_SECRET_KEY` | ✅ Yes | Auto | Refresh tokens |
| `INGESTION_LLM_PROVIDER` | ✅ Yes | `heuristic` | LLM provider |
| `INGESTION_LLM_MODEL` | Optional | `llama3` | LLM model |
| `OLLAMA_ENDPOINT` | Optional | `http://localhost:11434` | Ollama URL |
| `DATABASE_TYPE` | Optional | `postgres` | Database type |
| `DB_HOST` | Optional | `localhost` | Database host |
| `DB_PORT` | Optional | `5432` | Database port |
| `DB_USER` | Optional | `swx_user` | Database user |
| `DB_PASSWORD` | Optional | `changeme` | Database password |
| `DB_NAME` | Optional | `swx_db` | Database name |
| `REDIS_URL` | Optional | `redis://localhost:6379` | Redis URL |
| `BACKEND_CORS_ORIGINS` | Optional | Auto | CORS origins |

---

## ✅ Checklist

### For Hackathon Demo:

- [x] `PROJECT_NAME` set
- [x] `PROJECT_VERSION` set
- [x] `ENVIRONMENT=local`
- [x] `LOG_LEVEL=warning`
- [x] `ROUTE_PREFIX=/api`
- [x] `BACKEND_HOST` and `FRONTEND_HOST` set
- [x] `SECRET_KEY` and `REFRESH_SECRET_KEY` generated
- [x] `INGESTION_LLM_PROVIDER=heuristic` (or `ollama`)

**That's all you need!** Everything else is optional.

---

## 📚 Full Documentation

- **Complete Guide:** `ENV_VARIABLES_GUIDE.md`
- **Quick Setup:** `QUICK_ENV_SETUP.md`
- **Template:** `.env.example`

