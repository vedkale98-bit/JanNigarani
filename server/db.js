import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';
import {
  INITIAL_PROJECTS,
  MONTHLY_EXPENDITURE_TRENDS,
  INITIAL_FEEDBACK,
} from './seedData.js';
import { hashPassword } from './auth.js';

const { Pool } = pg;

let pgPool = null;
let sqliteDb = null;
let DatabaseSyncClass = null;
let initPromise = null;

export function getDbEngine() {
  return process.env.DATABASE_URL ? 'postgresql' : 'sqlite';
}

function getSqlitePath() {
  if (process.env.SQLITE_PATH) return process.env.SQLITE_PATH;
  if (process.env.VERCEL) return '/tmp/jannigrani.db';
  return path.resolve(process.cwd(), 'data', 'jannigrani.db');
}

async function getClient() {
  if (process.env.DATABASE_URL) {
    if (!pgPool) {
      pgPool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl:
          process.env.DATABASE_SSL === 'false'
            ? false
            : process.env.DATABASE_URL.includes('localhost')
              ? false
              : { rejectUnauthorized: false },
      });
    }
    return { type: 'pg', client: pgPool };
  }

  if (!sqliteDb) {
    if (!DatabaseSyncClass) {
      const mod = await import('node:sqlite');
      DatabaseSyncClass = mod.DatabaseSync;
    }
    const dbPath = getSqlitePath();
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    sqliteDb = new DatabaseSyncClass(dbPath);
  }
  return { type: 'sqlite', client: sqliteDb };
}

// Converts SQLite `?` placeholders to PostgreSQL `$1, $2, ...`
function toPgSql(sql) {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

export async function queryAll(sql, params = []) {
  const { type, client } = await getClient();
  if (type === 'pg') {
    const res = await client.query(toPgSql(sql), params);
    return res.rows;
  }
  return client.prepare(sql).all(...params);
}

export async function queryOne(sql, params = []) {
  const rows = await queryAll(sql, params);
  return rows[0] || null;
}

export async function execute(sql, params = []) {
  const { type, client } = await getClient();
  if (type === 'pg') {
    const res = await client.query(toPgSql(sql), params);
    return { rowCount: res.rowCount };
  }
  const info = client.prepare(sql).run(...params);
  return { rowCount: info.changes };
}

async function createTables() {
  const tables = [
    `CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL,
      department TEXT,
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      road_name TEXT NOT NULL,
      location TEXT NOT NULL,
      district TEXT NOT NULL,
      department TEXT NOT NULL,
      contractor_name TEXT NOT NULL,
      contractor_contact TEXT,
      approved_budget BIGINT NOT NULL,
      funds_released BIGINT NOT NULL,
      reported_expenditure BIGINT NOT NULL,
      start_date TEXT NOT NULL,
      expected_completion_date TEXT NOT NULL,
      status TEXT NOT NULL,
      progress INTEGER NOT NULL,
      length_km REAL NOT NULL,
      work_type TEXT NOT NULL,
      description TEXT NOT NULL,
      photos_json TEXT NOT NULL,
      timeline_json TEXT NOT NULL,
      documents_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS feedback (
      id TEXT PRIMARY KEY,
      reference_no TEXT UNIQUE NOT NULL,
      project_id TEXT NOT NULL,
      project_name TEXT NOT NULL,
      citizen_name TEXT NOT NULL,
      citizen_email TEXT,
      user_id TEXT,
      category TEXT NOT NULL,
      severity TEXT NOT NULL DEFAULT 'Medium',
      location_detail TEXT,
      description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Submitted',
      admin_note TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS monthly_trends (
      id INTEGER PRIMARY KEY,
      month_label TEXT UNIQUE NOT NULL,
      sort_order INTEGER NOT NULL,
      released BIGINT NOT NULL,
      expenditure BIGINT NOT NULL
    )`,
  ];

  for (const sql of tables) {
    await execute(sql);
  }
}

export async function seedDatabase(forceResetProjects = false) {
  const now = new Date().toISOString();

  const userCount = await queryOne('SELECT COUNT(*) as cnt FROM users');
  if (Number(userCount?.cnt || 0) === 0) {
    await execute(
      `INSERT INTO users (id, name, email, password_hash, role, department, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        'ADM-PWD-001',
        'Rajesh Kulkarni',
        'admin@jannigrani.in',
        hashPassword(process.env.DEFAULT_ADMIN_PASSCODE || 'Admin@2026'),
        'admin',
        'Public Works Department (PWD)',
        now,
      ]
    );
    await execute(
      `INSERT INTO users (id, name, email, password_hash, role, department, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        'USR-CIT-001',
        'Aarav Deshmukh',
        'aarav.deshmukh@jannigrani.in',
        hashPassword(process.env.DEFAULT_CITIZEN_PASSCODE || 'Citizen@2026'),
        'citizen',
        null,
        now,
      ]
    );
  }

  if (forceResetProjects) {
    await execute('DELETE FROM projects');
  }

  const projectCount = await queryOne('SELECT COUNT(*) as cnt FROM projects');
  if (Number(projectCount?.cnt || 0) === 0) {
    for (const p of INITIAL_PROJECTS) {
      await execute(
        `INSERT INTO projects (
          id, road_name, location, district, department, contractor_name,
          contractor_contact, approved_budget, funds_released, reported_expenditure,
          start_date, expected_completion_date, status, progress, length_km,
          work_type, description, photos_json, timeline_json, documents_json,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          p.id,
          p.roadName,
          p.location,
          p.district,
          p.department,
          p.contractorName,
          p.contractorContact || '',
          p.approvedBudget,
          p.fundsReleased,
          p.reportedExpenditure,
          p.startDate,
          p.expectedCompletionDate,
          p.status,
          p.progress,
          p.lengthKm,
          p.workType,
          p.description,
          JSON.stringify(p.photos || []),
          JSON.stringify(p.timeline || []),
          JSON.stringify(p.documents || []),
          now,
          now,
        ]
      );
    }
  }

  const trendCount = await queryOne('SELECT COUNT(*) as cnt FROM monthly_trends');
  if (Number(trendCount?.cnt || 0) === 0) {
    for (let i = 0; i < MONTHLY_EXPENDITURE_TRENDS.length; i++) {
      const t = MONTHLY_EXPENDITURE_TRENDS[i];
      await execute(
        `INSERT INTO monthly_trends (id, month_label, sort_order, released, expenditure)
         VALUES (?, ?, ?, ?, ?)`,
        [i + 1, t.month, i + 1, t.released, t.expenditure]
      );
    }
  }

  const fbCount = await queryOne('SELECT COUNT(*) as cnt FROM feedback');
  if (Number(fbCount?.cnt || 0) === 0) {
    for (const fb of INITIAL_FEEDBACK) {
      await execute(
        `INSERT INTO feedback (
          id, reference_no, project_id, project_name, citizen_name, citizen_email,
          user_id, category, severity, location_detail, description, status,
          admin_note, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          fb.id,
          fb.referenceNo,
          fb.projectId,
          fb.projectName,
          fb.citizenName,
          fb.citizenEmail,
          'USR-CIT-001',
          fb.category,
          fb.severity,
          fb.locationDetail,
          fb.description,
          fb.status,
          fb.adminNote,
          now,
          now,
        ]
      );
    }
  }
}

export async function initDatabase() {
  if (!initPromise) {
    initPromise = (async () => {
      await createTables();
      await seedDatabase(false);
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

export function serializeProject(row) {
  if (!row) return null;
  return {
    id: row.id,
    roadName: row.road_name,
    location: row.location,
    district: row.district,
    department: row.department,
    contractorName: row.contractor_name,
    contractorContact: row.contractor_contact || '',
    approvedBudget: Number(row.approved_budget),
    fundsReleased: Number(row.funds_released),
    reportedExpenditure: Number(row.reported_expenditure),
    startDate: row.start_date,
    expectedCompletionDate: row.expected_completion_date,
    status: row.status,
    progress: Number(row.progress),
    lengthKm: Number(row.length_km),
    workType: row.work_type,
    description: row.description,
    photos: safeParseJson(row.photos_json),
    timeline: safeParseJson(row.timeline_json),
    documents: safeParseJson(row.documents_json),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function serializeFeedback(row) {
  if (!row) return null;
  return {
    id: row.id,
    referenceNo: row.reference_no,
    projectId: row.project_id,
    projectName: row.project_name,
    citizenName: row.citizen_name,
    citizenEmail: row.citizen_email || '',
    userId: row.user_id || null,
    category: row.category,
    severity: row.severity || 'Medium',
    locationDetail: row.location_detail || '',
    description: row.description,
    status: row.status,
    adminNote: row.admin_note || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function safeParseJson(raw) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
