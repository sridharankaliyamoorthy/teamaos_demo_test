# 🐳 Docker Compose Setup Guide

## 🎯 Quick Start

### Option 1: Simple Local Setup (Recommended for Hackathon)

```bash
# Use simplified docker-compose for local development
docker compose -f docker-compose.local.yml up --build
```

**This will:**
- Start PostgreSQL on port 5432
- Start backend on port 8000
- Start frontend on port 3000
- No traefik complexity needed

---

### Option 2: Full Setup (With Traefik)

```bash
# Use main docker-compose.yml
docker compose up --build
```

**Requires:**
- Traefik setup
- Domain configuration
- More complex setup

---

## 📋 Required Environment Variables for Docker

### Minimum .env for Docker Compose

```bash
# Core Application (Required)
PROJECT_NAME=EduScale Engine
PROJECT_VERSION=1.0.0
ENVIRONMENT=local
LOG_LEVEL=warning

# API Configuration (Required)
ROUTE_PREFIX=/api
BACKEND_HOST=http://localhost:8000
FRONTEND_HOST=http://localhost:3000

# Security (Required - Generate with: openssl rand -hex 32)
SECRET_KEY=your-random-32-char-secret-key
REFRESH_SECRET_KEY=another-random-32-char-secret-key

# LLM Configuration (Required)
INGESTION_LLM_PROVIDER=heuristic

# Docker Compose Variables (Required for docker-compose.yml)
DB_USER=swx_user
DB_PASSWORD=changeme
DB_NAME=swx_db
STACK_NAME=eduscale
DOMAIN=localhost
```

---

## 🔧 Docker Compose Variables Explained

### Database Variables (Used by PostgreSQL Container)

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_USER` | `swx_user` | PostgreSQL username |
| `DB_PASSWORD` | `changeme` | PostgreSQL password |
| `DB_NAME` | `swx_db` | PostgreSQL database name |

**Note:** These are used by the `db` service in docker-compose.yml, even if your app doesn't use the database.

---

### Traefik Variables (Used by docker-compose.yml)

| Variable | Default | Description |
|----------|---------|-------------|
| `STACK_NAME` | `eduscale` | Stack name for Traefik routing |
| `DOMAIN` | `localhost` | Domain for Traefik routing |

**Note:** These are used for Traefik labels. Defaults are now set in docker-compose.yml, so warnings are gone.

---

## 🚀 Setup Steps

### 1. Create .env File

```bash
cd TeamAOS
cp .env.example .env
```

### 2. Set Minimum Variables

```bash
# Edit .env and set at minimum:
PROJECT_NAME=EduScale Engine
PROJECT_VERSION=1.0.0
ENVIRONMENT=local
LOG_LEVEL=warning
ROUTE_PREFIX=/api
BACKEND_HOST=http://localhost:8000
FRONTEND_HOST=http://localhost:3000
SECRET_KEY=$(openssl rand -hex 32)
REFRESH_SECRET_KEY=$(openssl rand -hex 32)
INGESTION_LLM_PROVIDER=heuristic

# Docker Compose variables
DB_USER=swx_user
DB_PASSWORD=changeme
DB_NAME=swx_db
STACK_NAME=eduscale
DOMAIN=localhost
```

### 3. Start Services

**For local development (recommended):**
```bash
docker compose -f docker-compose.local.yml up --build
```

**For full setup:**
```bash
docker compose up --build
```

---

## ✅ Verification

After starting:

- **Backend:** http://localhost:8000/api
- **Frontend:** http://localhost:3000
- **API Docs:** http://localhost:8000/docs
- **Database:** localhost:5432 (if using)

---

## 🔧 Fixed Issues

### ✅ Path Issues Fixed
- Updated `./backend` → `./src/backend`
- Updated `./frontend` → `./src/frontend`

### ✅ Missing Variables Fixed
- Added defaults in docker-compose.yml
- Added DB_USER, DB_PASSWORD, DB_NAME to .env.example
- Added STACK_NAME, DOMAIN to .env.example

### ✅ MCP References Removed
- Removed MCP routing labels
- Simplified backend service

---

## 📝 Files

- **docker-compose.yml** - Full setup with Traefik (production)
- **docker-compose.local.yml** - Simplified local setup (hackathon)
- **.env.example** - Template with all variables

---

## 🎯 For Hackathon

**Recommended:** Use `docker-compose.local.yml`

```bash
docker compose -f docker-compose.local.yml up --build --detach
```

This is simpler and doesn't require Traefik setup.

