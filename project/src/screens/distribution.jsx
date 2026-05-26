// Lukstream — Publishers, Widgets, Widget Preview screens

function PublishersScreen() {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('all');
  const [filter, setFilter] = useState('all');
  const [publishers, setPublishers] = useState(LUK.publishers);
  const [showInvite, setShowInvite] = useState(false);
  const [selected, setSelected] = useState(null);

  // Invite form state
  const [form, setForm] = useState({ name: '', slug: '', website: '', domains: '', contactName: '', contactEmail: '', status: 'Active', region: 'IN', revShare: 30 });

  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleNameChange = (v) => {
    setF('name', v);
    setF('slug', v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
  };

  const rows = publishers.filter(p => {
    const statusMatch = filter === 'all' || (filter === 'active' && p.status === 'Active') || (filter === 'paused' && p.status !== 'Active');
    const searchMatch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.domain.toLowerCase().includes(search.toLowerCase());
    const regionMatch = region === 'all' || p.region.startsWith(region);
    return statusMatch && searchMatch && regionMatch;
  });

  const handleSave = () => {
    const newPub = {
      id: 'pub-' + Date.now(),
      name: form.name,
      slug: form.slug,
      domain: form.website.replace(/^https?:\/\//, ''),
      region: form.region,
      status: form.status,
      widgets: 0, streams: 0, impressions: 0, clicks: 0, ctr: 0, conversions: 0, revenue: 0,
      lastActivity: 'Just now',
      revShare: Number(form.revShare),
    };
    setPublishers(prev => [...prev, newPub]);
    toast('Publisher created', 'success');
    setShowInvite(false);
    setForm({ name: '', slug: '', website: '', domains: '', contactName: '', contactEmail: '', status: 'Active', region: 'IN', revShare: 30 });
  };

  return (
    <Page
      title="Publishers"
      subtitle="Community sites and portals running Lukstream widgets."
      actions={[
        <Button key="exp" variant="ghost" icon={Icon.download}>Export</Button>,
        <Button key="new" variant="primary" icon={Icon.plus} onClick={() => setShowInvite(true)}>Invite publisher</Button>,
      ]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Tabs value={filter} onChange={setFilter}
          tabs={[
            { value: 'all', label: 'All', count: publishers.length },
            { value: 'active', label: 'Active', count: publishers.filter(p => p.status === 'Active').length },
            { value: 'paused', label: 'Paused', count: publishers.filter(p => p.status !== 'Active').length },
            { value: 'invited', label: 'Invited', count: 3 },
          ]} />

        <div className="lk-filter-bar">
          <SearchInput value={search} onChange={setSearch} placeholder="Search publishers, domains, regions…" />
          <FilterChip label="Region" value={region}
            options={[{ value: 'all', label: 'All regions' }, { value: 'US', label: 'US' }, { value: 'CA', label: 'Canada' }, { value: 'UK', label: 'UK' }, { value: 'IN', label: 'India' }]}
            onChange={setRegion} />
          <FilterChip label="Sort" value="rev" options={[{ value: 'rev', label: 'Revenue' }, { value: 'imp', label: 'Impressions' }, { value: 'name', label: 'Name' }]} onChange={() => {}} />
          <Button variant="ghost" size="sm" icon={Icon.filter}>More filters</Button>
        </div>

        <Card padded={false}>
          <Table
            selectable
            columns={[
              { header: 'Publisher', render: (r) => (
                <div className="lk-cell-primary">
                  <Avatar name={r.name} size={32} tone={r.id === 'pub-onaad' ? '#7A1F1F' : r.id === 'pub-malu' ? '#C8541C' : '#5A3A1F'} />
                  <div className="lk-cell-primary-text">
                    <span className="lk-cell-primary-name">{r.name}</span>
                    <span className="lk-cell-primary-sub">{r.domain} · {r.region}</span>
                  </div>
                </div>
              )},
              { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
              { header: 'Widgets', render: (r) => <span className="lk-num">{r.widgets}</span>, align: 'right' },
              { header: 'Streams', render: (r) => <span className="lk-num">{r.streams}</span>, align: 'right' },
              { header: 'Impressions', render: (r) => <span className="lk-num">{fmt.k(r.impressions)}</span>, align: 'right' },
              { header: 'Clicks', render: (r) => <span className="lk-num">{fmt.k(r.clicks)}</span>, align: 'right' },
              { header: 'CTR', render: (r) => <span className="lk-num">{r.ctr.toFixed(1)}%</span>, align: 'right' },
              { header: 'Conv.', render: (r) => <span className="lk-num">{r.conversions}</span>, align: 'right' },
              { header: 'Revenue', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inrK(r.revenue)}</span>, align: 'right' },
              { header: 'Last activity', render: (r) => <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{r.lastActivity}</span> },
              { header: '', render: (r) => (
                <ActionMenu items={[
                  { label: 'View details', onClick: () => setSelected(r) },
                  { label: 'Edit', onClick: () => toast('Opening editor for ' + r.name) },
                  { label: r.status === 'Active' ? 'Pause' : 'Activate', onClick: () => {
                    setPublishers(prev => prev.map(p => p.id === r.id ? { ...p, status: p.status === 'Active' ? 'Paused' : 'Active' } : p));
                    toast((r.status === 'Active' ? 'Paused: ' : 'Activated: ') + r.name);
                  }},
                  { label: 'Generate embed code', onClick: () => toast('Embed code copied to clipboard', 'success') },
                  { label: 'View analytics', onClick: () => toast('Loading analytics for ' + r.name) },
                  '---',
                  { label: 'Block publisher', danger: true, onClick: () => toast('Publisher blocked: ' + r.name, 'danger') },
                ]} />
              ), width: 40 },
            ]}
            rows={rows}
            onRowClick={(r) => setSelected(r)}
          />
        </Card>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px', fontSize: 12.5, color: 'var(--text-muted)' }}>
          <div>Showing 1–{rows.length} of {publishers.length} publishers</div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <Button variant="ghost" size="sm">‹ Prev</Button>
            <span>Page 1 of 1</span>
            <Button variant="ghost" size="sm">Next ›</Button>
          </div>
        </div>
      </div>

      {/* Invite modal */}
      <Modal open={showInvite} onClose={() => setShowInvite(false)} title="Invite publisher"
        footer={<>
          <Button variant="ghost" onClick={() => setShowInvite(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave} disabled={!form.name}>Send invite</Button>
        </>}>
        <Field label="Publisher name" required>
          <Input value={form.name} onChange={handleNameChange} placeholder="Kerala Samajam Dallas" />
        </Field>
        <Field label="Slug" hint="Auto-generated from name">
          <Input value={form.slug} onChange={v => setF('slug', v)} placeholder="kerala-samajam-dallas" />
        </Field>
        <Field label="Website URL">
          <Input value={form.website} onChange={v => setF('website', v)} placeholder="https://ksadallas.org" />
        </Field>
        <Field label="Allowed domains" hint="Comma-separated list of domains where widget can embed">
          <Input value={form.domains} onChange={v => setF('domains', v)} placeholder="ksadallas.org, www.ksadallas.org" />
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Contact name">
            <Input value={form.contactName} onChange={v => setF('contactName', v)} placeholder="Full name" />
          </Field>
          <Field label="Contact email">
            <Input value={form.contactEmail} onChange={v => setF('contactEmail', v)} type="email" placeholder="contact@example.com" />
          </Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Status">
            <Select value={form.status} onChange={v => setF('status', v)}
              options={[{ value: 'Active', label: 'Active' }, { value: 'Invited', label: 'Invited' }, { value: 'Paused', label: 'Paused' }]} />
          </Field>
          <Field label="Default region">
            <Select value={form.region} onChange={v => setF('region', v)}
              options={[{ value: 'IN', label: 'India' }, { value: 'IN-KL', label: 'India — Kerala' }, { value: 'US', label: 'United States' }, { value: 'CA', label: 'Canada' }, { value: 'UK', label: 'United Kingdom' }]} />
          </Field>
        </div>
        <Field label="Revenue share %" hint="Publisher's cut of commission earned">
          <Input value={form.revShare} onChange={v => setF('revShare', v)} type="number" suffix="%" />
        </Field>
      </Modal>

      {/* Detail drawer */}
      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected?.name || ''} width={560}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Avatar name={selected.name} size={48} tone="#7A1F1F" />
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{selected.name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 12.5 }}>{selected.domain} · {selected.region}</div>
              </div>
              <div style={{ marginLeft: 'auto' }}><StatusBadge status={selected.status} /></div>
            </div>
            <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <Metric label="Revenue" value={fmt.inrK(selected.revenue)} />
              <Metric label="Conversions" value={fmt.num(selected.conversions)} />
              <Metric label="CTR" value={selected.ctr.toFixed(1) + '%'} />
            </div>
            <Card title="Details">
              <dl className="lk-detail-list">
                <dt>Domain</dt><dd><code style={{ fontFamily: 'var(--font-mono)' }}>{selected.domain}</code></dd>
                <dt>Region</dt><dd>{selected.region}</dd>
                <dt>Rev share</dt><dd>{selected.revShare}%</dd>
                <dt>Widgets</dt><dd>{selected.widgets}</dd>
                <dt>Streams</dt><dd>{selected.streams}</dd>
                <dt>Last activity</dt><dd>{selected.lastActivity}</dd>
                <dt>Impressions</dt><dd>{fmt.k(selected.impressions)}</dd>
                <dt>Clicks</dt><dd>{fmt.k(selected.clicks)}</dd>
              </dl>
            </Card>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" onClick={() => toast('Editing ' + selected.name)}>Edit</Button>
              <Button variant="ghost" onClick={() => toast('Embed code copied', 'success')}>Copy embed code</Button>
              <Button variant="ghost" onClick={() => toast('Opening analytics for ' + selected.name)}>Analytics</Button>
            </div>
          </div>
        )}
      </Drawer>
    </Page>
  );
}

function WidgetsScreen() {
  const [showNew, setShowNew] = useState(false);
  const [layout, setLayout] = useState('Wall');
  const [theme, setTheme] = useState('Light');
  const [maxItems, setMaxItems] = useState('8');
  const [toggles, setToggles] = useState({
    disclosure: true, celebNames: true, prices: true, whatsapp: true, filterPills: false,
    clickTracking: true, impressionTracking: true, viewability: true,
  });
  const setToggle = (k, v) => setToggles(t => ({ ...t, [k]: v }));

  const [newForm, setNewForm] = useState({ name: '', publisher: '', layout: 'Grid', streams: 4 });
  const setNF = (k, v) => setNewForm(f => ({ ...f, [k]: v }));

  return (
    <Page
      title="Widgets"
      subtitle="Configure embedded widgets for each publisher."
      actions={[
        <Button key="new" variant="primary" icon={Icon.plus} onClick={() => setShowNew(true)}>New widget</Button>,
      ]}
    >
      <div className="lk-grid-2-1">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Card padded={false}>
            <Table
              columns={[
                { header: 'Widget', render: (r) => (
                  <div>
                    <div style={{ fontWeight: 600 }}>{r.name}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{r.siteKey}</div>
                  </div>
                ) },
                { header: 'Publisher', render: (r) => r.publisher },
                { header: 'Layout', render: (r) => <Badge tone="neutral">{r.layout}</Badge> },
                { header: 'Streams', render: (r) => <span className="lk-num">{r.streams}</span>, align: 'right' },
                { header: 'Impressions', render: (r) => <span className="lk-num">{fmt.k(r.impr)}</span>, align: 'right' },
                { header: 'CTR', render: (r) => <span className="lk-num">{r.ctr}%</span>, align: 'right' },
                { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
                { header: '', render: (r) => (
                  <ActionMenu items={[
                    { label: 'Edit config', onClick: () => toast('Editing widget: ' + r.name) },
                    { label: 'Copy embed code', onClick: () => toast('Embed code copied', 'success') },
                    { label: 'View analytics', onClick: () => toast('Analytics for: ' + r.name) },
                    '---',
                    { label: r.status === 'Active' ? 'Pause widget' : 'Activate widget', onClick: () => toast((r.status === 'Active' ? 'Paused: ' : 'Activated: ') + r.name) },
                  ]} />
                ) },
              ]}
              rows={[
                { name: 'Onaad Onam Edit', siteKey: 'kerala-samajam-ny-main', publisher: 'Onaad', layout: 'Wall', streams: 8, impr: 142800, ctr: 5.4, status: 'Active' },
                { name: 'Kerala Samajam — Community page', siteKey: 'kspb-community', publisher: 'Kerala Samajam NY', layout: 'Grid', streams: 6, impr: 84200, ctr: 5.0, status: 'Active' },
                { name: 'KCT Toronto — Wedding guide', siteKey: 'kct-wedding', publisher: 'KCT Toronto', layout: 'Grid', streams: 5, impr: 64200, ctr: 5.4, status: 'Active' },
                { name: 'Maluvibe — Fashion sidebar', siteKey: 'maluvibe-side', publisher: 'Maluvibe', layout: 'Sidebar', streams: 4, impr: 48400, ctr: 6.0, status: 'Active' },
                { name: 'Houston Malayali — Homepage', siteKey: 'hma-home', publisher: 'Houston Malayali', layout: 'Carousel', streams: 3, impr: 32400, ctr: 5.0, status: 'Active' },
                { name: 'SICP UK — Lifestyle section', siteKey: 'sicp-life', publisher: 'SICP UK', layout: 'Grid', streams: 5, impr: 38200, ctr: 5.3, status: 'Active' },
                { name: 'Edappally CN — Test', siteKey: 'edappally-test', publisher: 'Edappally CN', layout: 'Grid', streams: 2, impr: 1240, ctr: 4.2, status: 'Paused' },
              ]}
            />
          </Card>
        </div>

        {/* Embed code panel */}
        <Card title="Embed code" subtitle="Onaad Onam Edit"
          actions={<Button size="sm" icon={Icon.copy} onClick={() => toast('Embed code copied to clipboard', 'success')}>Copy</Button>}>
          <div className="lk-code">
{`<div id="celebrity-shop-widget"></div>

`}<span className="tok-tag">{'<script'}</span>{`
  async
  `}<span className="tok-attr">{'src'}</span>{`=`}<span className="tok-string">{'"https://cdn.lukstream.com/widget/v1/widget.js"'}</span>{`
  `}<span className="tok-attr">{'data-site-key'}</span>{`=`}<span className="tok-string">{'"onaad-onam-edit"'}</span>{`
  `}<span className="tok-attr">{'data-container-id'}</span>{`=`}<span className="tok-string">{'"celebrity-shop-widget"'}</span>{`
  `}<span className="tok-attr">{'data-layout'}</span>{`=`}<span className="tok-string">{'"wall"'}</span>{`
  `}<span className="tok-attr">{'data-theme'}</span>{`=`}<span className="tok-string">{'"light"'}</span>{`
  `}<span className="tok-attr">{'data-limit'}</span>{`=`}<span className="tok-string">{'"8"'}</span>{`>
`}<span className="tok-tag">{'</script>'}</span>
          </div>

          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div className="lk-stat-row">
              <span className="lk-stat-row-label">Domain verification</span>
              <Badge tone="success" dot>onaad.com verified</Badge>
            </div>
            <div className="lk-stat-row">
              <span className="lk-stat-row-label">CDN region</span>
              <span className="lk-stat-row-value">Mumbai (ap-south-1)</span>
            </div>
            <div className="lk-stat-row">
              <span className="lk-stat-row-label">Last loaded</span>
              <span className="lk-stat-row-value">14 sec ago</span>
            </div>
            <div className="lk-stat-row">
              <span className="lk-stat-row-label">Avg load time</span>
              <span className="lk-stat-row-value">142 ms</span>
            </div>
          </div>

          <div style={{ marginTop: 16, padding: '12px 14px', background: 'var(--accent-tint)', borderRadius: 8, fontSize: 12, color: 'var(--accent-2)' }}>
            <strong>Test mode:</strong> use <code style={{ fontFamily: 'var(--font-mono)' }}>?lukstream_debug=1</code> on any URL to see event overlays.
          </div>
        </Card>
      </div>

      {/* Config form preview */}
      <Card title="Widget configuration" subtitle="Onaad Onam Edit · kerala-samajam-ny-main"
        actions={<Button variant="primary" size="sm" onClick={() => toast('Widget configuration saved', 'success')}>Save config</Button>}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Field label="Widget name" required>
              <Input value="Onaad Onam Edit" />
            </Field>
            <Field label="Publisher">
              <Select value="onaad" options={[{ value: 'onaad', label: 'Onaad — Malayali Diaspora Daily' }]} />
            </Field>
            <Field label="Layout">
              <div style={{ display: 'flex', gap: 6 }}>
                {['Grid', 'Carousel', 'Sidebar', 'Wall'].map((l) => (
                  <button key={l} onClick={() => setLayout(l)}
                    className={`lk-btn lk-btn--sm ${layout === l ? 'lk-btn--primary' : 'lk-btn--secondary'}`}>{l}</button>
                ))}
              </div>
            </Field>
            <Field label="Theme">
              <div style={{ display: 'flex', gap: 6 }}>
                {['Light', 'Dark', 'Auto'].map((t) => (
                  <button key={t} onClick={() => setTheme(t)}
                    className={`lk-btn lk-btn--sm ${theme === t ? 'lk-btn--primary' : 'lk-btn--secondary'}`}>{t}</button>
                ))}
              </div>
            </Field>
            <Field label="Max items">
              <Input value={maxItems} onChange={setMaxItems} type="number" />
            </Field>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Field label="Allowed streams">
              <div className="lk-chip-row">
                {['Sai Pallavi Inspired', 'Onam 2026', 'Wedding Guest', 'Ethnicwear', 'Jhumkas', 'Budget'].map(s => (
                  <span key={s} className="lk-chip lk-chip--accent">{s} <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg></span>
                ))}
                <button className="lk-chip" style={{ cursor: 'pointer' }} onClick={() => toast('Stream picker coming soon')}>+ Add stream</button>
              </div>
            </Field>
            <Field label="Show on widget">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <Toggle checked={toggles.disclosure} onChange={v => setToggle('disclosure', v)} label="Affiliate disclosure" />
                <Toggle checked={toggles.celebNames} onChange={v => setToggle('celebNames', v)} label="Celebrity names" />
                <Toggle checked={toggles.prices} onChange={v => setToggle('prices', v)} label="Prices" />
                <Toggle checked={toggles.whatsapp} onChange={v => setToggle('whatsapp', v)} label="WhatsApp share" />
                <Toggle checked={toggles.filterPills} onChange={v => setToggle('filterPills', v)} label="Stream filter pills" />
              </div>
            </Field>
            <Field label="Tracking">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <Toggle checked={toggles.clickTracking} onChange={v => setToggle('clickTracking', v)} label="Click tracking" />
                <Toggle checked={toggles.impressionTracking} onChange={v => setToggle('impressionTracking', v)} label="Impression tracking" />
                <Toggle checked={toggles.viewability} onChange={v => setToggle('viewability', v)} label="Viewability tracking (50%, 1s)" />
              </div>
            </Field>
          </div>
        </div>
      </Card>

      {/* New widget modal */}
      <Modal open={showNew} onClose={() => setShowNew(false)} title="Create widget"
        footer={<>
          <Button variant="ghost" onClick={() => setShowNew(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => { toast('Widget created', 'success'); setShowNew(false); }}>Create</Button>
        </>}>
        <Field label="Widget name" required>
          <Input value={newForm.name} onChange={v => setNF('name', v)} placeholder="Publisher — Page name" />
        </Field>
        <Field label="Publisher">
          <Select value={newForm.publisher} onChange={v => setNF('publisher', v)}
            placeholder="Select publisher"
            options={LUK.publishers.map(p => ({ value: p.id, label: p.name }))} />
        </Field>
        <Field label="Layout">
          <Select value={newForm.layout} onChange={v => setNF('layout', v)}
            options={['Grid', 'Wall', 'Carousel', 'Sidebar']} />
        </Field>
        <Field label="Default streams">
          <div className="lk-chip-row">
            {LUK.streams.slice(0, 3).map(s => (
              <span key={s.id} className="lk-chip lk-chip--accent">{s.name}</span>
            ))}
            <button className="lk-chip" style={{ cursor: 'pointer' }} onClick={() => toast('Stream picker coming soon')}>+ Add</button>
          </div>
        </Field>
      </Modal>
    </Page>
  );
}

function WidgetPreviewScreen() {
  const [layout, setLayout] = useState('wall');
  const [theme, setTheme] = useState('light');

  return (
    <Page
      title="Widget preview"
      subtitle="See exactly how the embedded widget appears on a publisher's page across layouts and states."
      actions={[
        <Button key="copy" variant="ghost" icon={Icon.copy} onClick={() => toast('Embed code copied', 'success')}>Copy embed</Button>,
        <a key="open" href="Lukstream Demo.html" target="_blank" rel="noopener" className="lk-btn lk-btn--secondary lk-btn--md" style={{ textDecoration: 'none' }}>
          <span className="lk-btn-icon">{Icon.external}</span>
          View on publisher site
        </a>,
      ]}
    >
      <Tabs value={layout} onChange={setLayout}
        tabs={[
          { value: 'wall', label: 'Full shopping wall' },
          { value: 'grid', label: 'Grid' },
          { value: 'carousel', label: 'Carousel' },
          { value: 'sidebar', label: 'Sidebar' },
          { value: 'mobile', label: 'Mobile' },
          { value: 'states', label: 'States' },
        ]} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0' }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Theme</span>
        <div style={{ display: 'flex', gap: 4 }}>
          <Button size="sm" variant={theme === 'light' ? 'primary' : 'secondary'} onClick={() => setTheme('light')}>Light</Button>
          <Button size="sm" variant={theme === 'dark' ? 'primary' : 'secondary'} onClick={() => setTheme('dark')}>Dark</Button>
        </div>
        <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)' }}>
          Site: <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--text)' }}>onaad.com/onam-2026-style-guide</code>
        </span>
      </div>

      {layout !== 'mobile' && layout !== 'states' && (
        <div className="lk-frame">
          <div className="lk-frame-chrome">
            <div className="lk-frame-chrome-dots"><span /><span /><span /></div>
            <div className="lk-frame-chrome-url">onaad.com/onam-2026-style-guide</div>
            <div style={{ marginLeft: 'auto' }}>Lukstream widget · v1.4.2</div>
          </div>
          <div style={{ padding: layout === 'sidebar' ? '24px' : '0', background: theme === 'dark' ? '#0E0A06' : '#FBF8F2' }}>
            {layout === 'wall' && <WidgetShoppingWall theme={theme} />}
            {layout === 'grid' && <div style={{ padding: '0 24px' }}><WidgetGrid theme={theme} /></div>}
            {layout === 'carousel' && <div style={{ padding: '0 24px' }}><WidgetCarousel theme={theme} /></div>}
            {layout === 'sidebar' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, maxWidth: 980, margin: '0 auto' }}>
                <div style={{ padding: 18, background: 'rgba(255,255,255,0.5)', borderRadius: 12 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 10 }}>Onam 2026 style guide</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6 }}>
                    The Onam season is back, and the Malayalam fashion scene has never looked better. From Sai Pallavi's understated pastel salwars to Aishwarya Lekshmi's pristine kanchipuram for the festival opener, here are the looks our editors are loving — and where to shop similar pieces.
                  </div>
                  <div style={{ marginTop: 16, height: 200, background: '#E8E0CE', borderRadius: 8, display: 'grid', placeItems: 'center', color: 'var(--text-muted)', fontSize: 12 }}>Article image</div>
                  <div style={{ marginTop: 14, color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>
                    Three days of Onam means three opportunities to put a fresh outfit on display — but with the right curation, you don't need a bottomless closet. We've broken down the elements of each celebrity look into shoppable pieces from boutiques in Kerala, Bangalore, and across the diaspora…
                  </div>
                </div>
                <WidgetSidebar theme={theme} />
              </div>
            )}
          </div>
        </div>
      )}

      {layout === 'mobile' && (
        <Card title="Mobile layout" subtitle="The widget at a 320px viewport — what most consumers actually see.">
          <div style={{ display: 'flex', gap: 32, alignItems: 'center', justifyContent: 'center', padding: '20px 0', flexWrap: 'wrap' }}>
            <WidgetMobile />
            <div style={{ maxWidth: 360 }}>
              <div className="lk-eyebrow" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 700 }}>Mobile-first</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, margin: '8px 0', letterSpacing: '-0.01em' }}>Stacked rows, generous tap targets, 44pt minimum.</h3>
              <ul style={{ color: 'var(--text-muted)', fontSize: 13.5, lineHeight: 1.7, paddingLeft: 18 }}>
                <li>Image and copy reflow to side-by-side card pattern</li>
                <li>Filter pills become horizontal scroll</li>
                <li>Affiliate disclosure stays above the fold of the widget</li>
                <li>"Shop the look" CTA is always visible without scrolling</li>
                <li>Tap targets meet 44pt minimum</li>
                <li>Lazy-loads images below the fold; viewability still tracked</li>
              </ul>
            </div>
          </div>
        </Card>
      )}

      {layout === 'states' && (
        <div className="lk-grid-3">
          <Card title="Loading" subtitle="Shown for ≤ 400ms typically." padded={false}>
            <div style={{ padding: 16 }}><WidgetState kind="loading" /></div>
          </Card>
          <Card title="Empty" subtitle="No looks match the publisher's stream filters." padded={false}>
            <div style={{ padding: 16 }}><WidgetState kind="empty" /></div>
          </Card>
          <Card title="Error" subtitle="Network or feed API failed; auto-retries." padded={false}>
            <div style={{ padding: 16 }}><WidgetState kind="error" /></div>
          </Card>
        </div>
      )}
    </Page>
  );
}

Object.assign(window, { PublishersScreen, WidgetsScreen, WidgetPreviewScreen });
