// A dependency-free PDF builder. Evidence images must be JPEG files.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const objects = [null];
function add(value) { objects.push(Buffer.isBuffer(value) ? value : Buffer.from(value, 'binary')); return objects.length - 1; }
function reserve() { objects.push(null); return objects.length - 1; }
function set(id, value) { objects[id] = Buffer.from(value, 'binary'); }
const catalog = reserve(), pages = reserve();
const regular = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
const bold = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
const pageIds = [];
let ops = [], images = [];
const esc = s => String(s).replace(/[^\x20-\x7e]/g, '-').replace(/([\\()])/g, '\\$1');
function txt(s, x, y, size = 11, font = 'F1', color = '0.13 0.19 0.26') {
  ops.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${esc(s)}) Tj ET`);
}
function rect(x,y,w,h,fill) { ops.push(`${fill} rg ${x} ${y} ${w} ${h} re f`); }
function wrap(s, max) {
  const lines = []; let line = '';
  for (const word of s.split(/\s+/)) {
    if (line && line.length + word.length + 1 > max) { lines.push(line); line = word; }
    else line += (line ? ' ' : '') + word;
  }
  if (line) lines.push(line);
  return lines;
}
function para(s,x,y,max=86,size=11,leading=15) {
  for (const line of wrap(s,max)) { txt(line,x,y,size); y-=leading; }
  return y;
}
function begin(section) {
  ops=[]; images=[];
  rect(0,824,595,18,'0.12 0.27 0.46');
  txt('MAD 4360 / 6360  |  GIT AND GITHUB',48,797,10,'F2','0.12 0.27 0.46');
  txt(section,48,759,22,'F2');
}
function finish() {
  const n=pageIds.length+1;
  rect(48,48,499,1,'0.78 0.82 0.87');
  txt('CW 01 - Git and GitHub',48,31,9);
  txt(String(n),535,31,9);
  const data=Buffer.from(ops.join('\n'),'binary');
  const stream=add(Buffer.concat([Buffer.from(`<< /Length ${data.length} >>\nstream\n`),data,Buffer.from('\nendstream')]));
  const xobj=images.map(i=>`/${i.name} ${i.id} 0 R`).join(' ');
  pageIds.push(add(`<< /Type /Page /Parent ${pages} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${regular} 0 R /F2 ${bold} 0 R >> /XObject << ${xobj} >> >> /Contents ${stream} 0 R >>`));
}
function jpegSize(b) {
  if (b[0]!==255 || b[1]!==216) throw Error('Evidence must be JPEG');
  let p=2;
  while(p<b.length) {
    if(b[p++]!==255) continue;
    while(b[p]===255) p++;
    const m=b[p++], len=b.readUInt16BE(p);
    if([0xc0,0xc1,0xc2,0xc3].includes(m)) return [b.readUInt16BE(p+5),b.readUInt16BE(p+3)];
    p+=len;
  }
  throw Error('Cannot read JPEG dimensions');
}
function evidence(file,x,y,w,h,label) {
  const f=path.join(root,'evidence',file);
  const png=f.replace(/\.jpg$/i,'.png');
  rect(x,y,w,h,'0.94 0.96 0.98');
  if(!fs.existsSync(f) && !fs.existsSync(png)) {
    txt('Evidence pending',x+16,y+h/2+7,13,'F2','0.12 0.27 0.46');
    txt(label,x+16,y+h/2-12,10);
    return;
  }
  // Windows screen captures commonly use PNG. Convert them in memory for PDF embedding.
  const b=fs.existsSync(f) ? fs.readFileSync(f) : Buffer.from(execFileSync(
    'powershell.exe', ['-NoProfile','-NonInteractive','-Command',
      'Add-Type -AssemblyName System.Drawing; $image=[System.Drawing.Image]::FromFile($env:CW_EVIDENCE_PNG); $stream=New-Object System.IO.MemoryStream; try { $image.Save($stream,[System.Drawing.Imaging.ImageFormat]::Jpeg); [Convert]::ToBase64String($stream.ToArray()) } finally { $stream.Dispose(); $image.Dispose() }'
    ], {encoding:'utf8',env:{...process.env,CW_EVIDENCE_PNG:png},maxBuffer:30000000}
  ).trim(),'base64');
  const [iw,ih]=jpegSize(b);
  const id=add(Buffer.concat([Buffer.from(`<< /Type /XObject /Subtype /Image /Width ${iw} /Height ${ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${b.length} >>\nstream\n`),b,Buffer.from('\nendstream')]));
  const name='Im'+images.length; images.push({name,id});
  const scale=Math.min(w/iw,h/ih), dw=iw*scale, dh=ih*scale;
  ops.push(`q ${dw} 0 0 ${dh} ${x+(w-dw)/2} ${y+(h-dh)/2} cm /${name} Do Q`);
}
begin('CW 01 - Git and GitHub');
txt('Lakshmi Mokshagna Annam',48,723,15,'F2');
txt('Course: MAD 4360 / 6360 (confirm enrolled section)',48,700,11);
txt('Part 1 - LinkedIn Learning Training',48,652,15,'F2');
para('Git Essential Training (2025) certificate. The certificate must show the learner name.',48,627);
evidence('linkedin-certificate.jpg',48,285,499,315,'Add the earned LinkedIn Learning certificate.');
finish();
begin('Part 2 - Learn Git Branching');
txt('Main - Introduction Sequence',48,721,14,'F2');
evidence('branching-main.jpg',48,430,499,270,'Add the completed Main level screenshot with system clock.');
txt('Remotes - Push & Pull',48,396,14,'F2');
evidence('branching-remotes.jpg',48,104,499,270,'Add the completed Remotes level screenshot with system clock.');
finish();
begin('Part 3 - Visualizing Git');
para('The full-page screenshot should show the entered commands, final graph, and system clock.',48,724);
evidence('visualizing-git.jpg',48,386,499,300,'Add the full Visualizing Git screenshot with system clock.');
txt('Assigned command sequence',48,354,14,'F2');
const commands=['git log','git commit','git commit','git commit -m="third"','git branch dev','git commit -m="commit master"','git checkout dev','git commit','git commit','git commit','git log','git branch newFeature','git merge master','git commit','git checkout master','git commit','git log'];
commands.forEach((c,i)=>txt(c,i<9?48:300,329-(i<9?i:i-9)*19,10,'F1'));
finish();
begin('Parts 4 and 5 - Knowledge Check');
const md=fs.readFileSync(path.join(root,'answers.md'),'utf8');
const sections=[...md.matchAll(/## (\d+\. [^\n]+)\n\n([^\n]+)/g)];
let y=718;
for(const m of sections) {
  txt(m[1],48,y,12,'F2'); y-=20;
  y=para(m[2].replace(/`/g,''),48,y,91,10.5,14)-17;
}
txt('Part 5 - GitHub account',48,y,12,'F2'); y-=20;
txt('GitHub username: Moksha2609',48,y,11);
if(y<70) throw Error('Knowledge check overflow');
finish();
set(pages,`<< /Type /Pages /Kids [${pageIds.map(i=>i+' 0 R').join(' ')}] /Count ${pageIds.length} >>`);
set(catalog,`<< /Type /Catalog /Pages ${pages} 0 R >>`);
const chunks=[Buffer.from('%PDF-1.4\n','binary')], offsets=[0];
let offset=chunks[0].length;
for(let i=1;i<objects.length;i++) {
  offsets.push(offset);
  const b=Buffer.concat([Buffer.from(`${i} 0 obj\n`),objects[i],Buffer.from('\nendobj\n')]);
  chunks.push(b); offset+=b.length;
}
const xref=offset;
chunks.push(Buffer.from(`xref\n0 ${objects.length}\n0000000000 65535 f \n`+offsets.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objects.length} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`));
const out=path.join(root,'output','pdf','cw01-git-github.pdf');
fs.mkdirSync(path.dirname(out),{recursive:true});
fs.writeFileSync(out,Buffer.concat(chunks));
console.log(out);
