# MetaERP

**JP**: MetaERP は、Salesforce 的な platform thinking を ERP に応用した、調達・在庫向けの product prototype です。  
**EN**: MetaERP is a Salesforce-inspired ERP product prototype for procurement and inventory workflows.

![MetaERP desktop preview](./docs/screenshots/metaerp-desktop.png)

## Screenshots / スクリーンショット

| Desktop | Mobile |
| --- | --- |
| ![Desktop view](./docs/screenshots/metaerp-desktop.png) | ![Mobile view](./docs/screenshots/metaerp-mobile.png) |

## Overview / 概要

**JP**

MetaERP は「普通の CRUD ERP」を作ることが目的ではありません。  
このプロジェクトは、Salesforce のような以下の思想を ERP に持ち込むことを主題にしています。

- object-driven design
- metadata-driven UI
- approval workflow
- activity log and auditability
- admin console for configuration

現在の第一段階では、業務ロジックを広げすぎず、まず「それっぽい platform として見えること」を重視しています。

**EN**

MetaERP is not meant to be a generic CRUD ERP demo.  
The project is designed to showcase how Salesforce-style platform ideas can be translated into ERP:

- object-driven design
- metadata-driven UI
- approval workflow
- activity log and auditability
- admin configuration surfaces

The current phase intentionally prioritizes presentation and information architecture over deep transaction logic.

## What This Phase Shows / この段階で見せるもの

**JP**

- `Home / Command Center`
- `Object Workspace`
- `Object List View`
- `Record Detail`
- `Admin Console`
- metadata preview for layout and approval configuration

この段階では、Salesforce-like な IA と platform 感を伝えるための UI shell を中心に構成しています。

**EN**

- `Home / Command Center`
- `Object Workspace`
- `Object List View`
- `Record Detail`
- `Admin Console`
- metadata preview for layout and approval configuration

This phase is a presentation-first shell focused on platform feel, consistent record architecture, and metadata-driven storytelling.

## Business Scope / ビジネススコープ

**JP**

MVP の業務ストーリーは procurement + inventory の最小閉ループです。

- Vendor Management
- Item / SKU Management
- Purchase Requisition
- Purchase Order
- Goods Receipt
- Stock Ledger

**EN**

The MVP business story is a compact procurement + inventory loop:

- Vendor Management
- Item / SKU Management
- Purchase Requisition
- Purchase Order
- Goods Receipt
- Stock Ledger

## Core Concepts / コアコンセプト

**JP**

1. `Object-Driven Design`  
   すべての業務概念を object として扱い、共通の record structure を持たせます。

2. `Metadata-Driven UI`  
   画面を object ごとに作り込むのではなく、field / layout / list view metadata から描画する前提で設計します。

3. `Approval Workflow`  
   購買申請のような重要オブジェクトには、設定可能な承認フローを持たせます。

4. `Activity & Auditability`  
   ステータス変更、コメント、承認操作、更新履歴を統一イベントとして残します。

5. `Admin Console`  
   object definition、layout、approval rule を admin 画面から管理する思想を見せます。

**EN**

1. `Object-Driven Design`  
   Business concepts are modeled as objects with a shared record contract.

2. `Metadata-Driven UI`  
   Fields, layouts, and list views are intended to render from metadata rather than bespoke pages.

3. `Approval Workflow`  
   Key records, starting with Purchase Requisition, support configurable approval logic.

4. `Activity & Auditability`  
   Status changes, comments, approvals, and field updates are captured as unified events.

5. `Admin Console`  
   Object setup, layouts, and approval definitions are surfaced as configuration features.

## Demo Flow / デモフロー

**JP**

この repository で想定しているデモの流れ:

1. metadata から Purchase Requisition のフォームを描画する
2. 申請を approval flow に流す
3. activity timeline に submission / status change を表示する
4. 承認済み PR から Purchase Order への変換を見せる
5. Goods Receipt と Stock Ledger のつながりを説明する
6. Admin Console で layout / approval metadata を確認する

**EN**

Intended demo narrative for this repository:

1. Render a Purchase Requisition form from metadata
2. Submit the record into an approval flow
3. Show submission and status-change events in the activity timeline
4. Explain conversion from approved PR to Purchase Order
5. Show the relationship between Goods Receipt and Stock Ledger
6. Review layout and approval metadata in the Admin Console

## Tech Stack / 技術構成

**JP**

- React
- TypeScript
- Vite
- static seeded data for showcase rendering

**EN**

- React
- TypeScript
- Vite
- static seeded data for showcase rendering

## Run Locally / ローカル実行

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Project Structure / ディレクトリ構成

```text
src/
  App.tsx
  main.tsx
  styles.css
docs/
  architecture.md
  demo-scenarios.md
  screenshots/
```

## Supporting Docs / 補足ドキュメント

**JP**

- [Architecture Blueprint](./docs/architecture.md): 実装に向けた object model、platform service、MVP phase の整理
- [Demo Scenarios](./docs/demo-scenarios.md): どのように見せるかを決めるデモシナリオ集
- [Product Walkthrough](./docs/product-walkthrough.md): 画面構成と業務ストーリーを簡潔に整理した walkthrough

**EN**

- [Architecture Blueprint](./docs/architecture.md): implementation-facing object model, platform services, and MVP phases
- [Demo Scenarios](./docs/demo-scenarios.md): scenario definitions for the product flow
- [Product Walkthrough](./docs/product-walkthrough.md): a concise walkthrough of the screens and business story

## Project Value / プロジェクトとして伝えたい価値

**JP**

このプロジェクトで主に見せたいのは次の能力です。

- enterprise product thinking
- configurable systems design
- information architecture
- workflow modeling
- abstraction for reusable platform patterns

**EN**

This repository is intended to showcase:

- enterprise product thinking
- configurable systems design
- information architecture
- workflow modeling
- abstraction for reusable platform patterns

## Current Status / 現在の状態

**JP**

現時点では、第一段階の展示用 UI shell とドキュメントが完成しています。  
次の段階では、必要最小限の metadata file 分離、簡単な view switching、そして demo flow に沿った interaction を追加するのが自然です。

**EN**

The repository currently contains a polished phase-one showcase shell plus supporting documentation.  
The next sensible step is to separate metadata into dedicated files and add a small amount of interaction without expanding the scope too aggressively.
