# AI-assisted job discovery and listing risk analysis

Independent software engineering project | Python · FastAPI · React · TypeScript · Gemini API · SQLAlchemy · Docker

## Problem

Job seekers need to identify relevant opportunities in noisy listings, understand suspicious recruitment signals, and keep track of applications. The project separates deterministic filtering from optional AI-assisted analysis and emphasizes reviewer control.

## Architecture

```mermaid
flowchart LR
    A[Job listings] --> B[Normalize and deduplicate]
    B --> C[Eligibility and relevance filters]
    C --> D[Listing risk scoring]
    D --> E[Optional AI-assisted matching]
    E --> F[Ranked dashboard for review]
    F --> G[Application history]
```

The dashboard is implemented in React and TypeScript. The FastAPI backend is organized into domains for jobs, resume data, AI, authentication, configuration, application history, data operations and agent control, with a gateway layer. The application includes persistence, tests, Docker configuration and CI workflow definitions.

## Engineering decisions

| Area | Approach | Why |
| --- | --- | --- |
| Candidate matching | TF-IDF/cosine similarity and deterministic filters before optional language-model analysis | Reduce unnecessary model usage and make ranking explainable |
| Listing quality | Deduplication and weighted risk signals | Reduce repeated listings and surface suspicious patterns for human review |
| Provider reliability | Rate limiting, retries, fallback and cached results | Handle intermittent upstream failures without assuming AI availability |
| Privacy and access | Local account/workspace separation, authentication and configuration templates | Avoid combining one user's operational data with another's |
| Quality | Test modules for matching, filtering, scam detection, rate limiting, retry, authentication and telemetry | Cover both normal workflows and failure cases |

## Recorded project-run observations

These are figures documented in my resume for an individual project run, not an independently reproduced benchmark, and should not be interpreted as typical platform-wide results.

| Metric | Comparison | Result |
| --- | --- | --- |
| Listings after deduplication | 982 raw results → 94 unique listings | 90.4% reduction |
| Optional AI matching calls | 94 unique listings vs. 42 matching calls | about 55% fewer calls |

The appropriate next step for repeatability is a versioned synthetic input fixture, scripted benchmarking, and a reproducible test report. Risk scores are screening signals, not definitive findings of fraud.

## Engineering trade-offs

- Heuristic scoring offers predictable behavior but requires ongoing validation as listing patterns change.
- Optional AI can enrich matching but introduces provider limits, latency and evaluation requirements.
- Browser-based platform integration is fragile and must respect platform policies, user authorization and review boundaries.
- Real operational logs, user resumes, credentials and session data do not belong in a public demonstration. This write-up presents the project's architecture without publishing those artifacts.

