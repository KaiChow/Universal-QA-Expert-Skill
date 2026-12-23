# Functional testing

## Goal and scope

Verify that business rules lead to the intended user-visible and persistent outcomes. Use the exposed interfaces needed to follow the behavior. A backend-only target can be assessed through its contracts and observable side effects.

## Method

1. Model the journey using actor, starting state, input, action, expected transition, and resulting data. Establish expectations from a requirement, interface contract, verified business rule, or established behavior within scope.
2. Exercise the successful path all the way to its result. Check persisted state when possible through an allowed read interface or controlled query. Verify that related values, derived totals, and connected records remain consistent.
3. Choose failure paths according to the rule. Cover missing and malformed inputs, precision and boundary values, unauthorized roles, invalid transitions, retries, repeated submits, and partial failures where relevant. Check rejected operations leave the expected state intact.
4. For searches, use records with known differences. Combine filters, sort across page boundaries, then reset from a later page. Check selected values, effective query, returned rows and totals, and pagination.
5. For batches, determine whether success is atomic or partial before testing. For concurrent or repeated actions, use isolated data, verify record counts and side effects, and record how overlap or retries were observed.

## Example and typical failures

Create a draft order, submit it, verify the state and visibility to an approver, then attempt a forbidden state change as the same ordinary account. Confirm rejection and unchanged state. If submission can be repeated, check whether another order or notification is created under the agreed duplicate-handling rule. Typical failures include filters left active after reset, impossible state transitions, duplicate records, and UI totals that differ from saved data.

## Judgment and evidence

Capture the rule source, role, input, before/after state, and observation from the running system. A click or success banner alone cannot verify persistence. If a necessary account, fixture, or write authorization is unavailable, mark the affected scenario BLOCKED and test remaining safe paths. For tasks confined to visual quality, use [UI/UX testing](ui-ux-testing.md).
