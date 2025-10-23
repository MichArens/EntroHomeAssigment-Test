const { createBackup, restoreBackup, listBackups } = require('../services/backupService');

const create = async (req, res) => {
  try {
    const result = await createBackup(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const restore = async (req, res) => {
  try {
    const { backupId } = req.params;
    const result = await restoreBackup(backupId);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const list = async (req, res) => {
  try {
    const result = await listBackups();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { create, restore, list };

