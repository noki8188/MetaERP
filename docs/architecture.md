# MetaERP Architecture Blueprint

## 1. Product Positioning

MetaERP is a Salesforce-style ERP platform prototype focused on procurement and inventory workflows. The product is meant to prove a design thesis:

- ERP can be modeled around reusable business objects.
- Enterprise UI can be rendered from metadata.
- Workflow, approval, and audit capabilities should be platform services.
- Admin configuration should shape behavior without direct code changes.

This is a product-prototype architecture, so the design optimizes for clarity, extensibility, and demonstrable platform concepts over real-world ERP edge-case completeness.

## 2. MVP Narrative

The MVP should support one complete business loop:

1. Maintain vendor and item master data.
2. Create a Purchase Requisition with one or more lines.
3. Submit the requisition for approval.
4. Approve or reject it through a configurable approval process.
5. Convert approved demand into a Purchase Order.
6. Receive goods against the order.
7. Create stock ledger entries from the receipt transaction.
8. Trace everything through a unified activity timeline and history view.

If this flow works cleanly and can be partially reconfigured through metadata, the MVP is successful.

## 3. Architectural Principles

### Object-First

Every major feature starts with an object model and standard record lifecycle rather than a one-off page or endpoint.

### Metadata Before Hardcoding

Whenever possible, page rendering, list columns, field visibility, and approval routing should come from metadata definitions rather than bespoke UI logic.

### Platform Services as Shared Capabilities

Approval handling, activity logging, history capture, numbering, and status transitions should be implemented once and reused across objects.

### Opinionated but Bounded MVP

The system should feel platform-like, but the implementation should stay constrained. Avoid building generic engines that are not visible in the demo story.

## 4. Domain Model

### Core Business Objects

| Object | Purpose |
| --- | --- |
| `Vendor` | Supplier master record |
| `VendorContact` | Supplier contact details |
| `Item` | Purchased or stocked material / SKU |
| `Warehouse` | Inventory location |
| `PurchaseRequisition` | Internal request for procurement |
| `PurchaseRequisitionLine` | Requested items and quantities |
| `PurchaseOrder` | External procurement order |
| `PurchaseOrderLine` | Ordered line details |
| `GoodsReceipt` | Receipt transaction document |
| `GoodsReceiptLine` | Received item details |
| `StockLedgerEntry` | Inventory movement record |

### Platform Objects

| Object | Purpose |
| --- | --- |
| `ObjectDefinition` | Master metadata for an object |
| `FieldDefinition` | Field schema and rendering rules |
| `PageLayout` | Tabs, sections, and related lists for detail pages |
| `ListViewDefinition` | Default columns, filters, sorts |
| `ApprovalProcessDefinition` | Approval process root |
| `ApprovalStepDefinition` | Ordered approval steps |
| `PicklistValue` | Configurable enumerations |
| `Role` | Org role hierarchy anchor |
| `User` | Application user |
| `PermissionSet` | Permission grouping |

### Operational / Audit Objects

| Object | Purpose |
| --- | --- |
| `ActivityLog` | Shared event stream across records |
| `RecordComment` | User comments |
| `AttachmentRef` | File references |
| `ChangeHistory` | Field-level history |
| `Notification` | User alerts |
| `Task` | Actionable work item |

## 5. Shared Record Contract

Business records should follow a common shape:

```ts
type BaseRecord = {
  id: string;
  objectType: string;
  status: string;
  ownerId?: string;
  approvalStatus?: "not_required" | "draft" | "pending" | "approved" | "rejected";
  createdBy: string;
  createdAt: string;
  updatedBy: string;
  updatedAt: string;
  isDeleted: boolean;
};
```

Object-specific records can extend this contract with custom fields and object-level invariants.

## 6. Relationship Design

Key relationships for the MVP:

- `PurchaseRequisition` 1:N `PurchaseRequisitionLine`
- `PurchaseOrder` 1:N `PurchaseOrderLine`
- `GoodsReceipt` 1:N `GoodsReceiptLine`
- `GoodsReceiptLine` N:1 `PurchaseOrderLine`
- `GoodsReceiptLine` 1:N `StockLedgerEntry`
- `ActivityLog` polymorphically references any record via `targetObjectType` and `targetRecordId`

Important traceability links:

- `PurchaseOrderLine.sourceRequisitionLineId`
- `GoodsReceipt.sourcePurchaseOrderId`
- `StockLedgerEntry.sourceDocumentType`
- `StockLedgerEntry.sourceDocumentId`

## 7. Metadata Layers

### Object Metadata

Defines labels, icons, enabled platform features, and primary record naming behavior.

Suggested fields:

- `objectKey`
- `label`
- `labelPlural`
- `icon`
- `recordNameField`
- `features.approval`
- `features.activity`
- `features.history`

### Field Metadata

Controls field behavior and rendering.

Suggested fields:

- `objectKey`
- `fieldKey`
- `label`
- `type`
- `required`
- `readonly`
- `defaultValue`
- `listVisible`
- `detailVisible`
- `createVisible`
- `editVisible`
- `picklistKey`
- `lookupObjectKey`

### Layout Metadata

Controls record page composition.

Suggested shape:

- `objectKey`
- `layoutKey`
- `tabs[]`
- `tabs[].sections[]`
- `tabs[].relatedLists[]`

### List View Metadata

Controls table layout and saved filters.

Suggested fields:

- `objectKey`
- `viewKey`
- `label`
- `columns`
- `defaultSort`
- `filters`
- `isDefault`

### Approval Metadata

Defines process entry rules, approver logic, and final actions.

Suggested fields:

- `objectKey`
- `processKey`
- `entryCriteria`
- `steps`
- `finalActions`
- `version`
- `isActive`

## 8. UI Information Architecture

### End-User Navigation

- Home / Command Center
- Objects
- Approval Inbox
- Tasks
- Notifications

### Admin Navigation

- Object Manager
- Layout Builder
- List View Builder
- Approval Builder
- Picklists
- Users / Roles / Permissions
- Audit Explorer

### Standard Record Page

Each record page should follow the same high-level structure:

- Highlights panel
- Primary actions
- Tabs:
  - `Overview`
  - `Related`
  - `Activity`
  - `Approval`
  - `History`

This consistency is part of the Salesforce-like feel and makes the metadata system visible in the product.

## 9. Platform Services

### Metadata Service

Loads and resolves object, field, layout, and list-view configuration for UI rendering.

### Record Service

Handles record CRUD, validation, shared system fields, and generic object lookup.

### Approval Service

Creates approval instances, evaluates entry criteria, tracks steps, and emits activity/history events.

### Activity Service

Writes normalized timeline events for business and operational actions.

### History Service

Captures significant field changes and status transitions.

### Inventory Service

Posts stock ledger entries from valid goods receipt transactions and calculates current balances.

## 10. Suggested Technical Shape

The stack can vary, but the architecture should cleanly separate platform concerns from domain modules.

Suggested structure:

```text
src/
  app/
    routing/
    shell/
  platform/
    metadata/
    records/
    approvals/
    activity/
    history/
    auth/
  modules/
    vendors/
    items/
    procurement/
    inventory/
    admin/
  shared/
    ui/
    types/
    utils/
```

Implementation preference:

- Frontend: React + TypeScript
- Backend: Next.js server actions, API routes, or a lightweight Node service
- Data store: PostgreSQL or SQLite for the first version
- Seed source: JSON or code-defined fixtures for deterministic demos

## 11. Workflow Design

### Purchase Requisition Lifecycle

- `Draft`
- `Pending Approval`
- `Approved`
- `Rejected`
- `Converted`

### Purchase Order Lifecycle

- `Draft`
- `Issued`
- `Partially Received`
- `Received`
- `Closed`

### Goods Receipt Lifecycle

- `Draft`
- `Posted`

### Example Approval Flow

1. User submits a `PurchaseRequisition`.
2. System validates entry criteria.
3. Active approval definition version is copied into a runtime approval instance.
4. Step 1 is assigned to the manager.
5. Approver action updates the approval instance and writes activity events.
6. If all required steps pass, record status becomes `Approved`.
7. If any rejecting step is terminal, record status becomes `Rejected`.

The version-copy behavior is important so old records preserve the logic they were launched with.

## 12. Activity Event Model

Suggested normalized event shape:

```ts
type ActivityEvent = {
  id: string;
  eventType:
    | "record_created"
    | "field_changed"
    | "status_changed"
    | "comment_added"
    | "approval_submitted"
    | "approval_approved"
    | "approval_rejected";
  actorId: string;
  targetObjectType: string;
  targetRecordId: string;
  message: string;
  metadata?: Record<string, unknown>;
  timestamp: string;
};
```

## 13. MVP Delivery Phases

### Phase 1: Foundations

- App shell and navigation
- Shared record contract
- Metadata registry
- Seed data loading

### Phase 2: Core Object Experience

- Object list view renderer
- Record detail renderer
- Metadata-driven create/edit forms
- Vendor and Item objects

### Phase 3: Procurement Flow

- Purchase Requisition with lines
- Approval engine for PR
- Approval inbox
- Purchase Order conversion

### Phase 4: Inventory Flow

- Goods Receipt entry
- Stock ledger posting
- Stock movement visibility

### Phase 5: Admin Console

- Object Manager
- Layout Builder
- Approval Builder

## 14. Non-Goals

To keep the MVP disciplined, do not prioritize:

- Multi-tenant partitioning
- Highly dynamic formula engines
- Fully generic automation builders
- Deep accounting integration
- Advanced procurement sourcing features
- Complex warehouse operations

## 15. Success Criteria

The project is successful when:

- A user can complete a procurement-to-receipt demo flow end to end.
- The UI clearly shows metadata-driven behavior.
- Admin changes visibly affect newly rendered records.
- Approval steps produce traceable activity and history.
- The repository reads like a serious enterprise platform prototype rather than a CRUD tutorial.
