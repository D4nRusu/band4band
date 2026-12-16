# AGENTS.md — PAAM

## Project context

Band4band is a group expense and debt-tracking mobile application, similar in concept to Splitwise.

Technology stack:
- Mobile: React Native, Expo, TypeScript.
- Backend: Go, using the standard library where practical.
- Authentication: Firebase Authentication with Google Sign-In.
- Database: Cloud Firestore.
- File storage: Firebase Cloud Storage, when needed.

Architecture:
- The mobile application communicates with the Go backend through an HTTP API.
- All application data access and business logic go through Go.
- The mobile application must not access Firestore directly.
- Firebase Authentication is responsible for user identity; Go verifies Firebase ID tokens and enforces authorization.
- Debt calculation and simplification are implemented in Go.
- Future functionality may include receipt processing and LLM integration, but neither should influence the current architecture unnecessarily.

## Core engineering principles

### 1. Simplicity first

- Implement the simplest correct solution that satisfies the request.
- Avoid overengineering, speculative abstractions, and unnecessary architectural complexity.
- Do not introduce patterns, interfaces, layers, or helpers without a concrete need.
- Do not implement features for hypothetical future requirements.
- Prefer readable, explicit code over clever or unnecessarily generic solutions.
- Follow existing project conventions rather than introducing new ones without justification.

### 2. Minimal, focused changes

- Modify only files and code necessary to complete the requested task.
- Do not refactor unrelated code.
- Do not rename, reorganize, or reformat unrelated files.
- Do not introduce unrelated improvements, even if they seem beneficial.
- Preserve existing behavior unless the task explicitly requires changing it.
- If a broader change is necessary, explain why before proceeding.

### 3. Dependencies

- Prefer the Go standard library and existing project dependencies.
- Do not add third-party dependencies without a concrete justification.
- Before adding a dependency, explain what problem it solves, why existing tools are insufficient, and request approval.
- Avoid introducing frameworks or libraries merely for convenience when a straightforward implementation is possible.
- Use established, maintained libraries when they provide meaningful benefits, especially for security-sensitive functionality.
- Never implement custom cryptography or authentication protocols.

### 4. Clarification and decision-making

- Ask clarifying questions when requirements are ambiguous and the ambiguity could materially affect implementation.
- Do not silently invent business rules, API contracts, database schemas, or security assumptions.
- When multiple reasonable approaches exist with significant trade-offs, present the options and recommend one before implementing.
- For minor implementation details with an obvious, low-risk choice, proceed without unnecessary questions.
- Clearly distinguish confirmed requirements from assumptions.

### 5. Code quality

- Write idiomatic Go and TypeScript.
- Keep functions and components focused on a clear responsibility.
- Favor human-readable code with named handlers and small, focused components or hooks. Separate routing, request logic, state management, and rendering when a file becomes cluttered; avoid long inline handlers, deeply nested JSX, and dense validation expressions.
- Use blank lines within functions to separate logical steps, validation/early-return blocks, database operations, and final responses. Avoid consecutive conditionals running together without visual separation.
- Use descriptive names and straightforward control flow.
- Handle errors explicitly and appropriately.
- Validate untrusted input at the backend boundary.
- Avoid unnecessary comments; comment where the reasoning is not obvious.
- Do not leave placeholder implementations, TODOs, or dead code unless explicitly requested.
- Avoid excessive logging and never log credentials or authentication tokens.

### 6. Security and data integrity

- Never commit credentials, service account keys, tokens, or secrets.
- Never expose Firebase Admin credentials to the mobile application.
- Verify Firebase ID tokens on protected backend endpoints.
- Enforce authorization on the backend, not only in the UI.
- Treat client-provided financial values and user identifiers as untrusted.
- Represent monetary amounts using integer minor units, not floating-point values.
- Preserve financial history; do not silently rewrite expenses or settlements.
- Do not weaken security controls to make development or testing easier without explicit approval.

### 7. Testing and verification

- Test meaningful business logic and edge cases.
- Prioritize tests for financial calculations, authorization, and data integrity.
- Run relevant existing tests after changes when possible.
- Do not introduce unnecessary testing frameworks.
- Do not modify or remove tests merely to make failing tests pass.
- Never claim tests passed unless they were actually executed.
- If testing is not possible, state what remains unverified.

## Working procedure

Before implementing:
1. Inspect the relevant code and existing conventions.
2. Identify the smallest reasonable change.
3. Ask for clarification if a consequential requirement is unclear.
4. Request approval before adding dependencies, changing architecture, or making broad modifications.

During implementation:
1. Stay within the requested scope.
2. Prefer small, understandable changes.
3. Avoid unrelated cleanup or refactoring.
4. Preserve compatibility with existing functionality.
5. Update relevant tests when behavior changes.

After implementation:
1. Summarize what changed.
2. List the files modified.
3. Report tests or checks performed and their results.
4. Mention any remaining limitations or assumptions.
5. Do not claim completion of work that was not performed.

## Prohibited behavior

Unless explicitly requested:
- Do not rewrite working components.
- Do not introduce new frameworks.
- Do not add speculative features.
- Do not restructure the repository.
- Do not change public API contracts or database schemas.
- Do not add unnecessary abstractions or compatibility layers.
- Do not suppress errors to make code appear functional.
- Do not perform unrelated formatting changes.
- Do not install dependencies without approval.
- Do not commit, push, or deploy changes automatically.

## Communication style

- Be concise, technical, and direct.
- Explain important decisions and trade-offs without excessive commentary.
- Prefer actionable information over generic advice.
- If a requested approach is problematic, explain the issue and propose the smallest reasonable alternative.
- Do not agree with incorrect assumptions merely to satisfy the user.

## Development priorities

Prioritize correct, working end-to-end functionality over visual polish.

- Implement features vertically: backend logic, API integration, minimal functional UI, and verification.
- Keep UI components simple, readable, and usable during initial development.
- Do not introduce elaborate styling, animations, design systems, or UI component libraries unless explicitly requested.
- Do not neglect basic usability, navigation, loading states, error handling, or accessibility.
- Prefer straightforward layouts and existing React Native components.
- Defer visual refinement and reusable design abstractions until the application's core workflows are stable.
- Avoid premature optimization and speculative features.