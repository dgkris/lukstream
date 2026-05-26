// Lukstream — Dashboard screen

function DashboardScreen() {
  const m = LUK.metrics;

  return (
    <Page
      title="Good morning, Anu"
      subtitle="Here's how Lukstream is performing across all publishers, sellers, and streams."
      actions={[
        <Button key="exp" variant="ghost" icon={Icon.download}>Export</Button>,
        <Button key="new" variant="primary" icon={Icon.plus}>New stream</Button>,
      ]}
    >
      {/* Hero strip */}
      <div className="lk-hero">
        <div className="lk-hero-text">
          <h2>Onam 2026 season is heating up — revenue is up 28.4% week over week.</h2>
          <p>The Onam Fashion Picks stream is your top performer with ₹31,420 in 7-day revenue across 12 publishers. Two products are running low on stock.</p>
        </div>
        <div style={{ display: 'flex', gap: 32 }}>
          <div className="lk-hero-stat">
            <div className="lk-hero-stat-v">{fmt.inrK(m.revenue.total)}</div>
            <div className="lk-hero-stat-l">30-day revenue</div>
          </div>
          <div className="lk-hero-stat">
            <div className="lk-hero-stat-v">{fmt.k(m.impressions.total)}</div>
            <div className="lk-hero-stat-l">30-day impressions</div>
          </div>
        </div>
      </div>

      {/* Metric grid — primary */}
      <div className="lk-metric-grid">
        <Metric label="Impressions" value={fmt.k(m.impressions.total)} delta={m.impressions.delta}
          trend={LUK.timeseries.impressions} accent="#C8541C" hint="vs prev 30d" />
        <Metric label="Viewable impressions" value={fmt.k(m.viewable.total)} delta={m.viewable.delta}
          trend={LUK.timeseries.impressions.map(d => ({ ...d, v: d.v * 0.76 }))} accent="#7A1F1F" hint={`${m.viewable.rate}% rate`} />
        <Metric label="Clicks" value={fmt.k(m.clicks.total)} delta={m.clicks.delta}
          trend={LUK.timeseries.clicks} accent="#C9A14A" hint={`${m.ctr.v}% CTR`} />
        <Metric label="Conversions" value={fmt.k(m.conversions.total)} delta={m.conversions.delta}
          trend={LUK.timeseries.conversions} accent="#2F7D4F" hint={`${m.cvRate.v}% CV rate`} />
        <Metric label="Estimated revenue" value={fmt.inrK(m.revenue.total)} delta={m.revenue.delta}
          trend={LUK.timeseries.revenue} accent="#C8541C" hint="commission included" />
        <Metric label="Active products" value={fmt.num(m.products.active)} delta={m.products.delta}
          trend={LUK.timeseries.impressions.map(d => ({ ...d, v: 950 + Math.sin(d.date.length) * 80 }))} accent="#5A3A1F" />
      </div>

      {/* Sub metric strip — system health */}
      <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
        <Metric label="Publishers" value={fmt.num(m.publishers.active)} hint={`of ${m.publishers.total} · ${m.publishers.delta}`} />
        <Metric label="Live widgets" value={fmt.num(m.widgets.active)} hint={`of ${m.widgets.total} · ${m.widgets.delta}`} />
        <Metric label="Active sellers" value={fmt.num(m.sellers.active)} hint={`of ${m.sellers.total} · ${m.sellers.delta}`} />
        <Metric label="Pending approvals" value={fmt.num(m.pending.total)} hint={m.pending.delta} accent="#B5640E" />
        <Metric label="Broken products" value={fmt.num(m.broken.total)} hint={m.broken.delta} accent="#B91C3C" />
      </div>

      {/* Main chart + activity */}
      <div className="lk-grid-2-1">
        <Card title="Performance" subtitle="Last 30 days" actions={
          <div style={{ display: 'flex', gap: 4 }}>
            <Button size="sm" variant="ghost">Impressions</Button>
            <Button size="sm" variant="secondary">Clicks</Button>
            <Button size="sm" variant="ghost">Conversions</Button>
            <Button size="sm" variant="ghost">Revenue</Button>
          </div>
        }>
          <AreaChart series={LUK.timeseries.clicks} height={240} color="#C8541C" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
            <SummaryStat label="Total clicks" value={fmt.k(m.clicks.total)} delta="+22.8%" />
            <SummaryStat label="Avg CTR" value={m.ctr.v.toFixed(2) + '%'} delta="+0.3pp" />
            <SummaryStat label="Peak day" value="May 18" delta="3,840 clicks" tone="neutral" />
            <SummaryStat label="Conversion lift" value="+0.4pp" delta="vs prev period" tone="neutral" />
          </div>
        </Card>

        <Card title="Live activity" subtitle="Last 15 minutes" actions={<Badge tone="success" dot>Live</Badge>}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <ActivityItem time="14s ago" type="conversion" text="Conversion ₹6,499 · Mustard silk saree · KCT Toronto" />
            <ActivityItem time="42s ago" type="click" text="9 clicks on Sai Pallavi pastel salwar · Onaad" />
            <ActivityItem time="1m ago" type="event" text="Widget loaded · maluvibe.in/fashion/kalyani-saree" />
            <ActivityItem time="3m ago" type="conversion" text="Conversion ₹599 · Affordable jhumka set · Onaad" />
            <ActivityItem time="4m ago" type="health" text="Black denim jacket marked out of stock" warn />
            <ActivityItem time="6m ago" type="click" text="Click on Tissue saree · Maluvibe" />
            <ActivityItem time="8m ago" type="event" text="New page seen · sicportal.co.uk/nazriya-jhumkas" />
            <ActivityItem time="12m ago" type="conversion" text="Conversion ₹2,899 · Pastel salwar · Houston Malayali" />
          </div>
        </Card>
      </div>

      {/* Top streams + top publishers */}
      <div className="lk-grid-2">
        <Card title="Top streams" subtitle="By 30-day revenue"
          actions={<a className="lk-section-h-link">View all <span>{Icon.caretRight}</span></a>}>
          <div>
            {LUK.streams.slice(0, 6).map((s) => (
              <BarRow key={s.id} label={s.name} sub={`${s.products} products · ${s.conversions} conversions`}
                value={s.revenue} max={Math.max(...LUK.streams.map(x => x.revenue))}
                format={fmt.inrK} color="#C8541C" />
            ))}
          </div>
        </Card>

        <Card title="Top publishers" subtitle="By 30-day revenue"
          actions={<a className="lk-section-h-link">View all <span>{Icon.caretRight}</span></a>}>
          <div>
            {[...LUK.publishers].sort((a, b) => b.revenue - a.revenue).slice(0, 6).map((p) => (
              <BarRow key={p.id} label={p.name} sub={`${p.domain} · ${p.region}`}
                value={p.revenue} max={Math.max(...LUK.publishers.map(x => x.revenue))}
                format={fmt.inrK} color="#7A1F1F" />
            ))}
          </div>
        </Card>
      </div>

      {/* Top URLs + Recent conversions */}
      <Card title="Top page URLs" subtitle="Where your widgets are earning"
        padded={false}
        actions={<a className="lk-section-h-link">All URLs <span>{Icon.caretRight}</span></a>}>
        <Table
          columns={[
            { header: 'Page URL', render: (r) => (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: 600, fontSize: 13 }}>{r.url}</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{r.domain}</span>
              </div>
            ) },
            { header: 'Loads', render: (r) => <span className="lk-num">{fmt.num(r.loads)}</span>, align: 'right' },
            { header: 'Viewable impr.', render: (r) => <span className="lk-num">{fmt.num(r.viewable)}</span>, align: 'right' },
            { header: 'Clicks', render: (r) => <span className="lk-num">{fmt.num(r.clicks)}</span>, align: 'right' },
            { header: 'CTR', render: (r) => <span className="lk-num">{r.ctr.toFixed(1)}%</span>, align: 'right' },
            { header: 'Conv.', render: (r) => <span className="lk-num">{r.conversions}</span>, align: 'right' },
            { header: 'Revenue', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inrK(r.revenue)}</span>, align: 'right' },
          ]}
          rows={LUK.urls.slice(0, 6)}
          dense
        />
      </Card>

      {/* Recent conversions + Health */}
      <div className="lk-grid-2-1">
        <Card title="Recent conversions" padded={false}
          actions={<a className="lk-section-h-link">All conversions <span>{Icon.caretRight}</span></a>}>
          <Table
            dense
            columns={[
              { header: 'Order', render: (r) => (
                <div>
                  <div style={{ fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: 12 }}>{r.order}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.occurred}</div>
                </div>
              )},
              { header: 'Product / Publisher', render: (r) => (
                <div>
                  <div style={{ fontWeight: 500 }}>{r.product}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{r.publisher}</div>
                </div>
              )},
              { header: 'Provider', render: (r) => <Badge tone="neutral">{r.provider}</Badge> },
              { header: 'Sale', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inrK(r.sale)}</span>, align: 'right' },
              { header: 'Commission', render: (r) => <span className="lk-num" style={{ color: 'var(--success)', fontWeight: 600 }}>{fmt.inrK(r.commission)}</span>, align: 'right' },
              { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            ]}
            rows={LUK.conversions.slice(0, 5)}
          />
        </Card>

        <Card title="Needs attention" subtitle="7 active issues"
          actions={<a className="lk-section-h-link">Health <span>{Icon.caretRight}</span></a>}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {LUK.health.slice(0, 5).map((h) => (
              <div key={h.id} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <SeverityDot severity={h.severity} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600 }}>{h.subject}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{h.kind} · {h.detected}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Page>
  );
}

function SummaryStat({ label, value, delta, tone }) {
  return (
    <div>
      <div style={{ fontSize: 11.5, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginTop: 2, letterSpacing: '-0.01em' }}>{value}</div>
      <div style={{ fontSize: 11, color: tone === 'neutral' ? 'var(--text-muted)' : 'var(--success)', fontWeight: 600, marginTop: 1 }}>{delta}</div>
    </div>
  );
}

function ActivityItem({ time, type, text, warn }) {
  const colors = { conversion: '#2F7D4F', click: '#C8541C', event: '#8A7E6E', health: '#B91C3C' };
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 12.5 }}>
      <div style={{ width: 6, height: 6, borderRadius: '50%', background: colors[type], marginTop: 7, flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ color: 'var(--text)', lineHeight: 1.4 }}>{text}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{time}</div>
      </div>
    </div>
  );
}

function SeverityDot({ severity }) {
  const map = { critical: '#B91C3C', warning: '#B5640E', info: '#8A7E6E' };
  return <div style={{ width: 8, height: 8, borderRadius: '50%', background: map[severity], marginTop: 6, flexShrink: 0 }} />;
}

Object.assign(window, { DashboardScreen, ActivityItem, SeverityDot, SummaryStat });
