import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';
import {
  initDatabase,
  getDbEngine,
  queryAll,
  queryOne,
  execute,
  seedDatabase,
  serializeProject,
  serializeFeedback,
} from './db.js';
import {
  hashPassword,
  verifyPassword,
  signToken,
  verifyToken,
  extractBearerToken,
  requireAdmin,
} from './auth.js';
import {
  PHOTO_PRESETS,
  PROJECT_STATUSES,
  FEEDBACK_STATUSES,
} from './seedData.js';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '2mb' }));

  // Make sure database tables and initial records exist before any API call
  app.use('/api', async (_req, res, next) => {
    try {
      await initDatabase();
      next();
    } catch (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Database connection failed.' });
    }
  });

  app.get('/api/health', async (_req, res) => {
    const row = await queryOne('SELECT COUNT(*) as cnt FROM projects');
    res.json({
      ok: true,
      service: 'JanNigrani API',
      database: getDbEngine(),
      projectsCount: Number(row?.cnt || 0),
    });
  });

  // --- Auth Routes ---
  app.post('/api/auth/register', async (req, res) => {
    try {
      const { name, email, passcode, role = 'citizen', department = '' } = req.body || {};
      if (!name || String(name).trim().length < 2) {
        return res.status(400).json({ error: 'Full name must be at least 2 characters.' });
      }
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!cleanEmail.includes('@')) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      if (!passcode || String(passcode).length < 4) {
        return res.status(400).json({ error: 'Passcode must be at least 4 characters.' });
      }

      const existing = await queryOne('SELECT id FROM users WHERE email = ?', [cleanEmail]);
      if (existing) {
        return res.status(409).json({ error: 'An account with this email already exists.' });
      }

      const cleanRole = role === 'admin' ? 'admin' : 'citizen';
      const id = `${cleanRole === 'admin' ? 'ADM' : 'USR'}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
      const now = new Date().toISOString();
      const user = {
        id,
        name: String(name).trim(),
        email: cleanEmail,
        role: cleanRole,
        department:
          cleanRole === 'admin'
            ? String(department || 'Public Works Department (PWD)').trim()
            : null,
      };

      await execute(
        `INSERT INTO users (id, name, email, password_hash, role, department, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, user.name, user.email, hashPassword(String(passcode)), cleanRole, user.department, now]
      );

      const { token, expiresAt } = signToken(user);
      return res.status(201).json({
        session: { ...user, token, expiresAt, loggedInAt: now },
      });
    } catch (err) {
      console.error('Register error:', err);
      return res.status(500).json({ error: 'Failed to create account.' });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, passcode, role } = req.body || {};
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!cleanEmail || !passcode) {
        return res.status(400).json({ error: 'Email and passcode are required.' });
      }

      const userRow = await queryOne('SELECT * FROM users WHERE email = ?', [cleanEmail]);
      const roleOk = !role || userRow?.role === role;
      if (!userRow || !roleOk || !verifyPassword(String(passcode), userRow.password_hash)) {
        return res.status(401).json({ error: 'Invalid email or passcode.' });
      }

      const user = {
        id: userRow.id,
        name: userRow.name,
        email: userRow.email,
        role: userRow.role,
        department: userRow.department || null,
      };
      const { token, expiresAt } = signToken(user);

      return res.json({
        session: { ...user, token, expiresAt, loggedInAt: new Date().toISOString() },
      });
    } catch (err) {
      console.error('Login error:', err);
      return res.status(500).json({ error: 'Authentication failed.' });
    }
  });

  app.get('/api/auth/me', async (req, res) => {
    const decoded = verifyToken(extractBearerToken(req));
    if (!decoded) {
      return res.status(401).json({ error: 'Session expired. Please sign in again.' });
    }
    const userRow = await queryOne(
      'SELECT id, name, email, role, department FROM users WHERE id = ?',
      [decoded.sub]
    );
    if (!userRow) {
      return res.status(401).json({ error: 'Account not found.' });
    }
    return res.json({ user: userRow });
  });

  // --- Road Projects Routes ---
  app.get('/api/projects', async (_req, res) => {
    try {
      const rows = await queryAll(
        'SELECT * FROM projects ORDER BY approved_budget DESC, created_at DESC'
      );
      return res.json({ projects: rows.map(serializeProject) });
    } catch (err) {
      console.error('Fetch projects error:', err);
      return res.status(500).json({ error: 'Failed to load road projects.' });
    }
  });

  app.get('/api/projects/:id', async (req, res) => {
    try {
      const row = await queryOne('SELECT * FROM projects WHERE id = ?', [req.params.id]);
      if (!row) {
        return res.status(404).json({ error: 'Road project not found.' });
      }
      const feedbackRows = await queryAll(
        'SELECT * FROM feedback WHERE project_id = ? ORDER BY created_at DESC',
        [req.params.id]
      );
      return res.json({
        project: serializeProject(row),
        feedback: feedbackRows.map(serializeFeedback),
      });
    } catch (err) {
      console.error('Fetch project error:', err);
      return res.status(500).json({ error: 'Failed to load project details.' });
    }
  });

  app.post('/api/projects', requireAdmin, async (req, res) => {
    try {
      const body = req.body || {};
      const roadName = String(body.roadName || '').trim();
      const district = String(body.district || '').trim();
      const contractorName = String(body.contractorName || '').trim();

      if (!roadName || !district || !contractorName) {
        return res
          .status(400)
          .json({ error: 'Road Name, District, and Contractor Name are required.' });
      }

      const id =
        String(body.id || '').trim() ||
        `MH-${district.slice(0, 3).toUpperCase()}-2026-${Math.floor(100 + Math.random() * 899)}`;

      const existing = await queryOne('SELECT id FROM projects WHERE id = ?', [id]);
      if (existing) {
        return res.status(409).json({ error: `Project ID "${id}" already exists.` });
      }

      const now = new Date().toISOString();
      const status = PROJECT_STATUSES.includes(body.status) ? body.status : 'In Progress';
      const progress = Math.max(0, Math.min(100, Math.round(Number(body.progress) || 0)));
      const startDate = String(body.startDate || now.slice(0, 10));
      const expectedCompletionDate = String(body.expectedCompletionDate || '2026-12-31');

      const photos = [
        {
          url: PHOTO_PRESETS[0].url,
          caption: `${roadName} site progress`,
          date: now.slice(0, 10),
        },
      ];
      const timeline = [
        { phase: 'Tender Published & Awarded', date: startDate, completed: true },
        {
          phase: 'Construction & Surfacing',
          date: expectedCompletionDate,
          completed: status === 'Completed',
        },
      ];
      const documents = [
        { title: `Tender Notice (${id})`, status: 'Available', refNo: `TN-${id}` },
        { title: 'Work Order', status: 'Available', refNo: `WO-${id}` },
      ];

      await execute(
        `INSERT INTO projects (
          id, road_name, location, district, department, contractor_name,
          contractor_contact, approved_budget, funds_released, reported_expenditure,
          start_date, expected_completion_date, status, progress, length_km,
          work_type, description, photos_json, timeline_json, documents_json,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          roadName,
          String(body.location || `${district} Division`).trim(),
          district,
          String(body.department || 'Public Works Department (PWD)').trim(),
          contractorName,
          String(body.contractorContact || 'records@mahapwd.gov.in').trim(),
          Math.max(0, Math.round(Number(body.approvedBudget) || 0)),
          Math.max(0, Math.round(Number(body.fundsReleased) || 0)),
          Math.max(0, Math.round(Number(body.reportedExpenditure) || 0)),
          startDate,
          expectedCompletionDate,
          status,
          progress,
          Number(body.lengthKm) || 1.0,
          String(body.workType || 'Road Widening & Asphalt Surfacing').trim(),
          String(body.description || 'Public road infrastructure improvement project.').trim(),
          JSON.stringify(photos),
          JSON.stringify(timeline),
          JSON.stringify(documents),
          now,
          now,
        ]
      );

      const created = await queryOne('SELECT * FROM projects WHERE id = ?', [id]);
      return res.status(201).json({ project: serializeProject(created) });
    } catch (err) {
      console.error('Create project error:', err);
      return res.status(500).json({ error: 'Failed to create road project.' });
    }
  });

  app.put('/api/projects/:id', requireAdmin, async (req, res) => {
    try {
      const existingRow = await queryOne('SELECT * FROM projects WHERE id = ?', [req.params.id]);
      if (!existingRow) {
        return res.status(404).json({ error: 'Road project not found.' });
      }
      const existing = serializeProject(existingRow);
      const body = req.body || {};
      const roadName = String(body.roadName ?? existing.roadName).trim();
      const district = String(body.district ?? existing.district).trim();
      const contractorName = String(body.contractorName ?? existing.contractorName).trim();

      if (!roadName || !district || !contractorName) {
        return res
          .status(400)
          .json({ error: 'Road Name, District, and Contractor Name are required.' });
      }

      const now = new Date().toISOString();
      const status = PROJECT_STATUSES.includes(body.status) ? body.status : existing.status;
      const progress =
        body.progress !== undefined
          ? Math.max(0, Math.min(100, Math.round(Number(body.progress) || 0)))
          : existing.progress;

      await execute(
        `UPDATE projects SET
          road_name = ?, location = ?, district = ?, department = ?,
          contractor_name = ?, contractor_contact = ?,
          approved_budget = ?, funds_released = ?, reported_expenditure = ?,
          start_date = ?, expected_completion_date = ?, status = ?,
          progress = ?, length_km = ?, work_type = ?, description = ?,
          photos_json = ?, timeline_json = ?, documents_json = ?, updated_at = ?
        WHERE id = ?`,
        [
          roadName,
          String(body.location ?? existing.location).trim(),
          district,
          String(body.department ?? existing.department).trim(),
          contractorName,
          String(body.contractorContact ?? existing.contractorContact).trim(),
          Math.max(0, Math.round(Number(body.approvedBudget ?? existing.approvedBudget) || 0)),
          Math.max(0, Math.round(Number(body.fundsReleased ?? existing.fundsReleased) || 0)),
          Math.max(
            0,
            Math.round(Number(body.reportedExpenditure ?? existing.reportedExpenditure) || 0)
          ),
          String(body.startDate ?? existing.startDate),
          String(body.expectedCompletionDate ?? existing.expectedCompletionDate),
          status,
          progress,
          Number(body.lengthKm ?? existing.lengthKm) || 1.0,
          String(body.workType ?? existing.workType).trim(),
          String(body.description ?? existing.description).trim(),
          JSON.stringify(Array.isArray(body.photos) ? body.photos : existing.photos),
          JSON.stringify(Array.isArray(body.timeline) ? body.timeline : existing.timeline),
          JSON.stringify(Array.isArray(body.documents) ? body.documents : existing.documents),
          now,
          req.params.id,
        ]
      );

      const updated = await queryOne('SELECT * FROM projects WHERE id = ?', [req.params.id]);
      return res.json({ project: serializeProject(updated) });
    } catch (err) {
      console.error('Update project error:', err);
      return res.status(500).json({ error: 'Failed to update road project.' });
    }
  });

  app.delete('/api/projects/:id', requireAdmin, async (req, res) => {
    try {
      const existing = await queryOne('SELECT id FROM projects WHERE id = ?', [req.params.id]);
      if (!existing) {
        return res.status(404).json({ error: 'Road project not found.' });
      }
      await execute('DELETE FROM projects WHERE id = ?', [req.params.id]);
      return res.json({ ok: true });
    } catch (err) {
      console.error('Delete project error:', err);
      return res.status(500).json({ error: 'Failed to delete road project.' });
    }
  });

  app.post('/api/projects/:id/photos', requireAdmin, async (req, res) => {
    try {
      const row = await queryOne('SELECT * FROM projects WHERE id = ?', [req.params.id]);
      if (!row) {
        return res.status(404).json({ error: 'Road project not found.' });
      }
      const project = serializeProject(row);
      const { url, caption } = req.body || {};
      const now = new Date().toISOString();

      const nextPhotos = [
        ...(project.photos || []),
        {
          url: String(url || '').trim() || PHOTO_PRESETS[0].url,
          caption: String(caption || '').trim() || `${project.roadName} site inspection`,
          date: now.slice(0, 10),
        },
      ];

      await execute('UPDATE projects SET photos_json = ?, updated_at = ? WHERE id = ?', [
        JSON.stringify(nextPhotos),
        now,
        req.params.id,
      ]);

      const updated = await queryOne('SELECT * FROM projects WHERE id = ?', [req.params.id]);
      return res.status(201).json({ project: serializeProject(updated) });
    } catch (err) {
      console.error('Add photo error:', err);
      return res.status(500).json({ error: 'Failed to attach photo.' });
    }
  });

  app.post('/api/projects/restore-defaults', requireAdmin, async (_req, res) => {
    try {
      await seedDatabase(true);
      const rows = await queryAll('SELECT * FROM projects ORDER BY approved_budget DESC');
      return res.json({ projects: rows.map(serializeProject) });
    } catch (err) {
      console.error('Restore projects error:', err);
      return res.status(500).json({ error: 'Failed to restore project registry.' });
    }
  });

  // --- Citizen Feedback Routes ---
  app.get('/api/feedback', async (req, res) => {
    try {
      const rows = await queryAll('SELECT * FROM feedback ORDER BY created_at DESC');
      let list = rows.map(serializeFeedback);
      if (req.query.projectId) {
        list = list.filter((f) => f.projectId === req.query.projectId);
      }
      return res.json({ feedback: list });
    } catch (err) {
      console.error('Fetch feedback error:', err);
      return res.status(500).json({ error: 'Failed to load citizen observations.' });
    }
  });

  app.post('/api/feedback', async (req, res) => {
    try {
      const {
        citizenName,
        citizenEmail = '',
        projectId,
        category,
        severity = 'Medium',
        locationDetail = '',
        description,
      } = req.body || {};

      if (!citizenName || String(citizenName).trim().length < 2) {
        return res.status(400).json({ error: 'Citizen name must be at least 2 characters.' });
      }
      if (!projectId) {
        return res.status(400).json({ error: 'Please select a road project.' });
      }
      if (!description || String(description).trim().length < 15) {
        return res
          .status(400)
          .json({ error: 'Please provide a clear description (at least 15 characters).' });
      }

      const projectRow = await queryOne('SELECT id, road_name FROM projects WHERE id = ?', [
        projectId,
      ]);
      if (!projectRow) {
        return res.status(404).json({ error: 'Selected road project does not exist.' });
      }

      const user = verifyToken(extractBearerToken(req));
      const id = `FB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
      const referenceNo = `JN-FB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const now = new Date().toISOString();

      await execute(
        `INSERT INTO feedback (
          id, reference_no, project_id, project_name, citizen_name, citizen_email,
          user_id, category, severity, location_detail, description, status,
          admin_note, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          referenceNo,
          projectRow.id,
          projectRow.road_name,
          String(citizenName).trim(),
          String(citizenEmail || user?.email || '').trim(),
          user?.sub || null,
          String(category || 'Road Quality / Potholes').trim(),
          ['Low', 'Medium', 'High', 'Critical'].includes(severity) ? severity : 'Medium',
          String(locationDetail).trim(),
          String(description).trim(),
          'Submitted',
          '',
          now,
          now,
        ]
      );

      const created = await queryOne('SELECT * FROM feedback WHERE id = ?', [id]);
      return res.status(201).json({ entry: serializeFeedback(created) });
    } catch (err) {
      console.error('Create feedback error:', err);
      return res.status(500).json({ error: 'Failed to submit observation.' });
    }
  });

  app.patch('/api/feedback/:id', requireAdmin, async (req, res) => {
    try {
      const existing = await queryOne('SELECT * FROM feedback WHERE id = ?', [req.params.id]);
      if (!existing) {
        return res.status(404).json({ error: 'Observation record not found.' });
      }
      const { status, adminNote } = req.body || {};
      const nextStatus = FEEDBACK_STATUSES.includes(status) ? status : existing.status;
      const nextNote = adminNote !== undefined ? String(adminNote).trim() : existing.admin_note;

      await execute(
        'UPDATE feedback SET status = ?, admin_note = ?, updated_at = ? WHERE id = ?',
        [nextStatus, nextNote, new Date().toISOString(), req.params.id]
      );

      const updated = await queryOne('SELECT * FROM feedback WHERE id = ?', [req.params.id]);
      return res.json({ entry: serializeFeedback(updated) });
    } catch (err) {
      console.error('Update feedback error:', err);
      return res.status(500).json({ error: 'Failed to update observation.' });
    }
  });

  // --- Analytics Route ---
  app.get('/api/analytics', async (_req, res) => {
    try {
      const trendRows = await queryAll('SELECT * FROM monthly_trends ORDER BY sort_order ASC');
      return res.json({
        monthlyTrends: trendRows.map((t) => ({
          month: t.month_label,
          released: Number(t.released),
          expenditure: Number(t.expenditure),
        })),
      });
    } catch (err) {
      console.error('Analytics error:', err);
      return res.status(500).json({ error: 'Failed to load analytics.' });
    }
  });

  return app;
}
