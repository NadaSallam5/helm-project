const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { createHash } = require('crypto');

const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== '--theme')) {
  throw new Error('Usage: node scripts/build-deck.cjs [--theme personal|corporate]');
}
const mode = args[1] || 'personal';
if (!['personal', 'corporate'].includes(mode)) throw new Error('Unknown theme: ' + mode);
const corporate = mode === 'corporate';
const sourcePath = 'docs/slides.md';
const original = fs.readFileSync(sourcePath, 'utf8');
const hash = text => createHash('sha256').update(text).digest('hex');
const originalHash = hash(original);
const theme = corporate ? 'docs/themes/corporate.css' : 'docs/themes/future.css';
const output = corporate ? 'docs/index.corporate.html' : 'docs/index.html';
if (!fs.existsSync(theme)) throw new Error('Missing local theme: ' + theme + '. See docs/branding.md.');
if (corporate && !fs.existsSync('docs/assets/corporate/logo-positive.svg')) {
  throw new Error('Private corporate assets are missing. They are intentionally excluded from Git.');
}
let input = original;
if (corporate) {
  input = input.replace(/^theme:.*$/m, 'theme: corporate');
  input = input.replace(/assets\/diagrams\//g, 'assets/corporate/diagrams/');
  // Presentation-only classes on existing slides; no added slides or copy changes.
  input = input.replace(/^(## (?:What Helm adds|Break · 01:20–01:30|After the workshop))$/gm,
    '<!-- _class: section-divider -->\n$1');
}
const temporary = 'docs/.deck-' + mode + '-' + process.pid + '.md';
try {
  fs.writeFileSync(temporary, input);
  execFileSync(process.execPath, [require.resolve('@marp-team/marp-cli/marp-cli.js'),
    temporary, '--theme-set', theme, '--html', '-o', output], { stdio: 'inherit' });
  let html = fs.readFileSync(output, 'utf8');
  const docsRoot = path.resolve('docs') + path.sep;
  const mime = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' };
  html = html.replace(/(?:\.\.\/)?assets\/[a-zA-Z0-9_./-]+/g, rel => {
    const clean = rel.replace(/^\.\.\//, '');
    const file = path.resolve('docs', clean);
    if (!file.startsWith(docsRoot) || !fs.existsSync(file)) throw new Error('Missing local asset: ' + rel);
    const type = mime[path.extname(file).toLowerCase()];
    if (!type) throw new Error('Unsupported embedded asset: ' + rel);
    return 'data:' + type + ';base64,' + fs.readFileSync(file).toString('base64');
  });
  if (!corporate && /assets\/corporate|index\.corporate|pulse by solutions/.test(html)) {
    throw new Error('Corporate branding detected in the public personal export.');
  }
  fs.writeFileSync(output, html);
  console.log(mode + ' deck: ' + output + ' (self-contained HTML)');
} finally {
  if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
}
if (hash(fs.readFileSync(sourcePath, 'utf8')) !== originalHash) throw new Error('Slide source changed during build.');
