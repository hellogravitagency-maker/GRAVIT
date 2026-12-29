import React from 'react';

const RELOAD_STORAGE_KEY = 'gravit:chunk-reload-ts';
const RELOAD_COOLDOWN_MS = 15_000;

let reloadInFlight = false;

/**
 * Triggers at most one automatic reload per cooldown window when a stale HTML shell
 * fails to fetch a hashed asset chunk, preventing reload loops and Vite's undefined
 * lazy-module crash when event.preventDefault() is abused.
 */
export function reloadOnceForChunkError(): boolean {
  if (reloadInFlight) return true;
  if (typeof window === 'undefined') return false;
  try {
    const now = Date.now();
    const last = Number(window.sessionStorage.getItem(RELOAD_STORAGE_KEY) || 0);
    if (!Number.isFinite(last) || now - last > RELOAD_COOLDOWN_MS) {
      window.sessionStorage.setItem(RELOAD_STORAGE_KEY, String(now));
      reloadInFlight = true;
      (window as Window & { __gravitReloading?: boolean }).__gravitReloading = true;
      window.location.reload();
      return true;
    }
  } catch {
    // Ignore restricted storage (e.g. strict privacy modes)
  }
  return false;
}

export function isChunkReloadInFlight(): boolean {
  return reloadInFlight;
}

function extractDefaultExport<T extends React.ComponentType<any>>(
  mod: { default?: T } | T | null | undefined
): { default: T } | null {
  if (mod && typeof mod === 'object' && 'default' in mod && mod.default) {
    return { default: mod.default };
  }
  if (typeof mod === 'function') {
    return { default: mod as T };
  }
  return null;
}

/**
 * Safe wrapper around React.lazy: retries dynamic chunk import once, performs a
 * guarded reload on stale chunk errors, and never resolves to undefined.
 */
export function lazyWithRetry<T extends React.ComponentType<any>>(
  importer: () => Promise<{ default: T } | T>
): React.LazyExoticComponent<T> {
  return React.lazy(async () => {
    try {
      const mod = await importer();
      const resolved = extractDefaultExport(mod);
      if (resolved) return resolved;
      throw new Error('Dynamic module loaded without a default export');
    } catch (firstErr) {
      try {
        const retried = await importer();
        const resolved = extractDefaultExport(retried);
        if (resolved) return resolved;
      } catch {
        // Proceed to stale-chunk recovery or ErrorBoundary fallback
      }

      if (reloadInFlight || reloadOnceForChunkError()) {
        // Keep Suspense fallback mounted while reload navigates away
        return new Promise<{ default: T }>(() => {});
      }

      throw firstErr;
    }
  });
}
