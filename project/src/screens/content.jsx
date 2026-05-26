// Lukstream — Streams, Celebrities, Looks, Products

function StreamsScreen() {
  const [streams, setStreams] = useState(LUK.streams);
  const [showCreate, setShowCreate] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: '', slug: '', description: '', status: 'Active', order: '', region: 'IN', imageUrl: '' });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleNameChange = (v) => { setF('name', v); setF('slug', v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')); };

  const handleSave = () => {
    const newStream = {
      id: 'str-' + Date.now(),
      name: form.name, slug: form.slug, status: form.status,
      products: 0, looks: 0, publishers: 0, impressions: 0, clicks: 0, ctr: 0, conversions: 0, revenue: 0,
      order: streams.length + 1,
    };
    setStreams(prev => [...prev, newStream]);
    toast('Stream created', 'success');
    setShowCreate(false);
    setForm({ name: '', slug: '', description: '', status: 'Active', order: '', region: 'IN', imageUrl: '' });
  };

  return (
    <Page
      title="Streams"
      subtitle="Curated feeds that publishers can subscribe to. A product or look can belong to multiple streams."
      actions={[
        <Button key="exp" variant="ghost" icon={Icon.download}>Export</Button>,
        <Button key="new" variant="primary" icon={Icon.plus} onClick={() => setShowCreate(true)}>Create stream</Button>,
      ]}
    >
      <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <Metric label="Active streams" value={String(streams.filter(s => s.status === 'Active').length)} hint={`of ${streams.length} total`} />
        <Metric label="Avg products / stream" value="48" hint="+12 vs last month" />
        <Metric label="Top performer" value="Onam 2026" hint="₹31,420 in 7 days" accent="#C8541C" />
        <Metric label="Underperforming" value="2" hint="< 50 impressions / day" accent="#B5640E" />
      </div>

      <Card padded={false}>
        <Table
          columns={[
            { header: 'Stream', render: (r) => (
              <div className="lk-cell-primary">
                <div className="lk-product-img" style={{ width: 38, height: 38, background: `linear-gradient(135deg, #C8541C20, #7A1F1F30)`, borderRadius: 6 }}>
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
            { header: '', render: (r) => (
              <ActionMenu items={[
                { label: 'Edit', onClick: () => toast('Editing stream: ' + r.name) },
                { label: r.status === 'Active' ? 'Pause' : 'Activate', onClick: () => {
                  setStreams(prev => prev.map(s => s.id === r.id ? { ...s, status: s.status === 'Active' ? 'Paused' : 'Active' } : s));
                  toast((r.status === 'Active' ? 'Paused: ' : 'Activated: ') + r.name);
                }},
                { label: 'View analytics', onClick: () => toast('Analytics for: ' + r.name) },
                { label: 'View products', onClick: () => toast('Products in: ' + r.name) },
                '---',
                { label: 'Delete stream', danger: true, onClick: () => {
                  setStreams(prev => prev.filter(s => s.id !== r.id));
                  toast('Stream deleted: ' + r.name, 'danger');
                }},
              ]} />
            ) },
          ]}
          rows={streams}
          onRowClick={(r) => setSelected(r)}
        />
      </Card>

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Create stream"
        footer={<>
          <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave} disabled={!form.name}>Create stream</Button>
        </>}>
        <Field label="Stream name" required>
          <Input value={form.name} onChange={handleNameChange} placeholder="Onam Fashion Picks 2026" />
        </Field>
        <Field label="Slug">
          <Input value={form.slug} onChange={v => setF('slug', v)} placeholder="onam-fashion-2026" />
        </Field>
        <Field label="Description">
          <textarea className="lk-input" style={{ height: 80, resize: 'vertical', border: '1px solid var(--border-strong)', borderRadius: 5, padding: '7px 10px' }}
            value={form.description} onChange={e => setF('description', e.target.value)} placeholder="Describe this stream…" />
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Status">
            <Select value={form.status} onChange={v => setF('status', v)} options={['Active', 'Paused', 'Draft']} />
          </Field>
          <Field label="Default region">
            <Select value={form.region} onChange={v => setF('region', v)} options={[{ value: 'IN', label: 'India' }, { value: 'IN-KL', label: 'Kerala' }, { value: 'Multi', label: 'Multi-region' }]} />
          </Field>
        </div>
        <Field label="Image URL" hint="Optional cover image">
          <Input value={form.imageUrl} onChange={v => setF('imageUrl', v)} placeholder="https://…" />
        </Field>
      </Modal>

      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected?.name || ''} width={520}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <StatusBadge status={selected.status} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{selected.slug}</span>
            </div>
            <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <Metric label="Revenue" value={fmt.inrK(selected.revenue)} />
              <Metric label="Conversions" value={fmt.num(selected.conversions)} />
              <Metric label="CTR" value={selected.ctr.toFixed(1) + '%'} />
            </div>
            <Card title="Stream details">
              <dl className="lk-detail-list">
                <dt>Products</dt><dd>{selected.products}</dd>
                <dt>Looks</dt><dd>{selected.looks}</dd>
                <dt>Publishers</dt><dd>{selected.publishers}</dd>
                <dt>Impressions</dt><dd>{fmt.k(selected.impressions)}</dd>
                <dt>Clicks</dt><dd>{fmt.k(selected.clicks)}</dd>
              </dl>
            </Card>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" onClick={() => toast('Editing stream: ' + selected.name)}>Edit</Button>
              <Button variant="ghost" onClick={() => toast('Analytics for: ' + selected.name)}>Analytics</Button>
            </div>
          </div>
        )}
      </Drawer>
    </Page>
  );
}

function CelebritiesScreen() {
  const [celebrities, setCelebrities] = useState(LUK.celebrities);
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: '', slug: '', profession: 'Actor', language: 'Malayalam', region: 'Kerala', imageUrl: '', imageLicense: '', instagram: '', notes: '', status: 'Active' });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleNameChange = (v) => { setF('name', v); setF('slug', v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')); };

  const handleSave = () => {
    const newCel = {
      id: 'cel-' + Date.now(),
      name: form.name, profession: form.profession, language: form.language, region: form.region,
      looks: 0, streams: 0, impressions: 0, clicks: 0, ctr: 0, status: form.status,
      tone: '#C8541C',
    };
    setCelebrities(prev => [...prev, newCel]);
    toast('Celebrity added: ' + form.name, 'success');
    setShowAdd(false);
    setForm({ name: '', slug: '', profession: 'Actor', language: 'Malayalam', region: 'Kerala', imageUrl: '', imageLicense: '', instagram: '', notes: '', status: 'Active' });
  };

  return (
    <Page
      title="Celebrities"
      subtitle="Manage celebrity profiles used to inspire looks. All looks default to 'Inspired by' claim level."
      actions={[
        <Button key="new" variant="primary" icon={Icon.plus} onClick={() => setShowAdd(true)}>Add celebrity</Button>,
      ]}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
        {celebrities.map((c) => (
          <div key={c.id} className="lk-card" style={{ padding: 0, cursor: 'pointer' }} onClick={() => setSelected(c)}>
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

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add celebrity"
        footer={<>
          <Button variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave} disabled={!form.name}>Add celebrity</Button>
        </>}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Display name" required>
            <Input value={form.name} onChange={handleNameChange} placeholder="Sai Pallavi" />
          </Field>
          <Field label="Slug">
            <Input value={form.slug} onChange={v => setF('slug', v)} placeholder="sai-pallavi" />
          </Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Profession">
            <Select value={form.profession} onChange={v => setF('profession', v)} options={['Actor', 'Singer', 'Influencer', 'Model', 'Host']} />
          </Field>
          <Field label="Language">
            <Input value={form.language} onChange={v => setF('language', v)} placeholder="Malayalam · Tamil" />
          </Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Region">
            <Select value={form.region} onChange={v => setF('region', v)} options={['Kerala', 'Tamil Nadu', 'Karnataka', 'Pan-India', 'Global']} />
          </Field>
          <Field label="Status">
            <Select value={form.status} onChange={v => setF('status', v)} options={['Active', 'Inactive']} />
          </Field>
        </div>
        <Field label="Image URL">
          <Input value={form.imageUrl} onChange={v => setF('imageUrl', v)} placeholder="https://…" />
        </Field>
        <Field label="Image license">
          <Input value={form.imageLicense} onChange={v => setF('imageLicense', v)} placeholder="Press kit / CC0 / Licensed" />
        </Field>
        <Field label="Instagram URL">
          <Input value={form.instagram} onChange={v => setF('instagram', v)} placeholder="https://instagram.com/…" />
        </Field>
        <Field label="Notes">
          <textarea className="lk-input" style={{ height: 72, resize: 'vertical', border: '1px solid var(--border-strong)', borderRadius: 5, padding: '7px 10px' }}
            value={form.notes} onChange={e => setF('notes', e.target.value)} placeholder="Internal notes…" />
        </Field>
      </Modal>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name || ''}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ height: 120, background: `linear-gradient(135deg, ${selected.tone}, ${shade(selected.tone, -30)})`, borderRadius: 8, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Avatar name={selected.name} size={64} tone={selected.tone} />
            </div>
            <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <Metric label="Looks" value={String(selected.looks)} />
              <Metric label="Impressions" value={fmt.k(selected.impressions)} />
              <Metric label="CTR" value={selected.ctr + '%'} />
            </div>
            <dl className="lk-detail-list">
              <dt>Profession</dt><dd>{selected.profession}</dd>
              <dt>Language</dt><dd>{selected.language}</dd>
              <dt>Region</dt><dd>{selected.region}</dd>
              <dt>Status</dt><dd><StatusBadge status={selected.status} /></dd>
              <dt>Streams</dt><dd>{selected.streams}</dd>
              <dt>Clicks</dt><dd>{fmt.k(selected.clicks)}</dd>
            </dl>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" onClick={() => toast('Editing: ' + selected.name)}>Edit</Button>
              <Button variant="ghost" onClick={() => toast('Top looks for: ' + selected.name)}>View looks</Button>
            </div>
          </div>
        )}
      </Modal>
    </Page>
  );
}

function LooksScreen() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [celebrity, setCelebrity] = useState('all');
  const [stream, setStream] = useState('all');
  const [claim, setClaim] = useState('all');
  const [looks, setLooks] = useState(LUK.looks);
  const [showNew, setShowNew] = useState(false);
  const [selected, setSelected] = useState(null);

  const [form, setForm] = useState({ title: '', celebrity: '', category: '', claim: 'Inspired by', description: '', streams: [], sourceType: 'Editorial', sourceName: '', sourceUrl: '', imageCredit: '', imageLicense: '', occasion: '', gender: 'Women', status: 'Draft' });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const filtered = looks.filter(l => {
    const tabMatch = filter === 'all' || (filter === 'published' && l.status === 'Published') || (filter === 'draft' && l.status === 'Draft') || (filter === 'review' && l.status === 'Review');
    const searchMatch = !search || l.title.toLowerCase().includes(search.toLowerCase()) || (l.celebrity && l.celebrity.toLowerCase().includes(search.toLowerCase()));
    const celebMatch = celebrity === 'all' || l.celebrity === celebrity;
    const streamMatch = stream === 'all' || l.streams.includes(stream);
    const claimMatch = claim === 'all' || l.claim === claim;
    return tabMatch && searchMatch && celebMatch && streamMatch && claimMatch;
  });

  const handleSave = () => {
    const newLook = {
      id: 'lk-' + Date.now(),
      title: form.title, celebrity: form.celebrity || 'Multiple', celId: null,
      category: form.category, streams: form.streams, claim: form.claim,
      status: form.status, products: 0, impressions: 0, clicks: 0, ctr: 0,
      published: '—', tone: '#C8541C',
    };
    setLooks(prev => [...prev, newLook]);
    toast('Look created', 'success');
    setShowNew(false);
    setForm({ title: '', celebrity: '', category: '', claim: 'Inspired by', description: '', streams: [], sourceType: 'Editorial', sourceName: '', sourceUrl: '', imageCredit: '', imageLicense: '', occasion: '', gender: 'Women', status: 'Draft' });
  };

  const toggleStream = (name) => {
    setForm(f => ({
      ...f,
      streams: f.streams.includes(name) ? f.streams.filter(s => s !== name) : [...f.streams, name],
    }));
  };

  return (
    <Page
      title="Looks"
      subtitle="Celebrity-inspired editorial cards. Each look bundles 2–10 shoppable products."
      actions={[
        <Button key="exp" variant="ghost" icon={Icon.download}>Export</Button>,
        <Button key="ai" variant="ghost" onClick={() => toast('AI suggestions coming soon — use the New Look form to create manually')}>✨ Suggest from celebrity</Button>,
        <Button key="new" variant="primary" icon={Icon.plus} onClick={() => setShowNew(true)}>New look</Button>,
      ]}
    >
      <Tabs value={filter} onChange={setFilter}
        tabs={[
          { value: 'all', label: 'All', count: looks.length },
          { value: 'published', label: 'Published', count: looks.filter(l => l.status === 'Published').length },
          { value: 'review', label: 'In review', count: looks.filter(l => l.status === 'Review').length },
          { value: 'draft', label: 'Draft', count: looks.filter(l => l.status === 'Draft').length },
        ]} />

      <div className="lk-filter-bar" style={{ marginTop: 12, marginBottom: 0 }}>
        <SearchInput value={search} onChange={setSearch} placeholder="Search looks, celebrities, occasions…" />
        <FilterChip label="Celebrity" value={celebrity}
          options={[{ value: 'all', label: 'All celebrities' }, ...LUK.celebrities.map(c => ({ value: c.name, label: c.name }))]}
          onChange={setCelebrity} />
        <FilterChip label="Stream" value={stream}
          options={[{ value: 'all', label: 'All streams' }, ...LUK.streams.map(s => ({ value: s.name, label: s.name }))]}
          onChange={setStream} />
        <FilterChip label="Claim" value={claim}
          options={[{ value: 'all', label: 'All claims' }, ...['Inspired by', 'Similar', 'Verified exact', 'Official endorsement'].map(c => ({ value: c, label: c }))]}
          onChange={setClaim} />
      </div>

      {/* Editorial grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 18, marginTop: 16 }}>
        {filtered.map((l) => (
          <div key={l.id} className="lk-card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }} onClick={() => setSelected(l)}>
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

      <Modal open={showNew} onClose={() => setShowNew(false)} title="New look" size="lg"
        footer={<>
          <Button variant="ghost" onClick={() => setShowNew(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave} disabled={!form.title}>Create look</Button>
        </>}>
        <Field label="Title" required>
          <Input value={form.title} onChange={v => setF('title', v)} placeholder="Sai Pallavi's pastel salwar at Premalu promotions" />
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Celebrity">
            <Select value={form.celebrity} onChange={v => setF('celebrity', v)} placeholder="Select celebrity"
              options={LUK.celebrities.map(c => ({ value: c.name, label: c.name }))} />
          </Field>
          <Field label="Category">
            <Select value={form.category} onChange={v => setF('category', v)} placeholder="Select category"
              options={['Salwar', 'Saree', 'Kurti', 'Jewelry', 'Blouse', 'Mens Shirts', 'Mens Casual', 'Workwear', 'Accessories']} />
          </Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Claim level">
            <Select value={form.claim} onChange={v => setF('claim', v)}
              options={['Inspired by', 'Similar', 'Verified exact', 'Official endorsement']} />
          </Field>
          <Field label="Gender">
            <Select value={form.gender} onChange={v => setF('gender', v)} options={['Women', 'Men', 'Kids', 'Unisex']} />
          </Field>
        </div>
        <Field label="Short description">
          <textarea className="lk-input" style={{ height: 72, resize: 'vertical', border: '1px solid var(--border-strong)', borderRadius: 5, padding: '7px 10px' }}
            value={form.description} onChange={e => setF('description', e.target.value)} placeholder="Brief description of the look…" />
        </Field>
        <Field label="Streams" hint="Select which streams this look should appear in">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: '8px', border: '1px solid var(--border-strong)', borderRadius: 5, minHeight: 44 }}>
            {LUK.streams.map(s => (
              <label key={s.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer', fontSize: 12.5 }}>
                <input type="checkbox" checked={form.streams.includes(s.name)} onChange={() => toggleStream(s.name)} />
                {s.name}
              </label>
            ))}
          </div>
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Source type">
            <Select value={form.sourceType} onChange={v => setF('sourceType', v)} options={['Editorial', 'Event', 'Social media', 'Press kit', 'Fan submission']} />
          </Field>
          <Field label="Source name">
            <Input value={form.sourceName} onChange={v => setF('sourceName', v)} placeholder="Event / magazine name" />
          </Field>
        </div>
        <Field label="Source URL">
          <Input value={form.sourceUrl} onChange={v => setF('sourceUrl', v)} placeholder="https://…" />
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Image credit">
            <Input value={form.imageCredit} onChange={v => setF('imageCredit', v)} placeholder="Photographer name" />
          </Field>
          <Field label="Image license">
            <Input value={form.imageLicense} onChange={v => setF('imageLicense', v)} placeholder="Press kit / CC0" />
          </Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Occasion">
            <Input value={form.occasion} onChange={v => setF('occasion', v)} placeholder="Film promotion, festival…" />
          </Field>
          <Field label="Status">
            <Select value={form.status} onChange={v => setF('status', v)} options={['Draft', 'Review', 'Published']} />
          </Field>
        </div>
      </Modal>

      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected?.title || ''} width={540}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <LookTile tone={selected.tone} celebrity={selected.celebrity} title={selected.title} size="lg" />
            <div style={{ display: 'flex', gap: 8 }}>
              <StatusBadge status={selected.status} />
              <Badge tone="accent">{selected.claim}</Badge>
            </div>
            <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <Metric label="Products" value={String(selected.products)} />
              <Metric label="Impressions" value={fmt.k(selected.impressions)} />
              <Metric label="CTR" value={selected.ctr ? selected.ctr + '%' : '—'} />
            </div>
            <dl className="lk-detail-list">
              <dt>Celebrity</dt><dd>{selected.celebrity}</dd>
              <dt>Category</dt><dd>{selected.category}</dd>
              <dt>Streams</dt><dd>{selected.streams.join(', ')}</dd>
              <dt>Published</dt><dd>{selected.published}</dd>
            </dl>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" onClick={() => toast('Editing look: ' + selected.title)}>Edit</Button>
              <Button variant="ghost" onClick={() => toast('Products in this look')}>View products</Button>
            </div>
          </div>
        )}
      </Drawer>
    </Page>
  );
}

function ProductsScreen() {
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [sellerFilter, setSellerFilter] = useState('all');
  const [merchantFilter, setMerchantFilter] = useState('all');
  const [healthFilter, setHealthFilter] = useState('all');
  const [streamFilter, setStreamFilter] = useState('all');
  const [products, setProducts] = useState(LUK.products);
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const fileRef = useRef(null);

  const [form, setForm] = useState({ title: '', brand: '', seller: '', merchant: '', category: '', gender: 'Women', region: 'IN', price: '', currency: 'INR', availability: 'In stock', productUrl: '', affiliateUrl: '', description: '', streams: [], status: 'Active', approval: 'Pending' });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleStream = (id) => setForm(f => ({ ...f, streams: f.streams.includes(id) ? f.streams.filter(s => s !== id) : [...f.streams, id] }));

  const filtered = products.filter(p => {
    const tabMatch = tab === 'all' || (tab === 'active' && p.status === 'Active') || (tab === 'pending' && p.approval === 'Pending') || (tab === 'broken' && (p.health === 'Image broken' || p.health === 'Out of stock' || p.health === 'Broken affiliate link'));
    const searchMatch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.seller.toLowerCase().includes(search.toLowerCase());
    const sellerMatch = sellerFilter === 'all' || p.seller === sellerFilter;
    const merchantMatch = merchantFilter === 'all' || p.merchant === merchantFilter;
    const healthMatch = healthFilter === 'all' || p.health === healthFilter;
    const streamMatch = streamFilter === 'all' || p.streams >= parseInt(streamFilter);
    return tabMatch && searchMatch && sellerMatch && merchantMatch && healthMatch && streamMatch;
  });

  const handleSave = () => {
    const newProduct = {
      id: 'pr-' + Date.now(),
      title: form.title, seller: form.seller, merchant: form.merchant, category: form.category,
      streams: form.streams.length, price: Number(form.price), currency: form.currency,
      avail: form.availability, approval: form.approval, status: form.status, health: 'Unknown',
      impressions: 0, clicks: 0, ctr: 0, conversions: 0, revenue: 0,
      tone: '#C8541C', img: 'box',
    };
    setProducts(prev => [...prev, newProduct]);
    toast('Product added', 'success');
    setShowAdd(false);
    setForm({ title: '', brand: '', seller: '', merchant: '', category: '', gender: 'Women', region: 'IN', price: '', currency: 'INR', availability: 'In stock', productUrl: '', affiliateUrl: '', description: '', streams: [], status: 'Active', approval: 'Pending' });
  };

  return (
    <Page
      title="Products"
      subtitle="Every shoppable item across sellers, merchants, and direct boutiques."
      actions={[
        <Button key="exp" variant="ghost" icon={Icon.download}>Export</Button>,
        <Button key="imp" variant="ghost" icon={Icon.upload} onClick={() => { toast('CSV import ready — drag a file or click to browse'); fileRef.current && fileRef.current.click(); }}>CSV import</Button>,
        <Button key="new" variant="primary" icon={Icon.plus} onClick={() => setShowAdd(true)}>Add product</Button>,
      ]}
    >
      <input ref={fileRef} type="file" accept=".csv" style={{ display: 'none' }} onChange={(e) => { if (e.target.files[0]) toast('CSV imported: ' + e.target.files[0].name, 'success'); }} />

      <Tabs value={tab} onChange={setTab}
        tabs={[
          { value: 'all', label: 'All', count: products.length + 1110 },
          { value: 'active', label: 'Active', count: 1042 },
          { value: 'pending', label: 'Pending approval', count: 28 },
          { value: 'broken', label: 'Broken / out of stock', count: 14 },
        ]} />

      <div className="lk-filter-bar" style={{ marginTop: 12, marginBottom: 0 }}>
        <SearchInput value={search} onChange={setSearch} placeholder="Search products, sellers, brands…" />
        <FilterChip label="Stream" value={streamFilter}
          options={[{ value: 'all', label: 'All streams' }, { value: '1', label: '1+ streams' }, { value: '2', label: '2+ streams' }, { value: '3', label: '3+ streams' }]}
          onChange={setStreamFilter} />
        <FilterChip label="Seller" value={sellerFilter}
          options={[{ value: 'all', label: 'All sellers' }, ...LUK.sellers.map(s => ({ value: s.name, label: s.name }))]}
          onChange={setSellerFilter} />
        <FilterChip label="Merchant" value={merchantFilter}
          options={[{ value: 'all', label: 'All merchants' }, ...LUK.merchants.map(m => ({ value: m.name, label: m.name }))]}
          onChange={setMerchantFilter} />
        <FilterChip label="Health" value={healthFilter}
          options={[{ value: 'all', label: 'All' }, { value: 'Healthy', label: 'Healthy' }, { value: 'Image broken', label: 'Image broken' }, { value: 'Out of stock', label: 'Out of stock' }, { value: 'Unknown', label: 'Unknown' }]}
          onChange={setHealthFilter} />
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
            { header: '', render: (r) => (
              <ActionMenu items={[
                { label: 'Edit', onClick: () => toast('Editing: ' + r.title) },
                { label: 'Approve', onClick: () => { setProducts(prev => prev.map(p => p.id === r.id ? { ...p, approval: 'Approved', status: 'Active' } : p)); toast('Product approved', 'success'); }},
                { label: 'Reject', danger: true, onClick: () => { setProducts(prev => prev.map(p => p.id === r.id ? { ...p, approval: 'Rejected' } : p)); toast('Product rejected', 'danger'); }},
                { label: 'Pause', onClick: () => { setProducts(prev => prev.map(p => p.id === r.id ? { ...p, status: 'Paused' } : p)); toast('Product paused: ' + r.title); }},
                '---',
                { label: 'Archive', danger: true, onClick: () => { setProducts(prev => prev.filter(p => p.id !== r.id)); toast('Product archived: ' + r.title); }},
                { label: 'Run health check', onClick: () => toast('Health check queued for: ' + r.title) },
                { label: 'Preview card', onClick: () => toast('Opening card preview…') },
              ]} />
            ) },
          ]}
          rows={filtered}
          onRowClick={(r) => setSelected(r)}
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

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add product" size="lg"
        footer={<>
          <Button variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave} disabled={!form.title}>Add product</Button>
        </>}>
        <Field label="Product title" required>
          <Input value={form.title} onChange={v => setF('title', v)} placeholder="Gold-plated temple jhumka earrings" />
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Brand">
            <Input value={form.brand} onChange={v => setF('brand', v)} placeholder="Brand name" />
          </Field>
          <Field label="Category">
            <Select value={form.category} onChange={v => setF('category', v)} placeholder="Select category"
              options={['Salwar', 'Saree', 'Kurti', 'Jewelry', 'Blouse', 'Sandals', 'Mens Shirts', 'Mens Shoes', 'Accessories', 'Workwear']} />
          </Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Seller">
            <Select value={form.seller} onChange={v => setF('seller', v)} placeholder="Select seller"
              options={LUK.sellers.map(s => ({ value: s.name, label: s.name }))} />
          </Field>
          <Field label="Merchant">
            <Select value={form.merchant} onChange={v => setF('merchant', v)} placeholder="Select merchant"
              options={LUK.merchants.map(m => ({ value: m.name, label: m.name }))} />
          </Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
          <Field label="Price">
            <Input value={form.price} onChange={v => setF('price', v)} type="number" placeholder="1299" />
          </Field>
          <Field label="Currency">
            <Select value={form.currency} onChange={v => setF('currency', v)} options={['INR', 'USD', 'CAD', 'GBP']} />
          </Field>
          <Field label="Availability">
            <Select value={form.availability} onChange={v => setF('availability', v)} options={['In stock', 'Low stock', 'Out of stock', 'Preorder']} />
          </Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Gender">
            <Select value={form.gender} onChange={v => setF('gender', v)} options={['Women', 'Men', 'Kids', 'Unisex']} />
          </Field>
          <Field label="Region">
            <Select value={form.region} onChange={v => setF('region', v)} options={[{ value: 'IN', label: 'India' }, { value: 'IN-KL', label: 'Kerala' }, { value: 'Multi', label: 'Multi-region' }]} />
          </Field>
        </div>
        <Field label="Product URL">
          <Input value={form.productUrl} onChange={v => setF('productUrl', v)} placeholder="https://…" />
        </Field>
        <Field label="Affiliate URL">
          <Input value={form.affiliateUrl} onChange={v => setF('affiliateUrl', v)} placeholder="https://…" />
        </Field>
        <Field label="Description">
          <textarea className="lk-input" style={{ height: 72, resize: 'vertical', border: '1px solid var(--border-strong)', borderRadius: 5, padding: '7px 10px' }}
            value={form.description} onChange={e => setF('description', e.target.value)} placeholder="Product description…" />
        </Field>
        <Field label="Streams" hint="Select streams to include this product in">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: '8px', border: '1px solid var(--border-strong)', borderRadius: 5, minHeight: 44 }}>
            {LUK.streams.map(s => (
              <label key={s.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer', fontSize: 12.5 }}>
                <input type="checkbox" checked={form.streams.includes(s.id)} onChange={() => toggleStream(s.id)} />
                {s.name}
              </label>
            ))}
          </div>
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Product status">
            <Select value={form.status} onChange={v => setF('status', v)} options={['Active', 'Paused', 'Draft']} />
          </Field>
          <Field label="Approval status">
            <Select value={form.approval} onChange={v => setF('approval', v)} options={['Pending', 'Approved', 'Rejected']} />
          </Field>
        </div>
      </Modal>

      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected?.title || ''} width={520}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <ProductImage tone={selected.tone} kind={selected.img} size={64} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{selected.title}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{selected.seller} · {selected.merchant}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <StatusBadge status={selected.avail} />
              <StatusBadge status={selected.approval} />
              <StatusBadge status={selected.health} />
            </div>
            <div className="lk-metric-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <Metric label="Revenue" value={fmt.inrK(selected.revenue)} />
              <Metric label="Conv." value={String(selected.conversions)} />
              <Metric label="CTR" value={selected.ctr.toFixed(1) + '%'} />
            </div>
            <dl className="lk-detail-list">
              <dt>Price</dt><dd style={{ fontWeight: 700 }}>{fmt.inr(selected.price)} {selected.currency}</dd>
              <dt>Category</dt><dd>{selected.category}</dd>
              <dt>Streams</dt><dd>{selected.streams}</dd>
              <dt>Impressions</dt><dd>{fmt.k(selected.impressions)}</dd>
              <dt>Clicks</dt><dd>{fmt.num(selected.clicks)}</dd>
            </dl>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" onClick={() => toast('Editing: ' + selected.title)}>Edit</Button>
              <Button variant="ghost" onClick={() => toast('Running health check…')}>Health check</Button>
            </div>
          </div>
        )}
      </Drawer>
    </Page>
  );
}

Object.assign(window, { StreamsScreen, CelebritiesScreen, LooksScreen, ProductsScreen });
