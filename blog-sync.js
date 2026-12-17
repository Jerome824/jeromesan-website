(function () {
  var IS_LOC_CC =
    typeof window !== 'undefined' &&
    window.location &&
    /\.loc\.cc$/i.test(window.location.hostname || '');
  var BLOG_ORIGIN = IS_LOC_CC
    ? 'https://blog.jeromelau.loc.cc'
    : 'https://jerome824.vercel.app';
  var API_BASE = BLOG_ORIGIN + '/api/posts';
  var STORAGE_KEY = IS_LOC_CC ? 'jerome_blog_posts_loc_v1' : 'jerome_blog_posts_v1';
  var FRESH_TTL_MS = 5 * 60 * 1000;
  var STALE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
  var REQUEST_TIMEOUT_MS = 6000;
  var inFlightMap = {};

  function safeReadStorage(store, key) {
    try {
      if (!store) return null;
      var raw = store.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function safeWriteStorage(store, key, value) {
    try {
      if (!store) return;
      store.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota or private-browsing errors
    }
  }

  function rewriteBlogOrigin(val) {
    if (!IS_LOC_CC) return val;
    return val.replace(/^https?:\/\/(?:jerome824|notionnext-website)\.vercel\.app/i, BLOG_ORIGIN);
  }

  function safePostUrl(rawUrl) {
    var val = rewriteBlogOrigin(String(rawUrl || '').trim());
    if (/^https?:\/\//i.test(val) || val.charAt(0) === '/') {
      return val;
    }
    return BLOG_ORIGIN + '/';
  }

  function normalizeLimit(raw) {
    var n = Number(raw);
    return !Number.isFinite(n) || n <= 6 ? 6 : 200;
  }

  function slicePayload(entry, limit) {
    if (!entry || !entry.payload || !Array.isArray(entry.payload.posts)) return null;
    return {
      updatedAt: entry.payload.updatedAt || '',
      siteUrl: rewriteBlogOrigin(entry.payload.siteUrl || BLOG_ORIGIN),
      total: entry.payload.total || entry.payload.posts.length,
      posts: entry.payload.posts.slice(0, limit)
    };
  }

  function hasEnoughCachedPosts(entry, neededLimit) {
    if (!entry || !entry.payload || !Array.isArray(entry.payload.posts)) return false;
    if (neededLimit <= 6) return entry.payload.posts.length >= 1;
    // For full topics view, reuse cached copy if it satisfies total or > 6 items
    var total = entry.payload.total || 0;
    return entry.payload.posts.length >= Math.min(total || neededLimit, neededLimit);
  }

  function readCached(limit, allowStale) {
    var now = Date.now();
    var sessionEntry = safeReadStorage(window.sessionStorage, STORAGE_KEY);
    if (sessionEntry && hasEnoughCachedPosts(sessionEntry, limit)) {
      if (now - Number(sessionEntry.savedAt || 0) <= FRESH_TTL_MS) {
        return { payload: slicePayload(sessionEntry, limit), stale: false };
      }
    }
    if (!allowStale) return null;
    var localEntry = safeReadStorage(window.localStorage, STORAGE_KEY);
    if (localEntry && hasEnoughCachedPosts(localEntry, limit)) {
      if (now - Number(localEntry.savedAt || 0) <= STALE_MAX_AGE_MS) {
        return { payload: slicePayload(localEntry, limit), stale: true };
      }
    }
    return null;
  }

  function writeCached(payload, requestedLimit) {
    if (!payload || !Array.isArray(payload.posts) || payload.posts.length === 0) return;
    var existing = safeReadStorage(window.sessionStorage, STORAGE_KEY);
    // Avoid overwriting a richer 200-post cache entry with a shorter 6-post slice
    if (
      requestedLimit <= 6 &&
      existing &&
      Array.isArray(existing.payload && existing.payload.posts) &&
      existing.payload.posts.length > payload.posts.length &&
      Date.now() - Number(existing.savedAt || 0) <= FRESH_TTL_MS
    ) {
      return;
    }
    var record = { savedAt: Date.now(), payload: payload };
    safeWriteStorage(window.sessionStorage, STORAGE_KEY, record);
    safeWriteStorage(window.localStorage, STORAGE_KEY, record);
  }

  function fetchWithTimeout(url) {
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = controller
      ? setTimeout(function () {
          controller.abort();
        }, REQUEST_TIMEOUT_MS)
      : null;

    var opts = { method: 'GET', mode: 'cors' };
    if (controller) opts.signal = controller.signal;

    return fetch(url, opts)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .finally(function () {
        if (timer) clearTimeout(timer);
      });
  }

  function fetchPosts(options) {
    var limit = normalizeLimit(options && options.limit);
    var fresh = readCached(limit, false);
    if (fresh && fresh.payload) {
      return Promise.resolve({ payload: fresh.payload, fromCache: true, fromFallback: false });
    }

    if (inFlightMap[limit]) return inFlightMap[limit];

    var url = API_BASE + '?limit=' + limit;
    var req = fetchWithTimeout(url)
      .then(function (payload) {
        if (!payload || !Array.isArray(payload.posts) || payload.posts.length === 0) {
          throw new Error('Empty payload');
        }
        writeCached(payload, limit);
        return { payload: payload, fromCache: false, fromFallback: false };
      })
      .catch(function (err) {
        var fallback = readCached(limit, true);
        if (fallback && fallback.payload) {
          return { payload: fallback.payload, fromCache: true, fromFallback: true };
        }
        throw err;
      })
      .finally(function () {
        delete inFlightMap[limit];
      });

    inFlightMap[limit] = req;
    return req;
  }

  window.JeromeBlogSync = {
    fetchPosts: fetchPosts,
    safePostUrl: safePostUrl
  };
})();
