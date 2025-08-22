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
  return {
    questions: [
      {
        question_text: "What is the primary purpose of React?",
        question_type: "multiple_choice",
        points: 5,
        answers: [
          { text: "To build user interfaces", is_correct: true },
          { text: "To manage databases", is_correct: false },
          { text: "To style web pages", is_correct: false },
          { text: "To handle server requests", is_correct: false },
        ],
      },
      {
        question_text: "JSX stands for JavaScript XML.",
        question_type: "true_false",
        points: 3,
      },
      {
        question_text: "Explain the concept of virtual DOM in React.",
        question_type: "written",
        points: 10,
      },
    ],
  };
}

// Retrieve material content
async function getMaterialContent(materialId) {
  // In a real implementation, this would retrieve the material content
  const { data, error } = await supabase
    .from("materials")
    .select("title, description, file_url")
    .eq("id", materialId)
    .single();

  if (error) {
    console.error("Error retrieving material:", error);
    return null;
  }

  return data;
}

serve(async (req) => {
  try {
    // Parse the request body
    const { material_id, num_questions, question_types, user_id } =
      await req.json();

    // Validate input
    if (!material_id || !num_questions || !question_types || !user_id) {
      return new Response(
        JSON.stringify({
          error:
            "Missing required fields: material_id, num_questions, question_types, user_id",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Retrieve material content
    const material = await getMaterialContent(material_id);

    if (!material) {
      return new Response(JSON.stringify({ error: "Material not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Create a prompt for the AI
    const prompt = `Based on the material titled "${
      material.title
    }" with description "${material.description}", 
                    generate ${num_questions} quiz questions of types: ${question_types.join(
      ", "
    )}.`;

    // Call Gemini AI to generate quiz questions
    const aiResponse = await callGeminiAI(prompt);

    // Return the generated questions
    const response = {
      questions: aiResponse.questions,
      message: `Generated ${aiResponse.questions.length} questions based on the material.`,
    };

    return new Response(JSON.stringify(response), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in generate_quiz function:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
