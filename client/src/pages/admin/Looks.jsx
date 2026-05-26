import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api'
import Modal from '../../components/Modal'
import Badge from '../../components/Badge'
import { useToast } from '../../components/Toast'

function NewLookModal({ onClose }) {
  const toast = useToast()
  const qc = useQueryClient()
  const [form, setForm] = useState({ title: '', celebrityId: '', productIds: [], claim: '' })

  const { data: celebData } = useQuery({
    queryKey: ['celebrities'],
    queryFn: () => api.get('/admin/celebrities').then(r => r.data)
  })

  const { data: prodData } = useQuery({
    queryKey: ['products-all'],
    queryFn: () => api.get('/admin/products?limit=100').then(r => r.data)
  })

  const celebrities = celebData?.celebrities || celebData || []
  const products = prodData?.products || prodData || []

  const mutation = useMutation({
    mutationFn: (data) => api.post('/admin/looks', data),
    onSuccess: () => {
      qc.invalidateQueries(['looks'])
      toast('Look created', 'success')
      onClose()
    },
    onError: (err) => toast(err.response?.data?.message || 'Failed to create look', 'error')
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const toggleProduct = (id) => {
    setForm(f => ({
      ...f,
      productIds: f.productIds.includes(id)
        ? f.productIds.filter(x => x !== id)
        : [...f.productIds, id]
    }))
  }

  return (
    <Modal title="New Look" onClose={onClose} footer={
      <>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>
          {mutation.isPending ? 'Creating…' : 'Create Look'}
        </button>
      </>
    }>
      <div className="form-group">
        <label>Look Title</label>
        <input className="form-control" value={form.title} onChange={e => set('title', e.target.value)} placeholder="Summer Street Style" />
      </div>
      <div className="form-group">
        <label>Celebrity</label>
        <select className="form-control" value={form.celebrityId} onChange={e => set('celebrityId', e.target.value)}>
          <option value="">Select celebrity…</option>
          {celebrities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Claim (optional)</label>
        <input className="form-control" value={form.claim} onChange={e => set('claim', e.target.value)} placeholder="As seen on…" />
      </div>
      <div className="form-group">
        <label>Products ({form.productIds.length} selected)</label>
        <div style={{ maxHeight: 160, overflowY: 'auto', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 8 }}>
          {products.slice(0, 50).map(p => (
            <label key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', cursor: 'pointer', fontSize: 13 }}>
              <input type="checkbox" checked={form.productIds.includes(p.id)} onChange={() => toggleProduct(p.id)} />
              {p.title || p.name}
              {p.brand && <span style={{ color: 'var(--text-faint)', fontSize: 11 }}>· {p.brand}</span>}
            </label>
          ))}
          {products.length === 0 && <p style={{ color: 'var(--text-faint)', fontSize: 13 }}>No products available</p>}
        </div>
      </div>
    </Modal>
  )
}

export default function Looks() {
  const [showNew, setShowNew] = useState(false)
  const [search, setSearch] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['looks'],
    queryFn: () => api.get('/admin/looks').then(r => r.data)
  })

  const looks = (data?.looks || data || []).filter(l =>
    !search || l.title?.toLowerCase().includes(search.toLowerCase()) || l.celebrityName?.toLowerCase().includes(search.toLowerCase())
  )

  if (isLoading) return <div className="loading-state"><div className="spinner" />Loading looks…</div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Looks</h1>
          <p className="page-subtitle">{looks.length} looks</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowNew(true)}>+ New Look</button>
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search looks…" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="cards-grid">
        {looks.map(look => (
          <div key={look.id} className="look-card">
            <div className="look-card-body">
              <div className="look-card-meta">
                <span className="look-card-celeb">{look.celebrityName || look.celebrity?.name || 'Unknown'}</span>
              </div>
              <div className="look-card-title">{look.title || 'Untitled Look'}</div>
              {look.claim && <div style={{ fontSize: 12, color: 'var(--text-muted)', fontStyle: 'italic' }}>"{look.claim}"</div>}
              <div className="look-card-footer">
                <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>
                  {look.productCount ?? look.product_count ?? 0} products
                </span>
                <Badge status={look.status || 'ACTIVE'} />
              </div>
            </div>
          </div>
        ))}

        {looks.length === 0 && (
          <div className="empty-state" style={{ gridColumn: '1/-1' }}>
            <h3>No looks yet</h3>
            <p>Create your first celebrity look to get started.</p>
          </div>
        )}
      </div>

      {showNew && <NewLookModal onClose={() => setShowNew(false)} />}
    </div>
  )
}
