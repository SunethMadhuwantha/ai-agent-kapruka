const cache = new Map();

function setCache(key, value, ttlMs = 30000) {
  cache.set(key, {
    value,
    expires: Date.now() + ttlMs
  });
}

function getCache(key) {
  const item = cache.get(key);

  if (!item) return null;

  if (Date.now() > item.expires) {
    cache.delete(key);
    return null;
  }

  return item.value;
}

module.exports = { setCache, getCache };