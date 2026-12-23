'use strict';
const gh = 'https://github.com/leesnar/';
const projects = [
 {
  id:'groundedrag', field:'ai', area:['Generative AI','AI Generatif'], name:'GroundedRAG',
  summary:['An AI assistant that answers fish farmers’ questions with citations from seven technical guides.','Asisten AI untuk pembudi daya ikan dan udang dengan rujukan dari tujuh panduan teknis.'],
  role:['Independent project · AI engineering','Proyek mandiri · Rekayasa AI'],
  question:['How can fish and shrimp farmers check where advice about feed, disease or water quality comes from?','Bagaimana pembudi daya ikan dan udang bisa memeriksa sumber saran tentang pakan, penyakit, atau kualitas air?'],
  work:['I built a retrieval system over seven FAO and CGIAR technical documents. A FastAPI service retrieves relevant passages and asks a language model to cite them. If the passages don’t support an answer, the assistant says so.','Saya membangun sistem pencarian dari tujuh dokumen teknis FAO dan CGIAR. Layanan FastAPI mengambil kutipan yang relevan dan meminta model bahasa mencantumkan rujukannya. Jika bukti tidak cukup, asisten menyatakannya secara terbuka.'],
  result:['An LLM judge gave the answers a mean faithfulness score of 95.2%. Of 43 test questions, 35 had supporting evidence. The assistant correctly declined all eight that fell outside the documents.','Model bahasa yang bertindak sebagai penilai memberi skor faithfulness rata-rata 95,2%. Dari 43 pertanyaan uji, 35 memiliki bukti pendukung. Asisten menolak dengan tepat kedelapan pertanyaan yang tidak memiliki rujukan.'],
  tools:['RAG','FastAPI','LangChain','Chroma','Hugging Face Spaces'],
  links:[['demo','https://huggingface.co/spaces/snarrr/groundedRAG'],['code',gh+'GroundedRAG'],['evaluation',gh+'GroundedRAG/blob/ae9719b5f633ccce393301ba0c04b59ed6b9ef06/eval/results/report.md']]
 },
 {
  id:'vinix7',study:'projects/network-intrusion-risk-scoring/',field:'data',area:['Risk scoring','Skor risiko'],name:['VINIX7 Network Analytics','Analisis Jaringan VINIX7'],
  summary:['I built a Looker Studio dashboard to prioritize unusual connections in simulated network traffic.','Saya membuat dasbor Looker Studio untuk menentukan prioritas pemeriksaan koneksi yang tidak biasa dalam simulasi jaringan.'],
  role:['Data Analyst Intern · PT Vinix Seven Aurum','Magang Data Analyst · PT Vinix Seven Aurum'],
  question:['Does the busiest service also have the most anomalies?','Apakah layanan tersibuk juga mencatat anomali terbanyak?'],
  work:['I compared five classifiers and used Isolation Forest to identify unusual connections in a public network simulation. I built a three-page Looker Studio dashboard with filters for protocol, service and review priority.','Saya membandingkan lima model klasifikasi dan menggunakan Isolation Forest untuk mengidentifikasi koneksi yang tidak biasa pada data simulasi jaringan publik. Saya membuat dasbor tiga halaman di Looker Studio dengan filter protokol, layanan, dan prioritas pemeriksaan.'],
  result:['HTTP had the most connections, while the service labeled “private” had the most anomalies. The dashboard groups connections into four priority levels so reviewers can start with the highest risk scores.','HTTP mencatat koneksi terbanyak, sedangkan layanan berlabel “private” mencatat anomali terbanyak. Dasbor mengelompokkan koneksi ke dalam empat tingkat prioritas agar pemeriksaan bisa dimulai dari skor risiko tertinggi.'],
  tools:['Looker Studio','Python','scikit-learn','Random Forest','Isolation Forest'],
  links:[['dashboard','https://datastudio.google.com/reporting/84f35273-54e0-43ab-8299-20e5a075e41f'],['code',gh+'network-intrusion-detection']]
 },
 {
  id:'xai',study:'projects/xai-validation-framework/',field:'ai',area:['Explainable AI','Explainable AI'],name:'XAI Validation Framework',
  summary:['My thesis tested whether SHAP and LIME gave consistent explanations after small changes to the data.','Skripsi saya menguji konsistensi penjelasan SHAP dan LIME saat data masukan sedikit berubah.'],
  role:['Undergraduate thesis · Universitas Brawijaya','Skripsi · Universitas Brawijaya'],
  question:['If an input changes slightly, does a model explanation still point to the same five features?','Jika data masukan sedikit berubah, apakah penjelasan model masih menunjuk lima fitur yang sama?'],
  work:['I compared classifiers on the Cleveland dataset of 303 records. XGBoost identified 26 of 28 positive cases on a 61-record holdout. I then varied the inputs 30 times for each of 20 cases and compared the top five features from SHAP and LIME.','Saya membandingkan model klasifikasi pada 303 rekaman data Cleveland. XGBoost mengenali 26 dari 28 kasus positif pada 61 data uji. Lalu saya mengubah masukan 30 kali untuk masing-masing dari 20 kasus dan membandingkan lima fitur teratas dari SHAP dan LIME.'],
  result:['The mean Jaccard overlap was 0.7184 for SHAP and 0.6103 for LIME. A value of 1 means that all five features stayed the same. SHAP produced more consistent explanations in this experiment.','Rata-rata indeks Jaccard mencapai 0,7184 untuk SHAP dan 0,6103 untuk LIME. Nilai 1 berarti kelima fitur tetap sama. Dalam eksperimen ini, penjelasan SHAP lebih konsisten.'],
  tools:['XGBoost','SHAP','LIME','Random Forest'],
  links:[['paper','https://garuda.kemdiktisaintek.go.id/documents/detail/6714990']]
 },
 {
  id:'air',study:'projects/air-quality-analysis/',field:'data',area:['Exploratory analysis','Eksplorasi data'],name:['Beijing Air Quality','Kualitas Udara Beijing'],
  summary:['Four years of hourly readings reveal a winter pattern in Beijing’s fine-particle pollution.','Empat tahun data per jam memperlihatkan pola polusi partikel halus pada musim dingin di Beijing.'],
  role:['Independent study · Dicoding / DBS Foundation','Studi independen · Dicoding / DBS Foundation'],
  question:['When did PM2.5 concentrations rise at the Wanshouxigong station, and which pollutants tended to rise with them?','Kapan kadar PM2.5 di stasiun Wanshouxigong meningkat, dan polutan apa yang ikut naik?'],
  work:['I explored 35,064 hourly records from March 2013 through February 2017. I filled the 696 missing PM2.5 readings with the previous observations, then built a dashboard to compare monthly distributions and correlations across six pollutants.','Saya menelusuri 35.064 rekaman per jam dari Maret 2013 hingga Februari 2017. Saya mengisi 696 nilai PM2.5 yang kosong dengan pengamatan sebelumnya, lalu membuat dasbor untuk membandingkan distribusi bulanan dan korelasi enam polutan.'],
  result:['Winter months tended to have higher PM2.5 concentrations at this station. PM2.5 also tended to rise with carbon monoxide and nitrogen dioxide. These relationships alone can’t identify a common source.','Di stasiun ini, kadar PM2.5 cenderung lebih tinggi saat musim dingin. Kadarnya juga cenderung naik bersama karbon monoksida dan nitrogen dioksida. Korelasi ini saja belum cukup untuk menentukan sumber emisi.'],
  tools:['Pandas','Streamlit','Seaborn'],
  links:[['dashboard','https://submission-air-quality.streamlit.app/'],['code',gh+'proyek-analisis-data'],['notebook',gh+'proyek-analisis-data/blob/9be999561126d075de274a5689c8facea67d56c1/notebook.ipynb']]
 },
 {
  id:'pilahin',field:'ai',area:['Computer vision','Visi komputer'],name:['Pilahin Waste Classifier','Klasifikasi Sampah Pilahin'],
  summary:['A web app that classifies waste from an uploaded photo or a webcam image.','Aplikasi web yang mengklasifikasikan sampah dari foto unggahan atau kamera.'],
  role:['Model deployment · Coding Camp 2025 team project','Implementasi model · Proyek tim Coding Camp 2025'],
  question:['How can someone try a waste classification model directly in a web browser?','Bagaimana pengguna bisa mencoba klasifikasi sampah langsung di peramban?'],
  work:['I was responsible for deploying our team’s model. I connected its TensorFlow.js predictions to the web interface and handled two sources of input, file uploads and webcam images.','Saya bertanggung jawab atas penerapan model tim. Saya menghubungkan prediksi TensorFlow.js ke antarmuka web dan menangani dua sumber masukan, yaitu unggahan berkas dan gambar dari kamera.'],
  result:['The team’s web app can display the model’s predicted waste category for either input. My part of the project focused on getting predictions into the user interface.','Aplikasi tim dapat menampilkan prediksi kategori sampah dari kedua jenis masukan. Kontribusi saya berfokus pada integrasi prediksi ke antarmuka pengguna.'],
  tools:['TensorFlow.js','JavaScript'],links:[['team','https://github.com/ArayaFeisa/Pilahin']]
 },
 {
  id:'depreciation',study:'projects/used-car-depreciation/',field:'data',area:['Pricing analysis','Analisis harga'],name:['Used-Car Depreciation','Depresiasi Mobil Bekas'],
  summary:['My team and I compared asking prices to see how vehicle age, mileage and features relate to used-car values.','Bersama tim, saya membandingkan harga penawaran mobil bekas berdasarkan usia, jarak tempuh, dan fitur kendaraan.'],
  role:['Data Analyst Intern · PT Vinix Seven Aurum','Magang Data Analyst · PT Vinix Seven Aurum'],
  question:['Which tells us more about a used car’s asking price, its age or its mileage?','Mana yang lebih berkaitan dengan harga penawaran mobil bekas, usia atau jarak tempuhnya?'],
  work:['At VINIX7, I worked with teammates to analyze Indonesian used-car listings. We standardized mileage, grouped cars by age and compared asking prices across makes and feature sets.','Selama magang di VINIX7, saya bekerja bersama tim untuk menganalisis iklan mobil bekas di Indonesia. Kami menyeragamkan format jarak tempuh, mengelompokkan mobil berdasarkan usia, lalu membandingkan harga penawaran menurut merek dan fitur.'],
  result:['Asking prices had a stronger relationship with age than with mileage. We recommended comparing cars of similar age, make, mileage, transmission and features when estimating a price range.','Harga penawaran lebih erat kaitannya dengan usia mobil daripada jarak tempuh. Kami menyarankan agar kisaran harga mengacu pada mobil dengan usia, merek, jarak tempuh, transmisi, dan fitur yang serupa.'],
  tools:[['Data cleaning','Pembersihan data'],['Exploratory analysis','Eksplorasi data'],['Correlation','Korelasi'],['Ridge regression','Regresi Ridge']],links:[]
 },
 {
  id:'etl',field:'data',area:['Data pipelines','Pipeline data'],name:['Fashion ETL Pipeline','Pipeline ETL Produk Fesyen'],
  summary:['A Python pipeline that prepares product records for spreadsheets and SQL analysis.','Pipeline Python yang menyiapkan data produk untuk lembar kerja dan analisis SQL.'],
  role:['Independent project · Data engineering','Proyek mandiri · Rekayasa data'],
  question:['How can the same product data support both spreadsheet users and SQL analysis?','Bagaimana data produk yang sama bisa digunakan di lembar kerja dan untuk analisis SQL?'],
  work:['I built a Python pipeline to clean fashion product records, convert prices and validate the data before export. I used pytest to test the pipeline.','Saya membuat pipeline Python untuk membersihkan data produk fesyen, mengonversi harga, dan memvalidasi data sebelum ekspor. Saya menggunakan pytest untuk menguji pipeline.'],
  result:['The same cleaned records can go to CSV, Google Sheets or PostgreSQL, so each workflow starts with the same data.','Data yang telah dibersihkan bisa disimpan sebagai CSV, di Google Sheets, atau di PostgreSQL. Ketiganya memakai data awal yang sama.'],
  tools:['Python','Pandas','pytest','PostgreSQL','Google Sheets'],links:[['code',gh+'etl-data-pipeline']]
 },
 {
  id:'food',field:'ai',area:['Computer vision','Visi komputer'],name:['Food Image Classifier','Klasifikasi Foto Makanan'],
  summary:['A MobileNetV2 classifier adapted for three food categories on web and mobile.','Model MobileNetV2 untuk mengenali tiga kategori makanan di web dan perangkat seluler.'],
  role:['Independent project · Deep learning','Proyek mandiri · Deep learning'],
  question:['Can a pre-trained image model specialize in a small set of food categories?','Bisakah model citra yang sudah terlatih mengenali sejumlah kategori makanan tertentu?'],
  work:['I used transfer learning to adapt MobileNetV2 to three categories from the Food-101 dataset, then prepared exports for two deployment environments.','Saya menerapkan transfer learning pada MobileNetV2 untuk tiga kategori dari kumpulan data Food-101, lalu menyiapkan ekspor untuk dua lingkungan penggunaan.'],
  result:['I exported the classifier in TensorFlow.js format for browsers and TFLite for mobile devices. Its scope is limited to the three selected categories.','Saya mengekspor model ke format TensorFlow.js untuk peramban dan TFLite untuk perangkat seluler. Cakupannya terbatas pada tiga kategori terpilih.'],
  tools:['TensorFlow','MobileNetV2','TensorFlow.js','TFLite'],links:[['code',gh+'proyek-klasifikasi-gambar']]
 },
 {
  id:'tokopedia',field:'ai',area:['Language processing','Pemrosesan bahasa'],name:['Tokopedia Review Sentiment','Sentimen Ulasan Tokopedia'],
  summary:['A comparison of three neural networks for Indonesian app reviews.','Perbandingan tiga jaringan saraf untuk analisis ulasan aplikasi berbahasa Indonesia.'],
  role:['Independent project · NLP','Proyek mandiri · NLP'],
  question:['How do different neural networks handle sentiment in Indonesian app reviews?','Bagaimana berbagai jaringan saraf menangani sentimen dalam ulasan aplikasi berbahasa Indonesia?'],
  work:['I cleaned Tokopedia reviews, assigned sentiment labels using a lexicon and compared LSTM, CNN and bidirectional GRU models on the labeled text.','Saya membersihkan ulasan Tokopedia, memberi label sentimen dengan leksikon, lalu membandingkan model LSTM, CNN, dan GRU dua arah pada teks berlabel.'],
  result:['The project compares three architectures against the same labeling method. The labels reflect the lexicon’s interpretation of the reviews, which can miss context.','Proyek ini membandingkan tiga arsitektur dengan metode pelabelan yang sama. Label berasal dari interpretasi leksikon yang dapat melewatkan konteks ulasan.'],
  tools:['Python','TensorFlow','LSTM','CNN','BiGRU'],links:[['code',gh+'proyek-analisis-sentimen']]
 },
 {
  id:'movies',field:'ai',area:['Recommenders','Rekomendasi'],name:['Movie Recommendations','Rekomendasi Film'],
  summary:['A MovieLens prototype that compares film similarity with viewer rating patterns.','Prototipe MovieLens yang membandingkan kemiripan film dengan pola penilaian penonton.'],
  role:['Independent project · Machine learning','Proyek mandiri · Machine learning'],
  question:['What changes when recommendations depend on viewer preferences instead of a film’s characteristics?','Apa yang berubah jika rekomendasi didasarkan pada selera penonton dibandingkan dengan karakteristik film?'],
  work:['I used MovieLens to compare content-based recommendations and collaborative filtering. One approach uses attributes of films, while the other uses patterns in viewer ratings.','Saya menggunakan MovieLens untuk membandingkan rekomendasi berbasis konten dan collaborative filtering. Pendekatan pertama menggunakan atribut film, sedangkan pendekatan kedua melihat pola penilaian pengguna.'],
  result:['The prototype offers two ways to explore recommendations on a common dataset. The repository contains the implementation of both methods.','Prototipe ini memberi dua cara untuk mengeksplorasi rekomendasi dengan kumpulan data yang sama. Repositori memuat implementasi kedua metode.'],
  tools:['MovieLens','Collaborative filtering','Content-based filtering'],links:[['code',gh+'proyek-sistem-rekomendasi']]
 },
 {
  id:'diabetes',field:'ai',area:['Predictive modeling','Pemodelan prediktif'],name:['Diabetes Risk Classification','Klasifikasi Risiko Diabetes'],
  summary:['A comparison of three classifiers and the predictors they use on the PIMA dataset.','Perbandingan tiga model klasifikasi dan prediktor yang digunakan pada data PIMA.'],
  role:['Independent project · Machine learning','Proyek mandiri · Machine learning'],
  question:['How do three classification approaches differ when they use the same health dataset?','Apa perbedaan tiga pendekatan klasifikasi pada kumpulan data kesehatan yang sama?'],
  work:['I compared K-nearest neighbors, Random Forest and AdaBoost on the PIMA dataset. I also examined which predictors informed the classifications.','Saya membandingkan K-nearest neighbors, Random Forest, dan AdaBoost pada data PIMA. Saya juga memeriksa prediktor yang digunakan dalam proses klasifikasi.'],
  result:['The analysis documents the model comparison and the predictors behind the outputs. Its scope is an experiment on the PIMA dataset.','Analisis mendokumentasikan perbandingan model serta prediktor di balik hasilnya. Ruang lingkup eksperimen terbatas pada data PIMA.'],
  tools:['KNN','Random Forest','AdaBoost'],links:[['code',gh+'project-predictive-analytics']]
 }
];
const experiences=[
 {date:['Apr – Jun 2026','Apr – Jun 2026'],title:['Data Analyst Intern','Magang Data Analyst'],place:'PT Vinix Seven Aurum (VINIX7)',text:['I compared anomaly patterns across network services and built a Looker Studio dashboard to prioritize connections for review. I also worked with teammates to analyze used-car depreciation and recommend how to compare asking prices.','Saya membandingkan pola anomali antarlayanan jaringan dan membuat dasbor Looker Studio untuk menentukan prioritas pemeriksaan koneksi. Bersama tim, saya juga menganalisis depresiasi mobil bekas dan menyusun rekomendasi untuk membandingkan harga penawaran.'],actions:[['vinix7',['Network analytics','Analisis jaringan']],['depreciation',['Used-car depreciation','Depresiasi mobil bekas']]]},
 {date:['Sep 2022 – Jul 2026','Sep 2022 – Jul 2026'],title:['Bachelor of Computer Science','Sarjana Komputer'],place:'Universitas Brawijaya',text:['I studied Information Technology and graduated with a GPA of 3.72/4.00. My thesis tested the stability of explanations for a heart disease classifier.','Saya lulus dari program studi Teknologi Informasi dengan IPK 3,72/4,00. Skripsi saya menguji stabilitas penjelasan model klasifikasi penyakit jantung.'],project:'xai',cta:['Read about my thesis','Baca ringkasan skripsi']},
 {date:['Coding Camp 2025','Coding Camp 2025'],title:['Model Deployment','Implementasi Model'],place:'Pilahin',text:['I connected our team’s waste classifier to a web app so people could try it with a file upload or a webcam.','Saya mengintegrasikan model klasifikasi sampah tim ke aplikasi web agar pengguna bisa mencobanya lewat unggahan gambar atau kamera.'],project:'pilahin',cta:['Explore Pilahin','Lihat Pilahin']},
 {date:['Dicoding / DBS Foundation','Dicoding / DBS Foundation'],title:['Independent Study','Studi Independen'],place:['Data analytics','Analisis data'],text:['I analyzed four years of hourly measurements from a Beijing air quality station and built an interactive dashboard.','Saya menganalisis empat tahun data per jam dari stasiun kualitas udara di Beijing dan membuat dasbor interaktif.'],project:'air',cta:['Explore the air quality study','Lihat studi kualitas udara']}
];
const credentials=[
 ['IBM RAG and Agentic AI','IBM','Sep 2026','https://www.coursera.org/account/accomplishments/professional-cert/certificate/SD4CW5DPVORN'],
 ['Google Advanced Data Analytics','Google','Sep 2026','https://coursera.org/verify/professional-cert/68LYI7MFG8MB'],
 ['Google Data Analytics','Google','Sep 2026','https://coursera.org/verify/professional-cert/2AOZ6T9AINLX'],
 ['Google Analytics Certification','Google',['Aug 2026','Agu 2026']],
 ['Microsoft Office Desktop Application','Trust Training Partners',['Dec 2025','Des 2025']]
];
