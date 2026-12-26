# Pushpak Pandharpatte

**Software Engineer at Mastek | Java Backend · Spring Boot · Microservices · AWS**

I deploy and troubleshoot Spring Boot services at work. My portfolio explores how systems behave when requests are retried, inventory is contested, events arrive twice or search results need evidence.

[LinkedIn](https://www.linkedin.com/in/pushpak261) · [Email](mailto:pushpak262001@gmail.com) · [Interactive portfolio](https://pushpak261.github.io/pushpak261/) · [Technical review guide](engineering-review.md)

## Selected engineering projects

| Project | Design decision | Inspect the implementation |
| --- | --- | --- |
| **[PayStream](https://github.com/pushpak261/paystream)** | Payments must debit once even when the client retries or Kafka redelivers. Java 21, Spring Boot, PostgreSQL, transactional outbox. | [Transfer service](https://github.com/pushpak261/paystream/blob/main/spring-api/src/main/java/dev/portfolio/ledger/api/TransferService.java) · [Integration tests](https://github.com/pushpak261/paystream/blob/main/spring-api/src/test/java/dev/portfolio/ledger/api/LedgerIntegrationTest.java) · [Demo](https://pushpak261.github.io/pushpak261/#paystream) |
| **[Sports Club](https://github.com/pushpak261/sports-club)** | Checkout must reserve stock atomically without overselling. React, Spring Boot, MySQL, Redis and Kafka. | [Checkout service](https://github.com/pushpak261/sports-club/blob/main/src/main/java/com/ecommerce/sportshub/service/impl/OrderItemServiceImpl.java) · [Inventory tests](https://github.com/pushpak261/sports-club/blob/main/src/test/java/com/ecommerce/sportshub/service/impl/InventoryIntegrationTest.java) · [Demo](https://pushpak261.github.io/pushpak261/#sports-club) |
| **[AI Job Discovery](https://github.com/pushpak261/ai-job-discovery)** | Retrieval must preserve exact evidence and recover abandoned jobs. Python, FastAPI, BM25, Qdrant, Redis Streams and React. | [Semantic retrieval](https://github.com/pushpak261/ai-job-discovery/blob/main/job_discovery/semantic.py) · [Semantic tests](https://github.com/pushpak261/ai-job-discovery/blob/main/tests/test_semantic.py) · [Demo](https://pushpak261.github.io/pushpak261/#ai-job-discovery) |

**Try the code locally** — all three projects are MIT-licensed: [PayStream](https://github.com/pushpak261/paystream/blob/main/LICENSE) · [Sports Club](https://github.com/pushpak261/sports-club/blob/main/LICENSE) · [AI Job Discovery](https://github.com/pushpak261/ai-job-discovery/blob/main/LICENSE).

- [Reconcile a sample journal](https://github.com/pushpak261/paystream/blob/main/docs/journal-audit.md) with JDK 21 and Bash. Try a stale closing balance and see why the check fails.
- [Run a two-buyer checkout race](https://github.com/pushpak261/sports-club/blob/main/CONTRIBUTING.md#reproduce-a-checkout-problem) with JDK 21. Two buyers want the last racket; only one order should commit.
- [Trace a fee warning across duplicate listings](https://github.com/pushpak261/ai-job-discovery/blob/main/CONTRIBUTING.md#try-a-duplicate-listing) with Python 3.12. The warning changes while the match score stays the same.

## Reproducible evidence

| Project | Controlled CI result | Checks |
| --- | --- | --- |
| PayStream | [200/200 retry checks; 0/201 HTTP failures; p95 17.61 ms](https://github.com/pushpak261/paystream/actions/runs/50451976115) | [![Spring API](https://github.com/pushpak261/paystream/actions/workflows/spring-api-ci.yml/badge.svg)](https://github.com/pushpak261/paystream/actions/workflows/spring-api-ci.yml) |
| Sports Club | [40 purchase attempts against 10 units; 160/160 benchmark checks](https://github.com/pushpak261/sports-club/actions/runs/50457320660) | [![Checkout](https://github.com/pushpak261/sports-club/actions/workflows/checkout-tests.yml/badge.svg)](https://github.com/pushpak261/sports-club/actions/workflows/checkout-tests.yml) |
| AI Job Discovery | [40/40 synthetic retrieval requests; 0 failures; p95 56 ms](https://github.com/pushpak261/ai-job-discovery/actions/runs/50459934257) | [![Discovery](https://github.com/pushpak261/ai-job-discovery/actions/workflows/ci.yml/badge.svg)](https://github.com/pushpak261/ai-job-discovery/actions/workflows/ci.yml) |

These are small, controlled test workloads, not production throughput or hiring accuracy. The public demos use fictional data and browser-only simulations; the actual backends run via the repositories' local setup instructions.

## Engineering interests

- **Backend:** Java 21, Spring Boot, Spring Security, REST APIs, SQL, PostgreSQL, MySQL, Flyway.
- **Distributed systems:** Kafka, transactional outbox, idempotency, concurrency control, Redis caching and queues.
- **Platform and quality:** AWS, Docker, Kubernetes, GitHub Actions, integration testing, k6, Prometheus and Grafana.
- **Full-stack and retrieval:** React, TypeScript, Python, FastAPI, BM25, vector search and ranking evaluation.

## Experience

**Mastek** · Software Engineer · Jun 2026–present  
Spring Boot microservices, AWS deployments, API testing and production support.

**VestalCode Softwares** · Software Developer · Apr–Sep 2025  
Multi-tenant APIs, rate limiting, OAuth2, caching and database indexing.

**Education:** PG-DAC, C-DAC Mumbai (2024) · B.E. Mechanical Engineering, D. Y. Patil College of Engineering, Pune (2023).

AI assistance contributed to parts of the code, tests and documentation in these projects.
