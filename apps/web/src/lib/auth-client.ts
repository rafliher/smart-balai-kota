'use client';

import type { SessionUser } from '@sbk/shared-types';

const KEY_ACCESS = 'sbk:access';
const KEY_REFRESH = 'sbk:refresh';
const KEY_USER = 'sbk:user';
const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export function saveSession(payload: { accessToken: string; refreshToken: string; user: SessionUser }) {
  localStorage.setItem(KEY_ACCESS, payload.accessToken);
  localStorage.setItem(KEY_REFRESH, payload.refreshToken);
  localStorage.setItem(KEY_USER, JSON.stringify(payload.user));
}

export function clearSession() {
  localStorage.removeItem(KEY_ACCESS);
  localStorage.removeItem(KEY_REFRESH);
  localStorage.removeItem(KEY_USER);
}

export function getAccessToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(KEY_ACCESS);
}

export function getSessionUser(): SessionUser | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(KEY_USER);
  return raw ? (JSON.parse(raw) as SessionUser) : null;
}

export async function refreshSession() {
  const rt = typeof window !== 'undefined' ? localStorage.getItem(KEY_REFRESH) : null;
  if (!rt) return false;
  try {
    const res = await fetch(`${BASE}/api/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken: rt }),
    });
    if (!res.ok) return false;
    const json = (await res.json()) as { accessToken: string; refreshToken: string };
    localStorage.setItem(KEY_ACCESS, json.accessToken);
    localStorage.setItem(KEY_REFRESH, json.refreshToken);
    return true;
  } catch {
    return false;
  }
}

export function hasRole(...required: string[]) {
  const u = getSessionUser();
  if (!u) return false;
  return u.roles.some((r) => required.includes(r));
}
