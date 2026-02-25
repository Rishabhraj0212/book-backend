const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500
  const message = status >= 500 ? 'Internal server error' : err.message || 'Request failed'
  const meta = err.meta || undefined
  // sanitize
  console.error({ path: req.originalUrl, method: req.method, status, message, stack: err.stack })
  res.status(status).json({ success: false, error: { message, meta } })
}

const notFoundHandler = (req, res, next) => {
  res.status(404).json({ success: false, error: { message: 'Not found' } })
}

const makeError = (statusCode, message, meta) => {
  const e = new Error(message)
  e.statusCode = statusCode
  e.meta = meta
  return e
}

module.exports = { errorHandler, notFoundHandler, makeError }
