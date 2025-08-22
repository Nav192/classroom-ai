// Import necessary modules
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.21.0";

// Initialize Supabase client
const supabaseUrl =
  Deno.env.get("SUPABASE_URL") || "https://uqphyycfhoucaoxbupeu.supabase.co";
const supabaseServiceKey =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVxcGh5eWNmaG91Y2FveGJ1cGV1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTc2MjI3NiwiZXhwIjoyMDcxMzM4Mjc2fQ.7YTW9ebaRQkTIZSjbl6CJTx_5TRJGk-VoA3s_9XWPrM";

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Mock Gemini AI API call (in a real implementation, you would call the actual API)
async function callGeminiAI(prompt) {
  // This is a mock implementation
  // In a real implementation, you would call the Gemini AI API
  const responses = {
    "what is react":
      "React is a JavaScript library for building user interfaces, developed by Facebook. It allows developers to create reusable UI components and efficiently update the DOM when data changes.",
    "react hooks":
      "React Hooks are functions that let you 'hook into' React state and lifecycle features from function components. The most common hooks are useState for managing state and useEffect for handling side effects.",
    default:
      "I can help explain concepts related to the learning material. Please ask a specific question about the material you're studying.",
  };

  // Simple keyword matching for demo purposes
  const promptLower = prompt.toLowerCase();
  if (promptLower.includes("react") && promptLower.includes("what")) {
    return responses["what is react"];
  } else if (promptLower.includes("hook")) {
    return responses["react hooks"];
  } else {
    return responses["default"];
  }
}

// Mock RAG implementation (in a real implementation, you would use vector embeddings)
async function retrieveContext(materialId) {
  // In a real implementation, this would retrieve relevant context from the database
  // using vector similarity search with embeddings
  const { data, error } = await supabase
    .from("materials")
    .select("title, description, file_url")
    .eq("id", materialId)
    .single();

  if (error) {
    console.error("Error retrieving context:", error);
    return null;
  }

  return data;
}

serve(async (req) => {
  try {
    // Parse the request body
    const { material_id, question, user_id } = await req.json();

    // Validate input
    if (!material_id || !question || !user_id) {
      return new Response(
        JSON.stringify({
          error: "Missing required fields: material_id, question, user_id",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Retrieve context using RAG
    const context = await retrieveContext(material_id);

    // Enhance the question with context
    let enhancedPrompt = question;
    if (context) {
      enhancedPrompt = `Based on the material titled "${context.title}" with description "${context.description}", please answer: ${question}`;
    }

    // Call Gemini AI with the enhanced prompt
    const aiResponse = await callGeminiAI(enhancedPrompt);

    // Return the response
    const response = {
      answer: aiResponse,
      sources: context ? [context.title] : [],
    };

    return new Response(JSON.stringify(response), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in explain_material function:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
