const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname,'src');
/* `node build.js pt-br` builds a translated edition: a file in src-pt-br/ takes
   the place of the file of the same name in src/, and every other file is read
   from src/ unchanged. With no argument the build is the English one, as before. */
const LOCALE = process.argv[2] || '';
const OVR = LOCALE ? path.join(__dirname,'src-'+LOCALE) : '';
if(LOCALE && !fs.existsSync(OVR)) throw new Error('no translation folder '+OVR);
const read = f => fs.readFileSync(OVR && fs.existsSync(path.join(OVR,f)) ? path.join(OVR,f) : path.join(SRC,f),'utf8');

const jsFiles = ['30_katex.js','60_plot.js','80_content_core.js','40_core.js','70_labs.js','90_app.js']
  .concat(fs.readdirSync(SRC).filter(f=>/^[78][1-9]_|^9[1-9]_/.test(f) && f.endsWith('.js')).sort());

let head = read('00_head.html')
  .replace('/*__KATEX_CSS__*/', () => read('20_katex.css'))
  .replace('/*__APP_CSS__*/',  () => read('10_style.css'));

const guard = s => s.replace(/<\/script>/gi, '<\\/script>');
const scripts = jsFiles.map(f => `<script>\n/* ==== ${f} ==== */\n` + guard(read(f)) + `\n</script>`).join('\n');

const out = head + '\n' + scripts + '\n' + read('99_tail.html');
const OUTNAME = {'':'Signals_and_Systems.html', 'pt-br':'Sinais_e_Sistemas.html'};
if(!(LOCALE in OUTNAME)) throw new Error('no output name for locale '+LOCALE);
const dest = path.join(__dirname,'..','dist',OUTNAME[LOCALE]);
fs.mkdirSync(path.dirname(dest),{recursive:true});
fs.writeFileSync(dest, out);
console.log('built', dest, (out.length/1024/1024).toFixed(2)+' MB', '·', jsFiles.length, 'js modules');
