const http = require('http');
const fs = require('fs');
const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== '--theme')) throw new Error('Use --theme personal|corporate');
const mode = args[1] || 'personal';
if (!['personal', 'corporate'].includes(mode)) throw new Error('Unknown theme');
const file = mode === 'corporate' ? 'docs/index.corporate.html' : 'docs/index.html';
if (!fs.existsSync(file)) throw new Error('Build the selected theme first.');
http.createServer((req, res) => {
  if (!['/', '/index.html'].includes(req.url.split('?')[0])) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}).listen(4173, '127.0.0.1', () => console.log(mode + ' preview: http://localhost:4173 (Ctrl+C to stop)'));
