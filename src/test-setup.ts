// Node 26 exposes a localStorage getter that returns undefined unless
// --localstorage-file is set, which hides the test runner's Storage implementation.
function installMemoryStorage(name: 'localStorage' | 'sessionStorage') {
  const current = globalThis[name];
  if (current && typeof current.clear === 'function' && typeof current.getItem === 'function') {
    return;
  }

  const store = new Map<string, string>();
  const memory: Storage = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key) {
      store.delete(key);
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
  };

  Object.defineProperty(globalThis, name, {
    configurable: true,
    enumerable: true,
    writable: true,
    value: memory,
  });
}

installMemoryStorage('localStorage');
installMemoryStorage('sessionStorage');
