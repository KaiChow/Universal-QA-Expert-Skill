# Testing methodology

## Goal and scope

Turn business risks into a small set of checks with explicit expected outcomes. Use this method for a new target or when the requested depth is unclear.

## Method

1. List the decisions the assessment must support. Identify the roles, state changes, data invariants, integration points, and recent changes that could invalidate those decisions.
2. Prioritize severe, common, or hard-to-detect failures. Cover essential journeys first and state which lower-risk paths were deferred.
3. Choose techniques by the structure of the problem.

| Situation | Technique |
|---|---|
| Inputs share the same rule | Test representative valid and invalid equivalence classes. |
| A threshold changes behavior | Test immediately below, at, and immediately above it. |
| Several conditions jointly allow an action | Use a decision table and exercise each materially different outcome. |
| Prior events constrain later actions | Model allowed and forbidden state transitions. |
| A business result spans multiple components | Follow a representative end-to-end journey and verify its lasting outcome. |
| Requirements or failure paths are uncertain | Explore under a goal and time box. Record branches attempted and questions raised. |
| A known change affects existing behavior | Trace changed paths and adjacent invariants. See [regression testing](regression-testing.md). |

## Example and typical failures

For a purchase that needs approval above a threshold, test immediately around that threshold, exercise the relevant roles, and verify whether the order actually enters the expected state. Common defects include the wrong boundary operator, a rule enforced by only one interface, and partial updates after a failure.

## Judgment and evidence

Record the rule source and the case each technique was chosen to distinguish. Use observed results and the status rules in the main Skill. Where no trusted expectation is available, document the ambiguity or a potential risk. An activity with neither observable behavior nor a documented expectation can still support a discovery note.
