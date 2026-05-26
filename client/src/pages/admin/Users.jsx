import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import Badge from '../../components/Badge'
import { useToast } from '../../components/Toast'

function InviteUserModal({ onClose }) {
  const toast = useToast()
  const qc = useQueryClient()
  const [form, setForm] = useState({ name: '', email: '', role: 'EDITOR', publisherId: '', sellerId: '' })

  const { data: publishersData } = useQuery({
    queryKey: ['publishers'],
    queryFn: () => api.get('/admin/publishers').then(r => r.data)
  })

  const { data: sellersData } = useQuery({
    queryKey: ['sellers'],
    queryFn: () => api.get('/admin/sellers').then(r => r.data)
  })

  const publishers = publishersData?.publishers || publishersData || []
  const sellers = sellersData?.sellers || sellersData || []

  const mutation = useMutation({
    mutationFn: (data) => api.post('/admin/users/invite', data),
    onSuccess: () => {
      qc.invalidateQueries(['users'])
      toast('Invite sent', 'success')
      onClose()
    },
    onError: (err) => toast(err.response?.data?.message || 'Failed to send invite', 'error')
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <Modal title="Invite User" onClose={onClose} footer={
      <>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>
          {mutation.isPending ? 'Sending…' : 'Send Invite'}
        </button>
      </>
    }>
      <div className="form-group">
        <label>Full Name</label>
        <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Jane Smith" />
      </div>
      <div className="form-group">
        <label>Email Address</label>
        <input className="form-control" type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="jane@example.com" />
      </div>
      <div className="form-group">
        <label>Role</label>
        <select className="form-control" value={form.role} onChange={e => set('role', e.target.value)}>
          <option value="SUPER_ADMIN">Super Admin</option>
          <option value="EDITOR">Editor</option>
          <option value="ANALYST">Analyst</option>
          <option value="PUBLISHER_ADMIN">Publisher Admin</option>
          <option value="SELLER_ADMIN">Seller Admin</option>
        </select>
      </div>
      {form.role === 'PUBLISHER_ADMIN' && (
        <div className="form-group">
          <label>Publisher</label>
          <select className="form-control" value={form.publisherId} onChange={e => set('publisherId', e.target.value)}>
            <option value="">Select publisher…</option>
            {publishers.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
      )}
      {form.role === 'SELLER_ADMIN' && (
        <div className="form-group">
          <label>Seller</label>
          <select className="form-control" value={form.sellerId} onChange={e => set('sellerId', e.target.value)}>
            <option value="">Select seller…</option>
            {sellers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
      )}
    </Modal>
  )
}

export default function Users() {
  const [showInvite, setShowInvite] = useState(false)
  const [search, setSearch] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: () => api.get('/admin/users').then(r => r.data)
  })

  const users = (data?.users || data || []).filter(u =>
    !search || u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email', render: v => <span className="td-mono">{v || '—'}</span> },
    { key: 'role', label: 'Role', render: v => v || '—' },
    { key: 'status', label: 'Status', render: v => <Badge status={v || 'ACTIVE'} /> },
    {
      key: 'lastLogin', label: 'Last Login',
      render: v => v ? new Date(v).toLocaleString() : 'Never'
    },
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">{users.length} users</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowInvite(true)}>+ Invite User</button>
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search by name or email…" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {isLoading ? (
        <div className="loading-state"><div className="spinner" />Loading users…</div>
      ) : (
        <Table columns={columns} data={users} />
      )}

      {showInvite && <InviteUserModal onClose={() => setShowInvite(false)} />}
    </div>
  )
}
