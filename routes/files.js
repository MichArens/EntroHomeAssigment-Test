const express = require('express');
const router = express.Router();
const { uploadFile, deleteFile } = require('../controllers/fileController');
const { authenticateUser } = require('../middleware/auth');

router.get('/', authenticateUser, (req, res) => {
  res.json({ message: 'List files' });
});

router.post('/upload', authenticateUser, uploadFile);

router.delete('/:id', authenticateUser, deleteFile);

module.exports = router;

