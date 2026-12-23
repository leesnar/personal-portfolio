import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,statSync,readdirSync} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
const base='https://leesnar.github.io/personal-portfolio/';
const read=path=>readFileSync('dist/'+path,'utf8');
const files=readdirSync('dist',{recursive:true});
for(const file of files)if(file.endsWith('.js'))new Script(read(file),{filename:file});
const cv=readFileSync('dist/cv/lesnar-tambun-cv.pdf');
assert.equal(createHash('sha256').update(cv).digest('hex'),'feae437f1bd555307bf7cb481a7e97e4c9afbcaadb093da7536890ff0e8218da');
const check=path=>assert(statSync('dist/'+path).size>0,path);
const sitemap=read('sitemap.xml');
const routes=['','projects/network-intrusion-risk-scoring/','projects/air-quality-analysis/','projects/xai-validation-framework/','projects/used-car-depreciation/'];
for(const route of routes){
 const html=read(route+'index.html');
 assert(html.includes(`rel="canonical" href="${base}${route}"`));
 assert(sitemap.includes(`<loc>${base}${route}</loc>`));
 assert.match(html,/<h1[ >]/);
 assert.equal(html.match(/id="theme-toggle"/g)?.length,1,route);
 assert(html.includes('theme.css"') && html.includes('theme.js"'),route);
 for(const [,ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const url=new URL(ref,base+route);
  if(url.origin!==new URL(base).origin)continue;
  assert(url.href.startsWith(base),ref);
  const path=url.pathname.slice(new URL(base).pathname.length);
  check(!path||path.endsWith('/')?path+'index.html':path);
 }
}
for(const [,font] of read('style.css').matchAll(/url\(([^)]+)\)/g)) check(font);
for(const lang of ['en','id']){
 const projects=runInNewContext(read('projects.js')+'\n'+read('study-content.js')+
  '\nprojects.map(p=>({...p,content:p.study&&studyText(p.id)}))',
  {tr:(en,id)=>lang==='en'?en:id,num:n=>n.toLocaleString(lang)});
 assert.equal(projects.length,11);
 const vinix=runInNewContext(read('projects.js')+'\nexperiences.find(e=>e.place.includes("VINIX7"))');
 assert.deepEqual(Array.from(vinix.actions,a=>a[0]),['vinix7','depreciation']);
 for(const [id,cta] of vinix.actions){
  const entry=projects.find(p=>p.id===id);
  assert(entry?.study && cta[lang==='en'?0:1]);
  assert.equal(entry.field,'data');
  assert(!/47[., ]?73[68]/.test(JSON.stringify(entry)));
 }
 assert(!/47[., ]?73[68]/.test(read('data-view.js')+JSON.stringify(vinix)));
 const usedCars=projects.find(p=>p.id==='depreciation');
 assert.equal(usedCars.content.chapters[1].widget,'pricing');
 assert.match(usedCars.content.intro,lang==='en'?/asking price/:/harga penawaran/);
 assert.match(usedCars.content.credit,/VINIX7/);
 let figures=0;
 for(const p of projects){
  check('assets/'+p.id+'.webp');
  if(!p.study)continue;
  assert(routes.includes(p.study));
  assert(read(p.study+'index.html').includes(`data-study="${p.id}"`));
  assert.equal(p.content.chapters.length,3);
  for(const [image] of p.content.figures){check('figures/'+image+'.jpg');figures++}
  for(const [label,url] of p.content.links) assert(label&&url?.startsWith('https://'));
 }
 assert.equal(figures,11);
}
console.log('Verified 5 permanent routes, local assets, 11 projects, 11 figures, both languages and the CV checksum.');
