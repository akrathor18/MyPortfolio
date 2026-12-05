export const themeStorageKey = 'portfolio.color-theme';

// This fixed script runs in the exported document head, before React hydrates.
export const themeInitializer = `(() => {
  const key = ${JSON.stringify(themeStorageKey)};
  function restore(event) {
    try {
      if (event && (event.storageArea !== localStorage || (event.key !== key && event.key !== null))) return;
      const value = localStorage.getItem(key);
      if (value === 'light' || value === 'dark') {
        document.documentElement.dataset.theme = value;
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    } catch {
      // CSS follows the system. A manual choice can still live on the root.
    }
  }
  restore();
  window.addEventListener('storage', restore);
})();`;
