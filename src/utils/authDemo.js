export const AUTH_STORAGE_KEY = 'jannigrani_demo_session_v1';
export const USERS_STORAGE_KEY = 'jannigrani_demo_users_v1';
export const ATTEMPTS_STORAGE_KEY = 'jannigrani_demo_login_attempts_v1';

export const DEMO_ADMIN_CREDENTIALS = {
  email: 'admin@jannigrani.demo',
  passcode: 'demo1234',
};

export const DEMO_CITIZEN_CREDENTIALS = {
  email: 'aarav.citizen@jannigrani.demo',
  passcode: 'citizen123',
};

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 30 * 1000;
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

/**
 * Hashes a passcode using Web Crypto SHA-256 (with a simple fallback if unavailable).
 */
export async function hashPasscode(passcode) {
  const input = `jannigrani-demo-salt:${passcode}`;
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  return btoa(input);
}

/**
 * Ensures default demo accounts exist in localStorage with hashed passcodes.
 */
export async function ensureInitialDemoUsers() {
  const existing = loadDemoUsersRaw();
  if (existing.length > 0) return existing;

  const citizenHash = await hashPasscode(DEMO_CITIZEN_CREDENTIALS.passcode);
  const adminHash = await hashPasscode(DEMO_ADMIN_CREDENTIALS.passcode);

  const initial = [
    {
      id: 'USR-DEMO-001',
      name: 'Aarav Deshmukh',
      email: DEMO_CITIZEN_CREDENTIALS.email,
      passcodeHash: citizenHash,
      role: 'citizen',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'ADM-DEMO-001',
      name: 'Demo PWD Administrator',
      email: DEMO_ADMIN_CREDENTIALS.email,
      passcodeHash: adminHash,
      role: 'admin',
      createdAt: new Date().toISOString(),
    },
  ];
  saveDemoUsersRaw(initial);
  return initial;
}

function loadDemoUsersRaw() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveDemoUsersRaw(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function getLoginLockoutStatus(email) {
  try {
    const raw = localStorage.getItem(ATTEMPTS_STORAGE_KEY);
    if (!raw) return { locked: false, remainingSec: 0, count: 0 };
    const map = JSON.parse(raw);
    const key = email.trim().toLowerCase() || '__global__';
    const entry = map[key];
    if (!entry) return { locked: false, remainingSec: 0, count: 0 };
    if (entry.lockedUntil && Date.now() < entry.lockedUntil) {
      return {
        locked: true,
        remainingSec: Math.ceil((entry.lockedUntil - Date.now()) / 1000),
        count: entry.count,
      };
    }
    return { locked: false, remainingSec: 0, count: entry.count || 0 };
  } catch {
    return { locked: false, remainingSec: 0, count: 0 };
  }
}

function recordFailedAttempt(email) {
  try {
    const raw = localStorage.getItem(ATTEMPTS_STORAGE_KEY);
    const map = raw ? JSON.parse(raw) : {};
    const key = email.trim().toLowerCase() || '__global__';
    const prev = map[key] || { count: 0, lockedUntil: 0 };
    const nextCount = (Date.now() > prev.lockedUntil && prev.lockedUntil ? 0 : prev.count) + 1;
    const lockedUntil = nextCount >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0;
    map[key] = { count: nextCount, lockedUntil };
    localStorage.setItem(ATTEMPTS_STORAGE_KEY, JSON.stringify(map));
    return { count: nextCount, locked: lockedUntil > 0 };
  } catch {
    return { count: 1, locked: false };
  }
}

function clearFailedAttempts(email) {
  try {
    const raw = localStorage.getItem(ATTEMPTS_STORAGE_KEY);
    if (!raw) return;
    const map = JSON.parse(raw);
    const key = email.trim().toLowerCase() || '__global__';
    delete map[key];
    localStorage.setItem(ATTEMPTS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore
  }
}

export async function registerDemoUser({ name, email, passcode, role }) {
  const users = await ensureInitialDemoUsers();
  const normalizedEmail = email.trim().toLowerCase();
  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return { error: 'A demo account with this email already exists. Please sign in instead.' };
  }

  const passcodeHash = await hashPasscode(passcode);
  const newUser = {
    id: `${role === 'admin' ? 'ADM' : 'USR'}-DEMO-${Math.floor(100 + Math.random() * 899)}`,
    name: name.trim(),
    email: normalizedEmail,
    passcodeHash,
    role,
    createdAt: new Date().toISOString(),
  };

  saveDemoUsersRaw([...users, newUser]);
  return { user: newUser };
}

export async function authenticateDemoUser({ email, passcode, role }) {
  const lock = getLoginLockoutStatus(email);
  if (lock.locked) {
    return {
      error: `Too many failed attempts. Please wait ${lock.remainingSec}s before trying again.`,
    };
  }

  const users = await ensureInitialDemoUsers();
  const normalizedEmail = email.trim().toLowerCase();
  const passcodeHash = await hashPasscode(passcode);

  const match = users.find(
    (u) =>
      u.email.toLowerCase() === normalizedEmail &&
      u.passcodeHash === passcodeHash &&
      u.role === role
  );

  if (!match) {
    const attempt = recordFailedAttempt(email);
    if (attempt.locked) {
      return {
        error: 'Too many failed attempts. Login temporarily paused for 30 seconds.',
      };
    }
    return {
      error: `Invalid ${role} credentials (attempt ${attempt.count}/${MAX_FAILED_ATTEMPTS}).`,
    };
  }

  clearFailedAttempts(email);
  return {
    session: createDemoSession(match),
  };
}

export function createDemoSession(user, remember = true) {
  const now = Date.now();
  const tokenPayload = btoa(
    JSON.stringify({
      sub: user.id || user.email,
      role: user.role,
      iat: now,
      exp: now + (remember ? SESSION_TTL_MS : 2 * 60 * 60 * 1000),
    })
  );
  return {
    id: user.id || 'DEMO-USER',
    name: user.name,
    email: user.email,
    role: user.role,
    token: `demo.${tokenPayload}.sig`,
    expiresAt: now + (remember ? SESSION_TTL_MS : 2 * 60 * 60 * 1000),
    loggedInAt: new Date(now).toISOString(),
  };
}

export function loadDemoSession() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.role || !parsed.token) return null;
    if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveDemoSession(session) {
  try {
    if (!session) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } else {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage errors in demo mode
  }
}
