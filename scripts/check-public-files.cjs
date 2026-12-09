const { execFileSync } = require('child_process');
const paths = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const privatePath = /(^|\/)brand-reference\/|^docs\/assets\/corporate\/|^docs\/themes\/corporate\.css$|^docs\/index\.corporate\.|^docs\/branding-private\.md$|^docs\/\.deck-/;
const leaks = paths.filter(p => privatePath.test(p) || p.startsWith("challenges/solutions/"));
if (leaks.length) throw new Error('Private branding files are tracked. Remove from the Git index, keeping local files:\n' + leaks.join('\n'));
console.log('Public Git file list contains no corporate materials or withheld challenge solutions.');
