export default function Badge({ status, text }) {
  const label = text || status

  const classMap = {
    ACTIVE: 'badge-green',
    active: 'badge-green',
    APPROVED: 'badge-green',
    approved: 'badge-green',
    CONFIRMED: 'badge-green',
    confirmed: 'badge-green',
    LIVE: 'badge-green',
    live: 'badge-green',
    OK: 'badge-green',
    ok: 'badge-green',
    HEALTHY: 'badge-green',
    PENDING: 'badge-yellow',
    pending: 'badge-yellow',
    PAUSED: 'badge-yellow',
    paused: 'badge-yellow',
    REVIEW: 'badge-yellow',
    review: 'badge-yellow',
    INACTIVE: 'badge-gray',
    inactive: 'badge-gray',
    DRAFT: 'badge-gray',
    draft: 'badge-gray',
    REJECTED: 'badge-red',
    rejected: 'badge-red',
    FLAGGED: 'badge-red',
    flagged: 'badge-red',
    ERROR: 'badge-red',
    error: 'badge-red',
    FAILED: 'badge-red',
    failed: 'badge-red',
    BROKEN: 'badge-red',
  }

  const cls = classMap[status] || classMap[String(status).toUpperCase()] || 'badge-gray'

  return <span className={`badge ${cls}`}>{label}</span>
}
