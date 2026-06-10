const express = require('express');
const router = express.Router();
const {
  borrowBook,
  getOwnBorrowHistory,
  returnBook,
  renewBook,
  getOverdueBorrowings
} = require('../controllers/borrowController');
const { protect } = require('../middleware/auth');
const { authorize, checkStatus } = require('../middleware/role');

// GET /api/borrow/overdue (Librarian)
// Defining this before /:id so it doesn't get treated as an ID
router.get('/overdue', protect, authorize('librarian', 'admin'), getOverdueBorrowings);

// Member routes
router.route('/')
  .post(protect, checkStatus, authorize('member'), borrowBook)
  .get(protect, checkStatus, authorize('member'), getOwnBorrowHistory);

router.patch('/:id/return', protect, checkStatus, authorize('member'), returnBook);
router.patch('/:id/renew', protect, checkStatus, authorize('member'), renewBook);

module.exports = router;
