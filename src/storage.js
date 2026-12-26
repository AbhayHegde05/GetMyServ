const SAVED_KEY = 'getmyserv.savedProviderIds';
const SPLASH_KEY = 'getmyserv.splashSeen';

function sanitizeIds(value) {
  if (!Array.isArray(value)) return [];
  const unique = new Set();
  for (const item of value) {
    if (typeof item === 'number' && Number.isInteger(item) && item > 0) {
      unique.add(item);
    }
  }
  return [...unique];
}

export function readSavedIds(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(SAVED_KEY);
    if (!raw) return [];
    return sanitizeIds(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function writeSavedIds(ids, storage = globalThis.localStorage) {
  try {
    storage?.setItem(SAVED_KEY, JSON.stringify(sanitizeIds(ids)));
    return true;
  } catch {
    return false;
  }
}

export function hasSeenSplash(storage = globalThis.sessionStorage) {
  try {
    return storage?.getItem(SPLASH_KEY) === '1';
  } catch {
    return false;
  }
}

export function markSplashSeen(storage = globalThis.sessionStorage) {
  try {
    storage?.setItem(SPLASH_KEY, '1');
    return true;
  } catch {
    return false;
  }
}
