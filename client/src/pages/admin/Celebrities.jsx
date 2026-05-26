import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api'
import Modal from '../../components/Modal'
import Badge from '../../components/Badge'
import { useToast } from '../../components/Toast'

const AVATAR_COLORS = [
  '#C84B31', '#2563EB', '#7C3AED', '#059669', '#D97706', '#DB2777', '#0891B2', '#65A30D'
]

function getColor(name) {
  const idx = (name || 'A').charCodeAt(0) % AVATAR_COLORS.length
  return AVATAR_COLORS[idx]
}

function getInitials(name) {
  if (!name) return '?'
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

function AddCelebrityModal({ onClose }) {
  const toast = useToast()
  const qc = useQueryClient()
  const [form, setForm] = useState({ name: '', category: '', bio: '' })

  const mutation = useMutation({
    mutationFn: (data) => api.post('/admin/celebrities', data),
    onSuccess: () => {
      qc.invalidateQueries(['celebrities'])
      toast('Celebrity added', 'success')
      onClose()
    },
    onError: (err) => toast(err.response?.data?.message || 'Failed to add celebrity', 'error')
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <Modal title="Add Celebrity" onClose={onClose} footer={
      <>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>
          {mutation.isPending ? 'Adding…' : 'Add Celebrity'}
        </button>
      </>
    }>
      <div className="form-group">
        <label>Full Name</label>
        <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Emma Roberts" />
      </div>
      <div className="form-group">
        <label>Category</label>
        <select className="form-control" value={form.category} onChange={e => set('category', e.target.value)}>
          <option value="">Select category…</option>
          <option value="Fashion">Fashion</option>
          <option value="Beauty">Beauty</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Sports">Sports</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Music">Music</option>
        </select>
      </div>
      <div className="form-group">
        <label>Bio (optional)</label>
        <textarea className="form-control" rows={3} value={form.bio} onChange={e => set('bio', e.target.value)} placeholder="Short bio…" style={{ resize: 'vertical' }} />
      </div>
    </Modal>
  )
}

export default function Celebrities() {
  const [showAdd, setShowAdd] = useState(false)
  const [search, setSearch] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['celebrities'],
    queryFn: () => api.get('/admin/celebrities').then(r => r.data)
  })

  const celebrities = (data?.celebrities || data || []).filter(c =>
    !search || c.name?.toLowerCase().includes(search.toLowerCase()) || c.category?.toLowerCase().includes(search.toLowerCase())
  )

  if (isLoading) return <div className="loading-state"><div className="spinner" />Loading celebrities…</div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Celebrities</h1>
          <p className="page-subtitle">{celebrities.length} celebrities</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ Add Celebrity</button>
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search celebrities…" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="cards-grid">
        {celebrities.map(c => (
          <div key={c.id} className="celebrity-card">
            <div className="celebrity-avatar" style={{ background: getColor(c.name) }}>
              {getInitials(c.name)}
            </div>
            <div className="celebrity-name">{c.name}</div>
            {c.category && <div className="celebrity-category">{c.category}</div>}
            <div className="celebrity-meta">{c.lookCount ?? c.look_count ?? 0} looks</div>
            <Badge status={c.status || 'ACTIVE'} />
          </div>
        ))}

        {celebrities.length === 0 && (
          <div className="empty-state" style={{ gridColumn: '1/-1' }}>
            <h3>No celebrities yet</h3>
            <p>Add your first celebrity to get started.</p>
          </div>
        )}
      </div>

      {showAdd && <AddCelebrityModal onClose={() => setShowAdd(false)} />}
    </div>
  )
}
