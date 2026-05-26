// Lukstream — sidebar nav, header

function Sidebar({ current, onNavigate, mode, onModeChange }) {
  const NavIcon = {
    dashboard: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>,
    publishers: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M7 5V3M17 5V3"/></svg>,
    widgets: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg>,
    sellers: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7h18l-2 12H5z"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/></svg>,
    merchants: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 8h18l-1 5H4z"/><path d="M5 13v8h14v-8M4 8l2-4h12l2 4"/></svg>,
    affiliates: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m10 13 4-4M8 11l-3 3a3 3 0 1 0 4 4l3-3M16 13l3-3a3 3 0 1 0-4-4l-3 3"/></svg>,
    streams: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 6h18M3 12h18M3 18h12"/></svg>,
    categories: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
    celebrities: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2 14 8h6l-5 4 2 7-5-4-5 4 2-7-5-4h6z"/></svg>,
    looks: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 9V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v4M4 9c0 7 4 11 8 11s8-4 8-11M4 9h16M9 4l1 3M15 4l-1 3"/></svg>,
    products: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8 9-5 9 5-9 5z"/><path d="m3 8 9 5v8M21 8l-9 5"/></svg>,
    analytics: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 20V4M3 20h18M7 16V11M11 16V7M15 16V13M19 16V9"/></svg>,
    conversions: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v6M12 14v8M5 8l7-6 7 6M5 16l7 6 7-6"/></svg>,
    health: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>,
    users: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M15 20c0-2 2-4 5-4"/></svg>,
    settings: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.8a7 7 0 0 0-2.1-1.2l-.4-2.5h-4l-.4 2.5a7 7 0 0 0-2.1 1.2l-2.3-.8-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-.8a7 7 0 0 0 2.1 1.2l.4 2.5h4l.4-2.5a7 7 0 0 0 2.1-1.2l2.3.8 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z"/></svg>,
    audit: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h6"/></svg>,
    preview: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>,
  };

  const groups = [
    {
      label: 'Overview', items: [
        { id: 'dashboard', label: 'Dashboard', icon: NavIcon.dashboard },
        { id: 'analytics', label: 'Analytics', icon: NavIcon.analytics },
        { id: 'conversions', label: 'Conversions', icon: NavIcon.conversions, count: '1.2k' },
      ]
    },
    {
      label: 'Distribution', items: [
        { id: 'publishers', label: 'Publishers', icon: NavIcon.publishers, count: 24 },
        { id: 'widgets', label: 'Widgets', icon: NavIcon.widgets, count: 38 },
        { id: 'preview', label: 'Widget Preview', icon: NavIcon.preview },
      ]
    },
    {
      label: 'Content', items: [
        { id: 'streams', label: 'Streams', icon: NavIcon.streams, count: 9 },
        { id: 'celebrities', label: 'Celebrities', icon: NavIcon.celebrities, count: 32 },
        { id: 'looks', label: 'Looks', icon: NavIcon.looks, count: 184 },
        { id: 'products', label: 'Products', icon: NavIcon.products, count: '1.1k' },
      ]
    },
    {
      label: 'Supply', items: [
        { id: 'sellers', label: 'Sellers', icon: NavIcon.sellers, count: 86 },
        { id: 'merchants', label: 'Merchants', icon: NavIcon.merchants },
        { id: 'affiliates', label: 'Affiliate Providers', icon: NavIcon.affiliates },
      ]
    },
    {
      label: 'System', items: [
        { id: 'health', label: 'Health Checks', icon: NavIcon.health, count: 7 },
        { id: 'users', label: 'Users & Roles', icon: NavIcon.users },
        { id: 'audit', label: 'Audit Logs', icon: NavIcon.audit },
        { id: 'settings', label: 'Settings', icon: NavIcon.settings },
      ]
    },
  ];

  return (
    <aside className="lk-sidebar">
      <div className="lk-brand">
        <div className="lk-brand-mark">L</div>
        <div className="lk-brand-name">lukstream</div>
        <span className="lk-badge lk-badge--accent lk-badge--sm" style={{ marginLeft: 'auto', fontSize: 10 }}>SUPER</span>
      </div>

      <div className="lk-brand-org" role="button">
        <div>
          <div className="lk-brand-org-label">Operating as</div>
          <div className="lk-brand-org-name">Lukstream HQ · IN</div>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m7 9 5-5 5 5M7 15l5 5 5-5"/></svg>
      </div>

      <nav className="lk-nav">
        {groups.map((g) => (
          <div key={g.label} className="lk-nav-group">
            <div className="lk-nav-label">{g.label}</div>
            {g.items.map((it) => (
              <div key={it.id} role="button"
                className={`lk-nav-item ${current === it.id ? 'is-active' : ''}`}
                onClick={() => onNavigate(it.id)}>
                <span className="lk-nav-icon">{it.icon}</span>
                <span>{it.label}</span>
                {it.count != null && <span className="lk-nav-count">{it.count}</span>}
              </div>
            ))}
          </div>
        ))}
      </nav>

      <div className="lk-sidebar-foot">
        <div className="lk-user-mini">
          <Avatar name="Anu Menon" size={28} tone="#7A1F1F" />
          <div>
            <div className="lk-user-mini-name">Anu Menon</div>
            <div className="lk-user-mini-role">Super Admin</div>
          </div>
        </div>
        <IconBtn icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 4 5 8l4 4M5 8h14"/><path d="m15 20 4-4-4-4"/></svg>} title="Switch role" />
      </div>
    </aside>
  );
}

function Header({ current, range, onRangeChange }) {
  const titles = {
    dashboard: 'Dashboard',
    publishers: 'Publishers',
    widgets: 'Widgets',
    preview: 'Widget Preview',
    sellers: 'Sellers',
    merchants: 'Merchants',
    affiliates: 'Affiliate Providers',
    streams: 'Streams',
    categories: 'Categories',
    celebrities: 'Celebrities',
    looks: 'Looks',
    products: 'Products',
    analytics: 'Analytics',
    conversions: 'Conversions',
    health: 'Health Checks',
    users: 'Users & Roles',
    audit: 'Audit Logs',
    settings: 'Settings',
  };
  return (
    <header className="lk-header">
      <div className="lk-header-search">
        <div className="lk-search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/></svg>
          <input placeholder="Search publishers, products, looks, streams, conversions…" />
          <span className="lk-kbd">⌘K</span>
        </div>
      </div>
      <div className="lk-header-actions">
        <a href="Lukstream Demo.html" className="lk-btn lk-btn--secondary lk-btn--sm" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }} target="_blank" rel="noopener">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>
          View visitor demo
        </a>
        <DateRange value={range} onChange={onRangeChange} />
        <IconBtn icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/></svg>} title="Notifications" />
        <IconBtn icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4M12 17.5h.01"/></svg>} title="Help" />
        <div style={{ width: 1, height: 18, background: 'var(--border)' }} />
        <Avatar name="Anu Menon" size={30} tone="#7A1F1F" />
      </div>
    </header>
  );
}

Object.assign(window, { Sidebar, Header });
