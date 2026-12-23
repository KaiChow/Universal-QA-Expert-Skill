# Test a backend-provided API

Use the backend's test base URL, API contract, roles, and fixtures. Select the project's existing test runner when it already provides suitable assertions. Otherwise use an available HTTP connector, curl, or the project's HTTP library.

## Example

For an inventory service, substitute the backend's documented operation and known fixture ID for this illustrative path.

1. Read a known item and assert the documented status, identifier, and relevant quantity or state against the supplied fixture.
2. Read a nonexistent item and verify the backend's documented error response. Use an existing test role when verifying access expectations.
3. If an inventory change is in scope and a disposable fixture is authorized, record the starting state, invoke the permitted operation, and read the item again. Verify the final quantity and any documented retry invariant. A response acknowledgment does not establish that the inventory changed.
4. Record the target, contract or expected result source, role, sanitized request and response, and any read-back evidence. If only read operations are available, report which state-changing scenarios could not be executed.

[API testing method](../references/api-testing.md) · [Local HTTP tool smoke test](tool-smoke.mjs)
