// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const range = r => `${r[0]}° sampai ${r[1]}°`;
const FX = [2, 4, 6, 8, 10];

export const PAGES = [
  {
    kicker: "Bab 10", title: "Gerakan dan tuas", sub: "bidang, sendi, dan tuas tubuh",
    body: `
      <p class="lede">Untuk menggambarkan gerakan secara tepat, semua orang harus bertolak dari postur yang sama dan memakai istilah yang sama. Postur itu adalah <b>posisi anatomis</b>: berdiri tegak, menghadap ke depan, kaki rapat, lengan di sisi tubuh, dan <b>telapak tangan menghadap ke depan</b>.</p>
      <p>Setiap istilah arah menjelaskan letak satu bagian relatif terhadap bagian lain, seolah-olah tubuh berada pada posisi itu, apa pun yang sebenarnya sedang dilakukannya. Istilah-istilah itu berpasangan dengan lawannya:</p>
      ${tbl(['term', 'means', 'example'], M.DIRS.map(d => [d.pair.join(' / '), d.is, d.ex]))}
      <p>Proksimal dan distal dipakai untuk anggota gerak; superior dan inferior untuk kepala dan batang tubuh. Beberapa pasangan lain:</p>
      ${tbl(['term', 'means'], M.MORE_DIRS)}
      <p>Bab ini menyebutkan bidang tempat tubuh bergerak, gerakan pada tiap sendi, lalu memperlakukan tulang dan otot sebagai <b>tuas</b>: otot menarik tulang, yang berputar pada sebuah sendi.</p>
`,
    cam: { target: [ST.position, 4.8, 0], az: 28, el: 10, dist: 34 }, lit: 'dirs', look: {}, scene: 'position',
    fig: "Posisi anatomis",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Bidang dan sumbu", sub: "tiga irisan melalui tubuh, dan garis tempat gerakan berputar",
    body: `
      <p class="lede">Tiga <b>bidang</b> khayal memotong tubuh dan saling tegak lurus. Sebagian besar gerakan terjadi pada salah satunya, berputar pada <b>sumbu</b> yang tegak lurus terhadap bidang itu.</p>
      ${tbl(['plane', "membagi tubuh menjadi", 'axis', 'movements'], M.PLANES.map(p => [p.name, p.divides, p.axis, p.moves]))}
      <p>Gambar ini membahas tiap bidang secara bergantian: lengan diangkat ke depan pada bidang <b>sagital</b>, berputar pada sumbu kiri-kanan yang melalui bahu; lengan diangkat ke samping pada bidang <b>frontal</b>, berputar pada sumbu depan-belakang; seluruh tubuh berputar pada bidang <b>transversal</b> pada sumbu vertikal.</p>
      ${tbl(['plane', "contoh dalam olahraga"], M.PLANES.map(p => [p.name, p.ex]))}
      <p>Gerakan olahraga yang sebenarnya sering menggabungkan beberapa bidang: servis tenis memakai ketiganya. Menganalisis satu sendi pada satu waktu membuatnya mudah ditangani.</p>
`,
    cam: { target: [ST.planes, 4.8, 0], az: 36, el: 16, dist: 40 }, lit: 'axis', look: {}, scene: 'planes',
    fig: "Bidang dan sumbu",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Fleksi dan ekstensi", sub: "menekuk dan meluruskan, pada bidang sagital",
    body: `
      <p class="lede"><b>Fleksi</b> mengecilkan sudut pada sebuah sendi; <b>ekstensi</b> membesarkannya, kembali ke arah posisi anatomis. Keduanya terjadi pada bidang sagital.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["Fleksi", "Perluasan", "Dorsofleksi", "Plantarfleksi"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>Gambar ini, dilihat dari samping, menelusuri empat sendi. Sudut-sudutnya adalah rentang yang umum dari posisi anatomis, bukan batas yang dicapai setiap orang:</p>
      ${tbl(['movement', 'joint', "rentang tipikal"], M.SAGITTAL.map(j => [j.name, j.joint, j.key === 'ankle' ? `${-j.range[0]}° fleksi plantar sampai ${j.range[1]}° dorsofleksi` : `0° sampai ${j.range[1]}° fleksi`]))}
      <p>Pada bahu, fleksi mengangkat lengan ke depan; pada lutut, fleksi membawa tumit ke arah pantat. Pada pergelangan kaki istilahnya berubah: mengangkat bagian atas kaki ke arah tulang kering adalah <b>dorsofleksi</b>, dan meluruskan jari-jari kaki, seperti saat berjinjit, adalah <b>fleksi plantar</b>.</p>
      <p>Tendangan memperlihatkan pasangan itu secara berurutan: lutut menekuk saat tungkai diayun ke belakang, lalu meluruskan saat diayun ke depan.</p>
`,
    cam: { target: [ST.flex, 4.8, 0], az: 0, el: 6, dist: 32 }, lit: 'flexbody', look: {}, scene: 'flex',
    fig: "Fleksi dan ekstensi",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Abduksi, rotasi, dan sirkumduksi", sub: "menjauhi garis tengah, mengelilingi sumbu panjang, dan membentuk kerucut",
    body: `
      <p class="lede">Gerakan pada bidang frontal membawa anggota gerak menjauh atau kembali ke garis tengah tubuh; rotasi memutar suatu bagian pada sumbu panjangnya sendiri.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["Abduksi", "Adduksi", "Rotasi", "Sirkumduksi"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>Gambar ini, dari depan:</p>
      ${tbl(['movement', "rentang tipikal"], M.FRONTAL.map(j => [j.name, j.key === 'neckrot' ? `sekitar ${j.range[1]}° ke tiap arah` : j.key === 'circum' ? "satu lingkaran penuh" : range(j.range)]))}
      <p><b>Abduksi</b> pada bahu mengangkat lengan ke samping, seperti pada gerakan jumping jack; <b>adduksi</b> membawanya kembali. Rotasi kepala adalah putaran pada bidang transversal pada sumbu vertikal. <b>Sirkumduksi</b> bukan arah yang baru: ia merangkai fleksi, abduksi, ekstensi, dan adduksi, sehingga tangan menggambar lingkaran dan lengan menyapu sebuah kerucut. Gerakan ini membutuhkan sendi peluru, seperti bahu atau pinggul, atau sendi yang bergerak pada dua bidang.</p>
`,
    cam: { target: [ST.abduct, 5.2, 0], az: 18, el: 10, dist: 34 }, lit: 'abbody', look: {}, scene: 'abduct',
    fig: "Abduksi dan sirkumduksi",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Istilah gerak lainnya", sub: "lengan bawah, kaki, dan gelang bahu",
    body: `
      <p class="lede">Beberapa sendi memiliki gerakan tersendiri, dengan nama tersendiri.</p>
      ${tbl(['movement', 'means'], M.OTHER.map(o => [o.name, o.is]))}
      <p>Pada gambar, siku ditekuk 90° sehingga putaran lengan bawah dapat terlihat. Dengan telapak tangan menghadap ke atas, lengan bawah <b>disupinasi</b> (tangan yang menadah semangkuk sup); diputar dengan telapak menghadap ke bawah, lengan bawah <b>dipronasi</b>. Radius berguling menyilang di atas ulna untuk melakukannya, jadi ini adalah rotasi pada siku dan pergelangan tangan, bukan pada bahu.</p>
      <p>Kaki <b>menginversi</b> ketika telapaknya berputar ke dalam, gerakan di balik sebagian besar keseleo pergelangan kaki, dan <b>mengeversi</b> ketika berputar ke luar. Gelang bahu <b>diangkat</b> (elevasi) saat mengangkat bahu dan <b>diturunkan</b> (depresi) saat menurun.</p>
      ${tbl(['term', 'means'], M.MORE_MOVES)}
`,
    cam: { target: [ST.other, 4.8, 0], az: 24, el: 14, dist: 32 }, lit: 'otbody', look: {}, scene: 'other',
    fig: "Pronasi, inversi, elevasi",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Menganalisis sebuah gerakan: squat", sub: "sendi demi sendi, fase demi fase",
    body: `
      <p class="lede">Analisis gerak menyebutkan, untuk setiap sendi dan setiap fase, gerakannya, bidangnya, dan otot yang menggerakkannya.</p>
      ${tbl(['joint', "turun", "naik", 'plane', "otot utama"], M.SQUAT.map(j => [j.joint, j.down, j.up, j.plane, j.agonist]))}
      <p>Pada squat ilustrasi ini, posisi paling bawah memiliki ${M.SQ.hip}° fleksi pinggul, ${M.SQ.knee}° fleksi lutut, dan ${M.SQ.ankle}° dorsofleksi. Ketiga sendi bergerak pada bidang sagital, sehingga pandangan samping, seperti pada gambar, memperlihatkan seluruh gerakan.</p>
      <p>Saat turun, otot yang akan meluruskan sendi memanjang di bawah beban: kontraksi <b>eksentrik</b> yang mengendalikan penurunan. Saat naik, otot yang sama memendek: kontraksi <b>konsentrik</b>. Gravitasi yang menekuk; otot-otot ekstensor bekerja pada kedua fase.</p>
      <p>Lengan bergerak ke depan (fleksi bahu) untuk menjaga pusat massa tetap di atas kaki saat pinggul bergerak ke belakang.</p>
`,
    cam: { target: [ST.squat, 4.6, 0], az: 0, el: 6, dist: 32 }, lit: 'joints', look: {}, scene: 'squat',
    fig: "Sebuah squat",
  },
  {
    kicker: "B.1.1 · IB SEHS HL", title: "Antropometri dan desain ergonomis", sub: "mengukur manusia agar peralatan sesuai dengan mereka",
    body: `
      <p class="lede"><b>Antropometri</b> adalah pengukuran ukuran dan proporsi tubuh: tinggi badan, panjang anggota gerak, jangkauan, lingkar. <b>Ergonomi</b> memakai pengukuran itu untuk merancang peralatan, pakaian, dan ruang yang sesuai bagi orang yang memakainya.</p>
      <p>Dimensi tubuh dalam suatu populasi biasanya mengikuti distribusi normal, sehingga dinyatakan sebagai <b>persentil</b>: persentil ke-5 adalah nilai yang di bawahnya terdapat 5% orang. Untuk populasi hipotetis dengan tinggi badan rata-rata ${M.STAT.mean} cm dan simpangan baku ${M.STAT.sd} cm:</p>
      ${tbl(['percentile', ...M.PCTS.map(p => `${p}th`)], [['z', ...M.PCTS.map(p => f(M.Z[p], 3))], ["tinggi badan (cm)", ...M.PCTS.map(p => f(M.statureAt(p), 1))]])}
      <div class="eq">${tex(String.raw`x = \mu + z\sigma = ${M.STAT.mean} + (${f(M.Z[95], 3)})(${M.STAT.sd}) = ${f(M.statureAt(95), 1)}\ \text{cm}`)}</div>
      <p>Perancang biasanya bertujuan menyesuaikan dengan <b>persentil ke-5 sampai ke-95</b>, yaitu 90% pengguna: ambang pintu diukur untuk pengguna yang tinggi (ruang bebas), sebuah tuas kendali atau rak untuk pengguna yang pendek (jangkauan). Jika satu ukuran tidak bisa cocok untuk semua, rancangan dibuat <b>dapat disetel</b>, seperti jok mobil atau pijakan kaki pada mesin dayung.</p>
      <p>Dalam olahraga, sadel sepeda diatur dari panjang tungkai dalam (inseam) pengendara. Salah satu aturan praktis yang umum menempatkan puncak sadel setinggi ${M.SEAT.k} × inseam di atas pusat bottom bracket: untuk inseam ${M.SEAT.inseam} cm, ${M.SEAT.k} × ${M.SEAT.inseam} = ${f(M.SEAT_CM, 1)} cm. Ukuran genggaman raket, cetakan sepatu, dan peralatan junior (pemukul yang lebih pendek, bola yang lebih kecil, net yang lebih rendah) adalah pilihan antropometrik lainnya.</p>
`,
    cam: { target: [ST.anthro - 1, 5.2, 0], az: 0, el: 6, dist: 64 }, lit: 'range', look: {}, scene: 'anthro',
    fig: "Lima tinggi badan",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Tiga kelas tuas", sub: "titik tumpu, beban, dan usaha, dalam tiga urutan",
    body: `
      <p class="lede"><b>Tuas</b> adalah batang kaku yang berputar pada sebuah titik tetap, yaitu <b>titik tumpu</b> (fulcrum). Sebuah <b>usaha</b> yang diberikan di satu tempat menggerakkan sebuah <b>beban</b> (hambatan) di tempat lain. Pada tubuh, tulang adalah batangnya, sendi adalah titik tumpunya, dan otot memberi usahanya; beban adalah berat bagian tubuh itu ditambah apa pun yang dipegangnya.</p>
      <p>Yang berada di tengah dari ketiganya menentukan kelasnya:</p>
      ${tbl(['class', 'arrangement', "di dalam tubuh", "di luar tubuh"], M.CLASSES.map(c => [c.name, c.order, c.body, c.other]))}
      <p>Cara mengingatnya: <b>${M.MNEMONIC}</b>.</p>
      <p>Pada gambar, tiap tuas berayun bergantian pada titik tumpunya: panah merah adalah usaha, panah dan balok biru adalah beban. Sebagian besar tuas tubuh adalah kelas tiga, dengan otot yang melekat dekat sendi.</p>
`,
    cam: { target: [ST.classes, 6.4, 0], az: 0, el: 4, dist: 52 }, lit: 'first', look: {}, scene: 'classes',
    fig: "Tiga kelas",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Keuntungan mekanis", sub: "lengan usaha dibagi lengan beban",
    body: `
      <p class="lede">Setiap gaya memutar tuas dengan sebuah <b>momen</b>: gaya × jarak tegak lurusnya dari titik tumpu. Jarak itu adalah <b>lengan</b> gaya: <b>lengan usaha</b> untuk usaha, <b>lengan beban</b> untuk beban. Tuas seimbang ketika kedua momen sama:</p>
      <div class="eq">${tex(String.raw`\text{effort} \times \text{effort arm} = \text{load} \times \text{load arm}`)}</div>
      <p><b>Keuntungan mekanis</b> membandingkan kedua lengan:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{\text{effort arm}}{\text{load arm}} = \frac{\text{load}}{\text{effort}}`)}</div>
      <p>Pada gambar, sebuah titik tumpu bergeser di sepanjang batang ${M.BEAM.len * M.BEAM.cm} cm dengan beban ${M.BEAM.load} N di salah satu ujungnya:</p>
      ${tbl(["lengan beban (cm)", "lengan usaha (cm)", 'MA', "usaha (N)"], FX.map(x => [f(x * M.BEAM.cm), f((M.BEAM.len - x) * M.BEAM.cm), f(M.maAt(x), 2), f(M.effortAt(x), 1)]))}
      <p>Dengan KM di atas 1, usaha kecil menggerakkan beban besar, tetapi usaha harus bergerak lebih jauh daripada beban. Dengan KM di bawah 1, usaha harus lebih besar daripada beban, tetapi beban bergerak lebih jauh dan lebih cepat daripada titik tempat usaha bekerja: keuntungan dalam <b>kecepatan dan rentang gerak</b>. Tuas kelas dua selalu memiliki KM di atas 1, tuas kelas tiga selalu di bawah 1, dan tuas kelas satu bisa keduanya.</p>
`,
    cam: { target: [ST.ma, 4.2, 0], az: 0, el: 8, dist: 46 }, lit: 'fulcrum', look: {}, scene: 'ma',
    fig: "Titik tumpu yang bergeser",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Kelas pertama: mengangguk", sub: "tengkorak yang seimbang pada atlas",
    body: `
      <p class="lede">Tengkorak berayun pada tulang belakang pertama, atlas, pada <b>sendi atlanto-oksipital</b>: titik tumpunya. Pusat massa kepala berada di depannya, sehingga beratnya (beban) cenderung menjungkirkan wajah ke bawah. Otot ekstensor leher menarik ke bawah bagian belakang tengkorak (usaha) untuk menahannya. Titik tumpu di tengah: tuas kelas satu.</p>
      <p>Dengan ukuran hipotetis tetapi realistis: kepala ${M.NECK.kg} kg yang beratnya bekerja ${M.NECK.load} cm di depan sendi, dan otot ekstensor bekerja ${M.NECK.effort} cm di belakangnya.</p>
      <div class="eq">${tex(String.raw`W = mg = ${M.NECK.kg} \times ${M.G} = ${f(M.NECK_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.NECK.effort} = ${f(M.NECK_W, 1)} \times ${M.NECK.load} \;\Rightarrow\; E = ${f(M.NECK_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.NECK.effort}}{${M.NECK.load}} = ${f(M.NECK_MA)}`)}</div>
      <p>Triseps yang meluruskan siku adalah tuas kelas satu lainnya: sendi siku berada di antara perlekatan triseps pada olekranon dan beban di tangan. Lengan usahanya pendek, sehingga KM-nya di bawah 1.</p>
`,
    cam: { target: [ST.neck, 2.6, 0], az: 0, el: 6, dist: 44 }, lit: 'extensors', look: {}, scene: 'neck',
    fig: "Kepala pada leher",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Kelas kedua: berjinjit", sub: "kaki berputar pada bagian bola kaki",
    body: `
      <p class="lede">Pada calf raise, kaki berputar pada <b>bantalan kaki depan</b> (titik tumpu). Berat badan bekerja ke bawah melalui pergelangan kaki (beban), dan gastroknemius serta soleus menarik tumit ke atas melalui tendon Achilles (usaha). Beban berada di tengah: tuas kelas dua.</p>
      <p>Untuk atlet hipotetis ${M.CALF.kg} kg pada satu kaki, dengan pergelangan kaki ${M.CALF.load} cm dan perlekatan tendon Achilles ${M.CALF.effort} cm di belakang bantalan kaki depan:</p>
      <div class="eq">${tex(String.raw`W = ${M.CALF.kg} \times ${M.G} = ${f(M.CALF_W)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CALF.effort} = ${f(M.CALF_W)} \times ${M.CALF.load} \;\Rightarrow\; E = ${f(M.CALF_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CALF.effort}}{${M.CALF.load}} = ${f(M.CALF_MA, 2)}`)}</div>
      <p>Lengan usaha selalu lebih panjang daripada lengan beban, sehingga KM di atas 1: otot betis mengangkat beban yang lebih besar daripada tarikannya sendiri. Harganya adalah jarak: tumit harus naik lebih jauh daripada pergelangan kaki.</p>
      <p>Ini adalah model buku teks yang disederhanakan; ahli biomekanika juga menganalisis gerakan yang sama dengan pergelangan kaki sebagai titik tumpu, tetapi versi yang biasa diajarkan memperlakukannya sebagai kelas dua.</p>
`,
    cam: { target: [ST.calf, 3.2, 0], az: 0, el: 8, dist: 40 }, lit: 'calfmuscle', look: {}, scene: 'calf',
    fig: "Calf raise",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Kelas ketiga: biceps curl", sub: "gaya besar demi kecepatan dan jangkauan",
    body: `
      <p class="lede">Siku adalah titik tumpu, bisep menarik radius tepat di bawahnya (usaha), dan beban di tangan adalah bebannya. Usaha berada di tengah: tuas kelas tiga, jenis yang paling umum di tubuh.</p>
      <p>Dengan ukuran hipotetis, sebuah dumbel ${M.CURL.kg} kg dipegang ${M.CURL.load} cm dari siku, bisep melekat ${M.CURL.effort} cm darinya, dan lengan bawah mendatar:</p>
      <div class="eq">${tex(String.raw`W = ${M.CURL.kg} \times ${M.G} = ${f(M.CURL_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CURL.effort} = ${f(M.CURL_W, 1)} \times ${M.CURL.load} \;\Rightarrow\; E = ${f(M.CURL_E)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CURL.effort}}{${M.CURL.load}} = ${f(M.CURL_MA, 3)}`)}</div>
      <p>Bisep menarik dengan gaya ${f(M.CURL_E / M.CURL_W, 2)} kali berat dumbel (mengabaikan berat lengan bawah itu sendiri). Imbalannya terlihat pada dua busur di gambar: saat siku menekuk dari ${M.CURL_ANG[0]}° sampai ${M.CURL_ANG[1]}°, tangan menempuh jarak ${f(M.CURL_SPEED, 2)} kali sejauh titik perlekatan, dalam waktu yang sama, sehingga bergerak ${f(M.CURL_SPEED, 2)} kali lebih cepat. Pemendekan otot yang kecil menjadi ayunan tangan yang panjang dan cepat: yang dibutuhkan oleh lemparan atau ayunan raket.</p>
      <p>Lengan-lengan itu adalah jarak tegak lurus, sehingga berubah menurut sudut sendi; angka-angka ini berlaku dengan lengan bawah mendatar dan bisep menarik secara vertikal.</p>
`,
    cam: { target: [ST.curl, 7, 0], az: 0, el: 6, dist: 58 }, lit: 'biceps', look: {}, scene: 'curl',
    fig: "Biceps curl",
  },
];

const pct = p => ({ text: `Persentil ke-${p} dari distribusi tinggi badan hipotetis.`, facts: () => [['stature', `${f(M.statureAt(p), 1)} cm`], ['z', f(M.Z[p], 3)]] });
export const PLATES = {
  posbody: { text: "Posisi anatomis: postur acuan bagi setiap istilah arah dan gerakan.", facts: () => [['palms', 'forward'], ['feet', "bersama, menghadap ke depan"]] },
  dirs: { text: "Pasangan istilah arah, dibaca dari posisi anatomis.", facts: () => M.DIRS.map(d => [d.pair.join(' / '), d.is]) },
  plbody: { text: "Tubuh, bergerak pada satu bidang pada satu waktu.", facts: () => M.PLANES.map(p => [p.name, p.ex]) },
  sagittal: { text: "Bidang sagital membagi tubuh menjadi kiri dan kanan.", facts: () => [['axis', M.PLANES[0].axis], ['movements', M.PLANES[0].moves]] },
  frontal: { text: "Bidang frontal membagi tubuh menjadi depan dan belakang.", facts: () => [['axis', M.PLANES[1].axis], ['movements', M.PLANES[1].moves]] },
  transverse: { text: "Bidang transversal membagi tubuh menjadi atas dan bawah.", facts: () => [['axis', M.PLANES[2].axis], ['movements', M.PLANES[2].moves]] },
  axis: { text: "Sumbu tempat gerakan berputar, tegak lurus terhadap bidangnya.", facts: () => M.PLANES.map(p => [p.name, p.axis]) },
  flexbody: { text: "Fleksi dan ekstensi, dilihat dari samping.", facts: s => { const t = M.flexAt(s); return [['joint', t.j.joint], ['movement', t.verb], ['angle', `${Math.round(Math.abs(t.ang))}°`]]; } },
  abbody: { text: "Abduksi, adduksi, rotasi, dan sirkumduksi, dilihat dari depan.", facts: s => { const t = M.abductAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  cone: { text: "Pada sirkumduksi, tangan menggambar lingkaran; lengan menyapu sebuah kerucut.", facts: () => [['combines', "fleksi, abduksi, ekstensi, adduksi"]] },
  otbody: { text: "Gerakan dengan namanya sendiri.", facts: s => { const t = M.otherAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  sqbody: { text: "Squat dilihat dari samping (sudut ilustrasi).", facts: s => { const t = M.squatAt(s); return [['phase', t.down ? "turun (eksentrik)" : "naik (konsentrik)"]]; } },
  joints: { text: "Pinggul, lutut, dan pergelangan kaki: ketiganya bergerak pada bidang sagital.", facts: s => { const t = M.squatAt(s); return [["fleksi pinggul", `${Math.round(t.hip)}°`], ["fleksi lutut", `${Math.round(t.knee)}°`], ['dorsiflexion', `${Math.round(t.ankle)}°`]]; } },
  p5: pct(5), p25: pct(25), p50: pct(50), p75: pct(75), p95: pct(95),
  range: { text: "Rentang rancangan yang lazim: persentil ke-5 sampai ke-95.", facts: () => [['from', `${f(M.statureAt(5), 1)} cm`], ['to', `${f(M.statureAt(95), 1)} cm`], ['fits', "90% pengguna"]] },
  ruler: { text: "Tinggi badan dalam cm.", facts: () => [['mean', `${M.STAT.mean} cm`], ["simpangan baku", `${M.STAT.sd} cm`]] },
  first: { text: `Kelas satu: ${M.CLASSES[0].order}.`, facts: () => [["di dalam tubuh", M.CLASSES[0].body], ['MA', "di atas atau di bawah 1"]] },
  second: { text: `Kelas dua: ${M.CLASSES[1].order}.`, facts: () => [["di dalam tubuh", M.CLASSES[1].body], ['MA', "selalu di atas 1"]] },
  third: { text: `Kelas tiga: ${M.CLASSES[2].order}.`, facts: () => [["di dalam tubuh", M.CLASSES[2].body], ['MA', "selalu di bawah 1"]] },
  beam: { text: `Tuas ${M.BEAM.len * M.BEAM.cm} cm dengan beban ${M.BEAM.load} N di salah satu ujungnya.`, facts: () => [['load', `${M.BEAM.load} N`]] },
  fulcrum: { text: "Titik tumpu, bergeser di sepanjang batang.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["lengan beban", `${f(x * M.BEAM.cm)} cm`], ['MA', f(M.maAt(x), 2)]]; } },
  forces: { text: "Usaha yang diperlukan untuk menyeimbangkan beban.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['load', `${M.BEAM.load} N`], ['effort', `${f(M.effortAt(x), 1)} N`]]; } },
  arms: { text: "Lengan usaha (merah) dan lengan beban (biru), masing-masing dari titik tumpu.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["lengan usaha", `${f((M.BEAM.len - x) * M.BEAM.cm)} cm`], ["lengan beban", `${f(x * M.BEAM.cm)} cm`]]; } },
  skull: { text: "Kepala: beratnya adalah beban (hipotetis).", facts: () => [['mass', `${M.NECK.kg} kg`], ['weight', `${f(M.NECK_W, 1)} N`]] },
  cervical: { text: "Sendi atlanto-oksipital, antara tengkorak dan atlas: titik tumpu.", facts: () => [['class', 'first']] },
  extensors: { text: "Otot ekstensor leher memberikan usaha.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ["lengan usaha", `${M.NECK.effort} cm`]] },
  neckforces: { text: "Usaha dan beban pada kepala.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ['load', `${f(M.NECK_W, 1)} N`]] },
  neckarms: { text: "Lengan tuas pada kepala.", facts: () => [["lengan usaha", `${M.NECK.effort} cm`], ["lengan beban", `${M.NECK.load} cm`], ['MA', f(M.NECK_MA)]] },
  calffoot: { text: "Kaki sebagai tuas, berputar pada bantalan kaki depan.", facts: () => [["lengan beban", `${M.CALF.load} cm`], ['class', 'second']] },
  calfmuscle: { text: "Gastroknemius dan soleus, menarik melalui tendon Achilles.", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ["lengan usaha", `${M.CALF.effort} cm`]] },
  calfforces: { text: "Usaha dan beban pada calf raise satu kaki (hipotetis).", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ['load', `${f(M.CALF_W)} N`]] },
  calfarms: { text: "Lengan tuas pada kaki.", facts: () => [["lengan usaha", `${M.CALF.effort} cm`], ["lengan beban", `${M.CALF.load} cm`], ['MA', f(M.CALF_MA, 2)]] },
  upperarm: { text: "Lengan atas, dan siku: titik tumpu.", facts: s => [["sudut siku", `${Math.round(M.curlAt(M.U(s, 'curl')))}°`]] },
  forearm: { text: "Lengan bawah: tuasnya.", facts: () => [["lengan beban", `${M.CURL.load} cm`]] },
  dumbbell: { text: "Dumbbell: bebannya (hipotetis).", facts: () => [['mass', `${M.CURL.kg} kg`], ['weight', `${f(M.CURL_W, 1)} N`]] },
  biceps: { text: "Biseps brakii: usaha, melekat dekat siku.", facts: () => [["lengan usaha", `${M.CURL.effort} cm`], ['effort', `${f(M.CURL_E)} N`]] },
  curlforces: { text: "Usaha dan beban dengan lengan bawah mendatar.", facts: () => [['effort', `${f(M.CURL_E)} N`], ['load', `${f(M.CURL_W, 1)} N`], ['MA', f(M.CURL_MA, 3)]] },
  paths: { text: "Busur yang digambar oleh tangan dan oleh titik perlekatan bisep.", facts: () => [["tangan ÷ insersi", `${f(M.CURL_SPEED, 2)} ×`]] },
};
