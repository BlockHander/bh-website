// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; diagnostic rules are DSM-5-TR's, in paraphrase.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const srrs = tbl(["peristiwa hidup", "unit perubahan hidup"], M.SRRS.map(e => [e.ev, e.lcu]));
const via = tbl(['virtue', 'strengths'], M.VIRTUES.map(v => [v.name, v.strengths.join(', ')]));
const cats = tbl(["bab DSM-5-TR", 'examples'], M.CATS.map(c => [c.name, c.ex]));
const pds = tbl(['cluster', 'disorder', "corak teras"], M.CLUSTERS.flatMap(c => c.pds.map(([n, t], j) => [j ? '' : `${c.key}: ${c.kind}`, n, t])));
const crossAt = M.DIATH.map(d => Math.max(M.THRESH - d, 0));
const [rb, rc, rg] = M.TRAJ;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kesihatan mental dan fizikal", sub: "tekanan, kesejahteraan, gangguan dan rawatannya",
    body: `
      <p class="lede">Minda dan tubuh ialah satu sistem. Apa yang kita fikir dan rasa mengubah cara tubuh berfungsi, dan keadaan tubuh mengubah cara kita berfikir dan merasa. Unit ini mengikuti pautan itu daripada tekanan harian kepada gangguan psikologi yang serius dan bagaimana ia dirawat.</p>
      <p>Rajah menunjukkan gambaran yang paling terkenal tentangnya: <b>sindrom adaptasi am</b> Hans Selye. Satu penekan bermula dan tidak berhenti. Daya tahan tubuh mula-mula menurun, kemudian naik melebihi normal dan bertahan, dan akhirnya, jika penekan itu berterusan cukup lama, merosot di bawah tempat ia bermula.</p>
      <p>Bab ini meliputi, mengikut urutan: <b>psikologi kesihatan</b> dan tekanan (5.1), <b>psikologi positif</b> (5.2), bagaimana ahli psikologi <b>menjelaskan dan mengklasifikasikan</b> gangguan (5.3), <b>kategori gangguan</b> utama dalam DSM-5-TR (5.4), dan <b>rawatan</b>, psikologi dan bioperubatan (5.5).</p>
      <p>Peperiksaan AP memberi unit ini 15–25% daripada pemberatnya. Jangkakan senario: gejala seseorang untuk dipadankan dengan gangguan, strategi daya tindak untuk dinamakan, kajian rawatan untuk dinilai, peringkat gerak balas tekanan untuk dikenal pasti.</p>`,
    cam: { target: [ST.gas - 0.8, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'gascurve', look: {}, scene: 'gas',
    fig: "Sindrom adaptasi umum",
  },
  {
    kicker: '5.1', title: "Tekanan dan penyebab tekanan", sub: "psikologi kesihatan, penilaian, dan tiga jenis penyebab tekanan",
    body: `
      <p class="lede"><b>Psikologi kesihatan</b> mengkaji bagaimana faktor psikologi, tingkah laku dan sosial mempengaruhi kesihatan fizikal dan penyakit. Topik utamanya ialah <b>tekanan</b>: proses kita menilai dan bertindak balas terhadap peristiwa, yang dipanggil <b>penyebab tekanan</b>, yang kita anggap mengancam atau mencabar.</p>
      <p><b>Penilaian</b> sama penting dengan peristiwa itu (Richard Lazarus). Peperiksaan yang sama boleh menjadi ancaman kepada seorang pelajar dan cabaran kepada pelajar lain. Tekanan yang memotivasikan dan dirasai sebagai cabaran ialah <b>eustres</b> (istilah Selye); tekanan yang merosakkan ialah <b>distres</b>.</p>
      <p>Penyebab tekanan terdiri daripada tiga jenis, seperti dalam rajah:</p>
      <ul>
        <li><b>Bencana</b>: peristiwa berskala besar yang tidak dapat diramal dan dikongsi ramai orang, seperti gempa bumi, taufan dan peperangan.</li>
        <li><b>Perubahan hidup yang penting</b>: kematian dalam keluarga, perceraian, berpindah, pekerjaan baharu. Malah perubahan yang menggembirakan memerlukan penyesuaian. <b>Skala Penarafan Penyesuaian Semula Sosial</b> (1967) oleh Holmes dan Rahe memberikan sejumlah unit perubahan hidup kepada setiap satu daripada ${M.SRRS_N} peristiwa:</li>
      </ul>
      ${srrs}
      <ul>
        <li><b>Kesulitan harian</b>: kesesakan lalu lintas, telefon hilang, pertengkaran. Setiap satunya kecil, tetapi bertimbun dan boleh menjejaskan kesihatan sama seperti peristiwa yang lebih besar.</li>
      </ul>
      <p>Pilihan juga boleh menjadi penyebab tekanan: konflik <b>hampiri–hampiri</b> (dua pilihan baik), konflik <b>elak–elak</b> (dua pilihan buruk), dan konflik <b>hampiri–elak</b> (satu pilihan dengan sisi baik dan buruk).</p>
      <p><b>Pengalaman buruk zaman kanak-kanak (ACE)</b>, seperti penderaan, pengabaian, atau penyakit mental, penyalahgunaan bahan atau pemenjaraan ahli isi rumah, ialah penyebab tekanan yang kesannya panjang. Kajian ACE CDC–Kaiser Permanente (Felitti dan rakan, 1998) mendapati corak dos–tindak balas: semakin banyak jenis kesengsaraan zaman kanak-kanak yang dilaporkan orang dewasa, semakin tinggi risiko mereka mendapat penyakit fizikal dan mental kemudian.</p>`,
    cam: { target: [ST.stressors, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'lifechanges', look: {}, scene: 'stressors',
    fig: "Tiga jenis penyebab tekanan",
  },
  {
    kicker: '5.1', title: "Badan di bawah tekanan", sub: "lawan atau lari, dan sindrom adaptasi umum",
    body: `
      <p class="lede">Gerak balas tekanan dibina untuk kecemasan yang singkat. Walter Cannon menamakannya <b>lawan atau lari</b>; hari ini ia sering dipanggil <b>lawan, lari atau kaku</b>.</p>
      <p>Dua sistem membawanya. <b>Sistem saraf simpatetik</b> memberi isyarat kepada bahagian dalam kelenjar adrenal (medula) untuk melepaskan epinefrin dan norepinefrin: kadar denyutan jantung, pernafasan dan gula darah meningkat dalam beberapa saat. Lebih perlahan, <b>hipotalamus</b> memberi isyarat kepada <b>pituitari</b>, yang memberi isyarat kepada bahagian luar kelenjar adrenal (korteks) untuk melepaskan <b>kortisol</b>: paksi HPA.</p>
      <p>Hans Selye mendapati corak gerak balas yang sama terhadap pelbagai pencetus tekanan dan menamakannya <b>sindrom penyesuaian am</b> (GAS). Rajah ialah bentuk ilustrasi bagi tiga peringkatnya:</p>
      <ul>${M.PHASES.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}</ul>
      <p>Memobilisasi diri untuk kecemasan adalah adaptif; kekal termobilisasi tidak. Tekanan berpanjangan menekan sistem imun, sebab itulah orang yang tertekan lebih kerap selsema dan sembuh lebih perlahan. Bidang yang mengkaji kaitan antara minda, sistem saraf dan sistem imun ini ialah <b>psikoneuroimunologi</b>. Tekanan kronik juga dikaitkan dengan penyakit jantung, tekanan darah tinggi (hipertensi) dan sakit kepala.</p>`,
    cam: { target: [ST.gas - 0.6, 3.0, 0], az: 6, el: 6, dist: 40 }, lit: 'phases', look: {}, scene: 'gas',
    fig: "Amaran, rintangan, keletihan",
  },
  {
    kicker: '5.1', title: "Menghadapi tekanan", sub: "berfokus masalah, berfokus emosi, dan tend and befriend",
    body: `
      <p class="lede"><b>Daya tindak (coping)</b> ialah cara kita mengurangkan tekanan dengan kaedah emosi, kognitif atau tingkah laku. Richard Lazarus dan Susan Folkman (1984) membahagikannya kepada dua.</p>
      <ul>
        <li><b>Daya tindak berfokuskan masalah</b> menyerang pencetus tekanan secara langsung: membuat rancangan belajar, meminta bantuan guru, meninggalkan pekerjaan yang buruk. Ia paling berkesan apabila keadaan boleh diubah, dan orang yang mempunyai rasa <b>kawalan</b> lebih kerap menggunakannya. Dalam rajah pencetus tekanan itu sendiri mengecil.</li>
        <li><b>Daya tindak berfokuskan emosi</b> mengubah reaksi sebaliknya: menilai semula keadaan, bersenam, bermeditasi, bercakap dengan kawan, atau mengambil ubat yang bertujuan mengurangkan gerak balas emosi yang tertekan. Ia sesuai untuk pencetus tekanan yang tidak boleh diubah, seperti kematian. Dalam rajah pencetus tekanan kekal sama besar, tetapi tolok kesusahan menurun. Sesetengah bentuk tidak sihat: penafian, atau menggunakan alkohol untuk melarikan diri.</li>
      </ul>
      <p><b>Menjaga dan berkawan (tend and befriend)</b> (Shelley Taylor dan rakan sekerja, 2000) ialah gerak balas tekanan kedua di samping lawan atau lari: melindungi anak (menjaga) dan mencari sokongan sosial (berkawan), terutamanya dilihat pada wanita dan dikaitkan dengan hormon oksitosin. Sokongan sosial ialah salah satu penampan terkuat terhadap tekanan; orang yang mempunyai hubungan rapat cenderung lebih sihat.</p>
      <p>Penampan lain: senaman aerobik, relaksasi dan meditasi, tidur yang cukup, dan perasaan mengawal peristiwa.</p>`,
    cam: { target: [ST.coping, 1.2, 0], az: -6, el: 16, dist: 60 }, lit: 'problem', look: {}, scene: 'coping',
    fig: "Tiga cara menghadapinya",
  },
  {
    kicker: '5.2', title: "Psikologi positif", sub: "kesejahteraan, kesyukuran dan kekuatan watak",
    body: `
      <p class="lede">Sepanjang kebanyakan sejarahnya, psikologi mengkaji apa yang tidak kena. <b>Psikologi positif</b>, yang dilancarkan oleh Martin Seligman dan Mihaly Csikszentmihalyi (2000), mengkaji apa yang membantu orang dan komuniti berkembang maju.</p>
      <p>Ia mempunyai tiga tonggak: <b>pengalaman subjektif yang positif</b> (kesejahteraan, kepuasan, harapan), <b>sifat individu yang positif</b> (kekuatan watak dan kebajikan), dan <b>institusi yang positif</b> (keluarga, sekolah dan komuniti yang memupuknya).</p>
      <p><b>Kesejahteraan subjektif</b> ialah penilaian seseorang sendiri tentang kebahagiaan dan kepuasan hidupnya. Amalan mudah meningkatkannya: <b>kesyukuran</b> (mencatat apa yang disyukuri, menulis surat terima kasih), perbuatan baik, dan menghayati detik-detik yang baik.</p>
      <p>Christopher Peterson dan Seligman (2004) mengelaskan ${M.N_STRENGTHS} <b>kekuatan watak</b> di bawah ${M.VIRTUES.length} <b>kebajikan</b> yang dihargai merentasi budaya. Rajah menyusunnya bertingkat; kesyukuran ialah salah satu kekuatan transendens. Orang yang menggunakan <b>kekuatan tandatangan</b> mereka, yang paling mencirikan mereka, melaporkan lebih banyak kebahagiaan dan kesejahteraan subjektif.</p>
      ${via}
      <p>Psikologi positif tidak menafikan penderitaan; ia menambah kajian tentang kekuatan kepada kajian tentang masalah.</p>`,
    cam: { target: [ST.strengths + 0.4, 2.4, 0], az: -8, el: 12, dist: 54 }, lit: 'strength', look: {}, scene: 'strengths',
    fig: "Enam kebajikan, dua puluh empat kekuatan",
  },
  {
    kicker: '5.2', title: "Daya lenting dan pertumbuhan pascatrauma", sub: "apa yang berlaku selepas kesengsaraan",
    body: `
      <p class="lede">Selepas kehilangan atau trauma, kebanyakan orang tidak jatuh. <b>Daya lenting</b> ialah keupayaan untuk menghadapi dan pulih daripada tekanan dan kesengsaraan.</p>
      <p>Rajah menunjukkan tiga perjalanan ilustrasi fungsi harian selepas peristiwa buruk:</p>
      <ul>
        <li><b>${rb.name}</b> (merah): penurunan sebentar, kemudian fungsi yang stabil. Kajian tentang kehilangan orang tersayang dan trauma, terutamanya oleh George Bonanno, mendapati ini corak yang paling biasa.</li>
        <li><b>${rc.name}</b>: penurunan yang dalam, kemudian kembali perlahan-lahan ke tahap asal.</li>
        <li><b>${rg.name}</b> (biru): selepas pergelutan, fungsi berakhir lebih tinggi daripada tahap permulaan. Richard Tedeschi dan Lawrence Calhoun menamakannya: perubahan positif yang datang daripada bergelut dengan krisis hidup yang sangat mencabar, seperti penghargaan yang lebih mendalam terhadap hidup, hubungan yang lebih rapat, rasa kekuatan diri, kemungkinan baharu, atau perubahan rohani.</li>
      </ul>
      <p>Daya lenting itu biasa, bukan anugerah yang jarang ada. Ia dibina daripada perkara yang dinamakan pada halaman sebelum ini: sokongan sosial, rasa kawalan, optimisme, daya tindak berfokus masalah apabila perubahan boleh dilakukan, dan kekuatan watak seperti harapan dan ketabahan.</p>`,
    cam: { target: [ST.bounce - 0.6, 3.0, 0], az: -6, el: 6, dist: 44 }, lit: 'resilience', look: {}, scene: 'bounce',
    fig: "Melentur, bukan patah",
  },
  {
    kicker: '5.3', title: "Apakah gangguan psikologi?", sub: "menyimpang, menekan, tidak berfungsi; DSM-5-TR",
    body: `
      <p class="lede"><b>Gangguan psikologi</b> ialah sindrom yang ditandai oleh gangguan yang signifikan secara klinikal dalam fikiran, emosi atau tingkah laku seseorang.</p>
      <p>Tiga soalan membantu menentukan sama ada tingkah laku itu satu gangguan:</p>
      <ul>
        <li><b>Menyimpang (deviant)</b>: adakah ia berbeza daripada norma budaya orang itu? Norma berbeza merentasi budaya dan sepanjang masa, jadi penyimpangan sahaja tidak cukup.</li>
        <li><b>Menyusahkan (distressing)</b>: adakah ia menyebabkan orang itu (atau orang lain) tertekan dengan ketara?</li>
        <li><b>Tidak berfungsi (dysfunctional)</b> (maladaptif): adakah ia mengganggu kehidupan harian, seperti kerja, sekolah atau hubungan?</li>
      </ul>
      <p>Di Amerika Syarikat, doktor mendiagnosis dengan <b>${M.DSM.ed}</b> (<i>Diagnostic and Statistical Manual of Mental Disorders</i>, edisi kelima, semakan teks), yang diterbitkan oleh ${M.DSM.by} pada ${M.DSM.year}. Ia menerangkan setiap gangguan melalui simptom dan tempohnya; bagi kebanyakan gangguan ia tidak menamakan punca. Mendiagnosis memerlukan latihan khusus dan alat diagnostik berasaskan bukti, dan kedua-dua manual dikemas kini secara tetap apabila penyelidikan dan amalan maju. Di peringkat antarabangsa, <b>${M.DSM.icd}</b> daripada ${M.DSM.icdBy} memainkan peranan yang sama. Diagnosis berguna hanya jika ia <b>boleh dipercayai</b> (doktor bersetuju) dan <b>sah</b> (ia meramalkan perjalanan penyakit dan rawatan yang membantu).</p>
      <p>Rajah menyusun sepuluh bab manual yang diliputi unit ini:</p>
      ${cats}
      <p>Label membantu doktor berkomunikasi, merancang rawatan dan menjalankan penyelidikan. Ia juga boleh menstigma, dan membentuk cara orang lain melihat seseorang; sama ada diagnosis membantu atau memudaratkan bergantung pada gangguan, orang itu, dan norma budaya, stigma, perkauman, seksisme, ageisme dan diskriminasi. Gunakan bahasa mengutamakan orang: seseorang yang <i>menghidap</i> skizofrenia, bukan ‘seorang skizofrenik’.</p>`,
    cam: { target: [ST.shelf, 2.4, 0], az: -10, el: 12, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: "Kategori dalam manual",
  },
  {
    kicker: '5.3', title: "Menerangkan gangguan", sub: "perspektif, model biopsikososial, diatesis–tekanan",
    body: `
      <p class="lede">Setiap perspektif psikologi menawarkan penerangan tersendiri tentang gangguan, dan tempat tersendiri untuk campur tangan.</p>
      ${tbl(['perspective', "gangguan datang daripada"], [
        ["Biologi", "gen, struktur otak, neurotransmiter, hormon"],
        ["Psikodinamik", "konflik tak sedar, selalunya dari zaman kanak-kanak"],
        ["Tingkah laku", "pembelajaran: pelaziman dan peneguhan"],
        ["Kognitif", "fikiran dan kepercayaan maladaptif"],
        ["Humanistik", "pertumbuhan terhalang: kekurangan sokongan sosial, tidak dapat merealisasikan potensi diri, ketakselarasan antara diri dan pengalaman"],
        ["Evolusi", "tingkah laku dan proses mental yang mengurangkan peluang kelangsungan hidup"],
        ["Sosiobudaya", "budaya, kemiskinan, keluarga, diskriminasi"],
      ])}
      <p>Pandangan hari ini menggabungkan semuanya. Kebanyakan ahli psikologi mengambil pendekatan <b>eklektik</b>, menggunakan lebih daripada satu perspektif untuk mendiagnosis dan merawat. <b>Model biopsikososial</b> berpendapat bahawa faktor biologi, psikologi dan sosiobudaya berinteraksi menghasilkan gangguan. <b>Model diatesis–tekanan</b> menerangkan bagaimana: <b>diatesis</b> (kecenderungan, seperti gen atau pengalaman awal) menjadikan seseorang terdedah, dan gangguan muncul apabila <b>tekanan</b> yang cukup ditambah.</p>
      <p>Dalam rajah (unit hipotetikal), empat orang membawa diatesis ${M.DIATH.join(', ')}, dan tekanan yang sama meningkat untuk mereka semua kepada ${M.STRESS_MAX}. Gangguan muncul pada ${M.THRESH}. Orang yang paling terdedah melepasi pada tekanan ${crossAt[3]}, yang seterusnya pada ${crossAt[2]}, yang seterusnya pada ${crossAt[1]}; yang paling kurang terdedah tidak pernah melepasi, kerana dia memerlukan ${crossAt[0]}.</p>
      <p>Inilah sebabnya kembar seiras boleh berbeza: gen yang sama, tekanan yang berbeza. Inilah juga sebabnya tekanan yang sama menjejaskan orang dengan begitu berbeza.</p>`,
    cam: { target: [ST.ds, 2.4, 0], az: -10, el: 12, dist: 44 }, lit: 'diathesis', look: {}, scene: 'ds',
    fig: "Kerentanan ditambah tekanan",
  },
  {
    kicker: '5.4', title: "Gangguan perkembangan saraf dan spektrum skizofrenia", sub: "ADHD, gangguan spektrum autisme, skizofrenia",
    body: `
      <p class="lede"><b>Gangguan neuroperkembangan</b> bermula pada zaman kanak-kanak, semasa otak berkembang.</p>
      <ul>
        <li><b>Gangguan kurang daya tumpuan/hiperaktif (ADHD)</b>: corak berterusan kurang perhatian dan/atau hiperaktif–impulsif yang mengganggu fungsi, dengan beberapa simptom hadir sebelum umur 12 tahun dan dalam lebih daripada satu suasana (di rumah dan di sekolah, misalnya).</li>
        <li><b>Gangguan spektrum autisme (ASD)</b>: kesukaran berterusan dalam komunikasi dan interaksi sosial, bersama corak tingkah laku, minat atau aktiviti yang terhad dan berulang. ‘Spektrum’: tahap keterukan dan sokongan yang diperlukan sangat berbeza.</li>
      </ul>
      <p><b>Skizofrenia</b> ialah gangguan psikotik: kehilangan hubungan dengan realiti. DSM-5-TR memerlukan dua atau lebih daripada lima simptom untuk sebahagian besar tempoh sebulan (sekurang-kurangnya satu daripada tiga yang pertama), dengan tanda-tanda berlangsung sekurang-kurangnya enam bulan:</p>
      <ul>
        <li><b>Simptom positif</b> (sesuatu yang ditambah): <b>delusi</b> (kepercayaan palsu, seperti dianiaya atau kebesaran), <b>halusinasi</b> (persepsi palsu, yang paling kerap mendengar suara), dan <b>pertuturan tidak teratur</b> (salad perkataan).</li>
        <li>Tingkah laku yang sangat tidak teratur atau <b>katatonik</b>: katatonia boleh berupa keterujaan, pergerakan tanpa tujuan (simptom positif), atau stupor, ketiadaan pergerakan (simptom negatif).</li>
        <li><b>Simptom negatif</b> (sesuatu yang hilang): <b>afek mendatar</b>, pertuturan berkurangan, kehilangan motivasi.</li>
      </ul>
      <p>Skizofrenia boleh akut (tiba-tiba, selalunya selepas tekanan) atau kronik (berkembang perlahan dan berpanjangan). Puncanya ialah gabungan biologi dan persekitaran. Risiko meningkat dengan kekerabatan genetik dengan seseorang yang menghidap skizofrenia, dan dengan pendedahan pranatal kepada virus; imbasan otak ramai pesakit menunjukkan ventrikel berisi cecair yang membesar. <b>Hipotesis dopamina</b> mengaitkan simptom positif dengan isyarat dopamina yang terlalu aktif: sinaps dalam rajah, tempat dopamina (merah) merentas ke reseptor dan diserap semula. Ubat yang menyekat reseptor dopamina mengurangkan simptom positif.</p>`,
    cam: { target: [ST.synapse - 0.6, 3.4, 0], az: -10, el: 8, dist: 34 }, lit: 'nt', look: { ssri: 0 }, scene: 'synapse',
    fig: "Sinaps dopamin",
  },
  {
    kicker: '5.4', title: "Gangguan kemurungan dan bipolar", sub: "kemurungan major, kemurungan berterusan, bipolar I dan II",
    body: `
      <p class="lede">Gangguan mood ialah gangguan emosi yang berpanjangan. Rajah menunjukkan perjalanan ilustrasi selama dua tahun berbanding julat tipikal (biru).</p>
      <ul>
        <li><b>Gangguan kemurungan major</b>: lima atau lebih daripada sembilan simptom selama sekurang-kurangnya dua minggu, hampir setiap hari, termasuk mood murung atau hilang minat atau keseronokan (anhedonia). Lain-lain: perubahan tidur, selera makan atau berat badan; keletihan; perasaan tidak berharga atau bersalah; sukar menumpukan perhatian; fikiran tentang kematian atau bunuh diri.</li>
        <li><b>Gangguan kemurungan berterusan</b>: mood murung hampir sepanjang hari, lebih banyak hari daripada tidak, selama sekurang-kurangnya dua tahun (satu tahun pada kanak-kanak dan remaja). Lebih ringan, tetapi lebih lama.</li>
        <li><b>Gangguan bipolar I</b>: sekurang-kurangnya satu <b>episod mania</b>, seminggu atau lebih mood dan tenaga yang luar biasa tinggi atau mudah marah, dengan rasa diri hebat, kurang perlu tidur, fikiran berlumba-lumba, pertuturan tertekan dan tingkah laku berisiko. Kebanyakan penghidapnya juga mengalami episod kemurungan.</li>
        <li><b>Gangguan bipolar II</b>: sekurang-kurangnya satu episod <b>hipomania</b> (lebih ringan, sekurang-kurangnya empat hari) dan sekurang-kurangnya satu episod kemurungan major, tetapi tidak pernah episod mania penuh.</li>
      </ul>
      <p>Penjelasan: <b>biologi</b> (risiko genetik, yang sangat kuat bagi gangguan bipolar; aktiviti serotonin dan norepinefrin yang rendah dalam kemurungan); <b>kognitif</b> (<b>ketidakberdayaan yang dipelajari</b> oleh Seligman, <b>gaya penjelasan pesimis</b> yang menyalahkan peristiwa buruk pada punca yang stabil, menyeluruh dan dalaman, dan <b>ruminasi</b>); <b>sosial</b> (kehilangan dan tekanan, diatesis yang bertemu tekanan).</p>
      <p>Kemurungan meningkatkan risiko bunuh diri. Di Amerika Syarikat, sesiapa sahaja boleh menelefon atau menghantar teks ke <b>988</b>, Suicide &amp; Crisis Lifeline.</p>`,
    cam: { target: [ST.mood + 0.4, 3.9, 0], az: -6, el: 6, dist: 44 }, lit: 'mdd', look: {}, scene: 'mood',
    fig: "Episod berbanding julat tipikal",
  },
  {
    kicker: '5.4', title: "Gangguan kebimbangan dan obsesif-kompulsif", sub: "ketakutan yang berpanjangan melebihi gunanya, dan mengapa mengelak mengekalkannya",
    body: `
      <p class="lede">Kebimbangan berguna ketika bahaya. Dalam gangguan kebimbangan ia berlebihan, berterusan dan tidak setimpal dengan ancaman sebenar.</p>
      <ul>
        <li><b>Fobia spesifik</b>: ketakutan yang sengit dan tidak rasional terhadap objek atau situasi tertentu (ketinggian, labah-labah, terbang), biasanya berlangsung enam bulan atau lebih.</li>
        <li><b>Gangguan kebimbangan sosial</b>: ketakutan yang sengit terhadap situasi sosial yang mungkin diperhatikan dan dinilai. Di Jepun, <b>taijin kyofusho</b> ialah bentuk khusus budaya: ketakutan bahawa orang lain menilai badan seseorang sebagai tidak diingini, menyinggung atau tidak menyenangkan.</li>
        <li><b>Gangguan panik</b>: <b>serangan panik</b> berulang yang tidak dijangka (lonjakan ketakutan sengit yang memuncak dalam beberapa minit: jantung berdegup kencang, sesak nafas, rasa malapetaka), diikuti oleh sebulan atau lebih risau tentang serangan lagi. Panik boleh mengambil bentuk khusus budaya, seperti <b>ataque de nervios</b>, yang dialami terutamanya oleh orang berketurunan Caribbean atau Iberia.</li>
        <li><b>Agorafobia</b>: ketakutan dan pengelakan situasi yang sukar untuk melarikan diri atau bantuan tidak tersedia, seperti keramaian atau pengangkutan awam.</li>
        <li><b>Gangguan kebimbangan umum (GAD)</b>: kerisauan berlebihan yang sukar dikawal tentang banyak perkara, lebih banyak hari daripada tidak, selama sekurang-kurangnya enam bulan.</li>
      </ul>
      <p><b>Gangguan obsesif-kompulsif (OCD)</b> kini mempunyai babnya sendiri: <b>obsesi</b> (fikiran mengganggu yang tidak diingini, seperti tentang pencemaran) dan/atau <b>kompulsi</b> (tingkah laku atau tindakan mental yang berulang, seperti membasuh tangan atau menyemak, dilakukan untuk mengurangkan kebimbangan), yang mengambil banyak masa atau menyebabkan tekanan. Gangguan berkaitan termasuk <b>gangguan penimbunan</b> dan gangguan dismorfik badan.</p>
      <p>Penerangan <b>pembelajaran</b> sesuai dengan rajah (penilaian hipotetikal). Ketakutan boleh diperoleh melalui pengkondisian klasik; melarikan diri kemudian mengekalkannya. Meninggalkan situasi yang ditakuti membawa kelegaan segera (merah): <b>peneguhan negatif</b>, yang menjadikan pengelakan lebih berkemungkinan pada kali berikutnya, jadi orang itu tidak pernah belajar bahawa ketakutan itu akan pudar. Kekal di situ (biru) menunjukkan bahawa ia memang pudar. Biologi menambah kecenderungan: amigdala yang bertindak balas berlebihan, dan risiko genetik.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: -6, el: 6, dist: 42 }, lit: 'escape', look: { expo: 0 }, scene: 'anxiety',
    fig: "Melarikan diri mengekalkan ketakutan",
  },
  {
    kicker: '5.4', title: "Gangguan trauma, disosiatif dan pemakanan", sub: "PTSD, gangguan identiti disosiatif, anoreksia dan bulimia",
    body: `
      <p class="lede">Tiga lagi bab manual: gangguan yang menyusuli trauma, gangguan ingatan dan identiti, dan gangguan pemakanan.</p>
      <p><b>Gangguan berkaitan trauma dan pencetus tekanan.</b> <b>Gangguan tekanan pascatrauma (PTSD)</b> menyusuli pendedahan kepada kematian sebenar atau yang diancam, kecederaan serius atau keganasan seksual. Selama lebih sebulan: <b>pencerobohan</b> (kilas balik, mimpi ngeri), <b>pengelakan</b> peringatan, <b>perubahan negatif dalam fikiran dan mood</b>, dan <b>perubahan dalam keterujaan dan kereaktifan</b> (kewaspadaan berlebihan, gerak balas terkejut yang berlebihan, insomnia, mudah marah atau permusuhan), selalunya dengan pemisahan emosi. Simptom yang berlangsung dari tiga hari hingga sebulan ialah <b>gangguan tekanan akut</b>. DSM-5-TR menambah <b>gangguan dukacita berpanjangan</b> kepada bab ini.</p>
      <p><b>Gangguan disosiatif</b> mengganggu fungsi kesedaran, ingatan dan identiti yang biasanya bersepadu.</p>
      <ul>
        <li><b>Amnesia disosiatif</b>: ketidakupayaan mengingat maklumat peribadi yang penting, biasanya tentang trauma, melebihi lupa biasa; kadangkala dengan <b>fugue disosiatif</b>, pengembaraan tiba-tiba jauh dari rumah dengan kehilangan identiti.</li>
        <li><b>Gangguan identiti disosiatif (DID)</b>, dahulu gangguan keperibadian berbilang: dua atau lebih keadaan keperibadian yang berbeza, dengan jurang ingatan yang berulang. Ia jarang berlaku, selalunya dikaitkan dengan trauma zaman kanak-kanak yang teruk, dan diagnosisnya diperdebatkan.</li>
      </ul>
      <p><b>Gangguan pemakanan dan makan.</b></p>
      <ul>
        <li><b>Anoreksia nervosa</b>: menyekat makanan sehingga berat badan yang rendah dengan ketara, dengan ketakutan sengit untuk menambah berat badan dan imej badan yang terherot. Ia mempunyai kadar kematian tertinggi antara gangguan ini.</li>
        <li><b>Bulimia nervosa</b>: <b>makan berlebihan (binge)</b> yang berulang diikuti oleh tingkah laku pampasan (muntah, julap, berpuasa, senaman berlebihan), sekurang-kurangnya sekali seminggu selama tiga bulan.</li>
        <li><b>Gangguan makan berlebihan (binge-eating)</b>: makan berlebihan yang berulang dengan tekanan, sekurang-kurangnya sekali seminggu selama tiga bulan, <i>tanpa</i> tingkah laku pampasan yang kerap.</li>
      </ul>`,
    cam: { target: [ST.shelf, 2.6, 0], az: 12, el: 10, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: "Trauma, disosiasi, pemakanan",
  },
  {
    kicker: '5.4', title: "Gangguan personaliti", sub: "sepuluh corak yang berpanjangan, dalam tiga kelompok",
    body: `
      <p class="lede"><b>Gangguan personaliti</b> ialah corak berpanjangan dan tidak fleksibel dalam berfikir, merasa dan berhubung dengan orang lain yang menyimpang daripada jangkaan budaya, bermula pada zaman remaja atau awal dewasa, dan menyebabkan distres atau kerosakan fungsi.</p>
      <p>DSM-5-TR mengumpulkan ${M.PDS.length} gangguan personaliti dalam ${M.CLUSTERS.length} kelompok. Rajah menyinarkan setiap satu bergilir-gilir:</p>
      ${pds}
      <p>Dua yang paling diberi perhatian. <b>Gangguan personaliti antisosial</b> didiagnosis hanya pada umur 18 tahun atau lebih, dengan bukti gangguan tingkah laku sebelum umur 15 tahun: tidak mengendahkan hak orang lain secara berpanjangan, penipuan, impulsif, keagresifan dan kurang penyesalan. Kajian tentang orang yang mempunyai sifat antisosial mengaitkannya dengan keterujaan yang rendah (kurang takut terhadap ancaman) dan aktiviti yang berkurang pada lobus frontal, yang membantu mengawal impuls.</p>
      <p><b>Gangguan personaliti garis sempadan</b>: ketidakstabilan hubungan, imej kendiri dan emosi, ketakutan yang kuat ditinggalkan, impulsif, dan sering mencederakan diri. Terapi tingkah laku dialektik dibangunkan untuk merawatnya (halaman 5.5).</p>`,
    cam: { target: [ST.clusters, 2.4, 0], az: -8, el: 12, dist: 52 }, lit: 'clusterB', look: {}, scene: 'clusters',
    fig: "Ganjil, dramatik, bimbang",
  },
  {
    kicker: '5.5', title: "Terapi celik akal", sub: "terapi psikodinamik dan humanistik",
    body: `
      <p class="lede"><b>Psikoterapi</b> merawat gangguan dengan teknik psikologi: ahli terapi yang terlatih dan klien, berbual. <b>Terapi celik akal</b> bertujuan memperbaik fungsi dengan meningkatkan kesedaran klien tentang motif dan perasaan yang mendasari.</p>
      <p><b>Terapi psikodinamik</b>, yang diturunkan daripada <b>psikoanalisis</b> Sigmund Freud, berusaha membawa konflik tak sedar ke dalam kesedaran:</p>
      <ul>
        <li><b>Asosiasi bebas</b>: klien menyebut apa-apa yang terlintas di fikiran, betapa remeh atau memalukan sekalipun.</li>
        <li><b>Rintangan</b>: menyekat bahan yang sarat kebimbangan (menukar topik, terlupa temu janji), yang dicatat oleh ahli terapi.</li>
        <li><b>Tafsiran</b>: ahli terapi mencadangkan makna mimpi, rintangan dan tingkah laku lain.</li>
        <li><b>Transferens</b>: klien mengarahkan perasaan daripada hubungan lain, seperti dengan ibu bapa, kepada ahli terapi.</li>
      </ul>
      <p>Terapi psikodinamik moden lebih singkat dan bersemuka, tertumpu pada hubungan semasa dan corak yang berulang.</p>
      <p><b>Terapi humanistik</b> bertujuan untuk pertumbuhan dan penerimaan diri. Terapi <b>berpusatkan orang</b> (berpusatkan klien) Carl Rogers bersifat <b>tidak mengarah</b>: klien yang memimpin, dan ahli terapi menyediakan tiga syarat:</p>
      <ul>
        <li><b>Keikhlasan</b>: bersikap terbuka dan jujur, tidak bersembunyi di sebalik sikap profesional.</li>
        <li><b>Penghormatan positif tanpa syarat</b>: menerima klien tanpa menghakimi.</li>
        <li><b>Empati</b>: memahami perasaan klien dari dalam.</li>
      </ul>
      <p>Kaedahnya ialah <b>mendengar secara aktif</b>: mengulang, menyatakan semula dan menjelaskan apa yang klien katakan, seperti dalam rajah, apabila kata-kata klien (merah) kembali sebagai pantulan ahli terapi (biru).</p>`,
    cam: { target: [ST.talk, 2.0, 0], az: -8, el: 10, dist: 30 }, lit: 'reflect', look: {}, scene: 'talk',
    fig: "Mendengar secara aktif",
  },
  {
    kicker: '5.5', title: "Terapi tingkah laku", sub: "pendedahan, pelaziman aversif, ekonomi token",
    body: `
      <p class="lede">Terapi tingkah laku merawat tingkah laku itu sendiri, dengan menggunakan prinsip pembelajaran. Ia tidak mencari punca tersembunyi.</p>
      <p><b>Teknik pengkondisian klasik</b> menggantikan gerak balas yang tidak diingini dengan yang baharu (<b>pengkondisian balas</b>). Mary Cover Jones (1924) melegakan ketakutan seorang budak lelaki terhadap arnab dengan mendekatkan seekor arnab secara beransur-ansur semasa dia makan.</p>
      <ul>
        <li><b>Terapi pendedahan</b> mendedahkan orang, dalam imaginasi, dalam realiti maya atau dalam kehidupan sebenar (in vivo), kepada apa yang mereka takuti dan elakkan. Dalam rajah (penilaian hipotetikal), kekal di situ membiarkan kebimbangan memuncak dan menurun dengan sendirinya (biru): <b>habituasi</b>. Setiap sesi bermula lebih rendah (${M.SESSIONS.join(', then ')}); melarikan diri (merah) tidak mengajar apa-apa.</li>
        <li><b>Penyahpekaan sistematik</b> (Joseph Wolpe): klien belajar relaksasi mendalam, membina <b>hierarki kebimbangan</b> dari situasi yang paling kurang ditakuti hingga paling ditakuti, dan mendakinya langkah demi langkah sambil berehat. Seseorang tidak boleh berasa santai dan cemas pada masa yang sama.</li>
        <li><b>Banjir (flooding)</b>: pendedahan sengit kepada situasi yang ditakuti sekaligus, sehingga ketakutan reda.</li>
        <li><b>Pengkondisian aversif</b> menggandingkan tingkah laku yang tidak diingini dengan keadaan yang tidak menyenangkan: ubat yang menyebabkan loya apabila alkohol diminum, pengilat pahit pada kuku yang digigit.</li>
      </ul>
      <p><b>Teknik pengkondisian operan</b> mengubah akibat. Dalam <b>ekonomi token</b>, tingkah laku yang dikehendaki mendapat token yang boleh ditukar dengan keistimewaan atau habuan; ia digunakan di hospital, sekolah dan rumah. <b>Analisis tingkah laku gunaan</b> menggunakan prinsip pengkondisian pada gangguan mental dan ketidakupayaan perkembangan; terapi pendedahan, terapi aversif dan ekonomi token semuanya menggunakannya, dan ia digunakan untuk mengajar kemahiran, misalnya kepada kanak-kanak dengan gangguan spektrum autisme.</p>
      <p><b>Maklum balas bio (biofeedback)</b> juga menggunakan pengkondisian: monitor menunjukkan kepada klien isyarat badan, seperti kadar denyutan jantung atau ketegangan otot, supaya mereka dapat belajar mengawal aktiviti simpatetik dan parasimpatetik yang mencetuskan kebimbangan atau kemurungan.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: 6, el: 6, dist: 42 }, lit: 'exposure', look: { expo: 1 }, scene: 'anxiety',
    fig: "Pendedahan: kekal sehingga ia reda",
  },
  {
    kicker: '5.5', title: "Terapi kognitif", sub: "REBT, terapi kognitif, CBT dan DBT",
    body: `
      <p class="lede">Terapi kognitif menganggap bahawa fikiran membentuk perasaan dan tingkah laku, jadi mengubah pemikiran mengubah cara kita merasa dan bertindak.</p>
      <p><b>Terapi tingkah laku rasional-emotif (REBT)</b>, daripada Albert Ellis, bersifat konfrontasi. Modelnya <b>ABC</b>: <b>peristiwa pencetus</b> (A) tidak menyebabkan <b>akibat</b> emosi (C) secara langsung; <b>kepercayaan</b> (B) tentangnya yang menyebabkannya. Ahli terapi dengan tegas <b>mempertikaikan</b> (D) kepercayaan yang tidak rasional, selalunya ‘mesti’ dan ‘seharusnya’. Rajah memberi contoh ilustrasi: selepas ‘${M.ABC.A}’, kepercayaan ‘${M.ABC.B0}’ membawa kepada ‘${M.ABC.C0}’; apabila dipertikaikan dan digantikan dengan ‘${M.ABC.B1}’, ia membawa kepada ‘${M.ABC.C1}’.</p>
      <p><b>Terapi kognitif</b>, daripada Aaron Beck, lebih lembut: ahli terapi dan klien menguji fikiran automatik yang negatif terhadap bukti, seperti saintis, dan menggantikannya dengan yang lebih tepat (<b>penstrukturan semula kognitif</b>). Beck menerangkan <b>triad kognitif</b> kemurungan (pandangan negatif tentang diri, dunia dan masa depan) dan <b>herotan kognitif</b>: katastrofisasi, generalisasi berlebihan, pemikiran semua-atau-tiada.</p>
      <p><b>Terapi kognitif-tingkah laku (CBT)</b> menggabungkan kedua-dua pendekatan: mengubah pemikiran yang merugikan diri <i>dan</i> mempraktikkan tingkah laku baharu, dengan kerja rumah antara sesi. Ia antara rawatan yang paling disokong bagi kemurungan dan gangguan kebimbangan.</p>
      <p><b>Terapi tingkah laku dialektik (DBT)</b>, yang dibangunkan oleh Marsha Linehan untuk gangguan personaliti sempadan dan mencederakan diri, mengimbangi penerimaan dan perubahan. Ia mengajar kesedaran penuh, toleransi kesusahan, pengawalan emosi dan kemahiran antara peribadi, dalam sesi individu dan kumpulan.</p>`,
    cam: { target: [ST.abc + 0.4, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'abcB', look: {}, scene: 'abc',
    fig: "Mempertikaikan kepercayaan",
  },
  {
    kicker: '5.5', title: "Terapi bioperubatan", sub: "ubat, rangsangan otak dan psikopembedahan",
    body: `
      <p class="lede"><b>Terapi bioperubatan</b> mengubah kimia atau fungsi otak secara langsung. <b>Psikofarmakologi</b>, kajian tentang kesan ubat terhadap minda dan tingkah laku, menjadikan terapi ubat sebagai rawatan bioperubatan yang paling banyak digunakan.</p>
      ${tbl(['class', "digunakan untuk", "cara ia berfungsi"], [
        ["Antipsikotik", "skizofrenia, psikosis", "menyekat reseptor dopamin"],
        ["Antidepresan (SSRI)", "kemurungan, kebimbangan, OCD", "menyekat ambilan semula serotonin"],
        ["Anti-kebimbangan (benzodiazepin)", "kebimbangan, panik", "meningkatkan kesan GABA"],
        ["Penstabil mood (litium)", "gangguan bipolar", "menstabilkan turun naik mood"],
        ["Perangsang", 'ADHD', "meningkatkan aktiviti dopamin dan norepinefrin"],
      ])}
      <p>Dalam rajah, <b>SSRI</b> (perencat pengambilan semula serotonin terpilih, seperti fluoxetine) menyekat pengangkut (biru), jadi serotonin (merah) kekal lebih lama dalam sinaps. Antidepresan mengambil masa beberapa minggu untuk mencapai kesan penuh.</p>
      <p>Setiap kelas mempunyai kosnya. Antipsikotik generasi pertama (chlorpromazine, haloperidol) boleh menyebabkan <b>diskinesia tardif</b>, pergerakan muka dan lidah yang tidak disengajakan; antipsikotik generasi kedua (atipikal), seperti clozapine dan risperidone, membawa risiko lain, seperti pertambahan berat badan. Benzodiazepin boleh menyebabkan ketagihan. Kajian tentang ubat menggunakan reka bentuk <b>buta dua kali</b> dan <b>terkawal plasebo</b> kerana jangkaan sahaja memperbaiki simptom.</p>
      <p><b>Rangsangan otak.</b> <b>Terapi elektrokonvulsif (ECT)</b> melalukan arus ringkas melalui otak pesakit yang dibius, menyebabkan sawan terkawal; ia boleh membantu kemurungan teruk yang tidak bertindak balas terhadap ubat, dengan kos sedikit kehilangan ingatan. <b>Rangsangan magnet transkranial berulang (rTMS)</b> menggunakan denyutan magnet melalui kulit kepala, tanpa bius atau sawan.</p>
      <p><b>Psikopembedahan</b> membuang atau memusnahkan tisu otak (lesi). <b>Lobotomi</b>, yang memotong sambungan ke lobus frontal, digunakan secara meluas pada pertengahan 1900-an dan kini ditinggalkan; pembedahan ialah pilihan terakhir yang jarang.</p>`,
    cam: { target: [ST.synapse, 3.4, 0], az: 8, el: 8, dist: 34 }, lit: 'ssri', look: { ssri: 1 }, scene: 'synapse',
    fig: "SSRI menyekat ambilan semula",
  },
  {
    kicker: '5.5', title: "Adakah terapi berkesan?", sub: "meta-analisis, amalan berasaskan bukti, dan siapa yang dicapainya",
    body: `
      <p class="lede">Tanggapan klien dan ahli terapi boleh mengelirukan: orang sering mencari terapi pada saat paling teruk dan akan bertambah baik sedikit juga (<b>regresi ke arah min</b>), dan mengharapkan bantuan itu membantu (<b>kesan plasebo</b>). Hanya kajian terkawal yang dapat memberitahu.</p>
      <p>Mary Lee Smith dan Gene Glass (${M.SG.year}) menggabungkan ${M.SG.studies} kajian terkawal dalam satu <b>meta-analisis</b>, ringkasan statistik bagi keputusan banyak kajian. <b>Saiz kesan</b> puratanya ialah ${M.SG.d}: min hasil kumpulan yang dirawat lebih baik sebanyak ${M.SG.d} sisihan piawai daripada kumpulan yang tidak dirawat. Dalam rajah, taburan yang dirawat (merah) beralih sebanyak itu, dan klien yang dirawat secara purata lebih baik daripada ${M.SG_PCT}% klien yang tidak dirawat (biru).</p>
      <p>Penyelidikan kemudian memperhalusinya:</p>
      <ul>
        <li><b>Amalan berasaskan bukti</b> menggabungkan penyelidikan terbaik, kepakaran doktor, dan ciri, budaya serta keutamaan klien.</li>
        <li>Sesetengah terapi paling sesuai dengan sesetengah gangguan: pendedahan untuk fobia dan PTSD, CBT untuk kemurungan dan kebimbangan, DBT untuk gangguan personaliti sempadan.</li>
        <li>Merentasi pendekatan, <b>pakatan terapeutik</b> yang kukuh (kepercayaan dan matlamat bersama antara klien dan ahli terapi) meramalkan hasil yang lebih baik.</li>
        <li>Ramai ahli terapi bersifat <b>eklektik</b>, menggabungkan teknik daripada beberapa pendekatan.</li>
        <li><b>Terapi individu</b> ialah seorang klien dengan seorang ahli terapi: peribadi, dan disesuaikan dengan orang itu. <b>Terapi kumpulan</b> merawat beberapa klien serentak: kosnya lebih rendah bagi setiap klien, dan ahli belajar bahawa orang lain berkongsi masalah mereka dan saling memberi sokongan dan maklum balas. <b>Terapi keluarga</b> merawat keluarga sebagai satu sistem.</li>
        <li><b>Kerendahan hati budaya</b>: ahli terapi sentiasa sedar tentang andaian budaya mereka sendiri dan mempelajari budaya klien, kerana nilai, cara menyatakan kesusahan dan jangkaan terhadap terapi berbeza.</li>
      </ul>
      <p><b>Etika.</b> Ahli psikologi yang merawat klien mengikut prinsip etika APA, termasuk tanpa mudarat (jangan memudaratkan), kesetiaan, integriti, serta menghormati hak dan maruah orang.</p>
      <p><b>Tempat rawatan berlaku.</b> Apabila ubat psikotropik menjadi lebih meluas digunakan dan berkesan, hospital dan suaka telah <b>menyahinstitusikan</b> sejumlah besar orang pada akhir abad ke-20. Rawatan kini kebanyakannya tidak berpusat, sering menggabungkan ubat dan psikoterapi.</p>
      <p><b>Hipnosis</b> telah menunjukkan keberkesanan dalam merawat kesakitan dan kebimbangan. Penyelidikan tidak menyokong penggunaannya untuk mendapatkan semula ingatan yang tepat atau untuk meregresikan orang kepada umur yang lebih awal.</p>`,
    cam: { target: [ST.outcome, 2.6, 0], az: -6, el: 6, dist: 38 }, lit: 'treated', look: {}, scene: 'outcome',
    fig: "Saiz kesan 0.68",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gasT = s => M.gasT(M.U(s, 'gas'));
const phaseNow = s => { const p = M.phaseAt(gasT(s)); return p ? p.name : "sebelum penyebab tekanan"; };
const dsSt = s => M.stressAt(M.U(s, 'ds'));
const cat = s => M.CATS[M.catAt(s).k];
const pd = s => M.PDS[M.pdAt(s).k];
const cnt = s => Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS);
export const PLATES = {
  gascurve: { text: "Daya tahan terhadap tekanan melalui sindrom adaptasi umum: bentuk ilustrasi tiga peringkat Selye.", facts: s => [['stage', phaseNow(s)], ['resistance', M.gasR(gasT(s)) > M.GAS.normal + 0.05 ? "melebihi normal" : M.gasR(gasT(s)) < M.GAS.normal - 0.05 ? "di bawah normal" : 'normal']] },
  normal: { text: "Paras daya tahan sebelum penyebab tekanan bermula.", facts: () => [["di atasnya", "peringkat rintangan"], ["di bawahnya", "penurunan semasa amaran dan keletihan"]] },
  stressor: { text: "Penyebab tekanan yang bermula dan berterusan: Selye mendedahkan haiwan kepada kesejukan, kecederaan, toksin dan penyebab tekanan berpanjangan yang lain.", facts: () => [['response', "tiga peringkat yang sama, apa pun penyebab tekanannya"]] },
  phases: { text: "Tiga peringkat sindrom adaptasi umum.", facts: () => M.PHASES.map(p => [p.name.toLowerCase(), p.text]) },
  stressfloor: { text: "Tiga jenis penyebab tekanan, daripada yang jarang dan dikongsi hingga yang kecil dan harian.", facts: () => [['catastrophes', "bencana alam, peperangan"], ["perubahan hidup", "kematian, perceraian, berpindah"], ["kesulitan harian", "kegusaran seharian"]] },
  stressed: { text: "Seorang di bawah setiap jenis beban. Tahap tekanannya juga bergantung pada penilaian: ancaman atau cabaran.", facts: () => [['appraisal', "Lazarus"]] },
  catastrophe: { text: "Bencana: peristiwa berskala besar yang tidak dapat diramal dan dikongsi ramai orang, seperti gempa bumi atau peperangan.", facts: () => [['examples', "gempa bumi, taufan, peperangan"]] },
  lifechanges: { text: "Perubahan hidup yang penting, disusun mengikut unit perubahan hidup daripada Skala Penarafan Penyesuaian Semula Sosial Holmes dan Rahe. Biru: perubahan positif, masih penyebab tekanan.", facts: () => M.LIFE.map(i => [M.SRRS[i].ev.toLowerCase(), `${M.SRRS[i].lcu} units`]) },
  hassles: { text: "Kesulitan harian: setiap satu kecil, tetapi bertimbun.", facts: () => [['examples', M.HASSLES.slice(0, 4).join(', ')]] },
  copestress: { text: "Penyebab tekanan yang sama dalam setiap lorong: peperiksaan minggu depan.", facts: s => [['now', M.copeU(M.U(s, 'coping')).act > 0.5 ? 'coping' : "tekanan meningkat"]] },
  gauge: { text: "Distres: seberapa kuat setiap orang bertindak balas (ilustrasi). Setiap tindak balas daya tindak menurunkannya.", facts: s => [['level', `${Math.round(100 * M.distress(M.U(s, 'coping')))}% daripada puncak`]] },
  problem: { text: "Daya tindak berfokus masalah mengubah penyebab tekanan itu sendiri; paling baik apabila keadaan boleh dikawal.", facts: () => [['example', M.COPE[0].ex]] },
  emotion: { text: "Daya tindak berfokus emosi mengubah reaksi; paling baik apabila penyebab tekanan tidak dapat diubah.", facts: () => [['example', M.COPE[1].ex]] },
  tend: { text: "Tend and befriend: melindungi orang lain dan mencari sokongan (Taylor dan rakan, 2000), dikaitkan dengan oksitosin.", facts: () => [['example', M.COPE[2].ex]] },
  virtues: { text: "Enam kebajikan yang dihargai merentasi budaya, dalam klasifikasi VIA Peterson dan Seligman (2004).", facts: () => M.VIRTUES.map(v => [v.name.toLowerCase(), `${v.strengths.length} strengths`]) },
  strength: { text: "Kekuatan watak, setiap satu diletakkan di bawah kebajikannya. Kesyukuran (biru) ialah kekuatan transendensi.", facts: s => [['placed', `${cnt(s)} of ${M.N_STRENGTHS}`]] },
  adversity: { text: "Peristiwa buruk, dan paras fungsi harian sebelum itu.", facts: () => [['examples', "kehilangan, penyakit, trauma"]] },
  resilience: { text: "Daya lenting: penurunan sebentar, kemudian fungsi yang stabil. Corak paling biasa selepas kehilangan dan trauma.", facts: () => [['shape', 'illustrative']] },
  recovery: { text: "Pemulihan: penurunan yang dalam, kemudian kembali perlahan-lahan ke paras permulaan.", facts: () => [['shape', 'illustrative']] },
  growth: { text: "Pertumbuhan pascatrauma: perubahan positif selepas bergelut dengan krisis (Tedeschi dan Calhoun).", facts: () => [['examples', "penghargaan terhadap hidup, hubungan lebih rapat, kekuatan diri"]] },
  shelf: { text: `${M.DSM.ed}, diterbitkan oleh ${M.DSM.by} pada ${M.DSM.year}: gangguan yang dihuraikan melalui simptom dan tempohnya.`, facts: () => [['international', `${M.DSM.icd} (${M.DSM.icdBy})`]] },
  volumes: { text: "Sepuluh bab manual yang dilindungi unit ini, ditarik keluar satu demi satu.", facts: s => [['chapter', cat(s).name], ['examples', cat(s).ex]] },
  dsfloor: { text: "Empat orang, tekanan yang sama, kerentanan yang berbeza (unit hipotesis).", facts: s => [['stress', dsSt(s).toFixed(1)], ["melebihi ambang", `${M.crossed(dsSt(s))} of ${M.DIATH.length}`]] },
  diathesis: { text: "Diatesis: kecenderungan, seperti gen atau pengalaman awal, yang menjadikan gangguan lebih berkemungkinan di bawah tekanan.", facts: () => [['diatheses', M.DIATH.join(', ')]] },
  dsstress: { text: "Tekanan daripada persekitaran, sama untuk semua orang.", facts: s => [['stress', dsSt(s).toFixed(1)], ['maximum', `${M.STRESS_MAX}`]] },
  threshold: { text: "Ambang: apabila diatesis ditambah tekanan mencapainya, gangguan muncul.", facts: () => [['threshold', `${M.THRESH}`]] },
  pre: { text: "Terminal akson neuron penghantar: vesikel membebaskan neurotransmiter; pengangkut mengambilnya semula (ambilan semula).", facts: () => [['reuptake', "mengitar semula neurotransmiter"]] },
  post: { text: "Neuron penerima: neurotransmiter yang terikat pada reseptornya meneruskan isyarat.", facts: () => [['antipsychotics', "menyekat reseptor dopamin di sini"]] },
  nt: { text: "Molekul neurotransmiter menyeberangi celah sinaps.", facts: () => [["halaman skizofrenia", 'dopamine'], ["halaman bioperubatan", 'serotonin']] },
  ssri: { text: "Perencat ambilan semula serotonin terpilih menyekat pengangkut, jadi serotonin kekal lebih lama dalam sinaps.", facts: () => [['example', 'fluoxetine'], ["digunakan untuk", "kemurungan, kebimbangan, OCD"]] },
  mddband: { text: "Julat tipikal mood harian.", facts: () => [['shape', 'illustrative']] },
  mdd: { text: "Gangguan kemurungan major: episod kemurungan yang berlangsung dua minggu atau lebih.", facts: () => [['criteria', "lima atau lebih daripada sembilan simptom, sekurang-kurangnya dua minggu"]] },
  bipband: { text: "Julat tipikal mood harian.", facts: () => [['shape', 'illustrative']] },
  bip: { text: "Gangguan bipolar I: sekurang-kurangnya satu episod mania, biasanya disertai episod kemurungan.", facts: () => [["episod mania", "sekurang-kurangnya seminggu"], ["hipomania (bipolar II)", "sekurang-kurangnya empat hari"]] },
  escape: { text: "Melarikan diri daripada situasi yang ditakuti: kebimbangan turun serta-merta, dan kelegaan itu meneguhkan pengelakan secara negatif.", facts: () => [['ratings', 'hypothetical']] },
  exposure: { text: "Pendedahan: kekal sehingga kebimbangan reda sendiri (habituasi).", facts: () => [["kemuncak sesi 1", `${M.SESSIONS[0]}`]] },
  sessions: { text: "Sesi pendedahan kemudian bermula lebih rendah dan menurun lebih cepat.", facts: () => [['peaks', M.SESSIONS.join(', ')]] },
  clusterA: { text: "Kelompok A: ganjil atau eksentrik.", facts: () => M.CLUSTERS[0].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterB: { text: "Kelompok B: dramatik, emosional atau tidak menentu.", facts: () => M.CLUSTERS[1].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterC: { text: "Kelompok C: bimbang atau penakut.", facts: () => M.CLUSTERS[2].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  room: { text: "Sesi terapi: dalam terapi berpusatkan orang, bersemuka dan dipimpin oleh klien.", facts: () => [['approach', 'nondirective']] },
  client: { text: "Klien, yang bercakap tentang apa-apa yang penting kepadanya.", facts: () => [['leads', "sesi"]] },
  therapist: { text: "Ahli terapi, yang menawarkan tiga syarat Rogers.", facts: () => [['conditions', "keikhlasan, penghormatan positif tanpa syarat, empati"]] },
  words: { text: "Apa yang klien katakan.", facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  reflect: { text: "Mendengar secara aktif: ahli terapi mengulang, menyatakan semula dan menjelaskan, supaya klien mendengar perasaannya sendiri diterima.", facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  abcA: { text: "A, peristiwa pencetus (contoh ilustrasi).", facts: () => [['event', M.ABC.A]] },
  abcB: { text: "B, kepercayaan tentang peristiwa itu: dalam REBT, punca sebenar akibat emosi.", facts: s => [['now', M.abcU(M.U(s, 'abc')).d < 0.5 ? `irrational: ${M.ABC.B0}` : `rational: ${M.ABC.B1}`]] },
  abcC: { text: "C, akibat emosi dan tingkah laku.", facts: s => [['now', M.abcU(M.U(s, 'abc')).e < 0.5 ? M.ABC.C0 : M.ABC.C1]] },
  abclinks: { text: "Dalam model Ellis, A tidak menyebabkan C secara langsung; ia bertindak melalui B.", facts: () => [['model', "A → B → C"]] },
  dispute: { text: "D, mempertikaikan: ahli terapi mencabar kepercayaan yang tidak rasional sehingga klien menggantikannya.", facts: () => [['therapy', "terapi tingkah laku rasional-emotif (Ellis)"]] },
  untreated: { text: "Klien yang tidak dirawat dalam kumpulan kawalan: hasil tersebar di sekitar min mereka.", facts: () => [['mean', '0']] },
  treated: { text: `Klien yang dirawat, beralih sebanyak saiz kesan purata Smith dan Glass merentasi ${M.SG.studies} kajian.`, facts: s => [['shift', `${M.shiftAt(M.U(s, 'outcome')).toFixed(2)} SD`], ["pada anjakan penuh", `${M.SG.d} SD`]] },
  beaten: { text: "Klien yang tidak dirawat yang dikalahkan oleh klien dirawat purata.", facts: s => [['share', `${Math.round(100 * M.cdf(M.shiftAt(M.U(s, 'outcome'))))}%`], ["pada anjakan penuh", `${M.SG_PCT}%`]] },
};
