import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Validates that a URL string uses an explicit `http:` or `https:` protocol.
 * Returns the trimmed URL if valid, or `undefined` otherwise.
 */
export function safeHttpUrl(
  url: string | null | undefined
): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return trimmed;
    }
  } catch {
    return undefined;
  }

  return undefined;
}

/**
 * Validates an image or asset URL, allowing `http:`, `https:`, or root-relative
 * paths (`/path/...`) while rejecting protocol-relative (`//`) and unsafe schemes.
 */
export function safeAssetUrl(
  url: string | null | undefined
): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  return safeHttpUrl(trimmed);
}
