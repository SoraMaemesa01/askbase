# AskBase roadmap

## Milestone 1 — Product surface

Complete the cited-answer interface, document library, source passage view, evaluation snapshot, typed tRPC procedures, responsive layout, and baseline CI. This milestone is complete in the current checkpoint.

## Milestone 2 — Real knowledge pipeline

Add document upload and extraction for PDF and DOCX, persist document metadata, create chunk records, and implement retrieval over a small licensed or user-provided corpus. Add fixtures so the demo can run locally without private files.

## Milestone 3 — Trust and access

Add Manus OAuth-backed sessions, workspace membership, per-document authorization, audit events, rate limiting, input validation, refusal thresholds, and a security review covering prompt injection through retrieved documents.

## Milestone 4 — Evaluation and operations

Store evaluation cases and runs, add retrieval/groundedness/citation metrics, expose request IDs, add structured server logs, measure latency, create a deployment runbook, and document known failure modes.

## Definition of portfolio-ready

A milestone is portfolio-ready when a new developer can run it from a clean checkout, understand the architecture from the README, see tests and CI results, inspect a live or reproducible demo, and read an honest limitations section.
