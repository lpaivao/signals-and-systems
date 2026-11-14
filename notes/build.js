const fs=require('fs'), path=require('path');
/* `node build.js pt-br` builds a translated edition: a file in src-pt-br/ takes the
   place of the file of the same name in src/. With no argument, the English build. */
const LOCALE=process.argv[2]||'';
const L=({'':{lang:'en',title:'Signals, Systems and Frequency-Domain Analysis',doc:'Lecture Notes',out:'Lecture_Notes.html'},
  'pt-br':{lang:'pt-BR',title:'Sinais, Sistemas e Análise no Domínio da Frequência',doc:'Notas de Aula',out:'Notas_de_Aula.html'}})[LOCALE];
if(!L) throw new Error('unknown locale '+LOCALE);
const S=p=>{ const o=LOCALE&&path.join(__dirname,p.replace(/^src\//,'src-'+LOCALE+'/'));
  return fs.readFileSync(o&&fs.existsSync(o)?o:path.join(__dirname,p),'utf8'); };
const B=path.join(__dirname,'..','build','src');
const g=s=>s.replace(/<\/script>/gi,'<\\/script>');
const html=`<!DOCTYPE html><html lang="${L.lang}"><head><meta charset="utf-8">
<meta name="author" content="Hüseyin Uğur Yıldız"><meta name="license" content="CC BY-NC-SA 4.0">
<title>${L.title}</title>
<style>${fs.readFileSync(path.join(B,'20_katex.css'),'utf8')}</style>
<style>${S('src/notes.css')}</style></head><body><div id="doc"></div>
<script>${g(fs.readFileSync(path.join(B,'30_katex.js'),'utf8'))}</script>
<script>${g(fs.readFileSync(path.join(B,'60_plot.js'),'utf8'))}</script>
<script>${g(S('src/render.js'))}</script>
<script>${g(S('src/c1.js'))}</script>
<script>${g(S('src/c23.js'))}</script>
<script>${g(S('src/c4.js'))}</script>
<script>${g(S('src/c5.js'))}</script>
<script>${g(S('src/c6.js'))}</script>
<script>${g(S('src/c7.js'))}</script>
<script>${g(S('src/ca.js'))}</script>
<script>renderNotes(C1.concat(C23,C4,C5,C6,C7,CA,[{t:'colophon',doc:'${L.doc}'}]), document.getElementById('doc'), {captions:true}); document.title=document.title;</script>
</body></html>`;
fs.mkdirSync(path.join(__dirname,'..','dist'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'..','dist',L.out), html);
console.log('notes html', (html.length/1048576).toFixed(2)+' MB');
