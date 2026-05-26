import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import Badge from '../../components/Badge'
import { useToast } from '../../components/Toast'

function AddProductModal({ onClose }) {
  const toast = useToast()
  const qc = useQueryClient()
  const [form, setForm] = useState({ title: '', brand: '', price: '', url: '', sellerId: '' })

  const { data: sellersData } = useQuery({
    queryKey: ['sellers'],
    queryFn: () => api.get('/admin/sellers').then(r => r.data)
  })
  const sellers = sellersData?.sellers || sellersData || []

  const mutation = useMutation({
    mutationFn: (data) => api.post('/admin/products', data),
    onSuccess: () => {
      qc.invalidateQueries(['products'])
      toast('Product added', 'success')
      onClose()
    },
    onError: (err) => toast(err.response?.data?.message || 'Failed to add product', 'error')
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <Modal title="Add Product" onClose={onClose} footer={
      <>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>
          {mutation.isPending ? 'Adding…' : 'Add Product'}
        </button>
      </>
    }>
      <div className="form-group">
        <label>Product Title</label>
        <input className="form-control" value={form.title} onChange={e => set('title', e.target.value)} placeholder="Classic White Sneakers" />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Brand</label>
          <input className="form-control" value={form.brand} onChange={e => set('brand', e.target.value)} placeholder="Nike" />
        </div>
        <div className="form-group">
          <label>Price ($)</label>
          <input className="form-control" type="number" step="0.01" value={form.price} onChange={e => set('price', e.target.value)} placeholder="89.99" />
        </div>
      </div>
      <div className="form-group">
        <label>Seller</label>
        <select className="form-control" value={form.sellerId} onChange={e => set('sellerId', e.target.value)}>
          <option value="">Select seller…</option>
          {sellers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Product URL</label>
        <input className="form-control" value={form.url} onChange={e => set('url', e.target.value)} placeholder="https://…" />
      </div>
    </Modal>
  )
}

export default function Products() {
  const [showAdd, setShowAdd] = useState(false)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [approvalFilter, setApprovalFilter] = useState('')
  const [page, setPage] = useState(1)
  const toast = useToast()
  const qc = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['products', page, statusFilter, approvalFilter],
    queryFn: () => api.get(`/admin/products?page=${page}&status=${statusFilter}&approval=${approvalFilter}`).then(r => r.data)
  })

  const approveMutation = useMutation({
    mutationFn: (id) => api.post(`/admin/products/${id}/approve`),
    onSuccess: () => { qc.invalidateQueries(['products']); toast('Product approved', 'success') },
    onError: () => toast('Failed to approve', 'error')
  })

  const rejectMutation = useMutation({
    mutationFn: (id) => api.post(`/admin/products/${id}/reject`),
    onSuccess: () => { qc.invalidateQueries(['products']); toast('Product rejected', 'success') },
    onError: () => toast('Failed to reject', 'error')
  })

  const allProducts = data?.products || data || []
  const products = allProducts.filter(p =>
    !search || p.title?.toLowerCase().includes(search.toLowerCase()) || p.brand?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'brand', label: 'Brand', render: v => v || '—' },
    { key: 'sellerName', label: 'Seller', render: (v, row) => v || row.seller?.name || '—' },
    { key: 'price', label: 'Price', render: v => v != null ? `$${Number(v).toFixed(2)}` : '—' },
    { key: 'status', label: 'Status', render: v => <Badge status={v || 'ACTIVE'} /> },
    { key: 'approval', label: 'Approval', render: v => <Badge status={v || 'PENDING'} text={v || 'PENDING'} /> },
    { key: 'healthStatus', label: 'Health', render: v => v ? <Badge status={v} /> : '—' },
    {
      key: 'actions', label: '', sortable: false, render: (_, row) => (
        <div className="row-actions">
          {row.approval !== 'APPROVED' && (
            <button className="btn btn-sm btn-secondary" style={{ color: 'var(--green)' }} onClick={e => { e.stopPropagation(); approveMutation.mutate(row.id) }}>Approve</button>
          )}
          {row.approval !== 'REJECTED' && (
            <button className="btn btn-sm btn-danger" onClick={e => { e.stopPropagation(); rejectMutation.mutate(row.id) }}>Reject</button>
          )}
        </div>
      )
    }
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">{data?.total ?? products.length} products</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ Add Product</button>
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="form-control" style={{ width: 140 }} value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1) }}>
          <option value="">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
          <option value="PAUSED">Paused</option>
        </select>
        <select className="form-control" style={{ width: 160 }} value={approvalFilter} onChange={e => { setApprovalFilter(e.target.value); setPage(1) }}>
          <option value="">All Approvals</option>
          <option value="APPROVED">Approved</option>
          <option value="PENDING">Pending</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading products…</div>
      ) : (
        <Table columns={columns} data={products} />
      )}

      {showAdd && <AddProductModal onClose={() => setShowAdd(false)} />}
    </div>
  )
}
