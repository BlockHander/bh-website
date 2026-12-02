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
    kicker: "Bab 9", title: "Buah pinggang dan keseimbangan bendalir", sub: "penurasan, penyerapan semula, air kencing, dan hormon yang mengekalkan isi padu dan pH darah yang stabil",
    body: `
      <p class="lede">Buah pinggang membersihkan darah. Ia menapis kira-kira ${M.FILT_L} liter bendalir sehari daripadanya, mengambil semula hampir semuanya, dan melepaskan seliter atau dua liter air kencing yang membawa apa yang tidak diperlukan badan.</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>Menghasilkan air kencing ialah cara buah pinggang melakukan lebih banyak daripada sekadar membuang bahan buangan. Ia:</p>
      <ul>${M.JOBS.map(j => `<li>${j};</li>`).join('')}</ul>
      <p>Rajah menyalakan setiap organ sistem kencing satu demi satu. Buah pinggang terletak tinggi di belakang abdomen, di belakang peritoneum, sebahagiannya dilindungi oleh rusuk bawah.</p>`,
    cam: { target: [ST.organs, 5.6, 0], az: -10, el: 6, dist: 20 }, lit: 'kidneys', look: {}, scene: 'organs',
    fig: "Sistem kencing",
  },
  {
    kicker: '9.1', title: "Nefron", sub: "unit kerja buah pinggang",
    body: `
      <p class="lede">Setiap buah pinggang mempunyai kira-kira sejuta <b>nefron</b>. Setiap satu menapis sedikit darah dan menukar filtrat menjadi air kencing.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>Buah pinggang mempunyai <b>korteks</b> di luar, tempat glomerulus dan tubul berlingkar terletak, dan <b>medula</b> di dalam, tempat sengkang dan duktus pengumpul menjunam. Banyak nefron mengalir ke setiap duktus pengumpul; duktus itu mengalir ke pelvis renal dan kemudian ureter.</p>
      <p>Setiap bahagian tubul dibalut oleh kapilarinya sendiri, iaitu <b>kapilari peritubul</b>, jadi apa sahaja yang diambil semula oleh tubul terus masuk ke dalam darah. Rajah menyalakan setiap bahagian satu demi satu apabila filtrat mengalir melaluinya.</p>`,
    cam: { target: [ST.nephron - 1, 4.6, 0], az: -6, el: 6, dist: 34 }, lit: 'glom', look: {}, scene: 'nephron',
    fig: "Satu nefron",
  },
  {
    kicker: '9.2', title: "Penurasan", sub: "glomerulus dan kadar penurasan glomerulus",
    body: `
      <p class="lede">Penghasilan air kencing bermula dengan penapis kasar. Tekanan darah dalam glomerulus menolak air dan bahan larut kecil keluar dari kapilari ke dalam kapsul.</p>
      ${tbl(["dalam darah", "ke dalam filtrat?"], M.FILTERED)}
      <p>Tekanan glomerulus tinggi kerana arteriol yang membawa darah masuk (<b>aferen</b>) lebih lebar daripada yang membawanya keluar (<b>eferen</b>). Rajah menunjukkan molekul kecil melepasi ke dalam kapsul manakala sel dan protein kekal dalam kapilari; protein dalam air kencing ialah tanda kerosakan glomerulus.</p>
      <p><b>Kadar penurasan glomerulus</b> (GFR) ialah isi padu filtrat yang dihasilkan oleh kedua-dua buah pinggang seminit: kira-kira ${M.GFR.men} mL/min pada lelaki dan ${M.GFR.women} pada wanita. Sehari:</p>
      <p class="eq">${M.GFR.men} mL/min × ${M.MIN_DAY} min/hari = ${M.GFR.men * M.MIN_DAY} mL ≈ ${M.FILT_L} L/hari</p>
      <p>Itu berkali-kali ganda isi padu plasma seluruh badan, ditapis berulang kali setiap hari. GFR yang menurun ialah ukuran utama kegagalan buah pinggang.</p>`,
    cam: { target: [ST.filter - 0.6, 5.4, 0], az: -8, el: 8, dist: 34 }, lit: 'glomF', look: {}, scene: 'filter',
    fig: "Penapis",
  },
  {
    kicker: '9.3', title: "Penyerapan semula dan rembesan", sub: "mengambil semula apa yang diperlukan badan",
    body: `
      <p class="lede">Penurasan mengeluarkan yang berguna bersama yang tidak berguna. Tubul kemudian mengambil semula apa yang diperlukan badan (<b>penyerapan semula</b>) dan menambah beberapa bahan yang mahu dibuang (<b>rembesan</b>).</p>
      <ul>
        <li>Kira-kira ${M.REABS}% filtrat diserap semula, jadi ${M.FILT_L} L filtrat menjadi kira-kira ${M.URINE[0]}–${M.URINE[1]} L air kencing sehari.</li>
        <li><b>Tubul berlingkar proksimal</b> melakukan kebanyakannya: kebanyakan air dan Na⁺, serta hampir semua glukosa dan asid amino, selalunya melalui pengangkut yang menggerakkannya bersama Na⁺.</li>
        <li>Pengangkut mempunyai kadar maksimum. Apabila glukosa darah sangat tinggi, seperti dalam diabetes yang tidak dirawat, lebih banyak ditapis daripada yang boleh diambil semula, dan glukosa tumpah ke dalam air kencing.</li>
        <li><b>Rembesan</b> memindahkan H⁺, K⁺, dan beberapa ubat serta toksin daripada darah ke dalam tubul.</li>
      </ul>
      <p>Rajah menjejaki bahagian filtrat yang masih ada dalam tubul pada setiap peringkat (pecahan ilustrasi) apabila air dan bahan larut kembali ke kapilari peritubul.</p>`,
    cam: { target: [ST.reabs + 1.4, 4.4, 0], az: -6, el: 6, dist: 40 }, lit: 'reabsorbed', look: {}, scene: 'reabs',
    fig: "Mengambilnya semula",
  },
  {
    kicker: '9.4', title: "ADH dan air kencing pekat", sub: "bagaimana buah pinggang menjimatkan air",
    body: `
      <p class="lede">Buah pinggang boleh menghasilkan air kencing yang jauh lebih pekat daripada darah apabila air kurang, atau sangat cair apabila air berlebihan. Keputusan akhir dibuat di duktus pengumpul.</p>
      <p>Sengkang nefron menjadikan medula di sekeliling duktus pengumpul sangat masin, lebih masin semakin dalam. Sama ada air keluar dari duktus ke tisu masin itu bergantung pada <b>hormon antidiuretik (ADH)</b>, yang dihasilkan dalam hipotalamus dan dibebaskan daripada pituitari posterior:</p>
      <ul>
        <li><b>Kekurangan air:</b> darah menjadi lebih pekat; hipotalamus mengesannya dan membebaskan ADH. ADH menyebabkan sel duktus pengumpul memasukkan <b>akuaporin</b>, saluran air; air mengalir keluar ke medula melalui osmosis dan kembali ke dalam darah. Air kencing sedikit isi padunya dan pekat.</li>
        <li><b>Terhidrat dengan baik:</b> sedikit ADH, sedikit akuaporin; air kekal dalam duktus. Air kencing banyak dan cair.</li>
      </ul>
      <p>Rajah menukar-ganti kedua-duanya. Alkohol menghalang pembebasan ADH, sebab itulah minum menyebabkan anda kerap kencing dan boleh menyebabkan dehidrasi. Badan mesti menghasilkan sekurang-kurangnya kira-kira 500 mL air kencing sehari untuk membuang bahan buangannya.</p>`,
    cam: { target: [ST.adh, 5.0, 0], az: -6, el: 6, dist: 32 }, lit: 'aquaporins', look: {}, scene: 'adh',
    fig: "Saluran air",
  },
  {
    kicker: '9.5', title: "Hormon tekanan darah", sub: "renin, angiotensin, aldosteron, dan ANP",
    body: `
      <p class="lede">Buah pinggang mengekalkan tekanan darah yang stabil selama berjam-jam dan berhari-hari dengan mengawal berapa banyak garam dan air yang disimpan badan. Alat utamanya ialah rantai hormon, iaitu <b>sistem renin–angiotensin–aldosteron</b>.</p>
      <ol>${M.RAAS.map(r => `<li><b>${r.name}:</b> ${r.say}.</li>`).join('')}</ol>
      <p>Rajah menelusuri gelung itu. Lawannya ialah <b>peptida natriuretik atrium (ANP)</b>, yang dibebaskan oleh atrium jantung apabila terlalu diregang oleh isi padu darah yang berlebihan: ia meningkatkan GFR dan menghalang aldosteron dan ADH, jadi lebih banyak Na⁺ dan air keluar dalam air kencing dan tekanan jatuh.</p>
      <p>Banyak ubat tekanan darah bertindak pada rantai ini: <b>perencat ACE</b> menghalang penghasilan angiotensin II, dan <b>diuretik</b> menyebabkan buah pinggang mengeluarkan lebih banyak garam dan air.</p>`,
    cam: { target: [ST.raas, 5.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ang2', look: {}, scene: 'raas',
    fig: "Gelung RAAS",
  },
  {
    kicker: '9.6', title: "Keseimbangan asid–bes", sub: "penimbal, paru-paru dan buah pinggang",
    body: `
      <p class="lede">Metabolisme sentiasa menghasilkan asid, namun pH darah kekal antara ${M.PH_RANGE[0]} dan ${M.PH_RANGE[1]}. Tiga pertahanan, pada tiga kelajuan, mengekalkannya di situ.</p>
      <ol>
        <li><b>Penimbal</b> (saat). Yang utama dalam darah ialah <b>penimbal bikarbonat</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Bikarbonat menyerap H⁺ yang ditambah; asid karbonik memberi H⁺ semula apabila darah menjadi beralkali.</li>
        <li><b>Paru-paru</b> (minit): bernafas lebih laju menghembus keluar CO₂, membuang asid; pernafasan yang lebih perlahan menyimpannya.</li>
        <li><b>Buah pinggang</b> (jam hingga hari): ia merembeskan H⁺ ke dalam air kencing dan menyerap semula serta menghasilkan bikarbonat. Hanya buah pinggang yang benar-benar membuang asid tak meruap daripada badan.</li>
      </ol>
      <p>Pada pH biasa, darah mengandungi kira-kira ${M.RATIO} bikarbonat bagi setiap asid karbonik. pH bergantung pada nisbah itu (dengan pKa asid karbonik ialah ${M.PKA}):</p>
      <p class="eq">pH = ${M.PKA} + log(HCO₃⁻ / H₂CO₃) = ${M.PKA} + log ${M.RATIO} ≈ ${M.phOf(M.RATIO).toFixed(2)}</p>
      <p>Rajah menambah asid, yang menggunakan bikarbonat dan menurunkan nisbah dan pH, kemudian membiarkan paru-paru dan buah pinggang memulihkannya. Di bawah ${M.PH_RANGE[0]} ialah <b>asidosis</b>; di atas ${M.PH_RANGE[1]}, <b>alkalosis</b>. pH air kencing pula boleh berjulat dari 4.5 hingga 8.0 apabila buah pinggang membuang asid atau bes.</p>`,
    cam: { target: [ST.ph, 4.4, 0], az: -6, el: 6, dist: 34 }, lit: 'bicarb', look: {}, scene: 'ph',
    fig: "Penimbal 20 : 1",
  },
];

const organ = k => ({ text: `${og(k).name}: ${og(k).does}.`, facts: s => [["diterangi sekarang", ogNow(s).name]] });
const part = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["diterangi sekarang", ptNow(s).name]] });
const step = k => ({ text: `${rs(k).name}: ${rs(k).say}.`, facts: s => [["diterangi sekarang", rsNow(s).name]] });
export const PLATES = {
  bodyU: { text: "Badan, lutsinar.", facts: () => [["air kencing sehari", `kira-kira ${M.URINE[0]}–${M.URINE[1]} L`]] },
  kidneys: organ('kidneys'), ureters: organ('ureters'), bladder: organ('bladder'), urethra: organ('urethra'),
  regions: { text: "Korteks dan medula buah pinggang.", facts: () => [["nefron setiap buah pinggang", "kira-kira sejuta"]] },
  glom: part('glom'), capsule: part('capsule'), pct: part('pct'), loop: part('loop'), dct: part('dct'), duct: part('duct'),
  filtrateN: { text: "Filtrat mengalir melalui nefron.", facts: () => [["dihasilkan sehari", `kira-kira ${M.FILT_L} L`]] },
  capsuleF: { text: "Kapsul glomerulus.", facts: () => [['GFR', `kira-kira ${M.GFR.men} mL/min (lelaki), ${M.GFR.women} (wanita)`]] },
  glomF: { text: "Glomerulus: kapilari di bawah tekanan tinggi.", facts: () => [["arteriol aferen", "lebih lebar daripada arteriol eferen"]] },
  passes: { text: "Apa yang ditapis dan apa yang kekal.", facts: () => M.FILTERED },
  tubuleR: { text: "Tubul, tempat filtrat menjadi air kencing.", facts: () => [['reabsorbed', `kira-kira ${M.REABS}%`]] },
  peritub: { text: "Kapilari peritubul.", facts: () => [['receive', "semuanya diserap semula"]] },
  reabsorbed: { text: "Air dan bahan larut kembali ke dalam darah.", facts: () => [['glucose', "hampir semuanya, dalam tubul proksimal"]] },
  volumeR: { text: "Bahagian filtrat yang masih ada dalam tubul (ilustrasi).", facts: () => M.SEGS.map(([n, f]) => [n, `${Math.round(f * 100)}%`]) },
  medullaU: { text: "Medula, bertambah masin dengan kedalaman.", facts: () => [["dimasinkan oleh", "sengkang nefron"]] },
  ductA: { text: "Duktus pengumpul.", facts: s => [["ADH sekarang", M.adhAt(M.U(s, 'adh')) > 0.5 ? 'high' : 'low']] },
  aquaporins: { text: "Akuaporin, dimasukkan di bawah pengaruh ADH.", facts: () => [['let', "air meninggalkan duktus melalui osmosis"]] },
  waterA: { text: "Air meninggalkan duktus.", facts: () => [["kembali ke", "dalam darah"]] },
  urineA: { text: "Air kencing meninggalkan duktus pengumpul.", facts: s => [['now', M.adhAt(M.U(s, 'adh')) > 0.5 ? "isi padu kecil, pekat" : "isi padu besar, cair"]] },
  lowbp: step('lowbp'), renin: step('renin'), ace: step('ace'), ang2: step('ang2'), aldo: step('aldo'), upbp: step('upbp'),
  raasArrows: { text: "Gelung renin–angiotensin–aldosteron.", facts: () => [["dilawan oleh", "ANP daripada jantung"]] },
  bicarb: { text: "Bikarbonat, bes bagi penimbal.", facts: () => [["nisbah biasa", `${M.RATIO} : 1`]] },
  carbonic: { text: "Asid karbonik, asid bagi penimbal.", facts: () => [["dibuat daripada", "CO₂ dan air (karbonik anhidrase)"]] },
  phScale: { text: "pH darah.", facts: s => [['now', M.phOf(M.ratioAt(M.U(s, 'ph'))).toFixed(2)], ['normal', `${M.PH_RANGE[0]}–${M.PH_RANGE[1]}`]] },
};
