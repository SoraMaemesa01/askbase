# Security policy

## Reporting a vulnerability

Please do not open a public issue for a security vulnerability. Contact the repository owner privately through GitHub with a clear description, reproduction steps, affected component, and potential impact.

## Scope

AskBase is a portfolio project and should not be used with confidential or regulated documents in its current demo state. Do not submit secrets, personal data, production credentials, or private company documents to an untrusted deployment.

## Development expectations

- Keep credentials in environment variables or the platform's secret store.
- Validate and constrain API input.
- Enforce workspace authorization before retrieval.
- Treat uploaded documents and retrieved passages as untrusted content.
- Avoid logging document contents or authentication tokens.
- Run dependency and secret scanning in CI before publication.
