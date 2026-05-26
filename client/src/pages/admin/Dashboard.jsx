import { useQuery } from '@tanstack/react-query'
import api from '../../api'
import Badge from '../../components/Badge'

function BarChart({ data, height = 120 }) {
  if (!data || data.length === 0) return null
  const max = Math.max(...data.map(d => d.value), 1)
  const w = 600
  const barW = Math.floor((w - 20) / data.length) - 2

  return (
    <svg viewBox={`0 0 ${w} ${height + 30}`} style={{ width: '100%', overflow: 'visible' }}>
      {data.map((d, i) => {
        const barH = Math.max(2, (d.value / max) * height)
        const x = 10 + i * (barW + 2)
        const y = height - barH
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={barH} rx="2" fill="var(--accent)" opacity="0.85" />
            {i % Math.ceil(data.length / 7) === 0 && (
              <text x={x + barW / 2} y={height + 18} textAnchor="middle" fontSize="10" fill="var(--text-faint)">
                {d.label}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

export default function AdminDashboard() {
  const { data: overview, isLoading: loadingStats } = useQuery({
    queryKey: ['admin-overview'],
    queryFn: () => api.get('/admin/overview').then(r => r.data)
  })
  const stats = overview

  const { data: recentConversions } = useQuery({
    queryKey: ['admin-recent-conversions'],
    queryFn: () => api.get('/admin/conversions').then(r => r.data)
  })

  const statCards = [
    { label: 'Publishers', value: stats?.publishers?.total ?? '—' },
    { label: 'Widgets', value: stats?.widgets?.total ?? '—' },
    { label: 'Sellers', value: stats?.sellers?.total ?? '—' },
    { label: 'Products', value: stats?.products?.total ?? '—' },
    { label: 'Impressions (30d)', value: stats?.impressions?.last30d != null ? Number(stats.impressions.last30d).toLocaleString() : '—' },
    { label: 'Revenue (30d)', value: stats?.revenue?.last30d != null ? `₹${Number(stats.revenue.last30d).toLocaleString('en-IN')}` : '—' },
  ]

  const chartData = (stats?.timeseries || []).map(d => ({
    label: new Date(d.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    value: d.impressions || 0
  }))

  const conversions = recentConversions?.conversions || recentConversions?.data || recentConversions || []

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Platform overview</p>
        </div>
      </div>

      {loadingStats ? (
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

      {chartData.length > 0 && (
        <div className="chart-wrap" style={{ marginBottom: 24 }}>
          <div className="chart-title">Impressions — Last 30 Days</div>
          <BarChart data={chartData} />
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Conversions</h2>
        </div>
        <div className="table-wrap" style={{ border: 'none', borderRadius: 0 }}>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Product</th>
                <th>Publisher</th>
                <th>Amount</th>
                <th>Commission</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(conversions) && conversions.slice(0, 5).map((c, i) => (
                <tr key={c.id || i}>
                  <td className="td-mono">{c.orderId || c.order_id || c.id || '—'}</td>
                  <td>{c.productTitle || c.product?.title || c.product || '—'}</td>
                  <td>{c.publisherName || c.publisher?.name || c.publisher || '—'}</td>
                  <td>${Number(c.saleAmount || c.sale_amount || 0).toFixed(2)}</td>
                  <td>${Number(c.commission || 0).toFixed(2)}</td>
                  <td><Badge status={c.status} /></td>
                  <td className="td-muted">{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '—'}</td>
                </tr>
              ))}
              {(!Array.isArray(conversions) || conversions.length === 0) && (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No conversions yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
