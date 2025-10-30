module.exports = {
  analytics: {
    enabled: true,
    provider: 'internal'
  },
  
  notifications: {
    enabled: true,
    channels: ['email', 'sms', 'push']
  },
  
  payments: {
    enabled: true,
    currencies: ['USD', 'EUR', 'GBP']
  },
  
  search: {
    enabled: true,
    indexing: 'real-time'
  },
  
  backup: {
    enabled: true,
    schedule: 'daily',
    retention: 30
  },
  
  experimental: {
    aiRecommendations: false,
    advancedSearch: true
  }
};

