# Pushpak Pandharpatte

**Java backend and full-stack engineer · Pune, India**

I work on Spring Boot microservices at Mastek, where I deploy services to AWS and troubleshoot production issues. My projects explore problems I care about in backend work, especially how to keep data consistent when a request fails or gets retried.

Open to Java backend and full-stack roles. [LinkedIn](https://www.linkedin.com/in/pushpak261) · [Email](mailto:pushpak262001@gmail.com)

## Selected projects

### [PayStream](https://github.com/pushpak261/java-transaction-ledger) · Event-driven payments

**Java 21 · Spring Boot · PostgreSQL · Kafka · Flyway · Spring Security · Docker · Kubernetes**

If a client times out and retries a payment, the account should be debited only once. PayStream’s Spring Boot API returns the original receipt when the same request arrives with the same idempotency key.

In the [Docker Compose test](https://github.com/pushpak261/java-transaction-ledger/actions/runs/50451976115), the client submits the same simulated ₹12.50 transfer twice. The test waits for Kafka delivery, then checks that account activity shows **one transfer totaling ₹12.50**. Separate tests verify rollback, duplicate event delivery, concurrent payments, and that customers cannot debit another account. Flyway migration tests preserve existing balances and journal entries across schema upgrades.

The [k6 CI benchmark](https://github.com/pushpak261/java-transaction-ledger/actions/runs/50451976115) confirmed 200/200 retry receipt checks, zero HTTP failures and 17.61 ms p95 latency in a short four-user replay workload. Prometheus and Jaeger help inspect the event pipeline, while [Kubernetes and Terraform checks](https://github.com/pushpak261/java-transaction-ledger/actions/runs/50451976138) validate a local deployment and optional AWS configuration. No AWS resources have been deployed.

[Operations walkthrough](https://github.com/pushpak261/java-transaction-ledger/blob/main/docs/operations.md)

[Transfer service](https://github.com/pushpak261/java-transaction-ledger/blob/main/spring-api/src/main/java/dev/portfolio/ledger/api/TransferService.java) · [Outbox relay](https://github.com/pushpak261/java-transaction-ledger/blob/main/spring-api/src/main/java/dev/portfolio/ledger/api/EventRelay.java) · [Integration tests](https://github.com/pushpak261/java-transaction-ledger/blob/main/spring-api/src/test/java/dev/portfolio/ledger/api/LedgerIntegrationTest.java) · [Run with Kafka](https://github.com/pushpak261/java-transaction-ledger/tree/main/spring-api#postgresql-and-kafka) · [CI results](https://github.com/pushpak261/java-transaction-ledger/actions/workflows/spring-api-ci.yml)

### [SportsHub](https://github.com/pushpak261/sports-club-deployed) · Commerce and order processing

**Java 21 · Spring Boot · React · MySQL · Redis · Kafka · Flyway · Docker · Kubernetes**

Checkout calculates prices from the catalog and reserves stock in the same transaction as the order. Product rows are locked in ID order, while customer-scoped idempotency keys prevent retries from creating duplicate reservations. Cancelling a pending item restores stock once.

The database tests put 40 purchase attempts against 10 available units and verify 10 committed orders. The [platform CI job](https://github.com/pushpak261/sports-club-deployed/actions/runs/50457148229/job/155688182354) exercised Redis cache eviction and quota enforcement, Kafka delivery through a transactional outbox, Flyway migrations, authorization, cancellation and Prometheus/Grafana. A four-user k6 run completed **160/160 checks, zero HTTP failures and 67.83 ms p95**; the database retained exactly 80 new benchmark orders with 20 units left. These are disposable CI results, not production capacity claims.

[Checkout service](https://github.com/pushpak261/sports-club-deployed/blob/main/src/main/java/com/ecommerce/sportshub/service/impl/OrderItemServiceImpl.java) · [MySQL integration tests](https://github.com/pushpak261/sports-club-deployed/blob/main/src/test/java/com/ecommerce/sportshub/service/impl/InventoryIntegrationTest.java) · [Operations guide](https://github.com/pushpak261/sports-club-deployed/blob/main/ops/README.md) · [CI](https://github.com/pushpak261/sports-club-deployed/actions/workflows/checkout-tests.yml)

### [AI Job Discovery](https://github.com/pushpak261/ai-job-discovery) · Explainable retrieval platform

**Python · FastAPI · React · TypeScript · BM25 · Qdrant · Redis Streams · Docker · Prometheus**

Job listings often describe the same opening differently. The ranking service combines lexical and semantic retrieval with structured skill coverage, preserves source IDs behind evidence, and surfaces conflicting requirements separately. A versioned API returns exact source quotations with character offsets rather than inventing qualifications. The default offline encoder uses curated concepts; learned embeddings and local LLM drafts are optional.

In the [platform CI run](https://github.com/pushpak261/ai-job-discovery/actions/runs/50459934257/job/155696971336), Qdrant performed batch-scoped vector retrieval and an abandoned Redis Streams job was reclaimed by a worker. Tests checked idempotency, credential isolation, expiration, rate limiting and exact citations. A four-client benchmark completed **40/40 requests, zero failures and 56 ms p95** using fictional listings and the offline encoder. The separate [evaluation fixtures](https://github.com/pushpak261/ai-job-discovery/tree/main/evaluation) compare TF-IDF, BM25/skill ranking and curated concept paraphrases; these small synthetic tests are not real-world hiring accuracy measurements.

[Semantic retrieval](https://github.com/pushpak261/ai-job-discovery/blob/main/job_discovery/semantic.py) · [Queue implementation](https://github.com/pushpak261/ai-job-discovery/blob/main/job_discovery/queue.py) · [Operations guide](https://github.com/pushpak261/ai-job-discovery/blob/main/ops/discovery/README.md) · [CI](https://github.com/pushpak261/ai-job-discovery/actions/workflows/ci.yml)

## Experience

**Mastek** · Software Engineer · Jun 2026–present  
Spring Boot microservices, AWS deployments, API testing and production support.

**VestalCode Softwares** · Software Developer · Apr–Sep 2025  
Multi-tenant APIs, rate limiting, OAuth2, caching and database indexing.

## Education

PG-DAC, Centre for Development of Advanced Computing (C-DAC), Mumbai · 2024

B.E. Mechanical Engineering, D. Y. Patil College of Engineering, Pune · 2023

I used AI assistance for parts of the code, tests and documentation in these projects.
