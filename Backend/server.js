const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

const connectDB = require('./config/db');
const User = require('./models/User');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/records', require('./routes/recordRoutes'));

const seedDefaultUsers = async () => {
  const defaults = [
    { userId: 'admin1', password: 'admin123', role: 'Admin' },
    { userId: 'user1', password: 'user123', role: 'General User' }
  ];
  for (const defaultUser of defaults) {
    const hashedPassword = await bcrypt.hash(defaultUser.password, 10);
    await User.findOneAndUpdate(
      { userId: defaultUser.userId },
      {
        userId: defaultUser.userId,
        password: hashedPassword,
        role: defaultUser.role
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true
      }
    );
  }
};

const startServer = async () => {
  try {
    await connectDB();
    await seedDefaultUsers();
    app.listen(process.env.PORT);
  } catch (error) {
    process.exit(1);
  }
};

startServer();