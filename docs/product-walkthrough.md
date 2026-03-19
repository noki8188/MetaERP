# MetaERP Product Walkthrough

## Overview

MetaERP is positioned as a Salesforce-inspired ERP product prototype.  
The current build focuses on procurement and inventory as a contained business story while emphasizing object-driven architecture, metadata-driven UI, approval workflow, and admin configurability.

## Screen Flow

### 1. Home / Command Center

The landing page acts as an operational workspace and highlights:

- pending approvals
- open tasks
- low stock alerts
- recent activity

### 2. Object Workspace

The object workspace presents the core modules as first-class objects:

- Vendor
- Item
- Purchase Requisition
- Purchase Order
- Goods Receipt
- Stock Ledger Entry

Each object is framed through shared platform capabilities such as activity, history, and approval support.

### 3. Object List View

The list view demonstrates a reusable table pattern with:

- consistent columns
- status-based scanning
- saved-view style filters

### 4. Record Detail

The record page follows a standardized structure:

- `Overview`
- `Related`
- `Activity`
- `Approval`
- `History`

This reinforces the product's metadata-driven record architecture.

### 5. Admin Console

The admin console surfaces configuration as part of the product itself:

- Object Manager
- Layout Builder
- Approval Builder

### 6. Metadata Layer

The walkthrough closes by showing metadata examples for:

- object layout
- approval routing

This connects the UI presentation back to the core platform idea.

## Business Narrative

The intended business flow is:

1. Create a Purchase Requisition
2. Route it through approval
3. Convert approved demand into a Purchase Order
4. Receive goods
5. Reflect inventory movement in the Stock Ledger

## Current Scope

This repository currently prioritizes:

- product framing
- information architecture
- metadata-driven UI presentation
- a coherent ERP workflow narrative

Deeper transactional behavior can be layered in later without changing the core story.
