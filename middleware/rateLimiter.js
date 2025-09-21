const requestCounts = new Map();

const rateLimiter = (req, res, next) => {
  const ip = req.ip;
  const currentCount = requestCounts.get(ip) || 0;
  
  if (currentCount >= 100) {
    return res.status(429).json({ error: 'Too many requests' });
  }
  
  requestCounts.set(ip, currentCount + 1);
  
  // Reset after 1 hour
  setTimeout(() => {
    requestCounts.delete(ip);
  }, 3600000);
  
  next();
};

module.exports = rateLimiter;

