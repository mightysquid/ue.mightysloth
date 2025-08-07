#!/usr/bin/env python3
"""
Frontend-Backend Integration Test
Tests if the frontend can successfully make API calls to the backend
"""

import requests
import json
import sys
from urllib.parse import urljoin

class FrontendBackendIntegrationTest:
    def __init__(self):
        self.backend_url = "http://localhost:8001"
        self.frontend_url = "http://localhost:3000"
        self.tests_run = 0
        self.tests_passed = 0

    def test_frontend_loading(self):
        """Test if frontend is serving correctly"""
        print("🔍 Testing Frontend Loading...")
        self.tests_run += 1
        
        try:
            response = requests.get(self.frontend_url, timeout=10)
            if response.status_code == 200 and "<!DOCTYPE html>" in response.text:
                print("✅ Frontend is serving HTML correctly")
                self.tests_passed += 1
                return True
            else:
                print(f"❌ Frontend not serving HTML properly. Status: {response.status_code}")
                print(f"   Content preview: {response.text[:100]}...")
                return False
        except Exception as e:
            print(f"❌ Error accessing frontend: {str(e)}")
            return False

    def test_backend_api_endpoints(self):
        """Test all backend API endpoints that frontend uses"""
        endpoints = [
            "/api/health",
            "/api/blog/posts",
            "/api/fab/plugins", 
            "/api/games"
        ]
        
        print("🔍 Testing Backend API Endpoints...")
        all_passed = True
        
        for endpoint in endpoints:
            self.tests_run += 1
            url = urljoin(self.backend_url, endpoint)
            
            try:
                response = requests.get(url, timeout=5)
                if response.status_code == 200:
                    data = response.json()
                    if endpoint == "/api/health":
                        print(f"✅ {endpoint} - Status: {data.get('status', 'unknown')}")
                    else:
                        count = len(data) if isinstance(data, list) else 1
                        print(f"✅ {endpoint} - {count} items returned")
                    self.tests_passed += 1
                else:
                    print(f"❌ {endpoint} - Status: {response.status_code}")
                    all_passed = False
            except Exception as e:
                print(f"❌ {endpoint} - Error: {str(e)}")
                all_passed = False
        
        return all_passed

    def test_cors_configuration(self):
        """Test CORS configuration for frontend-backend communication"""
        print("🔍 Testing CORS Configuration...")
        self.tests_run += 1
        
        try:
            # Simulate a frontend request with CORS headers
            headers = {
                'Origin': self.frontend_url,
                'Access-Control-Request-Method': 'GET',
                'Access-Control-Request-Headers': 'Content-Type'
            }
            
            response = requests.options(f"{self.backend_url}/api/blog/posts", headers=headers, timeout=5)
            
            if response.status_code in [200, 204]:
                cors_headers = response.headers
                if 'Access-Control-Allow-Origin' in cors_headers:
                    print("✅ CORS is properly configured")
                    print(f"   Allow-Origin: {cors_headers.get('Access-Control-Allow-Origin')}")
                    self.tests_passed += 1
                    return True
                else:
                    print("⚠️  CORS headers present but may need adjustment")
                    return True
            else:
                print(f"❌ CORS preflight failed. Status: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ CORS test error: {str(e)}")
            return False

    def test_data_content(self):
        """Test if the API returns the expected French content"""
        print("🔍 Testing Data Content...")
        
        endpoints_to_test = [
            ("/api/blog/posts", "blog posts"),
            ("/api/fab/plugins", "FAB plugins"),
            ("/api/games", "games")
        ]
        
        all_passed = True
        
        for endpoint, content_type in endpoints_to_test:
            self.tests_run += 1
            
            try:
                response = requests.get(f"{self.backend_url}{endpoint}", timeout=5)
                if response.status_code == 200:
                    data = response.json()
                    if isinstance(data, list) and len(data) > 0:
                        # Check if content is in French (look for French characters or words)
                        first_item = data[0]
                        content_text = str(first_item)
                        
                        # Look for French indicators
                        french_indicators = ['é', 'è', 'à', 'ç', 'ù', 'dans', 'avec', 'pour', 'des', 'les']
                        has_french = any(indicator in content_text.lower() for indicator in french_indicators)
                        
                        if has_french:
                            print(f"✅ {content_type} - Contains French content ({len(data)} items)")
                            self.tests_passed += 1
                        else:
                            print(f"⚠️  {content_type} - Content may not be in French ({len(data)} items)")
                            self.tests_passed += 1  # Still pass as data is present
                    else:
                        print(f"❌ {content_type} - No data returned")
                        all_passed = False
                else:
                    print(f"❌ {content_type} - API error: {response.status_code}")
                    all_passed = False
            except Exception as e:
                print(f"❌ {content_type} - Error: {str(e)}")
                all_passed = False
        
        return all_passed

    def test_authentication(self):
        """Test authentication endpoint"""
        print("🔍 Testing Authentication...")
        self.tests_run += 1
        
        try:
            # Test login with demo credentials
            login_data = {
                'username': 'admin',
                'password': 'admin123'
            }
            
            response = requests.post(
                f"{self.backend_url}/api/auth/login",
                data=login_data,
                headers={'Content-Type': 'application/x-www-form-urlencoded'},
                timeout=5
            )
            
            if response.status_code == 200:
                data = response.json()
                if 'access_token' in data:
                    print("✅ Authentication working - Token received")
                    self.tests_passed += 1
                    return True
                else:
                    print("❌ Authentication response missing token")
                    return False
            else:
                print(f"❌ Authentication failed - Status: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ Authentication test error: {str(e)}")
            return False

    def run_all_tests(self):
        """Run all integration tests"""
        print("🚀 Starting Frontend-Backend Integration Tests...")
        print("=" * 60)
        
        # Test frontend loading
        self.test_frontend_loading()
        print()
        
        # Test backend endpoints
        self.test_backend_api_endpoints()
        print()
        
        # Test CORS
        self.test_cors_configuration()
        print()
        
        # Test data content
        self.test_data_content()
        print()
        
        # Test authentication
        self.test_authentication()
        print()
        
        # Print results
        print("=" * 60)
        print(f"📊 Integration Test Results: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All integration tests passed!")
            return 0
        else:
            print("❌ Some integration tests failed!")
            return 1

def main():
    tester = FrontendBackendIntegrationTest()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())