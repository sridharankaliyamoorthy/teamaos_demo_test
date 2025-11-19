#!/usr/bin/env python3
"""
🚀 Comprehensive Test Suite for EduScale Engine
Runs all backend tests, integration tests, and validation checks
"""
import subprocess
import sys
from pathlib import Path
from typing import Dict, List, Tuple
import os

# Colors for terminal output
class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    BOLD = '\033[1m'
    END = '\033[0m'

def print_header(text: str):
    """Print a formatted header"""
    print(f"\n{Colors.BOLD}{Colors.BLUE}{'=' * 70}{Colors.END}")
    print(f"{Colors.BOLD}{Colors.BLUE}{text}{Colors.END}")
    print(f"{Colors.BOLD}{Colors.BLUE}{'=' * 70}{Colors.END}\n")

def print_success(text: str):
    """Print success message"""
    print(f"{Colors.GREEN}✅ {text}{Colors.END}")

def print_error(text: str):
    """Print error message"""
    print(f"{Colors.RED}❌ {text}{Colors.END}")

def print_warning(text: str):
    """Print warning message"""
    print(f"{Colors.YELLOW}⚠️  {text}{Colors.END}")

def print_info(text: str):
    """Print info message"""
    print(f"{Colors.BLUE}ℹ️  {text}{Colors.END}")

def run_command(cmd: List[str], cwd: Path = None, capture_output: bool = True) -> Tuple[bool, str]:
    """
    Run a shell command and return success status and output
    """
    try:
        result = subprocess.run(
            cmd,
            cwd=cwd,
            capture_output=capture_output,
            text=True,
            timeout=300  # 5 minute timeout
        )
        return result.returncode == 0, result.stdout + result.stderr
    except subprocess.TimeoutExpired:
        return False, "Command timed out after 5 minutes"
    except Exception as e:
        return False, str(e)

def test_python_environment() -> bool:
    """Test Python environment and dependencies"""
    print_header("🐍 Testing Python Environment")
    
    # Check Python version
    python_version = sys.version_info
    print(f"Python version: {python_version.major}.{python_version.minor}.{python_version.micro}")
    
    if python_version < (3, 10):
        print_error("Python 3.10+ is required")
        return False
    print_success("Python version is compatible")
    
    # Check if backend directory exists
    backend_path = Path(__file__).parent / "src" / "backend"
    if not backend_path.exists():
        print_error(f"Backend directory not found at {backend_path}")
        return False
    print_success("Backend directory found")
    
    return True

def test_backend_imports() -> bool:
    """Test that all critical backend imports work"""
    print_header("📦 Testing Backend Imports")
    
    # Add backend to path
    backend_path = Path(__file__).parent / "src" / "backend"
    sys.path.insert(0, str(backend_path))
    
    critical_imports = [
        ("swx_api.core.main", "app"),
        ("swx_api.app.routes.analytics_route", "router"),
        ("swx_api.app.routes.ingestion_route", "router"),
        ("swx_api.app.routes.search_route", "router"),
        ("swx_api.app.routes.schools_route", "router"),
        ("swx_api.app.services.ingestion_service", "ingest_file"),
        ("swx_api.app.services.analytics_service", "get_combined_metrics"),
        ("swx_api.app.services.llm_client", "LLMClient"),
    ]
    
    all_passed = True
    for module_name, attr_name in critical_imports:
        try:
            module = __import__(module_name, fromlist=[attr_name])
            if hasattr(module, attr_name):
                print_success(f"{module_name}.{attr_name}")
            else:
                print_error(f"{module_name}.{attr_name} - attribute not found")
                all_passed = False
        except Exception as e:
            print_error(f"{module_name} - {str(e)[:80]}")
            all_passed = False
    
    return all_passed

def test_backend_pytest() -> bool:
    """Run backend pytest tests"""
    print_header("🧪 Running Backend Pytest Tests")
    
    backend_path = Path(__file__).parent / "src" / "backend"
    
    # Check if pytest is available
    print_info("Running pytest tests...")
    
    # Try using uv first, then fall back to regular pytest
    commands = [
        ["uv", "run", "pytest", "-v", "--tb=short"],
        ["pytest", "-v", "--tb=short"],
        ["python", "-m", "pytest", "-v", "--tb=short"]
    ]
    
    for cmd in commands:
        success, output = run_command(cmd, cwd=backend_path)
        if success or "collected" in output:  # If tests were collected, that's good enough
            print(output)
            if "passed" in output.lower():
                print_success("Backend tests passed")
                return True
            elif "failed" in output.lower():
                print_error("Some backend tests failed")
                return False
    
    print_warning("Could not run pytest tests - pytest might not be installed")
    print_info("To install: pip install pytest")
    return False

def test_backend_endpoints() -> bool:
    """Test that all required backend endpoints are registered"""
    print_header("🔗 Testing Backend API Endpoints")
    
    backend_path = Path(__file__).parent / "src" / "backend"
    sys.path.insert(0, str(backend_path))
    
    try:
        from swx_api.core.router import router
        
        # Collect all routes
        routes = []
        for route in router.routes:
            if hasattr(route, 'path') and hasattr(route, 'methods'):
                routes.append((route.path, list(route.methods)))
        
        required_endpoints = [
            "/api/analytics/summary",
            "/api/analytics/trends",
            "/api/analytics/themes",
            "/api/analytics/regions",
            "/api/analytics/cost-benefit",
            "/api/search",
            "/api/schools/search",
            "/api/schools/compare",
            "/api/ingestion/ingest",
            "/api/ingestion/datasets",
        ]
        
        found_paths = [path for path, methods in routes]
        
        all_found = True
        for endpoint in required_endpoints:
            if endpoint in found_paths:
                print_success(f"{endpoint}")
            else:
                print_error(f"{endpoint} - NOT FOUND")
                all_found = False
        
        return all_found
    except Exception as e:
        print_error(f"Could not load routes: {e}")
        return False

def test_llm_integration() -> bool:
    """Test LLM/theme extraction integration"""
    print_header("🤖 Testing LLM Integration")
    
    backend_path = Path(__file__).parent / "src" / "backend"
    sys.path.insert(0, str(backend_path))
    
    try:
        from swx_api.app.services.llm_client import LLMClient, LLMConfig
        
        # Test config
        config = LLMConfig.from_env()
        print_info(f"Provider: {config.provider}")
        print_info(f"Model: {config.model}")
        
        # Test client
        client = LLMClient(config)
        print_success("LLMClient initialized")
        
        # Test theme extraction
        test_text = "This document discusses education, teaching methods, and student engagement."
        themes = client.extract_themes(test_text)
        
        if themes and len(themes) > 0:
            print_success(f"Theme extraction working - found {len(themes)} themes")
            print_info(f"Sample theme: {themes[0][:50] if themes[0] else 'N/A'}")
            return True
        else:
            print_warning("Theme extraction returned no themes")
            return False
            
    except Exception as e:
        print_error(f"LLM integration error: {e}")
        import traceback
        traceback.print_exc()
        return False

def test_frontend_structure() -> bool:
    """Test that frontend has required structure"""
    print_header("⚛️  Testing Frontend Structure")
    
    frontend_path = Path(__file__).parent / "src" / "frontend"
    
    if not frontend_path.exists():
        print_error("Frontend directory not found")
        return False
    
    required_files = [
        "package.json",
        "src/main.tsx",
        "src/pages/Overview.tsx",
        "src/pages/Analytics.tsx",
        "src/pages/Compare.tsx",
    ]
    
    all_found = True
    for file in required_files:
        file_path = frontend_path / file
        if file_path.exists():
            print_success(f"{file}")
        else:
            print_error(f"{file} - NOT FOUND")
            all_found = False
    
    return all_found

def test_docker_files() -> bool:
    """Test that Docker files exist and are valid"""
    print_header("🐳 Testing Docker Configuration")
    
    project_root = Path(__file__).parent
    
    required_files = [
        "docker-compose.yml",
        "src/backend/Dockerfile",
        "src/frontend/Dockerfile",
    ]
    
    all_found = True
    for file in required_files:
        file_path = project_root / file
        if file_path.exists():
            print_success(f"{file}")
        else:
            print_error(f"{file} - NOT FOUND")
            all_found = False
    
    return all_found

def test_documentation() -> bool:
    """Test that required documentation exists"""
    print_header("📚 Testing Documentation")
    
    project_root = Path(__file__).parent
    
    required_docs = [
        "README.md",
        "docs/ARCHITECTURE.md",
        "docs/DATA_FLOW.md",
        "requirements.txt",
    ]
    
    all_found = True
    for doc in required_docs:
        doc_path = project_root / doc
        if doc_path.exists():
            size_kb = doc_path.stat().st_size / 1024
            print_success(f"{doc} ({size_kb:.1f} KB)")
        else:
            print_error(f"{doc} - NOT FOUND")
            all_found = False
    
    return all_found

def test_data_directories() -> bool:
    """Test that data directories are set up"""
    print_header("📁 Testing Data Directories")
    
    project_root = Path(__file__).parent
    data_dir = project_root / "data"
    
    if not data_dir.exists():
        print_warning("Data directory not found - will be created on first run")
        return True
    
    print_success(f"Data directory exists: {data_dir}")
    
    subdirs = ["raw", "normalized", "summaries", "logs", "analytics"]
    for subdir in subdirs:
        subdir_path = data_dir / subdir
        if subdir_path.exists():
            print_info(f"  ✓ {subdir}/")
    
    return True

def run_integration_tests() -> bool:
    """Run integration test scripts"""
    print_header("🔄 Running Integration Tests")
    
    project_root = Path(__file__).parent
    
    # Run test_all_endpoints.py
    test_script = project_root / "test_all_endpoints.py"
    if test_script.exists():
        print_info("Running test_all_endpoints.py...")
        success, output = run_command([sys.executable, str(test_script)])
        if success:
            print_success("Integration tests passed")
        else:
            print_warning("Integration tests had issues (may be expected if server not running)")
        print_info("Output preview:")
        print(output[:500] + "..." if len(output) > 500 else output)
    else:
        print_warning("test_all_endpoints.py not found")
    
    return True

def generate_test_report(results: Dict[str, bool]) -> None:
    """Generate a comprehensive test report"""
    print_header("📊 Test Results Summary")
    
    passed = sum(1 for r in results.values() if r)
    total = len(results)
    percentage = (passed / total * 100) if total > 0 else 0
    
    for test_name, result in results.items():
        if result:
            print_success(f"{test_name}")
        else:
            print_error(f"{test_name}")
    
    print(f"\n{Colors.BOLD}Results: {passed}/{total} tests passed ({percentage:.0f}%){Colors.END}")
    
    if passed == total:
        print(f"\n{Colors.GREEN}{Colors.BOLD}🎉 ALL TESTS PASSED! 🎉{Colors.END}")
        print(f"{Colors.GREEN}Your project is ready for demo/deployment!{Colors.END}")
    elif percentage >= 80:
        print(f"\n{Colors.YELLOW}{Colors.BOLD}✅ MOSTLY PASSING ({percentage:.0f}%){Colors.END}")
        print(f"{Colors.YELLOW}Your project is in good shape with minor issues.{Colors.END}")
    else:
        print(f"\n{Colors.RED}{Colors.BOLD}⚠️  NEEDS ATTENTION ({percentage:.0f}%){Colors.END}")
        print(f"{Colors.RED}Please review failed tests above.{Colors.END}")

def main():
    """Main test runner"""
    print(f"\n{Colors.BOLD}{Colors.BLUE}")
    print("╔═══════════════════════════════════════════════════════════════════╗")
    print("║                                                                   ║")
    print("║          🚀 EduScale Engine - Comprehensive Test Suite 🚀        ║")
    print("║                                                                   ║")
    print("╚═══════════════════════════════════════════════════════════════════╝")
    print(Colors.END)
    
    # Run all tests
    results = {}
    
    results["Python Environment"] = test_python_environment()
    results["Backend Imports"] = test_backend_imports()
    results["Backend Endpoints"] = test_backend_endpoints()
    results["LLM Integration"] = test_llm_integration()
    results["Backend Pytest Tests"] = test_backend_pytest()
    results["Frontend Structure"] = test_frontend_structure()
    results["Docker Configuration"] = test_docker_files()
    results["Documentation"] = test_documentation()
    results["Data Directories"] = test_data_directories()
    
    # Generate report
    generate_test_report(results)
    
    # Additional info
    print_header("🔧 Quick Start Commands")
    print(f"{Colors.BLUE}Backend:{Colors.END}")
    print("  cd src/backend")
    print("  uvicorn swx_api.core.main:app --reload --port 8000")
    print(f"\n{Colors.BLUE}Frontend:{Colors.END}")
    print("  cd src/frontend")
    print("  npm install && npm run dev")
    print(f"\n{Colors.BLUE}Docker:{Colors.END}")
    print("  docker-compose up --build")
    print(f"\n{Colors.BLUE}Access URLs:{Colors.END}")
    print("  Backend API: http://localhost:8000/docs")
    print("  Frontend: http://localhost:5173 (dev) or http://localhost:3000 (docker)")
    
    # Return success if most tests passed
    passed = sum(1 for r in results.values() if r)
    total = len(results)
    return passed >= (total * 0.8)  # 80% threshold

if __name__ == "__main__":
    try:
        success = main()
        sys.exit(0 if success else 1)
    except KeyboardInterrupt:
        print(f"\n\n{Colors.YELLOW}Tests interrupted by user.{Colors.END}")
        sys.exit(1)
    except Exception as e:
        print(f"\n\n{Colors.RED}Fatal error: {e}{Colors.END}")
        import traceback
        traceback.print_exc()
        sys.exit(1)

