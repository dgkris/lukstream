import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../../api'
import Table from '../../components/Table'
import Pagination from '../../components/Pagination'

export default function Audit() {
  const [actionFilter, setActionFilter] = useState('')
  const [entityFilter, setEntityFilter] = useState('')
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 50

  const { data, isLoading } = useQuery({
    queryKey: ['audit', actionFilter, entityFilter, page],
    queryFn: () => api.get(`/admin/audit?action=${actionFilter}&entity=${entityFilter}&page=${page}&limit=${PAGE_SIZE}`).then(r => r.data)
  })

  const logs = data?.logs || data || []
  const total = data?.total ?? logs.length
  const totalPages = Math.ceil(total / PAGE_SIZE)

  const columns = [
    { key: 'actorName', label: 'Actor', render: (v, row) => v || row.actor?.name || row.actorEmail || '—' },
    { key: 'action', label: 'Action', render: v => (
      <span style={{ fontFamily: 'monospace', fontSize: 12, background: 'var(--surface-2)', padding: '2px 6px', borderRadius: 4 }}>
        {v || '—'}
      </span>
    )},
    { key: 'entityType', label: 'Entity', render: (v, row) => (
      <span>
        {v || '—'}
        {row.entityId && <span style={{ color: 'var(--text-faint)', fontSize: 11 }}> #{row.entityId}</span>}
      </span>
    )},
    {
      key: 'changes', label: 'Changes',
      render: (v) => {
        if (!v) return '—'
        try {
          const c = typeof v === 'string' ? JSON.parse(v) : v
          return (
            <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'monospace' }}>
              {Object.keys(c).slice(0, 3).join(', ')}
            </span>
          )
        } catch {
          return <span style={{ fontSize: 12 }}>{String(v).slice(0, 60)}</span>
        }
      }
    },
    { key: 'ip', label: 'IP', render: v => <span className="td-mono">{v || '—'}</span> },
    { key: 'createdAt', label: 'Time', render: v => v ? new Date(v).toLocaleString() : '—' },
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Audit Log</h1>
          <p className="page-subtitle">All platform actions</p>
        </div>
      </div>

      <div className="toolbar">
        <select className="form-control" style={{ width: 180 }} value={actionFilter} onChange={e => { setActionFilter(e.target.value); setPage(1) }}>
          <option value="">All Actions</option>
          <option value="CREATE">Create</option>
          <option value="UPDATE">Update</option>
          <option value="DELETE">Delete</option>
          <option value="LOGIN">Login</option>
          <option value="APPROVE">Approve</option>
          <option value="REJECT">Reject</option>
        </select>
        <select className="form-control" style={{ width: 180 }} value={entityFilter} onChange={e => { setEntityFilter(e.target.value); setPage(1) }}>
          <option value="">All Entities</option>
          <option value="Publisher">Publisher</option>
          <option value="Widget">Widget</option>
          <option value="Seller">Seller</option>
          <option value="Product">Product</option>
          <option value="Look">Look</option>
          <option value="User">User</option>
        </select>
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading audit log…</div>
      ) : (
        <div className="card">
          <Table columns={columns} data={logs} />
          <Pagination
            page={page}
            totalPages={totalPages}
            total={total}
            pageSize={PAGE_SIZE}
            onChange={setPage}
          />
        </div>
      )}
    </div>
  )
}
