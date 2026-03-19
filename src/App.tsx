type NavKey = "home" | "objects" | "record" | "admin";
type RecordTab = "Overview" | "Related" | "Activity" | "Approval" | "History";

type AppObject = {
  key: string;
  label: string;
  pluralLabel: string;
  icon: string;
  records: number;
  features: string[];
};

type ActivityEvent = {
  time: string;
  type: string;
  user: string;
  message: string;
};

const objects: AppObject[] = [
  {
    key: "vendor",
    label: "Vendor",
    pluralLabel: "Vendors",
    icon: "VN",
    records: 38,
    features: ["Activity", "History"],
  },
  {
    key: "item",
    label: "Item",
    pluralLabel: "Items",
    icon: "IT",
    records: 126,
    features: ["Activity", "History"],
  },
  {
    key: "purchase_requisition",
    label: "Purchase Requisition",
    pluralLabel: "Purchase Requisitions",
    icon: "PR",
    records: 19,
    features: ["Approval", "Activity", "History"],
  },
  {
    key: "purchase_order",
    label: "Purchase Order",
    pluralLabel: "Purchase Orders",
    icon: "PO",
    records: 11,
    features: ["Activity", "History"],
  },
  {
    key: "goods_receipt",
    label: "Goods Receipt",
    pluralLabel: "Goods Receipts",
    icon: "GR",
    records: 7,
    features: ["Activity", "History"],
  },
  {
    key: "stock_ledger_entry",
    label: "Stock Ledger Entry",
    pluralLabel: "Stock Ledger Entries",
    icon: "SL",
    records: 342,
    features: ["History"],
  },
];

const listRows = [
  {
    number: "PR-2026-0041",
    requester: "Avery Lin",
    department: "Operations",
    amount: "$3,480",
    status: "Pending Approval",
  },
  {
    number: "PR-2026-0040",
    requester: "Mina Sato",
    department: "Finance",
    amount: "$980",
    status: "Draft",
  },
  {
    number: "PR-2026-0039",
    requester: "Jordan Park",
    department: "Manufacturing",
    amount: "$8,920",
    status: "Approved",
  },
];

const recordSections = [
  {
    title: "Request Info",
    fields: [
      ["PR Number", "PR-2026-0041"],
      ["Requester", "Avery Lin"],
      ["Department", "Operations"],
      ["Needed By", "2026-03-25"],
    ],
  },
  {
    title: "Financials",
    fields: [
      ["Currency", "USD"],
      ["Total Amount", "$3,480"],
      ["Status", "Pending Approval"],
      ["Approval Status", "Step 1 In Progress"],
    ],
  },
];

const activityEvents: ActivityEvent[] = [
  {
    time: "09:42",
    type: "approval_submitted",
    user: "Avery Lin",
    message: "Submitted requisition for approval.",
  },
  {
    time: "09:41",
    type: "status_changed",
    user: "System",
    message: "Status changed from Draft to Pending Approval.",
  },
  {
    time: "09:38",
    type: "record_created",
    user: "Avery Lin",
    message: "Created purchase requisition with 2 line items.",
  },
];

const metadataPreview = `{
  "objectKey": "purchase_requisition",
  "layoutKey": "default",
  "tabs": [
    {
      "key": "overview",
      "sections": [
        { "title": "Request Info", "fields": ["prNumber", "requesterId", "department"] },
        { "title": "Financials", "fields": ["currency", "totalAmount", "status"] }
      ]
    },
    {
      "key": "related",
      "relatedLists": ["lines", "approvalRequests", "activityLogs"]
    }
  ]
}`;

const approvalPreview = `{
  "processKey": "amount_based_pr_approval",
  "steps": [
    { "name": "Manager Approval", "approverSource": "requester.manager" },
    { "name": "Finance Approval", "condition": "totalAmount >= 5000" }
  ]
}`;

function App() {
  const activeNav = getActiveNav();
  const activeTab = getActiveTab();
  const objectCount = objects.length;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark">ME</div>
          <div>
            <p className="eyebrow">Platform Prototype</p>
            <h1>MetaERP</h1>
          </div>
        </div>

        <nav className="nav-list" aria-label="Primary">
          <NavButton label="Home" detail="Command Center" active={activeNav === "home"} />
          <NavButton label="Objects" detail="List Views" active={activeNav === "objects"} />
          <NavButton label="Record Page" detail="Purchase Requisition" active={activeNav === "record"} />
          <NavButton label="Admin Console" detail="Object Manager" active={activeNav === "admin"} />
        </nav>

        <div className="sidebar-card">
          <p className="sidebar-label">First Phase Goal</p>
          <p>Show the product shell, object model, and metadata-driven IA before building deeper transaction logic.</p>
        </div>
      </aside>

      <main className="main-content">
        <section className="hero">
          <div>
            <p className="eyebrow">Salesforce-Inspired ERP Showcase</p>
            <h2>Object-first procurement UX with a configurable platform feel.</h2>
            <p className="hero-copy">
              This first-phase build focuses on presentation: a command center, object workspace,
              standardized record page, approval framing, and setup-style admin surfaces powered by
              seeded metadata.
            </p>
          </div>

          <div className="hero-stats">
            <StatCard value={`${objectCount}`} label="Core Objects Surfaced" tone="gold" />
            <StatCard value="3" label="Config Modules Previewed" tone="blue" />
            <StatCard value="1" label="End-to-End Demo Story" tone="mint" />
          </div>
        </section>

        <section className="dashboard-grid">
          <Panel
            title="Home / Command Center"
            subtitle="A Lightning-style launch point for work, approvals, and operational visibility."
          >
            <div className="metric-row">
              <Metric title="Pending Approvals" value="04" detail="2 manager, 2 finance" />
              <Metric title="Open Tasks" value="12" detail="Assigned to current user" />
              <Metric title="Low Stock Alerts" value="03" detail="Warehouse East" />
            </div>
            <div className="activity-stack">
              {activityEvents.map((event) => (
                <div className="timeline-item" key={`${event.time}-${event.type}`}>
                  <div className="timeline-time">{event.time}</div>
                  <div>
                    <p className="timeline-title">
                      {event.user} · <span>{event.type}</span>
                    </p>
                    <p className="timeline-copy">{event.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel
            title="Object Workspace"
            subtitle="Objects are treated as first-class modules with shared platform capabilities."
          >
            <div className="object-grid">
              {objects.map((object) => (
                <article className="object-card" key={object.key}>
                  <div className="object-header">
                    <div className="object-icon">{object.icon}</div>
                    <div>
                      <h3>{object.label}</h3>
                      <p>{object.records} records</p>
                    </div>
                  </div>
                  <div className="pill-row">
                    {object.features.map((feature) => (
                      <span className="pill" key={feature}>
                        {feature}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </Panel>
        </section>

        <section className="showcase-grid">
          <Panel
            title="Object List View"
            subtitle="Saved-view style table with a consistent layout and status-led scanning."
          >
            <div className="panel-toolbar">
              <span className="toolbar-chip active">All Requisitions</span>
              <span className="toolbar-chip">My Open Requests</span>
              <span className="toolbar-chip">Approved This Week</span>
            </div>
            <div className="data-table">
              <div className="table-row table-head">
                <span>Record</span>
                <span>Requester</span>
                <span>Department</span>
                <span>Amount</span>
                <span>Status</span>
              </div>
              {listRows.map((row) => (
                <div className="table-row" key={row.number}>
                  <span>{row.number}</span>
                  <span>{row.requester}</span>
                  <span>{row.department}</span>
                  <span>{row.amount}</span>
                  <span>
                    <strong>{row.status}</strong>
                  </span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel
            title="Record Detail"
            subtitle="A standardized page pattern with highlights, tabs, related lists, and activity."
          >
            <div className="highlights-panel">
              <div>
                <p className="eyebrow">Purchase Requisition</p>
                <h3>PR-2026-0041</h3>
              </div>
              <div className="highlight-badges">
                <span className="badge badge-strong">Pending Approval</span>
                <span className="badge">Owner: Avery Lin</span>
              </div>
            </div>
            <div className="tab-row">
              {(["Overview", "Related", "Activity", "Approval", "History"] as RecordTab[]).map((tab) => (
                <span className={`tab-chip${tab === activeTab ? " active" : ""}`} key={tab}>
                  {tab}
                </span>
              ))}
            </div>
            <div className="section-grid">
              {recordSections.map((section) => (
                <section className="field-section" key={section.title}>
                  <h4>{section.title}</h4>
                  {section.fields.map(([label, value]) => (
                    <div className="field-row" key={label}>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </section>
              ))}
            </div>
          </Panel>
        </section>

        <section className="showcase-grid">
          <Panel
            title="Admin Console"
            subtitle="Setup-style surfaces that make configuration a visible part of the product story."
          >
            <div className="admin-grid">
              <div className="admin-card">
                <p className="admin-kicker">Object Manager</p>
                <h3>{objectCount} objects registered</h3>
                <p>Configure object labels, icons, enabled features, and record naming rules.</p>
              </div>
              <div className="admin-card">
                <p className="admin-kicker">Layout Builder</p>
                <h3>5 standard tabs</h3>
                <p>Drive page composition through sections, related lists, and tab definitions.</p>
              </div>
              <div className="admin-card">
                <p className="admin-kicker">Approval Builder</p>
                <h3>Amount-based routing</h3>
                <p>Preview how manager and finance approval steps apply to requisitions.</p>
              </div>
            </div>
          </Panel>

          <Panel
            title="Metadata Preview"
            subtitle="The display layer is driven by object and workflow metadata rather than bespoke pages."
          >
            <div className="code-grid">
              <CodeCard title="Layout Metadata" code={metadataPreview} />
              <CodeCard title="Approval Metadata" code={approvalPreview} />
            </div>
          </Panel>
        </section>
      </main>
    </div>
  );
}

function getActiveNav(): NavKey {
  return "home";
}

function getActiveTab(): RecordTab {
  return "Overview";
}

type NavButtonProps = {
  label: string;
  detail: string;
  active?: boolean;
};

function NavButton({ label, detail, active = false }: NavButtonProps) {
  return (
    <button className={`nav-button${active ? " active" : ""}`} type="button">
      <span>{label}</span>
      <small>{detail}</small>
    </button>
  );
}

type PanelProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

function Panel({ title, subtitle, children }: PanelProps) {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Phase One</p>
          <h3>{title}</h3>
        </div>
        <p className="panel-subtitle">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}

type StatCardProps = {
  value: string;
  label: string;
  tone: "gold" | "blue" | "mint";
};

function StatCard({ value, label, tone }: StatCardProps) {
  return (
    <article className={`stat-card ${tone}`}>
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

type MetricProps = {
  title: string;
  value: string;
  detail: string;
};

function Metric({ title, value, detail }: MetricProps) {
  return (
    <article className="metric-card">
      <p>{title}</p>
      <strong>{value}</strong>
      <span>{detail}</span>
    </article>
  );
}

type CodeCardProps = {
  title: string;
  code: string;
};

function CodeCard({ title, code }: CodeCardProps) {
  return (
    <article className="code-card">
      <p className="admin-kicker">{title}</p>
      <pre>{code}</pre>
    </article>
  );
}

export default App;
