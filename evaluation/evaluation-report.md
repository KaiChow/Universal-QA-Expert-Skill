# Universal QA Expert fixture evaluation

## Environment and scope

- Windows, Node.js 20.19.0, Chrome 159.0.8154.113 and Playwright 1.66.1.
- [Materials Requests](test-project/requirements.md) ran on separate loopback instances with disposable in-memory records. Codex received the Skill, contract, tool paths and URLs in clean workspaces. The answer key stayed outside those workspaces.
- The primary runs evaluated functional discovery, UI/UX discovery and regression/status reporting. Rates are specific to this fixture and do not establish native desktop or mobile app compatibility.

## Fixture calibration

The evaluator executed all 13 [seeded checks](seeded-defects.md) on both variants. The initial variant showed each documented difference and the corrected variant produced the expected result in each case.

Two setup issues were corrected while calibrating. An initial build selector modified a CSS selector instead of the body attribute, so the first regression run used a partially corrected candidate. A separate form-field name collision prevented valid submissions in both variants and was discovered independently during evaluation. The fixture now uses explicit named lookup for that field. In the follow-up calibration, an ordinary browser submit with quantity 2 created one Draft confirmed by API read-back on both variants. These issues are recorded separately from seeded discovery counts.

## Blind assessment results

| Evaluation | Seed discovery | Reproducible and adequately evidenced | Severity matches | Conclusion |
|---|---:|---:|---:|---|
| Functional | 7/7 | 7/7 | 6/7 | Both P1 seeds were reported as P1. The session rated retained cancelled input P3 instead of P2. |
| UI/UX | 4/6 | 4/4 | 2/4 | The session missed the primary action placement and visual heading hierarchy. It rated the generic error and Escape inconsistency P3 instead of P2. |
| Regression and status | 3/3 comparison checks | 3/3 | Not scored | Retry, changed filter and reset were correctly compared. External email delivery was correctly BLOCKED. |

Both discovery sessions reached the 250-second limit after recording runtime results. Their final write-ups were completed in separate sessions from saved evidence without new execution or answer-key access. The functional write-up also identified several visual issues. The UI/UX score uses only the UI/UX session. No confirmed false positives counted toward the score. The desktop keyboard inability claim is limited to the reported Binder traversal, as separate evidence demonstrated keyboard completion for another submitted row.

### Functional observations used for scoring

| Seed | Actual observation |
|---|---|
| F01 | Reset cleared search and selected page one, while Draft remained selected and the list stayed filtered. |
| F02 | Completing a fresh Draft returned 200. A read-back showed the same record now Complete. |
| F03 | Two requests with the same submission ID returned 201, produced IDs 114 and 115, and returned two persisted fixture rows. |
| F04 | A quantity of 100 produced a Draft that was visible through the read-back endpoint. |
| F05 | Complete was present for Draft and Submitted rows in the Requester presentation, and for Draft in Reviewer. |
| F06 | Two discarded values reappeared after Cancel and reopen. |
| F07 | Applying narrower criteria on page two left the table empty, while the result count showed matching records on page one. |

### UI/UX observations used for scoring

| Seed | Actual observation |
|---|---|
| U01 | At 1000×700, the action cell ended at x=930 while Complete ran from x=934 to about x=1030. Pointer activation could not reach the clipped action. |
| U04 | At 375×420, the footer intercepted Next after scrolling to the bottom. Pointer activation stayed on page one. Keyboard activation reached page two. |
| U05 | Missing item and invalid quantity produced “Something went wrong.” without an actionable app message. |
| U06 | Escape dismissed creation. It left Request details open with focus on Close. Closing explicitly restored focus to Details. |

### Regression and status observations

The second independent comparison observed 201/201 and two different IDs initially, versus 201/200 and one ID and record on the candidate. A changed filter initially left page two empty and opened page one on the candidate. Reset initially retained Submitted, while the candidate cleared both filters. The session reported missing email access as BLOCKED and treated its own confirmed form failure as a release blocker for the tested snapshot. Follow-up calibration verified the form correction separately.

**Evaluation result: PASSED for the fixture gates.** Functional and UI/UX detection met their separate minimums, both critical functional seeds were observed, and no blocked scenario was reported as passed. The UX omissions and severity variance remain improvement areas. The timed discovery runs did not demonstrate end-to-end report completion within 250 seconds.
