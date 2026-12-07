# AskBase implementation plan

## Product
AskBase is a production-style AI knowledge assistant: users browse a document library, ask a question, and receive a concise answer with source citations, confidence, and an explicit uncertainty state.

## Design direction
- Design movement: editorial research desk with a dark ink canvas, warm paper panels, and electric lime as the signature action color.
- Core principles: evidence before decoration; calm density; visible provenance; high-contrast focus states.
- Color philosophy: ink and paper make the product feel trustworthy and analytical; lime is reserved for active retrieval and confidence signals.
- Layout paradigm: asymmetric research workspace with a narrow source rail, a dominant conversation column, and a compact context rail.
- Signature elements: lime retrieval pulse, document chips with page markers, and an evidence drawer that keeps sources adjacent to answers.
- Interaction philosophy: every meaningful action reveals state—retrieving, grounded, uncertain, or ready for review.
- Animation: short 160–220ms transitions, subtle pulsing only while retrieval is active, no decorative motion.
- Typography system: system sans for interface text; Georgia-style serif for answer prose and editorial headings.
- Brand essence: a transparent knowledge layer for teams that need answers they can verify. Personality: precise, composed, candid.
- Brand voice: headlines are direct; CTAs describe the next evidence-producing action. Example lines: “Ask the workspace.” “Every answer shows its work.”
- Wordmark & logo: a small square bracket enclosing a lime dot, suggesting a cited passage and an active retrieval point.
- Signature brand color: electric lime #C7F36B.

## Implementation
- Frontend: React, TypeScript, Tailwind, Wouter, Lucide icons.
- Backend: Express/tRPC with a public demo knowledge router; keep the API shape ready for authenticated database-backed retrieval.
- First vertical slice: document library, search field, chat composer, citations, confidence card, source preview, evaluation panel, responsive layout.
- Project structure: `client/src/pages/Home.tsx` owns the first screen; `server/routers.ts` owns demo API procedures; `public/manus-routes.json` registers routes; `drizzle/schema.ts` remains ready for document and conversation tables in the next slice.
