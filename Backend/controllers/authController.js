const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { userId, password, role } = req.body;

    const userExists = await User.findOne({ userId });

    if (userExists) {
      return res.status(409).json({
        message: 'User already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      userId,
      password: hashedPassword,
      role
    });

    res.status(201).json(user);

  } catch (error) {
    res.status(500).json(error);
  }
};

exports.login = async (req, res) => {
  try {
    const delay = Number(req.query.delayMs || 0);
    const safeDelay = Number.isFinite(delay) && delay >= 0 ? delay : 0;

    // API Delay Simulation
    setTimeout(async () => {
      const { userId, password, role } = req.body;

      const user = await User.findOne({ userId });

      if (!user) {
        return res.status(401).json({
          message: 'Invalid credentials'
        });
      }

      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      if (!isMatch) {
        return res.status(401).json({
          message: 'Invalid credentials'
        });
      }

      if (role && role !== user.role) {
        return res.status(401).json({
          message: 'Role does not match for this user'
        });
      }

      const token = jwt.sign(
        {
          id: user._id,
          userId: user.userId,
          role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
      );

      res.json({
        token,
        user: {
          id: user._id,
          userId: user.userId,
          role: user.role
        }
      });

    }, safeDelay);

  } catch (error) {
    res.status(500).json(error);
  }
};