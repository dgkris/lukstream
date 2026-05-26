import { NavLink } from 'react-router-dom'

const icons = {
  dashboard: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  publishers: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>,
  widgets: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 12h6M9 15h4"/></svg>,
  sellers: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  merchants: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  affiliates: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>,
  streams: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
  celebrities: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
  looks: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  products: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>,
  analytics: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  conversions: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  health: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  users: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  audit: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  settings: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M12 2v2M4.93 4.93l1.41 1.41M2 12h2M4.93 19.07l1.41-1.41M12 20v2M19.07 19.07l-1.41-1.41M20 12h2"/></svg>,
}

const adminNav = [
  { section: 'Overview', links: [
    { to: '/admin', label: 'Dashboard', icon: 'dashboard', end: true },
    { to: '/admin/analytics', label: 'Analytics', icon: 'analytics' },
    { to: '/admin/conversions', label: 'Conversions', icon: 'conversions' },
  ]},
  { section: 'Publishers', links: [
    { to: '/admin/publishers', label: 'Publishers', icon: 'publishers' },
    { to: '/admin/widgets', label: 'Widgets', icon: 'widgets' },
  ]},
  { section: 'Commerce', links: [
    { to: '/admin/sellers', label: 'Sellers', icon: 'sellers' },
    { to: '/admin/merchants', label: 'Merchants', icon: 'merchants' },
    { to: '/admin/affiliates', label: 'Affiliates', icon: 'affiliates' },
    { to: '/admin/products', label: 'Products', icon: 'products' },
    { to: '/admin/health', label: 'Product Health', icon: 'health' },
  ]},
  { section: 'Content', links: [
    { to: '/admin/streams', label: 'Streams', icon: 'streams' },
    { to: '/admin/celebrities', label: 'Celebrities', icon: 'celebrities' },
    { to: '/admin/looks', label: 'Looks', icon: 'looks' },
  ]},
  { section: 'Admin', links: [
    { to: '/admin/users', label: 'Users', icon: 'users' },
    { to: '/admin/audit', label: 'Audit Log', icon: 'audit' },
    { to: '/admin/settings', label: 'Settings', icon: 'settings' },
  ]},
]

const publisherNav = [
  { section: 'Publisher', links: [
    { to: '/publisher', label: 'Dashboard', icon: 'dashboard', end: true },
    { to: '/publisher/widgets', label: 'Widgets', icon: 'widgets' },
    { to: '/publisher/conversions', label: 'Conversions', icon: 'conversions' },
  ]},
]

const sellerNav = [
  { section: 'Seller', links: [
    { to: '/seller', label: 'Dashboard', icon: 'dashboard', end: true },
    { to: '/seller/products', label: 'Products', icon: 'products' },
    { to: '/seller/conversions', label: 'Conversions', icon: 'conversions' },
  ]},
]

export default function Sidebar({ role }) {
  const navSections = role === 'admin' ? adminNav : role === 'publisher' ? publisherNav : sellerNav

  return (
    <aside className="sidebar">
      <a href="/" className="sidebar-logo">
        <div className="sidebar-logo-mark">L</div>
        <span className="sidebar-logo-text">Lukstream</span>
      </a>
      <nav className="sidebar-nav">
        {navSections.map(section => (
          <div key={section.section}>
            <div className="sidebar-section-label">{section.section}</div>
            {section.links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              >
                {icons[link.icon]}
                {link.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}
