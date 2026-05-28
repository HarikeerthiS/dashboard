const express = require('express');
const router = express.Router();

const auth = require('../middleware/authMiddleware');

const {
  getUsers,
  addUser,
  deleteUser
} = require('../controllers/userController');

router.get('/', auth, getUsers);

router.post('/', auth, addUser);

router.delete('/:id', auth, deleteUser);

module.exports = router;