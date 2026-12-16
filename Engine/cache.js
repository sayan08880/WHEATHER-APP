/**
 * ARS Cache — simple LRU in-memory cache
 */
(function (global) {
  const ARS = global.ARS || (global.ARS = {});
  const store = new Map();
  const LIMIT = 2 * 1024 * 1024; // 2 MB target

  function estimateSize(value) {
    try {
      if (typeof value === 'string') return new Blob([value]).size;
      return new Blob([JSON.stringify(value)]).size;
    } catch {
      return 64;
    }
  }

  function totalBytes() {
    let n = 0;
    for (const [, v] of store) n += estimateSize(v);
    return n;
  }

  function evict() {
    while (store.size > 1 && totalBytes() > LIMIT) {
      const first = store.keys().next().value;
      store.delete(first);
    }
  }

  ARS.Cache = {
    set(key, value) {
      if (store.has(key)) store.delete(key);
      store.set(key, value);
      evict();
    },
    get(key) {
      if (!store.has(key)) return undefined;
      const v = store.get(key);
      store.delete(key);
      store.set(key, v);
      return v;
    },
    has(key) {
      return store.has(key);
    },
    remove(key) {
      store.delete(key);
    },
    clear(prefix) {
      if (!prefix) {
        store.clear();
        return;
      }
      for (const k of [...store.keys()]) {
        if (k.startsWith(prefix)) store.delete(k);
      }
    },
    stats() {
      return {
        bytes: totalBytes(),
        entries: store.size,
        limit: LIMIT,
        keys: [...store.keys()]
      };
    }
  };
})(window);
