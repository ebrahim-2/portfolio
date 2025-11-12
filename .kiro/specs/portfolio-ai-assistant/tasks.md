# Implementation Plan

- [ ] 1. Set up project dependencies and configuration
  - Install Vercel AI SDK (`ai` package) and OpenAI SDK
  - Install vector store dependencies (@upstash/ratelimit, @vercel/kv)
  - Create environment variables configuration file
  - Add TypeScript types for AI SDK and chat interfaces
  - _Requirements: 6.2, 7.2_

- [ ] 2. Implement RAG service core functionality
  - _Requirements: 2.1, 2.2, 2.3_

- [ ] 2.1 Create vector store interface and implementations
  - Define VectorStore interface with upsert, query, and delete methods
  - Implement InMemoryVectorStore for development
  - Implement VercelKVVectorStore for production
  - Add cosine similarity utility function
  - _Requirements: 2.1, 2.5_

- [ ] 2.2 Build content extraction utilities
  - Create extractCVContent function to parse cv.md
  - Create extractProjectContent function to parse project MDX files
  - Create getAllContent function to combine all sources
  - Implement text chunking utility (500-1000 tokens with overlap)
  - _Requirements: 2.1, 2.2_

- [ ] 2.3 Implement RAG indexing and retrieval
  - Create initializeRAG function to index all content
  - Implement retrieveContext function for similarity search
  - Add embedding generation using OpenAI text-embedding-3-small
  - Create indexDocuments function for updating vector store
  - _Requirements: 2.1, 2.2, 2.3, 2.5_

- [ ] 3. Create API route for chat functionality
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 6.1, 6.2, 6.4_

- [ ] 3.1 Implement chat API route handler
  - Create /api/chat/route.ts with POST handler
  - Integrate Vercel AI SDK for streaming responses
  - Add RAG context retrieval before LLM call
  - Implement system prompt with context injection
  - _Requirements: 1.2, 1.3, 1.4, 1.5, 5.1, 5.2, 5.3, 5.4_

- [ ] 3.2 Add rate limiting and error handling
  - Implement rate limiting using @upstash/ratelimit (10 requests per minute)
  - Add try-catch error handling with user-friendly messages
  - Implement input validation and sanitization
  - Add logging for errors and usage metrics
  - _Requirements: 6.2, 6.5, 7.5_

- [ ] 4. Build chat UI components
  - _Requirements: 1.1, 3.1, 3.2, 3.3, 3.4, 4.1, 4.2, 4.3, 4.4_

- [ ] 4.1 Create ChatWidget component
  - Build floating chat button component (bottom-right corner)
  - Create modal/slide-in panel for chat interface
  - Implement message list with user and assistant messages
  - Add input field with send button
  - Integrate Vercel AI SDK's useChat hook
  - _Requirements: 1.1, 3.1, 3.2, 4.1, 4.2, 4.3_

- [ ] 4.2 Add UI states and interactions
  - Implement loading indicator for AI responses
  - Add streaming text animation for responses
  - Create welcome message with example questions
  - Add close button and open/close animations
  - Handle empty states and error messages
  - _Requirements: 1.1, 3.1, 3.2, 4.3_

- [ ] 4.3 Style chat interface with Tailwind CSS
  - Apply portfolio design system styles
  - Implement dark mode support using next-themes
  - Make responsive for mobile and desktop
  - Add smooth animations and transitions
  - Ensure accessibility (ARIA labels, keyboard navigation)
  - _Requirements: 3.3, 4.4_

- [ ] 5. Integrate chat widget into portfolio layout
  - Add ChatWidget to root layout or main pages
  - Ensure widget appears on all portfolio pages
  - Test z-index and positioning with existing components
  - Verify no conflicts with existing UI elements
  - _Requirements: 4.1, 4.4_

- [ ] 6. Implement content indexing script
  - Create script to run RAG initialization
  - Add build-time indexing or on-demand indexing option
  - Implement caching strategy for embeddings
  - Add re-indexing utility for content updates
  - _Requirements: 2.1, 2.5, 6.3, 7.3_

- [ ] 7. Add prompt engineering and response formatting
  - Create system prompt template with guidelines
  - Implement context formatting for retrieved documents
  - Add markdown formatting for AI responses
  - Handle off-topic questions with graceful redirects
  - Test and refine prompts for accuracy and tone
  - _Requirements: 1.2, 1.3, 1.4, 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ] 8. Configure environment variables and deployment
  - Set up .env.local for development
  - Configure Vercel environment variables for production
  - Add OPENAI_API_KEY and KV credentials
  - Document environment setup in README
  - _Requirements: 6.2, 7.2, 7.5_

- [ ]\* 9. Testing and quality assurance
  - _Requirements: All_

- [ ]\* 9.1 Write unit tests for RAG service
  - Test vector store operations (upsert, query)
  - Test content extraction functions
  - Test similarity calculations and chunking
  - Test embedding generation
  - _Requirements: 2.1, 2.2, 2.3_

- [ ]\* 9.2 Test API route functionality
  - Test chat endpoint with various queries
  - Test streaming responses
  - Test rate limiting behavior
  - Test error handling scenarios
  - _Requirements: 1.5, 6.2, 6.5_

- [ ]\* 9.3 Perform manual UI/UX testing
  - Test chat widget on different screen sizes
  - Verify dark mode compatibility
  - Test accessibility features
  - Test conversation flows and edge cases
  - _Requirements: 3.3, 3.4, 4.4_

- [ ] 10. Documentation and final polish
  - Add inline code comments for complex logic
  - Create usage documentation for the chat feature
  - Document how to update indexed content
  - Add troubleshooting guide for common issues
  - _Requirements: 7.3, 7.4, 7.5_
