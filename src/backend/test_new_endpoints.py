#!/usr/bin/env python3
"""
Quick test script for new hackathon endpoints.
Run this after starting the server: uv run uvicorn swx_api.core.main:app --reload
"""
import requests
import json

BASE_URL = "http://localhost:8000/api"

def test_cost_benefit():
    """Test cost-benefit analysis endpoint."""
    print("\n🧪 Testing Cost-Benefit Analysis...")
    url = f"{BASE_URL}/analytics/cost-benefit"
    params = {
        "intervention": "teacher_training",
        "metric": "teacher_satisfaction"
    }
    try:
        response = requests.get(url, params=params, timeout=5)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Cost-benefit endpoint works!")
            print(f"   ROI: {data.get('roi_percentage', 'N/A')}%")
            print(f"   Total Cost: {data.get('total_cost', 'N/A')} CZK")
            return True
        else:
            print(f"❌ Failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

def test_search():
    """Test full-text search endpoint."""
    print("\n🧪 Testing Full-Text Search...")
    url = f"{BASE_URL}/search"
    params = {"q": "mentoring", "limit": 5}
    try:
        response = requests.get(url, params=params, timeout=5)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Search endpoint works!")
            print(f"   Found {data.get('count', 0)} results")
            return True
        else:
            print(f"❌ Failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

def test_regions():
    """Test regions endpoint."""
    print("\n🧪 Testing Regions Endpoint...")
    url = f"{BASE_URL}/analytics/regions"
    try:
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Regions endpoint works!")
            print(f"   Found {data.get('count', 0)} regions")
            if data.get('regions'):
                print(f"   Sample regions: {', '.join(data['regions'][:3])}")
            return True
        else:
            print(f"❌ Failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

def test_tone_format():
    """Test TONE format support."""
    print("\n🧪 Testing TONE Format...")
    url = f"{BASE_URL}/analytics/summary"
    params = {"format": "tone"}
    try:
        response = requests.get(url, params=params, timeout=5)
        if response.status_code == 200:
            content = response.text
            if "datasets" in content or "metrics" in content:
                print(f"✅ TONE format works!")
                print(f"   Response length: {len(content)} chars")
                return True
            else:
                print(f"⚠️  Response doesn't look like TONE format")
                return False
        else:
            print(f"❌ Failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

def main():
    print("=" * 60)
    print("🚀 Testing New Hackathon Endpoints")
    print("=" * 60)
    print("\n⚠️  Make sure the server is running:")
    print("   cd backend && uv run uvicorn swx_api.core.main:app --reload")
    print("\n" + "=" * 60)
    
    results = []
    results.append(("Cost-Benefit Analysis", test_cost_benefit()))
    results.append(("Full-Text Search", test_search()))
    results.append(("Regions Endpoint", test_regions()))
    results.append(("TONE Format", test_tone_format()))
    
    print("\n" + "=" * 60)
    print("📊 Test Results Summary")
    print("=" * 60)
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status} - {name}")
    
    print(f"\nTotal: {passed}/{total} tests passed")
    
    if passed == total:
        print("\n🎉 All endpoints working! Ready for hackathon demo!")
    else:
        print("\n⚠️  Some endpoints failed. Check server logs.")

if __name__ == "__main__":
    main()

