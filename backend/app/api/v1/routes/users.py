from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import uuid

router = APIRouter()

class User(BaseModel):
    id: Optional[str] = None
    email: str
    first_name: str
    last_name: str
    role: str
    is_active: Optional[bool] = True

class UserCreate(BaseModel):
    email: str
    first_name: str
    last_name: str
    role: str
    password: str

class UserUpdate(BaseModel):
    email: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    role: Optional[str] = None
    is_active: Optional[bool] = None

# In a real implementation, this would integrate with Supabase Database
# For now, we'll simulate with in-memory storage

users_db = [
    User(
        id="user1",
        email="teacher@example.com",
        first_name="John",
        last_name="Teacher",
        role="teacher",
        is_active=True
    ),
    User(
        id="user2",
        email="student@example.com",
        first_name="Jane",
        last_name="Student",
        role="student",
        is_active=True
    ),
    User(
        id="user3",
        email="admin@example.com",
        first_name="Admin",
        last_name="User",
        role="admin",
        is_active=True
    )
]

@router.get("/", response_model=List[User])
async def get_users():
    return users_db

@router.get("/{user_id}", response_model=User)
async def get_user(user_id: str):
    for user in users_db:
        if user.id == user_id:
            return user
    raise HTTPException(status_code=404, detail="User not found")

@router.post("/", response_model=User)
async def create_user(user: UserCreate):
    new_user = User(
        id=str(uuid.uuid4()),
        email=user.email,
        first_name=user.first_name,
        last_name=user.last_name,
        role=user.role,
        is_active=True
    )
    users_db.append(new_user)
    return new_user

@router.put("/{user_id}", response_model=User)
async def update_user(user_id: str, user_update: UserUpdate):
    for i, user in enumerate(users_db):
        if user.id == user_id:
            # Update only provided fields
            if user_update.email is not None:
                users_db[i].email = user_update.email
            if user_update.first_name is not None:
                users_db[i].first_name = user_update.first_name
            if user_update.last_name is not None:
                users_db[i].last_name = user_update.last_name
            if user_update.role is not None:
                users_db[i].role = user_update.role
            if user_update.is_active is not None:
                users_db[i].is_active = user_update.is_active
            return users_db[i]
    raise HTTPException(status_code=404, detail="User not found")

@router.delete("/{user_id}")
async def delete_user(user_id: str):
    for i, user in enumerate(users_db):
        if user.id == user_id:
            del users_db[i]
            return {"message": "User deleted successfully"}
    raise HTTPException(status_code=404, detail="User not found")