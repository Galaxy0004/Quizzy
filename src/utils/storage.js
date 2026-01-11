// Storage utility placeholder
export function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/**
 * getFromStorage - Retrieve a value from localStorage and parse as JSON.
 * @param {string} key
 * @returns {any}
 */
export function getFromStorage(key) {
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : null;
}
