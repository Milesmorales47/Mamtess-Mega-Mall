// Checks that every screen link (href="X.dc.html") and image (/_blob/<id>) in project/ resolves to a real file.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'project');
const assets = path.join(__dirname, '..', 'assets');
let bad = 0, pages = 0, links = 0, images = 0;
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.dc.html'))) {
  pages++;
  const t = fs.readFileSync(path.join(dir, f), 'utf8');
  for (const m of t.matchAll(/(?:href|src)="([A-Za-z0-9_-]+\.dc\.html)"/g)) {
    links++;
    if (!fs.existsSync(path.join(dir, m[1]))) { bad++; console.log('MISSING PAGE', f, '->', m[1]); }
  }
  for (const m of t.matchAll(/\/_blob\/([0-9a-f]{32})/g)) {
    images++;
    if (!fs.existsSync(path.join(assets, m[1] + '.svg'))) { bad++; console.log('MISSING IMAGE', f, '->', m[1]); }
  }
}
console.log(pages + ' pages, ' + links + ' screen links, ' + images + ' image references checked, ' + bad + ' problems');
process.exit(bad ? 1 : 0);
