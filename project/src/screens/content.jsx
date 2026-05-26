// Lukstream — Streams, Celebrities, Looks, Products

function StreamsScreen() {
  return (
    <Page
      title="Streams"
      subtitle="Curated feeds that publishers can subscribe to. A product or look can belong to multiple streams."
      actions={[
        <Button key="exp" variant="ghost" icon={Icon.download}>Export</Button>,
        <Button key="new" variant="primary" icon={Icon.plus}>Create stream</Button>,
      ]}
    >
      <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <Metric label="Active streams" value="9" hint="of 11 total" />
        <Metric label="Avg products / stream" value="48" hint="+12 vs last month" />
        <Metric label="Top performer" value="Onam 2026" hint="₹31,420 in 7 days" accent="#C8541C" />
        <Metric label="Underperforming" value="2" hint="< 50 impressions / day" accent="#B5640E" />
      </div>

      <Card padded={false}>
        <Table
          columns={[
            { header: 'Stream', render: (r) => (
              <div className="lk-cell-primary">
                <div className="lk-product-img" style={{ width: 38, height: 38, background: `linear-gradient(135deg, #C8541C${20}, #7A1F1F${30})`, borderRadius: 6 }}>
                  <span style={{ fontFamily: 'var(--font-display)', color: 'white', fontSize: 18 }}>#{r.order}</span>
                </div>
                <div className="lk-cell-primary-text">
                  <span className="lk-cell-primary-name">{r.name}</span>
                  <span className="lk-cell-primary-sub" style={{ fontFamily: 'var(--font-mono)' }}>{r.slug}</span>
                </div>
              </div>
            ) },
            { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            { header: 'Products', render: (r) => <span className="lk-num">{r.products}</span>, align: 'right' },
            { header: 'Looks', render: (r) => <span className="lk-num">{r.looks}</span>, align: 'right' },
            { header: 'Publishers', render: (r) => <span className="lk-num">{r.publishers}</span>, align: 'right' },
            { header: 'Impressions', render: (r) => <span className="lk-num">{fmt.k(r.impressions)}</span>, align: 'right' },
            { header: 'CTR', render: (r) => <span className="lk-num">{r.ctr.toFixed(1)}%</span>, align: 'right' },
            { header: 'Conversions', render: (r) => <span className="lk-num">{r.conversions}</span>, align: 'right' },
            { header: 'Revenue', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inrK(r.revenue)}</span>, align: 'right' },
            { header: '', render: () => <IconBtn icon={Icon.more} /> },
          ]}
          rows={LUK.streams}
        />
      </Card>
    </Page>
  );
}

function CelebritiesScreen() {
  return (
    <Page
      title="Celebrities"
      subtitle="Manage celebrity profiles used to inspire looks. All looks default to 'Inspired by' claim level."
      actions={[
        <Button key="new" variant="primary" icon={Icon.plus}>Add celebrity</Button>,
      ]}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
        {LUK.celebrities.map((c) => (
          <div key={c.id} className="lk-card" style={{ padding: 0, cursor: 'pointer' }}>
            <div style={{ height: 140, background: `linear-gradient(135deg, ${c.tone}, ${shade(c.tone, -30)})`, position: 'relative', overflow: 'hidden', borderRadius: '12px 12px 0 0' }}>
              <svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMax meet" style={{ width: '100%', height: '120%', position: 'absolute', inset: 0 }}>
                <circle cx="50" cy="40" r="18" fill="rgba(0,0,0,0.2)" />
                <path d="M16 90c4-18 16-26 34-26s30 8 34 26l5 60H11z" fill="rgba(0,0,0,0.22)" />
              </svg>
              <div style={{ position: 'absolute', top: 10, left: 10 }}>
                <Badge tone="accent" size="sm">{c.profession}</Badge>
              </div>
            </div>
            <div style={{ padding: 14 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '-0.005em' }}>{c.name}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{c.language}</div>
              <div style={{ display: 'flex', gap: 12, marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)', fontSize: 11.5, color: 'var(--text-muted)' }}>
                <div><span style={{ fontWeight: 700, color: 'var(--text)', fontSize: 13 }}>{c.looks}</span> looks</div>
                <div><span style={{ fontWeight: 700, color: 'var(--text)', fontSize: 13 }}>{fmt.k(c.impressions)}</span> impr.</div>
                <div><span style={{ fontWeight: 700, color: 'var(--text)', fontSize: 13 }}>{c.ctr}%</span> CTR</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}

function LooksScreen() {
  const [filter, setFilter] = useState('all');
  const filtered = LUK.looks.filter(l =>
    filter === 'all'
    || (filter === 'published' && l.status === 'Published')
    || (filter === 'draft' && l.status === 'Draft')
    || (filter === 'review' && l.status === 'Review')
  );

  return (
    <Page
      title="Looks"
      subtitle="Celebrity-inspired editorial cards. Each look bundles 2–10 shoppable products."
      actions={[
        <Button key="exp" variant="ghost" icon={Icon.download}>Export</Button>,
        <Button key="ai" variant="ghost">✨ Suggest from celebrity</Button>,
        <Button key="new" variant="primary" icon={Icon.plus}>New look</Button>,
      ]}
    >
      <Tabs value={filter} onChange={setFilter}
        tabs={[
          { value: 'all', label: 'All', count: LUK.looks.length },
          { value: 'published', label: 'Published', count: LUK.looks.filter(l => l.status === 'Published').length },
          { value: 'review', label: 'In review', count: LUK.looks.filter(l => l.status === 'Review').length },
          { value: 'draft', label: 'Draft', count: LUK.looks.filter(l => l.status === 'Draft').length },
        ]} />

      <div className="lk-filter-bar" style={{ marginTop: 12, marginBottom: 0 }}>
        <SearchInput placeholder="Search looks, celebrities, occasions…" onChange={() => {}} />
        <FilterChip label="Celebrity" value="all" options={[{ value: 'all', label: 'All celebrities' }, ...LUK.celebrities.map(c => c.name)]} onChange={() => {}} />
        <FilterChip label="Stream" value="all" options={[{ value: 'all', label: 'All streams' }, ...LUK.streams.map(s => s.name)]} onChange={() => {}} />
        <FilterChip label="Claim" value="all" options={['All claims', 'Inspired by', 'Similar', 'Verified exact', 'Official endorsement']} onChange={() => {}} />
      </div>

      {/* Editorial grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 18, marginTop: 16 }}>
        {filtered.map((l) => (
          <div key={l.id} className="lk-card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}>
            <LookTile tone={l.tone} celebrity={l.celebrity} title={l.title} size="lg"
              overlay={
                <div style={{ display: 'flex', gap: 4 }}>
                  <Badge size="sm" tone={l.status === 'Published' ? 'success' : l.status === 'Review' ? 'amber' : 'neutral'} dot>{l.status}</Badge>
                  <Badge size="sm" tone="accent">{l.claim}</Badge>
                </div>
              } />
            <div style={{ padding: '12px 14px 14px', borderTop: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {l.streams.slice(0, 2).map(s => <span key={s} className="lk-chip">{s}</span>)}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 12, fontSize: 11, color: 'var(--text-muted)' }}>
                <div><div style={{ color: 'var(--text)', fontWeight: 700, fontSize: 13 }}>{l.products}</div>products</div>
                <div><div style={{ color: 'var(--text)', fontWeight: 700, fontSize: 13 }}>{fmt.k(l.impressions)}</div>impr.</div>
                <div><div style={{ color: 'var(--text)', fontWeight: 700, fontSize: 13 }}>{l.clicks}</div>clicks</div>
                <div><div style={{ color: 'var(--text)', fontWeight: 700, fontSize: 13 }}>{l.ctr || '—'}{l.ctr ? '%' : ''}</div>CTR</div>
              </div>
              <div style={{ marginTop: 10, fontSize: 11, color: 'var(--text-muted)' }}>
                Published {l.published} · {l.category}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}

function ProductsScreen() {
  const [tab, setTab] = useState('all');
  const filtered = LUK.products.filter(p =>
    tab === 'all'
    || (tab === 'active' && p.status === 'Active')
    || (tab === 'pending' && p.approval === 'Pending')
    || (tab === 'broken' && (p.health === 'Image broken' || p.health === 'Out of stock'))
  );

  return (
    <Page
      title="Products"
      subtitle="Every shoppable item across sellers, merchants, and direct boutiques."
      actions={[
        <Button key="exp" variant="ghost" icon={Icon.download}>Export</Button>,
        <Button key="imp" variant="ghost" icon={Icon.upload}>CSV import</Button>,
        <Button key="new" variant="primary" icon={Icon.plus}>Add product</Button>,
      ]}
    >
      <Tabs value={tab} onChange={setTab}
        tabs={[
          { value: 'all', label: 'All', count: LUK.products.length + 1110 },
          { value: 'active', label: 'Active', count: 1042 },
          { value: 'pending', label: 'Pending approval', count: 28 },
          { value: 'broken', label: 'Broken / out of stock', count: 14 },
        ]} />

      <div className="lk-filter-bar" style={{ marginTop: 12, marginBottom: 0 }}>
        <SearchInput placeholder="Search products, sellers, brands…" onChange={() => {}} />
        <FilterChip label="Stream" value="all" options={['All streams', ...LUK.streams.map(s => s.name)]} onChange={() => {}} />
        <FilterChip label="Seller" value="all" options={['All sellers', ...LUK.sellers.map(s => s.name)]} onChange={() => {}} />
        <FilterChip label="Merchant" value="all" options={['All merchants', ...LUK.merchants.map(m => m.name)]} onChange={() => {}} />
        <FilterChip label="Health" value="all" options={['All', 'Healthy', 'Broken', 'Image broken', 'Out of stock']} onChange={() => {}} />
      </div>

      <Card padded={false} className="lk-mt-3">
        <Table
          selectable
          columns={[
            { header: 'Product', render: (r) => (
              <div className="lk-cell-primary">
                <ProductImage tone={r.tone} kind={r.img} size={44} />
                <div className="lk-cell-primary-text">
                  <span className="lk-cell-primary-name">{r.title}</span>
                  <span className="lk-cell-primary-sub">{r.seller} · {r.merchant}</span>
                </div>
              </div>
            ) },
            { header: 'Streams', render: (r) => <span className="lk-num">{r.streams}</span>, align: 'right' },
            { header: 'Price', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inr(r.price)}</span>, align: 'right' },
            { header: 'Stock', render: (r) => <StatusBadge status={r.avail} /> },
            { header: 'Approval', render: (r) => <StatusBadge status={r.approval} /> },
            { header: 'Health', render: (r) => <StatusBadge status={r.health} /> },
            { header: 'Impr.', render: (r) => <span className="lk-num">{fmt.k(r.impressions)}</span>, align: 'right' },
            { header: 'Clicks', render: (r) => <span className="lk-num">{r.clicks}</span>, align: 'right' },
            { header: 'CTR', render: (r) => <span className="lk-num">{r.ctr.toFixed(1)}%</span>, align: 'right' },
            { header: 'Conv.', render: (r) => <span className="lk-num">{r.conversions}</span>, align: 'right' },
            { header: 'Revenue', render: (r) => <span className="lk-num" style={{ fontWeight: 600 }}>{fmt.inrK(r.revenue)}</span>, align: 'right' },
            { header: '', render: () => <IconBtn icon={Icon.more} /> },
          ]}
          rows={filtered}
        />
      </Card>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px', fontSize: 12.5, color: 'var(--text-muted)', marginTop: 8 }}>
        <div>Showing 1–{filtered.length} of 1,124 products</div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <Button variant="ghost" size="sm">‹ Prev</Button>
          <span>Page 1 of 80</span>
          <Button variant="ghost" size="sm">Next ›</Button>
        </div>
      </div>
    </Page>
  );
}

Object.assign(window, { StreamsScreen, CelebritiesScreen, LooksScreen, ProductsScreen });
