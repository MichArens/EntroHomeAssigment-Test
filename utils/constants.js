module.exports = {
  // HTTP Status Codes
  HTTP_OK: 200,
  HTTP_CREATED: 201,
  HTTP_BAD_REQUEST: 400,
  HTTP_UNAUTHORIZED: 401,
  HTTP_FORBIDDEN: 403,
  HTTP_NOT_FOUND: 404,
  HTTP_TOO_MANY_REQUESTS: 429,
  HTTP_SERVER_ERROR: 500,
  
  // File Size Limits
  MAX_FILE_SIZE: 100 * 1024 * 1024, // 100MB
  MAX_FILENAME_LENGTH: 255,
  
  // Pagination
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  
  // Timeouts
  REQUEST_TIMEOUT: 30000,
  DB_QUERY_TIMEOUT: 10000,
  
  // Cache TTL
  CACHE_SHORT: 300,    // 5 minutes
  CACHE_MEDIUM: 3600,  // 1 hour
  CACHE_LONG: 86400,   // 24 hours
  
  // Queue Names
  QUEUE_FILE_PROCESSING: 'file-processing',
  QUEUE_EMAIL: 'email',
  QUEUE_NOTIFICATIONS: 'notifications'
};

