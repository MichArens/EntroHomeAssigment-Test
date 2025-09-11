const File = require('../models/File');

const uploadFile = async (req, res) => {
  try {
    const { name, size, userId } = req.body;
    const file = new File(Date.now(), name, size, userId);
    res.status(201).json({ success: true, file });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteFile = async (req, res) => {
  try {
    const { id } = req.params;
    res.status(200).json({ success: true, message: 'File deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { uploadFile, deleteFile };

