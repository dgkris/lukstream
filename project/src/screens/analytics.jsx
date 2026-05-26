// Lukstream — Analytics, Conversions, Health Checks

function AnalyticsScreen() {
  const m = LUK.metrics;
  const ts = LUK.timeseries;
  const [chartTab, setChartTab] = useState('impressions');
  const [publisher, setPublisher] = useState('all');
  const [stream, setStream] = useState('all');
  const [dateRange, setDateRange] = useState('Last 30 days');

  const chartData = {
    impressions: { series: ts.impressions, color: '#C8541C', format: undefined },
    clicks: { series: ts.clicks, color: '#7A1F1F', format: undefined },
    revenue: { series: ts.revenue, color: '#C9A14A', format: fmt.inrK },
    ctr: { series: ts.ctr, color: '#2F7D4F', format: (v) => v.toFixed(1) + '%' },
  };
  const chart = chartData[chartTab];

  const filteredPublishers = LUK.publishers.filter(p =>
    publisher === 'all' || p.name === publisher
  );
  const filteredStreams = LUK.streams.filter(s =>
    stream === 'all' || s.name === stream
  );

  return (
    <Page
      title="Analytics"
      subtitle={`Cross-publisher performance · ${dateRange}`}
      actions={[
        <Button key="exp" variant="ghost" icon={Icon.download} onClick={() => toast('Exporting analytics to CSV…')}>Export CSV</Button>,
        <Button key="rep" variant="secondary" onClick={() => toast('Report scheduling coming soon')}>Schedule report</Button>,
      ]}
    >
      <div className="lk-filter-bar">
        <DateRange value={dateRange} onChange={setDateRange} />
        <FilterChip label="Publisher" value={publisher}
          options={[{ value: 'all', label: 'All publishers' }, ...LUK.publishers.map(p => ({ value: p.name, label: p.name }))]}
          onChange={setPublisher} />
        <FilterChip label="Stream" value={stream}
          options={[{ value: 'all', label: 'All streams' }, ...LUK.streams.map(s => ({ value: s.name, label: s.name }))]}
          onChange={setStream} />
        <FilterChip label="Celebrity" value="all" options={['All celebrities', ...LUK.celebrities.map(c => c.name)]} onChange={() => {}} />
        <FilterChip label="Country" value="all" options={['All', 'United States', 'India', 'Canada', 'United Kingdom']} onChange={() => {}} />
        <FilterChip label="Device" value="all" options={['All devices', 'Mobile', 'Desktop', 'Tablet']} onChange={() => {}} />
        <Button variant="ghost" size="sm" icon={Icon.filter}>More filters</Button>
        <div style={{ marginLeft: 'auto' }}>
          <Button size="sm" variant="ghost" onClick={() => toast('View saved')}>Save view</Button>
        </div>
      </div>

      {/* Metric strip */}
      <div className="lk-metric-grid">
        <Metric label="Widget loads" value={fmt.k(m.impressions.total * 1.4)} delta="+19.2%" trend={ts.impressions} accent="#C8541C" />
        <Metric label="Impressions" value={fmt.k(m.impressions.total)} delta={m.impressions.delta} trend={ts.impressions} accent="#C8541C" />
        <Metric label="Viewable impr." value={fmt.k(m.viewable.total)} delta={m.viewable.delta} trend={ts.viewability} accent="#7A1F1F" hint="76.3% viewability" />
        <Metric label="Clicks" value={fmt.k(m.clicks.total)} delta={m.clicks.delta} trend={ts.clicks} accent="#C9A14A" />
        <Metric label="CTR" value={m.ctr.v.toFixed(2) + '%'} delta={m.ctr.delta} trend={ts.ctr} accent="#C8541C" />
        <Metric label="Conversions" value={fmt.k(m.conversions.total)} delta={m.conversions.delta} trend={ts.conversions} accent="#2F7D4F" />
        <Metric label="Conv. rate" value={m.cvRate.v.toFixed(2) + '%'} delta={m.cvRate.delta} accent="#2F7D4F" />
        <Metric label="Revenue" value={fmt.inrK(m.revenue.total)} delta={m.revenue.delta} trend={ts.revenue} accent="#C8541C" />
      </div>

      {/* Main chart with tabs */}
      <Card title="Performance trend" subtitle={dateRange} actions={
        <div style={{ display: 'flex', gap: 4 }}>
          {['impressions', 'clicks', 'revenue', 'ctr'].map(k => (
            <Button key={k} size="sm" variant={chartTab === k ? 'primary' : 'ghost'}
              onClick={() => setChartTab(k)}>
              {k.charAt(0).toUpperCase() + k.slice(1)}
            </Button>
          ))}
        </div>
      }>
        <AreaChart series={chart.series} height={240} color={chart.color} format={chart.format} />
      </Card>

      {/* Two additional charts */}
      <div className="lk-grid-2">
        <Card title="Revenue" subtitle="Last 30 days · INR">
          <AreaChart series={ts.revenue} height={220} color="#C9A14A" format={fmt.inrK} />
        </Card>
        <Card title="CTR & viewability rates" subtitle="Last 30 days">
          <AreaChart series={ts.ctr} height={220} color="#2F7D4F" format={(v) => v.toFixed(1) + '%'} />
        </Card>
      </div>

      {/* Breakdown tables */}
      <div className="lk-grid-2">
        <Card title="Top streams" subtitle="By revenue" padded={false}>
          <Table dense
            columns={[
              { header: 'Stream', render: (r) => <span style={{ fontWeight: 600 }}>{r.name}</span> },
              { header: 'Impr.', render: (r) => <span className="lk-num">{fmt.k(r.impressions)}</span>, align: 'right' },
              { header: 'Clicks', render: (r) => <span className="lk-num">{fmt.k(r.clicks)}</span>, align: 'right' },
              { header: 'CTR', render: (r) => <span className="lk-num">{r.ctr.toFixed(1)}%</span>, align: 'right' },
              { header: 'Conv.', render: (r) => <span className="lk-num">{r.conversions}</span>, align: 'right' },
              { header: 'Revenue', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inrK(r.revenue)}</span>, align: 'right' },
            ]}
            rows={filteredStreams.slice(0, 7)}
          />
        </Card>

        <Card title="Top page URLs" subtitle="Where the widget appears" padded={false}>
          <Table dense
            columns={[
              { header: 'URL', render: (r) => (
                <div>
                  <div style={{ fontWeight: 600, fontSize: 12.5 }}>{r.url}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{r.domain}</div>
                </div>
              ) },
              { header: 'Impr.', render: (r) => <span className="lk-num">{fmt.k(r.impressions)}</span>, align: 'right' },
              { header: 'CTR', render: (r) => <span className="lk-num">{r.ctr.toFixed(1)}%</span>, align: 'right' },
              { header: 'Revenue', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inrK(r.revenue)}</span>, align: 'right' },
            ]}
            rows={LUK.urls.slice(0, 7)}
          />
        </Card>
      </div>

      <Card title="Publisher performance" subtitle={publisher !== 'all' ? `Filtered: ${publisher}` : 'All publishers'} padded={false}>
        <Table
          columns={[
            { header: 'Publisher', render: (r) => (
              <div className="lk-cell-primary">
                <Avatar name={r.name} size={28} tone="#5A3A1F" />
                <div className="lk-cell-primary-text">
                  <span className="lk-cell-primary-name">{r.name}</span>
                  <span className="lk-cell-primary-sub">{r.domain}</span>
                </div>
              </div>
            ) },
            { header: 'Widgets', render: (r) => <span className="lk-num">{r.widgets}</span>, align: 'right' },
            { header: 'Impressions', render: (r) => <span className="lk-num">{fmt.k(r.impressions)}</span>, align: 'right' },
            { header: 'Viewable', render: (r) => <span className="lk-num">{fmt.k(r.impressions * 0.76)}</span>, align: 'right' },
            { header: 'Clicks', render: (r) => <span className="lk-num">{fmt.k(r.clicks)}</span>, align: 'right' },
            { header: 'CTR', render: (r) => <span className="lk-num">{r.ctr.toFixed(1)}%</span>, align: 'right' },
            { header: 'Conv.', render: (r) => <span className="lk-num">{r.conversions}</span>, align: 'right' },
            { header: 'Conv. rate', render: (r) => <span className="lk-num">{(r.conversions / r.clicks * 100).toFixed(2)}%</span>, align: 'right' },
            { header: 'Revenue', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inrK(r.revenue)}</span>, align: 'right' },
            { header: 'Trend', render: () => <Spark data={ts.clicks.slice(-10)} color="#C8541C" width={70} height={20} />, align: 'right' },
          ]}
          rows={filteredPublishers.sort((a, b) => b.revenue - a.revenue).slice(0, 8)}
        />
      </Card>
    </Page>
  );
}

function ConversionsScreen() {
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [provider, setProvider] = useState('all');
  const [publisher, setPublisher] = useState('all');
  const [showManual, setShowManual] = useState(false);
  const fileRef = useRef(null);

  const [form, setForm] = useState({ trackCode: '', product: '', publisher: '', amount: '', commission: '', currency: 'INR', status: 'Pending' });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const filtered = LUK.conversions.filter(c => {
    const tabMatch = tab === 'all'
      || (tab === 'approved' && c.status === 'Approved')
      || (tab === 'pending' && c.status === 'Pending')
      || (tab === 'reversed' && c.status === 'Reversed')
      || (tab === 'unattributed' && c.status === 'Unattributed');
    const searchMatch = !search || c.order.toLowerCase().includes(search.toLowerCase()) || c.product.toLowerCase().includes(search.toLowerCase()) || c.publisher.toLowerCase().includes(search.toLowerCase()) || c.trackCode.toLowerCase().includes(search.toLowerCase());
    const providerMatch = provider === 'all' || c.provider === provider;
    const pubMatch = publisher === 'all' || c.publisher === publisher;
    return tabMatch && searchMatch && providerMatch && pubMatch;
  });

  return (
    <Page
      title="Conversions"
      subtitle="Every purchase and revenue event from postbacks, direct callbacks, and CSV imports."
      actions={[
        <Button key="imp" variant="ghost" icon={Icon.upload} onClick={() => { toast('CSV import ready — drag a file or click to browse'); fileRef.current && fileRef.current.click(); }}>Import CSV</Button>,
        <Button key="exp" variant="ghost" icon={Icon.download} onClick={() => toast('Exporting conversions…')}>Export</Button>,
        <Button key="new" variant="primary" onClick={() => setShowManual(true)}>Manual conversion</Button>,
      ]}
    >
      <input ref={fileRef} type="file" accept=".csv" style={{ display: 'none' }} onChange={(e) => { if (e.target.files[0]) toast('CSV imported: ' + e.target.files[0].name, 'success'); }} />

      <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        <Metric label="Total conversions" value="1,284" delta="+31.2%" accent="#2F7D4F" />
        <Metric label="Approved" value="1,118" delta="+28.4%" hint="87.1% rate" accent="#2F7D4F" />
        <Metric label="Pending" value="124" delta="+6 today" accent="#B5640E" />
        <Metric label="Reversed" value="22" delta="-4 vs last 30d" accent="#B91C3C" />
        <Metric label="Unattributed" value="20" delta="+2 today" hint="Needs manual review" accent="#8A7E6E" />
      </div>

      <Tabs value={tab} onChange={setTab}
        tabs={[
          { value: 'all', label: 'All', count: '1,284' },
          { value: 'approved', label: 'Approved', count: '1,118' },
          { value: 'pending', label: 'Pending', count: 124 },
          { value: 'reversed', label: 'Reversed', count: 22 },
          { value: 'unattributed', label: 'Unattributed', count: 20 },
        ]} />

      <div className="lk-filter-bar" style={{ marginTop: 12, marginBottom: 0 }}>
        <SearchInput value={search} onChange={setSearch} placeholder="Search order ID, tracking code, product…" />
        <FilterChip label="Provider" value={provider}
          options={[{ value: 'all', label: 'All providers' }, ...['Amazon Associates', 'Impact', 'CJ Affiliate', 'Direct Merchant', 'Manual'].map(p => ({ value: p, label: p }))]}
          onChange={setProvider} />
        <FilterChip label="Publisher" value={publisher}
          options={[{ value: 'all', label: 'All publishers' }, ...LUK.publishers.map(p => ({ value: p.name, label: p.name }))]}
          onChange={setPublisher} />
        <DateRange value="Last 7 days" onChange={() => {}} />
      </div>

      <Card padded={false}>
        <Table
          columns={[
            { header: 'Order', render: (r) => (
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600 }}>{r.order}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.occurred}</div>
              </div>
            ) },
            { header: 'Provider', render: (r) => <Badge tone="neutral">{r.provider}</Badge> },
            { header: 'Tracking code', render: (r) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>{r.trackCode}</span> },
            { header: 'Product', render: (r) => (
              <div style={{ maxWidth: 220 }}>
                <div style={{ fontWeight: 500, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.product}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.seller}</div>
              </div>
            ) },
            { header: 'Publisher / Stream', render: (r) => (
              <div>
                <div style={{ fontSize: 13 }}>{r.publisher}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.stream}</div>
              </div>
            ) },
            { header: 'Sale', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inrK(r.sale)}</span>, align: 'right' },
            { header: 'Commission', render: (r) => <span className="lk-num" style={{ color: 'var(--success)', fontWeight: 600 }}>{fmt.inrK(r.commission)}</span>, align: 'right' },
            { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            { header: '', render: (r) => (
              <ActionMenu items={[
                { label: 'View details', onClick: () => toast('Viewing conversion: ' + r.order) },
                { label: 'Approve', onClick: () => toast('Approved: ' + r.order, 'success') },
                { label: 'Reverse', danger: true, onClick: () => toast('Reversed: ' + r.order, 'danger') },
              ]} />
            ) },
          ]}
          rows={filtered}
        />
      </Card>

      <Card title="Attribution chain" subtitle="How a typical conversion is matched"
        actions={<Button size="sm" variant="ghost" onClick={() => toast('Opening attribution config…')}>Configure</Button>}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr) auto', gap: 8, alignItems: 'stretch' }}>
          <AttribStep n={1} label="Postback received" detail="POST /postbacks/amazon · 14:32:18" />
          <AttribArrow />
          <AttribStep n={2} label="Tracking code matched" detail={<><code style={{ fontFamily: 'var(--font-mono)' }}>lk_kts_18420</code></>} />
          <AttribArrow />
          <AttribStep n={3} label="Click event resolved" detail="onaad.com/sai-pallavi · 14:08:42" />
          <AttribArrow />
          <AttribStep n={4} label="Entities attached" detail="Onaad → Sai Pallavi → Jhumka House" />
          <AttribArrow />
          <AttribStep n={5} label="Conversion stored" detail="₹40 commission · APPROVED" tone="success" />
        </div>
      </Card>

      <Modal open={showManual} onClose={() => setShowManual(false)} title="Manual conversion"
        footer={<>
          <Button variant="ghost" onClick={() => setShowManual(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => { toast('Manual conversion recorded', 'success'); setShowManual(false); }}>Record conversion</Button>
        </>}>
        <Field label="Tracking code">
          <Input value={form.trackCode} onChange={v => setF('trackCode', v)} placeholder="lk_kts_XXXXX" />
        </Field>
        <Field label="Product">
          <Select value={form.product} onChange={v => setF('product', v)} placeholder="Select product"
            options={LUK.products.map(p => ({ value: p.id, label: p.title }))} />
        </Field>
        <Field label="Publisher">
          <Select value={form.publisher} onChange={v => setF('publisher', v)} placeholder="Select publisher"
            options={LUK.publishers.map(p => ({ value: p.id, label: p.name }))} />
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
          <Field label="Sale amount">
            <Input value={form.amount} onChange={v => setF('amount', v)} type="number" placeholder="1299" />
          </Field>
          <Field label="Commission">
            <Input value={form.commission} onChange={v => setF('commission', v)} type="number" placeholder="130" />
          </Field>
          <Field label="Currency">
            <Select value={form.currency} onChange={v => setF('currency', v)} options={['INR', 'USD', 'CAD', 'GBP']} />
          </Field>
        </div>
        <Field label="Status">
          <Select value={form.status} onChange={v => setF('status', v)} options={['Pending', 'Approved', 'Unattributed']} />
        </Field>
      </Modal>
    </Page>
  );
}

function AttribStep({ n, label, detail, tone = 'default' }) {
  const bg = tone === 'success' ? 'var(--success-soft)' : 'var(--surface-2)';
  const border = tone === 'success' ? 'var(--success)' : 'var(--border-strong)';
  return (
    <div style={{ background: bg, border: `1px solid ${border}40`, borderRadius: 8, padding: '12px 14px', minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
        <span style={{ width: 18, height: 18, borderRadius: '50%', background: tone === 'success' ? 'var(--success)' : 'var(--accent)', color: 'white', fontSize: 10, fontWeight: 700, display: 'grid', placeItems: 'center' }}>{n}</span>
        <span style={{ fontWeight: 700, fontSize: 12.5 }}>{label}</span>
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{detail}</div>
    </div>
  );
}

function AttribArrow() {
  return (
    <div style={{ display: 'grid', placeItems: 'center', color: 'var(--text-faint)' }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 6 6 6-6 6" /></svg>
    </div>
  );
}

function HealthScreen() {
  const [issues, setIssues] = useState(LUK.health);
  const [running, setRunning] = useState(false);
  const [investigating, setInvestigating] = useState(null);
  const [showAddRule, setShowAddRule] = useState(false);
  const [ruleForm, setRuleForm] = useState({ name: '', condition: '', action: '', threshold: '' });
  const setRF = (k, v) => setRuleForm(f => ({ ...f, [k]: v }));

  const runChecks = () => {
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      toast('All checks complete — 2 critical, 4 warnings');
    }, 2000);
  };

  return (
    <Page
      title="Health checks"
      subtitle="Automated monitoring of products, links, images, postbacks, and publisher widgets."
      actions={[
        <Button key="run" variant="primary"
          onClick={runChecks}
          icon={running ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin 1s linear infinite' }}><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg> : undefined}>
          {running ? 'Running checks…' : 'Run all checks now'}
        </Button>,
      ]}
    >
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>

      <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        <Metric label="Critical issues" value={String(issues.filter(h => h.severity === 'critical').length)} delta="+1 today" accent="#B91C3C" />
        <Metric label="Warnings" value={String(issues.filter(h => h.severity === 'warning').length)} delta="+1 today" accent="#B5640E" />
        <Metric label="Info" value={String(issues.filter(h => h.severity === 'info').length)} hint="Auto-resolves" accent="#8A7E6E" />
        <Metric label="Healthy products" value="1,028" hint="91.5% of catalog" accent="#2F7D4F" />
        <Metric label="Last full scan" value="14m ago" hint="Next: in 16 min" />
      </div>

      <div className="lk-grid-2-1">
        <Card title="Active issues" padded={false}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {issues.map((h) => (
              <div key={h.id} style={{ display: 'grid', gridTemplateColumns: '6px 1fr auto', gap: 14, padding: '14px 18px', borderBottom: '1px solid var(--border)', alignItems: 'flex-start' }}>
                <div style={{ width: 6, height: 6, marginTop: 6, borderRadius: '50%', background: h.severity === 'critical' ? '#B91C3C' : h.severity === 'warning' ? '#B5640E' : '#8A7E6E' }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 2 }}>
                    <Badge size="sm" tone={h.severity === 'critical' ? 'danger' : h.severity === 'warning' ? 'amber' : 'neutral'}>{h.kind}</Badge>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>· {h.detected}</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{h.subject}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{h.detail}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                    {h.seller !== '—' && <>Seller: <strong style={{ color: 'var(--text)' }}>{h.seller}</strong> · </>}
                    Impact: {h.impact}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                  <Button size="sm" variant="secondary" onClick={() => setInvestigating(h)}>Investigate</Button>
                  <Button size="sm" variant="ghost" onClick={() => {
                    setIssues(prev => prev.filter(i => i.id !== h.id));
                    toast('Product paused: ' + h.subject);
                  }}>Pause</Button>
                </div>
              </div>
            ))}
            {issues.length === 0 && (
              <div style={{ padding: '40px 24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
                No active issues
              </div>
            )}
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Card title="Scan coverage">
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <CoverageRow label="Affiliate link reachability" total="1,124" passed="1,118" />
              <CoverageRow label="Product image availability" total="1,124" passed="1,123" />
              <CoverageRow label="Stock signal" total="384" passed="368" hint="Amazon imports only" />
              <CoverageRow label="Postback success rate" total="2,841" passed="2,836" period="24h" />
              <CoverageRow label="Widget API uptime" total="7d" passed="99.98%" />
            </div>
          </Card>

          <Card title="Scheduled rules">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
              <RuleRow label="Pause product if 14d clicks > 500 and conversions = 0" />
              <RuleRow label="Email seller if image returns 4xx for 2 consecutive scans" />
              <RuleRow label="Auto-archive product after 30 days out of stock" />
              <RuleRow label="Alert if publisher widget loads drop > 80% week over week" />
              <RuleRow label="Re-validate Amazon affiliate tags every 24h" />
              <button className="lk-btn lk-btn--ghost lk-btn--sm" style={{ alignSelf: 'flex-start', marginTop: 4 }} onClick={() => setShowAddRule(true)}>+ Add rule</button>
            </div>
          </Card>
        </div>
      </div>

      {/* Investigate drawer */}
      <Drawer open={!!investigating} onClose={() => setInvestigating(null)} title="Issue details" width={520}>
        {investigating && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <Badge tone={investigating.severity === 'critical' ? 'danger' : investigating.severity === 'warning' ? 'amber' : 'neutral'}>{investigating.kind}</Badge>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Detected {investigating.detected}</span>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20 }}>{investigating.subject}</div>
            <dl className="lk-detail-list">
              <dt>Kind</dt><dd>{investigating.kind}</dd>
              <dt>Severity</dt><dd>{investigating.severity}</dd>
              <dt>Seller</dt><dd>{investigating.seller}</dd>
              <dt>Detail</dt><dd>{investigating.detail}</dd>
              <dt>Impact</dt><dd>{investigating.impact}</dd>
              <dt>Detected</dt><dd>{investigating.detected}</dd>
            </dl>
            <Card title="Suggested actions">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
                {investigating.severity === 'critical' && <div>• Immediately pause the affected product to prevent wasted impressions</div>}
                <div>• Check the affiliate URL in the product detail page</div>
                <div>• Contact the seller to provide an updated URL</div>
                <div>• Review the health check logs for the past 48 hours</div>
              </div>
            </Card>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="primary" onClick={() => { toast('Product paused: ' + investigating.subject); setIssues(prev => prev.filter(i => i.id !== investigating.id)); setInvestigating(null); }}>Pause product</Button>
              <Button variant="secondary" onClick={() => { toast('Health check queued'); setInvestigating(null); }}>Re-run check</Button>
            </div>
          </div>
        )}
      </Drawer>

      {/* Add rule modal */}
      <Modal open={showAddRule} onClose={() => setShowAddRule(false)} title="Add automated rule"
        footer={<>
          <Button variant="ghost" onClick={() => setShowAddRule(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => { toast('Rule added', 'success'); setShowAddRule(false); }}>Add rule</Button>
        </>}>
        <Field label="Rule name" required>
          <Input value={ruleForm.name} onChange={v => setRF('name', v)} placeholder="Pause broken affiliate links" />
        </Field>
        <Field label="Condition">
          <Select value={ruleForm.condition} onChange={v => setRF('condition', v)} placeholder="Select condition"
            options={['Affiliate link returns 4xx', 'Image returns 4xx', 'Zero conversions after N clicks', 'Out of stock N days', 'Publisher load drop']} />
        </Field>
        <Field label="Threshold">
          <Input value={ruleForm.threshold} onChange={v => setRF('threshold', v)} placeholder="e.g., 2 consecutive scans, 500 clicks" />
        </Field>
        <Field label="Action">
          <Select value={ruleForm.action} onChange={v => setRF('action', v)} placeholder="Select action"
            options={['Pause product', 'Email seller', 'Email admin', 'Create health issue', 'Archive product']} />
        </Field>
      </Modal>
    </Page>
  );
}

function CoverageRow({ label, total, passed, hint, period }) {
  const numeric = typeof passed === 'number' || /^\d/.test(String(passed));
  const pct = String(passed).endsWith('%') ? parseFloat(passed) : (numeric && !String(passed).includes('.')) ? (parseInt(passed) / parseInt(total) * 100) : 100;
  return (
    <div style={{ padding: '11px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 5 }}>
        <span style={{ fontWeight: 500 }}>{label} {hint && <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>· {hint}</span>}</span>
        <span style={{ fontVariantNumeric: 'tabular-nums', color: pct >= 99 ? 'var(--success)' : pct >= 95 ? 'var(--amber)' : 'var(--danger)', fontWeight: 600 }}>
          {typeof passed === 'string' && passed.includes('%') ? passed : `${passed}/${total}`}
        </span>
      </div>
      <div className="lk-bar-track" style={{ height: 4 }}>
        <div className="lk-bar-fill" style={{ width: `${pct}%`, background: pct >= 99 ? 'var(--success)' : pct >= 95 ? 'var(--amber)' : 'var(--danger)' }} />
      </div>
    </div>
  );
}

function RuleRow({ label }) {
  const [on, setOn] = useState(true);
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'var(--surface-2)', borderRadius: 6, fontSize: 12.5 }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Toggle checked={on} onChange={setOn} />
        <span>{label}</span>
      </span>
      <IconBtn icon={Icon.more} onClick={() => toast('Editing rule…')} />
    </div>
  );
}

Object.assign(window, { AnalyticsScreen, ConversionsScreen, HealthScreen, AttribStep, AttribArrow, CoverageRow, RuleRow });
