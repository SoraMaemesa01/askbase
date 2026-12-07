# AskBase

> Evidence-first answers for teams that need to verify what they read.

AskBase is a production-oriented AI knowledge assistant. It lets a team ask questions about its internal documents and receive a concise answer with source citations, a relevance signal, and an explicit grounding state.

This repository is intentionally built as a portfolio project: it shows how an AI feature moves from a polished interface toward a reliable system with typed APIs, retrieval boundaries, evaluation signals, security considerations, and deployment discipline.

## Why this project exists

Many AI demos stop at a chat box. AskBase focuses on the harder engineering questions: Where did the answer come from? How relevant was the retrieved passage? What should happen when the system is uncertain? How can a team evaluate and improve quality over time?

## Current status

The first vertical slice is complete and checkpointed. It includes the research-desk interface, interactive demo questions, cited source passages, confidence indicators, evaluation signals, and a typed tRPC knowledge router. The next implementation phase will connect persistent documents, real retrieval, managed model calls, authentication boundaries, and automated evaluation.

## Product tour

- **Ask workspace:** question composer with starter prompts and follow-up flow.
- **Grounded answer:** answer copy, generation state, confidence meter, and source citation.
- **Evidence drawer:** source document, page, relevance, and quoted passage.
- **Knowledge base:** indexed document list with context state and update timestamps.
- **Quality signals:** retrieval precision, groundedness, and citation coverage.
- **Typed backend:** `knowledge.documents`, `knowledge.ask`, and `knowledge.evaluation` procedures provide a clear boundary for the next retrieval implementation.

## Architecture

```text
React + TypeScript UI
        |
        | tRPC / typed procedures
        v
Express server  --->  knowledge router  --->  retrieval + answer pipeline (next phase)
        |
        +--> Drizzle / MySQL persistence (next phase)
        +--> auth and user/document boundaries (next phase)
```

The detailed design is in [`docs/architecture.md`](docs/architecture.md), and the implementation plan is in [`plan.md`](plan.md).

The repository also includes a personal portfolio route at `/portfolio`, designed to present selected work, technical focus, and contact guidance alongside the flagship AskBase experience.

## Tech stack

- React 19, TypeScript, Vite, Tailwind CSS
- Express, tRPC, Zod
- Drizzle ORM and MySQL-ready schema
- Vitest, TypeScript checks, and a deployment-oriented repository workflow
- Docker-ready server build

## Run locally

Requirements: Node.js 20+, pnpm 10+, and a configured database only when working on persistence.

```bash
pnpm install
pnpm dev
```

Useful commands:

```bash
pnpm check       # TypeScript validation
pnpm test        # Test suite
pnpm build       # Production client and server build
pnpm db:migrate  # Apply checked-in Drizzle migrations
```

## Project structure

```text
client/          React application and product UI
server/          Express server, tRPC router, and persistence helpers
drizzle/         Database schema and migrations
docs/            Architecture, roadmap, and project notes
public/          Route manifest and browser-served assets
plan.md          Approved product and design plan
TODO.md          Delivered outcomes and next milestones
```

## Quality and security

The project keeps private credentials server-side, validates typed API input, and is designed to add protected user/document boundaries before real internal documents are connected. Never commit API keys, personal documents, production logs, or database credentials. See [`SECURITY.md`](SECURITY.md) for the reporting policy.

## Roadmap

1. Persist documents, conversations, and evaluation cases with Drizzle.
2. Add document upload, extraction, chunking, and hybrid retrieval.
3. Connect a managed LLM with citations and refusal behavior.
4. Add authentication and per-user/per-workspace access control.
5. Add retrieval and answer-quality evaluation runs with stored results.
6. Add observability, CI quality gates, and a deployment walkthrough.

## Portfolio context

AskBase is maintained as an entry-level applied AI/software engineering portfolio project. The goal is to demonstrate product judgment, full-stack implementation, typed interfaces, and responsible AI engineering—not to claim production readiness before the remaining roadmap is delivered.

## License

MIT. See [`LICENSE`](LICENSE).
