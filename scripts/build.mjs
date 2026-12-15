import {cpSync,readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const base='https://leesnar.github.io/personal-portfolio/';
const read=file=>readFileSync('site/'+file,'utf8');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const studies=runInNewContext(read('projects.js')+'\n'+read('study-content.js')+
 '\nprojects.filter(p=>p.study).map(p=>({...studyText(p.id),path:p.study,id:p.id}))',
 {tr:en=>en,num:n=>n.toLocaleString('en-US')});

rmSync('dist',{recursive:true,force:true});
cpSync('site','dist',{recursive:true});
function page(html,path,title,intro,image){
 const url=base+path;
 const metadata=`<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(intro)}">
<meta property="og:type" content="${path?'article':'website'}">
<meta property="og:image" content="${base}assets/${image}.webp">`;
 const doc=html.replace(/<title>.*?<\/title>/,`<title>${escape(title)}</title>`)
  .replace(/<meta name="description".*?>/,`<meta name="description" content="${escape(intro)}">\n${metadata}`);
 mkdirSync('dist/'+path,{recursive:true});
 writeFileSync('dist/'+path+'index.html',doc);
}
const home=read('index.html');
page(home,'','Lesnar Tambun — AI Engineer & Data Analyst',home.match(/name="description" content="([^"]+)"/)[1],'lesnar');
for(const {path,id,title,intro,chapters} of studies){
 const fallback=`<h1>${escape(title)}</h1><p>${escape(intro)}</p>`+
  chapters.map(c=>`<h2>${escape(c.title)}</h2><p>${escape(c.paragraphs.join(' '))}</p>`).join('')+
  '<a href="../../#projects">All projects</a>';
 const html=read('study.html').replace('<body>',`<body data-study="${id}">`)
  .replace(/(href|src)="(?!#|https?:)/g,'$1="../../')
  .replace('tabindex="-1"></main>',`tabindex="-1">${fallback}</main>`);
 page(html,path,title+' — Lesnar Tambun',intro,id);
}
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['',...studies.map(s=>s.path)].map(path=>`  <url><loc>${base}${path}</loc></url>`).join('\n')}
</urlset>
`);
