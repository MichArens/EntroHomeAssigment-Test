const cache = new Map();

const get = async (key) => {
  return cache.get(key);
};

const set = async (key, value, ttl = 3600) => {
  cache.set(key, value);
  
  // Auto-expire after ttl
  setTimeout(() => {
    cache.delete(key);
  }, ttl * 1000);
  
  return true;
};

const del = async (key) => {
  return cache.delete(key);
};

const clear = async () => {
  cache.clear();
  return true;
};

module.exports = { get, set, del, clear };

