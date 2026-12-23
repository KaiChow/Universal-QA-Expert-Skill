# Defensive security verification

## Goal and scope

Review how a system protects identity, data, and privileged actions. Use authorized source, configuration, approved test roles, and controlled fixtures. Keep tests within the defined assessment scope.

## Method

1. Identify affected assets, roles, trust boundaries, and expected access decisions. Establish which defense or configuration owns each requirement.
2. Review whether sensitive decisions are enforced at the relevant service or platform boundary. Inspect validation, safe file handling, and secret handling defensively. Evaluate how configuration affects these protections.
3. Validate intended behavior using authorized QA fixtures and documented operations. Check normal allowed access, expected access refusal for a role or session, and whether returned fields match the account's documented visibility.
4. Review relevant sanitized output for inadvertent exposure, including normal errors, logs, configuration and audit records. Preserve environment and version information.

## Example and typical failures

Use an ordinary test role to verify that a documented manager-only action is unavailable and that manager-only fields are omitted from its authorized views. Review whether the approved role matrix is enforced at the service boundary and whether expected audit records omit sensitive material.

## Judgment and evidence

Use an approved policy or role matrix as the expected outcome. Record role, fixture, relevant code or configuration, and observed behavior without including secrets or private data. Keep suspected weaknesses identified by inspection as static findings unless supported by evidence appropriate to the claim. If access, data, or authorization is insufficient, continue with permitted defensive inspection and document the gap.
