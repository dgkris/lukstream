// Lukstream — shared UI components & charts

const { useState, useEffect, useRef, useMemo } = React;

// ---------- Layout primitives ----------

function Page({ title, subtitle, actions, filters, children, fullbleed }) {
  return (
    <div className="lk-page">
      <div className="lk-page-head">
        <div>
          <h1 className="lk-page-title">{title}</h1>
          {subtitle && <p className="lk-page-sub">{subtitle}</p>}
        </div>
        {actions && <div className="lk-page-actions">{actions}</div>}
      </div>
      {filters && <div className="lk-filter-bar">{filters}</div>}
      <div className={fullbleed ? "lk-page-body lk-page-body--full" : "lk-page-body"}>{children}</div>
    </div>
  );
}

function Card({ title, subtitle, actions, children, padded = true, className = '' }) {
  return (
    <div className={`lk-card ${className}`}>
      {(title || actions) && (
        <div className="lk-card-head">
          <div>
            {title && <div className="lk-card-title">{title}</div>}
            {subtitle && <div className="lk-card-sub">{subtitle}</div>}
          </div>
          {actions && <div className="lk-card-actions">{actions}</div>}
        </div>
      )}
      <div className={padded ? "lk-card-body" : "lk-card-body lk-card-body--flush"}>{children}</div>
    </div>
  );
}

// ---------- Badges ----------

function Badge({ tone = 'neutral', children, dot = false, size = 'sm' }) {
  return (
    <span className={`lk-badge lk-badge--${tone} lk-badge--${size}`}>
      {dot && <span className="lk-badge-dot" />}
      {children}
    </span>
  );
}

function StatusBadge({ status }) {
  const map = {
    'Active': 'success', 'Approved': 'success', 'Published': 'success', 'Healthy': 'success', 'In stock': 'success',
    'Pending': 'amber', 'Review': 'amber', 'Draft': 'neutral', 'Low stock': 'amber', 'Delayed': 'amber',
    'Paused': 'neutral', 'Reversed': 'neutral',
    'Inactive': 'neutral', 'Unattributed': 'neutral',
    'Out of stock': 'danger', 'Image broken': 'danger', 'Broken affiliate link': 'danger', 'Rejected': 'danger',
    'Unknown': 'neutral',
  };
  return <Badge tone={map[status] || 'neutral'} dot>{status}</Badge>;
}

// ---------- Buttons ----------

function Button({ variant = 'secondary', size = 'md', icon, children, onClick, type, className = '' }) {
  return (
    <button type={type || 'button'} onClick={onClick}
      className={`lk-btn lk-btn--${variant} lk-btn--${size} ${className}`}>
      {icon && <span className="lk-btn-icon">{icon}</span>}
      {children}
    </button>
  );
}

function IconBtn({ icon, onClick, title }) {
  return (
    <button type="button" onClick={onClick} title={title} className="lk-icon-btn">
      {icon}
    </button>
  );
}

// ---------- Inputs ----------

function Field({ label, hint, children, required }) {
  return (
    <label className="lk-field">
      <span className="lk-field-label">
        {label}{required && <span className="lk-req">*</span>}
      </span>
      {children}
      {hint && <span className="lk-field-hint">{hint}</span>}
    </label>
  );
}

function Input({ value, onChange, placeholder, prefix, suffix, type = 'text' }) {
  return (
    <div className="lk-input-wrap">
      {prefix && <span className="lk-input-prefix">{prefix}</span>}
      <input className="lk-input" type={type} value={value || ''} onChange={onChange ? (e) => onChange(e.target.value) : undefined} placeholder={placeholder} />
      {suffix && <span className="lk-input-suffix">{suffix}</span>}
    </div>
  );
}

function Select({ value, onChange, options, placeholder }) {
  return (
    <select className="lk-select" value={value || ''} onChange={(e) => onChange && onChange(e.target.value)}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
      ))}
    </select>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <label className="lk-toggle">
      <span className={`lk-toggle-track ${checked ? 'is-on' : ''}`}>
        <span className="lk-toggle-knob" />
      </span>
      <input type="checkbox" checked={!!checked} onChange={(e) => onChange && onChange(e.target.checked)} hidden />
      {label && <span className="lk-toggle-label">{label}</span>}
    </label>
  );
}

// ---------- Tabs ----------

function Tabs({ tabs, value, onChange }) {
  return (
    <div className="lk-tabs" role="tablist">
      {tabs.map((t) => (
        <button key={t.value} role="tab"
          className={`lk-tab ${value === t.value ? 'is-active' : ''}`}
          onClick={() => onChange(t.value)}>
          {t.label}
          {t.count != null && <span className="lk-tab-count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

// ---------- Metric card ----------

function Metric({ label, value, delta, trend, format, hint, accent }) {
  const negative = delta && (delta.startsWith('-'));
  return (
    <div className="lk-metric" style={accent ? { '--metric-accent': accent } : undefined}>
      <div className="lk-metric-label">{label}</div>
      <div className="lk-metric-value">{value}</div>
      <div className="lk-metric-foot">
        {delta && (
          <span className={`lk-metric-delta ${negative ? 'is-down' : 'is-up'}`}>
            {negative ? '↓' : '↑'} {delta.replace(/^[-+]/, '')}
          </span>
        )}
        {hint && <span className="lk-metric-hint">{hint}</span>}
        {trend && <Spark data={trend} className="lk-metric-spark" />}
      </div>
    </div>
  );
}

// ---------- Sparkline ----------

function Spark({ data, color = 'currentColor', className = '', width = 96, height = 24 }) {
  if (!data || data.length === 0) return null;
  const values = data.map(d => typeof d === 'number' ? d : d.v);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const stepX = width / (values.length - 1);
  const pts = values.map((v, i) => {
    const x = i * stepX;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return [x, y];
  });
  const d = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');
  const area = d + ` L${width},${height} L0,${height} Z`;
  return (
    <svg className={`lk-spark ${className}`} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <path d={area} fill={color} opacity="0.12" />
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ---------- Area chart ----------

function AreaChart({ series, height = 220, format, color = '#D97A2C', showGrid = true, showAxis = true }) {
  const width = 600;
  const pad = { l: showAxis ? 44 : 8, r: 12, t: 12, b: showAxis ? 28 : 8 };
  const data = series.data || series;
  if (!data || data.length === 0) return null;
  const values = data.map(d => d.v);
  const max = Math.max(...values) * 1.12;
  const min = 0;
  const range = max - min || 1;
  const innerW = width - pad.l - pad.r;
  const innerH = height - pad.t - pad.b;
  const stepX = innerW / (data.length - 1);
  const pts = data.map((d, i) => {
    const x = pad.l + i * stepX;
    const y = pad.t + innerH - ((d.v - min) / range) * innerH;
    return [x, y, d];
  });
  const pathD = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');
  const areaD = pathD + ` L${pts[pts.length - 1][0]},${pad.t + innerH} L${pts[0][0]},${pad.t + innerH} Z`;
  const ticks = 4;
  const gridLines = Array.from({ length: ticks + 1 }, (_, i) => {
    const v = max - (i * max / ticks);
    const y = pad.t + (i * innerH / ticks);
    return { v, y };
  });
  const dateTicks = [0, Math.floor(data.length / 3), Math.floor(2 * data.length / 3), data.length - 1];
  const fmt = format || ((v) => v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v.toFixed(0));
  const fmtDate = (s) => {
    const d = new Date(s);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };
  return (
    <svg className="lk-area-chart" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" style={{ width: '100%', height }}>
      <defs>
        <linearGradient id={`grad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {showGrid && gridLines.map((g, i) => (
        <line key={i} x1={pad.l} x2={width - pad.r} y1={g.y} y2={g.y} stroke="#EAE2D2" strokeDasharray="2 4" />
      ))}
      {showAxis && gridLines.map((g, i) => (
        <text key={i} x={pad.l - 8} y={g.y + 4} className="lk-axis-label" textAnchor="end">{fmt(g.v)}</text>
      ))}
      <path d={areaD} fill={`url(#grad-${color.replace('#', '')})`} />
      <path d={pathD} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {showAxis && dateTicks.map((i) => (
        <text key={i} x={pad.l + i * stepX} y={height - 8} className="lk-axis-label" textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'}>{fmtDate(data[i].date)}</text>
      ))}
    </svg>
  );
}

// ---------- Bar chart (horizontal) ----------

function BarRow({ label, value, max, format, color = '#D97A2C', sub }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="lk-bar-row">
      <div className="lk-bar-label">
        <span>{label}</span>
        {sub && <span className="lk-bar-sub">{sub}</span>}
      </div>
      <div className="lk-bar-track">
        <div className="lk-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
      <div className="lk-bar-value">{format ? format(value) : value}</div>
    </div>
  );
}

// ---------- Table ----------

function Table({ columns, rows, onRowClick, dense, selectable, empty }) {
  if (!rows || rows.length === 0) {
    return <div className="lk-table-empty">{empty || 'No results'}</div>;
  }
  return (
    <div className="lk-table-wrap">
      <table className={`lk-table ${dense ? 'lk-table--dense' : ''}`}>
        <thead>
          <tr>
            {selectable && <th className="lk-th-check"><input type="checkbox" /></th>}
            {columns.map((c, i) => (
              <th key={i} style={c.width ? { width: c.width } : undefined} className={c.align ? `lk-th--${c.align}` : ''}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} onClick={onRowClick ? () => onRowClick(r) : undefined} className={onRowClick ? 'is-clickable' : ''}>
              {selectable && <td className="lk-td-check"><input type="checkbox" onClick={(e) => e.stopPropagation()} /></td>}
              {columns.map((c, ci) => (
                <td key={ci} className={c.align ? `lk-td--${c.align}` : ''}>
                  {c.render ? c.render(r) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- Filter bar pieces ----------

function FilterChip({ label, value, options, onChange }) {
  return (
    <div className="lk-fchip">
      <span className="lk-fchip-label">{label}</span>
      <select className="lk-fchip-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
      </select>
    </div>
  );
}

function DateRange({ value, onChange }) {
  const ranges = ['Today', 'Last 7 days', 'Last 30 days', 'Last 90 days', 'Year to date', 'Custom'];
  return (
    <div className="lk-fchip lk-fchip--date">
      <span className="lk-fchip-label">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 9h18M8 3v4M16 3v4" /></svg>
      </span>
      <select className="lk-fchip-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {ranges.map((r) => <option key={r} value={r}>{r}</option>)}
      </select>
    </div>
  );
}

function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className="lk-search">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3-3" /></svg>
      <input type="text" value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder || 'Search…'} />
    </div>
  );
}

// ---------- Avatar ----------

function Avatar({ name, tone, size = 32, shape = 'circle' }) {
  const initials = (name || '?').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const bg = tone || '#D97A2C';
  return (
    <span className="lk-avatar" style={{ width: size, height: size, background: bg, borderRadius: shape === 'square' ? 6 : '50%', fontSize: size * 0.4 }}>
      {initials}
    </span>
  );
}

// ---------- Empty state ----------

function EmptyState({ icon, title, body, action }) {
  return (
    <div className="lk-empty">
      {icon && <div className="lk-empty-icon">{icon}</div>}
      <div className="lk-empty-title">{title}</div>
      {body && <div className="lk-empty-body">{body}</div>}
      {action && <div className="lk-empty-action">{action}</div>}
    </div>
  );
}

// ---------- Drawer ----------

function Drawer({ open, onClose, title, children, width = 560 }) {
  if (!open) return null;
  return (
    <div className="lk-drawer-mask" onClick={onClose}>
      <div className="lk-drawer" style={{ width }} onClick={(e) => e.stopPropagation()}>
        <div className="lk-drawer-head">
          <h2 className="lk-drawer-title">{title}</h2>
          <IconBtn onClick={onClose} icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>} />
        </div>
        <div className="lk-drawer-body">{children}</div>
      </div>
    </div>
  );
}

// ---------- Icons ----------

const Icon = {
  search: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3-3" /></svg>,
  plus: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>,
  download: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 4v12m0 0 4-4m-4 4-4-4M4 20h16" /></svg>,
  upload: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20V8m0 0 4 4m-4-4-4 4M4 4h16" /></svg>,
  filter: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 5h18M6 12h12M10 19h4" /></svg>,
  more: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" /></svg>,
  external: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 4h6v6M20 4l-8 8M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" /></svg>,
  check: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4 12l5 5L20 6" /></svg>,
  copy: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>,
  caretRight: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 6 6 6-6 6" /></svg>,
};

// ---------- Money / number formatters ----------

const fmt = {
  num: (n) => new Intl.NumberFormat('en-US').format(Math.round(n || 0)),
  k: (n) => {
    if (n == null) return '—';
    if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(2) + 'M';
    if (Math.abs(n) >= 1000) return (n / 1000).toFixed(1) + 'k';
    return Math.round(n).toString();
  },
  inr: (n) => '₹' + new Intl.NumberFormat('en-IN').format(Math.round(n || 0)),
  inrK: (n) => {
    if (n == null) return '—';
    if (Math.abs(n) >= 1e7) return '₹' + (n / 1e7).toFixed(2) + 'Cr';
    if (Math.abs(n) >= 1e5) return '₹' + (n / 1e5).toFixed(2) + 'L';
    if (Math.abs(n) >= 1000) return '₹' + (n / 1000).toFixed(1) + 'k';
    return '₹' + Math.round(n);
  },
  pct: (n) => (n == null ? '—' : (n).toFixed(2) + '%'),
};

// ---------- Product/look image placeholder ----------

function ProductImage({ tone = '#E8C5A8', kind = 'box', size = 48, label }) {
  // simple iconographic placeholder per "kind"
  const icons = {
    salwar: <path d="M30 18h40l-6 18 8 32H28l8-32z" fill="none" stroke="currentColor" strokeWidth="2" />,
    shirt: <path d="M22 22 36 14h28l14 8-8 12-10-4v40H32V32l-10 4z" fill="none" stroke="currentColor" strokeWidth="2" />,
    saree: <path d="M20 80c12-16 30-20 50-12s28 24 18 12-22-30-44-30-22 22-24 30z M30 26c10-8 28-10 40 0M28 38c12-10 32-12 44 0" fill="none" stroke="currentColor" strokeWidth="2" />,
    jhumka: <g fill="none" stroke="currentColor" strokeWidth="2"><circle cx="35" cy="36" r="6" /><path d="M35 42v6m-6 0h12l-2 18a4 4 0 0 1-4 4 4 4 0 0 1-4-4z" /><circle cx="65" cy="36" r="6" /><path d="M65 42v6m-6 0h12l-2 18a4 4 0 0 1-4 4 4 4 0 0 1-4-4z" /></g>,
    shoes: <path d="M14 60c2-6 6-10 10-12s10-2 14 2l24 14c6 4 14 6 22 4v8H14z" fill="none" stroke="currentColor" strokeWidth="2" />,
    kurti: <path d="M28 22 40 16h20l12 6-6 14-8-2v44H36V34l-8 2z" fill="none" stroke="currentColor" strokeWidth="2" />,
    blouse: <path d="M30 22 42 18h16l12 4-4 16-6-2v22H36V36l-6 2z" fill="none" stroke="currentColor" strokeWidth="2" />,
    jacket: <path d="M24 22 38 16v66H30zm52 0L62 16v66h8zm-38-6v8M38 24l24 12v44H38z" fill="none" stroke="currentColor" strokeWidth="2" />,
    clutch: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="18" y="36" width="64" height="32" rx="4" /><path d="M50 48v4" /></g>,
    box: <rect x="20" y="20" width="60" height="60" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />,
  };
  const path = icons[kind] || icons.box;
  return (
    <div className="lk-product-img" style={{ background: tone, width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size * 0.7} height={size * 0.7} style={{ color: 'rgba(0,0,0,0.32)' }}>{path}</svg>
      {label && <div className="lk-product-img-label">{label}</div>}
    </div>
  );
}

// ---------- Look card placeholder (large editorial tile) ----------

function LookTile({ tone = '#E8C5A8', celebrity, title, size = 'md', overlay }) {
  // gradient bg with mock figure silhouette
  const dim = { sm: 140, md: 200, lg: 280, xl: 340 }[size] || 200;
  return (
    <div className="lk-look-tile" style={{ background: `linear-gradient(135deg, ${tone}, ${shade(tone, -18)})`, height: dim }}>
      <svg viewBox="0 0 100 140" className="lk-look-fig" preserveAspectRatio="xMidYMax meet">
        <circle cx="50" cy="32" r="14" fill="rgba(0,0,0,0.18)" />
        <path d="M22 80 c4 -16 14 -22 28 -22 s24 6 28 22 l4 60 H18 z" fill="rgba(0,0,0,0.20)" />
      </svg>
      {overlay && <div className="lk-look-overlay">{overlay}</div>}
      <div className="lk-look-caption">
        {celebrity && <div className="lk-look-celeb">{celebrity}</div>}
        {title && <div className="lk-look-title">{title}</div>}
      </div>
    </div>
  );
}

function shade(hex, amt) {
  // simple hex shading
  const c = hex.replace('#', '');
  const r = Math.max(0, Math.min(255, parseInt(c.substr(0, 2), 16) + amt));
  const g = Math.max(0, Math.min(255, parseInt(c.substr(2, 2), 16) + amt));
  const b = Math.max(0, Math.min(255, parseInt(c.substr(4, 2), 16) + amt));
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

// ---------- Modal ----------

function Modal({ open, onClose, title, children, size, footer }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handler = (e) => { if (e.key === 'Escape') onClose && onClose(); };
    document.addEventListener('keydown', handler);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', handler);
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="lk-modal-mask" onClick={onClose}>
      <div className={`lk-modal${size ? ' lk-modal--' + size : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="lk-modal-head">
          <h2 className="lk-modal-title">{title}</h2>
          <IconBtn onClick={onClose} icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>} />
        </div>
        <div className="lk-modal-body">{children}</div>
        {footer && <div className="lk-modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

// ---------- ActionMenu ----------

function ActionMenu({ items, trigger }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);
  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-flex' }}>
      <div onClick={(e) => { e.stopPropagation(); setOpen(!open); }}>
        {trigger || <IconBtn icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" /></svg>} />}
      </div>
      {open && (
        <div className="lk-action-menu">
          {items.map((item, i) => {
            if (item === '---') return <div key={i} className="lk-action-menu-divider" />;
            return (
              <button key={i}
                className={`lk-action-menu-item${item.danger ? ' lk-action-menu-item--danger' : ''}`}
                onClick={(e) => { e.stopPropagation(); setOpen(false); item.onClick && item.onClick(); }}>
                {item.icon && <span>{item.icon}</span>}
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---------- Toast ----------

function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  useEffect(() => {
    window._toastFn = (msg, tone) => {
      const id = Date.now() + Math.random();
      setToasts(prev => [...prev, { id, msg, tone }]);
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3200);
    };
    return () => { window._toastFn = null; };
  }, []);
  if (toasts.length === 0) return null;
  return (
    <div className="lk-toasts">
      {toasts.map(t => (
        <div key={t.id} className={`lk-toast${t.tone ? ' lk-toast--' + t.tone : ''}`}>
          {t.tone === 'success' && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4 12l5 5L20 6" /></svg>}
          {t.tone === 'danger' && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /></svg>}
          {t.msg}
        </div>
      ))}
    </div>
  );
}

function toast(msg, tone) {
  if (window._toastFn) window._toastFn(msg, tone);
}

// expose
Object.assign(window, {
  Page, Card, Badge, StatusBadge, Button, IconBtn, Field, Input, Select, Toggle,
  Tabs, Metric, Spark, AreaChart, BarRow, Table, FilterChip, DateRange, SearchInput,
  Avatar, EmptyState, Drawer, Icon, fmt, ProductImage, LookTile, shade,
  Modal, ActionMenu, ToastContainer, toast,
});
