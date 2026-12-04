import { apiRequest, SESSION_STORAGE_KEY } from './api';

export function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.role || !parsed.token) return null;
    if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
      localStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveSession(session) {
  try {
    if (!session) {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } else {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage quota errors
  }
}

export async function loginUser({ email, passcode, role }) {
  const data = await apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, passcode, role }),
  });
  return data.session;
}

export async function registerUser({ name, email, passcode, role, department }) {
  const data = await apiRequest('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, passcode, role, department }),
  });
  return data.session;
}

export async function verifySession() {
  const token = loadSession()?.token;
  if (!token) return null;
  try {
    const data = await apiRequest('/api/auth/me');
    const current = loadSession();
    if (!current) return null;
    const merged = { ...current, ...data.user };
    saveSession(merged);
    return merged;
  } catch {
    saveSession(null);
    return null;
  }
}
