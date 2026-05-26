import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api'
import Table from '../../components/Table'
import Badge from '../../components/Badge'
import { useToast } from '../../components/Toast'

export default function Health() {
  const toast = useToast()
  const qc = useQueryClient()
  const [running, setRunning] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['health'],
    queryFn: () => api.get('/admin/health').then(r => r.data)
  })

  const runAllMutation = useMutation({
    mutationFn: () => api.post('/admin/health/run-all'),
    onMutate: () => setRunning(true),
    onSuccess: () => {
      qc.invalidateQueries(['health'])
      toast('Health checks complete', 'success')
      setRunning(false)
    },
    onError: () => {
      toast('Health checks failed', 'error')
      setRunning(false)
    }
  })

  const products = data?.products || data || []

  const summary = {
    total: products.length,
    healthy: products.filter(p => p.urlStatus === 200 || p.health === 'OK').length,
    broken: products.filter(p => (p.urlStatus && p.urlStatus !== 200) || p.health === 'BROKEN' || p.health === 'ERROR').length,
  }

  const columns = [
    { key: 'title', label: 'Product', render: (v, row) => v || row.name || '—' },
    { key: 'brand', label: 'Brand', render: v => v || '—' },
    {
      key: 'url', label: 'URL',
      render: v => v ? (
        <a href={v} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', fontSize: 12, fontFamily: 'monospace' }}>
          {v.length > 40 ? v.slice(0, 40) + '…' : v}
        </a>
      ) : '—'
    },
    {
      key: 'urlStatus', label: 'Status',
      render: (v, row) => {
        if (v === 200 || row.health === 'OK') return <span className="health-status-ok">✓ {v || 'OK'}</span>
        if (v) return <span className="health-status-err">✗ {v}</span>
        return <Badge status={row.health || 'PENDING'} />
      }
    },
    {
      key: 'lastChecked', label: 'Last Checked',
      render: (v, row) => v || row.last_checked ? new Date(v || row.last_checked).toLocaleString() : 'Never'
    },
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Product Health</h1>
          <p className="page-subtitle">URL and availability checks</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => runAllMutation.mutate()}
          disabled={running}
        >
          {running ? (
            <><div className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} />Running…</>
          ) : '▶ Run All Checks'}
        </button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Total Products</div>
          <div className="stat-value">{summary.total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Healthy</div>
          <div className="stat-value" style={{ color: 'var(--green)' }}>{summary.healthy}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Broken / Issues</div>
          <div className="stat-value" style={{ color: 'var(--red)' }}>{summary.broken}</div>
        </div>
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading health data…</div>
      ) : (
        <Table columns={columns} data={products} />
      )}
    </div>
  )
}
