import { createClient } from "@supabase/supabase-js";

// Supabase credentials from environment variables
// In a real app, you would use environment variables
// For now, we'll use the provided credentials

const supabaseUrl = "https://uqphyycfhoucaoxbupeu.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVxcGh5eWNmaG91Y2FveGJ1cGV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3NjIyNzYsImV4cCI6MjA3MTMzODI3Nn0.brLB2nc3Ubso4lZa2UO8yhMJJgPrKGuKW4dtTBwMVz4";

// Create a single supabase client for the entire application
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export { supabase };
