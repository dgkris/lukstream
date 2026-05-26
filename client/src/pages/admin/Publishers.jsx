import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import Badge from '../../components/Badge'
import { useToast } from '../../components/Toast'

function InviteModal({ onClose }) {
  const toast = useToast()
  const qc = useQueryClient()
  const [form, setForm] = useState({ name: '', domain: '', email: '', revShare: '70' })

  const mutation = useMutation({
    mutationFn: (data) => api.post('/admin/publishers', data),
    onSuccess: () => {
      qc.invalidateQueries(['publishers'])
      toast('Publisher invited successfully', 'success')
      onClose()
    },
    onError: (err) => toast(err.response?.data?.message || 'Failed to invite publisher', 'error')
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <Modal title="Invite Publisher" onClose={onClose} footer={
      <>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>
          {mutation.isPending ? 'Sending…' : 'Send Invite'}
        </button>
      </>
    }>
      <div className="form-group">
        <label>Publisher Name</label>
        <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Acme Media" />
      </div>
      <div className="form-group">
        <label>Domain</label>
        <input className="form-control" value={form.domain} onChange={e => set('domain', e.target.value)} placeholder="acmemedia.com" />
      </div>
      <div className="form-group">
        <label>Contact Email</label>
        <input className="form-control" type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="contact@acmemedia.com" />
      </div>
      <div className="form-group">
        <label>Revenue Share (%)</label>
        <input className="form-control" type="number" min="0" max="100" value={form.revShare} onChange={e => set('revShare', e.target.value)} />
      </div>
    </Modal>
  )
}

function EditModal({ publisher, onClose }) {
  const toast = useToast()
  const qc = useQueryClient()
  const [form, setForm] = useState({
    name: publisher.name || '',
    domain: publisher.domain || '',
    revShare: publisher.revShare || publisher.rev_share || 70
  })

  const mutation = useMutation({
    mutationFn: (data) => api.patch(`/admin/publishers/${publisher.id}`, data),
    onSuccess: () => {
      qc.invalidateQueries(['publishers'])
      toast('Publisher updated', 'success')
      onClose()
    },
    onError: (err) => toast(err.response?.data?.message || 'Failed to update', 'error')
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <Modal title="Edit Publisher" onClose={onClose} footer={
      <>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>
          {mutation.isPending ? 'Saving…' : 'Save Changes'}
        </button>
      </>
    }>
      <div className="form-group">
        <label>Publisher Name</label>
        <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} />
      </div>
      <div className="form-group">
        <label>Domain</label>
        <input className="form-control" value={form.domain} onChange={e => set('domain', e.target.value)} />
      </div>
      <div className="form-group">
        <label>Revenue Share (%)</label>
        <input className="form-control" type="number" min="0" max="100" value={form.revShare} onChange={e => set('revShare', e.target.value)} />
      </div>
    </Modal>
  )
}

export default function Publishers() {
  const [search, setSearch] = useState('')
  const [showInvite, setShowInvite] = useState(false)
  const [editPub, setEditPub] = useState(null)
  const toast = useToast()
  const qc = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['publishers'],
    queryFn: () => api.get('/admin/publishers').then(r => r.data)
  })

  const pauseMutation = useMutation({
    mutationFn: (id) => api.post(`/admin/publishers/${id}/pause`),
    onSuccess: () => { qc.invalidateQueries(['publishers']); toast('Publisher paused', 'success') },
    onError: () => toast('Failed to pause', 'error')
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/admin/publishers/${id}`),
    onSuccess: () => { qc.invalidateQueries(['publishers']); toast('Publisher deleted', 'success') },
    onError: () => toast('Failed to delete', 'error')
  })

  const publishers = (data?.publishers || data || []).filter(p =>
    !search || p.name?.toLowerCase().includes(search.toLowerCase()) || p.domain?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'domain', label: 'Domain', render: v => <span className="td-mono">{v || '—'}</span> },
    { key: 'status', label: 'Status', render: v => <Badge status={v || 'ACTIVE'} /> },
    { key: 'widgetCount', label: 'Widgets', render: (v, row) => v ?? row.widget_count ?? 0 },
    { key: 'revShare', label: 'Rev Share', render: (v, row) => `${v ?? row.rev_share ?? 70}%` },
    { key: 'createdAt', label: 'Joined', render: v => v ? new Date(v).toLocaleDateString() : '—' },
    {
      key: 'actions', label: '', sortable: false, render: (_, row) => (
        <div className="row-actions">
          <button className="btn btn-sm btn-secondary" onClick={e => { e.stopPropagation(); setEditPub(row) }}>Edit</button>
          <button className="btn btn-sm btn-secondary" onClick={e => { e.stopPropagation(); pauseMutation.mutate(row.id) }}>Pause</button>
          <button className="btn btn-sm btn-danger" onClick={e => { e.stopPropagation(); if (confirm('Delete publisher?')) deleteMutation.mutate(row.id) }}>Delete</button>
        </div>
      )
    }
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Publishers</h1>
          <p className="page-subtitle">{publishers.length} publishers</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowInvite(true)}>+ Invite Publisher</button>
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search by name or domain…" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading publishers…</div>
      ) : (
        <Table columns={columns} data={publishers} />
      )}

      {showInvite && <InviteModal onClose={() => setShowInvite(false)} />}
      {editPub && <EditModal publisher={editPub} onClose={() => setEditPub(null)} />}
    </div>
  )
}
