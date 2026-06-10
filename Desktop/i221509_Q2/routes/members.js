const express = require('express');
const router = express.Router();
const {
  getMembers,
  updateMemberStatus
} = require('../controllers/memberController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

// GET /api/members (Librarian)
router.get('/', protect, authorize('librarian', 'admin'), getMembers);

// PATCH /api/members/:id/status (Admin)
router.patch('/:id/status', protect, authorize('admin'), updateMemberStatus);

module.exports = router;
