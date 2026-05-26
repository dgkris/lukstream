// Lukstream — Sellers, Merchants, Affiliates, Users, Audit, Settings, Categories

function SellersScreen() {
  const [sellers, setSellers] = useState(LUK.sellers);
  const [showInvite, setShowInvite] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: '', slug: '', contact: '', email: '', phone: '', website: '', region: 'IN-KL', status: 'Active', commNotes: '', autoApproval: false });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleNameChange = (v) => { setF('name', v); setF('slug', v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')); };

  const handleSave = () => {
    const newSeller = { id: 'sel-' + Date.now(), name: form.name, region: form.region, status: form.status, products: 0, active: 0, pending: 0, clicks: 0, conversions: 0, revenue: 0, health: 0 };
    setSellers(prev => [...prev, newSeller]);
    toast('Invitation sent to ' + form.email, 'success');
    setShowInvite(false);
    setForm({ name: '', slug: '', contact: '', email: '', phone: '', website: '', region: 'IN-KL', status: 'Active', commNotes: '', autoApproval: false });
  };

  return (
    <Page
      title="Sellers"
      subtitle="Boutiques, brands, and affiliate import accounts who add products to Lukstream."
      actions={[<Button key="new" variant="primary" icon={Icon.plus} onClick={() => setShowInvite(true)}>Invite seller</Button>]}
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
            { header: '', render: (r) => (
              <ActionMenu items={[
                { label: 'View products', onClick: () => toast('Products for: ' + r.name) },
                { label: 'Edit', onClick: () => toast('Editing: ' + r.name) },
                { label: r.status === 'Active' ? 'Pause' : 'Activate', onClick: () => {
                  setSellers(prev => prev.map(s => s.id === r.id ? { ...s, status: s.status === 'Active' ? 'Paused' : 'Active' } : s));
                  toast((r.status === 'Active' ? 'Paused: ' : 'Activated: ') + r.name);
                }},
                { label: 'View analytics', onClick: () => toast('Analytics for: ' + r.name) },
                { label: 'Notify seller', onClick: () => toast('Notification sent to ' + r.name, 'success') },
              ]} />
            ) },
          ]}
          rows={sellers}
          onRowClick={(r) => setSelected(r)}
        />
      </Card>

      <Modal open={showInvite} onClose={() => setShowInvite(false)} title="Invite seller"
        footer={<>
          <Button variant="ghost" onClick={() => setShowInvite(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave} disabled={!form.name || !form.email}>Send invitation</Button>
        </>}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Seller name" required>
            <Input value={form.name} onChange={handleNameChange} placeholder="Angadi Boutique" />
          </Field>
          <Field label="Slug">
            <Input value={form.slug} onChange={v => setF('slug', v)} placeholder="angadi-boutique" />
          </Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Contact person">
            <Input value={form.contact} onChange={v => setF('contact', v)} placeholder="Full name" />
          </Field>
          <Field label="Email" required>
            <Input value={form.email} onChange={v => setF('email', v)} type="email" placeholder="owner@boutique.com" />
          </Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Phone">
            <Input value={form.phone} onChange={v => setF('phone', v)} placeholder="+91 …" />
          </Field>
          <Field label="Website">
            <Input value={form.website} onChange={v => setF('website', v)} placeholder="https://…" />
          </Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Region">
            <Select value={form.region} onChange={v => setF('region', v)} options={[{ value: 'IN-KL', label: 'Kerala' }, { value: 'IN-KA', label: 'Karnataka' }, { value: 'IN', label: 'India' }, { value: 'Multi', label: 'Multi-region' }]} />
          </Field>
          <Field label="Status">
            <Select value={form.status} onChange={v => setF('status', v)} options={['Active', 'Pending', 'Paused']} />
          </Field>
        </div>
        <Field label="Commission notes" hint="Internal notes on commission structure">
          <textarea className="lk-input" style={{ height: 64, resize: 'vertical', border: '1px solid var(--border-strong)', borderRadius: 5, padding: '7px 10px' }}
            value={form.commNotes} onChange={e => setF('commNotes', e.target.value)} />
        </Field>
        <Toggle checked={form.autoApproval} onChange={v => setF('autoApproval', v)} label="Enable auto-approval for this seller's products" />
      </Modal>

      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected?.name || ''} width={520}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <StatusBadge status={selected.status} />
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selected.region}</span>
            </div>
            <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <Metric label="Revenue" value={fmt.inrK(selected.revenue)} />
              <Metric label="Products" value={String(selected.active)} />
              <Metric label="Conversions" value={String(selected.conversions)} />
            </div>
            <Card title="Product summary">
              <dl className="lk-detail-list">
                <dt>Total products</dt><dd>{selected.products}</dd>
                <dt>Active</dt><dd>{selected.active}</dd>
                <dt>Pending</dt><dd>{selected.pending}</dd>
                <dt>Health issues</dt><dd>{selected.health}</dd>
                <dt>Clicks</dt><dd>{fmt.k(selected.clicks)}</dd>
              </dl>
            </Card>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" onClick={() => toast('Editing: ' + selected.name)}>Edit</Button>
              <Button variant="ghost" onClick={() => toast('Products for: ' + selected.name)}>View products</Button>
              <Button variant="ghost" onClick={() => toast('Analytics for: ' + selected.name)}>Analytics</Button>
            </div>
          </div>
        )}
      </Drawer>
    </Page>
  );
}

function MerchantsScreen() {
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: '', slug: '', website: '', provider: 'Amazon Associates', region: 'IN', status: 'Active', notes: '' });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleNameChange = (v) => { setF('name', v); setF('slug', v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')); };

  return (
    <Page
      title="Merchants"
      subtitle="Stores where the actual purchase happens — Amazon, Myntra, direct boutiques."
      actions={[<Button key="new" variant="primary" icon={Icon.plus} onClick={() => setShowAdd(true)}>Add merchant</Button>]}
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
            { header: '', render: (r) => (
              <ActionMenu items={[
                { label: 'Edit', onClick: () => toast('Editing: ' + r.name) },
                { label: 'View products', onClick: () => toast('Products for: ' + r.name) },
                { label: 'Pause', onClick: () => toast('Paused: ' + r.name) },
              ]} />
            ) },
          ]}
          rows={LUK.merchants}
          onRowClick={(r) => setSelected(r)}
        />
      </Card>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add merchant"
        footer={<>
          <Button variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => { toast('Merchant added: ' + form.name, 'success'); setShowAdd(false); }} disabled={!form.name}>Add merchant</Button>
        </>}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Merchant name" required>
            <Input value={form.name} onChange={handleNameChange} placeholder="Amazon India" />
          </Field>
          <Field label="Slug">
            <Input value={form.slug} onChange={v => setF('slug', v)} placeholder="amazon-india" />
          </Field>
        </div>
        <Field label="Website URL">
          <Input value={form.website} onChange={v => setF('website', v)} placeholder="https://amazon.in" />
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Affiliate provider">
            <Select value={form.provider} onChange={v => setF('provider', v)}
              options={['Amazon Associates', 'CJ Affiliate', 'Impact', 'Awin', 'Flipkart Affiliate', 'Direct Merchant']} />
          </Field>
          <Field label="Region">
            <Select value={form.region} onChange={v => setF('region', v)}
              options={[{ value: 'IN', label: 'India' }, { value: 'Multi', label: 'Multi-region' }, { value: 'US', label: 'United States' }]} />
          </Field>
        </div>
        <Field label="Status">
          <Select value={form.status} onChange={v => setF('status', v)} options={['Active', 'Paused', 'Testing']} />
        </Field>
        <Field label="Notes">
          <textarea className="lk-input" style={{ height: 64, resize: 'vertical', border: '1px solid var(--border-strong)', borderRadius: 5, padding: '7px 10px' }}
            value={form.notes} onChange={e => setF('notes', e.target.value)} placeholder="Internal notes…" />
        </Field>
      </Modal>

      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected?.name || ''} width={440}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <Badge tone="neutral">{selected.provider}</Badge>
              <StatusBadge status={selected.status} />
            </div>
            <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <Metric label="Products" value={String(selected.products)} />
              <Metric label="Conversions" value={String(selected.conversions)} />
              <Metric label="Revenue" value={fmt.inrK(selected.revenue)} />
            </div>
            <dl className="lk-detail-list">
              <dt>Region</dt><dd>{selected.region}</dd>
              <dt>Clicks</dt><dd>{fmt.k(selected.clicks)}</dd>
              <dt>Conv. rate</dt><dd>{(selected.conversions / selected.clicks * 100).toFixed(2)}%</dd>
            </dl>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" onClick={() => toast('Editing: ' + selected.name)}>Edit</Button>
              <Button variant="ghost" onClick={() => toast('Products for: ' + selected.name)}>View products</Button>
            </div>
          </div>
        )}
      </Drawer>
    </Page>
  );
}

function AffiliatesScreen() {
  const [syncing, setSyncing] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [revealKey, setRevealKey] = useState(false);

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      toast('Sync successful — 142 records imported', 'success');
    }, 1500);
  };

  return (
    <Page
      title="Affiliate providers"
      subtitle="Affiliate network and direct merchant integrations. Secrets are masked and never logged."
      actions={[<Button key="new" variant="primary" icon={Icon.plus} onClick={() => setShowAdd(true)}>Add provider</Button>]}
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
            { header: '', render: (r) => (
              <ActionMenu items={[
                { label: 'Edit', onClick: () => setShowEdit(true) },
                { label: 'Test sync', onClick: () => handleSync() },
                { label: 'Pause', onClick: () => toast('Paused: ' + r.name) },
              ]} />
            ) },
          ]}
          rows={LUK.affiliateProviders}
        />
      </Card>

      <Card title="Amazon Associates — credentials" subtitle="Used for Amazon India product imports & reporting"
        actions={<>
          <Button size="sm" variant="ghost" onClick={handleSync}
            icon={syncing ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin 1s linear infinite' }}><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg> : undefined}>
            {syncing ? 'Syncing…' : 'Test sync'}
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setShowEdit(true)}>Edit</Button>
        </>}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div>
            <dl className="lk-detail-list">
              <dt>Provider type</dt><dd>Amazon (PA-API + report import)</dd>
              <dt>Region</dt><dd>India (amazon.in)</dd>
              <dt>Associate tag</dt><dd><code style={{ fontFamily: 'var(--font-mono)' }}>lukstream-21</code></dd>
              <dt>Sub-ID parameter</dt><dd><code style={{ fontFamily: 'var(--font-mono)' }}>ascsubtag</code></dd>
              <dt>API key</dt><dd>
                <code style={{ fontFamily: 'var(--font-mono)' }}>
                  {revealKey ? 'AKIA1234567890123F2N' : 'AKIA••••••••••3F2N'}
                </code>
                {' '}
                <Button size="sm" variant="ghost" onClick={() => setRevealKey(v => !v)}>{revealKey ? 'Mask' : 'Reveal'}</Button>
              </dd>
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

      {/* Edit credentials modal */}
      <Modal open={showEdit} onClose={() => setShowEdit(false)} title="Edit Amazon Associates credentials"
        footer={<>
          <Button variant="ghost" onClick={() => setShowEdit(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => { toast('Credentials updated', 'success'); setShowEdit(false); }}>Save credentials</Button>
        </>}>
        <div style={{ padding: '10px 14px', background: 'var(--amber-soft)', borderRadius: 8, fontSize: 12.5, color: 'var(--amber)', marginBottom: 4 }}>
          Secrets are stored encrypted and never displayed in full after saving.
        </div>
        <Field label="Associate tag">
          <Input value="lukstream-21" placeholder="your-tag-21" />
        </Field>
        <Field label="API access key">
          <Input value="AKIA••••••••••3F2N" placeholder="AKIA…" type="password" />
        </Field>
        <Field label="API secret key">
          <Input value="" placeholder="Enter new secret to rotate…" type="password" />
        </Field>
        <Field label="Region">
          <Select value="IN" options={[{ value: 'IN', label: 'India (amazon.in)' }, { value: 'US', label: 'United States (amazon.com)' }]} />
        </Field>
      </Modal>

      {/* Add provider modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add affiliate provider"
        footer={<>
          <Button variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => { toast('Provider added', 'success'); setShowAdd(false); }}>Add provider</Button>
        </>}>
        <Field label="Provider name" required>
          <Input placeholder="e.g., CJ Affiliate" />
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Type">
            <Select value="" placeholder="Select type" options={['Network', 'Direct', 'Amazon']} />
          </Field>
          <Field label="Region">
            <Select value="IN" options={[{ value: 'IN', label: 'India' }, { value: 'Multi', label: 'Multi-region' }, { value: 'EU', label: 'Europe' }]} />
          </Field>
        </div>
        <Field label="API key / Access token">
          <Input placeholder="Enter API key…" type="password" />
        </Field>
        <Field label="API secret / Token secret">
          <Input placeholder="Enter secret…" type="password" />
        </Field>
        <Field label="Postback / webhook URL" hint="URL the network will send conversion notifications to">
          <Input value="https://api.lukstream.com/v1/postbacks/" placeholder="Auto-generated after save" />
        </Field>
      </Modal>
    </Page>
  );
}

function UsersScreen() {
  const roles = ['SUPER_ADMIN', 'EDITOR', 'ANALYST', 'PUBLISHER_ADMIN', 'SELLER_ADMIN'];
  const [users, setUsers] = useState([
    { name: 'Anu Menon', email: 'anu@lukstream.com', role: 'SUPER_ADMIN', scope: '—', status: 'Active', lastLogin: 'Just now', tone: '#7A1F1F' },
    { name: 'Joseph Kuriakose', email: 'joseph@lukstream.com', role: 'EDITOR', scope: 'Content team', status: 'Active', lastLogin: '14 min ago', tone: '#C8541C' },
    { name: 'Lakshmi Nair', email: 'lakshmi@lukstream.com', role: 'ANALYST', scope: '—', status: 'Active', lastLogin: '2 hr ago', tone: '#C9A14A' },
    { name: 'Rohit Pillai', email: 'rohit@onaad.com', role: 'PUBLISHER_ADMIN', scope: 'Onaad', status: 'Active', lastLogin: '4 hr ago', tone: '#5A3A1F' },
    { name: 'Meenakshi Iyer', email: 'meenakshi@malayalinj.org', role: 'PUBLISHER_ADMIN', scope: 'Malayali Association NJ', status: 'Active', lastLogin: 'Yesterday', tone: '#3D6B5A' },
    { name: 'Sreelakshmi B.', email: 'owner@angadiboutique.com', role: 'SELLER_ADMIN', scope: 'Angadi Boutique', status: 'Active', lastLogin: '2 days ago', tone: '#A0522D' },
    { name: 'Vinod Kumar', email: 'vinod@kalyanthreads.in', role: 'SELLER_ADMIN', scope: 'Kalyan Threads', status: 'Invited', lastLogin: '—', tone: '#8A7E6E' },
    { name: 'Priya Suresh', email: 'priya@maluvibe.in', role: 'PUBLISHER_ADMIN', scope: 'Maluvibe', status: 'Disabled', lastLogin: '6 weeks ago', tone: '#7A4A6A' },
  ]);
  const [showInvite, setShowInvite] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'EDITOR', scope: '', sendInvite: true });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    const newUser = { name: form.name, email: form.email, role: form.role, scope: form.scope || '—', status: 'Invited', lastLogin: '—', tone: '#8A7E6E' };
    setUsers(prev => [...prev, newUser]);
    toast('Invitation sent to ' + form.email, 'success');
    setShowInvite(false);
    setForm({ name: '', email: '', role: 'EDITOR', scope: '', sendInvite: true });
  };

  return (
    <Page
      title="Users & roles"
      subtitle="Who has access to what. Publisher and seller admins are scoped to their own data."
      actions={[<Button key="inv" variant="primary" icon={Icon.plus} onClick={() => setShowInvite(true)}>Invite user</Button>]}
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
            { header: '', render: (r) => (
              <ActionMenu items={[
                { label: 'Edit role', onClick: () => toast('Editing role for: ' + r.name) },
                { label: 'Reset password', onClick: () => toast('Password reset sent to: ' + r.email, 'success') },
                { label: 'View audit trail', onClick: () => toast('Audit trail for: ' + r.name) },
                '---',
                { label: 'Disable user', danger: true, onClick: () => {
                  setUsers(prev => prev.map(u => u.email === r.email ? { ...u, status: 'Disabled' } : u));
                  toast('User disabled: ' + r.name, 'danger');
                }},
              ]} />
            ) },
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

      <Modal open={showInvite} onClose={() => setShowInvite(false)} title="Invite user"
        footer={<>
          <Button variant="ghost" onClick={() => setShowInvite(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave} disabled={!form.name || !form.email}>Send invitation</Button>
        </>}>
        <Field label="Full name" required>
          <Input value={form.name} onChange={v => setF('name', v)} placeholder="Priya Suresh" />
        </Field>
        <Field label="Email address" required>
          <Input value={form.email} onChange={v => setF('email', v)} type="email" placeholder="priya@publisher.com" />
        </Field>
        <Field label="Role">
          <Select value={form.role} onChange={v => setF('role', v)}
            options={roles.map(r => ({ value: r, label: r.replace(/_/g, ' ') }))} />
        </Field>
        {(form.role === 'PUBLISHER_ADMIN') && (
          <Field label="Publisher scope" hint="User will only see data for this publisher">
            <Select value={form.scope} onChange={v => setF('scope', v)} placeholder="Select publisher"
              options={LUK.publishers.map(p => ({ value: p.name, label: p.name }))} />
          </Field>
        )}
        {(form.role === 'SELLER_ADMIN') && (
          <Field label="Seller scope" hint="User will only see data for this seller">
            <Select value={form.scope} onChange={v => setF('scope', v)} placeholder="Select seller"
              options={LUK.sellers.map(s => ({ value: s.name, label: s.name }))} />
          </Field>
        )}
        <Toggle checked={form.sendInvite} onChange={v => setF('sendInvite', v)} label="Send email invitation immediately" />
      </Modal>
    </Page>
  );
}

function AuditScreen() {
  const [search, setSearch] = useState('');
  const [actor, setActor] = useState('all');
  const [action, setAction] = useState('all');
  const [entity, setEntity] = useState('all');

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

  const filtered = events.filter(e => {
    const searchMatch = !search || e.actor.toLowerCase().includes(search.toLowerCase()) || e.entity.toLowerCase().includes(search.toLowerCase()) || e.detail.toLowerCase().includes(search.toLowerCase()) || e.id.toLowerCase().includes(search.toLowerCase());
    const actorMatch = actor === 'all' || e.actor === actor;
    const actionMatch = action === 'all' || e.action === action;
    const entityMatch = entity === 'all' || e.entity === entity;
    return searchMatch && actorMatch && actionMatch && entityMatch;
  });

  return (
    <Page
      title="Audit logs"
      subtitle="Every action across the platform. Immutable, signed, retained 365 days."
      actions={[<Button key="exp" variant="ghost" icon={Icon.download} onClick={() => toast('Exporting audit logs…')}>Export</Button>]}
    >
      <div className="lk-filter-bar">
        <SearchInput value={search} onChange={setSearch} placeholder="Search actors, entities, IDs…" />
        <FilterChip label="Actor" value={actor}
          options={[{ value: 'all', label: 'All actors' }, ...['Anu Menon', 'Joseph Kuriakose', 'Lakshmi Nair', 'Rohit Pillai', 'system'].map(a => ({ value: a, label: a }))]}
          onChange={setActor} />
        <FilterChip label="Action" value={action}
          options={[{ value: 'all', label: 'All actions' }, ...['CREATE', 'UPDATE', 'DELETE', 'APPROVE', 'PUBLISH', 'REJECT', 'PAUSE', 'LOGIN', 'EXPORT', 'IMPORT'].map(a => ({ value: a, label: a }))]}
          onChange={setAction} />
        <FilterChip label="Entity" value={entity}
          options={[{ value: 'all', label: 'All entities' }, ...['Product', 'Look', 'WidgetConfig', 'Stream', 'User', 'Analytics', 'Conversion'].map(e => ({ value: e, label: e }))]}
          onChange={setEntity} />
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
            { header: '', render: (r) => <IconBtn icon={Icon.external} onClick={() => toast('Viewing full audit entry: ' + r.id)} /> },
          ]}
          rows={filtered}
        />
      </Card>
    </Page>
  );
}

function SettingsScreen() {
  const [section, setSection] = useState('general');

  // General
  const [platformName, setPlatformName] = useState('Lukstream');
  const [locale, setLocale] = useState('en-IN');
  const [defRegion, setDefRegion] = useState('IN');
  const [currency, setCurrency] = useState('INR');

  // Disclosure
  const [disclosureText, setDisclosureText] = useState('This section contains affiliate links. We may earn a commission when you buy through these links.');

  // Widget defaults
  const [defaultLayout, setDefaultLayout] = useState('Grid');
  const [defaultTheme, setDefaultTheme] = useState('Light');
  const [defaultItems, setDefaultItems] = useState('8');

  // Tracking toggles
  const [hashIp, setHashIp] = useState(true);
  const [storeUa, setStoreUa] = useState(false);
  const [anonCookies, setAnonCookies] = useState(true);
  const [viewPct, setViewPct] = useState('50');
  const [viewSec, setViewSec] = useState('1.0');
  const [retention, setRetention] = useState('180');

  // Approval toggles
  const [autoApprove, setAutoApprove] = useState(true);
  const [requireImageRights, setRequireImageRights] = useState(true);
  const [defaultClaim, setDefaultClaim] = useState('inspired');
  const [autoRejectBroken, setAutoRejectBroken] = useState(true);

  // Health check settings
  const [healthInterval, setHealthInterval] = useState('30');
  const [alertEmail, setAlertEmail] = useState('alerts@lukstream.com');

  // Cache settings
  const [cacheTtl, setCacheTtl] = useState('300');
  const [cacheWarm, setCacheWarm] = useState(true);

  const sections = [
    { value: 'general', label: 'General' },
    { value: 'disclosure', label: 'Affiliate disclosure' },
    { value: 'widget-defaults', label: 'Widget defaults' },
    { value: 'tracking', label: 'Tracking & privacy' },
    { value: 'retention', label: 'Event retention' },
    { value: 'approval', label: 'Product approval' },
    { value: 'health', label: 'Health checks' },
    { value: 'cache', label: 'Analytics cache' },
    { value: 'security', label: 'Security' },
  ];

  return (
    <Page title="Settings" subtitle="Platform-wide defaults and compliance configuration.">
      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, alignSelf: 'flex-start', position: 'sticky', top: 80 }}>
          {sections.map(s => (
            <div key={s.value} className={`lk-nav-item ${section === s.value ? 'is-active' : ''}`}
              style={{ padding: '7px 10px', cursor: 'pointer' }}
              onClick={() => setSection(s.value)}>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {section === 'general' && (
            <Card title="General" subtitle="Platform-wide configuration"
              actions={<Button size="sm" variant="primary" onClick={() => toast('Settings saved', 'success')}>Save</Button>}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <Field label="Platform name"><Input value={platformName} onChange={setPlatformName} /></Field>
                <Field label="Default locale">
                  <Select value={locale} onChange={setLocale} options={[{ value: 'en-IN', label: 'English (India)' }, { value: 'ml-IN', label: 'Malayalam' }, { value: 'en-US', label: 'English (US)' }]} />
                </Field>
                <Field label="Default region">
                  <Select value={defRegion} onChange={setDefRegion} options={[{ value: 'IN', label: 'India' }, { value: 'US', label: 'United States' }, { value: 'Multi', label: 'Multi-region' }]} />
                </Field>
                <Field label="Default currency">
                  <Select value={currency} onChange={setCurrency} options={['INR', 'USD', 'CAD', 'GBP']} />
                </Field>
              </div>
            </Card>
          )}

          {section === 'disclosure' && (
            <Card title="Affiliate disclosure" subtitle="Shown on every widget on every publisher site"
              actions={<Button size="sm" variant="primary" onClick={() => toast('Disclosure settings saved', 'success')}>Save</Button>}>
              <Field label="Default disclosure text">
                <textarea className="lk-input" style={{ height: 80, resize: 'vertical', border: '1px solid var(--border-strong)', borderRadius: 5, padding: '7px 10px' }}
                  value={disclosureText} onChange={e => setDisclosureText(e.target.value)} />
              </Field>
              <div style={{ marginTop: 14, padding: '12px 14px', background: 'var(--accent-tint)', borderRadius: 8, fontSize: 12.5, color: 'var(--accent-2)' }}>
                <strong>Compliance reminder:</strong> Publishers cannot override this text to less-compliant phrasing. They can append their own line above it.
              </div>
            </Card>
          )}

          {section === 'widget-defaults' && (
            <Card title="Widget defaults" subtitle="Default settings for newly created widgets"
              actions={<Button size="sm" variant="primary" onClick={() => toast('Widget defaults saved', 'success')}>Save</Button>}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <Field label="Default layout">
                  <div style={{ display: 'flex', gap: 6 }}>
                    {['Grid', 'Wall', 'Carousel', 'Sidebar'].map(l => (
                      <button key={l} onClick={() => setDefaultLayout(l)}
                        className={`lk-btn lk-btn--sm ${defaultLayout === l ? 'lk-btn--primary' : 'lk-btn--secondary'}`}>{l}</button>
                    ))}
                  </div>
                </Field>
                <Field label="Default theme">
                  <div style={{ display: 'flex', gap: 6 }}>
                    {['Light', 'Dark', 'Auto'].map(t => (
                      <button key={t} onClick={() => setDefaultTheme(t)}
                        className={`lk-btn lk-btn--sm ${defaultTheme === t ? 'lk-btn--primary' : 'lk-btn--secondary'}`}>{t}</button>
                    ))}
                  </div>
                </Field>
                <Field label="Default max items">
                  <Input value={defaultItems} onChange={setDefaultItems} type="number" />
                </Field>
              </div>
            </Card>
          )}

          {section === 'tracking' && (
            <Card title="Tracking & privacy" subtitle="What we collect and how long we keep it"
              actions={<Button size="sm" variant="primary" onClick={() => toast('Tracking settings saved', 'success')}>Save</Button>}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <SettingsRow label="Hash IP addresses before storage" desc="SHA-256 with rotating salt. Raw IPs are never persisted.">
                  <Toggle checked={hashIp} onChange={setHashIp} />
                </SettingsRow>
                <SettingsRow label="Store raw User-Agent strings" desc="Disable to fingerprint by device class only.">
                  <Toggle checked={storeUa} onChange={setStoreUa} />
                </SettingsRow>
                <SettingsRow label="Anonymous visitor cookies" desc="180-day rotating ID, hash-only, no third-party sync.">
                  <Toggle checked={anonCookies} onChange={setAnonCookies} />
                </SettingsRow>
                <SettingsRow label="Viewability threshold" desc="A card must be ≥ X% visible for Y seconds to count.">
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Input value={viewPct} onChange={setViewPct} suffix="%" />
                    <Input value={viewSec} onChange={setViewSec} suffix="sec" />
                  </div>
                </SettingsRow>
              </div>
            </Card>
          )}

          {section === 'retention' && (
            <Card title="Event retention" subtitle="How long we keep detailed events before aggregating"
              actions={<Button size="sm" variant="primary" onClick={() => toast('Retention settings saved', 'success')}>Save</Button>}>
              <SettingsRow label="Event retention period" desc="Detailed events older than this are aggregated then deleted.">
                <Select value={retention} onChange={setRetention} options={[{ value: '30', label: '30 days' }, { value: '90', label: '90 days' }, { value: '180', label: '180 days' }, { value: '365', label: '365 days' }]} />
              </SettingsRow>
            </Card>
          )}

          {section === 'approval' && (
            <Card title="Product approval" subtitle="What happens when a seller submits a product"
              actions={<Button size="sm" variant="primary" onClick={() => toast('Approval settings saved', 'success')}>Save</Button>}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <SettingsRow label="Auto-approve products from trusted sellers" desc="A seller becomes trusted after 30 days and 100 approved products.">
                  <Toggle checked={autoApprove} onChange={setAutoApprove} />
                </SettingsRow>
                <SettingsRow label="Require image rights confirmation" desc="Seller must check 'I own / am licensed to use' before submit.">
                  <Toggle checked={requireImageRights} onChange={setRequireImageRights} />
                </SettingsRow>
                <SettingsRow label="Default claim level for new looks" desc="Conservative phrasing protects against endorsement claims.">
                  <Select value={defaultClaim} onChange={setDefaultClaim} options={[{ value: 'inspired', label: 'Inspired by' }, { value: 'similar', label: 'Similar to' }]} />
                </SettingsRow>
                <SettingsRow label="Auto-reject products with broken affiliate links">
                  <Toggle checked={autoRejectBroken} onChange={setAutoRejectBroken} />
                </SettingsRow>
              </div>
            </Card>
          )}

          {section === 'health' && (
            <Card title="Health checks" subtitle="Automated monitoring configuration"
              actions={<Button size="sm" variant="primary" onClick={() => toast('Health check settings saved', 'success')}>Save</Button>}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <Field label="Scan interval (minutes)">
                  <Input value={healthInterval} onChange={setHealthInterval} type="number" suffix="min" />
                </Field>
                <Field label="Alert email">
                  <Input value={alertEmail} onChange={setAlertEmail} type="email" />
                </Field>
              </div>
            </Card>
          )}

          {section === 'cache' && (
            <Card title="Analytics cache" subtitle="Controls how often cached data is refreshed"
              actions={<Button size="sm" variant="primary" onClick={() => toast('Cache settings saved', 'success')}>Save</Button>}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <Field label="Cache TTL (seconds)">
                  <Input value={cacheTtl} onChange={setCacheTtl} type="number" suffix="sec" />
                </Field>
                <SettingsRow label="Warm cache on deploy" desc="Pre-fill common queries when a new version is deployed.">
                  <Toggle checked={cacheWarm} onChange={setCacheWarm} />
                </SettingsRow>
              </div>
            </Card>
          )}

          {section === 'security' && (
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
              <div style={{ marginTop: 16 }}>
                <Button variant="secondary" onClick={() => toast('Generating new API keys…')}>Rotate API keys</Button>
              </div>
            </Card>
          )}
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
  const [categories, setCategories] = useState(LUK.categories);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: '', slug: '', parent: '', description: '' });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleNameChange = (v) => { setF('name', v); setF('slug', v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')); };

  const handleSave = () => {
    const newCat = { id: 'cat-' + Date.now(), name: form.name, slug: form.slug, parent: form.parent || null, children: [] };
    if (!form.parent) {
      setCategories(prev => [...prev, newCat]);
    }
    toast('Category created: ' + form.name, 'success');
    setShowCreate(false);
    setForm({ name: '', slug: '', parent: '', description: '' });
  };

  // Flatten all categories for parent select
  const flatCats = [];
  const flatten = (cats, depth = 0) => cats.forEach(c => { flatCats.push({ ...c, depth }); if (c.children) flatten(c.children, depth + 1); });
  flatten(LUK.categories);

  return (
    <Page title="Categories" subtitle="Hierarchical tagging for products and looks."
      actions={[
        <Button key="new" variant="primary" icon={Icon.plus} onClick={() => setShowCreate(true)}>Create category</Button>,
      ]}>
      <Card padded={false}>
        <div style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <span>Category</span>
          <span>Actions</span>
        </div>
        {categories.map(cat => (
          <CategoryNode key={cat.id} cat={cat} depth={0} onAction={(msg) => toast(msg)} />
        ))}
      </Card>

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Create category"
        footer={<>
          <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave} disabled={!form.name}>Create</Button>
        </>}>
        <Field label="Category name" required>
          <Input value={form.name} onChange={handleNameChange} placeholder="Salwar Kameez" />
        </Field>
        <Field label="Slug">
          <Input value={form.slug} onChange={v => setF('slug', v)} placeholder="salwar-kameez" />
        </Field>
        <Field label="Parent category" hint="Leave blank for top-level category">
          <Select value={form.parent} onChange={v => setF('parent', v)} placeholder="No parent (top-level)"
            options={flatCats.map(c => ({ value: c.id, label: '  '.repeat(c.depth) + c.name }))} />
        </Field>
        <Field label="Description">
          <textarea className="lk-input" style={{ height: 64, resize: 'vertical', border: '1px solid var(--border-strong)', borderRadius: 5, padding: '7px 10px' }}
            value={form.description} onChange={e => setF('description', e.target.value)} />
        </Field>
      </Modal>
    </Page>
  );
}

function CategoryNode({ cat, depth, onAction }) {
  const [open, setOpen] = useState(depth === 0);
  const hasChildren = cat.children && cat.children.length > 0;

  return (
    <div className="lk-cat-node" style={{ paddingLeft: depth * 24 }}>
      <div className="lk-cat-row">
        <button className="lk-cat-toggle" onClick={() => setOpen(o => !o)} disabled={!hasChildren}>
          {hasChildren ? (open
            ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
            : <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 6 6 6-6 6" /></svg>
          ) : <span style={{ display: 'inline-block', width: 12 }} />}
        </button>
        <span className="lk-cat-name">{cat.name}</span>
        <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginRight: 8 }}>{cat.slug}</span>
        {hasChildren && (
          <span style={{ background: 'var(--bg-elev)', color: 'var(--text-muted)', padding: '2px 7px', borderRadius: 10, fontSize: 11, fontWeight: 600, marginRight: 8 }}>{cat.children.length}</span>
        )}
        <div style={{ display: 'flex', gap: 4, marginLeft: 'auto' }}>
          <Button size="sm" variant="ghost" onClick={() => onAction('Editing category: ' + cat.name)}>Edit</Button>
          <Button size="sm" variant="ghost" onClick={() => onAction('Add subcategory to: ' + cat.name)}>+ Sub</Button>
          <Button size="sm" variant="ghost" onClick={() => onAction('Archived: ' + cat.name)}>Archive</Button>
        </div>
      </div>
      {hasChildren && open && (
        <div className="lk-cat-children">
          {cat.children.map(child => (
            <CategoryNode key={child.id} cat={child} depth={depth + 1} onAction={onAction} />
          ))}
        </div>
      )}
    </div>
  );
}

Object.assign(window, { SellersScreen, MerchantsScreen, AffiliatesScreen, UsersScreen, AuditScreen, SettingsScreen, CategoriesScreen, SettingsRow, CategoryNode });
