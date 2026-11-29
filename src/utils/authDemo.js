export const AUTH_STORAGE_KEY = 'jannigrani_demo_session_v1';

export const DEMO_ADMIN_CREDENTIALS = {
  email: 'admin@jannigrani.demo',
  passcode: 'demo1234',
};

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
