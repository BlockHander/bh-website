// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const ty = k => M.TYPES.find(t => t.key === k);
const lv = k => M.LEVELS.find(l => l.key === k);
const src = k => M.SOURCES.find(x => x.key === k);
const step = s => M.STEPS[M.stepAt(M.U(s, 'crossbridge'))].say;
const len = s => M.lenAt(M.U(s, 'sarcomere'));

export const PAGES = [
  {
    kicker: "Bab 3", title: "Otot dan gerak", sub: "tiga jenis otot; bagaimana otot berkontraksi dan menggerakkan tulang",
    body: `
      <p class="lede">Setiap gerakan tubuh, dari detak jantung sampai lari cepat sampai makanan bergerak di usus, adalah jaringan otot yang memendek. Ada tiga jenis, dibangun secara berbeda untuk tugas yang berbeda.</p>
      ${tbl(['muscle', 'cells', 'control', 'found'], M.TYPES.map(t => [t.name, t.cells, t.control, t.where]))}
      <p>Otot <b>bergaris</b> (rangka dan jantung) tampak berstrip di bawah mikroskop karena protein kontraktilnya tersusun dalam satuan yang berulang. Otot <b>polos</b> memiliki protein yang sama tetapi tersusun kurang teratur, sehingga tidak bergaris; otot ini berkontraksi lebih lambat dan bisa mempertahankan kontraksi untuk waktu lama.</p>
      <p>Sel otot jantung dihubungkan ujung ke ujung oleh <b>cakram interkalar</b>, yang meneruskan sinyal listrik langsung dari sel ke sel, sehingga jantung berkontraksi sebagai satu kesatuan. Otot polos di usus berkontraksi dalam gelombang secara mandiri.</p>
      <p>Tubuh memiliki lebih dari ${M.MUSCLES} otot rangka. Selain menggerakkan rangka, otot ini menjaga postur, menjaga lubang tubuh (sfingter), dan menghasilkan sebagian besar kalor tubuh: menggigil adalah otot rangka yang berkontraksi untuk menghangatkan tubuh.</p>`,
    cam: { target: [ST.types, 2.0, 0], az: -10, el: 20, dist: 64 }, lit: 'skeletal', look: {}, scene: 'types',
    fig: "Tiga jenis otot",
  },
  {
    kicker: '3.1', title: "Di dalam otot rangka", sub: "otot, fasikulus, serabut, miofibril, sarkomer",
    body: `
      <p class="lede">Otot rangka adalah berkas di dalam berkas, masing-masing dibungkus lapisan jaringan ikatnya sendiri, sampai ke filamen protein yang melakukan penarikan.</p>
      ${tbl(['level', "apa itu"], M.LEVELS.map(l => [l.name, l.is]))}
      <p>Pembungkus jaringan ikat (endomisium di sekeliling setiap serabut, perimisium di sekeliling setiap fasikulus, epimisium di sekeliling seluruh otot) menyatu di ujungnya menjadi <b>tendon</b>, yang menghubungkan otot dengan tulang. Otot menarik tendonnya; otot tidak pernah bisa mendorong.</p>
      <p><b>Serabut otot</b> adalah satu sel yang sangat panjang, terbentuk ketika banyak sel embrio melebur, itulah sebabnya ia punya banyak inti. Membran selnya adalah <b>sarkolema</b>; lipatannya, yaitu <b>tubulus T</b>, membawa sinyal listrik jauh ke dalam serabut. Membungkus setiap miofibril adalah <b>retikulum sarkoplasma</b>, tempat penyimpanan ion kalsium.</p>
      <p>Setiap <b>miofibril</b> adalah rantai <b>sarkomer</b>, ujung ke ujung. Sarkomer adalah tempat kontraksi terjadi, dan halaman berikutnya membukanya.</p>`,
    cam: { target: [ST.hierarchy, 2.2, 0], az: -10, el: 16, dist: 84 }, lit: 'fiber', look: {}, scene: 'hierarchy',
    fig: "Dari otot ke sarkomer",
  },
  {
    kicker: '3.2', title: "Filamen geser", sub: "aktin, miosin, dan pita-pita sarkomer",
    body: `
      <p class="lede">Sarkomer memendek tanpa ada filamennya yang menjadi lebih pendek. Filamen tipis menggeser melewati filamen tebal, menarik ujung-ujung sarkomer saling mendekat.</p>
      <ul>
        <li><b>Filamen tipis</b> (merah) sebagian besar adalah <b>aktin</b>, terikat pada <b>cakram Z</b> di setiap ujung sarkomer.</li>
        <li><b>Filamen tebal</b> (biru) adalah <b>miosin</b>, ditahan di tengah oleh <b>garis M</b>. Setiap molekul miosin memiliki kepala yang bisa menggenggam aktin.</li>
      </ul>
      <p>Tumpang tindih itulah yang membuat garis-garis. <b>Pita A</b> adalah panjang filamen tebal; <b>pita I</b>, di kedua sisi cakram Z, hanya berisi filamen tipis; <b>zona H</b>, di tengah pita A, hanya berisi filamen tebal.</p>
      <p>Pada gambar, saat kepala miosin menarik filamen tipis ke arah garis M, cakram Z bergerak saling mendekat. Perhatikan pita-pitanya: <b>pita A tetap sama panjang</b> (filamen tebal tidak berubah), sedangkan <b>pita I dan zona H menyusut</b>, zona H sampai hilang pada kontraksi penuh. Pengamatan yang dibuat pada 1954 itu adalah bukti bagi model filamen geser.</p>
      <p>Setiap sarkomer di sepanjang setiap miofibril memendek sekaligus, sehingga seluruh serabut memendek.</p>`,
    cam: { target: [ST.sarcomere, 3.6, 0], az: -8, el: 10, dist: 38 }, lit: 'thin', look: {}, scene: 'sarcomere',
    fig: "Sarkomer yang memendek",
  },
  {
    kicker: '3.2', title: "Dari saraf ke jembatan silang", sub: "sambungan neuromuskular, kalsium, dan siklus jembatan silang",
    body: `
      <p class="lede">Otot rangka berkontraksi hanya ketika neuron motorik memerintahkannya, dan perintah itu harus diubah menjadi peristiwa kimia pada filamen.</p>
      <ol>
        <li>Pada <b>sambungan neuromuskular</b>, neuron motorik melepaskan <b>asetilkolin (ACh)</b>, yang berikatan dengan reseptor pada sarkolema.</li>
        <li>Itu memulai potensial aksi pada serabut otot, yang merambat sepanjang sarkolema dan menuruni tubulus T.</li>
        <li>Retikulum sarkoplasma melepaskan <b>ion kalsium (Ca²⁺)</b> di antara filamen.</li>
        <li>Kalsium berikatan dengan <b>troponin</b>, yang menggeser <b>tropomiosin</b> dari tempat pengikatan pada aktin.</li>
        <li>Kepala miosin berikatan dengan aktin dan menarik, dalam siklus yang dijalankan gambar.</li>
      </ol>
      ${tbl(["siklus jembatan silang", ''], M.STEPS.map((x, i) => [`${i + 1}`, x.say]))}
      <p>ATP diperlukan untuk <i>melepas</i> kepala, bukan hanya untuk menggerakkannya. Setelah kematian, ATP habis dan kepala tetap terkunci pada aktin: kekakuan <b>rigor mortis</b>.</p>
      <p>Kontraksi berakhir ketika saraf berhenti mengirim sinyal: asetilkolinesterase memecah ACh, kalsium dipompa kembali ke retikulum sarkoplasma (yang juga memakai ATP), dan tropomiosin menutup kembali tempat-tempat itu.</p>`,
    cam: { target: [ST.crossbridge, 3.0, 0], az: -8, el: 8, dist: 46 }, lit: 'myosin', look: {}, scene: 'crossbridge',
    fig: "Siklus jembatan silang",
  },
  {
    kicker: '3.3', title: "Kedutan, sumasi, dan tetanus", sub: "bagaimana otot mengatur gayanya; unit motorik",
    body: `
      <p class="lede">Satu potensial aksi pada sebuah serabut menghasilkan satu <b>kedutan</b> (twitch): tarikan singkat yang naik lalu turun dalam sepersekian detik. Gerakan yang halus dan kuat berasal dari tumpukan kedutan dan dari penggunaan lebih banyak serabut.</p>
      <p>Gambar menunjukkan jejak ilustratif ketegangan otot selama satu detik, saat rangsangan (biru) datang makin cepat:</p>
      <ul>
        <li><b>Kedutan tunggal</b>: masing-masing punya <b>periode laten</b> yang singkat (langkah-langkah pada halaman sebelumnya), <b>fase kontraksi</b>, dan <b>fase relaksasi</b>. Rangsangan yang berjauhan menghasilkan kedutan yang terpisah.</li>
        <li><b>Sumasi gelombang</b>: rangsangan kedua sebelum serabut sempat relaks menambah rangsangan pertama, sehingga ketegangan naik lebih tinggi karena kalsium belum dibersihkan.</li>
        <li><b>Tetanus</b>: rangsangan begitu cepat sehingga serabut tidak pernah relaks; ketegangan naik ke puncak yang halus dan stabil. Hampir semua gerakan sadar adalah tetanus singkat.</li>
      </ul>
      <p><b>Unit motorik</b> adalah satu neuron motorik beserta semua serabut yang dikendalikannya. Otot untuk gerakan halus (mata, jari) punya unit motorik kecil dengan beberapa serabut; otot postur yang besar punya unit berisi ratusan atau ribuan serabut. Untuk menarik lebih kuat, sistem saraf <b>merekrut</b> lebih banyak unit motorik yang lebih besar.</p>
      <p>Bahkan saat istirahat, beberapa unit selalu aktif, sehingga otot terasa sedikit kencang: <b>tonus otot</b>.</p>`,
    cam: { target: [ST.twitch, 3.0, 0], az: -6, el: 6, dist: 52 }, lit: 'tension', look: {}, scene: 'twitch',
    fig: "Kedutan, sumasi, tetanus",
  },
  {
    kicker: '3.4', title: "Energi untuk kontraksi", sub: "kreatin fosfat, glikolisis, respirasi aerob; kelelahan",
    body: `
      <p class="lede">Otot yang bekerja memakai ATP dengan cepat, dan sebuah serabut hanya menyimpan cukup ATP untuk beberapa detik. Otot terus bekerja dengan berganti di antara tiga cara membuat ATP baru.</p>
      ${tbl(['source', 'lasts'], M.SOURCES.map(x => [x.name, x.lasts]))}
      <ul>
        <li><b>Kreatin fosfat</b> menyerahkan fosfatnya langsung ke ADP: pengisian ulang tercepat, habis dalam lari cepat yang singkat.</li>
        <li><b>Glikolisis anaerob</b> memecah glukosa tanpa oksigen, menghasilkan ${M.ATP_PER_GLUCOSE.anaerobic} ATP per glukosa dan <b>laktat</b> (asam laktat). Cepat, tetapi boros.</li>
        <li><b>Respirasi aerob</b> di dalam mitokondria memakai oksigen untuk membakar glukosa dan asam lemak sepenuhnya, menghasilkan sekitar ${M.ATP_PER_GLUCOSE.aerobic} ATP per glukosa. Lambat dimulai, tetapi memasok hampir semua energi untuk usaha yang lama.</li>
      </ul>
      <p>Gambar menunjukkan pola ilustratif selama dua menit kerja keras: setiap sumber mencapai puncak lalu digantikan oleh yang berikutnya. Setelah usaha selesai, tubuh terus bernapas berat untuk memulihkan oksigen dan kreatin fosfat serta membersihkan laktat (konsumsi oksigen berlebih setelah olahraga, dulu disebut utang oksigen).</p>
      <p>Serabut berbeda-beda. Serabut <b>oksidatif lambat</b> (merah, karena mioglobin dan banyak kapiler) bekerja secara aerob dan tahan lelah: postur tubuh, lari jarak jauh. Serabut <b>glikolitik cepat</b> (pucat) berkontraksi kuat dan cepat tetapi cepat lelah: lari cepat, angkat beban.</p>`,
    cam: { target: [ST.energy, 2.4, 0], az: -6, el: 6, dist: 52 }, lit: 'cp', look: {}, scene: 'energy',
    fig: "Dari mana ATP berasal",
  },
  {
    kicker: '3.5', title: "Otot menggerakkan tulang", sub: "tuas, origo dan insersi, antagonis",
    body: `
      <p class="lede">Otot menggerakkan tulang dengan menariknya melewati sebuah sendi. Tulang berperan sebagai tuas, dan sendi sebagai titik tumpunya.</p>
      <p>Setiap otot punya <b>origo</b>, yaitu perlekatannya pada tulang yang diam, dan <b>insersi</b> pada tulang yang bergerak. Otot biseps brakii berorigo pada skapula dan berinsersi pada radius tepat di bawah siku.</p>
      ${tbl(['lever', 'arrangement', 'example'], M.LEVERS.map(l => [l.cls, l.order, l.ex]))}
      <p>Lengan bawah pada gambar adalah <b>tuas jenis ketiga</b>: gaya usaha (biseps, merah) bekerja di antara titik tumpu (siku) dan beban (biru). Dengan angka hipotetis, biseps berinsersi ${M.ARM.effort} cm dari siku dan beban ${M.ARM.kg} kg dipegang pada jarak ${M.ARM.load} cm. Dengan menyeimbangkan momen gaya, usaha × ${M.ARM.effort} = beban × ${M.ARM.load}, sehingga biseps harus menarik dengan gaya ${M.ARM.load / M.ARM.effort} kali berat beban: ${Math.round(M.LOAD_N)} N × ${M.ARM.load / M.ARM.effort} = ${Math.round(M.EFFORT_N)} N, dengan lengan mendatar.</p>
      <p>Itu adalah kerugian mekanik (${M.ARM.effort}/${M.ARM.load} = ${M.MA}), tetapi ia memberi kecepatan dan jangkauan: otot yang memendek sedikit saja mengayunkan tangan jauh.</p>
      <p>Otot bekerja berpasangan yang saling berlawanan. Otot yang melakukan suatu gerakan adalah <b>agonis</b> (penggerak utama); otot yang melakukan gerakan sebaliknya adalah <b>antagonis</b>, dan ia relaks. Saat menekuk siku, biseps adalah agonis dan triseps adalah antagonis; saat meluruskannya, peran keduanya bertukar. <b>Otot sinergis</b> membantu agonis.</p>`,
    cam: { target: [ST.lever + 1, 5.4, 0], az: -6, el: 6, dist: 34 }, lit: 'biceps', look: {}, scene: 'lever',
    fig: "Lengan bawah sebagai tuas",
  },
];

const tissue = k => ({ text: `Otot ${ty(k).name}: ${ty(k).cells}.`, facts: () => [['control', ty(k).control], ['found', ty(k).where]] });
const level = k => ({ text: `${lv(k).name}: ${lv(k).is}.`, facts: s => [["menyala sekarang", M.LEVELS[M.cycle(s, 'hierarchy', M.LEVELS.length).k].name]] });
const source = k => ({ text: `${src(k).name}: berlangsung ${src(k).lasts}.`, facts: s => { const t = M.SPAN * M.U(s, 'energy'); return [['time', `${Math.round(t)} s`], ["bagian saat ini", `${Math.round(100 * src(k).f(t))}% dari puncak`]]; } });
export const PLATES = {
  skeletal: tissue('skeletal'), cardiac: tissue('cardiac'), smooth: tissue('smooth'),
  muscle: level('muscle'), fascicle: level('fascicle'), fiber: level('fiber'), myofibril: level('myofibril'), sarcomere: level('sarcomere'),
  zdisc: { text: "Cakram Z: batas sarkomer. Keduanya bergerak mendekat saat sarkomer memendek.", facts: s => [['sarcomere', `${len(s).toFixed(2)} (satuan ilustratif)`]] },
  thick: { text: "Filamen tebal: miosin, ditahan di tempatnya oleh garis M. Panjangnya adalah pita A, yang tidak pernah berubah.", facts: () => [["Pita A", `${M.SARC.thick} (satuan ilustratif)`]] },
  thin: { text: "Filamen tipis: aktin, terikat pada cakram Z, bergeser menuju garis M.", facts: s => { const b = M.bands(len(s)); return [["Pita I", b.I.toFixed(2)], ["Zona H", b.H.toFixed(2)]]; } },
  actin: { text: "Filamen tipis: manik-manik aktin dengan tempat pengikatan untuk miosin.", facts: s => [['now', step(s)]] },
  tropomyosin: { text: "Tropomiosin menutupi tempat pengikatan; troponin, yang terikat padanya, menggesernya saat kalsium terikat.", facts: () => [["digeser sebesar", "Ca²⁺ berikatan dengan troponin"]] },
  myosin: { text: "Kepala miosin pada filamen tebal: ia mengikat aktin, berputar, melepas, lalu bersiap lagi.", facts: s => [['now', step(s)]] },
  ions: { text: "Ion kalsium dari retikulum sarkoplasma memulai siklus; ATP membuat setiap kepala melepas dan bersiap lagi.", facts: () => [["tanpa ATP", "kepala tetap terikat: rigor"]] },
  tension: { text: "Ketegangan pada otot (ilustratif): kedutan, lalu sumasi, lalu tetanus.", facts: s => { const t = M.U(s, 'twitch'); return [['time', `${t.toFixed(2)} s`], ['now', M.phaseAt(t)]]; } },
  stimuli: { text: "Setiap tanda adalah satu potensial aksi yang tiba di otot.", facts: () => [['stimuli', `${M.STIM.length} dalam satu detik`]] },
  atp: source('atp'), cp: source('cp'), glyco: source('glyco'), aero: source('aero'),
  now: { text: "Sudah berapa lama usaha berlangsung.", facts: s => [['time', `${Math.round(M.SPAN * M.U(s, 'energy'))} s`]] },
  humerus: { text: "Lengan atas, tempat biseps berorigo (pada skapula, di atas).", facts: () => [['bone', 'humerus']] },
  fulcrum: { text: "Siku: titik tumpu tempat lengan bawah berputar.", facts: () => [['joint', 'hinge']] },
  forearm: { text: "Lengan bawah: tuas jenis ketiga.", facts: () => [["lengan usaha", `${M.ARM.effort} cm`], ["lengan beban", `${M.ARM.load} cm`], ["keuntungan mekanik", `${M.MA}`]] },
  load: { text: `Beban ${M.ARM.kg} kg yang dipegang di tangan (hipotetis).`, facts: () => [['weight', `${Math.round(M.LOAD_N)} N`]] },
  biceps: { text: "Biseps brakii, agonis untuk fleksi siku. Insersinya dekat dengan titik tumpu, sehingga ia menarik jauh lebih kuat daripada berat beban.", facts: () => [["usaha yang dibutuhkan", `${Math.round(M.EFFORT_N)} N, lengan mendatar`], ['antagonist', "triseps brakii"]] },
};
