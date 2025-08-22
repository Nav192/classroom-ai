# Database Schema Design

## Technology Stack

- **Supabase**: Open-source backend platform
- **PostgreSQL**: Relational database management system
- **Supabase Auth**: Authentication and authorization service

## Database Schema Diagram

```mermaid
erDiagram
    USERS ||--o{ MATERIALS : creates
    USERS ||--o{ QUIZZES : creates
    USERS ||--o{ QUIZ_ATTEMPTS : takes
    MATERIALS ||--o{ QUIZZES : "generates"
    QUIZZES ||--o{ QUESTIONS : contains
    QUESTIONS ||--o{ ANSWERS : has
    QUIZ_ATTEMPTS ||--o{ ATTEMPT_ANSWERS : records
    USERS ||--o{ USER_ROLES : has
    ROLES ||--o{ USER_ROLES : assigned
    MATERIALS ||--o{ MATERIAL_TAGS : categorized
    TAGS ||--o{ MATERIAL_TAGS : "belongs to"

    USERS ||--o{ CLASSES : manages
    CLASSES ||--o{ CLASS_ENROLLMENTS : contains
    USERS ||--o{ CLASS_ENROLLMENTS : enrolls

    USERS {
        uuid id PK
        string email UK
        string password_hash
        string first_name
        string last_name
        string role
        timestamp created_at
        timestamp updated_at
        boolean is_active
    }

    CLASSES {
        uuid id PK
        uuid teacher_id FK
        string name
        string code UK
        text description
        timestamp created_at
        boolean is_archived
    }

    CLASS_ENROLLMENTS {
        uuid id PK
        uuid class_id FK
        uuid user_id FK
        timestamp enrolled_at
    }

    USER_ROLES {
        uuid id PK
        uuid user_id FK
        uuid role_id FK
        timestamp assigned_at
    }

    ROLES {
        uuid id PK
        string name
        string description
    }

    MATERIALS {
        uuid id PK
        uuid user_id FK
        string title
        text description
        string file_url
        string file_type
        int file_size
        timestamp created_at
        timestamp updated_at
        boolean is_public
    }

    MATERIAL_TAGS {
        uuid id PK
        uuid material_id FK
        uuid tag_id FK
    }

    TAGS {
        uuid id PK
        string name
        string description
    }

    QUIZZES {
        uuid id PK
        uuid user_id FK
        uuid material_id FK
        string title
        text description
        int time_limit
        timestamp created_at
        timestamp updated_at
        boolean is_active
    }

    QUESTIONS {
        uuid id PK
        uuid quiz_id FK
        string question_text
        string question_type
        int points
        int position
    }

    ANSWERS {
        uuid id PK
        uuid question_id FK
        string answer_text
        boolean is_correct
        string explanation
    }

    QUIZ_ATTEMPTS {
        uuid id PK
        uuid user_id FK
        uuid quiz_id FK
        timestamp started_at
        timestamp completed_at
        int score
        int total_points
        boolean is_completed
    }

    ATTEMPT_ANSWERS {
        uuid id PK
        uuid attempt_id FK
        uuid question_id FK
        uuid selected_answer_id FK
        text written_answer
        boolean is_correct
        timestamp answered_at
    }
```

## Table Descriptions

### 1. USERS Table

Stores user account information for teachers, students, and admins.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the user
- `email` (STRING, Unique): User's email address for login
- `password_hash` (STRING): Hashed password for authentication
- `first_name` (STRING): User's first name
- `last_name` (STRING): User's last name
- `role` (STRING): User's role (teacher, student, admin)
- `created_at` (TIMESTAMP): Account creation timestamp
- `updated_at` (TIMESTAMP): Last update timestamp
- `is_active` (BOOLEAN): Account status (active/inactive)

### 2. CLASSES Table

Stores information about classes created by teachers.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the class
- `teacher_id` (UUID, Foreign Key): References USERS.id (teacher who created the class)
- `name` (STRING): Name of the class (e.g., "Mathematics 101")
- `code` (STRING, Unique): Unique code for students to join the class
- `description` (TEXT): Description of the class
- `created_at` (TIMESTAMP): Class creation timestamp
- `is_archived` (BOOLEAN): Whether the class is archived (true/false)

### 3. CLASS_ENROLLMENTS Table

Manages the enrollment of students and teachers in classes.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the enrollment
- `class_id` (UUID, Foreign Key): References CLASSES.id
- `user_id` (UUID, Foreign Key): References USERS.id (student or teacher enrolled)
- `enrolled_at` (TIMESTAMP): When the user was enrolled in the class

### 4. USER_ROLES Table

Manages user role assignments for flexible permission management.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the role assignment
- `user_id` (UUID, Foreign Key): References USERS.id
- `role_id` (UUID, Foreign Key): References ROLES.id
- `assigned_at` (TIMESTAMP): When the role was assigned

### 5. ROLES Table

Defines system roles and their descriptions.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the role
- `name` (STRING): Role name (teacher, student, admin)
- `description` (STRING): Description of the role's permissions

### 6. MATERIALS Table

Stores learning materials uploaded by teachers.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the material
- `user_id` (UUID, Foreign Key): References USERS.id (creator)
- `title` (STRING): Title of the learning material
- `description` (TEXT): Detailed description of the material
- `file_url` (STRING): URL to the material file in storage
- `file_type` (STRING): MIME type of the file (PDF, DOC, etc.)
- `file_size` (INT): Size of the file in bytes
- `created_at` (TIMESTAMP): Upload timestamp
- `updated_at` (TIMESTAMP): Last update timestamp
- `is_public` (BOOLEAN): Whether the material is publicly accessible

### 7. MATERIAL_TAGS Table

Junction table for many-to-many relationship between materials and tags.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the relationship
- `material_id` (UUID, Foreign Key): References MATERIALS.id
- `tag_id` (UUID, Foreign Key): References TAGS.id

### 8. TAGS Table

Stores tags for categorizing learning materials.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the tag
- `name` (STRING): Tag name (e.g., "Mathematics", "Science")
- `description` (STRING): Description of the tag

### 9. QUIZZES Table

Stores quiz information created by teachers.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the quiz
- `user_id` (UUID, Foreign Key): References USERS.id (creator)
- `material_id` (UUID, Foreign Key): References MATERIALS.id
- `title` (STRING): Title of the quiz
- `description` (TEXT): Description of the quiz
- `time_limit` (INT): Time limit for the quiz in minutes
- `created_at` (TIMESTAMP): Creation timestamp
- `updated_at` (TIMESTAMP): Last update timestamp
- `is_active` (BOOLEAN): Whether the quiz is active

### 10. QUESTIONS Table

Stores questions for quizzes.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the question
- `quiz_id` (UUID, Foreign Key): References QUIZZES.id
- `question_text` (STRING): The question text
- `question_type` (STRING): Type of question (multiple_choice, true_false, written)
- `points` (INT): Points awarded for correct answer
- `position` (INT): Order of the question in the quiz

### 11. ANSWERS Table

Stores possible answers for questions.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the answer
- `question_id` (UUID, Foreign Key): References QUESTIONS.id
- `answer_text` (STRING): The answer text
- `is_correct` (BOOLEAN): Whether this is the correct answer
- `explanation` (STRING): Explanation for the answer

### 12. QUIZ_ATTEMPTS Table

Tracks student attempts at quizzes.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the attempt
- `user_id` (UUID, Foreign Key): References USERS.id (student)
- `quiz_id` (UUID, Foreign Key): References QUIZZES.id
- `started_at` (TIMESTAMP): When the attempt started
- `completed_at` (TIMESTAMP): When the attempt was completed
- `score` (INT): Score achieved in the attempt
- `total_points` (INT): Total possible points
- `is_completed` (BOOLEAN): Whether the attempt was completed

### 13. ATTEMPT_ANSWERS Table

Records answers given by students in quiz attempts.

**Columns:**

- `id` (UUID, Primary Key): Unique identifier for the answer record
- `attempt_id` (UUID, Foreign Key): References QUIZ_ATTEMPTS.id
- `question_id` (UUID, Foreign Key): References QUESTIONS.id
- `selected_answer_id` (UUID, Foreign Key): References ANSWERS.id (for multiple choice)
- `written_answer` (TEXT): Student's written answer (for written questions)
- `is_correct` (BOOLEAN): Whether the answer was correct
- `answered_at` (TIMESTAMP): When the answer was submitted

## Supabase Auth Integration

Supabase Auth will handle:

- User registration and authentication
- Email verification
- Password reset
- Session management
- Role-based access control

The USERS table will be linked to Supabase Auth through the user ID, which will be consistent across both systems.

## Storage Integration

Supabase Storage will be used for:

- Storing uploaded learning materials
- Organizing files by user and material type
- Managing file access permissions
- Providing secure URLs for file access

## Security Considerations

- Row Level Security (RLS) policies for data access control
- Secure password hashing
- Encrypted connections to the database
- Regular backups and disaster recovery
- Audit logging for sensitive operations
