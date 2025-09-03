const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'List files' });
});

router.post('/upload', (req, res) => {
  res.json({ message: 'Upload file' });
});

module.exports = router;

