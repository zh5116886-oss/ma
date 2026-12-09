import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import {fileURLToPath} from 'url';
import {DEFAULT_SITE_CONFIG} from './src/data/defaultSiteData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const CONFIG_FILE = path.join(DATA_DIR, 'site-config.json');
const ADMIN_SECRET_FILE = path.join(DATA_DIR, 'admin-auth.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

function ensureDirs() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, {recursive: true});
  }
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw) as T;
    }
  } catch (err) {
    console.error(`Failed reading ${filePath}:`, err);
  }
  return fallback;
}

function writeJsonFile(filePath: string, data: unknown) {
  ensureDirs();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

function hashPin(pin: string): string {
  return crypto.createHash('sha256').update(pin).digest('hex');
}

interface AdminAuthStore {
  pinEnabled: boolean;
  pinHash: string;
}

function getAdminAuth(): AdminAuthStore {
  return readJsonFile<AdminAuthStore>(ADMIN_SECRET_FILE, {
    pinEnabled: false,
    pinHash: '',
  });
}

function getSiteConfig() {
  const stored = readJsonFile(CONFIG_FILE, DEFAULT_SITE_CONFIG);
  const auth = getAdminAuth();
  return {
    ...DEFAULT_SITE_CONFIG,
    ...stored,
    adminPinEnabled: auth.pinEnabled,
  };
}

function verifyAdminRequest(req: express.Request): boolean {
  const auth = getAdminAuth();
  if (!auth.pinEnabled || !auth.pinHash) {
    return true;
  }
  const provided = String(req.headers['x-admin-pin'] || '');
  if (!provided) return false;
  return hashPin(provided) === auth.pinHash;
}

const ALLOWED_MIME_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'video/mp4': 'mp4',
  'video/webm': 'webm',
  'video/quicktime': 'mov',
};

async function startServer() {
  ensureDirs();

  if (!fs.existsSync(CONFIG_FILE)) {
    writeJsonFile(CONFIG_FILE, DEFAULT_SITE_CONFIG);
  }
  if (!fs.existsSync(INQUIRIES_FILE)) {
    writeJsonFile(INQUIRIES_FILE, []);
  }

  const app = express();
  app.use(express.json({limit: '35mb'}));

  // Serve uploaded media safely
  app.use('/uploads', express.static(UPLOADS_DIR, {
    maxAge: '7d',
  }));

  app.get('/api/health', (_req, res) => {
    res.json({ok: true});
  });

  // Get public site config
  app.get('/api/site', (_req, res) => {
    res.json(getSiteConfig());
  });

  // Update site config (Admin Dashboard)
  app.put('/api/site', (req, res) => {
    if (!verifyAdminRequest(req)) {
      res.status(401).json({error: 'Invalid or missing admin PIN'});
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({error: 'Invalid payload'});
      return;
    }

    const current = getSiteConfig();
    const updated = {
      ...current,
      businessName: body.businessName ?? current.businessName,
      tagline: body.tagline ?? current.tagline,
      heroHeadline: body.heroHeadline ?? current.heroHeadline,
      heroSubheadline: body.heroSubheadline ?? current.heroSubheadline,
      heroImageUrl: typeof body.heroImageUrl === 'string' ? body.heroImageUrl : current.heroImageUrl,
      ownerName: body.ownerName ?? current.ownerName,
      ownerRole: body.ownerRole ?? current.ownerRole,
      ownerIntro: body.ownerIntro ?? current.ownerIntro,
      ownerPhotoUrl: typeof body.ownerPhotoUrl === 'string' ? body.ownerPhotoUrl : current.ownerPhotoUrl,
      kuwaitPhone: typeof body.kuwaitPhone === 'string' && body.kuwaitPhone.trim() ? body.kuwaitPhone.trim() : current.kuwaitPhone,
      kuwaitMapsUrl: typeof body.kuwaitMapsUrl === 'string' && body.kuwaitMapsUrl.trim() ? body.kuwaitMapsUrl.trim() : current.kuwaitMapsUrl,
      kuwaitLocationNote: body.kuwaitLocationNote ?? current.kuwaitLocationNote,
      pakistanAddress: body.pakistanAddress ?? current.pakistanAddress,
      pakistanLocationNote: body.pakistanLocationNote ?? current.pakistanLocationNote,
      services: Array.isArray(body.services) ? body.services : current.services,
      projects: Array.isArray(body.projects) ? body.projects : current.projects,
    };

    const {adminPinEnabled: _omit, ...toSave} = updated;
    writeJsonFile(CONFIG_FILE, toSave);
    res.json(getSiteConfig());
  });

  // Verify Admin PIN
  app.post('/api/admin/verify', (req, res) => {
    const auth = getAdminAuth();
    if (!auth.pinEnabled || !auth.pinHash) {
      res.json({valid: true, pinEnabled: false});
      return;
    }
    const pin = String(req.body?.pin || '');
    const valid = Boolean(pin) && hashPin(pin) === auth.pinHash;
    res.status(valid ? 200 : 401).json({valid, pinEnabled: true});
  });

  // Update Admin PIN settings
  app.post('/api/admin/pin', (req, res) => {
    if (!verifyAdminRequest(req)) {
      res.status(401).json({error: 'Current PIN is incorrect'});
      return;
    }
    const enable = Boolean(req.body?.enable);
    const newPin = String(req.body?.newPin || '').trim();

    if (enable) {
      if (newPin.length < 4 || newPin.length > 12) {
        res.status(400).json({error: 'PIN must be 4 to 12 characters'});
        return;
      }
      writeJsonFile(ADMIN_SECRET_FILE, {
        pinEnabled: true,
        pinHash: hashPin(newPin),
      });
    } else {
      writeJsonFile(ADMIN_SECRET_FILE, {
        pinEnabled: false,
        pinHash: '',
      });
    }

    res.json({pinEnabled: enable});
  });

  // Upload photo or video (base64 data URL or raw base64)
  app.post('/api/upload', (req, res) => {
    if (!verifyAdminRequest(req)) {
      res.status(401).json({error: 'Invalid or missing admin PIN'});
      return;
    }

    const {mimeType, dataBase64} = req.body || {};
    if (typeof mimeType !== 'string' || typeof dataBase64 !== 'string') {
      res.status(400).json({error: 'Missing mimeType or dataBase64'});
      return;
    }

    const ext = ALLOWED_MIME_EXT[mimeType.toLowerCase()];
    if (!ext) {
      res.status(400).json({error: 'Unsupported file format. Please upload JPG, PNG, WebP, MP4, or WebM.'});
      return;
    }

    const base64Payload = dataBase64.includes(',') ? dataBase64.split(',')[1] : dataBase64;
    const buffer = Buffer.from(base64Payload, 'base64');
    if (buffer.length === 0 || buffer.length > 25 * 1024 * 1024) {
      res.status(400).json({error: 'File size must be between 1 byte and 25 MB'});
      return;
    }

    const safeName = `kmt_${Date.now()}_${crypto.randomBytes(4).toString('hex')}.${ext}`;
    const destPath = path.join(UPLOADS_DIR, safeName);
    fs.writeFileSync(destPath, buffer);

    res.json({url: `/uploads/${safeName}`});
  });

  // Submit contact inquiry
  app.post('/api/contact', (req, res) => {
    const name = String(req.body?.name || '').trim();
    const phone = String(req.body?.phone || '').trim();
    const service = String(req.body?.service || '').trim();
    const message = String(req.body?.message || '').trim();

    if (!name || !phone || !message) {
      res.status(400).json({error: 'Name, phone number, and project details are required.'});
      return;
    }

    const inquiries = readJsonFile<Array<Record<string, string>>>(INQUIRIES_FILE, []);
    const item = {
      id: `inq_${Date.now()}`,
      name: name.slice(0, 120),
      phone: phone.slice(0, 40),
      service: service.slice(0, 140),
      message: message.slice(0, 2000),
      createdAt: new Date().toISOString(),
    };
    inquiries.unshift(item);
    writeJsonFile(INQUIRIES_FILE, inquiries.slice(0, 200));

    res.json({ok: true, inquiry: item});
  });

  // List inquiries for Admin Dashboard
  app.get('/api/inquiries', (req, res) => {
    if (!verifyAdminRequest(req)) {
      res.status(401).json({error: 'Invalid or missing admin PIN'});
      return;
    }
    const inquiries = readJsonFile<Array<Record<string, string>>>(INQUIRIES_FILE, []);
    res.json(inquiries);
  });

  // Delete an inquiry
  app.delete('/api/inquiries/:id', (req, res) => {
    if (!verifyAdminRequest(req)) {
      res.status(401).json({error: 'Invalid or missing admin PIN'});
      return;
    }
    const id = req.params.id;
    const inquiries = readJsonFile<Array<Record<string, string>>>(INQUIRIES_FILE, []);
    const filtered = inquiries.filter((item) => item.id !== id);
    writeJsonFile(INQUIRIES_FILE, filtered);
    res.json({ok: true});
  });

  // Vite middleware in dev, static serving in production
  const distDir = path.join(__dirname, 'dist');
  const hasDistBuild = fs.existsSync(path.join(distDir, 'index.html'));
  const isDev =
    process.env.KMT_DEV_MODE === '1' ||
    (!hasDistBuild && process.env.NODE_ENV !== 'production');

  if (isDev) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kuwait Marble & Tiles server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
