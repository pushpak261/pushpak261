# Pushpak Pandharpatte

**Java backend and full-stack engineer · Pune, India**

I work on Spring Boot microservices at Mastek, deploying services to AWS and troubleshooting production issues. My portfolio explores transactional consistency, retries, inventory concurrency and explainable search.

[LinkedIn](https://www.linkedin.com/in/pushpak261) · [Email](mailto:pushpak262001@gmail.com)

[Interactive browser demos](https://pushpak261.github.io/pushpak261/) — fictional data; no hosted backend.

## Selected projects

| Project | Engineering focus | Evidence |
| --- | --- | --- |
| [PayStream](https://github.com/pushpak261/paystream) | Java 21, Spring Boot, PostgreSQL, Kafka: idempotent payments, transactional outbox, replay-safe consumer and row locking. | [CI](https://github.com/pushpak261/paystream/actions/runs/50451976115) · [Operations](https://github.com/pushpak261/paystream/blob/main/docs/operations.md) |
| [Sports Club](https://github.com/pushpak261/sports-club) | Spring Boot, React, MySQL, Redis, Kafka: transactional inventory, retry-safe checkout, cache eviction and order events. | [CI](https://github.com/pushpak261/sports-club/actions/runs/50457320660) · [Operations](https://github.com/pushpak261/sports-club/blob/main/ops/README.md) |
| [AI Job Discovery](https://github.com/pushpak261/ai-job-discovery) | Python, FastAPI, React, BM25, Qdrant, Redis Streams: ranked retrieval, exact source citations and worker recovery. | [CI](https://github.com/pushpak261/ai-job-discovery/actions/runs/50459934257) · [Case study](case-studies/ai-job-discovery.md) |

### Verified engineering results

- **PayStream:** 200/200 retry receipt checks, 0 HTTP failures, 17.61 ms p95 in a four-user CI replay benchmark.
- **Sports Club:** concurrency tests verify that 40 purchase attempts cannot oversell 10 units; a platform benchmark completed 160/160 checks.
- **AI Job Discovery:** 40/40 synthetic retrieval requests, 0 failures, 56 ms p95 using Qdrant and the offline concept encoder.

These results are from controlled CI fixtures, not production throughput. The repositories include local Docker and deployment configuration; no paid cloud backend is deployed.

## Experience

**Mastek** · Software Engineer · Jun 2026–present  
Spring Boot microservices, AWS deployments, API testing and production support.

**VestalCode Softwares** · Software Developer · Apr–Sep 2025  
Multi-tenant APIs, rate limiting, OAuth2, caching and database indexing.

**Education:** PG-DAC, C-DAC Mumbai (2024) · B.E. Mechanical Engineering, D. Y. Patil College of Engineering, Pune (2023).

I used AI assistance for parts of the code, tests and documentation in these projects.
