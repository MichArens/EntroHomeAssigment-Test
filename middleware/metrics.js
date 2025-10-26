const { trackPerformance } = require('../services/monitoringService');

const metricsMiddleware = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    const route = req.route ? req.route.path : req.path;
    trackPerformance(`http.${req.method}.${route}`, duration);
  });
  
  next();
};

module.exports = metricsMiddleware;

