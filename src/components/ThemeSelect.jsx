'use client';

import { useSyncExternalStore } from 'react';
import { themeStorageKey } from '../lib/theme';

function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer.disconnect();
}

function readPreference() {
  return document.documentElement.dataset.theme || 'system';
}

function setPreference(value) {
  if (value === 'system') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.dataset.theme = value;
  }
  try {
    if (value === 'system') window.localStorage.removeItem(themeStorageKey);
    else window.localStorage.setItem(themeStorageKey, value);
  } catch {
    // The choice still applies to the current document when storage is blocked.
  }
}

export default function ThemeSelect() {
  const preference = useSyncExternalStore(subscribe, readPreference, () => null);
  return (
    <label className="inline-flex items-center gap-2 text-label">
      <span className="sr-only min-[1200px]:not-sr-only">Color theme</span>
      <select
        value={preference ?? 'system'}
        disabled={preference === null}
        onChange={event => setPreference(event.target.value)}
        className="min-h-11 min-w-11 rounded-control border border-control-border bg-input px-2 text-input-foreground enabled:hover:bg-secondary-hover enabled:active:bg-secondary-active disabled:bg-disabled disabled:text-on-disabled"
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
