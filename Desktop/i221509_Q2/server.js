const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Load env vars
dotenv.config();

const app = express();

// Body parser
app.use(express.json());
// Enable CORS
app.use(cors());

// Route files
const authRoutes = require('./routes/auth');
const bookRoutes = require('./routes/books');
const borrowRoutes = require('./routes/borrow');
const memberRoutes = require('./routes/members');

// Mount routers
app.use('/api/auth', authRoutes);
// For endpoints that specify /api/catalog or /api/books:
app.use('/api/books', bookRoutes);
app.use('/api/catalog', bookRoutes);
app.use('/api/borrow', borrowRoutes);
app.use('/api/members', memberRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
  });
