'use strict';
// Values are tied to the evaluations documented in the case studies.
function renderChart(p,selected=0){
 const views={
  groundedrag:[
   {tab:tr('Questions','Pertanyaan'),title:tr('Coverage of the 43 test questions','Cakupan 43 pertanyaan uji'),max:43,
    rows:[[tr('With evidence','Ada rujukan'),35],[tr('Outside the sources','Di luar sumber'),8]],
    note:tr('The assistant declined all 8 questions without evidence.','Asisten menolak menjawab 8 dari 8 pertanyaan tanpa rujukan.')},
   {tab:tr('Faithfulness','Faithfulness'),title:tr('Mean faithfulness score','Rata-rata skor faithfulness'),max:100,unit:'%',
    rows:[[tr('LLM judge','Penilaian LLM'),95.2]],
    note:tr('The judge assessed whether the retrieved passages support the answer. This score measures consistency with the sources.','Penilai mengukur seberapa jauh jawaban didukung kutipan yang ditemukan. Skor ini menunjukkan kesesuaian dengan sumber.')}
  ],
  vinix7:[
   {tab:tr('Risk levels','Tingkat risiko'),title:tr('Connections by review priority','Koneksi menurut prioritas pemeriksaan'),max:16509,
    rows:[['P1',210],['P2',2178],['P3',6295],['P4',16509]],
    note:tr('P1 is the highest priority. Each connection belongs to one group.','P1 adalah prioritas tertinggi. Setiap koneksi masuk ke satu kelompok.')},
   {tab:tr('Review queue','Prioritas'),title:tr('Share of 25,192 scored records','Porsi dari 25.192 data yang dinilai'),max:25192,
    rows:[[tr('Anomaly label','Label anomali'),11743],[tr('Isolation Forest flags','Ditandai model'),2520],[tr('Top priority (P1)','Prioritas P1'),210]],
    note:tr('These measures overlap. P1 refers to risk scores of 75 or higher on a 100-point scale.','Ketiga ukuran bisa beririsan. P1 berarti skor risiko setidaknya 75 dari 100.')}
  ],
  xai:[
   {tab:tr('Stability','Stabilitas'),title:tr('Average overlap of the top five features','Rata-rata kesamaan lima fitur teratas'),max:1,
    rows:[['SHAP',.7184],['LIME',.6103]],
    note:tr('Each of 20 cases was tested with 30 small changes. An overlap of 1 means the five features were identical.','Setiap kasus dari 20 kasus diuji dengan 30 perubahan kecil. Skor 1 berarti kelima fitur sama.')},
   {tab:tr('Accuracy','Akurasi'),title:tr('Accuracy on 61 held-out cases','Akurasi pada 61 kasus uji'),max:100,unit:'%',
    rows:[['Random Forest',86.89],['XGBoost',85.25]],
    note:tr('Random Forest had higher overall accuracy on this test set.','Random Forest memiliki akurasi keseluruhan lebih tinggi pada data uji ini.')},
   {tab:tr('Recall','Recall'),title:tr('Positive cases identified out of 28','Kasus positif yang dikenali dari 28 kasus'),max:28,
    rows:[['Random Forest',25],['XGBoost',26]],
    note:tr('I chose XGBoost for the explanation study because it identified one more positive case.','Saya memilih XGBoost untuk menguji penjelasan karena model ini mengenali satu kasus positif lebih banyak.')}
  ]
 }[p.id];
 if(!views)return;
 const view=views[selected];
 const number=n=>n.toLocaleString(tr('en-US','id-ID'),{maximumFractionDigits:4});
 const chart=$('#chart');
 chart.innerHTML=`
  <div role="group" aria-label="${tr('Compare results','Bandingkan hasil')}">
  ${views.map((v,i)=>`<button aria-pressed="${selected===i}">${v.tab}</button>`).join('')}
  </div>
  <div aria-live="polite" aria-atomic="true">
   <strong>${view.title}</strong>
   ${view.rows.map(([name,n])=>`<div class="bar-label"><span>${name}</span><span>${number(n)}${view.unit||''}</span></div>
   <div class="track"><div style="width:${100*n/view.max}%"></div></div>`).join('')}
   <p>${view.note}</p>
  </div>`;
 $$('#chart button').forEach((button,index)=>button.addEventListener('click',()=>{
  if(index===selected)return;
  renderChart(p,index);
  $$('#chart button')[index].focus({preventScroll:true});
 }));
}
