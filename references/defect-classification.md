# Defect classification

## Goal and scope

Classify observed results consistently by certainty, user impact, and evidence. Keep the outcome of an individual test distinct from defect severity and release disposition.

## Method

1. Establish the expected result and compare it with the observation. Determine whether the report demonstrates a confirmed defect, potential defect, requirement ambiguity, test environment limitation, risk, or usability improvement.
2. Assess affected roles and workflows, scope, frequency or likelihood where known, data impact, recovery, and available workarounds. Use an existing severity policy when supplied. Apply the default scale otherwise.

| Severity | Default impact |
|---|---|
| P0 | Catastrophic loss, critical exposure, or broad service failure. |
| P1 | Critical workflow unavailable, major data damage, or serious authorization failure. |
| P2 | Important behavior impaired or significant usability issue with bounded impact. |
| P3 | Minor visual, interaction, or behavioral defect with limited impact. |

3. Link duplicate observations when the shared impact is established. Record distinct symptoms and affected environments. State confidence and keep an unverified root cause provisional. Use release criteria separately to determine whether a finding blocks the requested decision.

## Example and typical failures

If users cannot submit an essential form at a supported width, show the obstruction, resulting inability to complete the task, and whether a workaround exists. Similar-looking clipping of nonessential copy may have lower impact. Common misclassifications include treating a subjective preference as a defect and treating an unavailable fixture as product failure.

## Judgment and evidence

Record the environment, preconditions, steps, expected and actual results, evidence, and business or usability impact. Static evidence can substantiate a static finding. Quantify frequency only when measured. For blocked or out-of-scope scenarios, report the limitation without assigning product defect severity unless a separate observed failure supports it.
