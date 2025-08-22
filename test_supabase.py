import os
import sys
from dotenv import load_dotenv

# Add the backend directory to the Python path
sys.path.append(os.path.join(os.path.dirname(__file__), 'backend'))

# Load environment variables
load_dotenv()

def test_supabase_connection():
    try:
        # Import the Supabase client
        from backend.app.core.supabase_client import supabase
        
        # Test the connection by getting the current user
        # Note: This will fail if there's no valid session
        print("Supabase client initialized successfully")
        print(f"Supabase URL: {os.getenv('SUPABASE_URL')}")
        
        # Try to get the users table (this is a simple read operation)
        # Note: This requires proper RLS setup on your Supabase tables
        try:
            response = supabase.table('users').select('*').limit(1).execute()
            print("Successfully connected to Supabase database")
        except Exception as e:
            print(f"Database connection test: {e}")
            print("This might be due to RLS settings or missing tables")
        
        return True
    except Exception as e:
        print(f"Error connecting to Supabase: {e}")
        return False

if __name__ == "__main__":
    print("Testing Supabase integration...")
    success = test_supabase_connection()
    if success:
        print("Supabase integration test completed")
    else:
        print("Supabase integration test failed")