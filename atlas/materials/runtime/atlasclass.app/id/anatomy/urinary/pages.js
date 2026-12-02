// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const og = k => M.ORGANS.find(o => o.key === k);
const pt = k => M.PARTS.find(p => p.key === k);
const rs = k => M.RAAS.find(r => r.key === k);
const ogNow = s => M.ORGANS[M.cycle(s, 'organs', M.ORGANS.length).k];
const ptNow = s => M.PARTS[M.cycle(s, 'nephron', M.PARTS.length).k];
const rsNow = s => M.RAAS[M.cycle(s, 'raas', M.RAAS.length).k];

export const PAGES = [
  {
    kicker: "Bab 9", title: "Ginjal dan keseimbangan cairan", sub: "filtrasi, reabsorpsi, urine, dan hormon yang menjaga volume darah dan pH tetap stabil",
    body: `
      <p class="lede">Ginjal membersihkan darah. Ginjal menyaring sekitar ${M.FILT_L} liter cairan per hari dari darah, mengambil kembali hampir semuanya, dan melepaskan satu atau dua liter urine yang membawa apa yang tidak diinginkan tubuh.</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>Membuat urine adalah cara ginjal melakukan jauh lebih banyak daripada sekadar membuang limbah. Ginjal:</p>
      <ul>${M.JOBS.map(j => `<li>${j};</li>`).join('')}</ul>
      <p>Gambar menyalakan setiap organ sistem kemih secara bergantian. Ginjal terletak tinggi di bagian belakang perut, di belakang peritoneum, sebagian dilindungi oleh tulang rusuk bagian bawah.</p>`,
    cam: { target: [ST.organs, 5.6, 0], az: -10, el: 6, dist: 20 }, lit: 'kidneys', look: {}, scene: 'organs',
    fig: "Sistem kemih",
  },
  {
    kicker: '9.1', title: "Nefron", sub: "unit kerja ginjal",
    body: `
      <p class="lede">Setiap ginjal memiliki sekitar sejuta <b>nefron</b>. Masing-masing menyaring sedikit darah dan mengubah filtratnya menjadi urine.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>Ginjal punya <b>korteks</b> di bagian luar, tempat glomerulus dan tubulus kontortus berada, dan <b>medula</b> di bagian dalam, tempat lengkung dan duktus koligens menukik. Banyak nefron mengalir ke setiap duktus koligens; duktus-duktus itu bermuara ke pelvis ginjal lalu ke ureter.</p>
      <p>Setiap bagian tubulus dibungkus kapilernya sendiri, yaitu <b>kapiler peritubulus</b>, sehingga apa pun yang diambil kembali oleh tubulus langsung masuk ke darah. Gambar menyalakan setiap bagian secara bergantian saat filtrat mengalir.</p>`,
    cam: { target: [ST.nephron - 1, 4.6, 0], az: -6, el: 6, dist: 34 }, lit: 'glom', look: {}, scene: 'nephron',
    fig: "Satu nefron",
  },
  {
    kicker: '9.2', title: "Filtrasi", sub: "glomerulus dan laju filtrasi glomerulus",
    body: `
      <p class="lede">Pembuatan urine dimulai dengan saringan kasar. Tekanan darah di glomerulus mendorong air dan zat terlarut kecil keluar dari kapiler ke dalam kapsul.</p>
      ${tbl(["di dalam darah", "masuk ke filtrat?"], M.FILTERED)}
      <p>Tekanan glomerulus tinggi karena arteriol yang membawa darah masuk (<b>aferen</b>) lebih lebar daripada arteriol yang membawanya keluar (<b>eferen</b>). Gambar menunjukkan molekul kecil masuk ke kapsul sementara sel dan protein tetap berada di kapiler; protein dalam urine adalah tanda kerusakan glomerulus.</p>
      <p><b>Laju filtrasi glomerulus</b> (GFR) adalah volume filtrat yang dibuat oleh kedua ginjal per menit: sekitar ${M.GFR.men} mL/min pada laki-laki dan ${M.GFR.women} pada perempuan. Per hari:</p>
      <p class="eq">${M.GFR.men} mL/min × ${M.MIN_DAY} min/day = ${M.GFR.men * M.MIN_DAY} mL ≈ ${M.FILT_L} L/day</p>
      <p>Itu berkali-kali lipat volume seluruh plasma tubuh, disaring berulang kali setiap hari. GFR yang menurun adalah ukuran utama gagal ginjal.</p>`,
    cam: { target: [ST.filter - 0.6, 5.4, 0], az: -8, el: 8, dist: 34 }, lit: 'glomF', look: {}, scene: 'filter',
    fig: "Penyaring",
  },
  {
    kicker: '9.3', title: "Reabsorpsi dan sekresi", sub: "mengambil kembali yang dibutuhkan tubuh",
    body: `
      <p class="lede">Filtrasi mengeluarkan yang berguna bersama yang tidak berguna. Tubulus kemudian mengambil kembali apa yang dibutuhkan tubuh (<b>reabsorpsi</b>) dan menambahkan beberapa zat yang ingin dibuang (<b>sekresi</b>).</p>
      <ul>
        <li>Sekitar ${M.REABS}% filtrat direabsorpsi, sehingga ${M.FILT_L} L filtrat menjadi sekitar ${M.URINE[0]}–${M.URINE[1]} L urine per hari.</li>
        <li><b>Tubulus kontortus proksimal</b> melakukan sebagian besar pekerjaan itu: sebagian besar air dan Na⁺, serta hampir semua glukosa dan asam amino, sering kali oleh transporter yang memindahkannya bersama Na⁺.</li>
        <li>Transporter punya laju maksimum. Saat glukosa darah sangat tinggi, seperti pada diabetes yang tidak diobati, lebih banyak glukosa tersaring daripada yang dapat diambil kembali, dan glukosa tumpah ke urine.</li>
        <li><b>Sekresi</b> memindahkan H⁺, K⁺, serta beberapa obat dan racun dari darah ke dalam tubulus.</li>
      </ul>
      <p>Gambar melacak bagian filtrat yang masih berada di tubulus pada setiap tahap (pecahan ilustratif) saat air dan zat terlarut kembali ke kapiler peritubulus.</p>`,
    cam: { target: [ST.reabs + 1.4, 4.4, 0], az: -6, el: 6, dist: 40 }, lit: 'reabsorbed', look: {}, scene: 'reabs',
    fig: "Mengambil kembali",
  },
  {
    kicker: '9.4', title: "ADH dan urine pekat", sub: "bagaimana ginjal menghemat air",
    body: `
      <p class="lede">Ginjal dapat membuat urine jauh lebih pekat daripada darah saat air kurang, atau sangat encer saat air berlebih. Keputusan akhir ada di duktus koligens.</p>
      <p>Lengkung nefron membuat medula di sekitar duktus koligens sangat asin, makin dalam makin asin. Apakah air meninggalkan duktus menuju jaringan asin itu bergantung pada <b>hormon antidiuretik (ADH)</b>, yang dibuat di hipotalamus dan dilepaskan dari hipofisis posterior:</p>
      <ul>
        <li><b>Dehidrasi:</b> darah menjadi lebih pekat; hipotalamus merasakannya dan melepaskan ADH. ADH membuat sel duktus koligens memasang <b>akuaporin</b>, kanal air; air mengalir keluar ke medula secara osmosis dan kembali ke darah. Urine sedikit dan pekat.</li>
        <li><b>Terhidrasi baik:</b> sedikit ADH, sedikit akuaporin; air tetap berada di duktus. Urine banyak dan encer.</li>
      </ul>
      <p>Gambar menampilkan keduanya bergantian. Alkohol menghambat pelepasan ADH, itulah sebabnya minum alkohol membuatmu lebih sering buang air kecil dan bisa membuatmu dehidrasi. Tubuh harus membuat setidaknya sekitar 500 mL urine per hari untuk membuang limbahnya.</p>`,
    cam: { target: [ST.adh, 5.0, 0], az: -6, el: 6, dist: 32 }, lit: 'aquaporins', look: {}, scene: 'adh',
    fig: "Kanal air",
  },
  {
    kicker: '9.5', title: "Hormon tekanan darah", sub: "renin, angiotensin, aldosteron, dan ANP",
    body: `
      <p class="lede">Ginjal menjaga tekanan darah tetap stabil selama berjam-jam dan berhari-hari dengan mengendalikan berapa banyak garam dan air yang ditahan tubuh. Alat utamanya adalah rantai hormon, yaitu <b>sistem renin–angiotensin–aldosteron</b>.</p>
      <ol>${M.RAAS.map(r => `<li><b>${r.name}:</b> ${r.say}.</li>`).join('')}</ol>
      <p>Gambar menelusuri lingkarannya. Lawannya adalah <b>peptida natriuretik atrium (ANP)</b>, yang dilepaskan oleh atrium jantung saat teregang berlebihan oleh volume darah yang terlalu banyak: ia menaikkan GFR dan menghambat aldosteron dan ADH, sehingga lebih banyak Na⁺ dan air keluar bersama urine dan tekanan turun.</p>
      <p>Banyak obat tekanan darah bekerja pada rantai ini: <b>penghambat ACE</b> menghambat pembuatan angiotensin II, dan <b>diuretik</b> membuat ginjal mengeluarkan lebih banyak garam dan air.</p>`,
    cam: { target: [ST.raas, 5.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ang2', look: {}, scene: 'raas',
    fig: "Lingkaran RAAS",
  },
  {
    kicker: '9.6', title: "Keseimbangan asam–basa", sub: "penyangga, paru-paru, dan ginjal",
    body: `
      <p class="lede">Metabolisme terus-menerus membuat asam, namun pH darah tetap berada di antara ${M.PH_RANGE[0]} dan ${M.PH_RANGE[1]}. Tiga pertahanan, dengan tiga kecepatan, menjaganya tetap di sana.</p>
      <ol>
        <li><b>Penyangga</b> (detik). Yang utama dalam darah adalah <b>penyangga bikarbonat</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Bikarbonat menyerap H⁺ yang ditambahkan; asam karbonat mengembalikan H⁺ saat darah menjadi basa.</li>
        <li><b>Paru-paru</b> (menit): bernapas lebih cepat membuang CO₂, sehingga asam berkurang; napas yang lebih lambat menahannya.</li>
        <li><b>Ginjal</b> (jam sampai hari): ginjal mensekresi H⁺ ke dalam urine serta mereabsorpsi dan membuat bikarbonat. Hanya ginjal yang benar-benar membuang asam nonvolatil dari tubuh.</li>
      </ol>
      <p>Pada pH normal, darah mengandung sekitar ${M.RATIO} bikarbonat untuk setiap asam karbonat. pH bergantung pada rasio itu (dengan pKa asam karbonat sebesar ${M.PKA}):</p>
      <p class="eq">pH = ${M.PKA} + log(HCO₃⁻ / H₂CO₃) = ${M.PKA} + log ${M.RATIO} ≈ ${M.phOf(M.RATIO).toFixed(2)}</p>
      <p>Gambar menambahkan asam, yang menghabiskan bikarbonat dan menurunkan rasio serta pH, lalu membiarkan paru-paru dan ginjal memulihkannya. Di bawah ${M.PH_RANGE[0]} disebut <b>asidosis</b>; di atas ${M.PH_RANGE[1]}, <b>alkalosis</b>. pH urine, sebaliknya, bisa berkisar dari 4.5 sampai 8.0 saat ginjal membuang asam atau basa.</p>`,
    cam: { target: [ST.ph, 4.4, 0], az: -6, el: 6, dist: 34 }, lit: 'bicarb', look: {}, scene: 'ph',
    fig: "Penyangga 20 : 1",
  },
];

const organ = k => ({ text: `${og(k).name}: ${og(k).does}.`, facts: s => [["menyala sekarang", ogNow(s).name]] });
const part = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["menyala sekarang", ptNow(s).name]] });
const step = k => ({ text: `${rs(k).name}: ${rs(k).say}.`, facts: s => [["menyala sekarang", rsNow(s).name]] });
export const PLATES = {
  bodyU: { text: "Tubuh, tembus pandang.", facts: () => [["urine per hari", `sekitar ${M.URINE[0]}–${M.URINE[1]} L`]] },
  kidneys: organ('kidneys'), ureters: organ('ureters'), bladder: organ('bladder'), urethra: organ('urethra'),
  regions: { text: "Korteks dan medula ginjal.", facts: () => [["nefron per ginjal", "sekitar satu juta"]] },
  glom: part('glom'), capsule: part('capsule'), pct: part('pct'), loop: part('loop'), dct: part('dct'), duct: part('duct'),
  filtrateN: { text: "Filtrat mengalir melalui nefron.", facts: () => [["dibuat per hari", `sekitar ${M.FILT_L} L`]] },
  capsuleF: { text: "Kapsul glomerulus.", facts: () => [['GFR', `sekitar ${M.GFR.men} mL/min (laki-laki), ${M.GFR.women} (perempuan)`]] },
  glomF: { text: "Glomerulus: kapiler di bawah tekanan tinggi.", facts: () => [["arteriol aferen", "lebih lebar daripada arteriol eferen"]] },
  passes: { text: "Apa yang disaring dan apa yang tertinggal.", facts: () => M.FILTERED },
  tubuleR: { text: "Tubulus, tempat filtrat menjadi urine.", facts: () => [['reabsorbed', `sekitar ${M.REABS}%`]] },
  peritub: { text: "Kapiler peritubulus.", facts: () => [['receive', "semuanya direabsorpsi"]] },
  reabsorbed: { text: "Air dan zat terlarut kembali ke darah.", facts: () => [['glucose', "hampir semuanya, di tubulus proksimal"]] },
  volumeR: { text: "Bagian filtrat yang masih berada di tubulus (ilustratif).", facts: () => M.SEGS.map(([n, f]) => [n, `${Math.round(f * 100)}%`]) },
  medullaU: { text: "Medula, makin dalam makin asin.", facts: () => [["dibuat asin oleh", "lengkung nefron"]] },
  ductA: { text: "Duktus koligens.", facts: s => [["ADH saat ini", M.adhAt(M.U(s, 'adh')) > 0.5 ? 'high' : 'low']] },
  aquaporins: { text: "Akuaporin, dipasang oleh ADH.", facts: () => [['let', "air meninggalkan duktus secara osmosis"]] },
  waterA: { text: "Air meninggalkan duktus.", facts: () => [["kembali ke", "darah"]] },
  urineA: { text: "Urine keluar dari duktus koligens.", facts: s => [['now', M.adhAt(M.U(s, 'adh')) > 0.5 ? "volume kecil, pekat" : "volume besar, encer"]] },
  lowbp: step('lowbp'), renin: step('renin'), ace: step('ace'), ang2: step('ang2'), aldo: step('aldo'), upbp: step('upbp'),
  raasArrows: { text: "Lingkaran renin–angiotensin–aldosteron.", facts: () => [["dilawan oleh", "ANP dari jantung"]] },
  bicarb: { text: "Bikarbonat, basa dari penyangga.", facts: () => [["rasio normal", `${M.RATIO} : 1`]] },
  carbonic: { text: "Asam karbonat, asam dari penyangga.", facts: () => [["dibuat dari", "CO₂ dan air (karbonat anhidrase)"]] },
  phScale: { text: "pH darah.", facts: s => [['now', M.phOf(M.ratioAt(M.U(s, 'ph'))).toFixed(2)], ['normal', `${M.PH_RANGE[0]}–${M.PH_RANGE[1]}`]] },
};
