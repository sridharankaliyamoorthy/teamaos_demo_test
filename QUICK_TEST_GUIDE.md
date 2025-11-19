# 🧪 Quick Test Guide

## 🚀 Quick Start Testing

### 1. Test Backend (5 minutes)

```bash
cd src/backend

# Run all tests
uv run pytest -v

# Expected: 6 tests passing ✅
```

### 2. Test LLM Integration (2 minutes)

```bash
cd src/backend

# Test heuristic (default)
uv run python -c "
from swx_api.app.services.llm_client import LLMClient, LLMConfig
config = LLMConfig.from_env()
client = LLMClient(config)
themes = client.extract_themes('Test document about education.')
print(f'Themes: {themes}')
"

# Expected: List of themes ✅
```

### 3. Test Backend Server (3 minutes)

```bash
cd src/backend

# Start server
uvicorn swx_api.core.main:app --reload --port 8000

# In another terminal, test endpoints:
curl http://localhost:8000/api/analytics/summary
curl http://localhost:8000/api/analytics/regions
curl "http://localhost:8000/api/search?q=test"

# Expected: JSON responses ✅
```

### 4. Test Frontend (5 minutes)

```bash
cd src/frontend

# Install dependencies (if needed)
npm install

# Start dev server
npm run dev

# Open http://localhost:5173
# Expected: Pages load, API calls work ✅
```

### 5. Test Full Flow (10 minutes)

1. **Upload a file:**
   - Go to Overview page
   - Upload a CSV file
   - Check: File appears in datasets list ✅

2. **View Analytics:**
   - Go to Analytics page
   - Check: Charts display ✅
   - Check: Themes appear ✅
   - Check: Cost-benefit calculator works ✅

3. **Test Search:**
   - Go to Overview page
   - Search for a keyword
   - Check: Results appear ✅

4. **Compare Schools:**
   - Go to Compare page
   - Search for schools
   - Compare two schools
   - Check: Comparison displays ✅

---

## ✅ Expected Results

### Backend Tests
- ✅ 6/6 tests passing
- ✅ All endpoints accessible
- ✅ LLM integration working

### Frontend
- ✅ All pages load
- ✅ API calls succeed
- ✅ Data displays correctly

### Integration
- ✅ Upload → Process → Display works
- ✅ Search works
- ✅ Analytics work
- ✅ Comparison works

---

## 🐛 Troubleshooting

### Backend won't start?
```bash
# Check Python version (needs 3.10-3.13)
python --version

# Install dependencies
cd src/backend
uv sync
```

### Frontend won't connect?
```bash
# Check API_BASE in frontend
# Should be "/api" or set VITE_API_URL

# Check backend is running
curl http://localhost:8000/healthz
```

### LLM not working?
```bash
# Check environment variable
echo $INGESTION_LLM_PROVIDER

# Default is "heuristic" (should work)
# For Ollama, set: INGESTION_LLM_PROVIDER=ollama
```

---

## ✅ All Tests Pass = Ready for Demo!

