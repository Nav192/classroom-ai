from fastapi import APIRouter, HTTPException, UploadFile, File
from pydantic import BaseModel
from typing import List, Optional
import uuid
from datetime import datetime

router = APIRouter()

class Material(BaseModel):
    id: Optional[str] = None
    user_id: str
    title: str
    description: Optional[str] = None
    file_url: Optional[str] = None
    file_type: Optional[str] = None
    file_size: Optional[int] = None
    subject: str
    is_public: Optional[bool] = False
    created_at: Optional[str] = None
    updated_at: Optional[str] = None

class MaterialCreate(BaseModel):
    user_id: str
    title: str
    description: Optional[str] = None
    subject: str
    is_public: Optional[bool] = False

class MaterialUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    subject: Optional[str] = None
    is_public: Optional[bool] = None

# In a real implementation, this would integrate with Supabase Database and Storage
# For now, we'll simulate with in-memory storage

materials_db = [
    Material(
        id="mat1",
        user_id="user1",
        title="Introduction to React",
        description="Learn the basics of React library",
        file_url="https://example.com/react-intro.pdf",
        file_type="application/pdf",
        file_size=1024000,
        subject="Web Development",
        is_public=True,
        created_at="2023-05-15T10:30:00Z",
        updated_at="2023-05-15T10:30:00Z"
    ),
    Material(
        id="mat2",
        user_id="user1",
        title="Advanced JavaScript Concepts",
        description="Deep dive into JavaScript features",
        file_url="https://example.com/js-advanced.pdf",
        file_type="application/pdf",
        file_size=2048000,
        subject="Programming",
        is_public=True,
        created_at="2023-05-10T14:20:00Z",
        updated_at="2023-05-10T14:20:00Z"
    )
]

@router.get("/", response_model=List[Material])
async def get_materials():
    return materials_db

@router.get("/{material_id}", response_model=Material)
async def get_material(material_id: str):
    for material in materials_db:
        if material.id == material_id:
            return material
    raise HTTPException(status_code=404, detail="Material not found")

@router.get("/user/{user_id}", response_model=List[Material])
async def get_materials_by_user(user_id: str):
    user_materials = [mat for mat in materials_db if mat.user_id == user_id]
    return user_materials

@router.post("/", response_model=Material)
async def create_material(material: MaterialCreate):
    new_material = Material(
        id=str(uuid.uuid4()),
        user_id=material.user_id,
        title=material.title,
        description=material.description,
        subject=material.subject,
        is_public=material.is_public,
        created_at=datetime.utcnow().isoformat() + "Z",
        updated_at=datetime.utcnow().isoformat() + "Z"
    )
    materials_db.append(new_material)
    return new_material

@router.put("/{material_id}", response_model=Material)
async def update_material(material_id: str, material_update: MaterialUpdate):
    for i, material in enumerate(materials_db):
        if material.id == material_id:
            # Update only provided fields
            if material_update.title is not None:
                materials_db[i].title = material_update.title
            if material_update.description is not None:
                materials_db[i].description = material_update.description
            if material_update.subject is not None:
                materials_db[i].subject = material_update.subject
            if material_update.is_public is not None:
                materials_db[i].is_public = material_update.is_public
            materials_db[i].updated_at = datetime.utcnow().isoformat() + "Z"
            return materials_db[i]
    raise HTTPException(status_code=404, detail="Material not found")

@router.delete("/{material_id}")
async def delete_material(material_id: str):
    for i, material in enumerate(materials_db):
        if material.id == material_id:
            del materials_db[i]
            return {"message": "Material deleted successfully"}
    raise HTTPException(status_code=404, detail="Material not found")

@router.post("/{material_id}/upload")
async def upload_material_file(material_id: str, file: UploadFile = File(...)):
    # In a real implementation, this would upload to Supabase Storage
    # For now, we'll just simulate the upload
    for i, material in enumerate(materials_db):
        if material.id == material_id:
            materials_db[i].file_url = f"https://example.com/uploads/{file.filename}"
            materials_db[i].file_type = file.content_type
            # Simulate file size
            materials_db[i].file_size = 1024000
            materials_db[i].updated_at = datetime.utcnow().isoformat() + "Z"
            return {"message": "File uploaded successfully", "file_url": materials_db[i].file_url}
    raise HTTPException(status_code=404, detail="Material not found")