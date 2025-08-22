# Educational Platform Backend

This is the backend API for the Educational Platform built with FastAPI.

## Features

- User authentication and management
- Material upload and management
- Quiz creation and management
- AI-powered learning assistance
- Integration with Supabase for database and authentication

## Tech Stack

- **Python** - Programming language
- **FastAPI** - Web framework
- **Supabase** - Database and authentication
- **Gemini AI** - Artificial intelligence services
- **RAG** - Retrieval-Augmented Generation for contextual AI responses

## Project Structure

```
backend/
├── app/
│   ├── api/
│   │   └── v1/
│   │       └── routes/
│   ├── core/
│   └── main.py
├── requirements.txt
└── README.md
```

## API Endpoints

### Authentication

- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout
- `POST /api/v1/auth/register` - User registration
- `GET /api/v1/auth/me` - Get current user info

### Users

- `GET /api/v1/users` - Get all users
- `GET /api/v1/users/{user_id}` - Get user by ID
- `POST /api/v1/users` - Create new user
- `PUT /api/v1/users/{user_id}` - Update user
- `DELETE /api/v1/users/{user_id}` - Delete user

### Materials

- `GET /api/v1/materials` - Get all materials
- `GET /api/v1/materials/{material_id}` - Get material by ID
- `GET /api/v1/materials/user/{user_id}` - Get materials by user
- `POST /api/v1/materials` - Create new material
- `PUT /api/v1/materials/{material_id}` - Update material
- `DELETE /api/v1/materials/{material_id}` - Delete material
- `POST /api/v1/materials/{material_id}/upload` - Upload material file

### Quizzes

- `GET /api/v1/quizzes` - Get all quizzes
- `GET /api/v1/quizzes/{quiz_id}` - Get quiz by ID
- `GET /api/v1/quizzes/material/{material_id}` - Get quizzes by material
- `POST /api/v1/quizzes` - Create new quiz
- `PUT /api/v1/quizzes/{quiz_id}` - Update quiz
- `DELETE /api/v1/quizzes/{quiz_id}` - Delete quiz
- `POST /api/v1/quizzes/{quiz_id}/submit` - Submit quiz answers
- `GET /api/v1/quizzes/{quiz_id}/results` - Get quiz results

### AI Services

- `POST /api/v1/ai/explain` - Get AI explanation for material
- `POST /api/v1/ai/generate-quiz` - Generate quiz from material
- `POST /api/v1/ai/rag-query` - Query with RAG enhancement

## Setup Instructions

1. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

2. Set up environment variables in `.env`:

   - `SUPABASE_URL` - Your Supabase project URL
   - `SUPABASE_KEY` - Your Supabase API key
   - `SECRET_KEY` - Your secret key for JWT tokens

3. Run the development server:

   ```bash
   uvicorn main:app --reload
   ```

4. Access the API documentation at `http://localhost:8000/docs`

## Supabase Integration

This backend integrates with Supabase for:

- Database operations (PostgreSQL)
- User authentication
- File storage
- Edge Functions for AI processing

## AI Features

The AI features are implemented through:

- **Gemini AI** - For natural language processing
- **RAG (Retrieval-Augmented Generation)** - For contextual responses
- **Supabase Edge Functions** - For serverless AI processing

## Development

To run the development server:

```bash
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`.

## Deployment

For production deployment, use a WSGI server like Gunicorn:

```bash
gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app
```
