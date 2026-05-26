import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../../context/AuthContext'
import api from '../../api'

export default function SellerDashboard() {
  const { user } = useAuth()

  const { data: stats, isLoading } = useQuery({
    queryKey: ['seller-stats', user?.sellerId],
    queryFn: () => api.get('/seller/dashboard').then(r => r.data)
  })

  const statCards = [
    { label: 'Total Products', value: stats?.productCount ?? stats?.products?.total ?? '—' },
    { label: 'Approved', value: stats?.approvedCount ?? stats?.products?.approved ?? '—' },
    { label: 'Pending Review', value: stats?.pendingCount ?? stats?.products?.pending ?? '—' },
    { label: 'Sales (30d)', value: stats?.conversions30d ?? stats?.sales30d ?? '—' },
    { label: 'Revenue (30d)', value: stats?.revenue30d != null ? `₹${Number(stats.revenue30d).toLocaleString('en-IN')}` : '—' },
    { label: 'Commission Rate', value: stats?.seller?.commissionRate != null ? `${stats.seller.commissionRate}%` : '—' },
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
          <h2 className="card-title">Quick Links</h2>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', gap: 10 }}>
            <a href="/seller/products" className="btn btn-primary">Manage Products</a>
            <a href="/seller/conversions" className="btn btn-secondary">View Conversions</a>
          </div>
        </div>
      </div>
    </div>
  )
}
