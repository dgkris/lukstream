import { useState, useEffect } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import api from '../../api'
import { useToast } from '../../components/Toast'

const SECTIONS = [
  {
    key: 'general',
    label: 'General',
    settings: [
      { key: 'platform_name', label: 'Platform Name', desc: 'Display name for the platform', type: 'text' },
      { key: 'support_email', label: 'Support Email', desc: 'Email for support inquiries', type: 'email' },
      { key: 'default_currency', label: 'Default Currency', desc: 'Currency used for all transactions', type: 'select', options: ['USD', 'EUR', 'GBP', 'INR'] },
    ]
  },
  {
    key: 'commissions',
    label: 'Commissions',
    settings: [
      { key: 'default_publisher_rev_share', label: 'Default Publisher Rev Share (%)', desc: 'Default revenue share for new publishers', type: 'number' },
      { key: 'default_seller_commission', label: 'Default Seller Commission (%)', desc: 'Default commission rate for new sellers', type: 'number' },
      { key: 'platform_fee', label: 'Platform Fee (%)', desc: 'Platform fee taken from each transaction', type: 'number' },
    ]
  },
  {
    key: 'notifications',
    label: 'Notifications',
    settings: [
      { key: 'notify_new_conversion', label: 'Notify on New Conversion', desc: 'Send email when a new conversion is recorded', type: 'boolean' },
      { key: 'notify_product_approval', label: 'Notify on Product Approval', desc: 'Send email to sellers when products are approved', type: 'boolean' },
      { key: 'notify_health_failures', label: 'Notify on Health Failures', desc: 'Send alert when product URLs become broken', type: 'boolean' },
    ]
  },
  {
    key: 'security',
    label: 'Security',
    settings: [
      { key: 'require_mfa', label: 'Require MFA', desc: 'Require multi-factor authentication for all admin users', type: 'boolean' },
      { key: 'session_timeout_hours', label: 'Session Timeout (hours)', desc: 'Auto-logout after inactivity', type: 'number' },
      { key: 'allowed_origins', label: 'Allowed Origins', desc: 'Comma-separated list of allowed CORS origins', type: 'text' },
    ]
  }
]

export default function Settings() {
  const toast = useToast()
  const [activeSection, setActiveSection] = useState('general')
  const [values, setValues] = useState({})
  const [dirty, setDirty] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: () => api.get('/admin/settings').then(r => r.data)
  })

  useEffect(() => {
    if (data) {
      const flat = {}
      if (Array.isArray(data)) {
        data.forEach(s => { flat[s.key] = s.value })
      } else if (data.settings) {
        data.settings.forEach(s => { flat[s.key] = s.value })
      } else {
        Object.assign(flat, data)
      }
      setValues(flat)
      setDirty(false)
    }
  }, [data])

  const mutation = useMutation({
    mutationFn: (batch) => api.post('/admin/settings/batch', { settings: batch }),
    onSuccess: () => {
      toast('Settings saved', 'success')
      setDirty(false)
    },
    onError: () => toast('Failed to save settings', 'error')
  })

  const set = (key, value) => {
    setValues(v => ({ ...v, [key]: value }))
    setDirty(true)
  }

  const handleSave = () => {
    const section = SECTIONS.find(s => s.key === activeSection)
    const batch = section.settings.map(s => ({ key: s.key, value: values[s.key] ?? '' }))
    mutation.mutate(batch)
  }

  const currentSection = SECTIONS.find(s => s.key === activeSection)

  if (isLoading) return <div className="loading-state"><div className="spinner" />Loading settings…</div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Platform configuration</p>
        </div>
        {dirty && (
          <button className="btn btn-primary" onClick={handleSave} disabled={mutation.isPending}>
            {mutation.isPending ? 'Saving…' : 'Save Changes'}
          </button>
        )}
      </div>

      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ width: 180, flexShrink: 0 }}>
          {SECTIONS.map(s => (
            <button
              key={s.key}
              onClick={() => setActiveSection(s.key)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                padding: '9px 14px',
                background: activeSection === s.key ? 'var(--accent-light)' : 'none',
                color: activeSection === s.key ? 'var(--accent)' : 'var(--text-muted)',
                border: 'none',
                borderRadius: 'var(--radius)',
                fontSize: 13,
                fontWeight: 500,
                cursor: 'pointer',
                marginBottom: 2,
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div style={{ flex: 1 }}>
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">{currentSection.label}</h2>
            </div>
            <div className="card-body">
              <div className="settings-section">
                {currentSection.settings.map(setting => (
                  <div key={setting.key} className="settings-row">
                    <div>
                      <div className="settings-key">{setting.label}</div>
                      <div className="settings-desc">{setting.desc}</div>
                    </div>
                    <div style={{ minWidth: 200 }}>
                      {setting.type === 'boolean' ? (
                        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={values[setting.key] === true || values[setting.key] === 'true' || values[setting.key] === '1'}
                            onChange={e => set(setting.key, e.target.checked)}
                            style={{ width: 16, height: 16 }}
                          />
                          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                            {values[setting.key] === true || values[setting.key] === 'true' ? 'Enabled' : 'Disabled'}
                          </span>
                        </label>
                      ) : setting.type === 'select' ? (
                        <select
                          className="form-control"
                          value={values[setting.key] || ''}
                          onChange={e => set(setting.key, e.target.value)}
                        >
                          {setting.options.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                      ) : (
                        <input
                          className="form-control"
                          type={setting.type}
                          value={values[setting.key] ?? ''}
                          onChange={e => set(setting.key, e.target.value)}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
