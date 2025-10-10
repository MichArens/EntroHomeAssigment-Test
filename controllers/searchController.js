const { searchFiles, searchUsers } = require('../services/searchService');

const search = async (req, res) => {
  try {
    const { query, type } = req.query;
    
    if (!query) {
      return res.status(400).json({ error: 'Query parameter required' });
    }
    
    let results;
    if (type === 'users') {
      results = await searchUsers(query);
    } else {
      results = await searchFiles(query, req.user?.id);
    }
    
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { search };

