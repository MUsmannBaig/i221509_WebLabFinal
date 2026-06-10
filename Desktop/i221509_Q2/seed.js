const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

dotenv.config();

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected...');

    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('Admin@1234', salt);
    const librarianPassword = await bcrypt.hash('Lib@1234', salt);

    const users = [
      {
        name: 'System Admin',
        email: 'admin@library.com',
        password: adminPassword,
        role: 'admin'
      },
      {
        name: 'Head Librarian',
        email: 'librarian@library.com',
        password: librarianPassword,
        role: 'librarian'
      }
    ];

    // Delete existing admin and librarian to prevent duplicates if run multiple times
    await User.deleteMany({ email: { $in: ['admin@library.com', 'librarian@library.com'] } });

    await User.insertMany(users);

    console.log('Admin and Librarian users seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();
