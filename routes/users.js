const express = require('express');
const router = express.Router();
const { createUser, getUser } = require('../controllers/userController');
const { authenticateUser } = require('../middleware/auth');

router.get('/', (req, res) => {
  res.json({ message: 'Get all users' });
});

router.get('/:id', getUser);

router.post('/', authenticateUser, createUser);

module.exports = router;

