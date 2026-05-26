import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import Badge from '../../components/Badge'
import { useToast } from '../../components/Toast'

function AddMerchantModal({ onClose }) {
  const toast = useToast()
  const qc = useQueryClient()
  const [form, setForm] = useState({ name: '', platform: '', provider: '', feedUrl: '' })

  const mutation = useMutation({
    mutationFn: (data) => api.post('/admin/merchants', data),
    onSuccess: () => {
      qc.invalidateQueries(['merchants'])
      toast('Merchant added', 'success')
      onClose()
    },
    onError: (err) => toast(err.response?.data?.message || 'Failed to add merchant', 'error')
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <Modal title="Add Merchant" onClose={onClose} footer={
      <>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>
          {mutation.isPending ? 'Adding…' : 'Add Merchant'}
        </button>
      </>
    }>
      <div className="form-group">
        <label>Merchant Name</label>
        <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Nike Official" />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Platform</label>
          <select className="form-control" value={form.platform} onChange={e => set('platform', e.target.value)}>
            <option value="">Select…</option>
            <option value="shopify">Shopify</option>
            <option value="woocommerce">WooCommerce</option>
            <option value="magento">Magento</option>
            <option value="custom">Custom</option>
          </select>
        </div>
        <div className="form-group">
          <label>Affiliate Provider</label>
          <select className="form-control" value={form.provider} onChange={e => set('provider', e.target.value)}>
            <option value="">Select…</option>
            <option value="cj">CJ Affiliate</option>
            <option value="impact">Impact</option>
            <option value="shareasale">ShareASale</option>
            <option value="rakuten">Rakuten</option>
            <option value="direct">Direct</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>Product Feed URL</label>
        <input className="form-control" value={form.feedUrl} onChange={e => set('feedUrl', e.target.value)} placeholder="https://…/feed.xml" />
      </div>
    </Modal>
  )
}

export default function Merchants() {
  const [showAdd, setShowAdd] = useState(false)
  const [search, setSearch] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['merchants'],
    queryFn: () => api.get('/admin/merchants').then(r => r.data)
  })

  const merchants = (data?.merchants || data || []).filter(m =>
    !search || m.name?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'platform', label: 'Platform', render: v => v ? v.charAt(0).toUpperCase() + v.slice(1) : '—' },
    { key: 'provider', label: 'Provider', render: v => v ? v.toUpperCase() : '—' },
    { key: 'productCount', label: 'Products', render: (v, row) => v ?? row.product_count ?? 0 },
    { key: 'status', label: 'Status', render: v => <Badge status={v || 'ACTIVE'} /> },
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Merchants</h1>
          <p className="page-subtitle">{merchants.length} merchants</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ Add Merchant</button>
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search merchants…" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading merchants…</div>
      ) : (
        <Table columns={columns} data={merchants} />
      )}

      {showAdd && <AddMerchantModal onClose={() => setShowAdd(false)} />}
    </div>
  )
}
