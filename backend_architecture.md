# Backend Architecture

## Technology Stack

- **Python**: Primary programming language
- **FastAPI**: Web framework for building REST APIs
- **Supabase**: Database and authentication services
- **Edge Functions**: Serverless functions for AI processing

## Project Structure

```
backend/
├── app/
│   ├── api/
│   │   ├── v1/
│   │   │   ├── routes/
│   │   │   │   ├── auth.py
│   │   │   │   ├── users.py
│   │   │   │   ├── materials.py
│   │   │   │   ├── quizzes.py
│   │   │   │   └── ai.py
│   │   │   ├── models/
│   │   │   │   ├── user.py
│   │   │   │   ├── material.py
│   │   │   │   ├── quiz.py
│   │   │   │   └── ai.py
│   │   │   └── api.py
│   │   └── deps.py
│   ├── core/
│   │   ├── config.py
│   │   ├── database.py
│   │   └── security.py
│   ├── models/
│   │   ├── user.py
│   │   ├── material.py
│   │   ├── quiz.py
│   │   └── ai.py
│   ├── schemas/
│   │   ├── user.py
│   │   ├── material.py
│   │   ├── quiz.py
│   │   └── ai.py
│   ├── services/
│   │   ├── user_service.py
│   │   ├── material_service.py
│   │   ├── quiz_service.py
│   │   └── ai_service.py
│   ├── utils/
│   │   ├── rag.py
│   │   └── helpers.py
│   └── main.py
├── tests/
│   ├── test_auth.py
│   ├── test_users.py
│   ├── test_materials.py
│   └── test_quizzes.py
├── requirements.txt
├── README.md
└── .env
```

## API Endpoints

### Authentication Endpoints

```
POST   /api/v1/auth/login          # User login
POST   /api/v1/auth/logout         # User logout
POST   /api/v1/auth/register       # User registration
GET    /api/v1/auth/me             # Get current user info
PUT    /api/v1/auth/me             # Update current user info
```

### User Management Endpoints

```
GET    /api/v1/users               # Get all users (admin only)
GET    /api/v1/users/{user_id}     # Get user by ID (admin only)
PUT    /api/v1/users/{user_id}     # Update user (admin only)
DELETE /api/v1/users/{user_id}     # Delete user (admin only)
```

### Material Management Endpoints

```
GET    /api/v1/materials           # Get all materials
GET    /api/v1/materials/{id}      # Get material by ID
POST   /api/v1/materials           # Create new material (teacher only)
PUT    /api/v1/materials/{id}      # Update material (teacher only)
DELETE /api/v1/materials/{id}      # Delete material (teacher only)
GET    /api/v1/materials/user/{user_id}  # Get materials by user
```

### Quiz Management Endpoints

```
GET    /api/v1/quizzes             # Get all quizzes
GET    /api/v1/quizzes/{id}        # Get quiz by ID
POST   /api/v1/quizzes             # Create new quiz (teacher only)
PUT    /api/v1/quizzes/{id}        # Update quiz (teacher only)
DELETE /api/v1/quizzes/{id}        # Delete quiz (teacher only)
GET    /api/v1/quizzes/material/{material_id}  # Get quizzes by material
POST   /api/v1/quizzes/{id}/submit # Submit quiz answers (student)
GET    /api/v1/quizzes/{id}/results # Get quiz results
```

### AI Service Endpoints

```
POST   /api/v1/ai/explain          # Get AI explanation for material
POST   /api/v1/ai/generate-quiz    # Generate quiz from material (teacher only)
POST   /api/v1/ai/rag-query        # Query with RAG enhancement
```

## Core Modules

### 1. Authentication Module

- Integration with Supabase Auth
- JWT token management
- Role-based access control
- Session management

### 2. User Management Module

- CRUD operations for users
- Role assignment (teacher, student, admin)
- User profile management
- Account status management

### 3. Material Management Module

- CRUD operations for learning materials
- File upload and storage integration with Supabase
- Metadata management
- Search and filtering capabilities

### 4. Quiz Management Module

- CRUD operations for quizzes
- Question and answer management
- Quiz attempt tracking
- Result calculation and storage

### 5. AI Service Module

- Integration with Gemini AI through Edge Functions
- RAG (Retrieval-Augmented Generation) implementation
- Context enhancement for AI responses
- Request/response processing

## Security Considerations

- JWT-based authentication
- Role-based access control (RBAC)
- Input validation and sanitization
- Rate limiting for API endpoints
- Secure headers implementation
- CORS configuration

## Database Integration

- Supabase PostgreSQL connection
- SQLAlchemy ORM for database operations
- Connection pooling
- Transaction management

## Error Handling

- Custom exception handlers
- Consistent error response format
- Logging of errors and exceptions
- Graceful degradation for non-critical failures

## Logging and Monitoring

- Structured logging
- Request/response logging
- Performance monitoring
- Error tracking integration

## Testing Strategy

- Unit tests for individual functions
- Integration tests for API endpoints
- Mocking of external services
- Test coverage reporting
