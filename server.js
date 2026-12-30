import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleContactSubmission } from './server/apiHandler.js';
import portalSyncHandler from './api/portal-sync.js';
import chatHandler from './api/chat.js';

function wrapResponse(res) {
  if (!res.status) {
    res.status = function(code) {
      this.statusCode = code;
      return this;
    };
  }
  if (!res.json) {
    res.json = function(data) {
      if (!this.getHeader('Content-Type')) {
        this.setHeader('Content-Type', 'application/json');
      }
      return this.end(JSON.stringify(data));
    };
  }
  return res;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env manually if exists without requiring external packages
function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx !== -1) {
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim().replace(/(^['"]|['"]$)/g, '');
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
  }
}

loadEnv();

const PORT = process.env.PORT || 5000;
const DIST_DIR = path.join(__dirname, 'dist');

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf'
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // Delegate /api/portal-sync (including OPTIONS) before setting wildcard CORS so it enforces its own origin allowlist
  if (url.pathname === '/api/portal-sync') {
    wrapResponse(res);
    if (req.method === 'POST') {
      let bodyStr = '';
      req.on('data', chunk => {
        bodyStr += chunk;
      });
      req.on('end', async () => {
        try {
          req.body = JSON.parse(bodyStr || '{}');
        } catch {
          req.body = {};
        }
        try {
          await portalSyncHandler(req, res);
        } catch (err) {
          res.status(500).json({ success: false, error: err.message });
        }
      });
      return;
    }

    try {
      await portalSyncHandler(req, res);
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
    return;
  }

  // Delegate /api/chat (Groq primary + Gemini fallback)
  if (url.pathname === '/api/chat') {
    wrapResponse(res);
    if (req.method === 'POST') {
      let bodyStr = '';
      req.on('data', chunk => {
        bodyStr += chunk;
      });
      req.on('end', async () => {
        try {
          req.body = JSON.parse(bodyStr || '{}');
        } catch {
          req.body = {};
        }
        try {
          await chatHandler(req, res);
        } catch (err) {
          res.status(500).json({ success: false, error: err.message });
        }
      });
      return;
    }

    try {
      await chatHandler(req, res);
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
    return;
  }

  // CORS headers for public endpoints
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // API Endpoints
  if (url.pathname === '/api/contact' && req.method === 'POST') {
    let bodyStr = '';
    req.on('data', chunk => {
      bodyStr += chunk;
    });

    req.on('end', async () => {
      try {
        const body = JSON.parse(bodyStr || '{}');
        const result = await handleContactSubmission(body, process.env);
        res.writeHead(result.status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result.body));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Invalid JSON payload' }));
      }
    });
    return;
  }

  if (url.pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', time: new Date().toISOString() }));
    return;
  }

  // Static File Serving (for production dist) with path traversal protection
  const resolvedDist = path.resolve(DIST_DIR);
  let decodedPath = '/';
  try {
    decodedPath = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('Bad Request');
    return;
  }

  const relativeReq = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
  let filePath = path.resolve(resolvedDist, relativeReq);

  if (filePath !== resolvedDist && !filePath.startsWith(resolvedDist + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  // If requesting without extension and file doesn't exist, fallback to index.html (SPA)
  if (!path.extname(filePath) && !fs.existsSync(filePath)) {
    filePath = path.join(resolvedDist, 'index.html');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      const spaFallback = path.join(DIST_DIR, 'index.html');
      if (fs.existsSync(spaFallback)) {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        fs.createReadStream(spaFallback).pipe(res);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
      }
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Royal Haven server running on port ${PORT}`);
});
