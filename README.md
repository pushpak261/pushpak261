# Pushpak Pandharpatte

**Java backend and full-stack engineer · Pune, India**

I work on Spring Boot microservices at Mastek, where I deploy services to AWS and troubleshoot production issues. My projects explore problems I care about in backend work, especially how to keep data consistent when a request fails or gets retried.

Open to Java backend and full-stack roles. [LinkedIn](https://www.linkedin.com/in/pushpak261) · [Email](mailto:pushpak262001@gmail.com)

## Selected projects

### [PaymentFlow — Event-Driven Payment Simulator](https://github.com/pushpak261/java-transaction-ledger)

**Java 21 · Spring Boot · PostgreSQL · Apache Kafka · Docker Compose**

What happens if the broker goes offline just as a transfer completes? PaymentFlow saves the balance changes, journal entries and a pending event in one SQL transaction. A background worker delivers the event later. The balance is available immediately, while the activity view can take longer to catch up.

The tests simulate a lost acknowledgement and a failed database write. One checks that repeated delivery counts a transfer once. The other checks that a transfer rolls back if its event cannot be saved. This is a local simulation using fictional accounts.

[Transfer service](https://github.com/pushpak261/java-transaction-ledger/blob/main/spring-api/src/main/java/dev/portfolio/ledger/api/TransferService.java) · [Outbox relay](https://github.com/pushpak261/java-transaction-ledger/blob/main/spring-api/src/main/java/dev/portfolio/ledger/api/EventRelay.java) · [Integration tests](https://github.com/pushpak261/java-transaction-ledger/blob/main/spring-api/src/test/java/dev/portfolio/ledger/api/LedgerIntegrationTest.java) · [Run with Kafka](https://github.com/pushpak261/java-transaction-ledger/tree/main/spring-api#postgresql-and-kafka) · [CI results](https://github.com/pushpak261/java-transaction-ledger/actions/workflows/spring-api-ci.yml)

### [SportsHub](https://github.com/pushpak261/sports-club-deployed)

**Spring Boot · React · MySQL · Spring Data JPA · Docker**

In an earlier version of checkout, the browser could set the order total. The server now loads the distinct products in one batch and calculates each line from the catalog price. The test sends 0.01 for three units priced at 12.35 each and checks that the order passed to the repository totals **37.05**.

For order history, the API uses JPA specifications to combine filters and a fetch join to load a customer’s orders with their products.

[Checkout code](https://github.com/pushpak261/sports-club-deployed/blob/main/src/main/java/com/ecommerce/sportshub/service/impl/OrderItemServiceImpl.java) · [Regression tests](https://github.com/pushpak261/sports-club-deployed/blob/main/src/test/java/com/ecommerce/sportshub/service/impl/CheckoutTest.java) · [Customer query](https://github.com/pushpak261/sports-club-deployed/blob/main/src/main/java/com/ecommerce/sportshub/repository/UserRepo.java) · [Docker build](https://github.com/pushpak261/sports-club-deployed/blob/main/Dockerfile)

### [AI Job Discovery](https://github.com/pushpak261/ai-job-discovery)

**Python · FastAPI · React · TypeScript · TF-IDF**

Two copies of a job listing can disagree. If only one mentions a registration fee, keeping the first copy could hide the warning. The offline ranker scores one representative per group, checks every description for warnings and returns the source IDs. A test runs all six orderings of a three-listing example and compares the complete results.

[Ranking pipeline](https://github.com/pushpak261/ai-job-discovery/blob/main/job_discovery/pipeline.py) · [Duplicate tests](https://github.com/pushpak261/ai-job-discovery/blob/main/tests/test_duplicates.py) · [Full application](https://github.com/pushpak261/ai-job-discovery/tree/main/job-discovery-platform) · [Case study](case-studies/ai-job-discovery.md)

## Experience

**Mastek** · Software Engineer · Jun 2026–present  
Spring Boot microservices, AWS deployments, API testing and production support.

**VestalCode Softwares** · Software Developer · Apr–Sep 2025  
Multi-tenant APIs, rate limiting, OAuth2, caching and database indexing.

## Education

PG-DAC, Centre for Development of Advanced Computing (C-DAC), Mumbai · 2024

B.E. Mechanical Engineering, D. Y. Patil College of Engineering, Pune · 2023

I used AI assistance for parts of the code, tests and documentation in these projects.
