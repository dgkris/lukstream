import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import Badge from '../../components/Badge'
import { useToast } from '../../components/Toast'

function InviteSellerModal({ onClose }) {
  const toast = useToast()
  const qc = useQueryClient()
  const [form, setForm] = useState({ name: '', email: '', type: 'BRAND', commissionRate: '10' })

  const mutation = useMutation({
    mutationFn: (data) => api.post('/admin/sellers', data),
    onSuccess: () => {
      qc.invalidateQueries(['sellers'])
      toast('Seller invited', 'success')
      onClose()
    },
    onError: (err) => toast(err.response?.data?.message || 'Failed to invite seller', 'error')
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <Modal title="Invite Seller" onClose={onClose} footer={
      <>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>
          {mutation.isPending ? 'Sending…' : 'Send Invite'}
        </button>
      </>
    }>
      <div className="form-group">
        <label>Seller / Brand Name</label>
        <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Brand Co." />
      </div>
      <div className="form-group">
        <label>Contact Email</label>
        <input className="form-control" type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="contact@brand.com" />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Type</label>
          <select className="form-control" value={form.type} onChange={e => set('type', e.target.value)}>
            <option value="BRAND">Brand</option>
            <option value="RETAILER">Retailer</option>
            <option value="MARKETPLACE">Marketplace</option>
          </select>
        </div>
        <div className="form-group">
          <label>Commission Rate (%)</label>
          <input className="form-control" type="number" min="0" max="100" value={form.commissionRate} onChange={e => set('commissionRate', e.target.value)} />
        </div>
      </div>
    </Modal>
  )
}

export default function Sellers() {
  const [showInvite, setShowInvite] = useState(false)
  const [search, setSearch] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['sellers'],
    queryFn: () => api.get('/admin/sellers').then(r => r.data)
  })

  const sellers = (data?.sellers || data || []).filter(s =>
    !search || s.name?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'type', label: 'Type', render: v => v || '—' },
    { key: 'productCount', label: 'Products', render: (v, row) => v ?? row.product_count ?? 0 },
    { key: 'commissionRate', label: 'Commission', render: (v, row) => `${v ?? row.commission_rate ?? 10}%` },
    { key: 'status', label: 'Status', render: v => <Badge status={v || 'ACTIVE'} /> },
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Sellers</h1>
          <p className="page-subtitle">{sellers.length} sellers</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowInvite(true)}>+ Invite Seller</button>
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search sellers…" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading sellers…</div>
      ) : (
        <Table columns={columns} data={sellers} />
      )}

      {showInvite && <InviteSellerModal onClose={() => setShowInvite(false)} />}
    </div>
  )
}
