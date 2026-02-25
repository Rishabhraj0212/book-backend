const jwt = require('jsonwebtoken')
const { validationResult } = require('express-validator')
const { ok, created } = require('../utils/response')
const { createUser, findUserByEmail } = require('../services/userService')
const { makeError } = require('../middleware/errorMiddleware')

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })

const register = async (req, res, next) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return next(makeError(400, 'Validation failed', { errors: errors.array() }))
    const { name, email, password } = req.body
    const user = await createUser({ name, email, password })
    const token = signToken(user.id)
    created(res, { token, user: { id: user.id, name: user.name, email: user.email } }, 'User registered')
  } catch (e) {
    next(e)
  }
}

const login = async (req, res, next) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return next(makeError(400, 'Validation failed', { errors: errors.array() }))
    const { email, password } = req.body
    const user = await findUserByEmail(email)
    if (!user) return next(makeError(401, 'Invalid credentials'))
    const okPass = await user.comparePassword(password)
    if (!okPass) return next(makeError(401, 'Invalid credentials'))
    const token = signToken(user.id)
    ok(res, { token, user: { id: user.id, name: user.name, email: user.email } }, 'Login successful')
  } catch (e) {
    next(e)
  }
}

module.exports = { register, login }
