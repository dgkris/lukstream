import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../../api'
import Table from '../../components/Table'
import Badge from '../../components/Badge'
import Pagination from '../../components/Pagination'

export default function SellerConversions() {
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 25

  const { data, isLoading } = useQuery({
    queryKey: ['seller-conversions', page],
    queryFn: () => api.get(`/seller/conversions?page=${page}&limit=${PAGE_SIZE}`).then(r => r.data)
  })

  const conversions = data?.conversions || data || []
  const total = data?.total ?? conversions.length
  const totalPages = Math.ceil(total / PAGE_SIZE)

  const columns = [
    { key: 'orderId', label: 'Order ID', render: v => <span className="td-mono">{v || '—'}</span> },
    { key: 'productTitle', label: 'Product', render: (v, row) => v || row.product?.title || '—' },
    { key: 'publisherName', label: 'Publisher', render: (v, row) => v || row.publisher?.name || '—' },
    { key: 'saleAmount', label: 'Sale Amount', render: v => v != null ? `$${Number(v).toFixed(2)}` : '—' },
    { key: 'commission', label: 'Commission', render: v => v != null ? `$${Number(v).toFixed(2)}` : '—' },
    { key: 'status', label: 'Status', render: v => <Badge status={v || 'PENDING'} /> },
    { key: 'createdAt', label: 'Date', render: v => v ? new Date(v).toLocaleDateString() : '—' },
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Conversions</h1>
          <p className="page-subtitle">{total.toLocaleString()} total</p>
        </div>
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading conversions…</div>
      ) : (
        <div className="card">
          <Table columns={columns} data={conversions} />
          <Pagination page={page} totalPages={totalPages} total={total} pageSize={PAGE_SIZE} onChange={setPage} />
        </div>
      )}
    </div>
  )
}
