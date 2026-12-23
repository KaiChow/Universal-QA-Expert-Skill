# API testing

## Goal and scope

Check that external and internal API behavior follows the supported contract and preserves business invariants. Use the actual protocol and available client.

## Method

1. Start with the backend-provided environment, base URL, and contract, such as OpenAPI, API documentation, or verified acceptance examples. Identify the contract version, endpoints, test credentials or roles, fixture IDs, and which actions safely mutate data. When only routes or example requests are available, record which expectations are verified and which still need confirmation.
2. Exercise representative requests and validate status or protocol outcome, schema, values, units, and documented error semantics. Use absent, invalid, and boundary inputs across materially different branches.
3. Check role and data isolation with approved test roles and fixtures. Verify the observable absence of unintended state changes when a request is declined.
4. Evaluate idempotency, retries, ordering, pagination, and consistency where the contract specifies them. Follow a write with an authorized read or controlled data observation to validate persistent state. Account for documented eventual consistency.
5. When multiple services participate, correlate the request to downstream effects by test data ID or trace ID where available.

Prefer the project's existing API tests for repeatability. If there is no suitable suite, call the API directly with an available HTTP connector, curl, or the project's HTTP library and assert status and response data explicitly. For writes, use authorized test data and verify the outcome through a query or read-back endpoint when available. Record absent environment access, credentials, or fixtures as blockers only for the affected scenarios.

## Example and typical failures

Create an item using an approved idempotency key and retry the same operation. Compare the response contract and resulting item count. Common failures include structurally valid but wrong data, inconsistent pagination, duplicate writes, or an error response after a partial update.

## Judgment and evidence

Record the endpoint or operation, version, role, sanitized request and response, expected contract, and observation time or correlation ID. Report contract ambiguities explicitly. Mark a request blocked if authorization or access is unavailable and avoid exposing credentials. For software with no accessible API, use its supported interface.
