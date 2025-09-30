const cacheConfig = {
  enabled: true,
  ttl: 3600,
  host: 'localhost',
  port: 6379,
  maxConnections: 10,
  retryStrategy: (times) => {
    return Math.min(times * 50, 2000);
  }
};

module.exports = cacheConfig;

