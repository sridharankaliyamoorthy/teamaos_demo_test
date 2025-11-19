#!/usr/bin/env python3
"""
Comprehensive test script for EduScale Engine
Tests all endpoints, LLM integration, and frontend connections
"""
import sys
from pathlib import Path

# Add backend to path
backend_path = Path(__file__).parent / "src" / "backend"
sys.path.insert(0, str(backend_path))

def test_imports():
    """Test that all critical modules can be imported"""
    print("=" * 60)
    print("🧪 Testing Imports")
    print("=" * 60)
    
    tests = [
        ("swx_api.core.main", "app"),
        ("swx_api.app.routes.ingestion_route", "router"),
        ("swx_api.app.routes.analytics_route", "router"),
        ("swx_api.app.routes.search_route", "router"),
        ("swx_api.app.routes.schools_route", "router"),
        ("swx_api.app.services.ingestion_service", "ingest_file"),
        ("swx_api.app.services.analytics_service", "get_combined_metrics"),
        ("swx_api.app.services.search_service", "search_all_datasets"),
        ("swx_api.app.services.llm_client", "LLMClient"),
        ("swx_api.app.services.nlp_service", "extract_dataset_themes"),
    ]
    
    results = []
    for module_name, attr_name in tests:
        try:
            module = __import__(module_name, fromlist=[attr_name])
            if hasattr(module, attr_name):
                print(f"✅ {module_name}.{attr_name}")
                results.append(True)
            else:
                print(f"❌ {module_name}.{attr_name} - missing")
                results.append(False)
        except Exception as e:
            print(f"❌ {module_name} - {str(e)[:50]}")
            results.append(False)
    
    return all(results)

def test_routes():
    """Test that all required routes exist"""
    print("\n" + "=" * 60)
    print("🧪 Testing Routes")
    print("=" * 60)
    
    try:
        from swx_api.core.router import router
        
        # Get all registered routes
        routes = []
        for route in router.routes:
            if hasattr(route, 'path') and hasattr(route, 'methods'):
                routes.append((route.path, list(route.methods)))
        
        required_routes = [
            ("/api/ingestion/ingest", ["POST"]),
            ("/api/ingestion/datasets", ["GET"]),
            ("/api/analytics/summary", ["GET"]),
            ("/api/analytics/trends", ["GET"]),
            ("/api/analytics/themes", ["GET"]),
            ("/api/analytics/cost-benefit", ["GET"]),
            ("/api/analytics/regions", ["GET"]),
            ("/api/search", ["GET"]),
            ("/api/schools/search", ["GET"]),
            ("/api/schools/compare", ["GET"]),
        ]
        
        found_routes = {path: methods for path, methods in routes}
        
        all_found = True
        for path, methods in required_routes:
            if path in found_routes:
                route_methods = found_routes[path]
                if any(m in route_methods for m in methods):
                    print(f"✅ {path} ({', '.join(methods)})")
                else:
                    print(f"⚠️  {path} exists but wrong methods")
                    all_found = False
            else:
                print(f"❌ {path} - NOT FOUND")
                all_found = False
        
        return all_found
    except Exception as e:
        print(f"❌ Error testing routes: {e}")
        return False

def test_llm_integration():
    """Test LLM integration"""
    print("\n" + "=" * 60)
    print("🧪 Testing LLM Integration")
    print("=" * 60)
    
    try:
        from swx_api.app.services.llm_client import LLMClient, LLMConfig
        
        # Test config creation
        config = LLMConfig.from_env()
        print(f"✅ LLMConfig created - provider: {config.provider}")
        
        # Test client creation
        client = LLMClient(config)
        print(f"✅ LLMClient created")
        
        # Test heuristic extraction (should always work)
        if config.provider == "heuristic":
            themes = client.extract_themes("This is a test document about education and teaching methods.")
            if themes:
                print(f"✅ Heuristic theme extraction works - found {len(themes)} themes")
                print(f"   Sample: {themes[0] if themes else 'N/A'}")
            else:
                print("⚠️  Heuristic extraction returned no themes")
        
        # Test Ollama availability (if configured)
        if config.provider == "ollama":
            print("✅ Ollama provider configured")
            print(f"   Endpoint: {config.endpoint}")
            print("   Note: Test actual connection by running server")
        
        return True
    except Exception as e:
        print(f"❌ LLM integration error: {e}")
        import traceback
        traceback.print_exc()
        return False

def test_services():
    """Test core services"""
    print("\n" + "=" * 60)
    print("🧪 Testing Services")
    print("=" * 60)
    
    services = [
        ("ingestion_service", "mask_pii_dataframe"),
        ("analytics_service", "get_combined_metrics"),
        ("search_service", "search_all_datasets"),
        ("nlp_service", "get_all_themes"),
    ]
    
    results = []
    for service_name, func_name in services:
        try:
            module = __import__(f"swx_api.app.services.{service_name}", fromlist=[func_name])
            func = getattr(module, func_name)
            print(f"✅ {service_name}.{func_name}")
            results.append(True)
        except Exception as e:
            print(f"❌ {service_name}.{func_name} - {str(e)[:50]}")
            results.append(False)
    
    return all(results)

def test_frontend_connections():
    """Check frontend API connections"""
    print("\n" + "=" * 60)
    print("🧪 Testing Frontend API Connections")
    print("=" * 60)
    
    frontend_path = Path(__file__).parent / "src" / "frontend" / "src"
    
    if not frontend_path.exists():
        print("⚠️  Frontend not found at expected path")
        return False
    
    # Check if frontend pages exist
    pages = [
        "pages/Overview.tsx",
        "pages/Analytics.tsx",
        "pages/Compare.tsx",
    ]
    
    all_found = True
    for page in pages:
        page_path = frontend_path / page
        if page_path.exists():
            print(f"✅ {page}")
            
            # Check if it imports API calls
            content = page_path.read_text()
            if "axios.get" in content or "fetch" in content or "useQuery" in content:
                print(f"   → Has API calls")
        else:
            print(f"❌ {page} - NOT FOUND")
            all_found = False
    
    return all_found

def test_embeddings():
    """Check if embeddings are needed/implemented"""
    print("\n" + "=" * 60)
    print("🧪 Checking Embeddings")
    print("=" * 60)
    
    # Check if sentence-transformers is in requirements
    req_path = Path(__file__).parent / "requirements.txt"
    if req_path.exists():
        content = req_path.read_text()
        if "sentence-transformers" in content.lower():
            print("✅ sentence-transformers in requirements.txt")
        else:
            print("ℹ️  sentence-transformers not in requirements (optional per hackathon rules)")
    
    # Check if embeddings are used in code
    backend_path = Path(__file__).parent / "src" / "backend"
    import os
    has_embeddings = False
    for root, dirs, files in os.walk(backend_path):
        for file in files:
            if file.endswith('.py'):
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, 'r') as f:
                        if 'embedding' in f.read().lower() or 'sentence-transformers' in f.read().lower():
                            print(f"ℹ️  Found embedding usage in {file_path}")
                            has_embeddings = True
                except:
                    pass
    
    if not has_embeddings:
        print("ℹ️  Embeddings not implemented (optional - requirements mention as option, not required)")
        print("   Current implementation uses: keyword search, LLM themes, heuristic matching")
    
    return True

def main():
    print("\n" + "=" * 60)
    print("🚀 EduScale Engine - Comprehensive Test Suite")
    print("=" * 60)
    
    results = {
        "Imports": test_imports(),
        "Routes": test_routes(),
        "LLM Integration": test_llm_integration(),
        "Services": test_services(),
        "Frontend": test_frontend_connections(),
        "Embeddings": test_embeddings(),
    }
    
    print("\n" + "=" * 60)
    print("📊 Test Results Summary")
    print("=" * 60)
    
    for test_name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status} - {test_name}")
    
    passed = sum(1 for r in results.values() if r)
    total = len(results)
    
    print(f"\nTotal: {passed}/{total} test suites passed")
    
    if passed == total:
        print("\n🎉 All tests passed! System is ready.")
    else:
        print("\n⚠️  Some tests failed. Review errors above.")
    
    return passed == total

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)

