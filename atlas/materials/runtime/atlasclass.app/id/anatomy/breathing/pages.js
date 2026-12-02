// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const aw = k => M.AIRWAY.find(a => a.key === k);
const awNow = s => M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k];
const sat = p => Math.round(M.satAt(p));
const ex = { p1: M.ATM, v1: M.BOY.v0, v2: M.BOY.v0 + M.BOY.dv };

export const PAGES = [
  {
    kicker: "Bab 7", title: "Pernapasan dan pertukaran gas", sub: "saluran napas, mekanika pernapasan, volume paru, pertukaran dan pengangkutan gas, pengendalian",
    body: `
      <p class="lede">Setiap sel memerlukan pasokan O₂ yang stabil dan harus membuang CO₂. Sistem pernapasan membawa udara mendekati darah; sistem kardiovaskular mengangkut gas ke dan dari sel.</p>
      <p>Udara mengikuti satu jalur, yang dinyalakan gambar dari atas:</p>
      ${tbl(['part', 'does', 'zone'], M.AIRWAY.map(a => [a.name, a.does, a.zone]))}
      <p><b>Zona konduksi</b>, dari hidung sampai bronkiolus terkecil, hanya memindahkan, membersihkan, menghangatkan, dan melembapkan udara. Lapisannya menangkap debu dalam lendir, dan silia menyapu lendir ke atas sampai tenggorokan untuk ditelan (<b>eskalator mukosiliar</b>), yang dilumpuhkan oleh merokok. Pertukaran gas hanya terjadi di <b>zona respirasi</b>: bronkiolus terkecil, duktus alveolus, dan alveolus.</p>`,
    cam: { target: [ST.airway, 6.4, 0], az: -10, el: 6, dist: 30 }, lit: 'trachea', look: {}, scene: 'airway',
    fig: "Dari hidung ke alveolus",
  },
  {
    kicker: '7.1', title: "Alveolus", sub: "tempat udara bertemu darah",
    body: `
      <p class="lede">Paru-paru memiliki ratusan juta alveolus, masing-masing dibungkus kapiler. Bersama-sama mereka membentuk permukaan yang luas dan tipis untuk pertukaran gas.</p>
      ${tbl(['cell', 'where', 'does'], M.ALV_CELLS)}
      <p><b>Membran respirasi</b>, yaitu dinding alveolus ditambah dinding kapiler, sangat tipis, sehingga gas melintasinya dengan <b>difusi</b> sederhana dalam sepersekian detik. Pada gambar, O₂ bergerak masuk ke darah dan CO₂ bergerak keluar.</p>
      <p>Air yang melapisi alveolus memiliki tegangan permukaan yang menarik alveolus ke arah kolaps. <b>Surfaktan</b> menurunkannya. Bayi yang lahir sangat prematur mungkin belum membuat cukup surfaktan, sehingga alveolusnya kolaps pada setiap napas (sindrom gawat napas). Apa pun yang menebalkan membran (cairan pada pneumonia) atau merusak alveolus (emfisema) memperlambat pertukaran gas.</p>`,
    cam: { target: [ST.alveolus, 5.6, 0], az: -8, el: 8, dist: 30 }, lit: 'capA', look: {}, scene: 'alveolus',
    fig: "Udara bertemu darah",
  },
  {
    kicker: '7.2', title: "Cara kita bernapas", sub: "hukum Boyle, diafragma, dan perbedaan tekanan",
    body: `
      <p class="lede">Udara mengalir dari tekanan tinggi ke rendah. Pernapasan bekerja dengan mengubah volume dada, yang mengubah tekanan di dalam paru-paru.</p>
      <p><b>Hukum Boyle:</b> untuk gas dengan jumlah tetap pada suhu tetap, tekanan dan volume berbanding terbalik:</p>
      <p class="eq">P₁V₁ = P₂V₂</p>
      <p>Jika ${ex.v1} L udara pada ${ex.p1} mm Hg diregangkan menjadi ${ex.v2} L, tekanannya akan turun menjadi ${ex.p1} × ${ex.v1}/${ex.v2} ≈ ${Math.round(M.BOYLE(ex.p1, ex.v1, ex.v2))} mm Hg. Paru-paru tidak pernah sampai sejauh itu, karena udara langsung masuk begitu tekanan turun sedikit saja di bawah udara luar; gambar menunjukkan tekanan satu atau dua milimeter di bawah ${M.ATM} selama udara mengalir masuk.</p>
      <ul>
        <li><b>Inspirasi</b> (aktif): <b>diafragma</b> berkontraksi dan mendatar, dan otot interkostal eksternal mengangkat tulang rusuk. Dada membesar; paru-paru, yang menempel pada dinding dada oleh cairan di antara membran pleura, mengembang bersamanya. Tekanan di dalam turun di bawah tekanan atmosfer, dan udara mengalir masuk.</li>
        <li><b>Ekspirasi</b> (saat istirahat, pasif): otot mengendur; paru-paru yang elastis kembali ke bentuk semula, volume mengecil, tekanan naik di atas tekanan atmosfer, dan udara mengalir keluar. Ekspirasi paksa memakai otot perut dan otot interkostal internal.</li>
      </ul>`,
    cam: { target: [ST.boyle, 5.2, 0], az: -10, el: 6, dist: 40 }, lit: 'diaphragm', look: {}, scene: 'boyle',
    fig: "Volume naik, tekanan turun",
  },
  {
    kicker: '7.3', title: "Volume paru", sub: "volume tidal, cadangan, kapasitas vital",
    body: `
      <p class="lede"><b>Spirometer</b> mengukur udara yang masuk dan keluar. Gambar menggambar spirogram pria dewasa tipikal: napas tenang, tarikan napas terdalam, lalu embusan napas terdalam.</p>
      ${tbl(['volume', 'what', 'about'], [["Volume tidal (TV)", "satu napas tenang", `${M.VOL.tv} mL`], ["Cadangan inspirasi (IRV)", "udara tambahan yang bisa kamu tarik", `${M.VOL.irv} mL`], ["Cadangan ekspirasi (ERV)", "udara tambahan yang bisa kamu embuskan paksa", `${M.VOL.erv} mL`], ["Volume residu (RV)", "udara yang selalu tertinggal", `${M.VOL.rv} mL`]])}
      <p>Kapasitas adalah jumlah dari beberapa volume:</p>
      <p class="eq">kapasitas vital = TV + IRV + ERV = ${M.VOL.tv} + ${M.VOL.irv} + ${M.VOL.erv} = ${M.VC} mL</p>
      <p class="eq">kapasitas paru total = kapasitas vital + RV = ${M.VC} + ${M.VOL.rv} = ${M.TLC} mL</p>
      <p>Kapasitas vital biasanya 4000–5000 mL; volume pada wanita lebih kecil (kapasitas paru total sekitar 4200 mL). Volume residu tidak bisa diembuskan karena dada tidak bisa memeras paru-paru sampai kosong; volume ini menjaga alveolus tetap terbuka dan pertukaran gas tetap berjalan di antara napas.</p>`,
    cam: { target: [ST.spiro + 0.6, 4.4, 0], az: -6, el: 4, dist: 52 }, lit: 'spiro', look: {}, scene: 'spiro',
    fig: "Sebuah spirogram",
  },
  {
    kicker: '7.4', title: "Pertukaran gas", sub: "tekanan parsial dan difusi",
    body: `
      <p class="lede">Setiap gas dalam campuran memberi bagiannya sendiri pada tekanan total, yaitu <b>tekanan parsial</b>-nya (hukum Dalton). Gas berdifusi dari tempat tekanan parsialnya lebih tinggi ke tempat yang lebih rendah.</p>
      <p>Udara mengandung sekitar ${M.O2_FRAC * 100}% O₂, jadi di permukaan laut PO₂ = ${M.O2_FRAC} × ${M.ATM} ≈ ${M.PP.air.o2} mm Hg. Di alveolus nilainya lebih rendah, sekitar ${M.PP.alv.o2}, karena udara segar bercampur dengan udara yang sudah ada di sana.</p>
      ${tbl(['', "PO₂ (mm Hg)", "PCO₂ (mm Hg)"], [["Darah yang tiba di paru-paru", M.PP.venous.o2, M.PP.venous.co2], ["Udara alveolus", M.PP.alv.o2, M.PP.alv.co2], ["Darah yang meninggalkan paru-paru", `about ${M.PP.arterial.o2}`, M.PP.arterial.co2]])}
      <p>Di paru-paru (<b>respirasi eksternal</b>), O₂ bergerak masuk ke darah menurut gradien ${M.PP.alv.o2} − ${M.PP.venous.o2} = ${M.PP.alv.o2 - M.PP.venous.o2} mm Hg; CO₂ bergerak keluar menurut gradien hanya ${M.PP.venous.co2 - M.PP.alv.co2} mm Hg, tetapi CO₂ jauh lebih mudah larut dan berdifusi sehingga pertukarannya tetap mengimbangi. Di jaringan (<b>respirasi internal</b>) gradiennya berbalik: O₂ meninggalkan darah dan CO₂ masuk ke dalamnya.</p>`,
    cam: { target: [ST.gas, 2.8, 0], az: -6, el: 6, dist: 40 }, lit: 'ppBars', look: {}, scene: 'gas',
    fig: "Menuruni gradien",
  },
  {
    kicker: '7.5', title: "Mengangkut O₂ dan CO₂", sub: "kejenuhan hemoglobin; bikarbonat",
    body: `
      <p class="lede">Sangat sedikit O₂ yang larut dalam plasma. Hampir semuanya diangkut oleh hemoglobin, dan banyaknya yang dibawa hemoglobin bergantung pada PO₂ di sekitarnya.</p>
      <p>Gambar menunjukkan <b>kurva disosiasi oksigen–hemoglobin</b>. Bentuk S-nya penting:</p>
      <ul>
        <li>Pada PO₂ paru-paru sekitar ${M.PP.arterial.o2} mm Hg, hemoglobin jenuh sekitar ${sat(M.PP.arterial.o2)}%, dan kurvanya datar, sehingga penurunan PO₂ alveolus yang cukup besar pun nyaris tidak mengurangi muatannya.</li>
        <li>Pada ${M.PP.venous.o2} mm Hg di jaringan yang istirahat, hemoglobin masih jenuh sekitar ${sat(M.PP.venous.o2)}%: darah kembali dengan cadangan. Di bagian kurva yang curam, penurunan PO₂ yang kecil, seperti pada otot yang bekerja, melepaskan banyak O₂.</li>
      </ul>
      <p>Lebih banyak CO₂, lebih banyak asam (pH lebih rendah), dan suhu lebih tinggi, semuanya tanda jaringan yang bekerja keras, menggeser kurva ke kanan (<b>efek Bohr</b>): hemoglobin melepas lebih banyak O₂ tepat di tempat yang membutuhkannya. Kurva biru adalah pergeseran ke kanan sebagai ilustrasi.</p>
      ${tbl(["CO₂ diangkut sebagai", 'share'], M.CO2T)}
      <p>Sebagian besar CO₂ menjadi bikarbonat di dalam sel darah merah, dipercepat oleh enzim <b>karbonat anhidrase</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Di paru-paru reaksinya berjalan mundur dan CO₂ diembuskan keluar.</p>`,
    cam: { target: [ST.curve, 4.6, 0], az: -6, el: 4, dist: 34 }, lit: 'ohCurve', look: {}, scene: 'curve',
    fig: "Kurva berbentuk S",
  },
  {
    kicker: '7.6', title: "Pengendalian pernapasan", sub: "batang otak dan kemoreseptor",
    body: `
      <p class="lede">Pernapasan berjalan tanpa dipikirkan, diatur oleh <b>pusat pernapasan</b> di medula oblongata dan pons, yang mengirim sinyal berirama ke diafragma (lewat saraf frenikus) dan otot interkostal. Orang dewasa yang istirahat bernapas sekitar ${M.RATE[0]} sampai ${M.RATE[1]} kali per menit.</p>
      <p>Sinyal terkuat untuk menyesuaikan pernapasan adalah <b>CO₂</b>, bukan O₂. CO₂ membentuk asam (H⁺) dalam darah dan cairan serebrospinal; <b>kemoreseptor sentral</b> di medula dan <b>kemoreseptor perifer</b> di aorta dan arteri karotis merasakannya, dan medula mempercepat serta memperdalam napas sampai kelebihan CO₂ terbuang.  Kemoreseptor perifer juga merespons penurunan O₂ yang besar.</p>
      <p>Gambar menjalankan percobaan menahan napas: CO₂ naik, dorongan untuk bernapas bertambah, dan ketika napas dilanjutkan, napas cepat dan dalam sampai CO₂ kembali ke sekitar 40 mm Hg. Ini adalah umpan balik negatif, dan itulah sebabnya kamu tidak bisa sengaja menahan napas sampai pingsan; dorongan itu menang lebih dulu.</p>
      <p><b>Hiperventilasi</b> (bernapas lebih cepat dari yang dibutuhkan) membuang terlalu banyak CO₂, yang menaikkan pH darah dan bisa menyebabkan pusing dan rasa kesemutan.</p>`,
    cam: { target: [ST.control + 0.4, 5.4, 0], az: -6, el: 6, dist: 46 }, lit: 'chemo', look: {}, scene: 'control',
    fig: "Digerakkan oleh CO₂",
  },
];

const way = k => ({ text: `${aw(k).name}: ${aw(k).does}.`, facts: s => [['zone', aw(k).zone], ["menyala sekarang", awNow(s).name]] });
export const PLATES = {
  headB: { text: "Kepala dan dada, tembus pandang.", facts: () => [['lungs', "kanan (3 lobus) dan kiri (2 lobus)"]] },
  nose: way('nose'), pharynx: way('pharynx'), larynx: way('larynx'), trachea: way('trachea'), bronchi: way('bronchi'), bronchioles: way('bronchioles'), alveoli: way('alveoli'),
  alveolusA: { text: "Satu alveolus.", facts: () => [["pertukaran dengan", 'diffusion']] },
  alvCells: { text: "Sel-sel dinding alveolus.", facts: () => M.ALV_CELLS.map(c => [c[0], c[2]]) },
  capA: { text: "Kapiler paru yang membungkus alveolus.", facts: () => [["PO₂ yang tiba", `${M.PP.venous.o2} mm Hg`], ["PO₂ yang keluar", `sekitar ${M.PP.arterial.o2} mm Hg`]] },
  gasesA: { text: "O₂ berdifusi ke dalam darah, CO₂ keluar.", facts: () => [['membrane', "dinding alveolus + dinding kapiler"]] },
  chest: { text: "Rongga toraks.", facts: () => [['law', "P₁V₁ = P₂V₂"]] },
  lungsB: { text: "Paru-paru, mengembang dan mengempis bersama dada.", facts: s => [["volume sekarang", `${(M.BOY.v0 + M.BOY.dv * M.breathAt(M.U(s, 'boyle'))).toFixed(2)} L (ilustrasi)`]] },
  diaphragm: { text: "Diafragma: otot utama pernapasan.", facts: s => [['now', Math.sin(2 * Math.PI * M.U(s, 'boyle')) > 0 ? "berkontraksi: menarik napas" : "mengendur: mengembuskan napas"]] },
  airB: { text: "Udara bergerak menuruni gradien tekanannya.", facts: s => [["tekanan di dalam sekarang", `${M.pressNow(M.U(s, 'boyle')).toFixed(1)} mm Hg`], ['outside', `${M.ATM} mm Hg`]] },
  spiro: { text: "Sebuah spirogram (waktu ilustrasi).", facts: s => { const t = M.U(s, 'spiro') * M.SP.span; return [["volume di paru-paru sekarang", `${Math.round(M.spAt(t))} mL`]]; } },
  volBars: { text: "Empat volume paru, ditumpuk.", facts: () => [["kapasitas vital", `${M.VC} mL`], ["kapasitas paru total", `${M.TLC} mL`]] },
  alvAir: { text: "Udara alveolus.", facts: () => [['PO₂', `${M.PP.alv.o2} mm Hg`], ['PCO₂', `${M.PP.alv.co2} mm Hg`]] },
  capG: { text: "Darah dalam kapiler paru, mengalir dari vena tubuh menuju sisi kiri jantung.", facts: () => [['arriving', `PO₂ ${M.PP.venous.o2}, PCO₂ ${M.PP.venous.co2}`], ['leaving', `PO₂ sekitar ${M.PP.arterial.o2}, PCO₂ ${M.PP.arterial.co2}`]] },
  gasesG: { text: "O₂ dan CO₂ berdifusi, masing-masing menuruni gradiennya sendiri.", facts: () => [["gradien O₂", `${M.PP.alv.o2 - M.PP.venous.o2} mm Hg`], ["gradien CO₂", `${M.PP.venous.co2 - M.PP.alv.co2} mm Hg`]] },
  ppBars: { text: "Tekanan parsial O₂ (merah) dan CO₂ (biru).", facts: () => [["udara di permukaan laut, PO₂", `sekitar ${M.PP.air.o2} mm Hg`]] },
  ohCurve: { text: "Kurva disosiasi oksigen–hemoglobin.", facts: () => [[`pada ${M.PP.arterial.o2} mm Hg`, `sekitar ${sat(M.PP.arterial.o2)}%`], [`pada ${M.PP.venous.o2} mm Hg`, `sekitar ${sat(M.PP.venous.o2)}%`]] },
  shifted: { text: "Kurva yang bergeser ke kanan (ilustrasi): efek Bohr.", facts: () => [["disebabkan oleh", "lebih banyak CO₂, pH lebih rendah, suhu lebih tinggi"]] },
  ohPoints: { text: "Kejenuhan di paru-paru dan di jaringan yang istirahat.", facts: () => [["dilepaskan saat istirahat", `sekitar ${sat(M.PP.arterial.o2) - sat(M.PP.venous.o2)} poin persentase`]] },
  medullaB: { text: "Pusat pernapasan di medula dan pons.", facts: () => [["laju saat istirahat", `sekitar ${M.RATE[0]}–${M.RATE[1]} napas/menit`]] },
  chemo: { text: "Kemoreseptor: sentral (medula) dan perifer (badan aorta dan karotis).", facts: () => [["sinyal utama", "CO₂, dirasakan sebagai H⁺"]] },
  lungsC: { text: "Paru-paru, bernapas dengan laju yang diatur medula.", facts: s => { const c = M.ctlAt(M.U(s, 'control')); return [["kurs saat ini", c.rate ? `${Math.round(c.rate)} breaths/min` : 'holding']]; } },
  co2Meter: { text: "PCO₂ darah (lingkar ilustrasi).", facts: s => [['now', `${M.ctlAt(M.U(s, 'control')).co2.toFixed(0)} mm Hg`], ['normal', "sekitar 40 mm Hg"]] },
};
