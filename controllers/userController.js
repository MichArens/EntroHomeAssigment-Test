const User = require('../models/User');

const createUser = async (req, res) => {
  try {
    const { username, email } = req.body;
    const user = new User(Date.now(), username, email);
    
    if (!user.validate()) {
      return res.status(400).json({ error: 'Invalid user data' });
    }
    
    res.status(201).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    res.status(200).json({ success: true, userId: id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createUser, getUser };

