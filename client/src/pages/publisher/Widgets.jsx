import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../../api'
import Badge from '../../components/Badge'
import Modal from '../../components/Modal'

function EmbedModal({ widget, onClose }) {
  const siteKey = widget.siteKey || widget.site_key || widget.id
  const embedCode = `<script src="https://cdn.lukstream.com/widget.js" data-site-key="${siteKey}" data-theme="${widget.theme || 'light'}" data-layout="${widget.layout || 'grid'}" async></script>`
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(embedCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Modal title={`Embed: ${widget.name}`} onClose={onClose} footer={
      <button className="btn btn-secondary" onClick={onClose}>Close</button>
    }>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>
        Copy and paste this snippet into your site's HTML where you want the widget to appear.
      </p>
      <div className="code-block">{embedCode}</div>
      <div style={{ marginTop: 12 }}>
        <button className="btn btn-primary btn-sm" onClick={copy}>
          {copied ? '✓ Copied!' : 'Copy to Clipboard'}
        </button>
      </div>
      <div style={{ marginTop: 20, padding: 14, background: 'var(--surface-2)', borderRadius: 'var(--radius)' }}>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: 'var(--text-muted)' }}>WIDGET DETAILS</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 13 }}>
          <div><span style={{ color: 'var(--text-faint)' }}>Site Key</span><br /><span className="td-mono">{siteKey}</span></div>
          <div><span style={{ color: 'var(--text-faint)' }}>Theme</span><br />{widget.theme || 'light'}</div>
          <div><span style={{ color: 'var(--text-faint)' }}>Layout</span><br />{widget.layout || 'grid'}</div>
          <div><span style={{ color: 'var(--text-faint)' }}>Status</span><br /><Badge status={widget.status || 'ACTIVE'} /></div>
        </div>
      </div>
    </Modal>
  )
}

export default function PublisherWidgets() {
  const [embedWidget, setEmbedWidget] = useState(null)

  const { data, isLoading } = useQuery({
    queryKey: ['publisher-widgets'],
    queryFn: () => api.get('/publisher/widgets').then(r => r.data)
  })

  const widgets = data?.widgets || data || []

  if (isLoading) return <div className="loading-state"><div className="spinner" />Loading widgets…</div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Widgets</h1>
          <p className="page-subtitle">{widgets.length} widgets</p>
        </div>
      </div>

      <div className="cards-grid">
        {widgets.map(w => (
          <div key={w.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{w.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {w.theme} · {w.layout}
                  </div>
                </div>
                <Badge status={w.status || 'ACTIVE'} />
              </div>
            </div>
            <div style={{ padding: '14px 20px', background: 'var(--surface-2)' }}>
              <div style={{ fontSize: 11, color: 'var(--text-faint)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Site Key</div>
              <div className="td-mono" style={{ fontSize: 12 }}>{w.siteKey || w.site_key || w.id}</div>
            </div>
            <div style={{ padding: '12px 20px', display: 'flex', gap: 8 }}>
              <button className="btn btn-primary btn-sm" onClick={() => setEmbedWidget(w)}>
                &lt;/&gt; Get Embed Code
              </button>
            </div>
          </div>
        ))}

        {widgets.length === 0 && (
          <div className="empty-state" style={{ gridColumn: '1/-1' }}>
            <h3>No widgets yet</h3>
            <p>Contact your account manager to set up widgets.</p>
          </div>
        )}
      </div>

      {embedWidget && <EmbedModal widget={embedWidget} onClose={() => setEmbedWidget(null)} />}
    </div>
  )
}
