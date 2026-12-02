// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const pt = k => M.PARTS.find(p => p.key === k);
const rg = k => M.REGIONS.find(r => r.key === k);
const region = s => M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sistem saraf dan indra", sub: "neuron, sinyal, otak dan sumsum tulang belakang, refleks, sistem saraf otonom, dan mata",
    body: `
      <p class="lede">Sistem saraf adalah sistem kendali tubuh yang cepat. Ia merasakan perubahan, memutuskan artinya, dan memerintahkan respons, sering kali dalam sepersekian detik.</p>
      <p>Sistem ini punya dua bagian, yang diberi warna pada gambar:</p>
      <ul>
        <li><b>Sistem saraf pusat (SSP)</b> (merah): otak dan sumsum tulang belakang. Ia mengintegrasikan: menerima informasi, membandingkannya dengan yang sudah diketahui, dan memutuskan tindakan.</li>
        <li><b>Sistem saraf tepi (SST)</b> (biru): semua saraf di luar SSP, yaitu ${M.NERVES.cranial} pasang saraf kranial dari otak dan ${M.NERVES.spinal} pasang saraf spinal dari sumsum tulang belakang.</li>
      </ul>
      <p>Sinyal di SST berjalan dua arah. Sinyal <b>aferen</b> (sensorik) berjalan <i>masuk</i> ke SSP dari reseptor; sinyal <b>eferen</b> (motorik) berjalan <i>keluar</i> dari SSP ke efektor, yaitu otot dan kelenjar. Sisi eferen terbagi lagi: sistem saraf <b>somatik</b> mengendalikan otot rangka (sadar), dan sistem saraf <b>otonom</b> mengendalikan otot jantung, otot polos, dan kelenjar (tidak sadar).</p>
      <p>Otak memiliki sekitar ${M.NEURONS} miliar neuron. Bab ini mengikuti sebuah sinyal dari salah satu neuron sampai ke seluruh sistem: bagaimana neuron menyala dan berkomunikasi, bagaimana otak dan sumsum tulang belakang tersusun, bagaimana refleks bekerja, sistem otonom, dan mata sebagai contoh indra khusus.</p>`,
    cam: { target: [ST.divisions, 4.6, 0], az: -14, el: 8, dist: 30 }, lit: 'cns', look: {}, scene: 'divisions',
    fig: "Pusat dan tepi",
  },
  {
    kicker: '4.1', title: "Neuron dan glia", sub: "bagian-bagian neuron; sel penyokong",
    body: `
      <p class="lede">Jaringan saraf punya dua jenis sel: <b>neuron</b>, yang membawa sinyal, dan <b>sel glia</b> (neuroglia), yang menopang, melindungi, dan mengisolasinya.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>Sinyal selalu berjalan satu arah: masuk ke dendrit dan badan sel, lalu keluar sepanjang akson menuju terminal. Di tempat mielin menyelimuti akson, sinyal melompat dari satu celah pada mielin (<b>nodus Ranvier</b>) ke celah berikutnya. <b>Konduksi saltatori</b> ini, yang ditunjukkan gambar, jauh lebih cepat daripada konduksi sepanjang akson tanpa mielin.</p>
      ${tbl(["sel glia", 'where', 'does'], M.GLIA)}
      <p>Neuron digolongkan menurut tugasnya: <b>neuron sensorik</b> membawa sinyal masuk dari reseptor, <b>neuron motorik</b> membawanya keluar ke efektor, dan <b>interneuron</b>, yang seluruhnya berada di dalam SSP, menghubungkan keduanya. Neuron dewasa berumur panjang tetapi jarang membelah, itulah sebabnya kerusakan otak dan sumsum tulang belakang sulit sembuh; pada <b>sklerosis multipel</b>, sistem imun merusak mielin SSP, sehingga sinyal melambat atau terhambat.</p>`,
    cam: { target: [ST.neuron - 0.6, 3.4, 0], az: -8, el: 10, dist: 50 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "Bagian-bagian neuron",
  },
  {
    kicker: '4.2', title: "Potensial aksi", sub: "potensial istirahat, ambang, depolarisasi, dan repolarisasi",
    body: `
      <p class="lede">Sinyal neuron bersifat listrik: pembalikan singkat tegangan di seberang membrannya, dibawa oleh ion yang mengalir melalui kanal.</p>
      <ul>
        <li><b>Potensial membran istirahat</b>: saat istirahat, bagian dalam sekitar ${mv(M.AP.rest)} relatif terhadap bagian luar. <b>Pompa natrium–kalium</b> menjaganya di sana, memakai ATP untuk memindahkan ${M.PUMP.na} Na⁺ keluar setiap ${M.PUMP.k} K⁺ masuk, sehingga natrium terkonsentrasi di luar dan kalium di dalam, dan kalium bocor keluar melalui kanal yang terbuka.</li>
        <li><b>Ambang</b>: rangsangan mendepolarisasi membran. Jika mencapai sekitar ${mv(M.AP.thresh)} (biru), kanal natrium bergerbang tegangan terbuka.</li>
        <li><b>Depolarisasi</b>: Na⁺ mengalir masuk (merah) dan bagian dalam berayun ke sekitar ${mv(M.AP.peak)}.</li>
        <li><b>Repolarisasi</b>: kanal natrium menutup dan kanal kalium bergerbang tegangan terbuka; K⁺ mengalir keluar (biru) dan tegangan turun, melampaui nilai istirahat menjadi <b>hiperpolarisasi</b> singkat sebelum membran kembali istirahat.</li>
      </ul>
      <p>Potensial aksi bersifat <b>semua atau tidak sama sekali</b>: di bawah ambang tidak terjadi apa-apa; di atasnya, lonjakan selalu berukuran sama. Rangsangan yang lebih kuat menghasilkan lonjakan yang lebih sering, bukan yang lebih besar. Selama <b>periode refraktori</b>, membran tidak bisa langsung menyala lagi, sehingga sinyal terus bergerak maju sepanjang akson. Sumbu waktu pada gambar bersifat ilustratif; lonjakan sebenarnya berlangsung beberapa milidetik.</p>`,
    cam: { target: [ST.ap, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'trace', look: {}, scene: 'ap',
    fig: "Potensial aksi",
  },
  {
    kicker: '4.2', title: "Sinaps", sub: "kalsium, pelepasan neurotransmiter, reseptor",
    body: `
      <p class="lede">Pada sebagian besar sinaps, sinyal listrik tidak bisa melompati celah antar sel. Sinyal itu diubah menjadi sinyal kimia, lalu diubah kembali.</p>
      <ol>
        <li>Potensial aksi mencapai <b>terminal akson</b>.</li>
        <li><b>Kanal kalsium</b> bergerbang tegangan terbuka dan Ca²⁺ mengalir masuk.</li>
        <li>Kalsium membuat <b>vesikel sinaps</b> melebur dengan membran dan melepaskan <b>neurotransmiter</b> ke dalam <b>celah sinaps</b>.</li>
        <li>Neurotransmiter berdifusi menyeberang dan berikatan dengan <b>reseptor</b> pada sel pascasinaps, membuka kanal ion. Bergantung pada ionnya, sel berikutnya dieksitasi (digeser menuju ambang) atau dihambat (digeser menjauhinya).</li>
        <li>Sinyal berakhir ketika neurotransmiter dipecah oleh enzim (asetilkolinesterase memecah asetilkolin) atau diserap kembali ke dalam terminal (reuptake).</li>
      </ol>
      <p>Satu neuron bisa menerima ribuan sinaps. Apakah ia menyala bergantung pada jumlah semua masukan eksitatori dan inhibitori yang tiba di bukit aksonnya.</p>
      <p>Neurotransmiter yang umum: <b>asetilkolin</b> (pada otot rangka, dan di seluruh sistem parasimpatis), <b>norepinefrin</b> (sebagian besar target simpatis), <b>glutamat</b> (neurotransmiter eksitatori utama di otak), <b>GABA</b> (neurotransmiter inhibitori utama), <b>dopamin</b>, dan <b>serotonin</b>. Banyak obat bekerja di sini, dengan meniru, memblokir, atau memperpanjang kerja neurotransmiter.</p>`,
    cam: { target: [ST.synapse - 2, 3.8, 0], az: -10, el: 8, dist: 40 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "Melintasi sinaps",
  },
  {
    kicker: '4.3', title: "Otak dan sumsum tulang belakang", sub: "serebrum, diensefalon, batang otak, serebelum; sumsum tulang belakang",
    body: `
      <p class="lede">Otak terbagi menjadi daerah-daerah yang masing-masing memimpin tugas tertentu, meski hampir semua kegiatan memakai beberapa daerah sekaligus. Gambar menyalakannya satu per satu, dengan bagian depan otak di sebelah kiri.</p>
      ${tbl(['region', 'leads'], M.REGIONS.map(r => [r.name, r.does]))}
      <ul>
        <li><b>Serebrum</b>, bagian terbesar, terdiri atas dua belahan yang dihubungkan oleh korpus kalosum. Permukaannya, <b>korteks serebri</b>, adalah substansi abu-abu (badan sel) yang berlipat menjadi tonjolan (girus) dan lekukan (sulkus); di bawahnya terdapat substansi putih (akson bermielin). Setiap belahan sebagian besar merasakan dan mengendalikan sisi tubuh yang berlawanan.</li>
        <li><b>Diensefalon</b>, di bagian tengah, terdiri atas talamus dan hipotalamus.</li>
        <li><b>Batang otak</b> (otak tengah, pons, medula) menjalankan fungsi-fungsi vital; kerusakan di sini sering berakibat fatal.</li>
        <li><b>Serebelum</b> membandingkan gerakan yang dimaksudkan dengan gerakan yang terjadi, lalu memperbaikinya.</li>
      </ul>
      <p>Otak dan sumsum tulang belakang dilindungi oleh tulang, oleh tiga selaput (<b>meninges</b>: dura mater, araknoid, pia mater), oleh <b>cairan serebrospinal</b> yang melindunginya dari benturan, dan oleh <b>sawar darah-otak</b>. <b>Sumsum tulang belakang</b> membawa sinyal sensorik ke atas dan sinyal motorik ke bawah, serta menjalankan refleks sendiri. Di sumsum tulang belakang, substansi abu-abu berada di dalam, berbentuk kupu-kupu, dengan substansi putih di sekelilingnya.</p>`,
    cam: { target: [ST.brain + 0.8, 4.6, 0], az: -8, el: 6, dist: 44 }, lit: 'frontal', look: {}, scene: 'brain',
    fig: "Daerah-daerah otak",
  },
  {
    kicker: '4.4', title: "Lengkung refleks", sub: "reseptor, neuron sensorik, pusat integrasi, neuron motorik, efektor",
    body: `
      <p class="lede"><b>Refleks</b> adalah respons yang cepat, otomatis, dan tidak dipelajari terhadap suatu rangsangan. Banyak refleks ditangani oleh sumsum tulang belakang saja, sebelum otak sempat tahu.</p>
      <p>Setiap refleks berjalan melalui jalur lima bagian yang sama, yaitu <b>lengkung refleks</b>, dan gambar menjalankan sentakan lutut (refleks patela):</p>
      ${tbl(['', 'part', "pada sentakan lutut"], M.ARC.map((a, i) => [`${i + 1}`, a, M.ARC_SAY[i]]))}
      <p>Sentakan lutut adalah refleks <b>monosinaptik</b>: neuron sensorik bersinaps langsung pada neuron motorik di sumsum tulang belakang, sehingga ini salah satu respons tercepat yang dibuat tubuh. Sebagian besar refleks bersifat <b>polisinaptik</b>, dengan interneuron di antaranya: menarik tangan dari kompor panas memakai interneuron untuk mengontraksikan otot fleksor dan, pada saat yang sama, merelaksasikan otot ekstensor yang berlawanan.</p>
      <p>Dokter menguji refleks karena setiap refleks memeriksa satu rangkaian utuh: reseptor, saraf, tingkat tertentu dari sumsum tulang belakang, dan otot. Refleks yang hilang atau berlebihan membantu menemukan letak kerusakan.</p>`,
    cam: { target: [ST.reflex - 1, 5.6, 0], az: -6, el: 6, dist: 42 }, lit: 'sensory', look: {}, scene: 'reflex',
    fig: "Sentakan lutut",
  },
  {
    kicker: '4.5', title: "Sistem saraf otonom", sub: "simpatis dan parasimpatis",
    body: `
      <p class="lede">Sistem saraf otonom menjalankan organ tanpa kendali sadar. Kedua divisinya sebagian besar menjangkau organ yang sama dan mendorongnya ke arah yang berlawanan.</p>
      ${tbl(M.ANS[0], M.ANS.slice(1))}
      <p>Divisi <b>simpatis</b> (merah) menyiapkan tubuh untuk bertindak, “lawan atau lari”: jantung berdetak lebih cepat dan lebih kuat, saluran napas melebar, darah beralih ke otot rangka, pencernaan melambat, dan medula adrenal melepaskan epinefrin. Divisi <b>parasimpatis</b> (biru) memulihkan dan menghemat, “istirahat dan cerna”: ia memperlambat jantung melalui <b>saraf vagus</b> dan mempercepat pencernaan.</p>
      <p>Berbeda dengan sistem somatik, yang menjangkau otot rangka dengan satu neuron, jalur otonom memakai <b>dua</b> neuron: neuron praganglion dari SSP ke ganglion, dan neuron pascaganglion dari ganglion ke organ. Gambar menampilkan kedua divisi secara bergantian pada jantung, dengan laju ilustratif.</p>`,
    cam: { target: [ST.ans, 5.0, 0], az: -6, el: 6, dist: 34 }, lit: 'symp', look: {}, scene: 'ans',
    fig: "Dua divisi, satu jantung",
  },
  {
    kicker: '4.6', title: "Indra khusus: mata", sub: "pemfokusan, retina, dan indra khusus lainnya",
    body: `
      <p class="lede">Reseptor indra khusus terkumpul dalam organ khusus di kepala. Mata adalah contoh terbaik tentang bagaimana organ indra mengubah energi menjadi sinyal saraf.</p>
      ${tbl(['part', 'does'], M.EYE_PARTS)}
      <p>Cahaya dibelokkan (dibiaskan) oleh kornea lalu lensa agar terfokus pada retina. Bayangan yang terbentuk terbalik; otak yang memahaminya. Untuk memfokus pada benda <b>dekat</b>, otot siliaris berkontraksi, lensa membulat dan membelokkan cahaya lebih kuat: <b>akomodasi</b>. Untuk benda <b>jauh</b>, lensa memipih. Gambar menggerakkan sebuah benda mendekat dan menjauh.</p>
      <p>Masalah pemfokusan yang umum: pada <b>miopi</b> (rabun jauh) bola mata terlalu panjang sehingga benda jauh terfokus di depan retina; pada <b>hipermetropi</b> bola mata terlalu pendek; seiring usia lensa mengeras dan fokus dekat gagal (<b>presbiopi</b>).</p>
      ${tbl(['sense', 'receptor', 'stimulus'], M.SENSES)}`,
    cam: { target: [ST.eye - 2, 3.4, 0], az: -10, el: 18, dist: 34 }, lit: 'lens', look: {}, scene: 'eye',
    fig: "Mata memfokus",
  },
];

const prt = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["menyala sekarang", M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k].name]] });
const reg = k => ({ text: `${rg(k).name}: ${rg(k).does}.`, facts: s => [["menyala sekarang", region(s).name]] });
export const PLATES = {
  bodyN: { text: "Tubuh yang transparan, untuk menunjukkan sistem saraf.", facts: () => [["saraf kranial", `${M.NERVES.cranial} pairs`], ["saraf spinal", `${M.NERVES.spinal} pairs`]] },
  cns: { text: "Sistem saraf pusat: otak dan sumsum tulang belakang.", facts: () => [["neuron di otak", `sekitar ${M.NEURONS} miliar`]] },
  pns: { text: "Sistem saraf tepi: saraf dan ganglion di luar SSP.", facts: () => [['divisions', "somatik dan otonom"]] },
  signalsN: { text: "Sinyal di SST: sinyal aferen (biru) masuk dari indra, sinyal eferen (merah) keluar ke otot dan kelenjar.", facts: () => [['afferent', 'sensory'], ['efferent', 'motor']] },
  dendrites: prt('dendrites'), soma: prt('soma'), hillock: prt('hillock'), axon: prt('axon'), myelin: prt('myelin'), terminals: prt('terminals'),
  impulse: { text: "Potensial aksi melompat dari nodus ke nodus sepanjang akson bermielin: konduksi saltatori.", facts: () => [["lebih cepat daripada", "konduksi sepanjang akson tanpa mielin"]] },
  trace: { text: "Potensial membran pada satu titik di akson saat potensial aksi lewat (waktu ilustratif).", facts: s => { const t = M.tAt(M.U(s, 'ap')); return [['now', `${Math.round(M.vAt(Math.min(Math.max(t, 0), M.T.span)))} mV`], ['phase', M.phaseAt(t)]]; } },
  threshold: { text: "Ambang: tegangan saat kanal natrium bergerbang tegangan terbuka dan lonjakan pasti terjadi.", facts: () => [['about', mv(M.AP.thresh)]] },
  membrane: { text: "Sepetak membran dengan kanal Na⁺ bergerbang tegangan dan kanal K⁺.", facts: () => [['pump', `${M.PUMP.na} Na⁺ keluar, ${M.PUMP.k} K⁺ masuk, per ATP`]] },
  ionsAP: { text: "Na⁺ mengalir masuk saat depolarisasi; K⁺ mengalir keluar saat repolarisasi.", facts: s => [['now', M.phaseAt(M.tAt(M.U(s, 'ap')))]] },
  pre: { text: "Terminal akson prasinaps.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  post: { text: "Sel pascasinaps: neuron lain, serabut otot, atau sel kelenjar.", facts: () => [['response', "dirangsang atau dihambat"]] },
  receptors: { text: "Reseptor: kanal ion bergerbang ligan yang terbuka saat neurotransmiter berikatan.", facts: () => [['specific', "masing-masing mengikat satu neurotransmiter"]] },
  nt: { text: "Molekul neurotransmiter menyeberangi celah.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  caS: { text: "Ion kalsium masuk ke terminal: pemicu pelepasan.", facts: () => [['through', "kanal Ca²⁺ bergerbang tegangan"]] },
  frontal: reg('frontal'), parietal: reg('parietal'), temporal: reg('temporal'), occipital: reg('occipital'), cerebellum: reg('cerebellum'),
  thalamus: reg('thalamus'), hypothalamus: reg('hypothalamus'), midbrain: reg('midbrain'), pons: reg('pons'), medulla: reg('medulla'),
  cordB: { text: "Sumsum tulang belakang keluar dari tengkorak melalui foramen magnum.", facts: () => [["saraf spinal", `${M.NERVES.spinal} pairs`]] },
  legR: { text: "Kaki yang diketuk di bawah tempurung lutut.", facts: () => [['reflex', "patela (sentakan lutut)"]] },
  quad: { text: "Kuadriseps: teregang oleh ketukan, lalu berkontraksi sebagai respons.", facts: () => [['role', 'effector']] },
  cordR: { text: "Sumsum tulang belakang pada penampang melintang: substansi abu-abu di dalam, substansi putih di luar.", facts: () => [["sentakan lutut", "satu sinaps (monosinaptik)"]] },
  sensory: { text: "Neuron sensorik: badan selnya berada di ganglion akar dorsal di samping sumsum tulang belakang.", facts: () => [["masuk ke sumsum tulang belakang", "melalui akar dorsal"]] },
  motor: { text: "Neuron motorik: badan selnya berada di substansi abu-abu sumsum tulang belakang.", facts: () => [["keluar dari sumsum tulang belakang", "melalui akar ventral"]] },
  tap: { text: "Ketukan meregangkan tendon patela dan kuadriseps.", facts: () => [['stimulus', 'stretch']] },
  cnsA: { text: "Awal jalur otonom: batang otak dan sumsum sakral (parasimpatis), sumsum toraks dan lumbar (simpatis).", facts: () => [['parasympathetic', 'craniosacral'], ['sympathetic', 'thoracolumbar']] },
  heartA: { text: "Jantung, didorong naik oleh sinyal simpatis dan turun oleh sinyal parasimpatis (laju ilustratif).", facts: s => [['now', M.cycle(s, 'ans', 2).k ? "parasimpatis: lebih lambat" : "simpatis: lebih cepat"]] },
  symp: { text: "Jalur simpatis: serabut praganglion pendek ke ganglion rantai di samping sumsum tulang belakang, serabut pascaganglion panjang ke jantung.", facts: () => [["serabut pascaganglion melepaskan", 'norepinephrine']] },
  para: { text: "Jalur parasimpatis: serabut praganglion panjang dalam saraf vagus ke ganglion di jantung, serabut pascaganglion pendek.", facts: () => [["kedua serabut melepaskan", 'acetylcholine']] },
  eyeball: { text: "Mata pada penampang horizontal.", facts: () => M.EYE_PARTS.slice(0, 3) },
  retina: { text: "Retina, dengan saraf optik yang keluar darinya.", facts: () => [['rods', "cahaya redup, tanpa warna"], ['cones', "warna dan detail"]] },
  lens: { text: "Lensa mengubah bentuk untuk memfokus: lebih bulat untuk benda dekat, lebih pipih untuk benda jauh.", facts: s => [['now', M.focusAt(M.U(s, 'eye')) > 0.5 ? "dekat: membulat" : "jauh: memipih"]] },
  objectE: { text: "Sebuah benda yang bergerak mendekat dan menjauh.", facts: () => [["bayangan pada retina", "terbalik"]] },
  rays: { text: "Sinar cahaya dari puncak benda, dibelokkan oleh lensa hingga bertemu di retina di bawah titik tengah.", facts: () => [['image', 'inverted']] },
};
