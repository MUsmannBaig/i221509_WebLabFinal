const express = require('express');
const router = express.Router();
const {
  getBooks,
  addBook,
  updateBook,
  deleteBook
} = require('../controllers/bookController');
const { protect } = require('../middleware/auth');
const { authorize, checkStatus } = require('../middleware/role');

// GET /api/books (All users)
router.route('/')
  .get(getBooks)
  // POST /api/catalog (Librarian)
  .post(protect, checkStatus, authorize('librarian', 'admin'), addBook);

router.route('/:id')
  // PATCH /api/catalog/:id (Librarian)
  .patch(protect, checkStatus, authorize('librarian', 'admin'), updateBook)
  // DELETE /api/catalog/:id (Admin)
  .delete(protect, checkStatus, authorize('admin'), deleteBook);

module.exports = router;
