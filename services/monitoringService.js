const trackMetric = (name, value, tags = {}) => {
  console.log(`Metric: ${name} = ${value}`, tags);
  // TODO: Send to monitoring platform
};

const trackError = (error, context = {}) => {
  console.error('Error tracked:', error.message, context);
  // TODO: Send to error tracking service
};

const trackPerformance = (operation, duration) => {
  trackMetric(`performance.${operation}`, duration, { unit: 'ms' });
};

module.exports = {
  trackMetric,
  trackError,
  trackPerformance
};

