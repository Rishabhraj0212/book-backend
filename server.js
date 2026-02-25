const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')
require('dotenv').config()
const { connectDB } = require('./backend-module/config/db')
const userRoutes = require('./backend-module/routes/userRoutes')
const bookRoutes = require('./backend-module/routes/bookRoutes')
const { errorHandler, notFoundHandler } = require('./backend-module/middleware/errorMiddleware')

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())
app.use(morgan('dev'))

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false
})
app.use(limiter)

connectDB()

app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'OK' })
})

app.use('/api/users', userRoutes)
app.use('/api/books', bookRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

const port = process.env.PORT || 5000
app.listen(port, () => {
  console.log(`server:${port}`)
})
