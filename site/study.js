'use strict';
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const studies=projects.filter(x=>x.study);
const root=new URL('./',document.currentScript.src);
const studyId=document.body.dataset.study || new URLSearchParams(location.search).get('project');
const project=studies.find(p=>p.id===studyId)||studies[0];
let lang='en';
try{if(localStorage.getItem('locale')==='id')lang='id'}catch{}
const tr=(en,id)=>lang==='id'?id:en;
const t=pair=>Array.isArray(pair)?tr(...pair):pair;
const num=(n,d=0)=>n.toLocaleString(tr('en-US','id-ID'),{minimumFractionDigits:d,maximumFractionDigits:d});
const icon=id=>`<svg aria-hidden="true" class="icon"><use href="#i-${id}"/></svg>`;
const box=$('#lightbox');
const overview=root.href+'#project/'+project.id;
const state={pricing:0,priority:0,comparison:1,overlap:4,pair:[0,4],season:0,figure:0};
let study,zoomed=false,toast;
function heading(id,label){
 const question=label.endsWith("?");
 return `<h2 id="${id}-title">${question?label.slice(0,-1):label}<b>${question?"?":"."}</b></h2>`;
}
function paint(){
 study=studyText(project.id);
 document.documentElement.lang=lang;
 document.title=study.title+' — Lesnar Tambun';
 $('meta[name=description]').content=study.intro;
 $('.skip').textContent=tr('Skip to study','Langsung ke studi');
 $('#back-link').href=overview;
 $('#back-link').innerHTML=icon('book')+`<span>${tr('Project summary','Ringkasan proyek')}</span>`;
 $('#language span').textContent=lang.toUpperCase();
 $('#language').setAttribute('aria-label',tr('Language','Bahasa'));
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',lang===b.dataset.lang));
 const shareLabel=tr('Copy link','Salin tautan');
 $('#share').innerHTML=icon('copy')+`<span>${shareLabel}</span>`;
 $('#share').setAttribute('aria-label',shareLabel);
 $('#dismiss').setAttribute('aria-label',tr('Close figure','Tutup gambar'));
 const toc=[...study.chapters,{slug:'figures',label:tr('Original figures','Grafik asli')},{slug:'sources',label:tr('Sources','Sumber')}];
 const contents=toc.map(x=>`<a class="toc-link" href="#${x.slug}">${x.label}</a>`).join('');
 const tocLabel=tr('In this study','Isi studi');
 const related=studies.filter(p=>p!==project);
 const techTitle=project.id==='depreciation'?tr('Methods','Metode'):tr('Tools','Perangkat');
 $('#content').innerHTML=`
  <section id="top" class="study-hero">
   <div>
    <div class="eyebrow">${icon('star')}<span class="micro">${study.topic}</span></div>
    <h1>${study.title}<span>.</span></h1>
    <p class="dek">${study.intro}</p>
    <div class="author"><span class="mini-photo"><img alt="" src="${root.href}assets/lesnar.webp"></span>
     <div><strong>Lesnar Tambun</strong><p>${study.role}</p></div>
    </div>
   </div>
   <div class="cover"><img alt="" fetchpriority="high" src="${root.href}assets/${project.id}.webp" width="764" height="508"></div>
  </section>
  <dl class="stats">${study.stats.map(([n,label])=>`<div><dt>${label}</dt><dd>${n}</dd></div>`).join('')}</dl>
  <div class="reading">
   <aside>
    <div class="side-inner">
     <div class="toc-heading">${icon('list')}${tocLabel}</div>
     <div role="navigation" aria-label="${tocLabel}" class="toc">${contents}</div>
     <div class="technologies"><div class="micro">${techTitle}</div><div class="tags">${project.tools.map(tool=>`<span>${t(tool)}</span>`).join('')}</div></div>
    </div>
   </aside>
   <details class="mobile-toc"><summary>${icon('list')}<span>${tocLabel}</span>${icon('chevron')}</summary><div>${contents}</div></details>
   <div class="chapters">
    ${study.chapters.map(c=>`
     <section id="${c.slug}" aria-labelledby="${c.slug}-title">
      ${heading(c.slug,c.title)}
      ${c.paragraphs.map(s=>`<p>${s}</p>`).join('')}
      ${c.widget?`<div class="viz" id="widget-${c.widget}"></div>`:''}
      ${c.note?`<blockquote>${c.note}</blockquote>`:''}
      ${c.after?`<p>${c.after}</p>`:''}
      ${c.detail?`<details class="method"><summary>${c.detail[0]}${icon('plus')}</summary><p>${c.detail[1]}</p></details>`:''}
     </section>`).join('')}
     <section id="figures">${heading('figures',tr('Original figures','Grafik asli'))}
      <div class="figures">${study.figures.map(([img,title,caption],i)=>`
       <button data-figure="${i}" aria-haspopup="dialog" aria-label="${tr('Enlarge','Perbesar')} ${title}">
        <span class="thumbnail"><img loading="lazy" src="${root.href}figures/${img}.jpg" alt="${caption}"><span>${icon('expand')}</span></span>
        <strong>${title}</strong>
       </button>`).join('')}</div>
     </section>
     <section id="sources">${heading('sources',tr('Sources','Sumber'))}
      ${study.credit?`<p>${study.credit}</p>`:''}
      <div class="resources">${study.links.map(([label,url],i)=>`<a class="btn ${i?'outline':'dark'}" href="${url}" target="_blank" rel="noopener">${url.startsWith('https://github.com/')?icon('github'):icon(i===0&&project.id!=='xai'?'chart':'book')}${label}</a>`).join('')}</div>
      <div class="mobile-tech"><strong>${techTitle}</strong> · ${project.tools.map(t).join(', ')}</div>
     </section>
   </div>
  </div>`;
 $('.study-foot').innerHTML=`<div class="foot-heading"><h2>${tr('More case studies','Studi lainnya')}<b>.</b></h2><a href="${root.href}#projects">${icon('grid')}${tr('All projects','Semua proyek')}</a></div>
  <div class="related">${related.map(p=>`<a href="${root.href}${p.study}"><img width="764" height="508" src="${root.href}assets/${p.id}.webp" alt="" loading="lazy"><span><small class="micro">${t(p.area)}</small><strong>${t(p.name)}</strong></span></a>`).join('')}</div>
  <div class="footer-bar"><span>© 2026 Lesnar Tambun</span><a href="#top">${tr('Back to top','Kembali ke atas')}</a></div>`;
 for(const c of study.chapters)if(c.widget)draw(c.widget);
 track();
}
function switches(key,labels,selected,aria){
 return `<div class="switches" role="group" aria-label="${aria}">${labels.map((name,i)=>`<button data-control="${key}" data-value="${i}" aria-pressed="${i===selected}">${name}</button>`).join('')}</div>`;
}
function graphRows(values,max){
 return values.map(([label,n,display])=>`<div class="measure"><span>${label}</span><b>${display}</b></div><div class="rail"><div style="width:${100*n/max}%"></div></div>`).join('');
}
function draw(key){
 const w=$('#widget-'+key);
 if(key==='priority'){
  const priorities=[tr('Critical','Kritis'),tr('High','Tinggi'),tr('Medium','Sedang'),tr('Low','Rendah'),tr('All levels','Semua tingkat')];
  const table=[[209,1,0],[1869,215,94],[3781,1108,1406],[14667,1687,155]];
  const total=table.reduce((acc,row)=>acc.map((n,i)=>n+row[i]),[0,0,0]);
  const vals=table[state.priority]||total;
  const sum=vals.reduce((a,b)=>a+b);
  w.innerHTML=`<h3>${tr('Traffic by priority','Lalu lintas per prioritas')}</h3>
   ${switches(key,['P1','P2','P3','P4',tr('All','Semua')],state.priority,tr('Priority band','Tingkat prioritas'))}
   <div aria-live="polite">
    <div class="big-stat">${num(sum)}<small>${priorities[state.priority]} · ${num(sum/25192*100,2)}% ${tr('of scored traffic','dari total')}</small></div>
    ${graphRows(vals.map((n,i)=>[['TCP','UDP','ICMP'][i],n,num(n)]),sum)}
   </div>
   <p class="caption">${tr('Counts by protocol within the selected band. P1 is the highest priority.','Jumlah koneksi per protokol dalam tingkat yang dipilih. P1 adalah prioritas tertinggi.')}</p>`;
 }else if(key==='pricing'){
  const fields=[
   [tr('Vehicle age','Usia mobil'),-.23,tr('Older cars tended to have lower asking prices. This association was stronger than the one for mileage.','Mobil yang lebih tua cenderung ditawarkan dengan harga lebih rendah. Hubungan ini lebih kuat dibandingkan dengan jarak tempuh.')],
   [tr('Mileage','Jarak tempuh'),-.08,tr('There was little linear association between mileage and asking price. The odometer alone gave a limited basis for comparing listings.','Hubungan linear antara jarak tempuh dan harga penawaran sangat lemah. Angka odometer saja kurang memadai untuk membandingkan iklan.')],
   [tr('Feature count','Jumlah fitur'),.46,tr('Cars with more features listed tended to have higher asking prices. This was the strongest of the three associations.','Mobil dengan lebih banyak fitur yang tercantum di iklan cenderung ditawarkan dengan harga lebih tinggi. Hubungan ini paling kuat di antara ketiganya.')]
  ];
  const [label,r,description]=fields[state.pricing];
  const signed=(r<0?'−':'+')+num(Math.abs(r),2);
  w.innerHTML=`<h3>${tr('Correlation with asking price','Korelasi dengan harga penawaran')}</h3>
   ${switches(key,fields.map(x=>x[0]),state.pricing,tr('Compare a listing attribute','Pilih karakteristik mobil'))}
   <div aria-live="polite" aria-atomic="true">
    <div class="big-stat">${signed}<small>${label}</small></div>
    <div class="correlation-axis rail" aria-hidden="true"><i style="left:${50+50*Math.min(r,0)}%;width:${50*Math.abs(r)}%"></i></div>
    <div class="axis-labels" aria-hidden="true"><span>−1</span><span>0</span><span>+1</span></div>
    <p class="caption">${description}</p>
   </div>
   <p class="caption">${tr('The farther the value is from zero, the stronger the linear relationship. A negative sign means the two measures tend to move in opposite directions.','Semakin jauh nilainya dari nol, semakin kuat hubungan linearnya. Tanda negatif berarti kedua variabel cenderung bergerak berlawanan arah.')}</p>`;
 }else if(key==='comparison'){
  const metrics=[
   [[86.89,85.25],100,tr('Random Forest classified 53 of 61 cases correctly. XGBoost classified 52 correctly.','Random Forest mengklasifikasikan 53 dari 61 kasus dengan benar. XGBoost mengenali 52 kasus dengan benar.')],
   [[25,26],28,tr('XGBoost identified 26 of 28 positives, giving 92.86% recall. Each dot represents one positive case.','XGBoost mengenali 26 dari 28 kasus positif, menghasilkan recall 92,86%. Satu titik mewakili satu kasus positif.')],
   [[.9405,.9156],1,tr('Random Forest ranked positive cases more accurately across classification thresholds.','Random Forest lebih akurat dalam mengurutkan kasus positif di berbagai ambang klasifikasi.')]
  ];
  const [values,max,caption]=metrics[state.comparison];
  const names=['Random Forest','XGBoost'];
  const rows=values.map((n,i)=>[names[i],n,num(n,state.comparison===2?4:2)+(state.comparison===0?'%':'')]);
  w.innerHTML=`<h3>${tr('Compare the classifiers','Bandingkan hasil klasifikasi')}</h3>
   ${switches(key,[tr('Accuracy','Akurasi'),'Recall','ROC AUC'],state.comparison,tr('Metric','Metrik'))}
   <div aria-live="polite">
   ${state.comparison===1?values.map((n,i)=>`<div class="measure"><span>${names[i]}</span><b>${n} / 28</b></div><div class="dot-row" aria-hidden="true">${Array.from({length:28},(_,j)=>`<i class="${j<n?'on':''}"></i>`).join('')}</div>`).join(''):graphRows(rows,max)}
   <p class="caption">${caption}</p></div>`;
 }else if(key==='overlap'){
  w.innerHTML=`<h3>${tr('Try the Jaccard index','Coba indeks Jaccard')}</h3>
    <p class="caption">${tr('Illustration with two sets of five features. Move the slider to change how many features they share.','Ilustrasi dua kelompok berisi lima fitur. Geser untuk mengubah jumlah fitur yang sama.')}</p>
    <div class="feature-sets" aria-hidden="true"></div>
    <label for="common">${tr('Shared features','Fitur yang sama')} <output for="common"></output></label>
    <input id="common" type="range" min="0" max="5" step="1" value="${state.overlap}">
    <div class="calculation"></div>`;
  const update=()=>{
   const n=state.overlap;
   $('.feature-sets').innerHTML=[0,1].map(k=>`<div>${Array.from({length:5},(_,i)=>`<span class="${i<n?'same':''}">${String.fromCharCode(65+i+(k&&i>=n?5-n:0))}</span>`).join('')}</div>`).join('');
   w.querySelector('output').value=n+' / 5';
   $('.calculation').textContent='Jaccard = '+n+' / '+(10-n)+' = '+num(n/(10-n),3);
  };
  update();
  $('#common').oninput=e=>{state.overlap=Number(e.target.value);update()};
 }else if(key==='seasons'){
  const captions=[tr('The boxes show the middle half of each month’s hourly readings. Their center lines show the median, and circles mark outliers.','Kotak memuat separuh data yang berada di tengah distribusi setiap bulan. Garis di dalamnya menunjukkan median dan lingkaran menunjukkan pencilan.'),tr('December, January and February have wide boxes. In February the highest outlier approaches 1,000 µg/m³.','Desember, Januari, dan Februari memiliki kotak yang lebar. Pada Februari, pencilan tertinggi mendekati 1.000 µg/m³.'),tr('June, July and August have narrower boxes, but a few June readings still exceeded 500 µg/m³.','Kotak Juni, Juli, dan Agustus lebih sempit, tetapi beberapa pengukuran Juni masih melampaui 500 µg/m³.')];
  w.innerHTML=`<h3>${tr('PM2.5 by month','PM2.5 per bulan')}</h3>
   ${switches(key,[tr('All months','Semua bulan'),tr('Winter','Dingin'),tr('Summer','Panas')],state.season,tr('Season','Musim'))}
   <button class="plot season-${state.season}" data-figure="0" aria-haspopup="dialog" aria-label="${tr('Enlarge original plot','Perbesar grafik asli')}">
    <img width="857" height="545" src="${root.href}figures/months.jpg" alt="${study.figures[0][2]}"><span></span><span></span>${icon('expand')}</button>
   <p class="caption" aria-live="polite">${captions[state.season]}</p>`;
 }else if(key==='matrix'){
  const names=['PM2.5','PM10','SO₂','NO₂','CO','O₃'];
  const data=[[1,.88,.5,.69,.81,-.2],[.88,1,.5,.68,.73,-.15],[.5,.5,1,.49,.55,-.19],[.69,.68,.49,1,.74,-.52],[.81,.73,.55,.74,1,-.33],[-.2,-.15,-.19,-.52,-.33,1]];
  w.innerHTML=`<h3>${tr('Pollutant pairs','Pasangan polutan')}</h3>
   <div class="matrix"><span></span>${names.map(x=>`<b>${x}</b>`).join('')}
   ${data.map((row,i)=>`<b>${names[i]}</b>`+row.map((n,j)=>{
     const cell=num(n,2);
     const style=`style="--tile:${n<0?'#8cbee0':'#ff7031'};--weight:${Math.round(9+Math.abs(n)*87)}%"`;
     return i===j?'<span class="self">1</span>':`<button ${style} data-pair="${i},${j}" aria-label="${names[i]}, ${names[j]}, ${cell}">${cell}</button>`;
   }).join('')).join('')}</div>
   <div class="matrix-key"><span>${tr('Negative','Negatif')}</span><i></i><span>${tr('Positive','Positif')}</span></div>
   <div class="pair-result" aria-live="polite"></div>`;
  const showPair=()=>{
   const [i,j]=state.pair,coef=data[i][j];
   w.querySelectorAll('[data-pair]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pair===state.pair.join(',')));
   const explanation=coef<0?tr('When one concentration rose, the other tended to fall.','Ketika konsentrasi salah satunya naik, yang lain cenderung turun.'):tr('Their concentrations tended to rise and fall together.','Konsentrasi keduanya cenderung naik dan turun bersamaan.');
   $('.pair-result').innerHTML=`<div><strong>${names[i]} &amp; ${names[j]}</strong><b>r = ${num(coef,2)}</b></div><p>${explanation}</p>`;
  };
  showPair();
  w.querySelectorAll('[data-pair]').forEach(b=>b.onclick=()=>{state.pair=b.dataset.pair.split(',').map(Number);showPair()});
 }
}


function zoom(value){
 zoomed=value;
 const viewport=$('.canvas');
 viewport.classList.toggle('zoomed',value);
 $('#zoom').innerHTML=icon(value?'minus':'plus');
 $('#zoom').setAttribute('aria-label',value?tr('Fit image','Sesuaikan gambar'):tr('Zoom in','Perbesar'));
 viewport.scrollTop=viewport.scrollLeft=0;
}
function openFigure(i){
 const all=study.figures;
 state.figure=(i+all.length)%all.length;
 const [src,title,caption]=all[state.figure];
 $('#fig-title').textContent=title;
 $('.canvas img').src=root.href+'figures/'+src+'.jpg';
 $('.canvas img').alt=caption;
 $('.viewer-base').innerHTML=`<p aria-live="polite">${caption}</p><div>${all.map((f,j)=>`<button aria-label="${f[1]}" aria-pressed="${j===state.figure}" data-figure="${j}"><img alt="" src="${root.href}figures/${f[0]}.jpg"></button>`).join('')}</div>`;
 zoom(false);
 if(!box.open){box.showModal();$('#dismiss').focus({preventScroll:true})}
 else $('.viewer-base button[aria-pressed=true]').focus({preventScroll:true});
}
$('#dismiss').onclick=()=>box.close();
$('#zoom').onclick=$('.canvas img').onclick=()=>zoom(!zoomed);
box.addEventListener('keydown',e=>{
 if(zoomed||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();
 openFigure(state.figure+(e.key==='ArrowLeft'?-1:1));
});
box.onclick=e=>{
 if(e.target!==box)return;
 const r=box.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close();
};
const language=$('#language');
function languages(show){
 $('#languages').hidden=!show;
 language.setAttribute('aria-expanded',show);
}
function currentSection(){
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)return $('#sources');
 return $$('.chapters section').filter(s=>s.getBoundingClientRect().top<=Math.max(166,innerHeight*.3)).at(-1);
}
function track(){
 const range=document.documentElement.scrollHeight-innerHeight;
 $('.read-progress').style.transform=`scaleX(${Math.min(1,Math.max(0,scrollY/(range||1)))})`;
 const active=currentSection()||$('.chapters section');
 if(!active)return;
 $$('.toc-link').forEach(a=>{
  if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 });
 $('.mobile-toc summary span').textContent=tr('In this study','Isi studi')+' · '+$('.toc [aria-current]').textContent;
}
let frame;
function onScroll(){
 if(frame)return;
 frame=requestAnimationFrame(()=>{track();frame=null});
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',onScroll);
language.onclick=()=>languages($('#languages').hidden);
for(const button of $$('[data-lang]'))button.onclick=()=>{
 const prev=currentSection(),top=prev?.getBoundingClientRect().top;
 const opened=$$('.method[open]').map(d=>d.parentElement.id);
 lang=button.dataset.lang;
 try{localStorage.setItem('locale',lang)}catch{}
 languages(false);
 paint();
 for(const id of opened)$('#'+id+' .method').open=true;
 if(prev)window.scrollBy({top:$('#'+prev.id).getBoundingClientRect().top-top,behavior:'instant'});
 language.focus({preventScroll:true});
 track();
};
document.addEventListener('click',e=>{
 if(!e.target.closest('.locale'))languages(false);
 const toc=$('.mobile-toc');
 if(!e.target.closest('.mobile-toc')||e.target.closest('.toc-link'))toc.open=false;
 const control=e.target.closest('[data-control]');
 if(control){
  const key=control.dataset.control;
  state[key]=Number(control.dataset.value);
  draw(key);
  $('#widget-'+key+' [aria-pressed=true]').focus({preventScroll:true});
 }
 const figure=e.target.closest('[data-figure]');
 if(figure)openFigure(Number(figure.dataset.figure));
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||box.open)return;
 if(!$('#languages').hidden){languages(false);language.focus()}
 if($('.mobile-toc').open){$('.mobile-toc').open=false;$('.mobile-toc summary').focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('.locale'))languages(false)});
$('#share').onclick=async()=>{
 const note=$('.notification');
 clearTimeout(toast);
 const url=new URL(project.study,root).href;
 try{
  await navigator.clipboard.writeText(url);
  note.textContent=tr('Study link copied','Tautan studi disalin');
 }catch{
  note.innerHTML='<input readonly>';
  const input=note.firstElementChild;
  input.value=url;
  input.setAttribute('aria-label',tr('Study link','Tautan studi'));
  note.hidden=false;
  input.select();
 }
 note.hidden=false;
 toast=setTimeout(()=>note.hidden=true,3500);
};
// Keep the study's section links out of the browser's back stack.
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
 const target=$(a.hash);
 if(!target)return;
 e.preventDefault();
 history.replaceState(history.state,'',a.hash);
 target.setAttribute('tabindex','-1');
 target.focus({preventScroll:true});
 target.scrollIntoView({block:'start'});
});
$('#back-link').onclick=e=>{
 if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||!document.referrer)return;
 const from=new URL(document.referrer);
 if(from.origin===location.origin&&[root.pathname,root.pathname+'index.html'].includes(from.pathname)&&history.length>1){
  e.preventDefault();history.back();
 }
};
paint();
if(location.hash){
 const target=document.getElementById(location.hash.slice(1));
 if(target)target.scrollIntoView({behavior:'instant'});
}
