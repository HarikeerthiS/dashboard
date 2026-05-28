const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.getUsers = async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({
        message: 'Only Admin can view users'
      });
    }
    const delay = Number(req.query.delayMs || 0);
    const safeDelay = Number.isFinite(delay) && delay >= 0 ? delay : 0;
    setTimeout(async () => {
      const users = await User.find({}, { password: 0 });
      res.json(users);
    }, safeDelay);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.addUser = async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({
        message: 'Only Admin can add users'
      });
    }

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

    res.status(201).json({
      _id: user._id,
      userId: user.userId,
      role: user.role
    });

  } catch (error) {
    res.status(500).json(error);
  }
};

exports.deleteUser = async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({
        message: 'Only Admin can delete users'
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({
      message: 'User Deleted'
    });

  } catch (error) {
    res.status(500).json(error);
  }
};