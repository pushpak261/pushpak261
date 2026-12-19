# Pushpak Pandharpatte

I’m a software engineer in Pune. I work on Java and Spring Boot services at Mastek, where my work includes deploying to AWS and troubleshooting production issues.

I’m open to backend and full-stack roles. [LinkedIn](https://www.linkedin.com/in/pushpak261) · [Email](mailto:pushpak262001@gmail.com)

## Projects

### [SportsHub](https://github.com/pushpak261/sports-club-deployed)

A sports store built with Spring Boot, MySQL and React. One bug in checkout let the browser set the order total. The order service now fetches the products in one batch and calculates each line from the catalog price. The regression test sends a total of 0.01 and checks that the order saved by the service comes to 37.05.

[Order service](https://github.com/pushpak261/sports-club-deployed/blob/main/src/main/java/com/ecommerce/sportshub/service/impl/OrderItemServiceImpl.java) · [Checkout tests](https://github.com/pushpak261/sports-club-deployed/blob/main/src/test/java/com/ecommerce/sportshub/service/impl/CheckoutTest.java)

### [Java Transaction Ledger](https://github.com/pushpak261/java-transaction-ledger)

What happens if a transfer succeeds but the client times out? In this Java 21 simulation, retrying the same request with the same key returns the first receipt. The tests also cover two withdrawals competing for the same balance. A separate Spring Boot version uses JDBC transactions and row locks.

[Concurrency tests](https://github.com/pushpak261/java-transaction-ledger/blob/main/src/test/java/dev/portfolio/ledger/LedgerTest.java) · [Try the REST API](https://github.com/pushpak261/java-transaction-ledger/tree/main/spring-api) · [Design notes](https://github.com/pushpak261/java-transaction-ledger/blob/main/docs/design-notes.md)

### [AI Job Discovery](https://github.com/pushpak261/ai-job-discovery)

A Python and React app for comparing job listings with a skills profile. A tricky case is when two copies of a listing disagree. If only one mentions a registration fee, dropping that copy can hide the warning. The offline ranker checks both descriptions and shows which listings contributed to the result.

[Ranking code](https://github.com/pushpak261/ai-job-discovery/blob/main/job_discovery/pipeline.py) · [Duplicate tests](https://github.com/pushpak261/ai-job-discovery/blob/main/tests/test_duplicates.py) · [Full application](https://github.com/pushpak261/ai-job-discovery/tree/main/job-discovery-platform) · [Case study](case-studies/ai-job-discovery.md)

## Experience

**Mastek** · Software Engineer · Jun 2026–present  
Spring Boot microservices, AWS deployments, API testing and production support.

**VestalCode Softwares** · Software Developer · Apr–Sep 2025  
Multi-tenant APIs, rate limiting, OAuth2, caching and database indexing.

## Education

PG-DAC, Centre for Development of Advanced Computing (C-DAC), Mumbai · 2024

B.E. Mechanical Engineering, D. Y. Patil College of Engineering, Pune · 2023

I used AI assistance for parts of the code, tests and documentation in these projects.
