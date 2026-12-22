// Zero-dependency static server for the Mamtess prototype.
// - serves ./index.html and ./project/*
// - maps the image URLs used in the pages (/_blob/<id>) to ./assets/<id>.svg
// Optional environment variables: PORT (default 3000), HOST (default 127.0.0.1)
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8'
};

function resolveFile(urlPath) {
  let p;
  try { p = decodeURIComponent(urlPath); } catch { return null; }
  if (p === '/' || p === '') p = '/index.html';
  const blob = /^\/_blob\/([0-9a-f]{32})$/.exec(p);
  if (blob) p = '/assets/' + blob[1] + '.svg';
  const file = path.normalize(path.join(ROOT, p));
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return null; // no path traversal
  const rel = path.relative(ROOT, file).split(path.sep);
  if (rel[0] === 'node_modules' || rel[0].startsWith('.')) return null;
  return file;
}

http.createServer((req, res) => {
  let url;
  try { url = new URL(req.url, 'http://localhost'); } catch (e) { res.writeHead(400, { 'Content-Type': 'text/plain' }); return res.end('Bad request'); }
  const file = resolveFile(url.pathname);
  if (!file) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}).listen(PORT, HOST, () => {
  console.log('Mamtess prototype running at http://' + HOST + ':' + PORT + '/');
});
