'use strict';

// Each chapter pairs the original result with a visual, an analysis control or a methods note.
function studyText(id){
 const v=gh+'network-intrusion-detection/blob/d8043063c67602357a6dde811cbd06addc5c68a9/';
 const a=gh+'proyek-analisis-data/blob/9be999561126d075de274a5689c8facea67d56c1/';
 const field=tr('Data analytics','Analisis data');
 const scope=tr('Limitations','Batasan');
 const code=tr('Source code','Kode sumber');
 const notes=tr('Analysis notebook','Notebook analisis');
 const dashboard=tr('Live dashboard','Dasbor interaktif');
 const byLink=type=>projects.find(p=>p.id===id).links.find(x=>x[0]===type)?.[1];
 if(id==='vinix7')return {
  topic:'VINIX7 · '+field,
  title:tr('Network intrusion & risk scoring','Deteksi intrusi & skor risiko jaringan'),
  intro:tr('Which connections should an analyst review first? I built a dashboard that turns simulated network traffic into a ranked queue.','Koneksi mana yang perlu ditinjau lebih dulu? Saya membuat dasbor yang mengurutkan koneksi dalam simulasi jaringan berdasarkan prioritas pemeriksaan.'),
  role:tr('Data Analyst Intern · PT Vinix Seven Aurum','Magang Data Analyst · PT Vinix Seven Aurum'),
  stats:[['5',tr('Classifiers compared','Model yang dibandingkan')],['4',tr('Priority levels','Tingkat prioritas')],['3',tr('Dashboard pages','Halaman dasbor')]],
  chapters:[
   {slug:'dataset',label:tr('Traffic patterns','Pola lalu lintas'),title:tr('Where did the anomalies occur?','Di layanan mana anomali paling banyak muncul?'),
    paragraphs:[
     tr('During my internship at VINIX7, I compared traffic patterns across services in a public network simulation from Kaggle. HTTP had the most connections, while the service labeled “private” had the most anomalies. Ranking services by traffic volume alone would have put HTTP first.','Selama magang di VINIX7, saya membandingkan pola lalu lintas antarlayanan menggunakan data simulasi jaringan dari Kaggle. HTTP memiliki koneksi terbanyak, sedangkan layanan berlabel “private” mencatat anomali terbanyak. Jika hanya melihat volume lalu lintas, HTTP akan menempati urutan pertama.'),
     tr('I compared five classification models and used Isolation Forest to flag unusual connections. Our team scored the labeled connections and grouped them by review priority.','Saya membandingkan lima model klasifikasi dan menggunakan Isolation Forest untuk menandai koneksi yang tidak biasa. Tim kami memberi skor pada koneksi berlabel dan mengelompokkannya berdasarkan prioritas pemeriksaan.'),
     tr('I built three pages in Looker Studio. The overview shows the scope of the queue, the traffic page breaks it down by protocol, and the model page ties the predictions to priority bands.','Saya membuat tiga halaman di Looker Studio. Halaman ringkasan memperlihatkan ukuran antrean, halaman lalu lintas merinci koneksi per protokol, dan halaman model menghubungkan hasil prediksi dengan tingkat prioritas.')],
    detail:[tr('How the dashboard calculates network health','Cara dasbor menghitung indeks kesehatan jaringan'),tr('The mean risk score was 23.14 out of 100. Subtracting that from 100 gives the displayed health index of 76.86. Both figures depend on the mix of records in this sample.','Rata-rata skor risiko sebesar 23,14 dari 100. Dasbor mengurangkan nilai ini dari 100 untuk memperoleh indeks kesehatan 76,86. Kedua angka bergantung pada komposisi sampel.')]},
   {slug:'queue',label:tr('Priority explorer','Prioritas koneksi'),title:tr('Which connections rose to the top?','Koneksi apa yang paling diprioritaskan?'),
    paragraphs:[tr('The benchmark labeled 11,743 connections as anomalies (46.6%). Isolation Forest flagged 2,520 at a 10% contamination setting. We then scaled its anomaly scores to a 0–100 range and assigned the highest priority, P1, to scores of at least 75. These three groups can overlap.','Label acuan menandai 11.743 koneksi sebagai anomali (46,6%). Dengan pengaturan kontaminasi 10%, Isolation Forest menandai 2.520 koneksi. Tim memetakan skor anomali ke skala 0–100 dan menetapkan prioritas tertinggi, P1, untuk skor minimal 75. Ketiga kelompok ini dapat beririsan.')],
    widget:'priority',
    after:tr('Of the 210 P1 records, 209 used TCP and one used UDP. Protocol alone does not establish why a record received its score.','Dari 210 koneksi P1, 209 menggunakan TCP dan satu menggunakan UDP. Jenis protokol saja belum menjelaskan penyebab tingginya skor.')},
   {slug:'evaluation',label:tr('Model evaluation','Evaluasi model'),title:tr('What did the classifier recognize?','Apa yang dikenali model klasifikasi?'),
    paragraphs:[tr('Isolation Forest ranked unusual connections. For a separate test, we compared Random Forest predictions with known labels on 5,039 held-out connections. It classified 99.80% correctly.','Isolation Forest mengurutkan koneksi berdasarkan tingkat kejanggalannya. Dalam pengujian terpisah, tim membandingkan prediksi Random Forest dengan label acuan pada 5.039 koneksi uji. Model mengklasifikasikan 99,80% dengan benar.')],
    note:tr('The reported 99.96% recall refers to normal traffic. The pipeline used normal connections as the positive class.','Angka recall 99,96% merujuk pada lalu lintas normal. Dalam proses klasifikasi ini, koneksi normal menjadi kelas positif.'),
    detail:[scope,tr('We used a single stratified split and built the category vocabulary from both files. Performance on unfamiliar traffic and the time an analyst might save in live operation remain untested.','Tim menggunakan satu pembagian data terstratifikasi dan menyusun daftar kategori dari kedua berkas. Kinerja pada lalu lintas baru dan penghematan waktu pemeriksaan dalam operasi nyata belum diuji.')]}
  ],
  figures:[
   ['overview',tr('Executive overview','Ringkasan eksekutif'),tr('The initial dashboard view shows 25,192 scored connections and a mean risk score of 23.14.','Tampilan awal dasbor menunjukkan 25.192 koneksi dengan skor risiko rata-rata 23,14.')],
   ['traffic',tr('Traffic analysis','Analisis lalu lintas'),tr('The protocol table provides the counts used in the priority explorer.','Tabel protokol memuat jumlah koneksi untuk setiap tingkat prioritas.')],
   ['models',tr('Model comparison','Perbandingan model'),tr('The team compared models on the validation set and plotted the distribution of risk scores.','Tim membandingkan model pada data validasi dan menampilkan distribusi skor risiko.')]
  ],
  links:[[dashboard,byLink('dashboard')],[code,byLink('code')],[notes,v+'Code%20Notebook.ipynb'],[tr('Dashboard totals (CSV)','Ringkasan dasbor (CSV)'),v+'looker-clone/data/dashboard_summary.csv'],[tr('Scoring pipeline','Proses penilaian'),v+'looker-clone/tools/run_notebook_pipeline.py']]
 };
 if(id==='depreciation')return {
  topic:'VINIX7 · '+field,
  title:tr('Used-car depreciation','Depresiasi mobil bekas'),
  intro:tr('Which tells us more about a used car’s asking price, its age or its mileage? During my VINIX7 internship, I worked with a team to compare listings across Indonesia.','Mana yang lebih berkaitan dengan harga penawaran mobil bekas, usia atau jarak tempuhnya? Selama magang di VINIX7, saya bersama tim membandingkan iklan mobil bekas di Indonesia.'),
  role:tr('Data Analyst Intern · PT Vinix Seven Aurum','Magang Data Analyst · PT Vinix Seven Aurum'),
  stats:[['609',tr('Used-car listings','Iklan mobil bekas')],['13',tr('Car makes','Merek mobil')],['2026',tr('Reference year','Tahun acuan')]],
  chapters:[
   {slug:'listings',label:tr('Preparing the data','Persiapan data'),title:tr('What makes two listings comparable?','Bagaimana membandingkan dua iklan mobil?'),
    paragraphs:[
     tr('A car advertised with “10.508 km” has travelled 10,508 kilometres in Indonesian notation. Reading the dot as a decimal point would understate its mileage by a factor of a thousand. We standardized those values before comparing the cars.','Angka “10.508 km” di iklan Indonesia berarti sepuluh ribu lima ratus delapan kilometer. Jika titik dibaca sebagai tanda desimal, jarak tempuh akan terlihat seribu kali lebih kecil. Kami menyeragamkan penulisannya sebelum membandingkan mobil.'),
     tr('We calculated each car’s age from its model year using 2026 as the reference year, counted the features in each listing and compared mean and median asking prices by age.','Kami menghitung usia mobil dari tahun kendaraan dengan 2026 sebagai tahun acuan. Kami juga menghitung jumlah fitur dalam setiap iklan, lalu membandingkan rata-rata dan median harga penawaran menurut usia mobil.')],
    detail:[scope,tr('Each listing captures an asking price at one point in time. We used differences between age groups to explore depreciation. The data cannot tell us what a buyer paid or how much an individual car lost in value each year.','Setiap iklan memuat harga penawaran pada satu waktu. Kami menggunakan selisih harga antarkelompok usia untuk menelaah depresiasi. Data ini tidak menunjukkan harga transaksi atau penurunan nilai tahunan mobil yang sama.')]},
   {slug:'comparison',label:tr('Age and mileage','Usia dan jarak tempuh'),title:tr('Age had a stronger link to price','Usia lebih berkaitan dengan harga'),
    paragraphs:[tr('Older cars generally had lower asking prices. Cars with similar mileage, however, were listed at a wide range of prices. We compared the strength of both relationships and checked how the number of listed features related to price.','Mobil yang lebih tua umumnya ditawarkan dengan harga lebih rendah. Harga mobil dengan jarak tempuh serupa justru cukup bervariasi. Kami membandingkan kedua hubungan ini dan memeriksa kaitan jumlah fitur dengan harga.')],
    widget:'pricing',
    after:tr('The number of listed features had the strongest correlation with price among these three measures. A car with more features may also differ in make, trim or age. These comparisons cannot isolate what a single feature is worth.','Di antara ketiga ukuran tersebut, jumlah fitur dalam iklan memiliki korelasi paling kuat dengan harga. Mobil dengan lebih banyak fitur bisa berbeda merek, varian, atau usia. Perbandingan ini belum cukup untuk menentukan nilai satu fitur.')},
   {slug:'benchmark',label:tr('Pricing guidance','Acuan harga'),title:tr('How should a marketplace compare cars?','Bagaimana menentukan acuan harga?'),
    paragraphs:[tr('Our team recommended using asking prices for cars of a similar make, age, mileage, transmission and feature set as a starting point. A buyer could then see whether a listing sits near the middle or at the edge of that range.','Tim kami menyarankan agar platform jual beli menggunakan harga penawaran mobil dengan merek, usia, jarak tempuh, transmisi, dan fitur serupa sebagai acuan awal. Pembeli kemudian dapat melihat apakah harga suatu iklan berada di tengah atau di ujung kisaran tersebut.')],
    note:tr('For two cars with similar mileage, I would check their model years and features before judging the price difference.','Saat membandingkan dua mobil dengan jarak tempuh serupa, saya akan memeriksa tahun dan fitur keduanya sebelum menilai selisih harga.'),
    detail:[tr('What the team modeled','Pemodelan oleh tim'),tr('We used ridge regression to explore how several characteristics related to asking price together. Vehicle age and manual transmission had negative coefficients, while the feature count had a positive coefficient. We used those patterns to inform our recommendation.','Kami menggunakan regresi Ridge untuk memeriksa hubungan beberapa karakteristik sekaligus dengan harga penawaran. Usia kendaraan dan transmisi manual memiliki koefisien negatif, sedangkan jumlah fitur memiliki koefisien positif. Pola ini menjadi salah satu pertimbangan dalam rekomendasi kami.')]}
  ],
  figures:[
   ['asking-age',tr('Asking prices by age','Harga menurut usia'),tr('Mean and median asking prices in millions of rupiah by vehicle age. The labels show how many cars were in each group.','Rata-rata dan median harga penawaran dalam juta rupiah menurut usia mobil. Label menunjukkan jumlah mobil per kelompok.')],
   ['asking-mileage',tr('Mileage and price','Jarak tempuh dan harga'),tr('Each dot represents one listing. The horizontal axis shows thousands of kilometres and the vertical axis shows millions of rupiah.','Setiap titik menunjukkan satu iklan. Sumbu horizontal menunjukkan ribuan kilometer dan sumbu vertikal menunjukkan juta rupiah.')],
   ['asking-correlation',tr('Correlation matrix','Matriks korelasi'),tr('The first row compares price with age, mileage, annual mileage and the number of listed features.','Baris pertama membandingkan harga dengan usia, jarak tempuh, jarak tempuh tahunan, dan jumlah fitur dalam iklan.')]
  ],
  credit:tr('The figures and findings come from our VINIX7 team presentation, “Analisis Depresiasi Mobil Bekas” (2026), on Indonesian used-car listings. The interactive comparison uses the rounded values from our correlation matrix.','Grafik dan temuan bersumber dari presentasi tim kami di VINIX7, “Analisis Depresiasi Mobil Bekas” (2026), mengenai iklan mobil bekas di Indonesia. Perbandingan interaktif menggunakan angka yang telah dibulatkan pada matriks korelasi tim.'),
  links:[]
 };
 if(id==='xai')return {
  topic:tr('Machine learning · Explainable AI','Machine learning · Explainable AI'),
  title:tr('Explaining heart disease predictions','Menjelaskan prediksi penyakit jantung'),
  intro:tr('If I change the input just a little, does the explanation still point to the same five features? I tested SHAP and LIME to find out.','Ketika masukan berubah sedikit, apakah penjelasan model masih menunjuk lima fitur yang sama? Saya mengujinya dengan SHAP dan LIME.'),
  role:tr('Undergraduate thesis · Universitas Brawijaya','Skripsi · Universitas Brawijaya'),
  stats:[['303',tr('Cleveland records','Rekaman Cleveland')],['20',tr('Cases tested for stability','Kasus uji stabilitas')],['30',tr('Input changes per case','Perubahan per kasus')]],
  chapters:[
   {slug:'models',label:tr('Model choice','Pemilihan model'),title:tr('Why I chose XGBoost','Alasan saya memilih XGBoost'),
    paragraphs:[tr('I started with 303 records and 13 predictors from the Cleveland heart disease dataset. I reserved 61 records for testing, including 28 positive cases. Two classifiers stood out, depending on how I measured success.','Saya menggunakan 303 rekaman dan 13 prediktor dari data penyakit jantung Cleveland. Saya menyisihkan 61 rekaman untuk pengujian, termasuk 28 kasus positif. Dua model menunjukkan keunggulan pada ukuran kinerja yang berbeda.')],
    widget:'comparison',
    after:tr('I wanted to explain a model that caught more of the positive cases. XGBoost identified one more than Random Forest, so I chose it for the next experiment.','Untuk eksperimen selanjutnya, saya memilih XGBoost karena model ini mengenali satu kasus positif lebih banyak daripada Random Forest.'),
    detail:[tr('Preprocessing and validation','Prapemrosesan dan validasi'),tr('I separated the test set first, fitted numerical and categorical transformations to training data and applied SMOTE inside the training folds. Stratified cross-validation guided parameter selection before the final holdout evaluation.','Saya memisahkan data uji terlebih dahulu, menyesuaikan transformasi numerik dan kategoris pada data latih, lalu menerapkan SMOTE di dalam setiap lipatan pelatihan. Saya menggunakan validasi silang terstratifikasi untuk memilih parameter sebelum evaluasi akhir.')]},
   {slug:'stability',label:tr('Explanation stability','Stabilitas penjelasan'),title:tr('Would the same five features stay on top?','Apakah lima fitur teratas tetap sama?'),
    paragraphs:[tr('For each of 20 inputs, I recorded the five most important features from each method. I made 30 small changes per input, then compared each new top five with that method’s original set. The Jaccard index divides the number of shared features by the number of distinct features in either set.','Pada masing-masing dari 20 masukan, saya mencatat lima fitur terpenting menurut tiap metode. Saya membuat 30 perubahan kecil per masukan, lalu membandingkan lima fitur baru dengan lima fitur awal dari metode yang sama. Indeks Jaccard membagi jumlah fitur yang sama dengan jumlah fitur unik pada gabungan kedua himpunan.')],
    widget:'overlap',
    note:tr('SHAP retained a more consistent set of features. Its mean Jaccard score was 0.7184, compared with 0.6103 for LIME.','SHAP mempertahankan kumpulan fitur yang lebih konsisten. Rata-rata indeks Jaccard SHAP sebesar 0,7184 dan LIME sebesar 0,6103.'),
    after:tr('The methods also showed positive rank agreement (Spearman ρ = 0.7887). That measures how similarly the methods order features. Stability measures how each method responds to changes in the input.','Kedua metode juga menunjukkan kesesuaian peringkat positif (Spearman ρ = 0,7887). Angka ini mengukur kemiripan urutan fitur antarmetode. Stabilitas mengukur respons setiap metode terhadap perubahan masukan.')},
   {slug:'interpretation',label:tr('Interpretation','Interpretasi'),title:tr('What an explanation can tell us','Makna penjelasan model'),
    paragraphs:[tr('Across the sample, the encoded indicators ca_0.0 and cp_4.0 ranked highest by mean absolute SHAP value, followed by age. This ranking describes the size of contributions to the model’s output. It cannot establish clinical causes.','Dalam sampel ini, indikator hasil pengodean ca_0.0 dan cp_4.0 memiliki rata-rata nilai absolut SHAP tertinggi, disusul usia. Urutan ini menunjukkan besar kontribusi terhadap keluaran model. Urutan tersebut tidak membuktikan hubungan sebab akibat secara klinis.'),
     tr('A language model found partial agreement in the meaning of the explanations. A domain expert reviewed how interpretable they were. We examined one historical dataset, and the study did not assess clinical outcomes or deployment.','Penilaian model bahasa menemukan sebagian kesamaan makna di antara penjelasan. Seorang pakar meninjau kemudahan interpretasinya. Studi ini menggunakan satu kumpulan data historis dan tidak mengevaluasi hasil klinis maupun penerapan di lapangan.')]}
  ],
  figures:[
   ['roc',tr('ROC curves','Kurva ROC'),tr('Random Forest had an ROC AUC of 0.9405 and XGBoost 0.9156 on 61 held-out cases.','Pada 61 kasus uji, ROC AUC Random Forest sebesar 0,9405 dan XGBoost sebesar 0,9156.')],
   ['stability',tr('SHAP versus LIME','SHAP dan LIME'),tr('Mean Jaccard overlap across 30 perturbations per case.','Rata-rata kesamaan fitur menurut indeks Jaccard pada 30 perubahan per kasus.')],
   ['features',tr('Feature contributions','Kontribusi fitur'),tr('Features ordered by mean absolute SHAP value across the sample.','Fitur diurutkan berdasarkan rata-rata nilai absolut SHAP pada sampel.')]
  ],
  credit:tr('Research by Lesnar Tambun, Nanang Yudi Setiawan and Hariz Farisi.','Penelitian oleh Lesnar Tambun, Nanang Yudi Setiawan, dan Hariz Farisi.'),
  links:[[tr('Read publication','Baca publikasi'),byLink('paper')]]
 };
 return {
  topic:field+' · '+tr('Exploratory analysis','Eksplorasi data'),
  title:tr('Air quality in Beijing','Kualitas udara di Beijing'),
  intro:tr('When does fine-particle pollution rise? I followed four years of hourly readings at Wanshouxigong station to see how PM2.5 changes with the seasons.','Kapan polusi partikel halus meningkat? Saya menelusuri empat tahun pengukuran per jam di stasiun Wanshouxigong untuk melihat perubahan PM2.5 antarmusim.'),
  role:tr('Independent study · Dicoding / DBS Foundation','Studi independen · Dicoding / DBS Foundation'),
  stats:[[num(35064),tr('Hourly observations','Pengamatan per jam')],['696',tr('Missing PM2.5 readings','Nilai PM2.5 yang kosong')],['6',tr('Pollutants compared','Polutan yang dibandingkan')]],
  chapters:[
   {slug:'seasons',label:tr('Seasonal patterns','Pola musiman'),title:tr('Winter brought higher PM2.5 levels','PM2.5 lebih tinggi saat musim dingin'),
    paragraphs:[tr('I grouped the hourly readings from March 2013 through February 2017 by calendar month. For each month I wanted to see both the usual range and the unusually polluted hours that an average can hide.','Saya mengelompokkan pengukuran per jam dari Maret 2013 hingga Februari 2017 berdasarkan bulan. Saya ingin melihat rentang yang umum sekaligus jam dengan polusi sangat tinggi yang bisa tersamarkan oleh nilai rata-rata.')],
    widget:'seasons',
    after:tr('At this station, winter months generally had higher concentrations and a wider spread. Even in summer, isolated hours reached well above the typical range. One station cannot represent all of Beijing.','Di stasiun ini, konsentrasi pada musim dingin cenderung lebih tinggi dan lebih bervariasi. Bahkan pada musim panas ada beberapa jam dengan nilai jauh di atas rentang umum. Satu stasiun tidak mewakili seluruh Beijing.')},
   {slug:'matrix',label:tr('Pollutant correlations','Korelasi polutan'),title:tr('Which pollutants moved together?','Polutan apa yang berubah bersamaan?'),
    paragraphs:[tr('I compared hourly concentrations across six pollutants using Pearson correlation. Select a pair to see how closely its readings moved together over the four years.','Saya membandingkan konsentrasi enam polutan per jam dengan korelasi Pearson. Pilih sepasang polutan untuk melihat hubungan keduanya selama empat tahun.')],
    widget:'matrix',
    after:tr('PM2.5 tended to rise alongside carbon monoxide and nitrogen dioxide. Finding a shared emissions source would require additional evidence.','Kadar PM2.5 cenderung naik bersama karbon monoksida dan nitrogen dioksida. Untuk menentukan apakah sumber emisinya sama, kita memerlukan bukti tambahan.')},
   {slug:'reproduce',label:tr('Reproducibility','Reproduksi analisis'),title:tr('Why the dashboard can look different','Mengapa hasil dasbor bisa berbeda'),
    paragraphs:[tr('Of 35,064 hourly rows, 696 had no PM2.5 measurement. In the notebook, I filled gaps with the last observed reading before calculating distributions and correlations. The Streamlit dashboard starts from the raw series, so identical date ranges can produce different values.','Dari 35.064 baris data per jam, 696 tidak memiliki nilai PM2.5. Di notebook, saya mengisi kekosongan dengan pengamatan terakhir sebelum menghitung distribusi dan korelasi. Dasbor Streamlit menggunakan data mentah sehingga rentang tanggal yang sama bisa menghasilkan nilai berbeda.')],
    detail:[tr('How the date filter works','Cara kerja filter tanggal'),tr('The filter treats the end date as midnight at the start of that day. Later hours on the end date are excluded. The saved notebook contains the full-period figures used here.','Filter membaca tanggal akhir sebagai pukul 00.00 di awal hari tersebut. Jam sesudahnya pada hari yang sama tidak disertakan. Notebook memuat grafik untuk seluruh periode yang ditampilkan di sini.')]}
  ],
  figures:[
   ['months',tr('Monthly PM2.5','PM2.5 bulanan'),tr('Hourly PM2.5 grouped by calendar month, in micrograms per cubic metre.','Kadar PM2.5 per jam menurut bulan, dalam mikrogram per meter kubik.')],
   ['correlations',tr('Correlation matrix','Matriks korelasi'),tr('Pearson correlations after filling gaps with the last recorded value.','Korelasi Pearson setelah nilai kosong diisi dengan pengamatan terakhir.')]
  ],
  links:[[dashboard,byLink('dashboard')],[notes,byLink('notebook')],[tr('Station data (CSV)','Data stasiun (CSV)'),a+'data/PRSA_Data_Wanshouxigong_20130301-20170228.csv'],[tr('Dashboard code','Kode dasbor'),a+'dashboard/dashboard.py'],[code,byLink('code')]]
 };
}
