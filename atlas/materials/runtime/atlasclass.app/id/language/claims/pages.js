// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from public-domain texts fetched for this
// chapter (the URL is beside each); the school-start-time argument and its evidence are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off, with its source
const q = (t, who) => `<blockquote>${t}<cite>${who}</cite></blockquote>`;
const N = M.EVIDENCE.length;
const evTable = `<table class="data"><tr><th>jenis</th><th>untuk klaim ‘${M.TOPIC}’</th></tr>${M.EVIDENCE.map(e => `<tr><td>${e.name}</td><td>${e.eg}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Klaim dan bukti", sub: "tesis, bukti, dan kualifikasi",
    body: `
      <p class="lede">An argument is a structure. It stands only if every part rests on something.</p>
      <p>The figure builds one from the ground up. Pieces of <b>evidence</b> go down first, each kind its own shape. On them stand <b>claims</b>, the reasons the writer gives. On the claims rests the <b>thesis</b> (red), the one main position the whole argument exists to defend.</p>
      <p>The College Board puts the idea in one sentence: writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments. This chapter takes each part of that sentence in turn:</p>
      <ul>
        <li>what a claim is, the ${N} kinds of evidence the course names, and when evidence is enough;</li>
        <li>the thesis, and how it can preview an argument’s structure;</li>
        <li>qualifying a claim with modifiers, counterarguments and alternative perspectives.</li>
      </ul>
      <p>These skills carry real weight. On the multiple-choice section, claims-and-evidence questions are ${M.WEIGHT.read} (reading) and ${M.WEIGHT.write} (writing). In all three essays, Row A of the rubric is the thesis point, and Row B, worth ${M.RUBRIC.rowB} of the ${M.RUBRIC.total} points, scores your evidence and commentary.</p>`,
    cam: { target: [ST.arch, 2.6, 0], az: -14, el: 14, dist: 46 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "Sebuah argumen, dibangun dari dasar",
  },
  {
    kicker: "3.A · klaim", title: "Klaim dan bukti", sub: "posisi yang membutuhkan pembelaan, dan apa yang membelanya",
    body: `
      <p class="lede">Klaim adalah posisi yang dapat diragukan pembaca secara wajar. Bukti adalah yang menghilangkan keraguan itu.</p>
      <p>Penulis menyampaikan posisinya melalui satu klaim atau lebih yang membutuhkan pembelaan, dan mereka membela klaim itu dengan bukti dan/atau penalaran. Dua ujian memisahkan klaim dari segala hal lain dalam sebuah teks:</p>
      <ul>
        <li><b>Klaim dapat diperdebatkan.</b> ‘The first bell rings at 7:25’ adalah fakta: periksa jadwalnya dan perkara selesai. ‘The first bell rings too early’ adalah klaim: seseorang bisa tidak setuju, sehingga ia membutuhkan dukungan.</li>
        <li><b>Klaim membutuhkan pembelaan.</b> Klaim yang efektif membangkitkan minat dan membutuhkan pembelaan, bukan sekadar menyatakan fakta yang jelas dan sudah diketahui yang tidak membutuhkan pembelaan atau pembenaran.</li>
      </ul>
      <p>Pada gambar, pilar merah adalah klaim tanpa apa pun di bawahnya: sebuah pendapat, yang goyah. Lalu dua balok bukti meluncur masuk, dan ia berdiri.</p>
      <p>Klaim penulis hadir dalam beberapa ukuran. Tesis yang terbesar: klaim utama yang menaungi semuanya. Di bawahnya terdapat klaim-klaim pendukung, sering kali berupa kalimat topik paragraf isi. Dan satu kalimat pun dapat membawa klaim kecilnya sendiri. Soal membaca meminta kamu menemukan klaim pada ketiga ukuran itu, dan membedakannya dari bukti yang diajukan untuknya.</p>
      <p>Satu pembedaan lagi: <b>penalaran</b> adalah pemikiran yang menghubungkan bukti dengan klaim (‘because the body clock shifts later in the teenage years, an earlier bell cuts sleep’). Bukti tanpa penalaran hanyalah tumpukan fakta; penalaran tanpa bukti adalah pendapat yang berbentuk logis.</p>
    `,
    cam: { target: [ST.pillar, 2.6, 0], az: -12, el: 12, dist: 30 }, lit: 'claim1', look: {}, scene: 'pillar',
    fig: "Sebuah klaim, dan tempatnya berdiri",
  },
  {
    kicker: "3.A · jenis-jenis bukti", title: "Jenis-jenis bukti", sub: "fakta, anekdot, statistik, kesaksian …",
    body: `
      <p class="lede">Kursus ini menyebut ${N} jenis bukti. Masing-masing berbentuk berbeda pada gambar; masing-masing naik bergiliran.</p>
      <p>Jenis bukti dapat mencakup fakta, anekdot, analogi, statistik, contoh, detail, ilustrasi, pendapat ahli, pengamatan pribadi, pengalaman pribadi, kesaksian, atau eksperimen. Berikut satu contoh untuk masing-masing jenis bagi klaim yang sama, ‘${M.TOPIC}’ (semuanya ditulis untuk Atlas; orang dan angkanya hipotetis):</p>
      ${evTable}
      <p>Beberapa pasangan mudah tertukar:</p>
      <ul>
        <li><b>Anekdot</b> adalah cerita dengan urutan peristiwa; <b>contoh</b> adalah satu kasus dari poin yang umum, dengan atau tanpa cerita.</li>
        <li><b>Pengamatan pribadi</b> adalah apa yang dilihat penulis terjadi pada orang lain; <b>pengalaman pribadi</b> adalah apa yang terjadi pada penulis.</li>
        <li><b>Kesaksian</b> adalah keterangan seorang saksi; <b>pendapat ahli</b> adalah penilaian yang bersumber dari pelatihan. Perawat yang menghitung kunjungan karena sakit kepala memberi kesaksian; peneliti tidur yang menjelaskan alasannya memberi pendapat.</li>
        <li><b>Analogi</b> tidak membuktikan apa-apa sendirian. Ia menjelaskan melalui perbandingan, dan hanya sebaik kemiripan yang diklaimnya.</li>
      </ul>
      <p>Pada ujian kamu akan diminta menyebutkan jenis bukti apa yang dipakai sebuah bacaan, dan, yang lebih sering, apa yang dilakukannya di sana.</p>
    `,
    cam: { target: [ST.kinds, 0.4, 0.6], az: -6, el: 46, dist: 44 }, lit: 'ev_statistic', look: {}, scene: 'kinds',
    fig: "Dua belas jenis bukti",
  },
  {
    kicker: "3.A · pekerjaan yang dilakukan bukti", title: "Bukti dengan tujuan", sub: "menggambarkan, memperjelas, membangun suasana, memberi contoh, mengasosiasikan, atau memperkuat",
    body: `
      <p class="lede">Penulis memilih bukti untuk suatu tugas. Tanyakan pada setiap keping: apa yang dilakukannya di sini?</p>
      <p>Penulis memakai bukti secara strategis dan bertujuan untuk <b>menggambarkan (illustrate)</b>, <b>memperjelas (clarify)</b>, <b>membangun suasana (set a mood)</b>, <b>memberi contoh (exemplify)</b>, <b>mengasosiasikan (associate)</b>, atau <b>memperkuat (amplify)</b> sebuah poin. Bukti yang dipilih secara strategis melakukan tiga hal sekaligus: ia memperkuat keabsahan dan penalaran argumen, ia menyentuh emosi dan nilai audiens, dan ia menaikkan kredibilitas penulis.</p>
      <p>Jacob Riis, yang pada 1890 berargumen bahwa rumah petak New York membunuh para penghuninya, memakai tiga jenis bukti dalam beberapa kalimat:</p>
      ${q("In this block between Bayard, Park, Mulberry, and Baxter Streets, “the Bend” proper, the late Tenement House Commission counted 155 deaths of children in a specimen year (1882). Their per centage of the total mortality in the block was 68.28, while for the whole city the proportion was only 46.20. The infant mortality in any city or place as compared with the whole number of deaths is justly considered a good barometer of its general sanitary condition.", "Jacob Riis, <i>How the Other Half Lives</i> (1890), bab 5 (penanda catatan kaki dihilangkan)")}
      ${''}
      <ul>
        <li><b>Statistik</b> memperkuat: 68.28 dibandingkan 46.20 mengubah ‘many children die here’ menjadi kelebihan yang terukur dan dapat dibandingkan.</li>
        <li>Sumbernya, sebuah komisi pemerintah, membangun kredibilitas: angka-angkanya bukan tebakan penulis.</li>
        <li>Kalimat ketiga adalah penalaran, bukan bukti: ia memberi tahu pembaca mengapa kematian anak mengukur kesehatan suatu lingkungan.</li>
      </ul>
      ${q("These figures speak for themselves, when it is shown that in the model tenement across the way at Nos. 48 and 50, where the same class of people live in greater swarms (161, according to the record), but under good management, and in decent quarters, the hearse called that year only twice, once for a baby.", "Riis, bab 5")}
      <p>Perbandingannya dipilih dengan cermat: ‘the same class of people’, lebih padat, di bangunan yang lebih baik. Ia menjawab pembaca yang akan menyalahkan para penghuni, dan ia menimpakan sebabnya pada perumahan. Mobil jenazah yang datang ‘only twice’ adalah detail yang membangun suasana yang tidak dapat dibangun oleh statistik saja.</p>
    `,
    cam: { target: [ST.kinds + 1.7, 0.8, 0], az: 16, el: 26, dist: 26 }, lit: 'ev_expert', look: {}, scene: 'kinds',
    fig: "Untuk apa setiap jenis",
  },
  {
    kicker: "4.A · bukti yang memadai", title: "Cukup, dan tepat sasaran", sub: "relevan, spesifik, memadai",
    body: `
      <p class="lede">Argumen yang efektif memuat bukti yang memadai; bukti memadai ketika jumlah dan mutunya memberikan dukungan yang tepat bagi argumen.</p>
      <p>Jumlah dan mutu sama-sama diperhitungkan. Tiga keping lemah tidak sama dengan satu keping kuat. Ujilah setiap keping bukti dengan empat pertanyaan:</p>
      <ul>
        <li><b>Relevan</b>: apakah ia berkaitan dengan klaim ini, atau dengan sesuatu di sebelahnya? Pada gambar, klaim 2 adalah ‘${M.SAG.claim}’ Salah satu baloknya (merah) adalah ‘${M.SAG.weak}’ Mungkin benar, tetapi tentang uang, bukan jalan raya. Pembaca yang cermat menyisihkannya, seperti gambar yang menariknya keluar, dan klaim tertinggal dengan terlalu sedikit penopang: ia melorot, dan tesis ikut miring.</li>
        <li><b>Spesifik</b>: apakah ia menyebut waktu, tempat, angka, orang? ‘Many students are tired’ itu umum; ‘in a survey of our ${M.SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * M.SURVEY.under7)}% sleep under seven hours’ itu spesifik.</li>
        <li><b>Akurat dan kredibel</b>: apakah ia benar, dan apakah sumbernya berada dalam posisi untuk mengetahui?</li>
        <li><b>Representatif</b>: apakah ia tipikal, atau satu kasus mencolok yang didandani seolah pola? Satu kecelakaan adalah anekdot, bukan tren.</li>
      </ul>
      <p>Rubrik esai (Baris B) memakai skala yang sama. Bukti yang ‘mostly general’ memperoleh ${M.RUBRIC.general} poin dari ${M.RUBRIC.rowB}; ‘specific evidence to support all claims in a line of reasoning’ diperlukan untuk ${M.RUBRIC.specific} atau ${M.RUBRIC.rowB}.</p>
      <p>Lalu sebuah balok yang relevan dan spesifik meluncur masuk (biru), dan klaim 2 kembali berdiri rata.</p>
    `,
    cam: { target: [ST.sag + 1, 2.6, 0], az: -18, el: 14, dist: 40 }, lit: 'weak', look: {}, scene: 'sag',
    fig: "Tarik keluar balok yang tidak relevan",
  },
  {
    kicker: "3.B · tesis", title: "Tesis", sub: "klaim utama yang menaungi semuanya",
    body: `
      <p class="lede">Tesis adalah klaim utama yang menaungi semuanya, yang ingin dibela atau dibuktikan penulis dengan penalaran yang didukung bukti.</p>
      <p>Setiap argumen memiliki tesis, tetapi tidak setiap argumen menyatakannya dalam satu kalimat. Tesis penulis tidak harus berupa satu kalimat atau pernyataan eksplisit dan mungkin perlu pembacaan teliti atas teks untuk mengenalinya; ketika diungkapkan secara langsung, ia disebut <b>pernyataan tesis (thesis statement)</b>.</p>
      <p>‘Civil Disobedience’ (1849) karya Henry David Thoreau dibuka dengan semboyan terkenal, tetapi semboyan itu belum persis tesisnya:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have.", "Henry David Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>Beberapa paragraf kemudian ia mempersempitnya menjadi apa yang sungguh-sungguh akan ia bela:</p>
      ${q("But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but <i>at once</i> a better government.", "Thoreau")}
      <p>Untuk menemukan tesis, tanyakan: apa yang ingin dibuktikan oleh segala hal lain dalam teks ini? Tesis sering berada di pendahuluan, tetapi ia bisa datang belakangan, terbagi dalam dua kalimat, atau tersirat. Tesis juga bukan subjek (pemerintah) atau topik (seberapa banyak pemerintahan yang kita butuhkan); ia adalah posisi penulis terhadapnya.</p>
    `,
    cam: { target: [ST.arch, 4.0, 0], az: 10, el: 8, dist: 38 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "Tesis bertumpu pada klaim-klaimnya",
  },
  {
    kicker: "3.B · memberi gambaran awal struktur", title: "Tesis yang memberi gambaran awal", sub: "klaim-klaim yang akan datang, berurutan",
    body: `
      <p class="lede">Pernyataan tesis dapat memberi gambaran awal tentang line of reasoning (alur penalaran) sebuah argumen: klaim-klaim yang akan datang, dan urutannya.</p>
      <p>Pada gambar, tesis membawa tiga pilar bayangan sebelum ada klaim: janji-janji. Lalu klaim-klaim naik ke dalamnya, pertama, kemudian, terakhir.</p>
      <p>Mary Wollstonecraft memberi tahu pembacanya bagaimana bukunya akan dibangun:</p>
      ${q("This discussion naturally divides the subject. I shall first consider women in the grand light of human creatures, who, in common with men, are placed on this earth to unfold their faculties; and afterwards I shall more particularly point out their peculiar designation.", "Mary Wollstonecraft, <i>A Vindication of the Rights of Woman</i> (1792), Pendahuluan")}
      ${''}
      <p>John Stuart Mill melakukan hal yang sama di awal sebuah bab, dan menyatakan posisinya dalam satu tarikan napas:</p>
      ${q("It is necessary to consider separately these two hypotheses, each of which has a distinct branch of the argument corresponding to it. We can never be sure that the opinion we are endeavouring to stifle is a false opinion; and if we were sure, stifling it would be an evil still.", "John Stuart Mill, <i>On Liberty</i> (1859), bab 2")}
      ${''}
      <p>Kedua hipotesis itu adalah bahwa opini yang dibungkam mungkin benar, dan bahwa bahkan jika salah, membungkamnya tetap merugikan. Masing-masing menjadi satu cabang bab itu.</p>
      <p>Gambaran awal diperbolehkan, bukan diwajibkan. CED menyatakannya dengan jelas: ini bukan berarti pernyataan tesis harus mendaftar poin-poin argumen, aspek yang akan dianalisis, atau bukti spesifik yang akan dipakai. Tesis yang hanya mendaftar (‘This essay will discuss X, Y and Z’) memberi gambaran awal tanpa mengambil posisi, dan tidak memperoleh apa-apa.</p>
    `,
    cam: { target: [ST.preview, 3.0, 0], az: -10, el: 12, dist: 42 }, lit: 'pthesis', look: {}, scene: 'preview',
    fig: "Tesis menjanjikan klaim-klaimnya",
  },
  {
    kicker: "4.B · tesis yang dapat dipertahankan", title: "Tesis yang membutuhkan pembelaan", sub: "bukan fakta, bukan prompt, bukan dua sisi",
    body: `
      <p class="lede">Pada setiap esai, Baris A rubrik bernilai satu poin: tesis yang menyajikan posisi yang dapat dipertahankan sebagai tanggapan terhadap prompt.</p>
      <p>Gambar ini mencoba empat calon tesis untuk satu prompt, ‘${M.PROMPT}’ Hanya satu yang butuh klaim di bawahnya:</p>
      <ul>
        ${M.THESES.map(t => `<li>‘${t.text}’ <i>${t.kind}</i>.</li>`).join('')}
      </ul>
      <p>Aturan penilaian rubrik menyebut cara-cara kehilangan poin: tesis hanya mengulang prompt; ia tidak mengambil posisi, atau posisinya kabur atau harus disimpulkan; ia menyatakan fakta yang jelas alih-alih membuat klaim yang membutuhkan pembelaan; atau ia hanya mengatakan ada kelebihan dan kekurangan.</p>
      <p>Untuk menulis tesis yang memperoleh poin itu:</p>
      <ul>
        <li><b>Jawab pertanyaan yang diajukan prompt</b>, dengan kata-katamu sendiri, dengan memilih satu sisi.</li>
        <li><b>Buat ia dapat diperdebatkan</b>: pembaca yang wajar bisa tidak setuju.</li>
        <li><b>Tambahkan alasan</b> (‘because …’) jika bisa. Tesis boleh membentuk line of reasoning (alur penalaran), tetapi tidak harus melakukannya untuk memperoleh poin.</li>
        <li><b>Taruh di tempat yang akan ditemukan pembaca</b>. Ia boleh di mana saja, dan boleh lebih dari satu kalimat jika kalimat-kalimatnya berdekatan, tetapi akhir pendahuluan adalah tempat yang aman.</li>
      </ul>
      <p>Tesis bisa kompleks tanpa berada di pagar: ‘Later start times help most students, but only if bus routes are redrawn to match’ mengambil posisi dan mengualifikasinya.</p>
    `,
    cam: { target: [ST.defend, 4.2, 0], az: -10, el: 12, dist: 44 }, lit: 'candidate', look: {}, scene: 'defend',
    fig: "Hanya satu yang perlu ditopang",
  },
  {
    kicker: "4.A · klaim, bukti, komentar", title: "Paragraf isi", sub: "klaim, bukti, dan komentar yang menghubungkannya",
    body: `
      <p class="lede">Penggunaan bukti yang efektif memakai commentary (komentar) untuk membangun hubungan logis antara bukti dan klaim yang didukungnya.</p>
      <p>Sebuah paragraf isi memiliki tiga bagian kerja, dan gambar ini menumpuknya: klaim di atas, bukti di bawah, dan <b>komentar</b> (merah) di antaranya. Tanpa komentar, klaim mengambang di atas buktinya, tidak terikat. Komentarlah yang mengikat keduanya.</p>
      <ol class="passage">
        <li><b>Klaim.</b> ${M.PARA.claim}</li>
        <li><b>Bukti.</b> ${M.PARA.evidence} (sebuah distrik hipotetis)</li>
        <li><b>Komentar.</b> ${M.PARA.commentary}</li>
      </ol>
      <p>Komentar bukan ringkasan bukti (‘This shows that crashes went down’). Ia menjawab <i>so what</i>: mengapa bukti ini membuktikan klaim ini, apa yang disingkirkannya, apa yang kini harus dipercaya pembaca. Ujian yang berguna: tutup buktinya; jika kalimat yang tersisa masih menjelaskan sesuatu yang tidak dikatakan bukti itu sendiri, itu adalah komentar.</p>
      <p>Baris B menilai hal ini secara langsung. Tanggapan yang ‘summarizes the evidence but does not explain how the evidence supports the argument’ memperoleh ${M.RUBRIC.general} poin; yang ‘consistently explains how the evidence supports a line of reasoning’ memperoleh ${M.RUBRIC.rowB}.</p>
      <p>Perbandingan kasar untuk sebuah paragraf isi: satu klaim, satu atau dua keping bukti, dan komentar setidaknya sebanyak bukti.</p>
    `,
    cam: { target: [ST.para, 2.4, 0], az: -14, el: 12, dist: 30 }, lit: 'commentary', look: {}, scene: 'para',
    fig: "Komentar mengikat bukti pada klaim",
  },
  {
    kicker: "4.A · memakai sumber", title: "Sumber, disisipkan dan dikutip", sub: "mengutip, memparafrasekan, meringkas; sebutkan sumbernya setiap kali",
    body: `
      <p class="lede">Penulis menghubungkan bahan sumber dengan argumennya sendiri dengan menyisipkan, secara sintaksis, informasi yang dikutip, diparafrasekan, atau diringkas dari satu sumber atau lebih ke dalam gagasannya sendiri.</p>
      <p>Pada gambar, tiga sumber hipotetis masing-masing mengirim sebuah benang (merah) ke dalam argumen, dan setiap benang berakhir pada sebuah sitasi. Tiga cara membawa sumber masuk:</p>
      <ul>
        <li><b>Kutipan</b>: kata-kata persis dari sumber, di dalam kalimatmu: Crash records show that the change ‘coincided with a decline’ (Source A).</li>
        <li><b>Parafrasa</b>: satu bagian dinyatakan ulang dengan kata-katamu, kira-kira sepanjang aslinya.</li>
        <li><b>Ringkasan</b>: gagasan utama sumber, jauh lebih pendek.</li>
      </ul>
      <p>Mana pun yang kamu pakai, penulis memperkenalkan bahan sumber dengan memakai komentar untuk memadukannya secara tepat ke dalam line of reasoning (alur penalaran) mereka, dan harus mengakui kata-kata, gagasan, gambar, teks, dan kekayaan intelektual orang lain melalui <b>atribusi</b>, sitasi, atau rujukan.</p>
      <p>Memilih di antara sumber (esai sintesis, Bab 5, mengerjakannya secara penuh):</p>
      <ul>
        <li>Sebagian sumber lebih andal atau kredibel daripada yang lain. Tanyakan siapa yang menulisnya, apa yang diketahuinya, dan apa yang mungkin diuntungkan baginya.</li>
        <li><b>Posisi</b> dan <b>perspektif</b> itu berbeda. Dua sumber dapat mengambil posisi yang sama dari perspektif berbeda: peneliti keselamatan lalu lintas dan orang tua yang menyetir bus sama-sama bisa mendukung jam masuk yang lebih siang karena alasan yang berbeda.</li>
        <li>Argumen yang paling kuat menyadari bias dan keterbatasan bahannya dan memperhitungkannya. Sejauh mana sebuah sumber mempertimbangkan atau tidak mempertimbangkan posisi lain mencerminkan sejauh mana ia bias.</li>
        <li><b>Sintesis</b> membutuhkan pertimbangan, penjelasan, dan pemaduan argumen orang lain ke dalam argumenmu sendiri: pilih informasi yang paling relevan dan gabungkan bahan sumber yang tepat dan spesifik sebagai bagian dari argumenmu, bukan tur sumber satu per satu.</li>
      </ul>
    `,
    cam: { target: [ST.sources, 1.6, 0], az: -8, el: 22, dist: 42 }, lit: 'cite', look: {}, scene: 'sources',
    fig: "Setiap sumber dijalin dan diberi label",
  },
  {
    kicker: "3.C · mengualifikasi klaim", title: "Mengualifikasi dengan pewatas", sub: "memangkas klaim sesuai yang sanggup ditanggung bukti",
    body: `
      <p class="lede">Karena argumen biasanya merupakan bagian dari wacana yang sedang berlangsung, argumen yang efektif sering menghindari pengungkapan klaim, penalaran, dan bukti dalam bentuk mutlak.</p>
      <p>Kurangnya pemahaman tentang kerumitan suatu subjek atau isu dapat menyebabkan <b>penyederhanaan berlebihan (oversimplification)</b> atau <b>generalisasi</b>. Pada gambar, klaim ‘${M.QUALIFY.absolute}’ melampaui dukungannya di kedua sisi, dan kelebihannya (merah) terkulai. Pewatas memangkasnya sesuai yang sanggup ditahan pilar-pilar: ‘${M.QUALIFY.qualified}’</p>
      <p>Penulis dapat memakai kata, frasa, dan klausa secara strategis sebagai <b>pewatas (modifier)</b> untuk mengualifikasi atau membatasi cakupan sebuah argumen:</p>
      <table class="data">
        <tr><th>kata</th><td>${M.MODIFIERS.words.join(', ')}</td></tr>
        <tr><th>frasa</th><td>${M.MODIFIERS.phrases.join('; ')}</td></tr>
        <tr><th>klausa</th><td>${M.MODIFIERS.clauses.join('; ')}</td></tr>
      </table>
      <p>Thoreau, beberapa baris setelah pembukaan ‘Civil Disobedience’, mengualifikasi dengan tepat:</p>
      ${q("Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.", "Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>‘At best’, ‘most … usually’, ‘all … sometimes’: setiap pewatas menetapkan ukuran klaim dengan persis. ‘All governments are inexpedient’ akan mudah dibantah; ‘all governments are sometimes inexpedient’ sulit disangkal.</p>
      <p>Mengualifikasi bukan melemahkan. Klaim yang dikualifikasi adalah klaim yang dapat dibela penulis sepenuhnya; klaim yang mutlak mengundang satu contoh tandingan yang menjatuhkannya. Mengualifikasi berlebihan (‘it might perhaps sometimes be possible’) adalah kegagalan sebaliknya: klaim yang terlalu kecil untuk berarti.</p>
    `,
    cam: { target: [ST.qualify, 3.6, 0], az: -10, el: 10, dist: 42 }, lit: 'overreach', look: {}, scene: 'qualify',
    fig: "Dipangkas sesuai dukungannya",
  },
  {
    kicker: "3.C · kontraargumen", title: "Kontraargumen, pengakuan, sanggahan", sub: "menjawab pihak lain",
    body: `
      <p class="lede">Penulis meningkatkan kredibilitasnya ketika mereka membantah, menyanggah, atau mengakui argumen yang berlawanan dan bukti yang bertentangan.</p>
      <p><b>Kontraargumen</b> adalah klaim yang berlawanan, atau bukti yang melawan klaimmu. Pada gambar, ia mendorong dari samping (merah). Penulis dapat menjawabnya dengan tiga cara, dan CED mendefinisikan masing-masing:</p>
      <ul>
        <li><b>Concede (mengakui)</b>: menerima seluruh atau sebagian posisi atau klaim yang bersaing sebagai benar, setuju bahwa ia benar dalam keadaan yang berbeda, atau mengakui keterbatasan argumen sendiri. Gambar melepaskan satu bagian.</li>
        <li><b>Rebut (menyanggah)</b>: menawarkan perspektif yang berlawanan atas sebuah argumen dan buktinya, atau menyajikan bukti alternatif, untuk mengusulkan bahwa seluruh atau sebagian klaim yang bersaing itu tidak sahih. Gambar menopang.</li>
        <li><b>Refute (membantah)</b>: menunjukkan, dengan bukti, bahwa seluruh atau sebagian posisi atau klaim yang bersaing itu tidak sahih. Sanggahan menjawab; bantahan membuktikan.</li>
      </ul>
      <p>Thomas Paine, yang pada 1776 berargumen untuk kemerdekaan Amerika, melakukan ketiganya dalam dua paragraf:</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat, or that the first twenty years of our lives is to become a precedent for the next twenty.", "Thomas Paine, <i>Common Sense</i> (1776)")}
      ${q("But she has protected us, say some. That she has engrossed us is true, and defended the continent at our expence as well as her own is admitted, and she would have defended Turkey from the same motive, viz. the sake of trade and dominion.", "Paine")}
      ${''}
      <p>‘I have heard it asserted by some’ dan ‘say some’ memperkenalkan kontraargumen; ‘Nothing can be more fallacious’ dan analogi susu-dan-daging menyanggah yang pertama. ‘Is true … is admitted’ mengakui fakta perlindungan itu, dan belokan (‘from the same motive’) menyanggah apa yang dianggap dibuktikannya: Inggris melindungi perdagangannya, bukan Amerika.</p>
      <p>Transisi dapat dipakai untuk memperkenalkan kontraargumen: <i>some argue</i>, <i>critics claim</i>, <i>admittedly</i>, <i>granted</i>, <i>of course</i>, <i>it is true that</i>, diikuti belokannya: <i>but</i>, <i>yet</i>, <i>however</i>, <i>even so</i>. Tidak semua argumen secara eksplisit menanggapi kontraargumen.</p>
    `,
    cam: { target: [ST.counter - 2.5, 3.0, 0], az: -12, el: 12, dist: 46 }, lit: 'push', look: {}, scene: 'counter',
    fig: "Sebuah dorongan, satu bagian dilepas, sebuah penopang",
  },
  {
    kicker: "4.C · mengualifikasi klaimmu sendiri", title: "Mengakui dalam tulisanmu sendiri", sub: "mengakui satu poin, lalu membelokkannya",
    body: `
      <p class="lede">The exam asks you to qualify a claim using modifiers, counterarguments, or alternative perspectives. The most useful sentence shape for it is the concession followed by a turn.</p>
      <p>Dwight Eisenhower’s farewell address (1961) concedes and turns in two short sentences, about a defense industry he had helped build:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, Farewell Address, January 17, 1961")}
      ${q("In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.", "Eisenhower")}
      ${''}
      <p>The concession (‘imperative need’) costs him nothing he needs: he never argued against having a defense industry. The turn (‘Yet’) carries his real claim. And the modifiers in the second sentence set its size: not all influence, but ‘unwarranted influence’; not only influence someone seeks, but ‘whether sought or unsought’.</p>
      <p>Three moves for your own essays:</p>
      <ul>
        <li><b>Concede, then turn</b>: <i>Although</i> early start times let students work afternoon jobs, <i>the</i> lost sleep costs more than the extra hours earn.</li>
        <li><b>Set conditions</b>: Later start times help most, <i>provided</i> bus routes are redrawn.</li>
        <li><b>Name a perspective</b>: <i>For a student who drives to school</i>, the change is a matter of safety, not comfort.</li>
      </ul>
      <p>In the figure the rebuttal (blue) braces the structure after the concession has been given up. A concession you cannot answer is not a concession; it is the other side’s win. Concede only what you can afford, and always turn.</p>`,
    cam: { target: [ST.counter - 4, 2.8, 0], az: 18, el: 10, dist: 36 }, lit: 'brace', look: {}, scene: 'counter',
    fig: "Akui yang sanggup kamu tanggung, lalu topang",
  },
  {
    kicker: "3.C · perspektif alternatif", title: "Sebuah percakapan yang sedang berlangsung", sub: "bukti yang mendukung, melengkapi, atau bertentangan",
    body: `
      <p class="lede">Memasuki percakapan yang sedang berlangsung tentang suatu subjek secara efektif berarti melibatkan posisi-posisi yang sudah dipertimbangkan dan diperdebatkan.</p>
      <p>Mill menyampaikan alasan untuk mengenal pihak lain lebih baik daripada kebanyakan penulis sesudahnya:</p>
      ${q("He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.", "John Stuart Mill, <i>On Liberty</i> (1859), bab 2")}
      ${''}
      <p>Bukti dan sumber akan <b>mendukung (support)</b>, <b>melengkapi (complement)</b>, atau <b>bertentangan (contradict)</b> dengan tesis penulis. Pada gambar, tiga balok baru tiba:</p>
      <ul>
        ${M.NEWEV.map(e => `<li><b>${e.name}</b>: ${e.text}.</li>`).join('')}
      </ul>
      <p>Dukungan menambah bobot pada klaim yang sudah dibuat; pelengkap menambah alasan baru; pertentangan mendarat di bawah bagian tesis yang mengklaim terlalu banyak (merah), dan ia terkulai. Pertimbangan dan pemakaian bukti baru dapat menuntut revisi pernyataan tesis dan/atau perubahan pada alur penalaran. Maka ‘${M.REVISED.before}’ menjadi ‘${M.REVISED.after}’</p>
      <p><b>Perspektif alternatif</b> adalah cara lain memandang isu itu (perspektif sopir bus, pelatih, orang tua yang bekerja shift malam), bukan hanya posisi yang berlawanan. Menyebutkannya dan menunjukkan di mana klaimmu masih berlaku, atau di mana tidak, adalah cara mengualifikasi klaim, dan itu salah satu langkah yang diberi poin sophistication (kecanggihan) (Baris C): ‘identifying and exploring complexities or tensions’.</p>
    `,
    cam: { target: [ST.revise + 1.5, 3.0, 0], az: -14, el: 14, dist: 44 }, lit: 'rcontradict', look: {}, scene: 'revise',
    fig: "Bukti baru, dan tesis yang direvisi",
  },
  {
    kicker: "3.A · soal membaca", title: "Soal membaca tentang klaim", sub: "klaim, bukti, dan fungsi yang dijalankannya",
    body: `
      <p class="lede">Sekitar separuh Section I adalah soal membaca atas dua bacaan. Soal tentang klaim dan bukti hadir dalam beberapa bentuk yang mudah dikenali.</p>
      <ul>
        <li><b>Mengenali klaim</b>: ‘Which of the following best states the writer’s claim in lines 12–18?’ atau ‘the writer’s position on …’. Pilih jawaban yang menyatakan posisi yang dibela bacaan, bukan satu detail atau topiknya.</li>
        <li><b>Fungsi bukti</b>: ‘The example in the third paragraph serves primarily to …’. Jawabannya menyebut apa yang dilakukan bukti bagi sebuah klaim (menggambarkan, mendukung, menyanggah, mengualifikasi), bukan hanya apa yang dikatakannya.</li>
        <li><b>Jenis bukti</b>: ‘In lines 20–24 the writer relies chiefly on …’ (anekdot, statistik, kesaksian ahli, analogi).</li>
        <li><b>Tesis dan gambaran awalnya</b>: ‘Which of the following best describes the overarching thesis?’ atau ‘The first paragraph prepares the reader for …’.</li>
        <li><b>Kualifikasi</b>: ‘The writer qualifies the claim in line 9 by …’, atau ‘the phrase “at best” serves to …’ (membatasi, mengakui, menyadari).</li>
        <li><b>Kontraargumen</b>: ‘In lines 30–35 the writer addresses the objection that …’; ‘the writer concedes that … but argues …’.</li>
      </ul>
      <p>Kebiasaan yang membantu:</p>
      <ul>
        <li>Sebelum membaca pilihan, katakan dengan kata-katamu sendiri apa yang dilakukan baris-baris itu dalam argumen.</li>
        <li>Sebuah pilihan bisa benar tentang bacaan namun tetap salah untuk soalnya: ia menggambarkan paragraf lain, atau apa yang dikatakan bukti, bukan apa yang dilakukannya.</li>
        <li>Perhatikan kata kerja dan ukurannya. ‘Proves’, ‘always’, ‘rejects entirely’ biasanya lebih kuat daripada bacaannya; ‘suggests’, ‘acknowledges’, ‘qualifies’ sering cocok dengan penulis yang cermat.</li>
      </ul>
    `,
    cam: { target: [ST.arch, 2.4, 0], az: 24, el: 22, dist: 44 }, lit: 'claims', look: {}, scene: 'arch',
    fig: "Temukan setiap bagian dan apa yang dipegangnya",
  },
  {
    kicker: "4.A · soal menulis", title: "Soal menulis tentang bukti", sub: "bukti mana yang paling mendukung klaim",
    body: `
      <p class="lede">Soal menulis memberimu draf siswa dengan kalimat bernomor dan meminta kamu merevisinya sesuai maksud penulisnya. Soal klaim dan bukti termasuk yang paling umum.</p>
      <ul>
        <li><b>Mendukung paling baik</b>: ‘The writer wants to add evidence to support the claim in sentence 4. Which of the following best accomplishes this goal?’ Jawabannya spesifik dan relevan dengan klaim itu, bukan dengan topik makalah secara umum.</li>
        <li><b>Menetapkan posisi paling baik</b>: ‘Which version of sentence 3 best establishes the writer’s position on the main argument?’ Bacalah seluruh draf dulu: versi yang tepat menyatakan klaim yang dibela oleh sisa draf.</li>
        <li><b>Mengembangkan sebuah pengakuan (concession)</b> atau <b>memperkenalkan kontraargumen</b>: jawabannya menyatakan klaim pihak lain secara adil, tentang isu yang sama.</li>
        <li><b>Mengualifikasi klaim</b>: jawabannya membatasi cakupannya dengan pewatas yang dibenarkan oleh bukti dalam draf.</li>
      </ul>
      <p>Pada gambar, tiga pilihan ditawarkan untuk celah di bawah sebuah klaim (merah), ‘${M.SAG.claim}’:</p>
      <ul>
        ${M.CHOICES.map(c => `<li><b>${c.name}</b>: ‘${c.text}’</li>`).join('')}
      </ul>
      <p>Balok yang terlalu umum berada pada topiknya tetapi tidak mencapai klaim: lelah tidak sama dengan tidak aman. Balok yang di luar klaim membahas manfaat yang lain. Hanya yang ketiga yang membahas pengemudi remaja dan keselamatan, dan cukup spesifik untuk dihitung.</p>
      <p>Jebakannya berulang: pilihan yang benar tetapi di luar klaim; yang relevan tetapi kabur; yang hidup tetapi tidak representatif; yang mendukung posisi sebaliknya; yang hanya mengulang klaim dengan kata-kata baru.</p>
    `,
    cam: { target: [ST.choose + 3, 2.8, 0], az: -12, el: 14, dist: 36 }, lit: 'fit', look: {}, scene: 'choose',
    fig: "Balok mana yang cocok dengan klaim?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kind = s => M.EVIDENCE[M.turn(s, 'kinds', N).k];
const evPlate = e => ({ text: `${e.name}: ${e.def}.`, facts: () => [["sering dipakai untuk", e.use], ["contohnya", e.eg]] });
export const PLATES = {
  evidence: { text: "Bukti: tempat klaim-klaim berdiri. Setiap jenis punya bentuknya sendiri di sini; di bawah ketiga klaim ini, enam keping bukti dari enam jenis.", facts: () => [["jenis di sini", M.ARCH.flat().map(k => M.EV[k].name.toLowerCase()).join(', ')]] },
  claims: { text: "Klaim: alasan-alasan mengapa tesis benar, masing-masing posisi yang membutuhkan pembelaannya sendiri. Dalam esai, sering kali kalimat topik paragraf isi.", facts: () => [['claims', `${M.ARCH.length}`], ["masing-masing di atas", "2 keping bukti"]] },
  thesis: { text: "Tesis: klaim utama yang menaungi semuanya, yang menjadi alasan keberadaan seluruh argumen untuk dibela. Ia bertumpu pada klaim-klaim, bukan langsung pada bukti.", facts: s => [['now', M.archStep(M.U(s, 'arch')) || "diturunkan"]] },
  claim1: { text: "Sebuah klaim: posisi yang dapat diragukan pembaca. Tanpa bukti ia hanya pendapat.", facts: s => [['now', M.pillarStep(M.U(s, 'pillar'))]] },
  support: { text: "Buktinya: di sini statistik dan pendapat seorang ahli. Bukti dan/atau penalaran adalah yang membela sebuah klaim.", facts: () => [['kinds', "statistik, pendapat ahli"]] },
  kinds: { text: `${N} jenis bukti yang didaftar CED, satu per ubin. Masing-masing naik bergiliran.`, facts: s => [['now', kind(s).name], ['', kind(s).def]] },
  ...Object.fromEntries(M.EVIDENCE.map(e => [`ev_${e.key}`, evPlate(e)])),
  held: { text: "Bukti yang relevan: ia berkaitan dengan klaim tempatnya berdiri.", facts: () => [['claim', M.SAG.claim]] },
  weak: { text: "Bukti yang tidak relevan: mungkin benar, tetapi tentang hal lain selain klaim ini. Mengambilnya tidak mengubah apa pun yang dibutuhkan klaim, dan menunjukkan apa yang sebenarnya menopangnya.", facts: () => [["ia mengatakan", M.SAG.weak], ["klaim itu tentang", "keselamatan jalan, bukan uang"]] },
  strong: { text: "Bukti yang relevan dan spesifik: tentang klaim ini, dengan waktu, tempat, atau angka. Yang selama ini dibutuhkan klaim.", facts: () => [['sufficient', "jumlah dan mutu sekaligus"]] },
  sagclaim: { text: "Dua klaim di bawah sebagian tesis. Klaim hanya serata penopang terlemahnya, dan tesis ikut miring.", facts: s => [['now', M.sagStep(M.U(s, 'sag'))]] },
  pthesis: { text: "Tesis yang memberi gambaran awal: pilar-pilar bayangannya adalah klaim yang dijanjikannya, dalam urutan yang disebutkannya.", facts: () => [['order', M.PREVIEW.join(', ')], ['required?', "tidak: tesis boleh memberi gambaran awal, tidak wajib"]] },
  ppillars: { text: "Klaim-klaim, masing-masing naik ke tempat yang dijanjikan tesis. Alur penalaran mengikuti gambaran awal itu.", facts: s => [["di tempat", `${M.previewU(M.U(s, 'preview')).filter(v => v > 0.9).length} of ${M.PREVIEW.length}`]] },
  prompt: { text: "Prompt. Tesis harus menanggapinya, dengan posisi sendiri, bukan mengulanginya.", facts: () => [['prompt', M.PROMPT]] },
  dpillars: { text: "Klaim dan bukti: hanya tesis yang dapat dipertahankan yang membutuhkannya. Fakta sudah bertumpu di tanah.", facts: () => [["dibutuhkan oleh", "posisi yang bisa disengketakan seseorang"]] },
  candidate: { text: "Calon tesis, diuji terhadap Baris A.", facts: s => { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return [['thesis', t.text], ['verdict', t.kind]]; } },
  pclaim: { text: "Klaim: kalimat topik, posisi yang akan dibuktikan paragraf ini.", facts: () => [['', M.PARA.claim]] },
  pevidence: { text: "Bukti: dukungan yang spesifik dan relevan (di sini catatan kecelakaan sebuah distrik hipotetis).", facts: () => [['', M.PARA.evidence]] },
  commentary: { text: "Komentar: penjelasan penulis tentang bagaimana dan mengapa bukti membuktikan klaim. Tanpanya, klaim mengambang.", facts: () => [['', M.PARA.commentary]] },
  essay: { text: "Argumenmu: sumber-sumber dipakai di dalamnya, bukan sebagai penggantinya.", facts: () => [["sumber yang dikutip", `${M.SOURCES.length}`]] },
  ...Object.fromEntries(M.SOURCES.map(sr => [`src${sr.key}`, { text: `${sr.name}: ${sr.what} (hipotetis).`, facts: () => [["dimasukkan melalui", sr.mode], ['perspective', sr.perspective]] }])),
  cite: { text: "Sitasi: setiap kutipan, parafrasa, atau ringkasan disebutkan sumbernya. Dalam esai sintesis, (Source A) atau deskripsi sumbernya.", facts: s => [['cited', `${Math.min(3, Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05))} of ${M.SOURCES.length}`]] },
  gap: { text: "Sebuah klaim yang kurang satu penopang, condong ke arah celah.", facts: () => [['claim', M.SAG.claim]] },
  ...Object.fromEntries(M.CHOICES.map(c => [c.key, { text: `${c.name}: ‘${c.text}’`, facts: () => [["apakah cocok?", c.key === 'fit' ? "ya: sesuai klaim dan spesifik" : c.key === 'general' ? "tidak: pada topiknya, terlalu kabur untuk mencapai klaim" : "tidak: tentang manfaat lain"]] }])),
  qpillars: { text: "Penopang: dua klaim di atas buktinya. Klaim boleh selebar ini, dan tidak lebih lebar.", facts: () => [['evidence', "4 keping"]] },
  qslab: { text: "Klaim yang dikualifikasi, dipangkas dengan pewatas sesuai yang ditahan bukti.", facts: () => [['qualified', M.QUALIFY.qualified]] },
  overreach: { text: "Kelewat batas: klaim mutlak yang melampaui dukungannya. Satu contoh tandingan dapat menjatuhkannya.", facts: () => [['absolute', M.QUALIFY.absolute], ["dipangkas dengan", M.MODIFIERS.words.slice(0, 5).join(', ')]] },
  cstruct: { text: "Sebuah argumen: dua klaim di bawah sebuah tesis.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  push: { text: "Kontraargumen: klaim yang berlawanan, atau bukti yang bertentangan, menekan tesis.", facts: () => [["diperkenalkan oleh", "some argue, critics claim, it is said"]] },
  concede: { text: "Pengakuan: menerima sebagian pihak lain sebagai benar, atau benar dalam keadaan lain, atau mengakui batas argumen sendiri.", facts: () => [['signals', "admittedly, granted, it is true that"]] },
  brace: { text: "Sanggahan: perspektif yang berlawanan atau bukti alternatif yang menunjukkan klaim yang bersaing, atau sebagiannya, tidak sahih. Dengan bukti yang membuktikannya, ia menjadi bantahan (refutation).", facts: () => [['signals', "but, yet, however, even so"]] },
  rthesis: { text: "Tesis, sebelum dan sesudah bukti baru.", facts: s => { const p = M.reviseU(M.U(s, 'revise')); return [['now', p.fix > 0.5 && p.back < 0.5 ? M.REVISED.after : M.REVISED.before]]; } },
  rcut: { text: "Apa yang diklaim tesis terlalu banyak: “every” high school. Bukti yang bertentangan menunjukkan di mana ia tidak berlaku.", facts: () => [['before', M.REVISED.before], ['after', M.REVISED.after]] },
  ...Object.fromEntries(M.NEWEV.map(e => [`r${e.key}`, { text: `Bukti baru yang ${e.name.toLowerCase()} tesis.`, facts: () => [['', e.text]] }])),
};
