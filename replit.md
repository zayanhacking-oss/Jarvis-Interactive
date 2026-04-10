# JARVIS AI Assistant

## Overview

Full-stack AI-powered assistant web app with interactive UI, built on a pnpm workspace monorepo.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS (artifacts/jarvis)
- **Backend**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **AI**: OpenAI via Replit AI Integrations (gpt-5.2)
- **Validation**: Zod (zod/v4), drizzle-zod
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle for API server)

## Features

- **AI Chat**: Streaming conversations with GPT-5.2, conversation management
- **Notes**: Create, edit, delete persistent notes
- **Todos**: Task management with completion tracking
- **Text Tools**: Word counter, case converter, JSON formatter, markdown preview
- **Dark/Light Mode**: JARVIS-themed dark mode with electric cyan accents
- **Voice Support**: Voice message endpoint ready (speech-to-speech via gpt-audio)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/jarvis run dev` — run frontend locally

## Database Tables

- **conversations**: id, title, created_at
- **messages**: id, conversation_id (FK), role, content, created_at
- **notes**: id, title, content, created_at, updated_at
- **todos**: id, text, completed, created_at

## Project Structure

- `artifacts/jarvis/` — React + Vite frontend (JARVIS UI)
- `artifacts/api-server/` — Express API server
- `lib/api-spec/` — OpenAPI specification
- `lib/api-client-react/` — Generated React Query hooks
- `lib/api-zod/` — Generated Zod validation schemas
- `lib/db/` — Drizzle ORM database schema
- `lib/integrations-openai-ai-server/` — OpenAI server integration
- `lib/integrations-openai-ai-react/` — OpenAI React hooks (voice)

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
