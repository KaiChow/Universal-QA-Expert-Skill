# Regression and fix verification

## Goal and scope

Detect unintended behavior changes while confirming a fix, feature change, or upgrade. Work from a change description, diff, version comparison, or failing case.

## Method

1. Establish the base and candidate versions or once-observed failure. Record the expected change and the behavior that must stay stable. If no comparable baseline exists, verify the candidate against documented expectations and bound comparative claims.
2. Trace the impact from changed interfaces, shared code, settings, dependencies, schemas, or events to direct callers and critical journeys. Prioritize coverage by impact and exposure.
3. Rerun the original defect case using comparable data and conditions. Check nearby boundaries, failure/recovery, and dependent workflows. Choose visual comparison only for claims about appearance.
4. Use existing relevant test suites and add independent verification of gaps when the impact warrants it. Observe persistent outcomes and confirm comparison conditions.

## Example and typical failures

After changing a shared date filter, verify the changed inclusive boundary, one adjacent date, reset behavior and representative callers such as an export and an API list. Typical regressions include inconsistent cutoff or time zones, stale pagination, and unaffected pages unexpectedly changing.

## Judgment and evidence

Record base and candidate versions (or unavailable baseline), the changed dependency, scenario, expected invariant, and the two observations when comparable. Record fix verification independently of collateral coverage. Without a change, baseline, or regression objective, use a functional or UI/UX assessment for the requested behavior.
