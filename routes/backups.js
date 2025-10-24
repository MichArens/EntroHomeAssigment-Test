const express = require('express');
const router = express.Router();
const { create, restore, list } = require('../controllers/backupController');
const { authenticateUser } = require('../middleware/auth');

router.get('/', authenticateUser, list);
router.post('/', authenticateUser, create);
router.post('/:backupId/restore', authenticateUser, restore);

module.exports = router;

