# Playwright browser workflow

| Task | Interface | Evidence |
|---|---|---|
| Explore an unfamiliar page or follow a user journey from shell | `playwright-cli` from `@playwright/cli` | Page snapshots, action results, screenshots and viewport |
| Explore when the host exposes Playwright browser tools | Playwright MCP from `@playwright/mcp` | Navigation and interaction observations, structured snapshots and screenshots |
| Repeat a known workflow in the project or CI | Project Playwright Test command, typically `playwright test` | Named assertions, runner results, screenshots or traces as configured |

For exploration, start with an already working browser interface. Use CLI if shell is the available route, or MCP when its tools and session are available. Prefer the project runner for existing automated cases. If Playwright is unavailable, use an authorized live browser for the same UI actions and report any missing evidence. [Official Agent CLI](https://github.com/microsoft/playwright-cli) · [Official MCP](https://github.com/microsoft/playwright-mcp) · [Playwright Test CLI](https://playwright.dev/docs/test-cli)

## Run a scoped browser smoke check

Confirm the tool version or MCP server configuration, browser availability, permitted URL and test session. Use an isolated session for an unauthenticated smoke check or an authorized test account when needed. Select a small journey with a known visible result, such as opening and closing a filter panel. Verify initial state, action result and recovery, then retain scoped evidence as needed.

With the installed Agent CLI, use a unique session name and replace the illustrative URL with the scoped target. Use the current snapshot to find the actual reference.

```text
playwright-cli --help
playwright-cli -s=qa-smoke open http://127.0.0.1:3000
playwright-cli -s=qa-smoke resize 1280 800
playwright-cli -s=qa-smoke snapshot
playwright-cli -s=qa-smoke click <open-panel-ref>
playwright-cli -s=qa-smoke snapshot
playwright-cli -s=qa-smoke screenshot --filename=qa-smoke-panel-open.png
playwright-cli -s=qa-smoke click <close-panel-ref-from-latest-snapshot>
playwright-cli -s=qa-smoke snapshot
playwright-cli -s=qa-smoke close
```

With MCP, discover tools in the active session. Use `browser_navigate`, `browser_snapshot`, the relevant action tool such as `browser_click`, and a fresh snapshot to verify the result. Use `browser_take_screenshot` for visual evidence. Close the dedicated browser session when finished, including after failures. Refresh the snapshot after navigation or a meaningful state change before acting on a reference.

## Exercise a real user journey

1. Establish the rule source, actor, starting data, allowed actions and expected outcome. Select a normal path and a boundary, rejection or recovery path that targets a material risk.
2. Run the actions users actually take. Observe the UI result and, when in scope, read the record back after a reload or through an approved API or data interface. For a rejected action, check that the relevant record or business totals stayed unchanged.
3. Review the same journey under applicable display and input conditions. Inspect layout and action visibility from screenshots. Observe focus, keyboard operation, error feedback and recovery through interaction. Tie each finding to a task, design criterion or agreed requirement.
4. Record each method, expected and observed outcome, status and evidence. When the project has a regression runner and the user requests automation, turn stable outcomes into explicit assertions using its fixtures and conventions.

[Functional testing](functional-testing.md) · [UI/UX testing](ui-ux-testing.md) · [Web acceptance example](../examples/web-application.md)
