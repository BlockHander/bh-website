// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; diagnostic rules are DSM-5-TR's, in paraphrase.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const srrs = tbl(["peristiwa hidup", "unit perubahan hidup"], M.SRRS.map(e => [e.ev, e.lcu]));
const via = tbl(['virtue', 'strengths'], M.VIRTUES.map(v => [v.name, v.strengths.join(', ')]));
const cats = tbl(["bab DSM-5-TR", 'examples'], M.CATS.map(c => [c.name, c.ex]));
const pds = tbl(['cluster', 'disorder', "pola inti"], M.CLUSTERS.flatMap(c => c.pds.map(([n, t], j) => [j ? '' : `${c.key}: ${c.kind}`, n, t])));
const crossAt = M.DIATH.map(d => Math.max(M.THRESH - d, 0));
const [rb, rc, rg] = M.TRAJ;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kesehatan mental dan fisik", sub: "stres, kesejahteraan, gangguan, dan penanganannya",
    body: `
<p class="lede">Pikiran dan tubuh adalah satu sistem. Apa yang kita pikirkan dan rasakan mengubah cara kerja tubuh, dan keadaan tubuh mengubah cara kita berpikir dan merasa. Unit ini mengikuti kaitan itu dari stres sehari-hari hingga gangguan psikologis yang serius dan cara penanganannya.</p>
<p>Gambar menunjukkan potret yang paling terkenal tentangnya: <b>sindrom adaptasi umum</b> Hans Selye. Sebuah stresor dimulai dan tidak berhenti. Resistensi tubuh mula-mula turun, lalu naik di atas normal dan bertahan, dan akhirnya, jika stresor berlangsung cukup lama, merosot di bawah titik awalnya.</p>
<p>Bab ini membahas, secara berurutan: <b>psikologi kesehatan</b> dan stres (5.1), <b>psikologi positif</b> (5.2), bagaimana psikolog <b>menjelaskan dan mengklasifikasikan</b> gangguan (5.3), <b>kategori gangguan</b> utama dalam DSM-5-TR (5.4), dan <b>penanganan</b>, psikologis dan biomedis (5.5).</p>
<p>Ujian AP memberi unit ini 15–25% bobotnya. Harapkan skenario: gejala seseorang untuk dicocokkan dengan sebuah gangguan, strategi koping untuk disebutkan, studi tentang suatu penanganan untuk dinilai, tahap respons stres untuk diidentifikasi.</p>`,
    cam: { target: [ST.gas - 0.8, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'gascurve', look: {}, scene: 'gas',
    fig: "Sindrom adaptasi umum",
  },
  {
    kicker: '5.1', title: "Stres dan stresor", sub: "psikologi kesehatan, penilaian (appraisal), dan tiga jenis stresor",
    body: `
      <p class="lede"><b>Psikologi kesehatan</b> mempelajari bagaimana faktor psikologis, perilaku, dan sosial memengaruhi kesehatan dan penyakit fisik. Topik utamanya adalah <b>stres</b>: proses ketika kita menilai dan menanggapi peristiwa, yang disebut <b>stresor</b>, yang kita anggap mengancam atau menantang.</p>
      <p><b>Penilaian (appraisal)</b> sama pentingnya dengan peristiwanya (Richard Lazarus). Ujian yang sama bisa menjadi ancaman bagi satu siswa dan tantangan bagi siswa lain. Stres yang memotivasi dan terasa seperti tantangan adalah <b>eustres</b> (istilah Selye); stres yang merugikan adalah <b>distres</b>.</p>
      <p>Stresor ada tiga jenis, seperti pada gambar:</p>
      <ul>
        <li><b>Bencana</b>: peristiwa berskala besar yang tidak dapat diprediksi dan dialami banyak orang, seperti gempa bumi, badai, dan perang.</li>
        <li><b>Perubahan hidup yang signifikan</b>: kematian anggota keluarga, perceraian, pindah rumah, pekerjaan baru. Bahkan perubahan yang menyenangkan menuntut penyesuaian. <b>Skala Penilaian Penyesuaian Sosial</b> (Social Readjustment Rating Scale) dari Holmes dan Rahe (1967) memberi setiap dari ${M.SRRS_N} peristiwa sejumlah unit perubahan hidup:</li>
      </ul>
      ${srrs}
      <ul>
        <li><b>Masalah sehari-hari</b>: kemacetan, ponsel hilang, pertengkaran. Masing-masing kecil, tetapi menumpuk dan bisa merusak kesehatan sebanyak peristiwa yang lebih besar.</li>
      </ul>
      <p>Pilihan juga bisa menjadi stresor: konflik <b>mendekat–mendekat</b> (dua pilihan baik), konflik <b>menghindar–menghindar</b> (dua pilihan buruk), dan konflik <b>mendekat–menghindar</b> (satu pilihan dengan sisi baik dan buruk).</p>
      <p><b>Pengalaman buruk masa kanak-kanak (ACEs)</b>, seperti kekerasan, penelantaran, atau anggota rumah tangga yang sakit mental, menyalahgunakan zat, atau dipenjara, adalah stresor dengan dampak jangka panjang. Studi ACE CDC–Kaiser Permanente (Felitti dan rekan, 1998) menemukan pola dosis–respons: makin banyak jenis kesulitan masa kecil yang dilaporkan orang dewasa, makin tinggi risiko mereka terkena penyakit fisik dan mental di kemudian hari.</p>
`,
    cam: { target: [ST.stressors, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'lifechanges', look: {}, scene: 'stressors',
    fig: "Tiga jenis stresor",
  },
  {
    kicker: '5.1', title: "Tubuh di bawah stres", sub: "lawan atau lari, dan sindrom adaptasi umum",
    body: `
      <p class="lede">Respons stres dibuat untuk keadaan darurat singkat. Walter Cannon menyebutnya <b>lawan atau lari</b> (fight or flight); kini sering disebut <b>lawan, lari, atau membeku</b>.</p>
      <p>Dua sistem membawanya. <b>Sistem saraf simpatik</b> memberi sinyal kepada bagian dalam kelenjar adrenal (medula) untuk melepaskan epinefrin dan norepinefrin: detak jantung, napas, dan gula darah naik dalam hitungan detik. Lebih lambat, <b>hipotalamus</b> memberi sinyal kepada <b>hipofisis</b>, yang memberi sinyal kepada bagian luar kelenjar adrenal (korteks) untuk melepaskan <b>kortisol</b>: poros HPA.</p>
      <p>Hans Selye menemukan pola respons yang sama terhadap banyak stresor berbeda dan menamainya <b>sindrom adaptasi umum</b> (general adaptation syndrome, GAS). Gambar adalah bentuk ilustratif dari tiga tahapnya:</p>
      <ul>${M.PHASES.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}</ul>
      <p>Mengerahkan tubuh untuk keadaan darurat bersifat adaptif; tetap dalam keadaan siaga tidak. Stres berkepanjangan menekan sistem kekebalan, itulah sebabnya orang yang stres lebih sering pilek dan sembuh lebih lambat. Bidang yang mempelajari hubungan antara pikiran, sistem saraf, dan sistem kekebalan ini adalah <b>psikoneuroimunologi</b>. Stres kronis juga dikaitkan dengan penyakit jantung, tekanan darah tinggi (hipertensi), dan sakit kepala.</p>`,
    cam: { target: [ST.gas - 0.6, 3.0, 0], az: 6, el: 6, dist: 40 }, lit: 'phases', look: {}, scene: 'gas',
    fig: "Alarm, resistensi, kelelahan",
  },
  {
    kicker: '5.1', title: "Mengatasi stres", sub: "berfokus masalah, berfokus emosi, dan tend and befriend",
    body: `
      <p class="lede"><b>Koping</b> (coping) adalah cara kita mengurangi stres dengan metode emosional, kognitif, atau perilaku. Richard Lazarus dan Susan Folkman (1984) membaginya menjadi dua.</p>
      <ul>
        <li><b>Koping berfokus masalah</b> menyerang stresor secara langsung: membuat rencana belajar, meminta bantuan guru, meninggalkan pekerjaan yang buruk. Cara ini paling efektif ketika situasinya dapat diubah, dan orang dengan rasa <b>kendali</b> lebih sering memakainya. Pada gambar, stresornya sendiri mengecil.</li>
        <li><b>Koping berfokus emosi</b> mengubah reaksinya: menilai ulang situasi, berolahraga, bermeditasi, berbicara dengan teman, atau minum obat yang bertujuan mengurangi respons emosional yang penuh stres. Cara ini cocok untuk stresor yang tidak dapat diubah, seperti kematian. Pada gambar, ukuran stresor tetap sama, tetapi alat ukur tekanan batin turun. Beberapa bentuknya tidak sehat: penyangkalan, atau memakai alkohol untuk melarikan diri.</li>
      </ul>
      <p><b>Merawat dan berteman</b> (tend and befriend; Shelley Taylor dan rekan, 2000) adalah respons stres kedua di samping lawan atau lari: melindungi keturunan (merawat) dan mencari dukungan sosial (berteman), terutama terlihat pada perempuan dan dikaitkan dengan hormon oksitosin. Dukungan sosial adalah salah satu penyangga terkuat terhadap stres; orang dengan hubungan dekat cenderung lebih sehat.</p>
      <p>Penyangga lain: olahraga aerobik, relaksasi dan meditasi, tidur yang cukup, dan perasaan memegang kendali atas peristiwa.</p>`,
    cam: { target: [ST.coping, 1.2, 0], az: -6, el: 16, dist: 60 }, lit: 'problem', look: {}, scene: 'coping',
    fig: "Tiga cara mengatasi",
  },
  {
    kicker: '5.2', title: "Psikologi positif", sub: "kesejahteraan, rasa syukur, dan kekuatan karakter",
    body: `
      <p class="lede">Sepanjang sebagian besar sejarahnya, psikologi mempelajari apa yang salah. <b>Psikologi positif</b>, yang dipelopori Martin Seligman dan Mihaly Csikszentmihalyi (2000), mempelajari apa yang membantu orang dan komunitas berkembang.</p>
      <p>Psikologi ini memiliki tiga pilar: <b>pengalaman subjektif positif</b> (kesejahteraan, kepuasan, harapan), <b>sifat individu yang positif</b> (kekuatan karakter dan kebajikan), dan <b>institusi positif</b> (keluarga, sekolah, dan komunitas yang menumbuhkannya).</p>
      <p><b>Kesejahteraan subjektif</b> adalah penilaian seseorang sendiri tentang kebahagiaan dan kepuasan hidupnya. Latihan sederhana meningkatkannya: <b>rasa syukur</b> (mencatat apa yang disyukuri, menulis surat terima kasih), tindakan kebaikan, dan menikmati saat-saat yang baik.</p>
      <p>Christopher Peterson dan Seligman (2004) mengklasifikasikan ${M.N_STRENGTHS} <b>kekuatan karakter</b> di bawah ${M.VIRTUES.length} <b>kebajikan</b> yang dihargai lintas budaya. Gambar menumpuknya; rasa syukur adalah salah satu kekuatan transendensi. Orang yang menggunakan <b>kekuatan khas</b> (signature strengths) mereka, yang paling menjadi ciri mereka, melaporkan lebih banyak kebahagiaan dan kesejahteraan subjektif.</p>
      ${via}
      <p>Psikologi positif tidak menyangkal penderitaan; ia menambahkan kajian tentang kekuatan pada kajian tentang masalah.</p>`,
    cam: { target: [ST.strengths + 0.4, 2.4, 0], az: -8, el: 12, dist: 54 }, lit: 'strength', look: {}, scene: 'strengths',
    fig: "Enam kebajikan, dua puluh empat kekuatan",
  },
  {
    kicker: '5.2', title: "Resiliensi dan pertumbuhan pascatrauma", sub: "apa yang terjadi setelah kesulitan",
    body: `
      <p class="lede">Setelah kehilangan atau trauma, kebanyakan orang tidak hancur. <b>Resiliensi</b> adalah kemampuan untuk mengatasi dan pulih dari stres dan kesulitan.</p>
      <p>Gambar ini menunjukkan tiga perjalanan ilustrasi keberfungsian sehari-hari setelah peristiwa buruk:</p>
      <ul>
        <li><b>${rb.name}</b> (merah): penurunan singkat, lalu keberfungsian stabil. Studi tentang kehilangan orang tercinta dan trauma, terutama oleh George Bonanno, menemukan bahwa ini pola yang paling umum.</li>
        <li><b>${rc.name}</b>: penurunan yang dalam, lalu kembali perlahan ke titik awal.</li>
        <li><b>${rg.name}</b> (biru): setelah berjuang, keberfungsian berakhir di atas titik awalnya. Richard Tedeschi dan Lawrence Calhoun menamainya: perubahan positif yang datang dari pergulatan dengan krisis hidup yang sangat menantang, seperti apresiasi yang lebih dalam terhadap hidup, hubungan yang lebih dekat, rasa kekuatan pribadi, kemungkinan baru, atau perubahan spiritual.</li>
      </ul>
      <p>Resiliensi itu biasa, bukan anugerah langka. Ia dibangun dari hal-hal yang disebut di halaman sebelumnya: dukungan sosial, rasa kendali, optimisme, koping berfokus masalah bila perubahan memungkinkan, dan kekuatan karakter seperti harapan dan ketekunan.</p>
`,
    cam: { target: [ST.bounce - 0.6, 3.0, 0], az: -6, el: 6, dist: 44 }, lit: 'resilience', look: {}, scene: 'bounce',
    fig: "Melentur, bukan patah",
  },
  {
    kicker: '5.3', title: "Apa itu gangguan psikologis?", sub: "menyimpang, menekan, tidak berfungsi; DSM-5-TR",
    body: `
      <p class="lede"><b>Gangguan psikologis</b> adalah sindrom yang ditandai oleh gangguan yang bermakna secara klinis pada pikiran, emosi, atau perilaku seseorang.</p>
      <p>Tiga pertanyaan membantu menentukan apakah suatu perilaku merupakan gangguan:</p>
      <ul>
        <li><b>Menyimpang</b> (deviant): apakah berbeda dari norma budaya orang itu? Norma bervariasi antarbudaya dan seiring waktu, jadi penyimpangan saja tidak cukup.</li>
        <li><b>Menimbulkan tekanan</b> (distressing): apakah menyebabkan tekanan yang signifikan pada orang itu (atau orang lain)?</li>
        <li><b>Disfungsional</b> (maladaptif): apakah mengganggu kehidupan sehari-hari, seperti pekerjaan, sekolah, atau hubungan?</li>
      </ul>
      <p>Di Amerika Serikat, klinisi mendiagnosis dengan <b>${M.DSM.ed}</b> (<i>Diagnostic and Statistical Manual of Mental Disorders</i>, edisi kelima, revisi teks), yang diterbitkan oleh ${M.DSM.by} pada ${M.DSM.year}. Manual ini menggambarkan setiap gangguan dari gejala dan lamanya; untuk sebagian besar gangguan, penyebabnya tidak disebutkan. Mendiagnosis membutuhkan pelatihan khusus dan alat diagnostik berbasis bukti, dan kedua manual diperbarui secara berkala seiring kemajuan penelitian dan praktik. Secara internasional, <b>${M.DSM.icd}</b> dari ${M.DSM.icdBy} berperan sama. Diagnosis berguna hanya jika <b>reliabel</b> (klinisi sepakat) dan <b>valid</b> (memprediksi perjalanan dan pengobatan yang membantu).</p>
      <p>Gambar menata sepuluh bab manual yang dibahas unit ini:</p>
      ${cats}
      <p>Label membantu klinisi berkomunikasi, merencanakan pengobatan, dan melakukan penelitian. Label juga dapat menstigmatisasi dan membentuk cara orang lain memandang seseorang; apakah diagnosis menolong atau merugikan bergantung pada gangguannya, orangnya, serta norma budaya, stigma, rasisme, seksisme, ageisme, dan diskriminasi. Gunakan bahasa yang mengutamakan orangnya: seseorang <i>dengan</i> skizofrenia, bukan ‘seorang skizofrenik’.</p>`,
    cam: { target: [ST.shelf, 2.4, 0], az: -10, el: 12, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: "Kategori dalam manual",
  },
  {
    kicker: '5.3', title: "Menjelaskan gangguan", sub: "perspektif, model biopsikososial, diatesis–stres",
    body: `
      <p class="lede">Setiap perspektif psikologi menawarkan penjelasannya sendiri tentang gangguan, dan tempatnya sendiri untuk melakukan intervensi.</p>
      ${tbl(['perspective', "gangguan berasal dari"], [
        ["Biologis", "gen, struktur otak, neurotransmiter, hormon"],
        ["Psikodinamik", "konflik tak sadar, sering dari masa kanak-kanak"],
        ["Perilaku", "belajar: pengondisian dan penguatan"],
        ["Kognitif", "pikiran dan keyakinan maladaptif"],
        ["Humanistik", "pertumbuhan yang terhambat: kurangnya dukungan sosial, tidak dapat mewujudkan potensi diri, inkongruensi antara diri dan pengalaman"],
        ["Evolusioner", "perilaku dan proses mental yang mengurangi peluang bertahan hidup"],
        ["Sosiokultural", "budaya, kemiskinan, keluarga, diskriminasi"],
      ])}
      <p>Pandangan masa kini menggabungkannya. Sebagian besar psikolog mengambil pendekatan <b>eklektik</b>, memakai lebih dari satu perspektif untuk mendiagnosis dan mengobati. <b>Model biopsikososial</b> berpendapat bahwa faktor biologis, psikologis, dan sosial-budaya berinteraksi menghasilkan suatu gangguan. <b>Model diatesis–stres</b> menjelaskan caranya: <b>diatesis</b> (kecenderungan, seperti gen atau pengalaman awal) membuat seseorang rentan, dan gangguan muncul ketika cukup banyak <b>stres</b> ditambahkan.</p>
      <p>Pada gambar (satuan hipotetis), empat orang membawa diatesis ${M.DIATH.join(', ')}, dan stres yang sama naik untuk mereka semua hingga ${M.STRESS_MAX}. Gangguan muncul pada ${M.THRESH}. Orang yang paling rentan melewati ambang pada stres ${crossAt[3]}, berikutnya pada ${crossAt[2]}, berikutnya pada ${crossAt[1]}; yang paling tidak rentan tidak pernah melewatinya, karena ia memerlukan ${crossAt[0]}.</p>
      <p>Inilah sebabnya kembar identik bisa berbeda: gen sama, stres berbeda. Ini juga sebabnya stres yang sama memengaruhi orang dengan sangat berbeda.</p>`,
    cam: { target: [ST.ds, 2.4, 0], az: -10, el: 12, dist: 44 }, lit: 'diathesis', look: {}, scene: 'ds',
    fig: "Kerentanan ditambah stres",
  },
  {
    kicker: '5.4', title: "Gangguan perkembangan saraf dan spektrum skizofrenia", sub: "ADHD, gangguan spektrum autisme, skizofrenia",
    body: `
      <p class="lede"><b>Gangguan perkembangan saraf</b> dimulai pada masa kanak-kanak, saat otak berkembang.</p>
      <ul>
        <li><b>Gangguan pemusatan perhatian/hiperaktivitas (ADHD)</b>: pola ketidakperhatian dan/atau hiperaktivitas–impulsivitas yang menetap dan mengganggu fungsi, dengan beberapa gejala muncul sebelum usia 12 tahun dan di lebih dari satu situasi (misalnya di rumah dan di sekolah).</li>
        <li><b>Gangguan spektrum autisme (ASD)</b>: kesulitan menetap dalam komunikasi dan interaksi sosial, bersama pola perilaku, minat, atau kegiatan yang terbatas dan berulang. ‘Spektrum’: tingkat keparahan dan dukungan yang dibutuhkan sangat bervariasi.</li>
      </ul>
      <p><b>Skizofrenia</b> adalah gangguan psikotik: hilangnya kontak dengan kenyataan. DSM-5-TR mensyaratkan dua atau lebih dari lima gejala selama bagian yang signifikan dari satu bulan (setidaknya satu dari tiga yang pertama), dengan tanda yang berlangsung setidaknya enam bulan:</p>
      <ul>
        <li><b>Gejala positif</b> (sesuatu yang ditambahkan): <b>waham</b> (keyakinan palsu, seperti dianiaya atau keagungan), <b>halusinasi</b> (persepsi palsu, paling sering mendengar suara), dan <b>bicara yang tidak teratur</b> (word salad).</li>
        <li>Perilaku yang sangat tidak teratur atau <b>katatonik</b>: katatonia dapat berupa kegelisahan, gerakan tanpa tujuan (gejala positif), atau stupor, tidak adanya gerakan (gejala negatif).</li>
        <li><b>Gejala negatif</b> (sesuatu yang hilang): <b>afek datar</b>, bicara berkurang, hilangnya motivasi.</li>
      </ul>
      <p>Skizofrenia dapat bersifat akut (mendadak, sering setelah stres) atau kronis (berkembang perlahan dan menetap). Penyebabnya adalah biologis dan lingkungan sekaligus. Risikonya meningkat seiring kedekatan genetik dengan penderita skizofrenia, dan dengan paparan virus pada masa prenatal; pemindaian otak banyak pasien menunjukkan ventrikel berisi cairan yang membesar. <b>Hipotesis dopamin</b> mengaitkan gejala positif dengan sinyal dopamin yang terlalu aktif: sinaps pada gambar, tempat dopamin (merah) melintas ke reseptor dan diserap kembali. Obat yang menghambat reseptor dopamin mengurangi gejala positif.</p>`,
    cam: { target: [ST.synapse - 0.6, 3.4, 0], az: -10, el: 8, dist: 34 }, lit: 'nt', look: { ssri: 0 }, scene: 'synapse',
    fig: "Sinaps dopamin",
  },
  {
    kicker: '5.4', title: "Gangguan depresif dan bipolar", sub: "depresi mayor, depresi persisten, bipolar I dan II",
    body: `
      <p class="lede">Gangguan suasana hati adalah gangguan emosi yang berlangsung lama. Gambar ini menunjukkan perjalanan ilustrasi selama dua tahun dibandingkan dengan rentang tipikal (biru).</p>
      <ul>
        <li><b>Gangguan depresi mayor</b>: lima atau lebih dari sembilan gejala selama setidaknya dua minggu, hampir setiap hari, termasuk suasana hati tertekan atau hilangnya minat atau kesenangan (anhedonia). Lainnya: perubahan tidur, nafsu makan, atau berat badan; kelelahan; perasaan tidak berharga atau bersalah; sulit berkonsentrasi; pikiran tentang kematian atau bunuh diri.</li>
        <li><b>Gangguan depresif persisten</b>: suasana hati tertekan hampir sepanjang hari, lebih banyak hari daripada tidak, selama setidaknya dua tahun (satu tahun pada anak dan remaja). Lebih ringan, tetapi lebih lama.</li>
        <li><b>Gangguan bipolar I</b>: setidaknya satu <b>episode manik</b>, seminggu atau lebih dengan suasana hati dan energi yang meningkat secara tidak wajar atau mudah tersinggung, disertai grandiositas, sedikit butuh tidur, pikiran berlomba, bicara tertekan, dan perilaku berisiko. Kebanyakan penderitanya juga mengalami episode depresif.</li>
        <li><b>Gangguan bipolar II</b>: setidaknya satu episode <b>hipomanik</b> (lebih ringan, setidaknya empat hari) dan setidaknya satu episode depresif mayor, tetapi tidak pernah episode manik penuh.</li>
      </ul>
      <p>Penjelasan: <b>biologis</b> (risiko genetik, yang sangat kuat pada gangguan bipolar; aktivitas serotonin dan norepinefrin yang rendah pada depresi); <b>kognitif</b> (<b>ketidakberdayaan yang dipelajari</b> dari Seligman, <b>gaya penjelasan pesimistis</b> yang menyalahkan peristiwa buruk pada penyebab yang stabil, menyeluruh, dan internal, serta <b>ruminasi</b>); <b>sosial</b> (kehilangan dan stres, diatesis yang bertemu stres).</p>
      <p>Depresi meningkatkan risiko bunuh diri. Di Amerika Serikat, siapa pun dapat menelepon atau mengirim pesan ke <b>988</b>, Suicide &amp; Crisis Lifeline.</p>
`,
    cam: { target: [ST.mood + 0.4, 3.9, 0], az: -6, el: 6, dist: 44 }, lit: 'mdd', look: {}, scene: 'mood',
    fig: "Episode dibandingkan rentang tipikal",
  },
  {
    kicker: '5.4', title: "Gangguan kecemasan dan obsesif-kompulsif", sub: "rasa takut yang melampaui gunanya, dan mengapa penghindaran mempertahankannya",
    body: `
      <p class="lede">Kecemasan berguna dalam bahaya. Pada gangguan kecemasan, kecemasan itu berlebihan, menetap, dan tidak sebanding dengan ancaman yang sebenarnya.</p>
      <ul>
        <li><b>Fobia spesifik</b>: ketakutan yang intens dan tidak rasional terhadap objek atau situasi tertentu (ketinggian, laba-laba, terbang), biasanya berlangsung enam bulan atau lebih.</li>
        <li><b>Gangguan kecemasan sosial</b>: ketakutan yang intens terhadap situasi sosial ketika seseorang mungkin diamati dan dinilai. Di Jepang, <b>taijin kyofusho</b> adalah bentuk yang terikat budaya: ketakutan bahwa orang lain menilai tubuhnya tidak diinginkan, menyinggung, atau tidak menyenangkan.</li>
        <li><b>Gangguan panik</b>: <b>serangan panik</b> yang tak terduga dan berulang (lonjakan ketakutan intens yang memuncak dalam hitungan menit: jantung berdebar, sesak napas, firasat celaka), diikuti kekhawatiran selama satu bulan atau lebih akan serangan berikutnya. Panik dapat mengambil bentuk yang terikat budaya, seperti <b>ataque de nervios</b>, yang dialami terutama oleh orang keturunan Karibia atau Iberia.</li>
        <li><b>Agorafobia</b>: ketakutan dan penghindaran terhadap situasi ketika melarikan diri mungkin sulit atau bantuan tidak tersedia, seperti keramaian atau transportasi umum.</li>
        <li><b>Gangguan kecemasan menyeluruh (GAD)</b>: kekhawatiran berlebihan yang sulit dikendalikan tentang banyak hal, lebih banyak hari daripada tidak, selama setidaknya enam bulan.</li>
      </ul>
      <p><b>Gangguan obsesif-kompulsif (OCD)</b> kini memiliki bab sendiri: <b>obsesi</b> (pikiran mengganggu yang tidak diinginkan, seperti tentang kontaminasi) dan/atau <b>kompulsi</b> (perilaku atau tindakan mental yang berulang, seperti mencuci tangan atau memeriksa, dilakukan untuk mengurangi kecemasan), yang menyita banyak waktu atau menimbulkan tekanan. Gangguan terkait mencakup <b>gangguan penimbunan</b> dan gangguan dismorfik tubuh.</p>
      <p>Penjelasan <b>belajar</b> sesuai dengan gambar (penilaian hipotetis). Ketakutan dapat diperoleh melalui pengondisian klasik; pelarian kemudian mempertahankannya. Meninggalkan situasi yang ditakuti membawa kelegaan cepat (merah): <b>penguatan negatif</b>, yang membuat penghindaran lebih mungkin terjadi lagi, sehingga orang itu tidak pernah belajar bahwa ketakutan itu akan mereda. Bertahan (biru) menunjukkan bahwa ketakutan itu mereda. Biologi menambahkan kecenderungan: amigdala yang bereaksi berlebihan, dan risiko genetik.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: -6, el: 6, dist: 42 }, lit: 'escape', look: { expo: 0 }, scene: 'anxiety',
    fig: "Pelarian mempertahankan rasa takut",
  },
  {
    kicker: '5.4', title: "Gangguan trauma, disosiatif, dan makan", sub: "PTSD, gangguan identitas disosiatif, anoreksia dan bulimia",
    body: `
      <p class="lede">Tiga bab lagi dari manual: gangguan yang menyusul trauma, gangguan ingatan dan identitas, serta gangguan makan.</p>
      <p><b>Gangguan terkait trauma dan stresor.</b> <b>Gangguan stres pascatrauma (PTSD)</b> menyusul paparan terhadap kematian aktual atau ancaman kematian, cedera serius, atau kekerasan seksual. Selama lebih dari satu bulan: <b>intrusi</b> (kilas balik, mimpi buruk), <b>penghindaran</b> terhadap pengingat, <b>perubahan negatif dalam pikiran dan suasana hati</b>, dan <b>perubahan dalam gairah dan reaktivitas</b> (kewaspadaan berlebih, respons kaget yang berlebihan, insomnia, mudah tersinggung atau permusuhan), sering disertai keterlepasan emosional. Gejala yang berlangsung dari tiga hari hingga satu bulan disebut <b>gangguan stres akut</b>. DSM-5-TR menambahkan <b>gangguan duka berkepanjangan</b> ke bab ini.</p>
      <p><b>Gangguan disosiatif</b> mengganggu fungsi kesadaran, ingatan, dan identitas yang biasanya terpadu.</p>
      <ul>
        <li><b>Amnesia disosiatif</b>: ketidakmampuan mengingat informasi pribadi yang penting, biasanya tentang trauma, melebihi lupa yang biasa; kadang disertai <b>fugue disosiatif</b>, bepergian mendadak menjauh dari rumah disertai hilangnya identitas.</li>
        <li><b>Gangguan identitas disosiatif (DID)</b>, dahulu gangguan kepribadian ganda: dua atau lebih keadaan kepribadian yang berbeda, dengan celah ingatan yang berulang. Gangguan ini jarang, sering dikaitkan dengan trauma masa kecil yang parah, dan diagnosisnya diperdebatkan.</li>
      </ul>
      <p><b>Gangguan makan.</b></p>
      <ul>
        <li><b>Anoreksia nervosa</b>: membatasi makanan hingga berat badan yang sangat rendah, dengan ketakutan intens akan bertambah berat dan citra tubuh yang terdistorsi. Gangguan ini memiliki angka kematian tertinggi di antara gangguan-gangguan ini.</li>
        <li><b>Bulimia nervosa</b>: <b>makan berlebihan (binge)</b> yang berulang diikuti perilaku kompensasi (muntah, pencahar, puasa, olahraga berlebihan), setidaknya seminggu sekali selama tiga bulan.</li>
        <li><b>Gangguan makan berlebihan (binge-eating)</b>: makan berlebihan berulang disertai tekanan, setidaknya seminggu sekali selama tiga bulan, <i>tanpa</i> perilaku kompensasi yang teratur.</li>
      </ul>`,
    cam: { target: [ST.shelf, 2.6, 0], az: 12, el: 10, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: "Trauma, disosiasi, makan",
  },
  {
    kicker: '5.4', title: "Gangguan kepribadian", sub: "sepuluh pola yang bertahan, dalam tiga klaster",
    body: `
      <p class="lede"><b>Gangguan kepribadian</b> adalah pola berpikir, merasa, dan berhubungan dengan orang lain yang bertahan dan kaku, menyimpang dari harapan budaya, dimulai pada masa remaja atau dewasa awal, dan menimbulkan distres atau hendaya.</p>
      <p>DSM-5-TR mengelompokkan ${M.PDS.length} gangguan kepribadiannya dalam ${M.CLUSTERS.length} klaster. Gambar ini menyorot masing-masing secara bergantian:</p>
      ${pds}
      <p>Dua di antaranya mendapat perhatian terbesar. <b>Gangguan kepribadian antisosial</b> hanya didiagnosis pada usia 18 tahun atau lebih, dengan bukti gangguan perilaku sebelum usia 15: pengabaian hak orang lain yang menetap, penipuan, impulsivitas, agresi, dan tidak adanya penyesalan. Studi tentang orang bersifat antisosial mengaitkannya dengan gairah (arousal) yang rendah (kurang takut menghadapi ancaman) dan aktivitas yang berkurang di lobus frontal, yang membantu mengendalikan impuls.</p>
      <p><b>Gangguan kepribadian ambang (borderline)</b>: ketidakstabilan hubungan, citra diri, dan emosi, rasa takut ditinggalkan yang intens, impulsivitas, dan sering melukai diri. Terapi perilaku dialektis dikembangkan untuk menanganinya (halaman 5.5).</p>
`,
    cam: { target: [ST.clusters, 2.4, 0], az: -8, el: 12, dist: 52 }, lit: 'clusterB', look: {}, scene: 'clusters',
    fig: "Aneh, dramatis, cemas",
  },
  {
    kicker: '5.5', title: "Terapi wawasan", sub: "terapi psikodinamik dan humanistik",
    body: `
      <p class="lede"><b>Psikoterapi</b> menangani gangguan dengan teknik psikologis: seorang terapis terlatih dan seorang klien, berbicara. <b>Terapi wawasan (insight therapy)</b> bertujuan memperbaiki keberfungsian dengan meningkatkan kesadaran klien akan motif dan perasaan yang mendasarinya.</p>
      <p><b>Terapi psikodinamik</b>, keturunan <b>psikoanalisis</b> Sigmund Freud, berupaya membawa konflik tak sadar ke dalam kesadaran:</p>
      <ul>
        <li><b>Asosiasi bebas</b>: klien mengatakan apa pun yang terlintas, betapapun sepele atau memalukan.</li>
        <li><b>Resistensi</b>: memblokir materi yang sarat kecemasan (mengganti topik, melupakan janji temu), yang dicatat terapis.</li>
        <li><b>Interpretasi</b>: terapis menyarankan makna mimpi, resistensi, dan perilaku lain.</li>
        <li><b>Transferensi</b>: klien mengarahkan perasaan dari hubungan lain, seperti dengan orang tua, kepada terapis.</li>
      </ul>
      <p>Terapi psikodinamik modern lebih singkat dan tatap muka, berfokus pada hubungan saat ini dan pola yang berulang.</p>
      <p><b>Terapi humanistik</b> bertujuan pada pertumbuhan dan penerimaan diri. Terapi <b>berpusat pada pribadi</b> (berpusat pada klien) dari Carl Rogers bersifat <b>nondirektif</b>: klien memimpin, dan terapis menyediakan tiga kondisi:</p>
      <ul>
        <li><b>Ketulusan</b> (genuineness): terbuka dan jujur, tidak bersembunyi di balik topeng profesional.</li>
        <li><b>Penghargaan positif tanpa syarat</b>: menerima klien tanpa menghakimi.</li>
        <li><b>Empati</b>: memahami perasaan klien dari dalam.</li>
      </ul>
      <p>Metodenya adalah <b>mendengarkan aktif</b>: menggemakan, menyatakan ulang, dan memperjelas apa yang dikatakan klien, seperti pada gambar, ketika kata-kata klien (merah) kembali sebagai pantulan terapis (biru).</p>
`,
    cam: { target: [ST.talk, 2.0, 0], az: -8, el: 10, dist: 30 }, lit: 'reflect', look: {}, scene: 'talk',
    fig: "Mendengarkan aktif",
  },
  {
    kicker: '5.5', title: "Terapi perilaku", sub: "paparan, pengondisian aversif, ekonomi token",
    body: `
      <p class="lede">Terapi perilaku menangani perilaku itu sendiri, dengan menerapkan prinsip-prinsip belajar. Terapi ini tidak mencari penyebab tersembunyi.</p>
      <p><b>Teknik pengondisian klasik</b> mengganti respons yang tidak diinginkan dengan yang baru (<b>pengondisian tandingan</b>). Mary Cover Jones (1924) meredakan ketakutan seorang anak laki-laki pada kelinci dengan membawa kelinci semakin dekat sedikit demi sedikit sementara ia makan.</p>
      <ul>
        <li><b>Terapi pemaparan</b> memaparkan orang, dalam imajinasi, dalam realitas virtual, atau dalam kehidupan nyata (in vivo), pada apa yang mereka takuti dan hindari. Pada gambar (penilaian hipotetis), bertahan membiarkan kecemasan memuncak lalu turun dengan sendirinya (biru): <b>habituasi</b>. Setiap sesi dimulai lebih rendah (${M.SESSIONS.join(', then ')}); melarikan diri (merah) tidak akan mengajarkan apa-apa.</li>
        <li><b>Desensitisasi sistematis</b> (Joseph Wolpe): klien mempelajari relaksasi mendalam, menyusun <b>hierarki kecemasan</b> dari situasi yang paling sedikit hingga paling ditakuti, dan menaikinya selangkah demi selangkah sambil rileks. Seseorang tidak dapat rileks dan cemas sekaligus.</li>
        <li><b>Flooding</b>: pemaparan intens terhadap situasi yang ditakuti sekaligus, hingga ketakutan mereda.</li>
        <li><b>Pengondisian aversif</b> memasangkan perilaku yang tidak diinginkan dengan keadaan yang tidak menyenangkan: obat yang menyebabkan mual saat alkohol diminum, cat kuku pahit untuk kuku yang digigit.</li>
      </ul>
      <p><b>Teknik pengondisian operan</b> mengubah konsekuensi. Dalam <b>ekonomi token</b>, perilaku yang diinginkan mendapat token yang dapat ditukar dengan hak istimewa atau hadiah; teknik ini dipakai di rumah sakit, sekolah, dan rumah. <b>Analisis perilaku terapan</b> menerapkan prinsip pengondisian pada gangguan mental dan disabilitas perkembangan; terapi pemaparan, terapi aversi, dan ekonomi token semuanya memakainya, dan dipakai untuk mengajarkan keterampilan, misalnya kepada anak dengan gangguan spektrum autisme.</p>
      <p><b>Biofeedback</b> juga memakai pengondisian: monitor menunjukkan kepada klien sinyal tubuh, seperti detak jantung atau ketegangan otot, sehingga ia dapat belajar mengatur aktivitas simpatik dan parasimpatik yang memicu kecemasan atau depresi.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: 6, el: 6, dist: 42 }, lit: 'exposure', look: { expo: 1 }, scene: 'anxiety',
    fig: "Paparan: bertahan sampai turun",
  },
  {
    kicker: '5.5', title: "Terapi kognitif", sub: "REBT, terapi kognitif, CBT, dan DBT",
    body: `
      <p class="lede">Terapi kognitif berasumsi bahwa pikiran membentuk perasaan dan perilaku, sehingga mengubah pemikiran mengubah cara kita merasa dan bertindak.</p>
      <p><b>Terapi perilaku emotif rasional (REBT)</b>, dari Albert Ellis, bersifat konfrontatif. Model <b>ABC</b>-nya: <b>peristiwa pemicu</b> (A, activating event) tidak menyebabkan <b>konsekuensi</b> emosional (C) secara langsung; <b>keyakinan</b> (B, belief) tentangnya yang menyebabkan. Terapis dengan tegas <b>membantah</b> (D, dispute) keyakinan irasional, sering berupa ‘harus’ dan ‘mesti’. Gambar memberikan contoh ilustratif: setelah ‘${M.ABC.A}’, keyakinan ‘${M.ABC.B0}’ mengarah pada ‘${M.ABC.C0}’; dibantah dan diganti dengan ‘${M.ABC.B1}’, mengarah pada ‘${M.ABC.C1}’.</p>
      <p><b>Terapi kognitif</b>, dari Aaron Beck, lebih lembut: terapis dan klien menguji pikiran otomatis yang negatif terhadap bukti, seperti ilmuwan, dan menggantinya dengan yang lebih akurat (<b>restrukturisasi kognitif</b>). Beck menggambarkan <b>triad kognitif</b> pada depresi (pandangan negatif tentang diri, dunia, dan masa depan) dan <b>distorsi kognitif</b>: katastrofisasi, generalisasi berlebihan, pemikiran serba-atau-tidak-sama-sekali.</p>
      <p><b>Terapi kognitif-perilaku (CBT)</b> menggabungkan kedua pendekatan: mengubah pemikiran yang merugikan diri <i>dan</i> melatih perilaku baru, dengan pekerjaan rumah di antara sesi. CBT termasuk pengobatan yang paling kuat didukung bukti untuk depresi dan gangguan kecemasan.</p>
      <p><b>Terapi perilaku dialektis (DBT)</b>, dikembangkan oleh Marsha Linehan untuk gangguan kepribadian ambang dan melukai diri, menyeimbangkan penerimaan dan perubahan. Terapi ini mengajarkan kesadaran penuh (mindfulness), toleransi terhadap tekanan, regulasi emosi, dan keterampilan interpersonal, dalam sesi individu dan kelompok.</p>`,
    cam: { target: [ST.abc + 0.4, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'abcB', look: {}, scene: 'abc',
    fig: "Menyanggah keyakinan",
  },
  {
    kicker: '5.5', title: "Terapi biomedis", sub: "obat, stimulasi otak, dan psikobedah",
    body: `
      <p class="lede"><b>Terapi biomedis</b> mengubah kimia atau fungsi otak secara langsung. <b>Psikofarmakologi</b>, kajian tentang efek obat pada pikiran dan perilaku, menjadikan terapi obat sebagai pengobatan biomedis yang paling banyak dipakai.</p>
      ${tbl(['class', "dipakai untuk", "cara kerjanya"], [
        ["Antipsikotik", "skizofrenia, psikosis", "menghambat reseptor dopamin"],
        ["Antidepresan (SSRI)", "depresi, kecemasan, OCD", "menghambat reuptake serotonin"],
        ["Antikecemasan (benzodiazepin)", "kecemasan, panik", "memperkuat efek GABA"],
        ["Penstabil suasana hati (litium)", "gangguan bipolar", "menyeimbangkan perubahan suasana hati yang ekstrem"],
        ["Stimulan", 'ADHD', "meningkatkan aktivitas dopamin dan norepinefrin"],
      ])}
      <p>Pada gambar, sebuah <b>SSRI</b> (selective serotonin reuptake inhibitor, penghambat ambilan kembali serotonin selektif, seperti fluoksetin) menghambat transporter (biru), sehingga serotonin (merah) bertahan lebih lama di sinaps. Antidepresan memerlukan beberapa minggu untuk mencapai efek penuh.</p>
      <p>Setiap golongan memiliki harga yang harus dibayar. Antipsikotik generasi pertama (klorpromazin, haloperidol) dapat menyebabkan <b>diskinesia tardif</b>, gerakan tak disengaja pada wajah dan lidah; antipsikotik generasi kedua (atipikal), seperti klozapin dan risperidon, membawa risiko lain, seperti penambahan berat badan. Benzodiazepin dapat menyebabkan ketergantungan. Penelitian obat memakai rancangan <b>buta ganda</b> (double-blind) dan <b>terkontrol plasebo</b> karena harapan saja sudah memperbaiki gejala.</p>
      <p><b>Stimulasi otak.</b> <b>Terapi kejang listrik (ECT)</b> mengalirkan arus singkat melalui otak pasien yang dibius, menyebabkan kejang terkendali; terapi ini dapat membantu depresi berat yang tidak merespons obat, dengan harga hilangnya sebagian ingatan. <b>Stimulasi magnetik transkranial berulang (rTMS)</b> memakai pulsa magnetik melalui kulit kepala, tanpa pembiusan atau kejang.</p>
      <p><b>Psikobedah</b> mengangkat atau merusak jaringan otak (lesi). <b>Lobotomi</b>, yang memotong hubungan ke lobus frontal, banyak dipakai pada pertengahan 1900-an dan kini ditinggalkan; pembedahan adalah pilihan terakhir yang jarang.</p>`,
    cam: { target: [ST.synapse, 3.4, 0], az: 8, el: 8, dist: 34 }, lit: 'ssri', look: { ssri: 1 }, scene: 'synapse',
    fig: "Sebuah SSRI menghambat reuptake",
  },
  {
    kicker: '5.5', title: "Apakah terapi berhasil?", sub: "meta-analisis, praktik berbasis bukti, dan siapa yang terjangkau",
    body: `
      <p class="lede">Kesan klien dan terapis dapat menyesatkan: orang sering mencari terapi pada titik terendah dan akan membaik sedikit dengan sendirinya (<b>regresi ke rata-rata</b>), dan mengharapkan bantuan itu sendiri membantu (<b>efek plasebo</b>). Hanya penelitian terkontrol yang dapat memastikan.</p>
      <p>Mary Lee Smith dan Gene Glass (${M.SG.year}) menggabungkan ${M.SG.studies} penelitian terkontrol dalam sebuah <b>meta-analisis</b>, ringkasan statistik dari hasil banyak penelitian. <b>Ukuran efek</b> rata-rata mereka adalah ${M.SG.d}: rata-rata hasil kelompok yang diobati ${M.SG.d} simpangan baku lebih baik daripada kelompok yang tidak diobati. Pada gambar, distribusi kelompok yang diobati (merah) bergeser sebesar itu, dan klien rata-rata yang diobati lebih baik keadaannya daripada ${M.SG_PCT}% klien yang tidak diobati (biru).</p>
      <p>Penelitian selanjutnya menyempurnakannya:</p>
      <ul>
        <li><b>Praktik berbasis bukti</b> menggabungkan penelitian terbaik, keahlian klinisi, serta karakteristik, budaya, dan preferensi klien.</li>
        <li>Beberapa terapi paling cocok untuk gangguan tertentu: pemaparan untuk fobia dan PTSD, CBT untuk depresi dan kecemasan, DBT untuk gangguan kepribadian ambang.</li>
        <li>Di semua pendekatan, <b>aliansi terapeutik</b> yang kuat (kepercayaan dan tujuan bersama antara klien dan terapis) memprediksi hasil yang lebih baik.</li>
        <li>Banyak terapis bersifat <b>eklektik</b>, menggabungkan teknik dari beberapa pendekatan.</li>
        <li><b>Terapi individu</b> adalah satu klien dengan satu terapis: privat, dan disesuaikan dengan orang itu. <b>Terapi kelompok</b> menangani beberapa klien sekaligus: biayanya lebih murah per klien, dan anggota belajar bahwa orang lain memiliki masalah yang sama serta saling memberi dukungan dan umpan balik. <b>Terapi keluarga</b> memperlakukan keluarga sebagai sebuah sistem.</li>
        <li><b>Kerendahan hati budaya</b> (cultural humility): terapis tetap sadar akan asumsi budayanya sendiri dan mempelajari budaya klien, karena nilai, cara mengungkapkan tekanan batin, dan harapan terhadap terapi berbeda-beda.</li>
      </ul>
      <p><b>Etika.</b> Psikolog yang menangani klien mengikuti prinsip etika APA, termasuk nonmaleficence (jangan merugikan), kesetiaan, integritas, dan penghormatan terhadap hak dan martabat manusia.</p>
      <p><b>Di mana pengobatan berlangsung.</b> Seiring obat psikotropik makin banyak dipakai dan efektif, rumah sakit dan asilum melakukan <b>deinstitusionalisasi</b> terhadap sangat banyak orang pada akhir abad ke-20. Pengobatan kini sebagian besar terdesentralisasi, sering menggabungkan obat dan psikoterapi.</p>
      <p><b>Hipnosis</b> terbukti efektif dalam mengobati nyeri dan kecemasan. Penelitian tidak mendukung pemakaiannya untuk mengambil ingatan yang akurat atau meregresikan orang ke usia yang lebih awal.</p>`,
    cam: { target: [ST.outcome, 2.6, 0], az: -6, el: 6, dist: 38 }, lit: 'treated', look: {}, scene: 'outcome',
    fig: "Ukuran efek 0.68",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gasT = s => M.gasT(M.U(s, 'gas'));
const phaseNow = s => { const p = M.phaseAt(gasT(s)); return p ? p.name : "sebelum stresor"; };
const dsSt = s => M.stressAt(M.U(s, 'ds'));
const cat = s => M.CATS[M.catAt(s).k];
const pd = s => M.PDS[M.pdAt(s).k];
const cnt = s => Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS);
export const PLATES = {
  gascurve: { text: "Resistensi terhadap stres sepanjang sindrom adaptasi umum: bentuk ilustrasi dari tiga tahap Selye.", facts: s => [['stage', phaseNow(s)], ['resistance', M.gasR(gasT(s)) > M.GAS.normal + 0.05 ? "di atas normal" : M.gasR(gasT(s)) < M.GAS.normal - 0.05 ? "di bawah normal" : 'normal']] },
  normal: { text: "Tingkat resistensi sebelum stresor dimulai.", facts: () => [["di atasnya", "tahap resistensi"], ["di bawahnya", "penurunan alarm dan kelelahan"]] },
  stressor: { text: "Stresor yang dimulai dan berlanjut: Selye memaparkan hewan pada dingin, cedera, racun, dan stresor berkepanjangan lainnya.", facts: () => [['response', "tiga tahap yang sama, apa pun stresornya"]] },
  phases: { text: "Tiga tahap sindrom adaptasi umum.", facts: () => M.PHASES.map(p => [p.name.toLowerCase(), p.text]) },
  stressfloor: { text: "Tiga jenis stresor, dari yang langka dan dialami bersama sampai yang kecil dan harian.", facts: () => [['catastrophes', "bencana, perang"], ["perubahan hidup", "kematian, perceraian, pindah rumah"], ["masalah sehari-hari", "gangguan kecil sehari-hari"]] },
  stressed: { text: "Satu orang di bawah tiap jenis beban. Seberapa menekannya juga bergantung pada penilaian: ancaman atau tantangan.", facts: () => [['appraisal', "Lazarus"]] },
  catastrophe: { text: "Bencana: peristiwa berskala besar yang tidak dapat diprediksi dan dialami banyak orang, seperti gempa bumi atau perang.", facts: () => [['examples', "gempa bumi, badai, perang"]] },
  lifechanges: { text: "Perubahan hidup yang signifikan, ditumpuk menurut unit perubahan hidupnya dari Skala Penilaian Penyesuaian Sosial Holmes dan Rahe. Biru: perubahan positif, tetap sebuah stresor.", facts: () => M.LIFE.map(i => [M.SRRS[i].ev.toLowerCase(), `${M.SRRS[i].lcu} units`]) },
  hassles: { text: "Masalah sehari-hari: masing-masing kecil, tetapi menumpuk.", facts: () => [['examples', M.HASSLES.slice(0, 4).join(', ')]] },
  copestress: { text: "Stresor yang sama di setiap jalur: ujian minggu depan.", facts: s => [['now', M.copeU(M.U(s, 'coping')).act > 0.5 ? 'coping' : "stres meningkat"]] },
  gauge: { text: "Distres: seberapa kuat tiap orang bereaksi (ilustrasi). Setiap respons koping menurunkannya.", facts: s => [['level', `${Math.round(100 * M.distress(M.U(s, 'coping')))}% dari puncak`]] },
  problem: { text: "Koping berfokus masalah mengubah stresor itu sendiri; paling baik bila situasi dapat dikendalikan.", facts: () => [['example', M.COPE[0].ex]] },
  emotion: { text: "Koping berfokus emosi mengubah reaksi; paling baik bila stresor tidak dapat diubah.", facts: () => [['example', M.COPE[1].ex]] },
  tend: { text: "Tend and befriend: melindungi orang lain dan mencari dukungan (Taylor dan rekan, 2000), dikaitkan dengan oksitosin.", facts: () => [['example', M.COPE[2].ex]] },
  virtues: { text: "Enam kebajikan yang dihargai di berbagai budaya, dalam klasifikasi VIA Peterson dan Seligman (2004).", facts: () => M.VIRTUES.map(v => [v.name.toLowerCase(), `${v.strengths.length} strengths`]) },
  strength: { text: "Kekuatan karakter, masing-masing ditempatkan di bawah kebajikannya. Rasa syukur (biru) adalah kekuatan transendensi.", facts: s => [['placed', `${cnt(s)} of ${M.N_STRENGTHS}`]] },
  adversity: { text: "Peristiwa buruk, dan tingkat keberfungsian sehari-hari sebelumnya.", facts: () => [['examples', "kehilangan, penyakit, trauma"]] },
  resilience: { text: "Resiliensi: penurunan singkat, lalu keberfungsian stabil. Pola yang paling umum setelah kehilangan dan trauma.", facts: () => [['shape', 'illustrative']] },
  recovery: { text: "Pemulihan: penurunan yang dalam, lalu kembali perlahan ke tingkat awal.", facts: () => [['shape', 'illustrative']] },
  growth: { text: "Pertumbuhan pascatrauma: perubahan positif setelah bergulat dengan krisis (Tedeschi dan Calhoun).", facts: () => [['examples', "apresiasi terhadap hidup, hubungan yang lebih dekat, kekuatan pribadi"]] },
  shelf: { text: `${M.DSM.ed}, diterbitkan oleh ${M.DSM.by} pada ${M.DSM.year}: gangguan yang digambarkan menurut gejala dan lamanya.`, facts: () => [['international', `${M.DSM.icd} (${M.DSM.icdBy})`]] },
  volumes: { text: "Sepuluh bab manual yang dicakup unit ini, ditarik keluar satu per satu.", facts: s => [['chapter', cat(s).name], ['examples', cat(s).ex]] },
  dsfloor: { text: "Empat orang, stres yang sama, kerentanan yang berbeda (unit hipotetis).", facts: s => [['stress', dsSt(s).toFixed(1)], ["di atas ambang", `${M.crossed(dsSt(s))} of ${M.DIATH.length}`]] },
  diathesis: { text: "Diatesis: kecenderungan, seperti gen atau pengalaman awal, yang membuat gangguan lebih mungkin muncul di bawah stres.", facts: () => [['diatheses', M.DIATH.join(', ')]] },
  dsstress: { text: "Stres dari lingkungan, sama untuk semua orang.", facts: s => [['stress', dsSt(s).toFixed(1)], ['maximum', `${M.STRESS_MAX}`]] },
  threshold: { text: "Ambang: ketika diatesis ditambah stres mencapainya, gangguan muncul.", facts: () => [['threshold', `${M.THRESH}`]] },
  pre: { text: "Terminal akson neuron pengirim: vesikel melepas neurotransmiter; transporter menyerapnya kembali (reuptake).", facts: () => [['reuptake', "mendaur ulang neurotransmiter"]] },
  post: { text: "Neuron penerima: neurotransmiter yang berikatan dengan reseptornya meneruskan sinyal.", facts: () => [['antipsychotics', "menghambat reseptor dopamin di sini"]] },
  nt: { text: "Molekul neurotransmiter menyeberangi celah sinaps.", facts: () => [["halaman skizofrenia", 'dopamine'], ["halaman biomedis", 'serotonin']] },
  ssri: { text: "Penghambat reuptake serotonin selektif menghambat transporter, sehingga serotonin bertahan lebih lama di sinaps.", facts: () => [['example', 'fluoxetine'], ["dipakai untuk", "depresi, kecemasan, OCD"]] },
  mddband: { text: "Rentang tipikal suasana hati sehari-hari.", facts: () => [['shape', 'illustrative']] },
  mdd: { text: "Gangguan depresi mayor: episode depresi yang berlangsung dua minggu atau lebih.", facts: () => [['criteria', "lima atau lebih dari sembilan gejala, setidaknya dua minggu"]] },
  bipband: { text: "Rentang tipikal suasana hati sehari-hari.", facts: () => [['shape', 'illustrative']] },
  bip: { text: "Gangguan bipolar I: setidaknya satu episode manik, biasanya disertai episode depresif juga.", facts: () => [["episode manik", "setidaknya seminggu"], ["hipomanik (bipolar II)", "setidaknya empat hari"]] },
  escape: { text: "Melarikan diri dari situasi yang ditakuti: kecemasan turun seketika, dan kelegaan itu memperkuat penghindaran secara negatif.", facts: () => [['ratings', 'hypothetical']] },
  exposure: { text: "Paparan: bertahan sampai kecemasan turun sendiri (habituasi).", facts: () => [["puncak sesi 1", `${M.SESSIONS[0]}`]] },
  sessions: { text: "Sesi paparan berikutnya dimulai lebih rendah dan turun lebih cepat.", facts: () => [['peaks', M.SESSIONS.join(', ')]] },
  clusterA: { text: "Klaster A: aneh atau eksentrik.", facts: () => M.CLUSTERS[0].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterB: { text: "Klaster B: dramatis, emosional, atau tidak menentu.", facts: () => M.CLUSTERS[1].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterC: { text: "Klaster C: cemas atau penakut.", facts: () => M.CLUSTERS[2].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  room: { text: "Sesi terapi: dalam terapi berpusat pada pribadi, tatap muka dan dipimpin oleh klien.", facts: () => [['approach', 'nondirective']] },
  client: { text: "Klien, yang berbicara tentang apa pun yang penting baginya.", facts: () => [['leads', "sesi"]] },
  therapist: { text: "Terapis, yang menawarkan tiga kondisi Rogers.", facts: () => [['conditions', "ketulusan, penghargaan positif tanpa syarat, empati"]] },
  words: { text: "Apa yang dikatakan klien.", facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  reflect: { text: "Mendengarkan aktif: terapis menggemakan, menyatakan ulang, dan memperjelas, sehingga klien mendengar perasaannya sendiri diterima.", facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  abcA: { text: "A, peristiwa pemicu (contoh ilustrasi).", facts: () => [['event', M.ABC.A]] },
  abcB: { text: "B, keyakinan tentang peristiwa itu: dalam REBT, penyebab sebenarnya dari konsekuensi emosional.", facts: s => [['now', M.abcU(M.U(s, 'abc')).d < 0.5 ? `irrational: ${M.ABC.B0}` : `rational: ${M.ABC.B1}`]] },
  abcC: { text: "C, konsekuensi emosional dan perilaku.", facts: s => [['now', M.abcU(M.U(s, 'abc')).e < 0.5 ? M.ABC.C0 : M.ABC.C1]] },
  abclinks: { text: "Dalam model Ellis, A tidak menyebabkan C secara langsung; ia bekerja melalui B.", facts: () => [['model', "A → B → C"]] },
  dispute: { text: "D, menyanggah: terapis menantang keyakinan irasional sampai klien menggantinya.", facts: () => [['therapy', "terapi perilaku emotif-rasional (Ellis)"]] },
  untreated: { text: "Klien yang tidak diterapi dalam kelompok kontrol: hasilnya tersebar di sekitar rata-ratanya.", facts: () => [['mean', '0']] },
  treated: { text: `Klien yang diterapi, bergeser sebesar ukuran efek rata-rata Smith dan Glass dari ${M.SG.studies} studi.`, facts: s => [['shift', `${M.shiftAt(M.U(s, 'outcome')).toFixed(2)} SD`], ["pada pergeseran penuh", `${M.SG.d} SD`]] },
  beaten: { text: "Klien yang tidak diterapi yang dikalahkan oleh klien terapi rata-rata.", facts: s => [['share', `${Math.round(100 * M.cdf(M.shiftAt(M.U(s, 'outcome'))))}%`], ["pada pergeseran penuh", `${M.SG_PCT}%`]] },
};
