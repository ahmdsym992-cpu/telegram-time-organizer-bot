# Overview

This is a **Mastra-based AI agent system** for time management and task organization via Telegram. The application uses AI agents powered by large language models (LLMs) to help users create, manage, and track their tasks with beautifully formatted session schedules. The system integrates with Telegram for user interaction and uses PostgreSQL for persistent task storage.

The core functionality revolves around:
- Parsing natural language task descriptions in Arabic
- Generating aesthetically formatted study/focus session schedules
- Storing and managing tasks in a PostgreSQL database
- Tracking task completion and user statistics
- **Pomodoro technique integration** for focused work sessions
- **Challenge system** for goal setting and competition
- **Group collaboration** features for team productivity
- Providing an intelligent conversational interface through Telegram

# Recent Changes (October 31, 2025)

**Performance Optimizations (Latest):**
1. **Upgraded LLM Model** - Changed from `gpt-4o-mini` to `gpt-4o` for better intelligence and accuracy
2. **Increased Multi-Step Capability** - Raised `maxSteps` from 2 to 8, allowing the agent to perform complex multi-tool operations
3. **Enhanced Memory** - Increased conversation memory from 5 to 15 messages for better context retention

**New Features Added:**
1. **Pomodoro Sessions** - Full implementation of Pomodoro technique with session tracking
2. **Challenges** - Personal and group challenges with leaderboards
3. **Group Collaboration** - Create groups, schedule group sessions, and work together

**New Tools Created:**
- Pomodoro: `startPomodoro`, `completeSession`, `pausePomodoro`, `resumePomodoro`, `getPomodoroStatus`, `cancelPomodoro`
- Challenges: `createChallenge`, `joinChallenge`, `updateChallengeProgress`, `getChallenges`, `getChallengeLeaderboard`
- Groups: `createGroup`, `joinGroup`, `leaveGroup`, `getGroups`, `createGroupSession`, `getGroupSessions`, `getGroupMembers`

**Agent Updates:**
- Updated timeOrganizerAgent with comprehensive instructions for new features
- All tools registered and integrated with the agent's tool system

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Core Framework: Mastra

The application is built on **Mastra**, a TypeScript agent framework that provides:
- **Agent System**: AI-powered assistants with tool-calling capabilities and conversation memory
- **Workflow Engine**: State machine-based workflow orchestration with branching, parallelism, and suspend/resume
- **Tool System**: Reusable, typed functions that agents can invoke
- **Storage Layer**: PostgreSQL-backed persistence for agents, workflows, and application data

**Design Rationale**: Mastra was chosen to provide a structured approach to building AI agents with proper type safety, workflow management, and persistence. This eliminates the need for custom LLM orchestration logic.

## Language Model Providers

**Primary LLM**: Groq (via `@ai-sdk/groq`)
- Used for the time organizer agent
- Provides fast inference for natural language processing

**Alternative Providers Available**:
- OpenAI (via `@ai-sdk/openai`)
- OpenRouter (via `@openrouter/ai-sdk-provider`)

**Design Decision**: Multiple providers are configured to allow flexibility in model selection based on cost, performance, and availability requirements.

## Data Persistence Layer

### PostgreSQL Database
**Technology**: PostgreSQL with Drizzle ORM
**Connection**: Node.js `pg` driver

**Schema Design**:
1. **`user_tasks`**: Stores individual tasks with start/end times, focus/break durations, and completion status
2. **`recurring_tasks`**: Handles repeating tasks with frequency patterns (daily, weekly, weekends, etc.)
3. **`task_completions`**: Historical tracking of completed tasks for statistics
4. **`user_stats`**: Aggregated user statistics (total tasks, completion rate, focus time)

**Design Rationale**: PostgreSQL provides ACID compliance for task data integrity. Drizzle ORM offers type-safe database queries with minimal overhead. The schema separates recurring patterns from actual task instances to support flexible scheduling.

### Mastra Storage Integration
**Implementation**: `@mastra/pg` (PostgresStore)
**Purpose**: Stores agent memory, workflow state, and snapshots

**Design Decision**: Reuses the same PostgreSQL database for both application data and Mastra framework data, simplifying infrastructure and ensuring all data benefits from the same backup/recovery strategy.

## Agent Architecture

### Time Organizer Agent
**Model**: Groq LLM
**Memory**: Enabled via Mastra Memory with PostgreSQL backend

**Capabilities**:
- Natural language task parsing (Arabic text understanding)
- Session schedule generation with decorative formatting
- Task CRUD operations (Create, Read, Update, Delete)
- Task completion tracking
- Statistics generation
- Pomodoro session management
- Challenge creation and participation
- Group collaboration and session scheduling

**Tool Inventory**:

*Basic Task Management:*
1. `taskParser`: Extracts structured data from Arabic natural language
2. `sessionGenerator`: Creates formatted session schedules from templates
3. `saveTask`: Persists tasks to PostgreSQL
4. `getTasks`: Retrieves user tasks from database
5. `markTaskComplete`: Updates task completion status
6. `deleteTask`: Removes tasks
7. `editTask`: Modifies existing task details
8. `getTaskStats`: Generates user statistics

*Pomodoro Tools:*
9. `startPomodoro`: Initiates a new Pomodoro session with configurable focus/break times
10. `completeSession`: Marks a Pomodoro session as complete and advances to next session
11. `pausePomodoro`: Temporarily pauses an active Pomodoro session
12. `resumePomodoro`: Resumes a paused Pomodoro session
13. `getPomodoroStatus`: Retrieves current status of active Pomodoro session
14. `cancelPomodoro`: Cancels an ongoing Pomodoro session

*Challenge Tools:*
15. `createChallenge`: Creates a new personal or group challenge with targets
16. `joinChallenge`: Allows users to join existing challenges
17. `updateChallengeProgress`: Updates user progress in a challenge
18. `getChallenges`: Retrieves available or user's active challenges
19. `getChallengeLeaderboard`: Displays leaderboard for a specific challenge

*Group Collaboration Tools:*
20. `createGroup`: Creates a new group for collaborative work
21. `joinGroup`: Joins an existing group
22. `leaveGroup`: Leaves a group
23. `getGroups`: Retrieves user's groups or available groups
24. `createGroupSession`: Schedules a group focus session
25. `getGroupSessions`: Lists upcoming or past group sessions
26. `getGroupMembers`: Shows members of a specific group

**Design Rationale**: The agent uses a tool-based architecture where each discrete operation is a separate tool. This provides modularity, testability, and clear separation of concerns. Tools are stateless and can be composed by the agent as needed.

## Workflow System

### Inngest Integration
**Technology**: Inngest (via `@mastra/inngest`)
**Purpose**: Durable workflow execution with retry logic and step memoization

**Configuration**:
- Development: Local Inngest server with real-time middleware
- Production: Hosted Inngest with 3 retry attempts per step

**Workflow Pattern**: `timeOrganizerWorkflow`
- Uses Inngest-compatible `createWorkflow` and `createStep`
- Supports suspend/resume for human-in-the-loop interactions
- Step results are memoized to avoid re-execution on retry

**Design Decision**: Inngest provides production-grade workflow reliability without managing background job infrastructure. The integration with Mastra allows workflows to be defined using the same step/workflow primitives while gaining Inngest's durability guarantees.

## Event-Driven Triggers

### Telegram Webhook Integration
**Endpoint**: `/webhooks/telegram/action`
**Method**: POST

**Flow**:
1. Telegram sends webhook payload on new message
2. Custom trigger handler extracts username and message text
3. Trigger routes to registered workflow/agent handler
4. Agent processes message and responds via Telegram API

**Design Rationale**: Webhook-based integration ensures real-time message processing without polling. The trigger abstraction allows decoupling of Telegram-specific logic from agent business logic.

## Development Environment

### Mastra Dev Server
**Command**: `mastra dev`
**Features**:
- REST API for agents, tools, workflows
- Interactive playground UI
- Hot reload support via SSE (Server-Sent Events)
- TypeScript compilation with `tsx`

**Design Decision**: The development server provides a local testing environment that mirrors production behavior, enabling rapid iteration without deployment overhead.

### Build and Deployment
**Build Tool**: Mastra CLI (`mastra build`)
**Output**: Bundled application in `.mastra/output/`
**Deployment**: Standalone Node.js server or embedded in existing app

**Instrumentation**: OpenTelemetry auto-instrumentation for observability
- Trace export via OTLP (gRPC/HTTP)
- Semantic conventions for spans

# External Dependencies

## Third-Party APIs

### Telegram Bot API
**Integration**: Direct HTTP API calls
**Authentication**: Bot token via `TELEGRAM_BOT_TOKEN` environment variable
**Usage**: Sending formatted messages to users

**Fallback**: In development without token, the system simulates successful sends for testing

## AI Model Providers

### Groq
**Library**: `@ai-sdk/groq`
**Purpose**: Primary LLM for time organizer agent
**API Key**: `GROQ_API_KEY` (presumed, following AI SDK patterns)

### OpenAI
**Library**: `@ai-sdk/openai`
**Purpose**: Available as alternative model provider
**API Key**: `OPENAI_API_KEY`

### OpenRouter
**Library**: `@openrouter/ai-sdk-provider`
**Purpose**: Access to multiple LLM providers through single API
**API Key**: Configured per OpenRouter requirements

## Database

### PostgreSQL
**Connection**: Via `DATABASE_URL` environment variable
**Driver**: `pg` (node-postgres)
**ORM**: Drizzle ORM with Drizzle Kit for migrations

**Required Environment Variable**:
```
DATABASE_URL=postgresql://user:password@host:port/database
```

## Background Job Infrastructure

### Inngest
**Service**: Inngest Cloud (production) or local dev server
**Purpose**: Durable workflow execution, event processing
**Configuration**:
- Development: `baseUrl: "http://localhost:3000"`, `isDev: true`
- Production: Managed service with configured project ID

## Logging and Observability

### Pino Logger
**Library**: `pino`
**Integration**: `@mastra/loggers` (PinoLogger)
**Format**: JSON-structured logs with timestamps

### OpenTelemetry
**Auto-Instrumentation**: `@opentelemetry/auto-instrumentations-node`
**Exporters**: OTLP gRPC and HTTP
**Purpose**: Distributed tracing for debugging and performance monitoring

## Additional Integrations

### Slack (Available)
**Library**: `@slack/web-api`
**Status**: Configured but not actively used in current implementation
**Purpose**: Could be used for alternative notification channel

### Exa Search
**Library**: `exa-js`
**Status**: Installed but not actively used
**Purpose**: Potential future feature for information retrieval

### MCP (Model Context Protocol)
**Library**: `@mastra/mcp`
**Status**: Available for extending agent capabilities
**Purpose**: Standardized protocol for connecting agents to external tools and data sources

---

# Deployment Outside Replit (October 31, 2025)

## External Deployment Compatibility

The application has been prepared for deployment on external platforms like **Koyeb**, **Railway**, **Render**, **Fly.io**, and **Oracle Cloud**.

### Key Changes Made:

1. **Environment Variables Documentation**
   - Created `.env.example` with all required environment variables
   - Documents: `DATABASE_URL`, `TELEGRAM_BOT_TOKEN`, `GROQ_API_KEY`, etc.

2. **Deployment Guides**
   - `koyeb-deploy-guide.md`: Complete step-by-step guide for Koyeb deployment
   - `DEPLOYMENT.md`: General deployment overview for all platforms

3. **Required Package.json Modifications**
   - **IMPORTANT**: User must manually add `"start": "mastra serve"` to scripts
   - **IMPORTANT**: Optionally add `"db:push": "drizzle-kit push"` for database migrations

### Platform-Agnostic Features:

✅ **Webhook System**: Uses standard `/webhooks/telegram/action` endpoint  
✅ **Environment Variables**: Uses `dotenv` for configuration  
✅ **PostgreSQL**: Standard `DATABASE_URL` connection string  
✅ **No Replit-Specific Dependencies**: Code works on any Node.js hosting platform  

### Deployment Requirements:

**Build Command:**
```bash
npm install && npm run build
```

**Start Command:**
```bash
npm start
```

**Port:** `5000`

**Environment Variables Required:**
- `DATABASE_URL` - PostgreSQL connection string
- `TELEGRAM_BOT_TOKEN` - From @BotFather
- `GROQ_API_KEY` - From console.groq.com
- `NODE_ENV` - Set to `production`
- `PORT` - Set to `5000`

### Telegram Webhook Setup:

After deployment, set the webhook URL:
```
https://api.telegram.org/bot<TOKEN>/setWebhook?url=<DEPLOYED_URL>/webhooks/telegram/action
```

### Recommended Platforms:

1. **Koyeb** (Best for free tier): No sleep, easy setup, free PostgreSQL
2. **Railway**: $5/month credit, very easy, good for moderate usage
3. **Fly.io**: Good free tier, slightly more complex setup
4. **Render**: Easy but sleeps after 15 minutes of inactivity
5. **Oracle Cloud**: Most powerful free tier, but requires Linux knowledge

### Design Rationale:

The application was originally built for Replit but uses standard technologies (Node.js, PostgreSQL, webhooks) that are platform-agnostic. The Telegram integration uses standard Telegram Bot API webhooks rather than proprietary solutions, making it portable across any hosting provider that supports Node.js applications.