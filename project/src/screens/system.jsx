// Lukstream — Sellers, Merchants, Affiliates, Users, Audit, Settings, Categories

function SellersScreen() {
  return (
    <Page
      title="Sellers"
      subtitle="Boutiques, brands, and affiliate import accounts who add products to Lukstream."
      actions={[<Button key="new" variant="primary" icon={Icon.plus}>Invite seller</Button>]}
    >
      <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <Metric label="Active sellers" value="78" hint="of 86" />
        <Metric label="Pending sellers" value="3" accent="#B5640E" />
        <Metric label="Total products" value="1,124" delta="+148 this month" />
        <Metric label="Avg revenue / seller" value="₹2,144" delta="+18%" accent="#2F7D4F" />
      </div>

      <Card padded={false}>
        <Table
          columns={[
            { header: 'Seller', render: (r) => (
              <div className="lk-cell-primary">
                <Avatar name={r.name} size={32} tone="#7A1F1F" shape="square" />
                <div className="lk-cell-primary-text">
                  <span className="lk-cell-primary-name">{r.name}</span>
                  <span className="lk-cell-primary-sub">{r.region} · ID {r.id}</span>
                </div>
              </div>
            ) },
            { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            { header: 'Products', render: (r) => (
              <div>
                <span className="lk-num" style={{ fontWeight: 600 }}>{r.active}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: 11 }}> / {r.products}</span>
              </div>
            ), align: 'right' },
            { header: 'Pending', render: (r) => r.pending ? <Badge tone="amber" size="sm">{r.pending}</Badge> : <span style={{ color: 'var(--text-faint)' }}>0</span>, align: 'right' },
            { header: 'Clicks', render: (r) => <span className="lk-num">{fmt.k(r.clicks)}</span>, align: 'right' },
            { header: 'Conv.', render: (r) => <span className="lk-num">{r.conversions}</span>, align: 'right' },
            { header: 'Revenue', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inrK(r.revenue)}</span>, align: 'right' },
            { header: 'Health', render: (r) => r.health > 0 ? <Badge tone="danger" size="sm">{r.health}</Badge> : <Badge tone="success" size="sm">OK</Badge>, align: 'right' },
            { header: '', render: () => <IconBtn icon={Icon.more} /> },
          ]}
          rows={LUK.sellers}
        />
      </Card>
    </Page>
  );
}

function MerchantsScreen() {
  return (
    <Page
      title="Merchants"
      subtitle="Stores where the actual purchase happens — Amazon, Myntra, direct boutiques."
      actions={[<Button key="new" variant="primary" icon={Icon.plus}>Add merchant</Button>]}
    >
      <Card padded={false}>
        <Table
          columns={[
            { header: 'Merchant', render: (r) => (
              <div className="lk-cell-primary">
                <div className="lk-product-img" style={{ width: 36, height: 36, background: 'var(--accent-tint)' }}>
                  <span style={{ fontFamily: 'var(--font-display)', color: 'var(--accent)', fontSize: 16 }}>{r.name[0]}</span>
                </div>
                <div className="lk-cell-primary-text">
                  <span className="lk-cell-primary-name">{r.name}</span>
                  <span className="lk-cell-primary-sub">{r.region}</span>
                </div>
              </div>
            ) },
            { header: 'Provider', render: (r) => <Badge tone="neutral">{r.provider}</Badge> },
            { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            { header: 'Products', render: (r) => <span className="lk-num">{fmt.num(r.products)}</span>, align: 'right' },
            { header: 'Clicks', render: (r) => <span className="lk-num">{fmt.k(r.clicks)}</span>, align: 'right' },
            { header: 'Conv.', render: (r) => <span className="lk-num">{r.conversions}</span>, align: 'right' },
            { header: 'Conv. rate', render: (r) => <span className="lk-num">{(r.conversions / r.clicks * 100).toFixed(2)}%</span>, align: 'right' },
            { header: 'Revenue', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inrK(r.revenue)}</span>, align: 'right' },
            { header: '', render: () => <IconBtn icon={Icon.more} /> },
          ]}
          rows={LUK.merchants}
        />
      </Card>
    </Page>
  );
}

function AffiliatesScreen() {
  return (
    <Page
      title="Affiliate providers"
      subtitle="Affiliate network and direct merchant integrations. Secrets are masked and never logged."
      actions={[<Button key="new" variant="primary" icon={Icon.plus}>Add provider</Button>]}
    >
      <Card padded={false}>
        <Table
          columns={[
            { header: 'Provider', render: (r) => (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: 600 }}>{r.name}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.type} · {r.region}</span>
              </div>
            ) },
            { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            { header: 'Products', render: (r) => <span className="lk-num">{fmt.num(r.products)}</span>, align: 'right' },
            { header: 'Clicks (30d)', render: (r) => <span className="lk-num">{fmt.k(r.clicks)}</span>, align: 'right' },
            { header: 'Conversions', render: (r) => <span className="lk-num">{r.conversions}</span>, align: 'right' },
            { header: 'Last sync', render: (r) => <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.lastSync}</span> },
            { header: 'Health', render: (r) => <StatusBadge status={r.health} /> },
            { header: '', render: () => <IconBtn icon={Icon.more} /> },
          ]}
          rows={LUK.affiliateProviders}
        />
      </Card>

      <Card title="Amazon Associates — credentials" subtitle="Used for Amazon India product imports & reporting"
        actions={<><Button size="sm" variant="ghost">Test sync</Button><Button size="sm" variant="secondary">Edit</Button></>}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div>
            <dl className="lk-detail-list">
              <dt>Provider type</dt><dd>Amazon (PA-API + report import)</dd>
              <dt>Region</dt><dd>India (amazon.in)</dd>
              <dt>Associate tag</dt><dd><code style={{ fontFamily: 'var(--font-mono)' }}>lukstream-21</code></dd>
              <dt>Sub-ID parameter</dt><dd><code style={{ fontFamily: 'var(--font-mono)' }}>ascsubtag</code></dd>
              <dt>API key</dt><dd><code style={{ fontFamily: 'var(--font-mono)' }}>AKIA••••••••••3F2N</code> <Button size="sm" variant="ghost">Reveal</Button></dd>
              <dt>API secret</dt><dd><code style={{ fontFamily: 'var(--font-mono)' }}>••••••••••••••••</code></dd>
              <dt>Postback URL</dt><dd style={{ wordBreak: 'break-all' }}><code style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>https://api.lukstream.com/v1/postbacks/amazon</code></dd>
              <dt>Report import</dt><dd>Daily CSV at 02:00 IST</dd>
            </dl>
          </div>
          <div>
            <div style={{ background: 'var(--accent-tint)', padding: '14px 16px', borderRadius: 8, fontSize: 12.5, lineHeight: 1.6, color: 'var(--accent-2)' }}>
              <strong>Amazon attribution note:</strong> Amazon does not provide real-time conversion postbacks with full customer or IP data. Lukstream uses the daily Earnings Report import + ascsubtag tracking to attribute conversions back to clicks. Conversions appear in this dashboard 6–24 hours after purchase.
            </div>
            <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column' }}>
              <div className="lk-stat-row"><span className="lk-stat-row-label">Last successful sync</span><span className="lk-stat-row-value">12 min ago · 142 records</span></div>
              <div className="lk-stat-row"><span className="lk-stat-row-label">Failed syncs (24h)</span><span className="lk-stat-row-value">0</span></div>
              <div className="lk-stat-row"><span className="lk-stat-row-label">Avg latency</span><span className="lk-stat-row-value">8.4 hr (matches Amazon SLA)</span></div>
              <div className="lk-stat-row"><span className="lk-stat-row-label">Attribution match rate</span><span className="lk-stat-row-value" style={{ color: 'var(--success)' }}>96.8%</span></div>
            </div>
          </div>
        </div>
      </Card>
    </Page>
  );
}

function UsersScreen() {
  const roles = ['SUPER_ADMIN', 'EDITOR', 'ANALYST', 'PUBLISHER_ADMIN', 'SELLER_ADMIN'];
  const users = [
    { name: 'Anu Menon', email: 'anu@lukstream.com', role: 'SUPER_ADMIN', scope: '—', status: 'Active', lastLogin: 'Just now', tone: '#7A1F1F' },
    { name: 'Joseph Kuriakose', email: 'joseph@lukstream.com', role: 'EDITOR', scope: 'Content team', status: 'Active', lastLogin: '14 min ago', tone: '#C8541C' },
    { name: 'Lakshmi Nair', email: 'lakshmi@lukstream.com', role: 'ANALYST', scope: '—', status: 'Active', lastLogin: '2 hr ago', tone: '#C9A14A' },
    { name: 'Rohit Pillai', email: 'rohit@onaad.com', role: 'PUBLISHER_ADMIN', scope: 'Onaad', status: 'Active', lastLogin: '4 hr ago', tone: '#5A3A1F' },
    { name: 'Meenakshi Iyer', email: 'meenakshi@malayalinj.org', role: 'PUBLISHER_ADMIN', scope: 'Malayali Association NJ', status: 'Active', lastLogin: 'Yesterday', tone: '#3D6B5A' },
    { name: 'Sreelakshmi B.', email: 'owner@angadiboutique.com', role: 'SELLER_ADMIN', scope: 'Angadi Boutique', status: 'Active', lastLogin: '2 days ago', tone: '#A0522D' },
    { name: 'Vinod Kumar', email: 'vinod@kalyanthreads.in', role: 'SELLER_ADMIN', scope: 'Kalyan Threads', status: 'Invited', lastLogin: '—', tone: '#8A7E6E' },
    { name: 'Priya Suresh', email: 'priya@maluvibe.in', role: 'PUBLISHER_ADMIN', scope: 'Maluvibe', status: 'Disabled', lastLogin: '6 weeks ago', tone: '#7A4A6A' },
  ];

  return (
    <Page
      title="Users & roles"
      subtitle="Who has access to what. Publisher and seller admins are scoped to their own data."
      actions={[<Button key="inv" variant="primary" icon={Icon.plus}>Invite user</Button>]}
    >
      <Card padded={false}>
        <Table
          columns={[
            { header: 'User', render: (r) => (
              <div className="lk-cell-primary">
                <Avatar name={r.name} size={32} tone={r.tone} />
                <div className="lk-cell-primary-text">
                  <span className="lk-cell-primary-name">{r.name}</span>
                  <span className="lk-cell-primary-sub">{r.email}</span>
                </div>
              </div>
            ) },
            { header: 'Role', render: (r) => <Badge tone={r.role === 'SUPER_ADMIN' ? 'accent' : 'neutral'} size="md">{r.role}</Badge> },
            { header: 'Scope', render: (r) => r.scope === '—' ? <span style={{ color: 'var(--text-faint)' }}>—</span> : r.scope },
            { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            { header: 'Last login', render: (r) => <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{r.lastLogin}</span> },
            { header: '', render: () => <IconBtn icon={Icon.more} /> },
          ]}
          rows={users}
        />
      </Card>

      <Card title="Permission matrix" subtitle="What each role can do across the platform">
        <div className="lk-table-wrap">
          <table className="lk-table lk-table--dense">
            <thead>
              <tr>
                <th>Capability</th>
                {roles.map(r => <th key={r} className="lk-th--center">{r.replace('_', ' ')}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ['Manage publishers', [1,0,0,0,0]],
                ['Create / edit streams', [1,1,0,0,0]],
                ['Approve products', [1,1,0,0,0]],
                ['Publish looks', [1,1,0,0,0]],
                ['Edit own products', [1,1,0,0,1]],
                ['Configure widgets (own publisher)', [1,0,0,1,0]],
                ['View global analytics', [1,1,1,0,0]],
                ['View scoped analytics', [1,1,1,1,1]],
                ['Manage affiliate provider credentials', [1,0,0,0,0]],
                ['Manage users', [1,0,0,0,0]],
                ['Manually attribute conversions', [1,1,0,0,0]],
                ['Edit system settings', [1,0,0,0,0]],
              ].map(([cap, cells]) => (
                <tr key={cap}>
                  <td style={{ fontWeight: 500 }}>{cap}</td>
                  {cells.map((v, i) => (
                    <td key={i} className="lk-td--center">
                      {v ? <span style={{ color: 'var(--success)', display: 'inline-grid', placeItems: 'center', width: 22, height: 22, borderRadius: '50%', background: 'var(--success-soft)' }}>{Icon.check}</span>
                         : <span style={{ color: 'var(--text-faint)' }}>—</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Page>
  );
}

function AuditScreen() {
  const events = [
    { ts: 'May 26, 10:14:22', actor: 'Anu Menon', action: 'APPROVE', entity: 'Product', id: 'pr_8842', detail: 'Pastel pink cotton salwar set' },
    { ts: 'May 26, 09:48:01', actor: 'Joseph Kuriakose', action: 'PUBLISH', entity: 'Look', id: 'lk_18420', detail: "Sai Pallavi's pastel salwar at Premalu promotions" },
    { ts: 'May 26, 09:32:14', actor: 'Anu Menon', action: 'UPDATE', entity: 'WidgetConfig', id: 'wd_onaad_main', detail: 'Layout: Grid → Wall; max items: 6 → 8' },
    { ts: 'May 26, 08:18:42', actor: 'system', action: 'PAUSE', entity: 'Product', id: 'pr_8721', detail: 'Auto-paused: out of stock x3 scans (Black denim jacket)' },
    { ts: 'May 25, 23:14:08', actor: 'Lakshmi Nair', action: 'EXPORT', entity: 'Analytics', id: 'rpt_2026-05-25', detail: '30-day revenue by publisher · CSV' },
    { ts: 'May 25, 18:22:18', actor: 'Rohit Pillai', action: 'LOGIN', entity: 'User', id: 'u_rohit', detail: 'Publisher dashboard · IP 203.0.113.42 (masked)' },
    { ts: 'May 25, 14:02:11', actor: 'Anu Menon', action: 'CREATE', entity: 'Stream', id: 'str_str-onam', detail: 'Onam Fashion Picks 2026' },
    { ts: 'May 25, 12:42:08', actor: 'Joseph Kuriakose', action: 'REJECT', entity: 'Product', id: 'pr_8801', detail: 'Crystal-studded clutch · reason: image rights unclear' },
    { ts: 'May 24, 18:00:00', actor: 'system', action: 'IMPORT', entity: 'Conversion', id: 'imp_2026-05-csv', detail: 'CSV import · 142 conversions' },
  ];
  const actionTone = { CREATE: 'success', UPDATE: 'neutral', DELETE: 'danger', APPROVE: 'success', REJECT: 'danger', PUBLISH: 'success', PAUSE: 'amber', LOGIN: 'neutral', EXPORT: 'neutral', IMPORT: 'accent' };

  return (
    <Page
      title="Audit logs"
      subtitle="Every action across the platform. Immutable, signed, retained 365 days."
      actions={[<Button key="exp" variant="ghost" icon={Icon.download}>Export</Button>]}
    >
      <div className="lk-filter-bar">
        <SearchInput placeholder="Search actors, entities, IDs…" onChange={() => {}} />
        <FilterChip label="Actor" value="all" options={['All actors', 'Anu Menon', 'Joseph Kuriakose', 'system']} onChange={() => {}} />
        <FilterChip label="Action" value="all" options={['All actions', 'CREATE', 'UPDATE', 'DELETE', 'APPROVE', 'PUBLISH']} onChange={() => {}} />
        <FilterChip label="Entity" value="all" options={['All entities', 'Product', 'Look', 'WidgetConfig', 'Stream']} onChange={() => {}} />
        <DateRange value="Last 7 days" onChange={() => {}} />
      </div>

      <Card padded={false}>
        <Table
          dense
          columns={[
            { header: 'Time', render: (r) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>{r.ts}</span> },
            { header: 'Actor', render: (r) => <span style={{ fontWeight: r.actor === 'system' ? 400 : 600, color: r.actor === 'system' ? 'var(--text-muted)' : 'var(--text)' }}>{r.actor}</span> },
            { header: 'Action', render: (r) => <Badge tone={actionTone[r.action]} size="sm">{r.action}</Badge> },
            { header: 'Entity', render: (r) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{r.entity} · {r.id}</span> },
            { header: 'Detail', render: (r) => <span style={{ fontSize: 12.5 }}>{r.detail}</span> },
            { header: '', render: () => <IconBtn icon={Icon.external} /> },
          ]}
          rows={events}
        />
      </Card>
    </Page>
  );
}

function SettingsScreen() {
  return (
    <Page title="Settings" subtitle="Platform-wide defaults and compliance configuration.">
      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, alignSelf: 'flex-start', position: 'sticky', top: 80 }}>
          {[
            { label: 'General', active: true },
            { label: 'Affiliate disclosure' },
            { label: 'Widget defaults' },
            { label: 'Tracking & privacy' },
            { label: 'Event retention' },
            { label: 'Product approval' },
            { label: 'Health checks' },
            { label: 'Analytics cache' },
            { label: 'Security' },
          ].map(s => (
            <div key={s.label} className={`lk-nav-item ${s.active ? 'is-active' : ''}`} style={{ padding: '7px 10px' }}>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Card title="General" subtitle="Platform-wide configuration">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }}>
              <Field label="Platform name"><Input value="Lukstream" /></Field>
              <Field label="Default locale"><Select value="en-IN" options={[{ value: 'en-IN', label: 'English (India)' }, { value: 'ml-IN', label: 'Malayalam' }, { value: 'en-US', label: 'English (US)' }]} /></Field>
              <Field label="Default region"><Select value="IN" options={[{ value: 'IN', label: 'India' }, { value: 'US', label: 'United States' }, { value: 'Multi', label: 'Multi-region' }]} /></Field>
              <Field label="Default currency"><Select value="INR" options={['INR', 'USD', 'CAD', 'GBP']} /></Field>
            </div>
          </Card>

          <Card title="Affiliate disclosure" subtitle="Shown on every widget on every publisher site">
            <Field label="Default disclosure text">
              <Input value="This section contains affiliate links. We may earn a commission when you buy through these links." />
            </Field>
            <div style={{ marginTop: 14, padding: '12px 14px', background: 'var(--accent-tint)', borderRadius: 8, fontSize: 12.5, color: 'var(--accent-2)' }}>
              <strong>Compliance reminder:</strong> Publishers cannot override this text to less-compliant phrasing. They can append their own line above it.
            </div>
          </Card>

          <Card title="Tracking & privacy" subtitle="What we collect and how long we keep it">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <SettingsRow label="Hash IP addresses before storage" desc="SHA-256 with rotating salt. Raw IPs are never persisted.">
                <Toggle checked={true} />
              </SettingsRow>
              <SettingsRow label="Store raw User-Agent strings" desc="Disable to fingerprint by device class only.">
                <Toggle checked={false} />
              </SettingsRow>
              <SettingsRow label="Anonymous visitor cookies" desc="180-day rotating ID, hash-only, no third-party sync.">
                <Toggle checked={true} />
              </SettingsRow>
              <SettingsRow label="Viewability threshold" desc="A card must be ≥ X% visible for Y seconds to count.">
                <div style={{ display: 'flex', gap: 8 }}>
                  <Input value="50" suffix="%" /> <Input value="1.0" suffix="sec" />
                </div>
              </SettingsRow>
              <SettingsRow label="Event retention" desc="Detailed events older than this are aggregated then deleted.">
                <Select value="180" options={[{ value: '30', label: '30 days' }, { value: '90', label: '90 days' }, { value: '180', label: '180 days' }, { value: '365', label: '365 days' }]} />
              </SettingsRow>
            </div>
          </Card>

          <Card title="Product approval" subtitle="What happens when a seller submits a product">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <SettingsRow label="Auto-approve products from trusted sellers" desc="A seller becomes trusted after 30 days and 100 approved products.">
                <Toggle checked={true} />
              </SettingsRow>
              <SettingsRow label="Require image rights confirmation" desc="Seller must check 'I own / am licensed to use' before submit.">
                <Toggle checked={true} />
              </SettingsRow>
              <SettingsRow label="Default claim level for new looks" desc="Conservative phrasing protects against endorsement claims.">
                <Select value="inspired" options={[{ value: 'inspired', label: 'Inspired by' }, { value: 'similar', label: 'Similar to' }]} />
              </SettingsRow>
              <SettingsRow label="Auto-reject products with broken affiliate links">
                <Toggle checked={true} />
              </SettingsRow>
            </div>
          </Card>

          <Card title="Security" subtitle="Authentication and access" actions={<Badge tone="success" dot>All controls enforced</Badge>}>
            <dl className="lk-detail-list">
              <dt>Authentication</dt><dd>JWT (RS256), 8-hour access tokens, 30-day refresh</dd>
              <dt>2FA</dt><dd>Required for SUPER_ADMIN and EDITOR roles</dd>
              <dt>Password policy</dt><dd>Argon2id, min 12 chars, breached-password check on set</dd>
              <dt>Rate limiting</dt><dd>Per-IP token bucket on /events/batch; widget loads exempted</dd>
              <dt>CORS allowlist</dt><dd>Per-publisher; enforced server-side, not by widget</dd>
              <dt>Outbound links</dt><dd><code style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>rel="nofollow sponsored noopener noreferrer"</code> on every link</dd>
              <dt>Audit log retention</dt><dd>365 days, signed (HMAC chain), exportable</dd>
            </dl>
          </Card>
        </div>
      </div>
    </Page>
  );
}

function SettingsRow({ label, desc, children }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 13 }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{desc}</div>}
      </div>
      <div style={{ flexShrink: 0 }}>{children}</div>
    </div>
  );
}

function CategoriesScreen() {
  // simple placeholder — categories is a less central screen
  return (
    <Page title="Categories" subtitle="Hierarchical tagging for products and looks.">
      <Card>
        <EmptyState
          icon={<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>}
          title="Manage product categories"
          body="Group products into a hierarchy. Use streams for editorial curation, categories for taxonomy."
          action={<Button variant="primary" icon={Icon.plus}>Create category</Button>}
        />
      </Card>
    </Page>
  );
}

Object.assign(window, { SellersScreen, MerchantsScreen, AffiliatesScreen, UsersScreen, AuditScreen, SettingsScreen, CategoriesScreen });
