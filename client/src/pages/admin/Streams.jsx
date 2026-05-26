import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import Badge from '../../components/Badge'
import { useToast } from '../../components/Toast'

function CreateStreamModal({ onClose }) {
  const toast = useToast()
  const qc = useQueryClient()
  const [form, setForm] = useState({ name: '', description: '' })

  const mutation = useMutation({
    mutationFn: (data) => api.post('/admin/streams', data),
    onSuccess: () => {
      qc.invalidateQueries(['streams'])
      toast('Stream created', 'success')
      onClose()
    },
    onError: (err) => toast(err.response?.data?.message || 'Failed to create stream', 'error')
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <Modal title="Create Stream" onClose={onClose} footer={
      <>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>
          {mutation.isPending ? 'Creating…' : 'Create Stream'}
        </button>
      </>
    }>
      <div className="form-group">
        <label>Stream Name</label>
        <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Summer Looks 2025" />
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea className="form-control" rows={3} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Curated summer fashion…" style={{ resize: 'vertical' }} />
      </div>
    </Modal>
  )
}

export default function Streams() {
  const [showCreate, setShowCreate] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['streams'],
    queryFn: () => api.get('/admin/streams').then(r => r.data)
  })

  const streams = data?.streams || data || []

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'celebrityCount', label: 'Celebrities', render: (v, row) => v ?? row.celebrity_count ?? 0 },
    { key: 'productCount', label: 'Products', render: (v, row) => v ?? row.product_count ?? 0 },
    { key: 'status', label: 'Status', render: v => <Badge status={v || 'ACTIVE'} /> },
    { key: 'createdAt', label: 'Created', render: v => v ? new Date(v).toLocaleDateString() : '—' },
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Streams</h1>
          <p className="page-subtitle">{streams.length} streams</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>+ Create Stream</button>
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading streams…</div>
      ) : (
        <Table columns={columns} data={streams} />
      )}

      {showCreate && <CreateStreamModal onClose={() => setShowCreate(false)} />}
    </div>
  )
}
