# Code Quality and Security

## Table of Contents

- [Zero Error Margin Standard](#zero-error-margin-standard)
- [Modularity & Readability](#modularity--readability)
- [Error Handling & Resilience](#error-handling--resilience)
- [Edge Cases & Performance](#edge-cases--performance)
- [Security Hygiene](#security-hygiene)
- [Authoritative Resources](#authoritative-resources)

## Zero Error Margin Standard

In professional engineering, the error margin is 0. An unhandled edge case, loose type cast, or ignored warning is an active defect in production. Work according to strict zero-defect discipline:

1. **Zero Warnings Policy**: Treat linter warnings, compiler notices, deprecation alerts, and typecheck issues as hard build-blocking errors. Fix the underlying issue; never silence them with blunt suppression comments (`@ts-ignore`, `# noqa`, `eslint-disable`) without documented justification.
2. **Zero Unhandled Error Paths**: Every operation that can fail (I/O, network requests, JSON parsing, database transactions, process spawns) must have an explicit recovery, retry, or graceful error-propagation path.
3. **Zero Silent Fallbacks**: Never swallow corrupt state by returning `null`, empty strings, or fallback defaults when an invariant is violated. Fail loudly with contextual error diagnostics.
4. **Zero Untested Boundaries**: Every branch, boundary condition (`0`, negative, `MAX_INT`, empty collections, whitespace strings), and error path must have an automated test asserting correct behavior.
5. **Zero Assumptions on Untrusted Input**: Validate schema, type, length, encoding, and permissions at every system entry point. Never trust client or external data.

## Modularity & Readability

Write code optimized for the next engineer reading it at 2 AM:

- **Brevity & high signal (3 lines vs. 10 lines)**: If logic can be accomplished cleanly, safely, and expressively in 3 lines, never write 10. Avoid over-engineering, ceremonial boilerplate, redundant helper classes, or nested wrappers when standard language idioms or direct expressions solve the problem cleanly. Every extra line is maintenance debt and bug surface.
- **Cohesive, focused units**: Keep functions single-purpose with shallow nesting; invert conditions and return early to eliminate deep `if/else` pyramids.
- **Clear naming**: Name variables and functions for domain intent and units (`timeoutMs`, `userById`, `isAuthorized`), not generic placeholders (`data`, `item`, `handle`).
- **Uniform variant handling**: Replace repeated `if/elif` or `switch` blocks that differ only by parameters with a lookup table, mapping, or parameterized helper.
- **Comments explain why, not what**: Document non-obvious invariants, ordering constraints, workarounds, and public API contracts. Keep existing unrelated docstrings and comments intact.

## Error Handling & Resilience

- **Validate at boundaries**: Parse and validate external inputs (HTTP bodies, query params, CLI args, env vars, file payloads) immediately upon entry; trust internal types afterward.
- **Never swallow errors**: Catch only errors you can meaningfully recover from, enrich with context, or translate to a domain error. Re-throw or return explicit failures otherwise.
- **Provide actionable diagnostics**: Include what failed, relevant identifiers (never secrets), and expected vs. actual constraints in error messages.
- **Manage resources deterministically**: Close files, DB connections, locks, and streams in `finally`/`defer`/`using`/context-manager blocks.

## Edge Cases & Performance

Check every non-trivial function against common failure axes:

- **Boundaries**: `null`/`undefined`/`None`, empty collections, zero/negative numbers, `max` lengths, Unicode/whitespace, and timezone/DST transitions.
- **Concurrency & ordering**: Race conditions, idempotency on retries, stale reads, and lock ordering.
- **Complexity traps**: Avoid N+1 queries inside loops, unbounded in-memory buffers on large streams, quadratic string/array rebuilds, and missing pagination limits.
- **Measure before optimizing**: Optimize algorithmic bottlenecks and I/O round trips first; avoid micro-optimizations that hurt clarity without profiler evidence.

## Security Hygiene

Treat every boundary as untrusted:

- **Injection prevention**: Use parameterized queries/prepared statements for SQL/NoSQL, safe APIs for shell execution (avoid raw string interpolation), and context-aware escaping for HTML/URLs.
- **Auth & access control**: Enforce authentication and object-level authorization server-side on every protected operation; default to deny.
- **Secrets management**: Never hardcode API keys, tokens, passwords, or private keys; never log credentials or sensitive PII.
- **Supply chain & files**: Validate file paths against directory traversal, check upload types/sizes, and avoid deserializing untrusted payloads with unsafe loaders.

## Authoritative Resources

- **[OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)**: Concise, high-value security guidelines across authentication, authorization, cryptographic storage, input validation, and API security.
- **[OWASP Top 10](https://owasp.org/www-project-top-ten/)**: The standard consensus on the most critical web application security risks.
- **[OWASP Application Security Verification Standard (ASVS)](https://owasp.org/www-project-application-security-verification-standard/)**: Detailed security requirements and technical controls for secure software development.
- **[Google Style Guides](https://google.github.io/styleguide/)**: Industry-standard formatting, naming, and stylistic idioms for major programming languages.
- **[MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security)**: Authoritative developer documentation on CORS, CSP, cookies, HTTPS, and browser-side defense.

