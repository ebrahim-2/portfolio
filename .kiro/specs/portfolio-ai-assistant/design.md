# Design Document

## Overview

The Portfolio AI Assistant is an AI-powered chatbot that enables visitors to ask questions about the portfolio owner's projects, experience, and professional background. The system uses Retrieval-Augmented Generation (RAG) to provide accurate, context-aware responses based on portfolio content. Built with Vercel AI SDK, the assistant integrates seamlessly into the existing Next.js portfolio with a floating chat interface.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Portfolio Website                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Chat UI Component                        │  │
│  │  (Floating Button + Modal/Slide-in Panel)            │  │
│  └────────────────────┬─────────────────────────────────┘  │
│                       │                                      │
│                       │ HTTP/Streaming                       │
│                       ▼                                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Next.js API Route Handler                   │  │
│  │         (/api/chat - Server Component)               │  │
│  └────────────┬──────────────────┬──────────────────────┘  │
│               │                  │                          │
└───────────────┼──────────────────┼──────────────────────────┘
                │                  │
                │                  │
        ┌───────▼────────┐  ┌─────▼──────────┐
        │  Vercel AI SDK │  │  RAG Service   │
        │  (Streaming)   │  │  (Embeddings)  │
        └───────┬────────┘  └─────┬──────────┘
                │                  │
                │                  │
        ┌───────▼────────┐  ┌─────▼──────────┐
        │  OpenAI API    │  │  Vector Store  │
        │  (GPT-4)       │  │  (In-Memory/   │
        │                │  │   Vercel KV)   │
        └────────────────┘  └────────────────┘
```

### Technology Stack

- **Frontend:** React, TypeScript, Tailwind CSS
- **Backend:** Next.js 15 App Router (API Routes)
- **AI Framework:** Vercel AI SDK (`ai` package)
- **LLM Provider:** OpenAI (GPT-4 or GPT-3.5-turbo)
- **Embeddings:** OpenAI text-embedding-3-small
- **Vector Store:** Vercel KV (Redis) or in-memory fallback for development
- **Streaming:** Vercel AI SDK streaming responses

## Components and Interfaces

### 1. Chat UI Component (`ChatWidget.tsx`)

A client-side React component that provides the chat interface.

**Key Features:**

- Floating button (bottom-right corner) to open/close chat
- Modal or slide-in panel for chat interface
- Message list with user and AI messages
- Input field with send button
- Loading states and error handling
- Responsive design (mobile and desktop)
- Dark mode support

**Component Structure:**

```typescript
interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
}

interface ChatWidgetProps {
  initialMessages?: Message[]
}

// Main component
export function ChatWidget({ initialMessages = [] }: ChatWidgetProps)
```

**State Management:**

- `isOpen`: boolean for chat visibility
- `messages`: array of Message objects
- `input`: current user input
- `isLoading`: boolean for loading state
- Uses Vercel AI SDK's `useChat` hook for message handling

### 2. API Route Handler (`/api/chat/route.ts`)

Server-side API route that handles chat requests and streams responses.

**Responsibilities:**

- Receive user messages
- Retrieve relevant context using RAG
- Generate AI responses using Vercel AI SDK
- Stream responses back to client
- Handle errors and rate limiting

**Interface:**

```typescript
// POST /api/chat
interface ChatRequest {
  messages: Message[]
}

interface ChatResponse {
  // Streaming response using Vercel AI SDK
  // Returns a ReadableStream
}
```

### 3. RAG Service (`lib/rag/index.ts`)

Service for managing document embeddings and retrieval.

**Key Functions:**

```typescript
// Initialize and index portfolio content
export async function initializeRAG(): Promise<void>

// Retrieve relevant context for a query
export async function retrieveContext(
  query: string,
  topK?: number,
): Promise<string[]>

// Add or update documents in the vector store
export async function indexDocuments(documents: Document[]): Promise<void>

interface Document {
  id: string
  content: string
  metadata: {
    source: string // 'cv' | 'project' | 'about'
    title?: string
    projectSlug?: string
  }
}
```

### 4. Content Indexer (`lib/rag/indexer.ts`)

Utility for extracting and preparing portfolio content for indexing.

**Key Functions:**

```typescript
// Extract content from CV
export async function extractCVContent(): Promise<Document[]>

// Extract content from project MDX files
export async function extractProjectContent(): Promise<Document[]>

// Extract content from about page
export async function extractAboutContent(): Promise<Document[]>

// Combine all content sources
export async function getAllContent(): Promise<Document[]>
```

### 5. Vector Store Interface (`lib/rag/vectorStore.ts`)

Abstraction layer for vector storage operations.

**Interface:**

```typescript
export interface VectorStore {
  // Store embeddings with metadata
  upsert(vectors: Vector[]): Promise<void>

  // Query similar vectors
  query(
    queryVector: number[],
    topK: number
  ): Promise<ScoredVector[]>

  // Delete vectors
  delete(ids: string[]): Promise<void>
}

interface Vector {
  id: string
  values: number[]
  metadata: Record<string, any>
}

interface ScoredVector extends Vector {
  score: number
}

// Implementations
export class VercelKVVectorStore implements VectorStore
export class InMemoryVectorStore implements VectorStore
```

## Data Models

### Message Model

```typescript
interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
}
```

### Document Model

```typescript
interface Document {
  id: string
  content: string
  metadata: DocumentMetadata
}

interface DocumentMetadata {
  source: 'cv' | 'project' | 'about'
  title?: string
  projectSlug?: string
  dateCreated?: string
  technologies?: string[]
}
```

### Vector Model

```typescript
interface Vector {
  id: string
  values: number[] // Embedding vector
  metadata: {
    content: string
    source: string
    title?: string
    [key: string]: any
  }
}
```

### Chat Context

```typescript
interface ChatContext {
  query: string
  retrievedDocuments: Document[]
  systemPrompt: string
}
```

## Technical Implementation

### 1. RAG Pipeline

**Indexing Phase (Build Time or On-Demand):**

1. Extract content from all sources (CV, projects, about page)
2. Split content into chunks (500-1000 tokens each)
3. Generate embeddings using OpenAI text-embedding-3-small
4. Store embeddings in vector store with metadata
5. Cache for quick retrieval

**Retrieval Phase (Runtime):**

1. User submits a query
2. Generate embedding for the query
3. Perform similarity search in vector store
4. Retrieve top K most relevant documents (K=3-5)
5. Format retrieved content as context
6. Pass to LLM with system prompt

### 2. Prompt Engineering

**System Prompt Template:**

```typescript
const SYSTEM_PROMPT = `You are an AI assistant for Ebrahim Alkamesi's portfolio website. 
Your role is to help visitors learn about Ebrahim's professional experience, projects, 
and skills based on the provided context.

Guidelines:
- Answer questions accurately using only the provided context
- Be professional, friendly, and concise
- Highlight key achievements and technical details when relevant
- If you don't have enough information, acknowledge it politely
- Format responses with markdown for better readability
- When discussing projects, mention technologies, roles, and impact
- Redirect off-topic questions back to portfolio-related topics

Context:
{context}

Answer the user's question based on the context above.`
```

### 3. Streaming Implementation

Using Vercel AI SDK's streaming capabilities:

```typescript
import { OpenAIStream, StreamingTextResponse } from 'ai'
import { Configuration, OpenAIApi } from 'openai-edge'

export async function POST(req: Request) {
  const { messages } = await req.json()

  // Retrieve context
  const lastMessage = messages[messages.length - 1]
  const context = await retrieveContext(lastMessage.content)

  // Build prompt with context
  const systemMessage = {
    role: 'system',
    content: buildSystemPrompt(context),
  }

  // Call OpenAI with streaming
  const response = await openai.createChatCompletion({
    model: 'gpt-4',
    messages: [systemMessage, ...messages],
    stream: true,
  })

  // Return streaming response
  const stream = OpenAIStream(response)
  return new StreamingTextResponse(stream)
}
```

### 4. Vector Store Implementation

**Option A: Vercel KV (Production)**

```typescript
import { kv } from '@vercel/kv'

export class VercelKVVectorStore implements VectorStore {
  async upsert(vectors: Vector[]): Promise<void> {
    for (const vector of vectors) {
      await kv.hset(`vector:${vector.id}`, {
        values: JSON.stringify(vector.values),
        metadata: JSON.stringify(vector.metadata),
      })
    }
  }

  async query(queryVector: number[], topK: number): Promise<ScoredVector[]> {
    // Retrieve all vectors and compute similarity
    // Note: For production, consider using a dedicated vector DB
    const keys = await kv.keys('vector:*')
    const vectors = await Promise.all(keys.map((key) => kv.hgetall(key)))

    // Compute cosine similarity and sort
    const scored = vectors.map((v) => ({
      ...v,
      score: cosineSimilarity(queryVector, JSON.parse(v.values)),
    }))

    return scored.sort((a, b) => b.score - a.score).slice(0, topK)
  }
}
```

**Option B: In-Memory (Development)**

```typescript
export class InMemoryVectorStore implements VectorStore {
  private vectors: Map<string, Vector> = new Map()

  async upsert(vectors: Vector[]): Promise<void> {
    vectors.forEach((v) => this.vectors.set(v.id, v))
  }

  async query(queryVector: number[], topK: number): Promise<ScoredVector[]> {
    const scored = Array.from(this.vectors.values()).map((v) => ({
      ...v,
      score: cosineSimilarity(queryVector, v.values),
    }))

    return scored.sort((a, b) => b.score - a.score).slice(0, topK)
  }
}
```

### 5. Content Extraction

**CV Content Extraction:**

```typescript
export async function extractCVContent(): Promise<Document[]> {
  const cvPath = path.join(process.cwd(), 'cv.md')
  const content = await fs.readFile(cvPath, 'utf-8')

  // Parse CV sections
  const sections = parseCVSections(content)

  return sections.map((section, index) => ({
    id: `cv-${index}`,
    content: section.content,
    metadata: {
      source: 'cv',
      title: section.title,
    },
  }))
}
```

**Project Content Extraction:**

```typescript
export async function extractProjectContent(): Promise<Document[]> {
  const projectsDir = path.join(process.cwd(), 'src/app/projects')
  const projectFiles = await glob('*/page.mdx', { cwd: projectsDir })

  const documents: Document[] = []

  for (const file of projectFiles) {
    const filePath = path.join(projectsDir, file)
    const content = await fs.readFile(filePath, 'utf-8')
    const { data, content: mdxContent } = matter(content)

    // Extract project metadata
    const projectSlug = path.dirname(file)

    documents.push({
      id: `project-${projectSlug}`,
      content: `${data.title}\n\n${data.description}\n\n${mdxContent}`,
      metadata: {
        source: 'project',
        title: data.title,
        projectSlug,
        technologies: data.technologies,
      },
    })
  }

  return documents
}
```

## Error Handling

### Client-Side Error Handling

```typescript
// In ChatWidget component
const handleError = (error: Error) => {
  console.error('Chat error:', error)

  // Show user-friendly error message
  setMessages((prev) => [
    ...prev,
    {
      id: generateId(),
      role: 'assistant',
      content: 'Sorry, I encountered an error. Please try again.',
      timestamp: new Date(),
    },
  ])
}
```

### Server-Side Error Handling

```typescript
// In API route
export async function POST(req: Request) {
  try {
    // ... chat logic
  } catch (error) {
    console.error('API error:', error)

    return new Response(
      JSON.stringify({ error: 'Failed to process request' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    )
  }
}
```

### Rate Limiting

```typescript
import { Ratelimit } from '@upstash/ratelimit'
import { kv } from '@vercel/kv'

const ratelimit = new Ratelimit({
  redis: kv,
  limiter: Ratelimit.slidingWindow(10, '1 m'), // 10 requests per minute
})

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') ?? 'anonymous'
  const { success } = await ratelimit.limit(ip)

  if (!success) {
    return new Response('Too many requests', { status: 429 })
  }

  // ... continue with chat logic
}
```

## Testing Strategy

### Unit Tests

1. **RAG Service Tests**
   - Test document indexing
   - Test context retrieval
   - Test similarity calculations
   - Test vector store operations

2. **Content Extraction Tests**
   - Test CV parsing
   - Test project MDX parsing
   - Test content chunking

3. **Utility Function Tests**
   - Test cosine similarity
   - Test text chunking
   - Test prompt building

### Integration Tests

1. **API Route Tests**
   - Test chat endpoint with mock messages
   - Test streaming responses
   - Test error handling
   - Test rate limiting

2. **RAG Pipeline Tests**
   - Test end-to-end retrieval
   - Test context relevance
   - Test response quality

### Manual Testing

1. **UI/UX Testing**
   - Test chat widget on different screen sizes
   - Test dark mode compatibility
   - Test accessibility (keyboard navigation, screen readers)
   - Test loading states and animations

2. **Conversation Testing**
   - Test various question types
   - Test multi-turn conversations
   - Test edge cases (empty queries, very long queries)
   - Test off-topic questions

3. **Performance Testing**
   - Test response times
   - Test with multiple concurrent users
   - Test embedding generation time
   - Test vector search performance

## Performance Considerations

### Optimization Strategies

1. **Caching**
   - Cache embeddings to avoid regeneration
   - Cache frequently asked questions and responses
   - Use Next.js caching for static content

2. **Lazy Loading**
   - Load chat widget only when needed
   - Defer embedding generation until first use

3. **Chunking Strategy**
   - Optimal chunk size: 500-1000 tokens
   - Overlap between chunks: 50-100 tokens
   - Balance between context and precision

4. **Model Selection**
   - Use GPT-3.5-turbo for faster responses (optional)
   - Use text-embedding-3-small for cost-effective embeddings
   - Consider streaming for better perceived performance

## Security Considerations

1. **API Key Protection**
   - Store OpenAI API key in environment variables
   - Never expose keys in client-side code
   - Use server-side API routes only

2. **Rate Limiting**
   - Implement per-IP rate limiting
   - Consider session-based limits
   - Monitor for abuse patterns

3. **Input Validation**
   - Sanitize user input
   - Limit message length
   - Prevent injection attacks

4. **Content Safety**
   - Use OpenAI's moderation API
   - Filter inappropriate queries
   - Log suspicious activity

## Deployment Strategy

### Environment Variables

```env
OPENAI_API_KEY=sk-...
KV_URL=redis://...
KV_REST_API_URL=https://...
KV_REST_API_TOKEN=...
NEXT_PUBLIC_CHAT_ENABLED=true
```

### Build Process

1. Extract and index content during build
2. Generate embeddings for all documents
3. Store embeddings in vector store
4. Deploy to Vercel with environment variables

### Monitoring

1. Track API usage and costs
2. Monitor response times
3. Log errors and exceptions
4. Track user engagement metrics

## Future Enhancements

1. **Advanced Features**
   - Multi-language support
   - Voice input/output
   - Suggested questions
   - Conversation history persistence

2. **Improved RAG**
   - Hybrid search (keyword + semantic)
   - Re-ranking retrieved documents
   - Dynamic context window adjustment

3. **Analytics**
   - Track popular questions
   - Analyze conversation patterns
   - Improve responses based on feedback

4. **Integration**
   - Connect to contact form
   - Link to relevant project pages
   - Suggest related content
