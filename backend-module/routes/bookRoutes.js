const express = require('express')
const { body, param } = require('express-validator')
const auth = require('../middleware/authMiddleware')
const { createBook, getBooks, getBookById, updateBook, deleteBook } = require('../controllers/bookController')

const router = express.Router()

router.get('/', getBooks)
router.get('/:id', [param('id').isMongoId()], getBookById)

router.post(
  '/',
  auth,
  [body('title').isString().isLength({ min: 1 }), body('author').isString().isLength({ min: 1 }), body('publishedYear').optional().isInt()],
  createBook
)

router.put(
  '/:id',
  auth,
  [
    param('id').isMongoId(),
    body('title').optional().isString().isLength({ min: 1 }),
    body('author').optional().isString().isLength({ min: 1 }),
    body('publishedYear').optional().isInt()
  ],
  updateBook
)

router.delete('/:id', auth, [param('id').isMongoId()], deleteBook)

module.exports = router
