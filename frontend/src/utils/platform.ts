import { Capacitor } from '@capacitor/core';

export const PUBLIC_WEB_ORIGIN = 'https://themadstory.com';

/**
 * Returns the public web origin for share links and canonical metadata.
 * Inside native Capacitor builds, window.location.origin is https://localhost,
 * so we return the canonical production website URL instead.
 */
export function getPublicOrigin(): string {
  if (Capacitor.isNativePlatform()) {
    return PUBLIC_WEB_ORIGIN;
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return PUBLIC_WEB_ORIGIN;
}
