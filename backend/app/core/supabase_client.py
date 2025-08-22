from supabase import create_client, Client
from .config import settings
from dotenv import load_dotenv

load_dotenv()

class SupabaseClients:
    def __init__(self):
        self.url = settings.SUPABASE_URL
        self.anon_key = settings.SUPABASE_KEY
        self.service_role_key = settings.SUPABASE_SERVICE_ROLE_KEY

        if not self.url or not self.anon_key or not self.service_role_key:
            raise ValueError("Supabase URL, Anon Key, and Service Role Key must be set in environment variables")

        # Client for user-facing authentication (uses anon key)
        self.auth_client = create_client(self.url, self.anon_key)
        # Client for server-side operations (uses service role key)
        self.service_client = create_client(self.url, self.service_role_key)

# Create a global instance of the SupabaseClients
supabase_clients = SupabaseClients()

# Expose the auth and service clients
supabase_auth = supabase_clients.auth_client.auth
supabase_db = supabase_clients.service_client