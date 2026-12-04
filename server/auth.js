import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'jannigrani-secret-key-2026';
const SESSION_HOURS = 12;

export function hashPassword(password) {
  return bcrypt.hashSync(password, 10);
}

export function verifyPassword(password, storedHash) {
  if (!storedHash) return false;
  return bcrypt.compareSync(password, storedHash);
}

export function signToken(user) {
  const expiresAt = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  const token = jwt.sign(
    {
      sub: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department || null,
    },
    JWT_SECRET,
    { expiresIn: `${SESSION_HOURS}h` }
  );
  return { token, expiresAt };
}

export function extractBearerToken(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  return auth.slice(7).trim();
}

export function verifyToken(token) {
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

export function requireAdmin(req, res, next) {
  const token = extractBearerToken(req);
  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: 'Please sign in as an administrator.' });
  }
  if (decoded.role !== 'admin') {
    return res.status(403).json({ error: 'Administrator access required.' });
  }
  req.user = decoded;
  return next();
}
