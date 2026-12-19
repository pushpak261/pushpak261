# Technical review guide

A quick path from each design decision to the source, test coverage and limitations. The examples are portfolio projects, not employer code or live financial, commerce or hiring systems.

## PayStream — transactional correctness and event delivery

**Question:** How can a payment survive a timeout without debiting an account twice?

1. Start with [TransferService](https://github.com/pushpak261/paystream/blob/main/spring-api/src/main/java/dev/portfolio/ledger/api/TransferService.java). A transaction writes balances, journal entries, receipt and pending event together.
2. Read the [integration tests](https://github.com/pushpak261/paystream/blob/main/spring-api/src/test/java/dev/portfolio/ledger/api/LedgerIntegrationTest.java): `identicalReplayReturnsSameReceipt`, `concurrentIdenticalRequestsApplyOnce`, `outboxFailureRollsBackPostedTransfer`, and `unrelatedAccountsCanCommitWhileFirstTransferIsOpen`.
3. Follow [EventRelay](https://github.com/pushpak261/paystream/blob/main/spring-api/src/main/java/dev/portfolio/ledger/api/EventRelay.java) and [ActivityProjection](https://github.com/pushpak261/paystream/blob/main/spring-api/src/main/java/dev/portfolio/ledger/api/ActivityProjection.java). The relay may publish a duplicate; the projection is replay-safe rather than claiming exactly-once delivery.

[Local setup and operations](https://github.com/pushpak261/paystream/blob/main/docs/operations.md) · [Spring API CI](https://github.com/pushpak261/paystream/actions/workflows/spring-api-ci.yml)

**Trade-off:** the balance is committed before asynchronous activity appears. The replay benchmark uses repeated requests, not independent payment writes. Local infrastructure is not a deployed financial service.

## Sports Club — concurrent inventory and checkout reliability

**Question:** How can 40 buyers compete for ten available units without overselling?

1. Read [OrderItemServiceImpl](https://github.com/pushpak261/sports-club/blob/main/src/main/java/com/ecommerce/sportshub/service/impl/OrderItemServiceImpl.java). The server calculates prices from the catalog; product rows are locked in a stable order and stock/order writes share a transaction.
2. Inspect [InventoryIntegrationTest](https://github.com/pushpak261/sports-club/blob/main/src/test/java/com/ecommerce/sportshub/service/impl/InventoryIntegrationTest.java): `concurrentCheckoutNeverOversells`, `rejectedCartRollsBackEarlierStockUpdate`, `concurrentIdempotencyKeysProduceOneOrder`, and `retryAndCancellationDoNotDoubleReserveOrRestock`.
3. Inspect [OutboxService](https://github.com/pushpak261/sports-club/blob/main/src/main/java/com/ecommerce/sportshub/events/OutboxService.java) and [Redis checkout limit tests](https://github.com/pushpak261/sports-club/blob/main/src/test/java/com/ecommerce/sportshub/config/RedisCheckoutLimitTest.java).

[Local operations](https://github.com/pushpak261/sports-club/blob/main/ops/README.md) · [Checkout CI](https://github.com/pushpak261/sports-club/actions/workflows/checkout-tests.yml)

**Trade-off:** fixed-window rate limits can allow bursts at window boundaries; cache freshness is not the source of checkout correctness. Orders are simulated cash-on-delivery, not payment capture.

## AI Job Discovery — retrieval quality and failure recovery

**Question:** How can a ranking service explain a match without inventing qualifications?

1. Read [semantic retrieval](https://github.com/pushpak261/ai-job-discovery/blob/main/job_discovery/semantic.py) and [grounding](https://github.com/pushpak261/ai-job-discovery/blob/main/job_discovery/grounding.py). The ranking service retains source references and validates evidence.
2. Review [semantic tests](https://github.com/pushpak261/ai-job-discovery/blob/main/tests/test_semantic.py): `test_concept_retrieval_and_exact_citation`, `test_qdrant_batch_filter_and_cleanup`, and `test_local_llm_invalid_citation_falls_back`.
3. Follow [Redis Streams queue](https://github.com/pushpak261/ai-job-discovery/blob/main/job_discovery/queue.py), [service tests](https://github.com/pushpak261/ai-job-discovery/blob/main/tests/test_service.py) and [ranking evaluation fixtures](https://github.com/pushpak261/ai-job-discovery/tree/main/evaluation).

[Local operations](https://github.com/pushpak261/ai-job-discovery/blob/main/ops/discovery/README.md) · [Discovery CI](https://github.com/pushpak261/ai-job-discovery/actions/workflows/ci.yml) · [Case study](case-studies/ai-job-discovery.md)

**Trade-off:** the default CI uses a deterministic concept encoder and synthetic listings; it does not establish real-world model quality. Optional learned embeddings and local LLM support need independently evaluated model assets.

## Try the examples

The [interactive portfolio](https://pushpak261.github.io/pushpak261/) is a lightweight browser-only simulation of these decisions. Test results and source links above refer to the actual backend implementations. The linkable simulations do not connect to real services or collect personal data.
