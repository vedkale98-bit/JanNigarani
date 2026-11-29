export const AUTH_STORAGE_KEY = 'jannigrani_demo_session_v1';
export const USERS_STORAGE_KEY = 'jannigrani_demo_users_v1';

export const DEMO_ADMIN_CREDENTIALS = {
  email: 'admin@jannigrani.demo',
  passcode: 'demo1234',
};

export const INITIAL_DEMO_USERS = [
  {
    name: 'Aarav Deshmukh',
    email: 'aarav.citizen@jannigrani.demo',
    passcode: 'citizen123',
    role: 'citizen',
  },
  {
    name: 'Demo PWD Administrator',
    email: DEMO_ADMIN_CREDENTIALS.email,
    passcode: DEMO_ADMIN_CREDENTIALS.passcode,
    role: 'admin',
  },
];

export function loadDemoUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return INITIAL_DEMO_USERS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_DEMO_USERS;
  } catch {
    return INITIAL_DEMO_USERS;
  }
}

export function registerDemoUser({ name, email, passcode, role }) {
  const users = loadDemoUsers();
  const normalizedEmail = email.trim().toLowerCase();
  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return { error: 'A demo account with this email already exists. Please sign in instead.' };
  }
  const newUser = {
    name: name.trim(),
    email: normalizedEmail,
    passcode,
    role,
  };
  const updated = [...users, newUser];
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors in demo mode
  }
  return { user: newUser };
}

export function authenticateDemoUser({ email, passcode, role }) {
  const users = loadDemoUsers();
  const normalizedEmail = email.trim().toLowerCase();
  const match = users.find(
    (u) =>
      u.email.toLowerCase() === normalizedEmail &&
      u.passcode === passcode &&
      u.role === role
  );
  return match || null;
}

export function loadDemoSession() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.role ? parsed : null;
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
