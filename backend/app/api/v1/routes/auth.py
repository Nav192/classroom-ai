import sys
import os
from fastapi import APIRouter, HTTPException, Depends, status
from pydantic.main import BaseModel
from typing import Optional

# Add backend directory to Python path
backend_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
sys.path.append(backend_dir)

# Import Supabase client
from app.core.supabase_client import supabase_auth, supabase_db

router = APIRouter()

class LoginRequest(BaseModel):
    email: str
    password: str
    remember_me: Optional[bool] = False

class RegisterRequest(BaseModel):
    email: str
    password: str
    first_name: str
    last_name: str
    role: str = "student"

class LoginResponse(BaseModel):
    access_token: str
    token_type: str
    user: dict

class User(BaseModel):
    id: str
    email: str
    first_name: str
    last_name: str
    role: str

@router.post("/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    try:
        # Sign in with Supabase Auth
        auth_response = supabase_auth.sign_in_with_password({
            "email": request.email,
            "password": request.password
        })
        
        print(f"Supabase Auth Response: {auth_response}")
        if hasattr(auth_response, 'error') and auth_response.error:
            print(f"Supabase Auth Error: {auth_response.error.message}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail=auth_response.error.message,
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        # Directly access user and session from auth_response
        user = auth_response.user
        session = auth_response.session

        if not user or not session:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail='Authentication failed: User data or session not found after successful authentication',
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        # Prioritize role from user_metadata if available
        user_role = user.user_metadata.get('role') if user.user_metadata else None

        # Get additional user data from users table if role is not in metadata
        user_data = {}
        if not user_role:
            user_data_response = supabase_db.table("users").select("*").eq("id", str(user.id)).execute()
            if user_data_response.data:
                user_data = user_data_response.data[0]
                user_role = user_data.get("role")
            else:
                # If user data doesn't exist in users table, create it with default role
                user_data = {
                    "id": user.id,
                    "email": user.email,
                    "first_name": "",
                    "last_name": "",
                    "role": "student"
                }
                user_role = "student"
        else:
            # If role is in metadata, ensure user_data is populated for consistency
            # In a real app, you might fetch full user details here if needed
            user_data = {
                "id": user.id,
                "email": user.email,
                "first_name": user.user_metadata.get('first_name', ''),
                "last_name": user.user_metadata.get('last_name', ''),
                "role": user_role
            }

        return LoginResponse(
            access_token=session.access_token,
            token_type="bearer",
            user={
                "id": user.id,
                "email": user.email,
                "first_name": user_data.get("first_name", ""),
                "last_name": user_data.get("last_name", ""),
                "role": user_role
            }
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
            headers={"WWW-Authenticate": "Bearer"},
        )

@router.post("/logout")
async def logout():
    try:
        # Sign out from Supabase Auth
        response = supabase_auth.sign_out()
        
        if response.error:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=response.error.message
            )
        
        return {"message": "Successfully logged out"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.post("/register")
async def register(request: RegisterRequest):
    try:
        # Sign up with Supabase Auth
        auth_response = supabase_auth.sign_up({
            "email": request.email,
            "password": request.password,
            "options": {
                "data": {
                    "first_name": request.first_name,
                    "last_name": request.last_name,
                    "role": request.role
                }
            }
        })
        
        if not auth_response.user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail='Registration failed: User data not found',
            )
        # Insert user data into users table
        if auth_response.user:
            user_data = {
                "id": auth_response.user.id,
                "email": request.email,
                "first_name": request.first_name,
                "last_name": request.last_name,
                "role": request.role,
                "is_active": True
            }
            
            insert_response = supabase_db.table("users").insert(user_data).execute()
            
            if insert_response.error:
                # Log the error message
                print(f"Insert error: {insert_response.error.message}")
                # If we fail to insert into users table, we should delete the auth user
                supabase_db.auth.admin.delete_user(auth_response.user.id)
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=insert_response.error.message
                )
        
        return {
            "message": "User registered successfully",
            "user_id": auth_response.user.id if auth_response.user else None,
            "role": request.role
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.get("/me")
async def get_current_user():
    try:
        # Get current user from Supabase Auth
        user_response = supabase_auth.get_user()
        
        if not user_response.user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail='Failed to get user: User data not found',
            )
        user = user_response.user
        
        # Get additional user data from users table
        user_data_response = supabase_db.table("users").select("*").eq("id", user.id).execute()
        
        user_data = {}
        if user_data_response.data:
            user_data = user_data_response.data[0]
        
        return {
            "id": user.id,
            "email": user.email,
            "first_name": user_data.get("first_name", ""),
            "last_name": user_data.get("last_name", ""),
            "role": user_data.get("role", "student")
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e)
        )