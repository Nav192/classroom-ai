import sys
import os
from fastapi import APIRouter, HTTPException, Depends, status
from pydantic import BaseModel
from typing import List, Optional
import uuid
import random
import string

# Add backend directory to Python path
backend_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
sys.path.append(backend_dir)

from app.core.supabase_client import supabase_db
from app.api.v1.routes.auth import get_current_user, User

router = APIRouter()

class ClassCreateRequest(BaseModel):
    name: str
    description: Optional[str] = None

class ClassUpdateRequest(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    is_archived: Optional[bool] = None

class ClassResponse(BaseModel):
    id: str
    teacher_id: str
    name: str
    code: str
    description: Optional[str]
    created_at: str
    is_archived: bool

def generate_class_code(length: int = 8):
    """Generates a unique alphanumeric class code."""
    characters = string.ascii_uppercase + string.digits
    while True:
        code = ''.join(random.choice(characters) for i in range(length))
        # Check if code already exists in the database
        response = supabase_db.table("classes").select("id").eq("code", code).execute()
        if not response.data:
            return code

@router.post("/classes", response_model=ClassResponse, status_code=status.HTTP_201_CREATED)
async def create_class(
    request: ClassCreateRequest,
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "admin" and current_user.role != "teacher":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins and teachers can create classes"
        )

    class_code = generate_class_code()
    
    new_class = {
        "teacher_id": current_user.id,
        "name": request.name,
        "code": class_code,
        "description": request.description,
        "is_archived": False
    }

    try:
        response = supabase_db.table("classes").insert(new_class).execute()
        if response.data:
            return ClassResponse(**response.data[0])
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create class"
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.get("/classes", response_model=List[ClassResponse])
async def get_classes(current_user: User = Depends(get_current_user)):
    try:
        if current_user.role == "admin":
            response = supabase_db.table("classes").select("*").execute()
        elif current_user.role == "teacher":
            response = supabase_db.table("classes").select("*").eq("teacher_id", current_user.id).execute()
        elif current_user.role == "student":
            # Students can see classes they are enrolled in
            enrollments_response = supabase_db.table("class_enrollments").select("class_id").eq("user_id", current_user.id).execute()
            enrolled_class_ids = [e["class_id"] for e in enrollments_response.data]
            response = supabase_db.table("classes").select("*").in_("id", enrolled_class_ids).execute()
        else:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Unauthorized to view classes"
            )

        if response.data:
            return [ClassResponse(**c) for c in response.data]
        return []
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.get("/classes/{class_id}", response_model=ClassResponse)
async def get_class_by_id(class_id: str, current_user: User = Depends(get_current_user)):
    try:
        response = supabase_db.table("classes").select("*").eq("id", class_id).execute()
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Class not found"
            )
        
        class_data = response.data[0]
        
        # Authorization check
        if current_user.role == "admin":
            pass
        elif current_user.role == "teacher":
            if class_data["teacher_id"] != current_user.id:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Not authorized to view this class"
                )
        elif current_user.role == "student":
            enrollment_response = supabase_db.table("class_enrollments").select("id").eq("class_id", class_id).eq("user_id", current_user.id).execute()
            if not enrollment_response.data:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Not enrolled in this class"
                )
        else:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Unauthorized to view this class"
            )

        return ClassResponse(**class_data)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.put("/classes/{class_id}", response_model=ClassResponse)
async def update_class(
    class_id: str,
    request: ClassUpdateRequest,
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "admin" and current_user.role != "teacher":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins and teachers can update classes"
        )

    try:
        # Fetch the class to check ownership for teachers
        existing_class_response = supabase_db.table("classes").select("teacher_id").eq("id", class_id).execute()
        if not existing_class_response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Class not found"
            )
        
        existing_class = existing_class_response.data[0]

        if current_user.role == "teacher" and existing_class["teacher_id"] != current_user.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Teachers can only update their own classes"
            )

        update_data = request.dict(exclude_unset=True)
        response = supabase_db.table("classes").update(update_data).eq("id", class_id).execute()

        if response.data:
            return ClassResponse(**response.data[0])
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update class"
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.delete("/classes/{class_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_class(class_id: str, current_user: User = Depends(get_current_user)):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins can delete classes"
        )

    try:
        # First, delete all enrollments associated with the class
        supabase_db.table("class_enrollments").delete().eq("class_id", class_id).execute()
        
        # Then, delete the class itself
        response = supabase_db.table("classes").delete().eq("id", class_id).execute()
        
        if response.data:
            return {"message": "Class and associated enrollments deleted successfully"}
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to delete class"
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.post("/classes/{class_id}/archive", response_model=ClassResponse)
async def archive_class(class_id: str, current_user: User = Depends(get_current_user)):
    if current_user.role != "admin" and current_user.role != "teacher":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins and teachers can archive classes"
        )

    try:
        # Fetch the class to check ownership for teachers
        existing_class_response = supabase_db.table("classes").select("teacher_id").eq("id", class_id).execute()
        if not existing_class_response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Class not found"
            )
        
        existing_class = existing_class_response.data[0]

        if current_user.role == "teacher" and existing_class["teacher_id"] != current_user.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Teachers can only archive their own classes"
            )

        response = supabase_db.table("classes").update({"is_archived": True}).eq("id", class_id).execute()
        if response.data:
            return ClassResponse(**response.data[0])
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to archive class"
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.post("/classes/{class_id}/unarchive", response_model=ClassResponse)
async def unarchive_class(class_id: str, current_user: User = Depends(get_current_user)):
    if current_user.role != "admin" and current_user.role != "teacher":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins and teachers can unarchive classes"
        )

    try:
        # Fetch the class to check ownership for teachers
        existing_class_response = supabase_db.table("classes").select("teacher_id").eq("id", class_id).execute()
        if not existing_class_response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Class not found"
            )
        
        existing_class = existing_class_response.data[0]

        if current_user.role == "teacher" and existing_class["teacher_id"] != current_user.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Teachers can only unarchive their own classes"
            )

        response = supabase_db.table("classes").update({"is_archived": False}).eq("id", class_id).execute()
        if response.data:
            return ClassResponse(**response.data[0])
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to unarchive class"
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )