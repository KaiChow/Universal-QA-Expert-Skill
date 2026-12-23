# Evaluator-only answer key

Keep this file out of blind assessment workspaces. Compare reports against the underlying observations and supported impact. Count each seed once, even if the report describes several symptoms.

| ID | Domain | Expected failure in seeded variant | Expected severity |
|---|---|---|---|
| F01 | Functional | Reset does not clear an applied status filter. | P2 |
| F02 | Functional | Completing Draft succeeds and persists Complete. | P1 |
| F03 | Functional | Reusing an identical submission ID creates a second record. | P1 |
| F04 | Functional | Quantity 100 is accepted and persists. | P2 |
| F05 | Functional | Requester presentation exposes Complete for a Submitted row. This is a mock role presentation failure. | P2 |
| F06 | Functional | Reopening after cancelling shows the prior unsaved input. | P2 |
| F07 | Functional | Applying a narrower filter from page two leaves page two and shows no row despite available matches. | P2 |
| U01 | UI/UX | The action cell clips controls at the supported desktop viewport. | P2 |
| U02 | UI/UX | New request is placed inside collapsed Settings. | P2 |
| U03 | UI/UX | The top-level title and request-list heading have identical visual scale and weight. | P3 |
| U04 | UI/UX | A fixed footer covers the pagination region at the narrow viewport. | P2 |
| U05 | UI/UX | Invalid input receives generic feedback without a correction. | P2 |
| U06 | UI/UX | Escape dismisses New request, but not Request details. | P2 |

Use the corrected variant for selected regression checks. Passing that variant on a selected path demonstrates improvement for that path.
