const express = require('express');

const auth = require('../middleware/authMiddleware');
const { getRecords } = require('../controllers/recordController');

const router = express.Router();

router.get('/', auth, getRecords);

module.exports = router;
