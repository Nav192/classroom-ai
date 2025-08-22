// Test Supabase integration in frontend
import { createClient } from "@supabase/supabase-js";

// Supabase credentials
const supabaseUrl = "https://uqphyycfhoucaoxbupeu.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVxcGh5eWNmaG91Y2FveGJ1cGV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3NjIyNzYsImV4cCI6MjA3MTMzODI3Nn0.brLB2nc3Ubso4lZa2UO8yhMJJgPrKGuKW4dtTBwMVz4";

// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testSupabaseConnection() {
  console.log("Testing Supabase connection...");

  try {
    // Test connection by getting the current user (will be null if not logged in)
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      console.log("Authentication error:", error.message);
    } else {
      console.log("Current user:", user);
    }

    // Test database connection by querying a table (if exists)
    // This will fail if the table doesn't exist or RLS is restrictive
    try {
      const { data, error: dbError } = await supabase
        .from("users")
        .select("*")
        .limit(1);

      if (dbError) {
        console.log("Database query error:", dbError.message);
        console.log("This might be due to RLS settings or missing tables");
      } else {
        console.log("Database connection successful");
        console.log("Sample data:", data);
      }
    } catch (dbError) {
      console.log("Database connection test failed:", dbError.message);
    }

    console.log("Supabase integration test completed");
    return true;
  } catch (error) {
    console.error("Supabase connection test failed:", error.message);
    return false;
  }
}

// Run the test
testSupabaseConnection();
