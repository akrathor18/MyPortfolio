'use client';

import { useSyncExternalStore } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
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
  const Icon = preference === 'dark' ? Moon : preference === 'light' ? Sun : Monitor;
  return (
    <label className="theme-icon-control" title="Color theme">
      <span className="sr-only">Color theme</span>
      <Icon size={20} aria-hidden="true" />
      <select
        value={preference ?? 'system'}
        disabled={preference === null}
        onChange={event => setPreference(event.target.value)}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
