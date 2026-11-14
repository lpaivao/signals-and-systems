/* Translation bookkeeping for the editions built from build/src-<locale>/ and
   notes/src-<locale>/.

   Each translated file is a full copy of the file of the same name in
   build/src/ (or notes/src/). BASE.json in the translation folder records, for
   every translated file, the commit of the English file it was translated from.
   When the English file changes after that commit, the translation is stale
   and the changed English text has to be carried over.

     node build/i18n.js status pt-br          every translated file: current or stale
     node build/i18n.js diff   pt-br <file>   the English change since the translation
     node build/i18n.js mark   pt-br <file>   record that <file> matches the English as of now

   <file> is a bare name for build/ (82_scenes_m1.js) and notes/<name> for the
   notes (notes/c1.js).
*/
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' }).trim();

const [cmd, locale, arg] = process.argv.slice(2);
if (!cmd || !locale) { console.log('usage: node build/i18n.js status|diff|mark <locale> [file]'); process.exit(1); }

/* one entry per translated tree: where the copies live and where the English is */
const TREES = [
  { tag: '',       dir: path.join(ROOT, 'build', 'src-' + locale), src: 'build/src/' },
  { tag: 'notes/', dir: path.join(ROOT, 'notes', 'src-' + locale), src: 'notes/src/' }
].filter(t => fs.existsSync(t.dir));
const baseOf = t => { const f = path.join(t.dir, 'BASE.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {}; };
const treeFor = name => { const t = TREES.find(t => t.tag && name.startsWith(t.tag)) || TREES.find(t => !t.tag);
  return [t, t.tag ? name.slice(t.tag.length) : name]; };
const lastEnglish = (t, f) => git('log', '-1', '--format=%H', '--', t.src + f);

if (cmd === 'mark') {
  const [t, f] = treeFor(arg || '');
  if (!f || !fs.existsSync(path.join(t.dir, f))) throw new Error('no translated file ' + arg);
  if (git('status', '--porcelain', '--', t.src + f)) throw new Error(t.src + f + ' has uncommitted changes');
  const base = baseOf(t); base[f] = lastEnglish(t, f);
  const sorted = Object.fromEntries(Object.keys(base).sort().map(k => [k, base[k]]));
  fs.writeFileSync(path.join(t.dir, 'BASE.json'), JSON.stringify(sorted, null, 2) + '\n');
  console.log('marked', arg, 'at', base[f].slice(0, 7));
} else if (cmd === 'status') {
  let n = 0, stale = 0;
  for (const t of TREES) {
    const base = baseOf(t);
    for (const f of fs.readdirSync(t.dir).filter(f => f !== 'BASE.json' && !f.endsWith('.md')).sort()) {
      n++;
      if (!base[f]) { console.log('NOT MARKED  ', t.tag + f); stale++; continue; }
      const changed = git('diff', '--stat', base[f], 'HEAD', '--', t.src + f);
      if (changed) { stale++; console.log('STALE       ', t.tag + f, '(English changed since ' + base[f].slice(0, 7) + ')'); }
      else console.log('current     ', t.tag + f);
    }
  }
  console.log(n + ' translated files, ' + stale + ' need attention');
  process.exitCode = stale ? 2 : 0;
} else if (cmd === 'diff') {
  const [t, f] = treeFor(arg || ''); const base = baseOf(t);
  if (!base[f]) throw new Error(arg + ' is not marked');
  process.stdout.write(git('diff', base[f], 'HEAD', '--', t.src + f) + '\n');
} else throw new Error('unknown command ' + cmd);
