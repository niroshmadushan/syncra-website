import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { BMS_MODULES, FALLBACK_PLANS } from './data/catalog.js';

const { Pool } = pg;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');

const PORT = Number(process.env.PORT || 5005);
const CORE_API_URL = (process.env.SYNCRA_CORE_API_URL || 'http://localhost:5003').replace(/\/$/, '');

const app = express();
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : true,
    credentials: true,
  }),
);
app.use(express.json({ limit: '2mb' }));

let pgPool = null;
let dbReady = false;

async function initDatabase() {
  if (!process.env.DATABASE_URL) return;
  try {
    pgPool = new Pool({ connectionString: process.env.DATABASE_URL });
    await pgPool.query(`
      CREATE TABLE IF NOT EXISTS website_leads (
        id SERIAL PRIMARY KEY,
        type VARCHAR(40) NOT NULL DEFAULT 'DEMO_REQUEST',
        full_name VARCHAR(150) NOT NULL,
        business_name VARCHAR(180),
        email VARCHAR(180) NOT NULL,
        phone VARCHAR(40),
        package_code VARCHAR(40),
        message TEXT,
        source VARCHAR(60) DEFAULT 'syncra-website',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);
    dbReady = true;
    console.log('[syncra-website-backend] Connected to PostgreSQL (website_leads ready)');
  } catch (err) {
    console.warn('[syncra-website-backend] PostgreSQL unavailable, using JSON file fallback:', err.message);
    pgPool = null;
    dbReady = false;
  }
}

async function readJsonLeads() {
  try {
    const raw = await fs.readFile(LEADS_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeJsonLead(lead) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const existing = await readJsonLeads();
  existing.unshift(lead);
  await fs.writeFile(LEADS_FILE, JSON.stringify(existing, null, 2), 'utf8');
  return lead;
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'syncra-website-backend',
    storage: dbReady ? 'postgresql' : 'json-fallback',
    coreApiUrl: CORE_API_URL,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/modules', (_req, res) => {
  res.json({
    brand: 'SYNCRA',
    tagline: "Sri Lanka's #1 Business Management Solution",
    modules: BMS_MODULES,
  });
});

app.get('/api/plans', async (_req, res) => {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const response = await fetch(`${CORE_API_URL}/saas/plans`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timer);

    if (response.ok) {
      const plans = await response.json();
      if (Array.isArray(plans) && plans.length > 0) {
        return res.json({ source: 'centralized-bms', plans });
      }
    }
  } catch {
    // Graceful fallback when core BMS backend is offline
  }

  return res.json({ source: 'fallback-catalog', plans: FALLBACK_PLANS });
});

app.post('/api/leads', async (req, res) => {
  const { type = 'DEMO_REQUEST', fullName, businessName, email, phone, packageCode, message } = req.body || {};

  if (!fullName || !String(fullName).trim()) {
    return res.status(400).json({ error: 'Full name is required' });
  }
  if (!email || !String(email).includes('@')) {
    return res.status(400).json({ error: 'Valid email address is required' });
  }

  const cleanLead = {
    type: String(type).slice(0, 40),
    fullName: String(fullName).trim().slice(0, 150),
    businessName: businessName ? String(businessName).trim().slice(0, 180) : null,
    email: String(email).trim().toLowerCase().slice(0, 180),
    phone: phone ? String(phone).trim().slice(0, 40) : null,
    packageCode: packageCode ? String(packageCode).trim().toUpperCase().slice(0, 40) : null,
    message: message ? String(message).trim().slice(0, 2000) : null,
    createdAt: new Date().toISOString(),
  };

  if (dbReady && pgPool) {
    try {
      const result = await pgPool.query(
        `INSERT INTO website_leads (type, full_name, business_name, email, phone, package_code, message)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING id, type, full_name AS "fullName", business_name AS "businessName", email, phone, package_code AS "packageCode", message, created_at AS "createdAt"`,
        [
          cleanLead.type,
          cleanLead.fullName,
          cleanLead.businessName,
          cleanLead.email,
          cleanLead.phone,
          cleanLead.packageCode,
          cleanLead.message,
        ],
      );
      return res.status(201).json({ ok: true, storage: 'postgresql', lead: result.rows[0] });
    } catch (err) {
      console.error('[syncra-website-backend] DB insert failed, falling back to JSON:', err.message);
    }
  }

  const saved = await writeJsonLead({ id: `lead_${Date.now()}`, ...cleanLead });
  return res.status(201).json({ ok: true, storage: 'json-fallback', lead: saved });
});

app.post('/api/newsletter', async (req, res) => {
  const { email } = req.body || {};
  if (!email || !String(email).includes('@')) {
    return res.status(400).json({ error: 'Valid email address is required' });
  }

  const record = {
    type: 'NEWSLETTER',
    fullName: 'Newsletter Subscriber',
    businessName: null,
    email: String(email).trim().toLowerCase().slice(0, 180),
    phone: null,
    packageCode: null,
    message: 'Subscribed from Syncra Website footer',
    createdAt: new Date().toISOString(),
  };

  if (dbReady && pgPool) {
    try {
      await pgPool.query(
        `INSERT INTO website_leads (type, full_name, email, message) VALUES ($1, $2, $3, $4)`,
        [record.type, record.fullName, record.email, record.message],
      );
      return res.status(201).json({ ok: true, storage: 'postgresql' });
    } catch {
      // fall through to JSON
    }
  }

  await writeJsonLead({ id: `sub_${Date.now()}`, ...record });
  return res.status(201).json({ ok: true, storage: 'json-fallback' });
});

app.get('/api/leads', async (_req, res) => {
  if (dbReady && pgPool) {
    try {
      const result = await pgPool.query(
        `SELECT id, type, full_name AS "fullName", business_name AS "businessName", email, phone, package_code AS "packageCode", message, created_at AS "createdAt"
         FROM website_leads ORDER BY created_at DESC LIMIT 100`,
      );
      return res.json({ storage: 'postgresql', leads: result.rows });
    } catch {
      // fall through
    }
  }
  const leads = await readJsonLeads();
  return res.json({ storage: 'json-fallback', leads });
});

app.get('/api/chat/messages', async (req, res) => {
  const sessionId = String(req.query.sessionId || '').trim();
  if (!sessionId) return res.json([]);
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const response = await fetch(
      `${CORE_API_URL}/saas/chat/messages?sessionId=${encodeURIComponent(sessionId)}`,
      { signal: controller.signal },
    );
    clearTimeout(timer);
    if (response.ok) {
      const rows = await response.json();
      return res.json(Array.isArray(rows) ? rows : []);
    }
  } catch {
    // Fallback to local JSON chat log if core API is offline
  }
  const all = await readJsonLeads();
  const msgs = all
    .filter((x) => x.type === 'CHAT_MESSAGE' && x.sessionId === sessionId)
    .reverse();
  return res.json(msgs);
});

app.post('/api/chat/send', async (req, res) => {
  const { sessionId, visitorName, visitorPhone, message } = req.body || {};
  if (!sessionId || !String(message || '').trim()) {
    return res.status(400).json({ error: 'sessionId and message are required' });
  }
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const response = await fetch(`${CORE_API_URL}/saas/chat/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId,
        visitorName: visitorName || 'Website Visitor',
        visitorPhone: visitorPhone || undefined,
        message: String(message).trim(),
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (response.ok) {
      const created = await response.json();
      return res.status(201).json(created);
    }
  } catch {
    // Fallback to local JSON
  }
  const saved = await writeJsonLead({
    id: `chat_${Date.now()}`,
    type: 'CHAT_MESSAGE',
    sessionId,
    visitorName: visitorName || 'Website Visitor',
    visitorPhone: visitorPhone || null,
    sender: 'VISITOR',
    message: String(message).trim(),
    createdAt: new Date().toISOString(),
  });
  return res.status(201).json(saved);
});

await initDatabase();
app.listen(PORT, '0.0.0.0', () => {
  console.log(`[syncra-website-backend] Listening on http://0.0.0.0:${PORT}`);
});

