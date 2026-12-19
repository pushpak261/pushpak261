# AI Job Discovery — engineering case study

[Source code](https://github.com/pushpak261/ai-job-discovery) · [Operations guide](https://github.com/pushpak261/ai-job-discovery/blob/main/ops/discovery/README.md)

## Problem

Search results often repeat a listing or express the same skill in different words. The public project explores retrieval, evidence and asynchronous processing with fictional listings.

## Current architecture

```mermaid
flowchart LR
    A[Listing batch] --> B[Normalize and deduplicate]
    B --> C[BM25 and skill matching]
    B --> D[Qdrant vector retrieval]
    C --> E[Ranked evidence]
    D --> E
    E --> F[React review interface]
    E --> G[Redis Streams job]
    G --> H[Worker and recovery]
```

| Decision | Reason and trade-off |
| --- | --- |
| BM25 plus structured skill and vector retrieval | Lexical and semantic evidence complement each other; curated concept mappings are deterministic but limited. |
| Source quotations and offsets | A reviewer can inspect the original requirement rather than trust a generated claim. |
| Redis Streams recovery | An abandoned job can be reclaimed; idempotency checks prevent duplicate results. |
| Scoped storage, quotas and expiration | Tests exercise credential isolation, rate limits and data retention. |
| Optional learned encoder and local LLM | Useful extension points, but the default CI uses the offline concept encoder; real model quality is not established. |

## Reproducible evidence

- [Evaluation fixtures](https://github.com/pushpak261/ai-job-discovery/tree/main/evaluation) exercise 12 synthetic listings and four profiles, plus five authored paraphrase cases.
- [Platform CI](https://github.com/pushpak261/ai-job-discovery/actions/runs/50459934257/job/155696971336) checks Qdrant batch isolation, exact citations, duplicate prevention, rate limiting and Redis worker recovery.
- Four clients completed 40/40 synthetic requests with no failures and 56 ms p95. This is a local CI fixture, not production capacity or hiring accuracy.

## Historical observations

The original full application used deterministic filters and optional AI-assisted matching. My résumé records one historical run: 982 raw listings reduced to 94 unique listings (90.4% reduction), with 42 optional AI matching calls rather than 94 (about 55% fewer). These are self-reported observations, not independently reproduced measurements. They are separate from the current CI fixtures.

## Boundaries

Listing-risk signals are not definitive fraud findings. The public edition uses fictional data, never operational résumés, logs or credentials. The current infrastructure is local; no hosted production service or real-world model quality claim is made.
