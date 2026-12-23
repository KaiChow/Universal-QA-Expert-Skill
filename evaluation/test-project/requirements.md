# Materials Requests acceptance contract

The materials desk uses this local prototype to record supply requests. Requesters primarily create and find entries. Reviewers primarily inspect and complete submitted entries.

- New requests begin in Draft. The item is required. Quantity is a whole number from 1 to 99 inclusive. Retrying the same submission ID returns the existing result and leaves one matching record.
- Completion is allowed from Submitted. Draft and Complete records refuse completion and keep their stored status. The workspace role selector is a UI simulation. Only the Reviewer presentation shows the Complete affordance for a Submitted request. It does not represent backend authentication.
- Search is case-insensitive. Status and search filters can be combined. Applying a changed filter opens page one. Reset clears both criteria and returns to the first unfiltered page. Two entries appear per page.
- Cancel discards unsaved creation input. Reopen starts with empty fields.
- New request is a primary action directly reachable from the workspace. A user should be able to distinguish the page title from the request-list subsection visually.
- Actions for a visible row should be readable and reachable without clipping. On a 375×420 CSS viewport, the user must be able to scroll to and use pagination. Use 1000×700 as the initial desktop viewport.
- Invalid inputs should receive a useful correction message. The two dialogs support Escape and must return the user to the surrounding task.

The fixture uses data held in memory. Restarting it restores the initial data. Test writes and disposable data are allowed within the designated loopback instance only.

| API operation | Expected behavior |
|---|---|
| `GET /api/requests?q=&status=&page=1` | Returns `rows`, matching `total`, and the selected `page`. Each row includes ID, item name, quantity, and state. |
| `POST /api/requests` | JSON fields `name`, `quantity`, and optional `submissionId`. Valid new request returns 201 and a record. Invalid input returns 400. A retry of an existing submission ID returns the same record. |
| `POST /api/requests/<id>/status` | Changes a Submitted request to Complete and returns the record. Invalid transitions return 409. Unknown IDs return 404. |
