# MetaERP Demo Scenarios

## Scenario 1: Metadata-Driven Purchase Requisition Creation

Goal: prove that forms are rendered from metadata instead of object-specific hardcoded pages.

Flow:

1. Open the `Purchase Requisition` object.
2. Click `New`.
3. Show a generated form based on field definitions and the active page layout.
4. Save the record as `Draft`.
5. Verify that the activity timeline includes a `record_created` event.

Expected outcome:

- The form fields and section grouping come from metadata.
- The saved record appears with standard tabs: `Overview`, `Related`, `Activity`, `Approval`, `History`.

## Scenario 2: Approval Submission and Tracking

Goal: demonstrate approval workflow as a platform capability.

Flow:

1. Open a draft requisition with a positive total amount.
2. Click `Submit for Approval`.
3. The system resolves the active approval definition.
4. An approval instance is created and routed to the assigned approver.
5. Activity events are written for submission and state change.

Expected outcome:

- Requisition status changes to `Pending Approval`.
- Approval tab shows current step and assigned approver.
- Activity timeline shows submission history.

## Scenario 3: Approver Action

Goal: demonstrate approval state transitions and auditability.

Flow:

1. Sign in as an approver or use the approval inbox.
2. Open the pending approval item.
3. Approve the request.
4. The system completes the current step and evaluates whether more steps are required.

Expected outcome:

- Approval outcome is recorded.
- If the flow is complete, record status becomes `Approved`.
- Activity timeline shows approval action and any status transition.
- History view shows the approval-related field updates.

## Scenario 4: Requisition to Purchase Order Conversion

Goal: prove traceability across downstream procurement documents.

Flow:

1. Open an approved requisition.
2. Click `Create Purchase Order`.
3. Generate a purchase order and copy eligible lines.
4. Preserve the source linkage from PO lines to requisition lines.

Expected outcome:

- A new `Purchase Order` is created with source references.
- Related lists show upstream and downstream navigation.
- Activity timeline records the conversion event.

## Scenario 5: Goods Receipt and Stock Posting

Goal: demonstrate inventory movement tied to operational transactions.

Flow:

1. Open an issued purchase order.
2. Create a goods receipt.
3. Enter received quantities.
4. Post the receipt.
5. Generate stock ledger entries from each valid receipt line.

Expected outcome:

- Goods receipt status becomes `Posted`.
- Stock ledger entries reference the receipt and item.
- Inventory balance view reflects the new on-hand quantity.

## Scenario 6: Admin Layout Change

Goal: demonstrate platform configurability in the UI layer.

Flow:

1. Open `Layout Builder` for `Purchase Requisition`.
2. Add a new field section or reorder fields.
3. Save the layout.
4. Reopen a requisition record page.

Expected outcome:

- The record page reflects the updated layout without page-specific code changes.
- Existing records render with the new layout definition.

## Scenario 7: Approval Definition Versioning

Goal: show that configuration changes affect new records without mutating old process history.

Flow:

1. Open `Approval Builder` for `Purchase Requisition`.
2. Adjust the amount threshold or approver role.
3. Publish a new definition version.
4. Submit one old draft and one new draft created after the change.

Expected outcome:

- New submissions follow the new approval logic.
- Existing in-flight approvals retain the previously resolved process definition.
- Audit views distinguish process version history.

## Recommended Seed Data

- 3 vendors
- 8 items across 2 categories
- 2 warehouses
- 3 users: requester, manager approver, finance approver
- 1 active requisition approval definition with two-step conditional logic
- 1 approved requisition ready for PO conversion
- 1 issued purchase order ready for goods receipt

## Demo Success Checklist

- Metadata visibly drives form and page composition.
- Approval actions are easy to follow in the inbox and activity timeline.
- Upstream/downstream document relationships are visible.
- Stock ledger feels like a consequence of business actions, not an isolated table.
- Admin configuration changes are easy to demonstrate live.
