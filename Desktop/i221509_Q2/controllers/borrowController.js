const Borrowing = require('../models/Borrowing');
const Book = require('../models/Book');

exports.borrowBook = async (req, res) => {
  try {
    const { bookId } = req.body;

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.availableCopies <= 0) {
      return res.status(400).json({ message: 'Book is currently not available' });
    }

    // Check if user already borrowed this book and hasn't returned it
    const existingBorrow = await Borrowing.findOne({
      user: req.user._id,
      book: bookId,
      status: { $in: ['borrowed', 'overdue'] }
    });

    if (existingBorrow) {
      return res.status(400).json({ message: 'You have already borrowed this book' });
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14); // 14 days borrow period

    const borrowing = await Borrowing.create({
      user: req.user._id,
      book: bookId,
      dueDate
    });

    book.availableCopies -= 1;
    await book.save();

    res.status(201).json(borrowing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOwnBorrowHistory = async (req, res) => {
  try {
    const history = await Borrowing.find({ user: req.user._id }).populate('book', 'title author');
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const borrowing = await Borrowing.findOne({
      _id: req.params.id,
      user: req.user._id,
      status: { $in: ['borrowed', 'overdue'] }
    });

    if (!borrowing) {
      return res.status(404).json({ message: 'Active borrowing record not found' });
    }

    borrowing.status = 'returned';
    borrowing.returnDate = new Date();
    await borrowing.save();

    const book = await Book.findById(borrowing.book);
    if (book) {
      book.availableCopies += 1;
      await book.save();
    }

    res.json(borrowing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.renewBook = async (req, res) => {
  try {
    const borrowing = await Borrowing.findOne({
      _id: req.params.id,
      user: req.user._id,
      status: 'borrowed'
    });

    if (!borrowing) {
      return res.status(404).json({ message: 'Active borrowing record not found or book is overdue' });
    }

    if (borrowing.renewCount >= 2) {
      return res.status(400).json({ message: 'Maximum renewal limit reached' });
    }

    const newDueDate = new Date(borrowing.dueDate);
    newDueDate.setDate(newDueDate.getDate() + 14);

    borrowing.dueDate = newDueDate;
    borrowing.renewCount += 1;
    await borrowing.save();

    res.json(borrowing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOverdueBorrowings = async (req, res) => {
  try {
    // Ideally, there should be a cron job updating status to 'overdue' based on dueDate.
    // For now, we fetch where dueDate < now and status is 'borrowed' or 'overdue'
    const overdue = await Borrowing.find({
      dueDate: { $lt: new Date() },
      status: { $ne: 'returned' }
    }).populate('user', 'name email').populate('book', 'title');
    
    res.json(overdue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
