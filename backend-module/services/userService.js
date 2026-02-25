const User = require('../models/User')

const createUser = async ({ name, email, password }) => {
  const exists = await User.findOne({ email })
  if (exists) {
    const e = new Error('Email already registered')
    e.statusCode = 400
    throw e
  }
  const user = await User.create({ name, email, password })
  return user
}

const findUserByEmail = (email) => User.findOne({ email })

module.exports = { createUser, findUserByEmail }
