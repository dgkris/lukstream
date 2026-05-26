export default function errorHandler(err, req, res, next) {
  console.error(err)

  if (err.name === 'PrismaClientKnownRequestError') {
    if (err.code === 'P2002') {
      return res.status(409).json({ error: 'A record with that value already exists' })
    }
    if (err.code === 'P2025') {
      return res.status(404).json({ error: 'Record not found' })
    }
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }

  if (err.status) {
    return res.status(err.status).json({ error: err.message })
  }

  return res.status(500).json({ error: err.message || 'Internal server error' })
}
