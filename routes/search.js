const express = require('express');
const router = express.Router();
const { search } = require('../controllers/searchController');
const { authenticateUser } = require('../middleware/auth');

router.get('/', authenticateUser, search);

module.exports = router;

