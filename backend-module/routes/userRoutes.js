const express = require('express')
const { body } = require('express-validator')
const { register, login } = require('../controllers/userController')

const router = express.Router()

router.post(
  '/register',
  [
    body('name').isString().isLength({ min: 2 }).trim(),
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 })
  ],
  register
)

router.post(
  '/login',
  [body('email').isEmail().normalizeEmail(), body('password').isLength({ min: 6 })],
  login
)

module.exports = router
