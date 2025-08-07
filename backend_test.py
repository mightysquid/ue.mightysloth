import requests
import sys
from datetime import datetime
import json

class UEShowcaseAPITester:
    def __init__(self, base_url="http://localhost:8001"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.created_items = {
            'blog_posts': [],
            'fab_plugins': [],
            'games': []
        }

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    if isinstance(response_data, list):
                        print(f"   Response: List with {len(response_data)} items")
                    elif isinstance(response_data, dict):
                        print(f"   Response keys: {list(response_data.keys())}")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_detail = response.json()
                    print(f"   Error: {error_detail}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_health_check(self):
        """Test health check endpoint"""
        return self.run_test("Health Check", "GET", "api/health", 200)

    def test_root_endpoint(self):
        """Test root endpoint"""
        return self.run_test("Root Endpoint", "GET", "", 200)

    def test_login(self, username="admin", password="admin123"):
        """Test login and get token"""
        # FastAPI OAuth2PasswordRequestForm expects form data, not JSON
        headers = {'Content-Type': 'application/x-www-form-urlencoded'}
        form_data = f"username={username}&password={password}"
        
        url = f"{self.base_url}/api/auth/login"
        print(f"\n🔍 Testing Login...")
        print(f"   URL: {url}")
        
        try:
            response = requests.post(url, data=form_data, headers=headers)
            self.tests_run += 1
            
            if response.status_code == 200:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                response_data = response.json()
                if 'access_token' in response_data:
                    self.token = response_data['access_token']
                    print("   Token obtained successfully")
                    return True, response_data
                else:
                    print("   Warning: No access_token in response")
                    return False, response_data
            else:
                print(f"❌ Failed - Expected 200, got {response.status_code}")
                try:
                    error_detail = response.json()
                    print(f"   Error: {error_detail}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_blog_posts_get(self):
        """Test getting blog posts"""
        return self.run_test("Get Blog Posts", "GET", "api/blog/posts", 200)

    def test_fab_plugins_get(self):
        """Test getting FAB plugins"""
        return self.run_test("Get FAB Plugins", "GET", "api/fab/plugins", 200)

    def test_games_get(self):
        """Test getting games"""
        return self.run_test("Get Games", "GET", "api/games", 200)

    def test_create_blog_post(self):
        """Test creating a blog post (requires authentication)"""
        if not self.token:
            print("❌ Skipping blog post creation - no authentication token")
            return False, {}
        
        blog_data = {
            "title": "Test Blog Post",
            "content": "This is a test blog post content with detailed information about UE5 development.",
            "excerpt": "Test excerpt for the blog post",
            "tags": ["test", "ue5", "development"],
            "published": True
        }
        
        success, response = self.run_test("Create Blog Post", "POST", "api/blog/posts", 200, blog_data)
        if success and 'id' in response:
            self.created_items['blog_posts'].append(response['id'])
        return success, response

    def test_create_fab_plugin(self):
        """Test creating a FAB plugin (requires authentication)"""
        if not self.token:
            print("❌ Skipping FAB plugin creation - no authentication token")
            return False, {}
        
        plugin_data = {
            "name": "Test UE5 Plugin",
            "description": "A test plugin for Unreal Engine 5",
            "fab_url": "https://www.fab.com/test-plugin",
            "version": "1.0.0",
            "price": "$29.99",
            "category": "Tools",
            "tags": ["test", "tools", "ue5"]
        }
        
        success, response = self.run_test("Create FAB Plugin", "POST", "api/fab/plugins", 200, plugin_data)
        if success and 'id' in response:
            self.created_items['fab_plugins'].append(response['id'])
        return success, response

    def test_create_game(self):
        """Test creating a game (requires authentication)"""
        if not self.token:
            print("❌ Skipping game creation - no authentication token")
            return False, {}
        
        game_data = {
            "title": "Test UE5 Game",
            "description": "A test game built with Unreal Engine 5",
            "long_description": "This is a comprehensive test game showcasing UE5 capabilities including advanced lighting, physics, and gameplay mechanics.",
            "genre": "Action",
            "status": "In Development",
            "technologies": ["UE5", "Blueprint", "C++"]
        }
        
        success, response = self.run_test("Create Game", "POST", "api/games", 200, game_data)
        if success and 'id' in response:
            self.created_items['games'].append(response['id'])
        return success, response

    def test_get_individual_items(self):
        """Test getting individual items by ID"""
        results = []
        
        # Test individual blog post
        if self.created_items['blog_posts']:
            post_id = self.created_items['blog_posts'][0]
            success, _ = self.run_test("Get Individual Blog Post", "GET", f"api/blog/posts/{post_id}", 200)
            results.append(success)
        
        # Test individual FAB plugin
        if self.created_items['fab_plugins']:
            plugin_id = self.created_items['fab_plugins'][0]
            success, _ = self.run_test("Get Individual FAB Plugin", "GET", f"api/fab/plugins/{plugin_id}", 200)
            results.append(success)
        
        # Test individual game
        if self.created_items['games']:
            game_id = self.created_items['games'][0]
            success, _ = self.run_test("Get Individual Game", "GET", f"api/games/{game_id}", 200)
            results.append(success)
        
        return all(results) if results else True

    def cleanup_created_items(self):
        """Clean up created test items"""
        if not self.token:
            print("❌ Cannot cleanup - no authentication token")
            return
        
        print("\n🧹 Cleaning up created test items...")
        
        # Delete created blog posts
        for post_id in self.created_items['blog_posts']:
            self.run_test(f"Delete Blog Post {post_id}", "DELETE", f"api/blog/posts/{post_id}", 200)
        
        # Delete created FAB plugins
        for plugin_id in self.created_items['fab_plugins']:
            self.run_test(f"Delete FAB Plugin {plugin_id}", "DELETE", f"api/fab/plugins/{plugin_id}", 200)
        
        # Delete created games
        for game_id in self.created_items['games']:
            self.run_test(f"Delete Game {game_id}", "DELETE", f"api/games/{game_id}", 200)

def main():
    print("🚀 Starting UE Showcase API Testing...")
    print("=" * 50)
    
    # Initialize tester
    tester = UEShowcaseAPITester("http://localhost:8001")
    
    # Test basic endpoints
    print("\n📋 Testing Basic Endpoints...")
    tester.test_root_endpoint()
    tester.test_health_check()
    
    # Test public GET endpoints
    print("\n📋 Testing Public GET Endpoints...")
    tester.test_blog_posts_get()
    tester.test_fab_plugins_get()
    tester.test_games_get()
    
    # Test authentication
    print("\n🔐 Testing Authentication...")
    login_success, _ = tester.test_login()
    
    if login_success:
        # Test authenticated endpoints
        print("\n📋 Testing Authenticated CRUD Operations...")
        tester.test_create_blog_post()
        tester.test_create_fab_plugin()
        tester.test_create_game()
        
        # Test individual item retrieval
        print("\n📋 Testing Individual Item Retrieval...")
        tester.test_get_individual_items()
        
        # Cleanup
        tester.cleanup_created_items()
    else:
        print("⚠️  Skipping authenticated tests due to login failure")
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Final Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("❌ Some tests failed!")
        return 1

if __name__ == "__main__":
    sys.exit(main())