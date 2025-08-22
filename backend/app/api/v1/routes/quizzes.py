from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import uuid
from datetime import datetime

router = APIRouter()

class Answer(BaseModel):
    id: Optional[str] = None
    text: str
    is_correct: bool
    explanation: Optional[str] = None

class Question(BaseModel):
    id: Optional[str] = None
    question_text: str
    question_type: str  # multiple_choice, true_false, written
    points: int
    position: int
    answers: Optional[List[Answer]] = None

class Quiz(BaseModel):
    id: Optional[str] = None
    user_id: str
    material_id: str
    title: str
    description: Optional[str] = None
    time_limit: Optional[int] = None  # in seconds
    questions: Optional[List[Question]] = None
    is_active: Optional[bool] = True
    created_at: Optional[str] = None
    updated_at: Optional[str] = None

class QuizCreate(BaseModel):
    user_id: str
    material_id: str
    title: str
    description: Optional[str] = None
    time_limit: Optional[int] = None
    is_active: Optional[bool] = True

class QuizUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    time_limit: Optional[int] = None
    is_active: Optional[bool] = None

class QuizAttempt(BaseModel):
    id: Optional[str] = None
    user_id: str
    quiz_id: str
    started_at: str
    completed_at: Optional[str] = None
    score: Optional[int] = None
    total_points: Optional[int] = None
    is_completed: Optional[bool] = False

class AttemptAnswer(BaseModel):
    id: Optional[str] = None
    attempt_id: str
    question_id: str
    selected_answer_id: Optional[str] = None
    written_answer: Optional[str] = None
    is_correct: Optional[bool] = None
    answered_at: str

# In a real implementation, this would integrate with Supabase Database
# For now, we'll simulate with in-memory storage

quizzes_db = [
    Quiz(
        id="quiz1",
        user_id="user1",
        material_id="mat1",
        title="React Fundamentals Quiz",
        description="Test your knowledge of React basics",
        time_limit=1800,
        questions=[
            Question(
                id="q1",
                question_text="What is React?",
                question_type="multiple_choice",
                points=5,
                position=1,
                answers=[
                    Answer(id="a1", text="A JavaScript library for building user interfaces", is_correct=True),
                    Answer(id="a2", text="A CSS framework", is_correct=False),
                    Answer(id="a3", text="A database management system", is_correct=False),
                    Answer(id="a4", text="A programming language", is_correct=False)
                ]
            ),
            Question(
                id="q2",
                question_text="Which hook is used for managing state in functional components?",
                question_type="multiple_choice",
                points=5,
                position=2,
                answers=[
                    Answer(id="a5", text="useEffect", is_correct=False),
                    Answer(id="a6", text="useState", is_correct=True),
                    Answer(id="a7", text="useContext", is_correct=False),
                    Answer(id="a8", text="useReducer", is_correct=False)
                ]
            )
        ],
        is_active=True,
        created_at="2023-05-16T10:00:00Z",
        updated_at="2023-05-16T10:00:00Z"
    )
]

quiz_attempts_db = []
attempt_answers_db = []

@router.get("/", response_model=List[Quiz])
async def get_quizzes():
    return quizzes_db

@router.get("/{quiz_id}", response_model=Quiz)
async def get_quiz(quiz_id: str):
    for quiz in quizzes_db:
        if quiz.id == quiz_id:
            return quiz
    raise HTTPException(status_code=404, detail="Quiz not found")

@router.get("/material/{material_id}", response_model=List[Quiz])
async def get_quizzes_by_material(material_id: str):
    material_quizzes = [quiz for quiz in quizzes_db if quiz.material_id == material_id]
    return material_quizzes

@router.post("/", response_model=Quiz)
async def create_quiz(quiz: QuizCreate):
    new_quiz = Quiz(
        id=str(uuid.uuid4()),
        user_id=quiz.user_id,
        material_id=quiz.material_id,
        title=quiz.title,
        description=quiz.description,
        time_limit=quiz.time_limit,
        is_active=quiz.is_active,
        created_at=datetime.utcnow().isoformat() + "Z",
        updated_at=datetime.utcnow().isoformat() + "Z"
    )
    quizzes_db.append(new_quiz)
    return new_quiz

@router.put("/{quiz_id}", response_model=Quiz)
async def update_quiz(quiz_id: str, quiz_update: QuizUpdate):
    for i, quiz in enumerate(quizzes_db):
        if quiz.id == quiz_id:
            # Update only provided fields
            if quiz_update.title is not None:
                quizzes_db[i].title = quiz_update.title
            if quiz_update.description is not None:
                quizzes_db[i].description = quiz_update.description
            if quiz_update.time_limit is not None:
                quizzes_db[i].time_limit = quiz_update.time_limit
            if quiz_update.is_active is not None:
                quizzes_db[i].is_active = quiz_update.is_active
            quizzes_db[i].updated_at = datetime.utcnow().isoformat() + "Z"
            return quizzes_db[i]
    raise HTTPException(status_code=404, detail="Quiz not found")

@router.delete("/{quiz_id}")
async def delete_quiz(quiz_id: str):
    for i, quiz in enumerate(quizzes_db):
        if quiz.id == quiz_id:
            del quizzes_db[i]
            return {"message": "Quiz deleted successfully"}
    raise HTTPException(status_code=404, detail="Quiz not found")

@router.post("/{quiz_id}/submit")
async def submit_quiz(quiz_id: str, answers: List[AttemptAnswer]):
    # Find the quiz
    quiz = None
    for q in quizzes_db:
        if q.id == quiz_id:
            quiz = q
            break
    
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")
    
    # Create a new quiz attempt
    attempt = QuizAttempt(
        id=str(uuid.uuid4()),
        user_id="user2",  # In a real app, this would come from the authenticated user
        quiz_id=quiz_id,
        started_at=datetime.utcnow().isoformat() + "Z",
        completed_at=datetime.utcnow().isoformat() + "Z",
        is_completed=True
    )
    
    quiz_attempts_db.append(attempt)
    
    # Process answers and calculate score
    total_points = 0
    earned_points = 0
    
    for question in quiz.questions or []:
        total_points += question.points
        
        # Find the answer for this question
        for answer in answers:
            if answer.question_id == question.id:
                # In a real implementation, you would check if the answer is correct
                # For now, we'll simulate scoring
                earned_points += question.points // 2  # Simulate partial credit
    
    attempt.score = earned_points
    attempt.total_points = total_points
    
    # Save the answers
    for answer in answers:
        answer.id = str(uuid.uuid4())
        answer.attempt_id = attempt.id
        answer.answered_at = datetime.utcnow().isoformat() + "Z"
        attempt_answers_db.append(answer)
    
    return {
        "attempt_id": attempt.id,
        "score": earned_points,
        "total_points": total_points,
        "percentage": round((earned_points / total_points) * 100, 2) if total_points > 0 else 0
    }

@router.get("/{quiz_id}/results")
async def get_quiz_results(quiz_id: str):
    # Find the quiz
    quiz = None
    for q in quizzes_db:
        if q.id == quiz_id:
            quiz = q
            break
    
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")
    
    # Get attempts for this quiz
    attempts = [attempt for attempt in quiz_attempts_db if attempt.quiz_id == quiz_id]
    
    return {
        "quiz_id": quiz_id,
        "quiz_title": quiz.title,
        "total_attempts": len(attempts),
        "attempts": attempts
    }