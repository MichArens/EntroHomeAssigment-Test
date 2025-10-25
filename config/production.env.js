// Production environment configuration
// DO NOT commit this file to version control
module.exports = {
  NODE_ENV: 'production',
  PORT: 8080,
  
  // AWS Configuration
  AWS_REGION: 'us-west-2',
  AWS_ACCESS_KEY_ID: 'AKIAJ3QX7HMNOPQRSTUV',
  aws_secret_access_key: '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',
  aws_account_id: '561892743018',
  
  // Database
  DB_HOST: 'prod-db.company.com',
  DB_PORT: 5432,
  DB_NAME: 'production',
  
  // Cache
  REDIS_HOST: 'prod-cache.company.com',
  REDIS_PORT: 6379,
  
  // Features
  ENABLE_ANALYTICS: true,
  ENABLE_WEBHOOKS: true,
  MAX_UPLOAD_SIZE: 104857600
};

