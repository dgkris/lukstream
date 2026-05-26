import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../../context/AuthContext'
import api from '../../api'

export default function PublisherDashboard() {
  const { user } = useAuth()

  const { data: stats, isLoading } = useQuery({
    queryKey: ['publisher-stats', user?.publisherId],
    queryFn: () => api.get('/publisher/dashboard').then(r => r.data)
  })

  const statCards = [
    { label: 'Widgets', value: stats?.widgetCount ?? '—' },
    { label: 'Impressions (30d)', value: stats?.impressions30d != null ? Number(stats.impressions30d).toLocaleString() : '—' },
    { label: 'Clicks (30d)', value: stats?.clicks30d != null ? Number(stats.clicks30d).toLocaleString() : '—' },
    { label: 'Conversions (30d)', value: stats?.conversions30d ?? '—' },
    { label: 'Revenue (30d)', value: stats?.revenue30d != null ? `₹${Number(stats.revenue30d).toLocaleString('en-IN')}` : '—' },
    { label: 'CVR', value: stats?.cvr != null ? `${Number(stats.cvr).toFixed(2)}%` : '—' },
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back, {user?.name || user?.email}</p>
        </div>
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading stats…</div>
      ) : (
        <div className="stats-grid">
          {statCards.map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Getting Started</h2>
        </div>
        <div className="card-body">
          <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>
            Use the <strong>Widgets</strong> section to get your embed codes and manage your shopping feed widgets.
            Track performance and conversions from your dashboard.
          </p>
          <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
            <a href="/publisher/widgets" className="btn btn-primary">View Widgets</a>
            <a href="/publisher/conversions" className="btn btn-secondary">View Conversions</a>
          </div>
        </div>
      </div>
    </div>
  )
}
