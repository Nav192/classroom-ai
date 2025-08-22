import sys
import os
import sys
import os
from dotenv import load_dotenv
import pytest

# Add backend directory to Python path
backend_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'backend')
sys.path.append(backend_dir)

# Load environment variables
env_path = os.path.join(backend_dir, '.env')
load_dotenv(env_path)

@pytest.fixture
def supabase_client():
    from backend.app.core.supabase_client import supabase
    return supabase

def test_auth_system(supabase_client):
    # Test connection to users table
    try:
        response = supabase_client.table("users").select("*").limit(1).execute()
        assert response.data is not None, "Users table exists but no data found"
    except Exception as e:
        pytest.fail(f"Error connecting to users table: {e}")

    # Test connection to roles table
    try:
        response = supabase_client.table("roles").select("*").limit(1).execute()
        assert response.data is not None, "Roles table exists but no data found"
    except Exception as e:
        pytest.fail(f"Error connecting to roles table: {e}")

async def test_auth_error_handling(supabase_client):
    # Create a new user
    try:
        import uuid
        email = f"testuser{uuid.uuid4()}@example.com"
        password = "StrongPassword123!"
        
        # Attempt to register a new user
        auth_response = supabase_client.auth.sign_up({
            "email": email,
            "password": password,
        })

        print(f"auth_response (first signup): {auth_response}")

        # Attempt to register again with the same email
        auth_response = supabase_client.auth.sign_up({
            "email": email,
            "password": "AnotherStrongPassword123!",
        })

        print(f"auth_response (second signup): {auth_response}")

        # Check for errors in auth_response.data
        if hasattr(auth_response, 'data') and hasattr(auth_response.data, 'error') and auth_response.data.error:
            assert True # Error found in auth_response.data
        else:
            pytest.fail("Expected error in auth_response.data, but no error found")

    except Exception as e:
        assert str(e) == "User already registered", f"Unexpected error: {e}"

if __name__ == "__main__":
    pytest.main([__file__])
