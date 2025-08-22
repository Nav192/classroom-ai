import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    # Supabase settings
    SUPABASE_URL = os.getenv("SUPABASE_URL", "https://uqphyycfhoucaoxbupeu.supabase.co")
    SUPABASE_KEY = os.getenv("SUPABASE_KEY", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVxcGh5eWNmaG91Y2FveGJ1cGV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3NjIyNzYsImV4cCI6MjA3MTMzODI3Nn0.brLB2nc3Ubso4lZa2UO8yhMJJgPrKGuKW4dtTBwMVz4")
    SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVxcGh5eWNmaG91Y2FveGJ1cGV1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTc2MjI3NiwiZXhwIjoyMDcxMzM4Mjc2fQ.7YTW9ebaRQkTIZSjbl6CJTx_5TRJGk-VoA3s_9XWPrM")
    
    # Project settings
    PROJECT_NAME = "Educational Platform"
    API_V1_STR = "/api/v1"
    SECRET_KEY = os.getenv("SECRET_KEY", "mco4VIJitd2ibEZzjQKr5jcbrs3KnCXTzmc61t5GodAZJxBbyNLMzkMq2cD3Yv4jMNykJDvHTIRnn8Bfw2zOHQ==")
    ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 8  # 8 days

settings = Settings()