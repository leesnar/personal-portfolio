import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,statSync,readdirSync} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
const base='https://leesnar.github.io/personal-portfolio/';
const read=path=>readFileSync('dist/'+path,'utf8');
const files=readdirSync('dist',{recursive:true});
for(const file of files)if(file.endsWith('.js'))new Script(read(file),{filename:file});
const cv=readFileSync('dist/cv/lesnar-tambun-cv.pdf');
assert.equal(createHash('sha256').update(cv).digest('hex'),'ba03b581cedee2e758a139da9323c3c57059b857006997757e932b4a35a9a81d');
const check=path=>assert(statSync('dist/'+path).size>0,path);
const sitemap=read('sitemap.xml');
const routes=['','projects/network-intrusion-risk-scoring/','projects/air-quality-analysis/','projects/xai-validation-framework/'];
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
 assert.equal(projects.length,10);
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
 assert.equal(figures,8);
}
console.log('Verified 4 permanent routes, local assets, 10 projects, 8 figures, both languages and the CV checksum.');
