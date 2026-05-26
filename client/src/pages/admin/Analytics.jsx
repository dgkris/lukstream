import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../../api'

function BarChart({ data, height = 140 }) {
  if (!data || data.length === 0) return (
    <div style={{ height, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-faint)', fontSize: 13 }}>
      No data for selected period
    </div>
  )
  const max = Math.max(...data.map(d => d.value), 1)
  const w = 700

  const barW = Math.max(4, Math.floor((w - 20) / data.length) - 2)

  return (
    <svg viewBox={`0 0 ${w} ${height + 30}`} style={{ width: '100%', overflow: 'visible' }}>
      {data.map((d, i) => {
        const barH = Math.max(2, (d.value / max) * height)
        const x = 10 + i * (barW + 2)
        const y = height - barH
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={barH} rx="2" fill="var(--accent)" opacity="0.8" />
            {i % Math.ceil(data.length / 8) === 0 && (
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

export default function Analytics() {
  const [selectedPublisher, setSelectedPublisher] = useState(null)

  const { data: publishersData } = useQuery({
    queryKey: ['publishers'],
    queryFn: () => api.get('/admin/publishers').then(r => r.data)
  })

  const { data: analyticsData, isLoading } = useQuery({
    queryKey: ['analytics', selectedPublisher],
    queryFn: () => {
      const qs = selectedPublisher ? `?publisherId=${selectedPublisher}` : ''
      return api.get(`/admin/analytics${qs}`).then(r => r.data)
    }
  })

  const publishers = publishersData?.publishers || publishersData || []
  const timeseries = analyticsData?.timeseries || []
  const topPublishers = analyticsData?.topPublishers || []
  const topLooks = analyticsData?.topLooks || []

  const chartData = timeseries.map(d => ({
    label: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    value: d.impressions || 0
  }))

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Platform-wide performance</p>
        </div>
      </div>

      <div className="filter-pills">
        <button className={`pill ${!selectedPublisher ? 'active' : ''}`} onClick={() => setSelectedPublisher(null)}>
          All Publishers
        </button>
        {publishers.slice(0, 8).map(p => (
          <button
            key={p.id}
            className={`pill ${selectedPublisher === p.id ? 'active' : ''}`}
            onClick={() => setSelectedPublisher(p.id === selectedPublisher ? null : p.id)}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="chart-wrap">
        <div className="chart-title">Impressions — Last 30 Days</div>
        {isLoading ? (
          <div className="loading-state"><div className="spinner" />Loading…</div>
        ) : (
          <BarChart data={chartData} />
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Top Publishers</h2>
          </div>
          <div className="table-wrap" style={{ border: 'none', borderRadius: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>Publisher</th>
                  <th>Impressions</th>
                  <th>Clicks</th>
                  <th>CVR</th>
                </tr>
              </thead>
              <tbody>
                {topPublishers.map((p, i) => (
                  <tr key={p.id || i}>
                    <td>{p.name || '—'}</td>
                    <td>{Number(p.impressions || 0).toLocaleString()}</td>
                    <td>{Number(p.clicks || 0).toLocaleString()}</td>
                    <td>{p.cvr != null ? `${Number(p.cvr).toFixed(1)}%` : '—'}</td>
                  </tr>
                ))}
                {topPublishers.length === 0 && (
                  <tr><td colSpan={4} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>No data</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Top Looks</h2>
          </div>
          <div className="table-wrap" style={{ border: 'none', borderRadius: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>Look</th>
                  <th>Celebrity</th>
                  <th>Clicks</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {topLooks.map((l, i) => (
                  <tr key={l.id || i}>
                    <td>{l.title || '—'}</td>
                    <td>{l.celebrityName || l.celebrity?.name || '—'}</td>
                    <td>{Number(l.clicks || 0).toLocaleString()}</td>
                    <td>{l.revenue != null ? `$${Number(l.revenue).toFixed(2)}` : '—'}</td>
                  </tr>
                ))}
                {topLooks.length === 0 && (
                  <tr><td colSpan={4} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>No data</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
