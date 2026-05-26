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
  const [form, setForm] = useState({ title: '', brand: '', price: '', url: '', description: '' })

  const mutation = useMutation({
    mutationFn: (data) => api.post('/seller/products', data),
    onSuccess: () => {
      qc.invalidateQueries(['seller-products'])
      toast('Product submitted for review', 'success')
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
          {mutation.isPending ? 'Submitting…' : 'Submit for Review'}
        </button>
      </>
    }>
      <div className="form-group">
        <label>Product Title</label>
        <input className="form-control" value={form.title} onChange={e => set('title', e.target.value)} placeholder="Casual Linen Shirt" />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Brand</label>
          <input className="form-control" value={form.brand} onChange={e => set('brand', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Price ($)</label>
          <input className="form-control" type="number" step="0.01" value={form.price} onChange={e => set('price', e.target.value)} />
        </div>
      </div>
      <div className="form-group">
        <label>Product URL</label>
        <input className="form-control" value={form.url} onChange={e => set('url', e.target.value)} placeholder="https://…" />
      </div>
      <div className="form-group">
        <label>Description (optional)</label>
        <textarea className="form-control" rows={3} value={form.description} onChange={e => set('description', e.target.value)} style={{ resize: 'vertical' }} />
      </div>
    </Modal>
  )
}

export default function SellerProducts() {
  const [showAdd, setShowAdd] = useState(false)
  const [search, setSearch] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['seller-products'],
    queryFn: () => api.get('/seller/products').then(r => r.data)
  })

  const products = (data?.products || data || []).filter(p =>
    !search || p.title?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'brand', label: 'Brand', render: v => v || '—' },
    { key: 'price', label: 'Price', render: v => v != null ? `$${Number(v).toFixed(2)}` : '—' },
    { key: 'status', label: 'Status', render: v => <Badge status={v || 'ACTIVE'} /> },
    { key: 'approval', label: 'Approval', render: v => <Badge status={v || 'PENDING'} text={v || 'PENDING'} /> },
    { key: 'createdAt', label: 'Submitted', render: v => v ? new Date(v).toLocaleDateString() : '—' },
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Products</h1>
          <p className="page-subtitle">{products.length} products</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ Add Product</button>
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)} />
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
