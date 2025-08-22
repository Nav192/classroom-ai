# AI Architecture with RAG Integration

## Technology Stack

- **Gemini AI**: Google's artificial intelligence platform
- **Supabase Edge Functions**: Serverless functions for AI processing
- **RAG (Retrieval-Augmented Generation)**: Technique for enhancing AI responses with contextual information
- **Python**: For implementing RAG components in Edge Functions

## AI System Overview

The AI system enhances the educational experience by providing:

1. **AI Learning Assistant**: Explains learning materials to students
2. **Automatic Question Generation**: Creates quiz questions for teachers
3. **Contextual Enhancement**: Uses RAG to make responses more relevant

## RAG (Retrieval-Augmented Generation) Architecture

```mermaid
graph TD
    A[User Request] --> B[Edge Function]
    B --> C[Context Retrieval]
    C --> D[Supabase Database]
    C --> E[Material Storage]
    B --> F[RAG Processing]
    F --> G[Gemini AI API]
    G --> H[Enhanced Response]
    H --> I[User]

    subgraph RAG_Process
        C
        F
    end

    subgraph Data_Sources
        D
        E
    end
```

## AI Components

### 1. AI Learning Assistant

**Purpose**: Provide detailed explanations of learning materials to students

**Features**:

- Natural language understanding of student questions
- Context-aware responses based on specific materials
- Integration with RAG for curriculum-specific answers
- Multi-modal support (text, potentially images in the future)

**Workflow**:

1. Student submits a question about learning material
2. Edge Function retrieves relevant context from database
3. RAG module enhances the query with contextual information
4. Gemini AI processes the enhanced query
5. Response is formatted and returned to student

### 2. Automatic Question Generation

**Purpose**: Generate quiz questions based on learning materials for teachers

**Features**:

- Multiple question types (multiple choice, true/false, written)
- Difficulty level customization
- Alignment with learning objectives
- RAG-enhanced context for curriculum-specific questions

**Workflow**:

1. Teacher requests questions for a specific material
2. Edge Function retrieves material content and context
3. RAG module enhances the generation prompt with curriculum data
4. Gemini AI generates questions based on enhanced prompt
5. Questions are formatted and returned to teacher

### 3. RAG Module

**Purpose**: Enhance AI responses with relevant contextual information

**Components**:

- **Context Retriever**: Queries Supabase for relevant information
- **Embedding Generator**: Creates vector representations of content
- **Similarity Matcher**: Finds relevant documents based on embeddings
- **Context Assembler**: Combines retrieved information into coherent context

**Process**:

1. Receive AI request with initial query
2. Generate embedding for the query
3. Search for similar content in the database
4. Retrieve relevant documents/materials
5. Assemble context with retrieved information
6. Enhance original query with contextual information
7. Send enhanced query to Gemini AI

## Supabase Edge Functions Implementation

### Function Structure

```
edge_functions/
├── ai/
│   ├── explain_material.js
│   ├── generate_quiz.js
│   ├── rag/
│   │   ├── context_retriever.js
│   │   ├── embedding_generator.js
│   │   └── similarity_matcher.js
│   └── utils/
│       └── gemini_client.js
├── package.json
└── supabase.functions.toml
```

### Key Functions

#### 1. explain_material Function

**Trigger**: API call to `/explain` endpoint
**Process**:

1. Receive material ID and student question
2. Retrieve material content from Supabase Storage
3. Use RAG to enhance question with material context
4. Call Gemini AI with enhanced query
5. Return formatted explanation to frontend

#### 2. generate_quiz Function

**Trigger**: API call to `/generate-quiz` endpoint
**Process**:

1. Receive material ID and quiz parameters
2. Retrieve material content and learning objectives
3. Use RAG to enhance generation with curriculum context
4. Call Gemini AI to generate questions
5. Format and return quiz questions to frontend

#### 3. Context Retriever Module

**Purpose**: Find relevant information for RAG enhancement
**Process**:

1. Analyze incoming query for key terms
2. Search Supabase database for related materials
3. Retrieve metadata and content snippets
4. Rank results by relevance
5. Return top relevant documents

## Data Flow for AI Interactions

### Student Asking for Material Explanation

```mermaid
sequenceDiagram
    Student->>Frontend: Ask question about material
    Frontend->>Backend: POST /api/v1/ai/explain
    Backend->>Edge Function: Call explain_material function
    Edge Function->>Supabase: Retrieve material content
    Edge Function->>RAG Module: Enhance query with context
    RAG Module->>Gemini AI: Send enhanced query
    Gemini AI->>RAG Module: Return AI response
    RAG Module->>Edge Function: Process response
    Edge Function->>Backend: Return explanation
    Backend->>Frontend: Send explanation
    Frontend->>Student: Display explanation
```

### Teacher Generating Quiz Questions

```mermaid
sequenceDiagram
    Teacher->>Frontend: Request quiz generation
    Frontend->>Backend: POST /api/v1/ai/generate-quiz
    Backend->>Edge Function: Call generate_quiz function
    Edge Function->>Supabase: Retrieve material content
    Edge Function->>RAG Module: Enhance generation with context
    RAG Module->>Gemini AI: Send enhanced generation prompt
    Gemini AI->>RAG Module: Return generated questions
    RAG Module->>Edge Function: Process questions
    Edge Function->>Backend: Return formatted questions
    Backend->>Frontend: Send questions
    Frontend->>Teacher: Display quiz questions
```

## Security Considerations

- API key management for Gemini AI
- Rate limiting for AI requests
- Input sanitization to prevent prompt injection
- Access control for AI features (students vs teachers)
- Logging and monitoring of AI interactions
- Data privacy compliance for student information

## Performance Optimization

- Caching of frequently requested explanations
- Asynchronous processing for long-running AI operations
- Pre-computation of embeddings for faster similarity search
- Batch processing of multiple questions
- Efficient database indexing for context retrieval

## Monitoring and Analytics

- Tracking of AI usage patterns
- Quality assessment of AI responses
- Performance metrics for response times
- Error rate monitoring
- User satisfaction feedback collection

## Future Enhancements

- Integration with additional AI models
- Multi-language support
- Voice-based interactions
- Personalized learning path recommendations
- Automated content summarization
- Interactive learning simulations
