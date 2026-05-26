import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../../api'
import Table from '../../components/Table'
import Badge from '../../components/Badge'
import Pagination from '../../components/Pagination'

export default function Conversions() {
  const [tab, setTab] = useState('all')
  const [search, setSearch] = useState('')
  const [provider, setProvider] = useState('')
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 25

  const { data, isLoading } = useQuery({
    queryKey: ['conversions', tab, provider, page],
    queryFn: () => {
      const status = tab === 'all' ? '' : tab.toUpperCase()
      return api.get(`/admin/conversions?status=${status}&provider=${provider}&page=${page}&limit=${PAGE_SIZE}`).then(r => r.data)
    }
  })

  const allConversions = data?.conversions || data || []
  const conversions = allConversions.filter(c =>
    !search || c.orderId?.toLowerCase().includes(search.toLowerCase()) || c.productTitle?.toLowerCase().includes(search.toLowerCase())
  )
  const total = data?.total ?? conversions.length
  const totalPages = Math.ceil(total / PAGE_SIZE)

  const tabs = ['all', 'pending', 'confirmed', 'flagged']

  const columns = [
    { key: 'orderId', label: 'Order ID', render: v => <span className="td-mono">{v || '—'}</span> },
    { key: 'productTitle', label: 'Product', render: (v, row) => v || row.product?.title || '—' },
    { key: 'publisherName', label: 'Publisher', render: (v, row) => v || row.publisher?.name || '—' },
    { key: 'provider', label: 'Provider', render: v => v || '—' },
    { key: 'saleAmount', label: 'Sale', render: v => v != null ? `$${Number(v).toFixed(2)}` : '—' },
    { key: 'commission', label: 'Commission', render: v => v != null ? `$${Number(v).toFixed(2)}` : '—' },
    { key: 'status', label: 'Status', render: v => <Badge status={v || 'PENDING'} /> },
    { key: 'createdAt', label: 'Date', render: v => v ? new Date(v).toLocaleDateString() : '—' },
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Conversions</h1>
          <p className="page-subtitle">{total.toLocaleString()} total conversions</p>
        </div>
      </div>

      <div className="tabs">
        {tabs.map(t => (
          <button
            key={t}
            className={`tab ${tab === t ? 'active' : ''}`}
            onClick={() => { setTab(t); setPage(1) }}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search by order ID or product…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="form-control" style={{ width: 160 }} value={provider} onChange={e => { setProvider(e.target.value); setPage(1) }}>
          <option value="">All Providers</option>
          <option value="cj">CJ Affiliate</option>
          <option value="impact">Impact</option>
          <option value="shareasale">ShareASale</option>
          <option value="rakuten">Rakuten</option>
          <option value="direct">Direct</option>
        </select>
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading conversions…</div>
      ) : (
        <div className="card">
          <Table columns={columns} data={conversions} />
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
