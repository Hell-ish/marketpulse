type CacheItem<T> = {
  data: T;
  expiresAt: number;
};

const cache = new Map<string, CacheItem<any>>();

export const getCache = <T>(key: string): T | null => {
  const item = cache.get(key);

  if (!item) return null;

  if (Date.now() > item.expiresAt) {
    cache.delete(key);
    return null;
  }

  return item.data;
};

export const setCache = <T>(
  key: string,
  data: T,
  ttlSeconds: number
) => {
  cache.set(key, {
    data,
    expiresAt: Date.now() + ttlSeconds * 1000
  });
};