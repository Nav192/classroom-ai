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

// Mock embedding generation (in a real implementation, you would use an embedding model)
function generateEmbedding(text) {
  // This is a mock implementation that generates a simple hash-based embedding
  // In a real implementation, you would use a proper embedding model
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  let hash = 0;

  for (let i = 0; i < data.length; i++) {
    hash = (hash << 5) - hash + data[i];
    hash |= 0; // Convert to 32-bit integer
  }

  // Generate a simple vector representation
  return [
    hash % 1000,
    (hash >> 8) % 1000,
    (hash >> 16) % 1000,
    (hash >> 24) % 1000,
  ];
}

// Retrieve relevant context using RAG
async function retrieveContext(queryEmbedding, contextIds = null) {
  // In a real implementation, this would use vector similarity search
  // to find the most relevant documents in the database

  // For demo purposes, we'll just retrieve all materials or specific ones
  let query = supabase.from("materials").select("id, title, description");

  if (contextIds && contextIds.length > 0) {
    query = query.in("id", contextIds);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error retrieving context:", error);
    return [];
  }

  return data || [];
}

// Mock Gemini AI API call (in a real implementation, you would call the actual API)
async function callGeminiAI(prompt, context) {
  // This is a mock implementation
  // In a real implementation, you would call the Gemini AI API with context

  const responseMap = {
    "react components":
      "Based on the learning materials, React components are the building blocks of a React application. They can be functional or class-based and can manage their own state.",
    "virtual dom":
      "The Virtual DOM is a programming concept where a virtual representation of the UI is kept in memory and synced with the real DOM by a library such as ReactDOM.",
    default:
      "I've analyzed the relevant materials and can provide information on various topics. Please ask more specific questions for detailed explanations.",
  };

  // Simple keyword matching for demo purposes
  const promptLower = prompt.toLowerCase();
  if (promptLower.includes("component")) {
    return responseMap["react components"];
  } else if (promptLower.includes("virtual") && promptLower.includes("dom")) {
    return responseMap["virtual dom"];
  } else {
    return responseMap["default"];
  }
}

serve(async (req) => {
  try {
    // Parse the request body
    const { query, context_ids } = await req.json();

    // Validate input
    if (!query) {
      return new Response(
        JSON.stringify({ error: "Missing required field: query" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Generate embedding for the query
    const queryEmbedding = generateEmbedding(query);

    // Retrieve relevant context using RAG
    const context = await retrieveContext(queryEmbedding, context_ids);

    // Create an enhanced prompt with context
    let enhancedPrompt = query;
    if (context.length > 0) {
      const contextText = context
        .map((item) => `"${item.title}: ${item.description}"`)
        .join("\n");
      enhancedPrompt = `Based on the following materials:\n${contextText}\n\nPlease answer: ${query}`;
    }

    // Call Gemini AI with the enhanced prompt
    const aiResponse = await callGeminiAI(query, context);

    // Return the response
    const response = {
      response: aiResponse,
      context_used: context.map((item) => item.title),
    };

    return new Response(JSON.stringify(response), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in rag_query function:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
