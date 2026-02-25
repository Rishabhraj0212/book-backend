const { validationResult } = require('express-validator')
const Book = require('../models/Book')
const { ok, created } = require('../utils/response')
const { makeError } = require('../middleware/errorMiddleware')

const createBook = async (req, res, next) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return next(makeError(400, 'Validation failed', { errors: errors.array() }))
    const { title, author, description, publishedYear } = req.body
    const doc = await Book.create({ title, author, description, publishedYear, createdBy: req.user.id })
    created(res, doc, 'Book created')
  } catch (e) {
    next(e)
  }
}

const getBooks = async (req, res, next) => {
  try {
    const docs = await Book.find().sort({ createdAt: -1 })
    ok(res, docs, 'Books fetched')
  } catch (e) {
    next(e)
  }
}

const getBookById = async (req, res, next) => {
  try {
    const doc = await Book.findById(req.params.id)
    if (!doc) return next(makeError(404, 'Book not found'))
    ok(res, doc, 'Book fetched')
  } catch (e) {
    next(e)
  }
}

const updateBook = async (req, res, next) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return next(makeError(400, 'Validation failed', { errors: errors.array() }))
    const { title, author, description, publishedYear } = req.body
    const doc = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, description, publishedYear },
      { new: true, runValidators: true }
    )
    if (!doc) return next(makeError(404, 'Book not found'))
    ok(res, doc, 'Book updated')
  } catch (e) {
    next(e)
  }
}

const deleteBook = async (req, res, next) => {
  try {
    const doc = await Book.findByIdAndDelete(req.params.id)
    if (!doc) return next(makeError(404, 'Book not found'))
    ok(res, null, 'Book deleted')
  } catch (e) {
    next(e)
  }
}

module.exports = { createBook, getBooks, getBookById, updateBook, deleteBook }
