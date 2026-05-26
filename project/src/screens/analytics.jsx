// Lukstream — Analytics, Conversions, Health Checks

function AnalyticsScreen() {
  const m = LUK.metrics;
  const ts = LUK.timeseries;

  return (
    <Page
      title="Analytics"
      subtitle="Cross-publisher performance across impressions, clicks, conversions, and revenue."
      actions={[
        <Button key="exp" variant="ghost" icon={Icon.download}>Export CSV</Button>,
        <Button key="rep" variant="secondary">Schedule report</Button>,
      ]}
    >
      <div className="lk-filter-bar">
        <DateRange value="Last 30 days" onChange={() => {}} />
        <FilterChip label="Publisher" value="all" options={['All publishers', ...LUK.publishers.map(p => p.name)]} onChange={() => {}} />
        <FilterChip label="Stream" value="all" options={['All streams', ...LUK.streams.map(s => s.name)]} onChange={() => {}} />
        <FilterChip label="Celebrity" value="all" options={['All celebrities', ...LUK.celebrities.map(c => c.name)]} onChange={() => {}} />
        <FilterChip label="Country" value="all" options={['All', 'United States', 'India', 'Canada', 'United Kingdom']} onChange={() => {}} />
        <FilterChip label="Device" value="all" options={['All devices', 'Mobile', 'Desktop', 'Tablet']} onChange={() => {}} />
        <Button variant="ghost" size="sm" icon={Icon.filter}>More filters</Button>
        <div style={{ marginLeft: 'auto' }}>
          <Button size="sm" variant="ghost">Save view</Button>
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

      {/* Two large charts */}
      <div className="lk-grid-2">
        <Card title="Impressions & viewable impressions" subtitle="Daily, last 30 days">
          <AreaChart series={ts.impressions} height={240} color="#C8541C" />
        </Card>
        <Card title="Clicks & conversions" subtitle="Daily, last 30 days">
          <AreaChart series={ts.clicks} height={240} color="#7A1F1F" />
        </Card>
      </div>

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
            rows={LUK.streams.slice(0, 7)}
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

      <Card title="Publisher performance" padded={false}>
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
          rows={[...LUK.publishers].sort((a, b) => b.revenue - a.revenue).slice(0, 8)}
        />
      </Card>
    </Page>
  );
}

function ConversionsScreen() {
  const [tab, setTab] = useState('all');

  return (
    <Page
      title="Conversions"
      subtitle="Every purchase and revenue event from postbacks, direct callbacks, and CSV imports."
      actions={[
        <Button key="imp" variant="ghost" icon={Icon.upload}>Import CSV</Button>,
        <Button key="exp" variant="ghost" icon={Icon.download}>Export</Button>,
        <Button key="new" variant="primary">Manual conversion</Button>,
      ]}
    >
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
        <SearchInput placeholder="Search order ID, tracking code, product…" onChange={() => {}} />
        <FilterChip label="Provider" value="all" options={['All providers', 'Amazon Associates', 'Impact', 'CJ Affiliate', 'Direct Merchant', 'Manual']} onChange={() => {}} />
        <FilterChip label="Publisher" value="all" options={['All publishers', ...LUK.publishers.map(p => p.name)]} onChange={() => {}} />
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
            { header: '', render: () => <IconBtn icon={Icon.more} /> },
          ]}
          rows={LUK.conversions}
        />
      </Card>

      <Card title="Attribution chain" subtitle="How a typical conversion is matched"
        actions={<Button size="sm" variant="ghost">Configure</Button>}>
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
  return (
    <Page
      title="Health checks"
      subtitle="Automated monitoring of products, links, images, postbacks, and publisher widgets."
      actions={[
        <Button key="run" variant="primary">Run all checks now</Button>,
      ]}
    >
      <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        <Metric label="Critical issues" value="2" delta="+1 today" accent="#B91C3C" />
        <Metric label="Warnings" value="4" delta="+1 today" accent="#B5640E" />
        <Metric label="Info" value="3" hint="Auto-resolves" accent="#8A7E6E" />
        <Metric label="Healthy products" value="1,028" hint="91.5% of catalog" accent="#2F7D4F" />
        <Metric label="Last full scan" value="14m ago" hint="Next: in 16 min" />
      </div>

      <div className="lk-grid-2-1">
        <Card title="Active issues" padded={false}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {LUK.health.map((h) => (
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
                  <Button size="sm" variant="secondary">Investigate</Button>
                  <Button size="sm" variant="ghost">Pause</Button>
                </div>
              </div>
            ))}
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
              <button className="lk-btn lk-btn--ghost lk-btn--sm" style={{ alignSelf: 'flex-start', marginTop: 4 }}>+ Add rule</button>
            </div>
          </Card>
        </div>
      </div>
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
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'var(--surface-2)', borderRadius: 6, fontSize: 12.5 }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Toggle checked={true} />
        <span>{label}</span>
      </span>
      <IconBtn icon={Icon.more} />
    </div>
  );
}

Object.assign(window, { AnalyticsScreen, ConversionsScreen, HealthScreen });
