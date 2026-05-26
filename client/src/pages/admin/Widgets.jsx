import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import Badge from '../../components/Badge'
import { useToast } from '../../components/Toast'

function NewWidgetModal({ onClose }) {
  const toast = useToast()
  const qc = useQueryClient()
  const [form, setForm] = useState({ name: '', publisherId: '', theme: 'light', layout: 'grid', streamId: '' })

  const { data: publishersData } = useQuery({
    queryKey: ['publishers'],
    queryFn: () => api.get('/admin/publishers').then(r => r.data)
  })

  const { data: streamsData } = useQuery({
    queryKey: ['streams'],
    queryFn: () => api.get('/admin/streams').then(r => r.data)
  })

  const publishers = publishersData?.publishers || publishersData || []
  const streams = streamsData?.streams || streamsData || []

  const mutation = useMutation({
    mutationFn: (data) => api.post('/admin/widgets', data),
    onSuccess: () => {
      qc.invalidateQueries(['widgets'])
      toast('Widget created', 'success')
      onClose()
    },
    onError: (err) => toast(err.response?.data?.message || 'Failed to create widget', 'error')
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <Modal title="New Widget" onClose={onClose} footer={
      <>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>
          {mutation.isPending ? 'Creating…' : 'Create Widget'}
        </button>
      </>
    }>
      <div className="form-group">
        <label>Widget Name</label>
        <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Homepage Feed" />
      </div>
      <div className="form-group">
        <label>Publisher</label>
        <select className="form-control" value={form.publisherId} onChange={e => set('publisherId', e.target.value)}>
          <option value="">Select publisher…</option>
          {publishers.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Stream</label>
        <select className="form-control" value={form.streamId} onChange={e => set('streamId', e.target.value)}>
          <option value="">Select stream…</option>
          {streams.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Theme</label>
          <select className="form-control" value={form.theme} onChange={e => set('theme', e.target.value)}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="auto">Auto</option>
          </select>
        </div>
        <div className="form-group">
          <label>Layout</label>
          <select className="form-control" value={form.layout} onChange={e => set('layout', e.target.value)}>
            <option value="grid">Grid</option>
            <option value="carousel">Carousel</option>
            <option value="list">List</option>
          </select>
        </div>
      </div>
    </Modal>
  )
}

function EmbedModal({ widget, onClose }) {
  const siteKey = widget.siteKey || widget.site_key || widget.id
  const embedCode = `<script src="https://cdn.lukstream.com/widget.js" data-site-key="${siteKey}" data-theme="${widget.theme || 'light'}" data-layout="${widget.layout || 'grid'}" async></script>`

  return (
    <Modal title="Embed Code" onClose={onClose} footer={
      <button className="btn btn-secondary" onClick={onClose}>Close</button>
    }>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>
        Copy and paste this snippet into your site's HTML where you want the widget to appear.
      </p>
      <div className="code-block">{embedCode}</div>
      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button className="btn btn-secondary btn-sm" onClick={() => { navigator.clipboard.writeText(embedCode); }}>
          Copy to Clipboard
        </button>
      </div>
    </Modal>
  )
}

export default function Widgets() {
  const [showNew, setShowNew] = useState(false)
  const [embedWidget, setEmbedWidget] = useState(null)
  const [search, setSearch] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['widgets'],
    queryFn: () => api.get('/admin/widgets').then(r => r.data)
  })

  const widgets = (data?.widgets || data || []).filter(w =>
    !search || w.name?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'siteKey', label: 'Site Key', render: (v, row) => <span className="td-mono">{v || row.site_key || '—'}</span> },
    { key: 'publisherName', label: 'Publisher', render: (v, row) => v || row.publisher?.name || '—' },
    { key: 'theme', label: 'Theme', render: v => v ? v.charAt(0).toUpperCase() + v.slice(1) : '—' },
    { key: 'layout', label: 'Layout', render: v => v ? v.charAt(0).toUpperCase() + v.slice(1) : '—' },
    { key: 'status', label: 'Status', render: v => <Badge status={v || 'ACTIVE'} /> },
    {
      key: 'actions', label: '', sortable: false, render: (_, row) => (
        <button className="btn btn-sm btn-secondary" onClick={e => { e.stopPropagation(); setEmbedWidget(row) }}>
          &lt;/&gt; Embed
        </button>
      )
    }
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Widgets</h1>
          <p className="page-subtitle">{widgets.length} widgets</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowNew(true)}>+ New Widget</button>
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search widgets…" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading widgets…</div>
      ) : (
        <Table columns={columns} data={widgets} onRowClick={setEmbedWidget} />
      )}

      {showNew && <NewWidgetModal onClose={() => setShowNew(false)} />}
      {embedWidget && <EmbedModal widget={embedWidget} onClose={() => setEmbedWidget(null)} />}
    </div>
  )
}
