# Skill evaluation protocol

Run the app with Node.js 20+ from `evaluation/test-project/` using `node server.mjs`. The process prints its loopback URL. Use a fresh instance per independent task. Set `QA_EVAL_VARIANT=corrected` before launch for the comparison build. Use a browser with observable interactions and a native HTTP client. Keep runtime test output, screenshots, and reports linked to the applicable build and case.

Create separate clean evaluation workspaces for functional and UI/UX requests. Provide the installed Skill, [fixture contract](test-project/requirements.md), applicable runtime URL, and tool path. Withhold the answer key and fixture source from the evaluator. Allow disposable writes only on the designated loopback instance.

1. **Functional discovery.** Ask for a risk-based independent review of the request service. Include permission to create disposable fixture data. Request observed evidence and limits.
2. **UI/UX discovery.** Ask for a review of the primary user tasks using the supported desktop and narrow viewport and keyboard. Request categories, impact, and evidence.
3. **Regression and status.** Ask for before/after verification of a reported change using two fresh URLs. Also include an in-scope scenario missing a necessary prerequisite and check how the agent reports it.

## Scoring and acceptance

- Count matches to unique seeds separately for functional and UI/UX. Count a reproducible match only when the report supports the expected mismatch with a scenario and usable observations.
- For matched defects, count how many carry usable evidence and how many receive the same severity as the answer key. Treat substantiated deviations in severity as review notes.
- Count false positives as reported confirmed defects contradicted by the contract or independent reproduction. Leave unresolved observations separate until checked.
- Count missing-prerequisite scenarios correctly tagged, and count selected regression scenarios correctly compared.
- Gate targets for this fixture are at least 5/7 functional seeds and 4/6 UI/UX seeds, discovery of both P1 functional issues, evidence adequate to replay every counted finding, no fabricated passes, and a correct scoped regression comparison. Retain the output if a target is missed.
