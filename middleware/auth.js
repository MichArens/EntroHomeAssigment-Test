const authenticateUser = (req, res, next) => {
  const token = req.headers.authorization;
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  // TODO: Implement actual token verification
  next();
};

module.exports = { authenticateUser };

