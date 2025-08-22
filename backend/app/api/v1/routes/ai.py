from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

class ExplainRequest(BaseModel):
    material_id: str
    question: str
    user_id: str

class ExplainResponse(BaseModel):
    answer: str
    sources: Optional[List[str]] = None

class GenerateQuizRequest(BaseModel):
    material_id: str
    num_questions: int
    question_types: List[str]  # multiple_choice, true_false, written
    user_id: str

class GeneratedQuestion(BaseModel):
    question_text: str
    question_type: str
    points: int
    answers: Optional[List[dict]] = None  # For multiple choice questions

class GenerateQuizResponse(BaseModel):
    questions: List[GeneratedQuestion]
    message: str

class RagQueryRequest(BaseModel):
    query: str
    context_ids: Optional[List[str]] = None  # IDs of materials or other context

class RagQueryResponse(BaseModel):
    response: str
    context_used: Optional[List[str]] = None

# In a real implementation, this would integrate with Supabase Edge Functions and Gemini AI
# For now, we'll simulate the AI responses

@router.post("/explain", response_model=ExplainResponse)
async def explain_material(request: ExplainRequest):
    # In a real implementation, this would call a Supabase Edge Function
    # that interfaces with Gemini AI and uses RAG to enhance the response
    
    # Simulate AI response
    responses = {
        "what is react": "React is a JavaScript library for building user interfaces, developed by Facebook. It allows developers to create reusable UI components and efficiently update the DOM when data changes.",
        "react hooks": "React Hooks are functions that let you 'hook into' React state and lifecycle features from function components. The most common hooks are useState for managing state and useEffect for handling side effects.",
        "default": "I can help explain concepts related to the learning material. Please ask a specific question about the material you're studying."
    }
    
    # Simple keyword matching for demo purposes
    question_lower = request.question.lower()
    if "react" in question_lower and "what" in question_lower:
        answer = responses["what is react"]
    elif "hook" in question_lower:
        answer = responses["react hooks"]
    else:
        answer = responses["default"]
    
    return ExplainResponse(
        answer=answer,
        sources=["Introduction to React", "React Documentation"]
    )

@router.post("/generate-quiz", response_model=GenerateQuizResponse)
async def generate_quiz(request: GenerateQuizRequest):
    # In a real implementation, this would call a Supabase Edge Function
    # that interfaces with Gemini AI to generate quiz questions
    
    # Simulate AI-generated quiz
    sample_questions = [
        GeneratedQuestion(
            question_text="What is the primary purpose of React?",
            question_type="multiple_choice",
            points=5,
            answers=[
                {"text": "To build user interfaces", "is_correct": True},
                {"text": "To manage databases", "is_correct": False},
                {"text": "To style web pages", "is_correct": False},
                {"text": "To handle server requests", "is_correct": False}
            ]
        ),
        GeneratedQuestion(
            question_text="JSX stands for JavaScript XML.",
            question_type="true_false",
            points=3
        ),
        GeneratedQuestion(
            question_text="Explain the concept of virtual DOM in React.",
            question_type="written",
            points=10
        )
    ]
    
    # Return a subset based on requested number
    questions = sample_questions[:min(request.num_questions, len(sample_questions))]
    
    return GenerateQuizResponse(
        questions=questions,
        message=f"Generated {len(questions)} questions based on the material."
    )

@router.post("/rag-query", response_model=RagQueryResponse)
async def rag_query(request: RagQueryRequest):
    # In a real implementation, this would use RAG to retrieve relevant context
    # and enhance the query with that context before sending to Gemini AI
    
    # Simulate RAG-enhanced response
    response_map = {
        "react components": "Based on the learning materials, React components are the building blocks of a React application. They can be functional or class-based and can manage their own state.",
        "virtual dom": "The Virtual DOM is a programming concept where a virtual representation of the UI is kept in memory and synced with the real DOM by a library such as ReactDOM.",
        "default": "I've analyzed the relevant materials and can provide information on various topics. Please ask more specific questions for detailed explanations."
    }
    
    # Simple keyword matching for demo purposes
    query_lower = request.query.lower()
    if "component" in query_lower:
        response = response_map["react components"]
        context = ["Introduction to React - Components Section"]
    elif "virtual" in query_lower and "dom" in query_lower:
        response = response_map["virtual dom"]
        context = ["React Performance Optimization Guide"]
    else:
        response = response_map["default"]
        context = ["General Knowledge Base"]
    
    return RagQueryResponse(
        response=response,
        context_used=context
    )