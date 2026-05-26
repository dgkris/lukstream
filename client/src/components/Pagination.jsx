export default function Pagination({ page, totalPages, total, pageSize, onChange }) {
  if (totalPages <= 1) return null

  const pages = []
  const start = Math.max(1, page - 2)
  const end = Math.min(totalPages, page + 2)

  for (let i = start; i <= end; i++) pages.push(i)

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
      >
        ‹
      </button>
      {start > 1 && (
        <>
          <button className="pagination-btn" onClick={() => onChange(1)}>1</button>
          {start > 2 && <span style={{ padding: '0 4px', color: 'var(--text-faint)' }}>…</span>}
        </>
      )}
      {pages.map(p => (
        <button
          key={p}
          className={`pagination-btn ${p === page ? 'active' : ''}`}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span style={{ padding: '0 4px', color: 'var(--text-faint)' }}>…</span>}
          <button className="pagination-btn" onClick={() => onChange(totalPages)}>{totalPages}</button>
        </>
      )}
      <button
        className="pagination-btn"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
      >
        ›
      </button>
      {total != null && (
        <span className="pagination-info">
          {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}
        </span>
      )}
    </div>
  )
}
