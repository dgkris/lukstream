import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api'
import Badge from '../../components/Badge'
import { useToast } from '../../components/Toast'

const PROVIDER_COLORS = {
  cj: '#0066CC',
  impact: '#FF6B00',
  shareasale: '#00A86B',
  rakuten: '#BF0000',
  awin: '#8B0000',
  direct: '#6B6864',
}

export default function Affiliates() {
  const toast = useToast()
  const qc = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['affiliates'],
    queryFn: () => api.get('/admin/affiliates').then(r => r.data)
  })

  const syncMutation = useMutation({
    mutationFn: (id) => api.post(`/admin/affiliates/${id}/test-sync`),
    onSuccess: (_, id) => {
      qc.invalidateQueries(['affiliates'])
      toast('Sync test started', 'success')
    },
    onError: () => toast('Sync test failed', 'error')
  })

  const affiliates = data?.affiliates || data || []

  if (isLoading) return <div className="loading-state"><div className="spinner" />Loading affiliates…</div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Affiliates</h1>
          <p className="page-subtitle">Affiliate network integrations</p>
        </div>
      </div>

      <div className="cards-grid">
        {affiliates.map(aff => {
          const color = PROVIDER_COLORS[aff.provider?.toLowerCase() || aff.name?.toLowerCase()] || 'var(--accent)'
          return (
            <div key={aff.id} className="affiliate-card">
              <div className="affiliate-card-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 8,
                    background: color, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 16
                  }}>
                    {(aff.name || aff.provider || 'A')[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="affiliate-name">{aff.name || aff.provider}</div>
                    <div className="affiliate-platform">{aff.platform || aff.provider}</div>
                  </div>
                </div>
                <Badge status={aff.status || 'ACTIVE'} />
              </div>

              <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Merchants</div>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{aff.merchantCount ?? aff.merchant_count ?? 0}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Products</div>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{aff.productCount ?? aff.product_count ?? 0}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Last Sync</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                    {aff.lastSync || aff.last_sync ? new Date(aff.lastSync || aff.last_sync).toLocaleString() : 'Never'}
                  </div>
                </div>
              </div>

              <button
                className="btn btn-secondary btn-sm"
                onClick={() => syncMutation.mutate(aff.id)}
                disabled={syncMutation.isPending}
              >
                {syncMutation.isPending ? 'Testing…' : '↺ Test Sync'}
              </button>
            </div>
          )
        })}

        {affiliates.length === 0 && (
          <div className="empty-state" style={{ gridColumn: '1/-1' }}>
            <h3>No affiliates configured</h3>
            <p>Configure affiliate network integrations in settings.</p>
          </div>
        )}
      </div>
    </div>
  )
}
