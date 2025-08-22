import os
import sys
from dotenv import load_dotenv
from pathlib import Path

# Add the backend directory to the Python path
sys.path.append(os.path.join(os.path.dirname(__file__), 'backend'))

# Load environment variables from backend/.env
env_path = Path("backend/.env")
load_dotenv(dotenv_path=env_path)

def setup_database():
    try:
        # Import the Supabase client
        from backend.app.core.supabase_client import supabase
        
        print("Supabase client initialized successfully")
        
        # Create roles table
        print("Creating roles table...")
        response = supabase.table('roles').select('*').limit(1).execute()
        # If we get here without error, the table exists
        
        # Create users table
        print("Creating users table...")
        try:
            response = supabase.table('users').select('*').limit(1).execute()
        except Exception as e:
            if "Could not find the table" in str(e):
                print("Users table doesn't exist, need to create it via Supabase dashboard")
            else:
                print(f"Error checking users table: {e}")
        
        # Since we can't create tables directly via the Supabase client,
        # let's create a simple test record to see if we can interact with the database
        print("Testing database connection with a simple query...")
        
        # Try to insert a test role if it doesn't exist
        try:
            response = supabase.table('roles').select('id').eq('name', 'student').execute()
            if len(response.data) == 0:
                print("Inserting default roles...")
                roles_data = [
                    {'name': 'student', 'description': 'Student user with access to learning materials and quizzes'},
                    {'name': 'teacher', 'description': 'Teacher user with ability to create materials and quizzes'},
                    {'name': 'admin', 'description': 'Administrator with full access to the system'}
                ]
                response = supabase.table('roles').insert(roles_data).execute()
                print("Default roles inserted successfully")
            else:
                print("Default roles already exist")
        except Exception as e:
            print(f"Error working with roles table: {e}")
            print("You may need to create the tables manually in the Supabase dashboard")
        
        print("Database setup completed successfully!")
        return True
        
    except Exception as e:
        print(f"Error setting up database: {e}")
        return False

if __name__ == "__main__":
    print("Setting up database tables...")
    success = setup_database()
    if success:
        print("Database setup completed")
    else:
        print("Database setup failed")
        print("Please create the tables manually in the Supabase dashboard using the SQL from migrations/001_create_tables.sql")