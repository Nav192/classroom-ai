# Educational System Architecture

## System Overview

This educational system consists of four main layers that work together to provide a comprehensive learning platform:

1. **Frontend Layer** - User interface built with ReactJS, HTML, CSS, and JavaScript
2. **Backend Layer** - API layer built with Python and FastAPI
3. **Database Layer** - Supabase with PostgreSQL for data storage and Auth for authentication
4. **AI Layer** - Gemini AI with RAG (Retrieval-Augmented Generation) for enhanced responses

## Architecture Diagram

```mermaid
graph TD
    A[Frontend Layer<br/>ReactJS, HTML, CSS, JavaScript] --> B[Backend Layer<br/>Python FastAPI]
    B --> C[Database Layer<br/>Supabase PostgreSQL]
    B --> D[Supabase Auth]
    B --> E[Supabase Edge Functions]
    E --> F[AI Layer<br/>Gemini AI with RAG]

    subgraph Frontend
        A1[Login Component]
        A2[Material Upload Component]
        A3[Take Quiz Component]
        A4[Dashboard Components]
        A5[Quiz Display Component]
        A6[Material Explanation Component]
    end

    subgraph Backend
        B1[Learning Data Management]
        B2[AI Processing Module]
    end

    subgraph Database
        C1[Account Management]
        C2[Material and Quiz Data Storage]
    end

    subgraph AI
        F1[AI Learning Assistant]
        F2[Automatic Question Generation]
        F3[RAG Module]
    end

    A --> A1 & A2 & A3 & A4 & A5 & A6
    B --> B1 & B2
    C --> C1 & C2
    F --> F1 & F2 & F3
```

## Component Descriptions

### 1. Frontend Layer

- **Login Component**: Authentication interface for users
- **Material Upload Component**: Allows teachers to upload learning materials
- **Take Quiz Component**: Interface for students to take quizzes
- **Dashboard Components**: Navigation and information display for teachers, students, and admins
- **Quiz Display Component**: Presents quiz questions to students
- **Material Explanation Component**: Displays learning content to students

### 2. Backend Layer

- **Learning Data Management Module**: Handles storage and retrieval of material and quiz data
- **AI Processing Module**: Manages requests for AI services like quiz generation and material explanation

### 3. Database Layer (Supabase)

- **Account Management**: CRUD operations for user data (teachers and students)
- **User Authentication**: Login validation and access control via Supabase Auth
- **Storage of Material and Quiz Data**: Relational table structures in PostgreSQL

### 4. AI Layer (Gemini AI with RAG)

- **AI Learning Assistant**: Provides explanations of learning materials to students
- **Automatic Question Generation**: Creates questions based on material for teachers
- **RAG Module**: Retrieves supporting information from internal documents to enhance AI responses
