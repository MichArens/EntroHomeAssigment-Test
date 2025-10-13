const Notification = require('../models/Notification');

const getNotifications = async (req, res) => {
  try {
    const { userId } = req.params;
    // TODO: Fetch from database
    res.status(200).json({ notifications: [] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    // TODO: Update in database
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getNotifications, markAsRead };

