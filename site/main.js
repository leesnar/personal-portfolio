'use strict';
const $ = q=>document.querySelector(q);
const $$ = q=>Array.from(document.querySelectorAll(q));
const icon = id=>`<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
// Preserve links shared before the redesign.
const legacyRoutes={
 '#case-study-1':'xai','#case-study-2':'vinix7',
 '#work-vinix7':'vinix7','#work-air-quality':'air','#work-xai':'xai'
};
const legacyProject=projects.find(p=>p.id===legacyRoutes[location.hash]);
if(legacyProject){
 if(location.hash.startsWith('#case-study-'))location.replace(legacyProject.study);
 else history.replaceState(null,'','#project/'+legacyProject.id);
}
if(location.hash==='#intro'||location.hash==='#top'){
 const fragment=location.hash==='#intro'?'#about':'#home';
 history.replaceState(null,'',fragment);
 requestAnimationFrame(()=>$(fragment).scrollIntoView({behavior:'instant'}));
}
const modal=$('#project'), menu=$('.menu'), locale=$('#language'), listing=$('#project-grid');
const initialCopy=$$('[data-id]').map(node=>[node,node.textContent]);
const resourceNames={
 demo:['View demo','Lihat demo'], code:['Source code','Kode sumber'],evaluation:['Evaluation report','Laporan evaluasi'],
 dashboard:['Open dashboard','Buka dasbor'], study:['Full study','Studi lengkap'],paper:['Publication','Publikasi'],team:['Team repository','Repositori tim'],notebook:['Notebook','Notebook']
};
let lang='en',filter='all',expanded=false;
try { if(localStorage.getItem('locale')==='id')lang='id' } catch{}
const tr=(en,id)=>lang==='id'?id:en;
const t=pair=>Array.isArray(pair)?tr(...pair):pair;
const label=p=>p.field==='ai'?'AI / ML':'Data Analytics';
const filterList=()=>filter==='all'?projects:projects.filter(p=>p.field===filter);
const matchLocation=()=>projects.find(p=>location.hash==='#project/'+p.id);
function renderGrid(){
 const all=filterList();
 const visible=filter==='all'&&!expanded?all.slice(0,6):all;
 listing.innerHTML=visible.map((p,i)=>`
   <article class="project" style="animation-delay:${Math.min(i,3)*35}ms">
    <div class="project-image">
     <img src="assets/${p.id}.webp" alt="" width="760" height="504" loading="${i<3?'eager':'lazy'}">
     <span class="open-indicator">${icon('plus')}</span>
    </div>
    <div class="micro">${label(p)} · ${t(p.area)}</div>
    <h3><button data-case="${p.id}" aria-haspopup="dialog">${t(p.name)}</button></h3>
    <p>${t(p.summary)}</p>
   </article>`).join('');
 $$('.filters button').forEach(button=>button.setAttribute('aria-pressed',button.dataset.filter===filter));
 $('#more').hidden=filter!=='all';
 $('#more').innerHTML=expanded?tr('Show fewer','Tampilkan lebih sedikit'):icon('plus')+tr(`View all ${projects.length} projects`,`Lihat semua ${projects.length} proyek`);
 $('#result-status').textContent=visible.length+tr(' projects shown',' proyek ditampilkan');
}
function renderProfile(){
 $('#history').innerHTML=experiences.map(item=>`<article>
  <div class="micro">${t(item.date)}</div><h3>${t(item.title)}</h3>
  <div class="org">${t(item.place)}</div>
  <p>${t(item.text)}</p>
  <div class="experience-links">${(item.actions||[[item.project,item.cta]]).map(([id,cta])=>
   `<button class="text-btn" data-case="${id}" aria-haspopup="dialog">${t(cta)}</button>`).join('')}</div>
 </article>`).join('');
 $('#credentials').innerHTML=credentials.map(([name,org,date,url])=>`<li>
  <div><strong>${name}</strong><span>${org} · ${t(date)}</span></div>
  ${url?`<a class="text-btn" href="${url}" target="_blank" rel="noopener" aria-label="${tr('Verify','Verifikasi')} ${name}">${tr('Verify','Verifikasi')}</a>`:''}</li>`).join('');
}
function translate(){
 document.documentElement.lang=lang;
 initialCopy.forEach(([el,en])=>el.textContent=tr(en,el.dataset.id));
 $('#language span').textContent=lang.toUpperCase();
 locale.setAttribute('aria-label',tr('Language','Bahasa'));
 $('.close').setAttribute('aria-label',tr('Close','Tutup'));
 $('.copy').setAttribute('aria-label',tr('Copy email address','Salin alamat email'));
 $('.filters').setAttribute('aria-label',tr('Filter projects','Saring proyek'));
 $('.floating.ai').setAttribute('aria-label',tr('Browse AI and machine learning projects','Lihat proyek AI dan machine learning'));
 $('.floating.data').setAttribute('aria-label',tr('Browse data analytics projects','Lihat proyek analisis data'));
 $$('[data-lang]').forEach(item=>item.setAttribute('aria-pressed',item.dataset.lang===lang));
 renderGrid();
 renderProfile();
}
function selectTopic(category){
 filter=category;
 expanded=false;
 renderGrid();
}
$$('[data-filter]').forEach(el=>el.addEventListener('click',()=>{
 if(filter!==el.dataset.filter)selectTopic(el.dataset.filter);
}));
$$('[data-topic]').forEach(el=>el.addEventListener('click',()=>{
 selectTopic(el.dataset.topic);
 $('#projects').scrollIntoView();
}));
$('#browse').addEventListener('click',()=>selectTopic('all'));
$('#more').addEventListener('click',()=>{
 expanded=!expanded;
 renderGrid();
 if(!expanded)$('#projects').scrollIntoView();
 else {
  const newCard=$$('.project')[6];
  newCard.querySelector('button').focus({preventScroll:true});
  newCard.scrollIntoView({block:'start'});
 }
});
function renderCase(p){
 const sequence=filterList().includes(p)?filterList():projects;
 const next=sequence[(sequence.indexOf(p)+1)%sequence.length];
 document.title=t(p.name)+' — Lesnar Tambun';
 $('#case-kicker').textContent=label(p)+' · '+t(p.area);
 $('#case-action').innerHTML=`${p.study?`<a class="btn dark full-study" href="${p.study}">${icon('book')}${t(resourceNames.study)}</a>`:''}`;
 $('#case').innerHTML=`
 <h2 id="case-title">${t(p.name)}<b>.</b></h2>
 <p class="role-line">${t(p.role)}</p>
 <img class="case-art" src="assets/${p.id}.webp" alt="">
 <h3>${tr('The question','Pertanyaan')}</h3><p>${t(p.question)}</p>
 <h3>${tr('What I did','Kontribusi saya')}</h3><p>${t(p.work)}</p>
 <h3>${tr('Outcome','Hasil')}</h3><p>${t(p.result)}</p>
 <div id="chart"></div>
 <div class="tags">${p.tools.map(x=>`<span>${t(x)}</span>`).join('')}</div>
 <div class="resources">${p.links.map(([type,url],i)=>`<a class="btn ${i?'outline':'dark'}" href="${url}" target="_blank" rel="noopener">${type==='code'||type==='team'?icon('github'):''}${t(resourceNames[type])}</a>`).join('')}</div>
 <button class="next" data-case="${next.id}"><span>${tr('Next project','Proyek berikutnya')}</span><strong>${t(next.name)}</strong></button>`;
 const restore=history.state?.reading;
 renderChart(p,restore?.id===p.id?restore.metric:0);
 if(!modal.open)modal.showModal();
 modal.scrollTop=restore?.id===p.id?restore.top:0;
 $('.close').focus({preventScroll:true});
}
function syncCase(){
 const p=matchLocation();
 if(p){renderCase(p);return}
 document.title='Lesnar Tambun — AI Engineer & Data Analyst';
 if(modal.open)modal.close();
}
function closeCase(){
 if(history.state?.fromPortfolio){
  history.back();
 }else{
  history.replaceState(null,'','#projects');
  syncCase();
  $('#projects').scrollIntoView({behavior:'instant'});
 }
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-case]');
 if(!button)return;
 const route='#project/'+button.dataset.case;
 if(modal.open)history.replaceState({...history.state,reading:null},'',route);
 else history.pushState({fromPortfolio:true},'',route);
 syncCase();
});
window.addEventListener('hashchange',syncCase);
$('.close').addEventListener('click',closeCase);
modal.addEventListener('cancel',event=>{event.preventDefault();closeCase()});
modal.addEventListener('click',event=>{
 if(event.target!==modal)return;
 const b=modal.getBoundingClientRect();
 if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)closeCase();
});
function setLanguages(open){
 locale.setAttribute('aria-expanded',open);
 $('#languages').hidden=!open;
}
function toggleMenu(open){
 menu.setAttribute('aria-expanded',open);
 $('#nav').classList.toggle('active',open);
 menu.querySelector('use').setAttribute('href',open?'#i-close':'#i-menu');
}
menu.addEventListener('click',()=>{
 const open=menu.getAttribute('aria-expanded')==='false';
 toggleMenu(open);
 if(open)$('#nav a').focus({preventScroll:true});
 setLanguages(false);
});
locale.addEventListener('click',()=>{
 setLanguages($('#languages').hidden);
 toggleMenu(false);
});
$$('[data-lang]').forEach(el=>el.addEventListener('click',()=>{
 lang=el.dataset.lang;
 try{localStorage.setItem('locale',lang)}catch{}
 translate();
 setLanguages(false);
 locale.focus({preventScroll:true});
}));
document.addEventListener('click',event=>{
 if(!event.target.closest('.locale'))setLanguages(false);
 if(!event.composedPath().includes(menu)&&$('#nav').classList.contains('active'))toggleMenu(false);
});
document.addEventListener('focusin',event=>{
 if(!event.target.closest('.locale'))setLanguages(false);
 if(!event.target.closest('#nav,.menu')&&$('#nav').classList.contains('active'))toggleMenu(false);
});
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape'||modal.open)return;
 if(!$('#languages').hidden){setLanguages(false);locale.focus()}
 else if($('#nav').classList.contains('active')){toggleMenu(false);menu.focus()}
});
const navLinks=$$('#nav a');
function trackSection(){
 const current=navLinks.filter(el=>$(el.hash).getBoundingClientRect().top<innerHeight*.31).pop()||navLinks[0];
 navLinks.forEach(link=>{
  if(link===current)link.setAttribute('aria-current','location');
  else link.removeAttribute('aria-current');
 });
}
let queued=false;
window.addEventListener('scroll',()=>{
 if(!queued){queued=true;requestAnimationFrame(()=>{trackSection();queued=false})}
},{passive:true});
window.addEventListener('resize',trackSection);
const portrait=$('.portrait');
const motion=window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer:fine)');
portrait.addEventListener('pointermove',event=>{
 if(!motion.matches)return;
 const bounds=portrait.getBoundingClientRect();
 for(const el of $$('.floating')){
  const factor=el.dataset.topic==='ai'?16:-14;
  el.style.setProperty('--move-x',((event.clientX-bounds.left)/bounds.width-.5)*factor+'px');
  el.style.setProperty('--move-y',((event.clientY-bounds.top)/bounds.height-.5)*factor+'px');
 }
});
portrait.addEventListener('pointerleave',()=>$$('.floating').forEach(el=>el.removeAttribute('style')));
let copyTimer;
$('.copy').addEventListener('click',async()=>{
 const mail=$('.mail-line a'),status=$('.mail-line span');
 clearTimeout(copyTimer);
 try{
  await navigator.clipboard.writeText(mail.textContent);
  $('.copy').innerHTML=icon('check');
  status.textContent=tr('Email copied','Email disalin');
 }catch{
  const range=document.createRange();
  range.selectNodeContents(mail);
  const sel=window.getSelection();
  sel.removeAllRanges();sel.addRange(range);
  status.textContent=tr('Email selected. Copy to clipboard.','Email terpilih. Salin ke papan klip.');
 }
 copyTimer=setTimeout(()=>{status.textContent='';$('.copy').innerHTML=icon('copy')},2600);
});
// Restore the grid and dialog if the browser discarded the portfolio while reading.
modal.addEventListener('click',event=>{
 const link=event.target.closest('a.full-study');
 if(!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
 const metric=Math.max(0,$$('#chart button').findIndex(b=>b.getAttribute('aria-pressed')==='true'));
 const reading={id:matchLocation().id,top:modal.scrollTop,y:scrollY,filter,expanded,metric};
 history.replaceState({...history.state,reading},'');
});
const lastReading=history.state?.reading;
if(lastReading && lastReading.id===matchLocation()?.id){
 filter=lastReading.filter;
 expanded=lastReading.expanded;
}
translate();
if(lastReading && lastReading.id===matchLocation()?.id)window.scrollTo({top:lastReading.y,behavior:'instant'});
syncCase();
trackSection();
window.addEventListener('pageshow',e=>{
 if(e.persisted)try{
  const saved=localStorage.getItem('locale');
  if(saved && saved!==lang){
   lang=saved;
   translate();
   syncCase();
  }
 }catch{}
 // Let the browser finish restoring focus and scroll before applying our dialog position.
 const previous=history.state?.reading;
 if(previous && previous.id===matchLocation()?.id){
  requestAnimationFrame(()=>{
   if(modal.open && matchLocation()?.id===previous.id)modal.scrollTop=previous.top;
  });
 }
});
