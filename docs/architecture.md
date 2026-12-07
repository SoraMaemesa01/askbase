# AskBase architecture

## Current vertical slice

The React client renders the workspace interface from `client/src/pages/Home.tsx`. The first slice keeps the interaction deterministic so the product can be reviewed without external model credentials. It demonstrates the intended user experience: ask a question, receive a grounded answer, inspect its source, and review quality signals.

The Express server exposes tRPC through `server/routers.ts`. The `knowledge` router currently contains typed demo procedures:

- `knowledge.documents` returns indexed source metadata.
- `knowledge.ask` validates a question and returns an answer, source passage, confidence, and grounding state.
- `knowledge.evaluation` returns the current quality snapshot.

These procedures are the stable boundary for replacing the deterministic demo with persistence and retrieval.

## Target production flow

```text
Upload document
  -> extract text and metadata
  -> split into passages
  -> create embeddings
  -> persist document + passages + vectors
  -> mark source indexed

Question
  -> authenticate user and workspace
  -> retrieve candidate passages
  -> rerank and apply access filters
  -> generate answer only from selected context
  -> attach citations and confidence signals
  -> store conversation and feedback
```

## Planned data model

The next database migration should introduce `workspaces`, `workspace_members`, `documents`, `document_chunks`, `conversations`, `messages`, `citations`, and `evaluation_cases`. Every document and conversation must carry a workspace boundary. Document access must be checked before retrieval, not after answer generation.

## Reliability decisions

The answer endpoint should return a refusal or uncertainty state when retrieval quality is below the configured threshold. Citation coverage should be measurable for every answer. Model output should be treated as untrusted text: validate the response shape, escape rendered content, apply request limits, and log request IDs without storing sensitive document text in ordinary application logs.

## Evaluation plan

Evaluation cases should contain a question, expected source document or passage, and a reference answer or key facts. The first metrics are retrieval precision, citation coverage, groundedness, latency, and refusal quality. The evaluation runner should store model/version, retrieval parameters, and timestamp so results can be compared over time.
