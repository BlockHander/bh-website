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
    kicker: "Bab 7", title: "Pernafasan dan pertukaran gas", sub: "saluran udara, mekanik pernafasan, isi padu peparu, pertukaran dan pengangkutan gas, kawalan",
    body: `
      <p class="lede">Setiap sel memerlukan bekalan O₂ yang tetap dan mesti menyingkirkan CO₂. Sistem respirasi membawa udara dekat dengan darah; sistem kardiovaskular membawa gas itu ke sel dan daripada sel.</p>
      <p>Udara mengikut satu laluan, yang diterangi oleh rajah dari atas:</p>
      ${tbl(['part', 'does', 'zone'], M.AIRWAY.map(a => [a.name, a.does, a.zone]))}
      <p><b>Zon pengaliran</b>, dari hidung hingga bronkiol terkecil, hanya menggerakkan, membersihkan, menghangatkan dan melembapkan udara. Lapisannya memerangkap habuk dalam mukus, dan silia menyapu mukus ke atas ke tekak untuk ditelan (<b>eskalator mukosilia</b>), yang dilumpuhkan oleh merokok. Pertukaran gas berlaku hanya dalam <b>zon respirasi</b>: bronkiol terkecil, duktus alveolus dan alveolus.</p>`,
    cam: { target: [ST.airway, 6.4, 0], az: -10, el: 6, dist: 30 }, lit: 'trachea', look: {}, scene: 'airway',
    fig: "Dari hidung ke alveolus",
  },
  {
    kicker: '7.1', title: "Alveolus", sub: "tempat udara bertemu darah",
    body: `
      <p class="lede">Peparu mengandungi ratusan juta alveolus, setiap satu dibalut oleh kapilari. Bersama-sama, ia membentuk permukaan yang luas dan nipis untuk pertukaran gas.</p>
      ${tbl(['cell', 'where', 'does'], M.ALV_CELLS)}
      <p><b>Membran respirasi</b>, iaitu dinding alveolus ditambah dinding kapilari, sangat nipis, jadi gas melintasinya melalui <b>resapan</b> ringkas dalam sepecahan saat. Dalam rajah, O₂ bergerak ke dalam darah dan CO₂ bergerak keluar.</p>
      <p>Air yang melapik alveolus mempunyai tegangan permukaan yang menarik alveolus ke arah keruntuhan. <b>Surfaktan</b> merendahkannya. Bayi yang lahir terlalu awal mungkin belum menghasilkan surfaktan yang mencukupi, jadi alveolusnya runtuh pada setiap nafas (sindrom distres respirasi). Apa-apa yang menebalkan membran (bendalir dalam pneumonia) atau memusnahkan alveolus (emfisema) memperlahankan pertukaran gas.</p>`,
    cam: { target: [ST.alveolus, 5.6, 0], az: -8, el: 8, dist: 30 }, lit: 'capA', look: {}, scene: 'alveolus',
    fig: "Udara bertemu darah",
  },
  {
    kicker: '7.2', title: "Bagaimana kita bernafas", sub: "hukum Boyle, diafragma dan perbezaan tekanan",
    body: `
      <p class="lede">Udara mengalir dari tekanan tinggi ke tekanan rendah. Pernafasan berfungsi dengan mengubah isi padu dada, yang mengubah tekanan di dalam peparu.</p>
      <p><b>Hukum Boyle:</b> bagi jisim gas yang tetap pada suhu malar, tekanan dan isi padu berkadar songsang:</p>
      <p class="eq">P₁V₁ = P₂V₂</p>
      <p>Jika ${ex.v1} L udara pada ${ex.p1} mm Hg diregangkan kepada ${ex.v2} L, tekanannya akan turun kepada ${ex.p1} × ${ex.v1}/${ex.v2} ≈ ${Math.round(M.BOYLE(ex.p1, ex.v1, ex.v2))} mm Hg. Peparu tidak pernah sampai sejauh itu, kerana udara meluru masuk sebaik sahaja tekanan turun sedikit di bawah udara luar; rajah menunjukkan tekanan satu atau dua milimeter di bawah ${M.ATM} semasa udara mengalir masuk.</p>
      <ul>
        <li><b>Sedutan nafas</b> (aktif): <b>diafragma</b> mengecut dan mendatar, dan otot interkostal luar mengangkat tulang rusuk. Dada menjadi lebih besar; peparu, yang dipegang pada dinding dada oleh bendalir antara membran pleura, mengembang bersamanya. Tekanan di dalam turun di bawah tekanan atmosfera, dan udara mengalir masuk.</li>
        <li><b>Hembusan nafas</b> (ketika rehat, pasif): otot mengendur; peparu yang kenyal mengecut semula, isi padu mengecil, tekanan naik melebihi tekanan atmosfera, dan udara mengalir keluar. Hembusan nafas paksa menggunakan otot abdomen dan otot interkostal dalam.</li>
      </ul>`,
    cam: { target: [ST.boyle, 5.2, 0], az: -10, el: 6, dist: 40 }, lit: 'diaphragm', look: {}, scene: 'boyle',
    fig: "Isi padu naik, tekanan turun",
  },
  {
    kicker: '7.3', title: "Isi padu peparu", sub: "isi padu tidal, simpanan, kapasiti vital",
    body: `
      <p class="lede"><b>Spirometer</b> mengukur udara yang keluar masuk. Rajah melukis spirogram lelaki dewasa biasa: nafas tenang, sedutan nafas terdalam yang mungkin, hembusan nafas terdalam yang mungkin.</p>
      ${tbl(['volume', 'what', 'about'], [["Isi padu tidal (TV)", "satu nafas tenang", `${M.VOL.tv} mL`], ["Isi padu simpanan sedutan (IRV)", "udara tambahan yang boleh disedut", `${M.VOL.irv} mL`], ["Isi padu simpanan hembusan (ERV)", "udara tambahan yang boleh dihembus paksa", `${M.VOL.erv} mL`], ["Isi padu baki (RV)", "udara yang sentiasa kekal di dalam", `${M.VOL.rv} mL`]])}
      <p>Kapasiti ialah hasil tambah isi padu:</p>
      <p class="eq">kapasiti vital = TV + IRV + ERV = ${M.VOL.tv} + ${M.VOL.irv} + ${M.VOL.erv} = ${M.VC} mL</p>
      <p class="eq">kapasiti peparu keseluruhan = kapasiti vital + RV = ${M.VC} + ${M.VOL.rv} = ${M.TLC} mL</p>
      <p>Kapasiti vital biasanya 4000–5000 mL; isi padu wanita lebih kecil (kapasiti peparu keseluruhan kira-kira 4200 mL). Isi padu baki tidak boleh dihembus keluar kerana dada tidak boleh memerah peparu hingga kosong; ia mengekalkan alveolus terbuka dan pertukaran gas berterusan antara nafas.</p>`,
    cam: { target: [ST.spiro + 0.6, 4.4, 0], az: -6, el: 4, dist: 52 }, lit: 'spiro', look: {}, scene: 'spiro',
    fig: "Spirogram",
  },
  {
    kicker: '7.4', title: "Pertukaran gas", sub: "tekanan separa dan resapan",
    body: `
      <p class="lede">Setiap gas dalam campuran mengenakan bahagiannya sendiri daripada jumlah tekanan, iaitu <b>tekanan separa</b>nya (hukum Dalton). Gas meresap dari tempat tekanan separanya lebih tinggi ke tempat yang lebih rendah.</p>
      <p>Udara mengandungi kira-kira ${M.O2_FRAC * 100}% O₂, jadi pada aras laut PO₂ = ${M.O2_FRAC} × ${M.ATM} ≈ ${M.PP.air.o2} mm Hg. Dalam alveolus ia lebih rendah, kira-kira ${M.PP.alv.o2}, kerana udara segar bercampur dengan udara yang sudah ada di situ.</p>
      ${tbl(['', "PO₂ (mm Hg)", "PCO₂ (mm Hg)"], [["Darah yang tiba di peparu", M.PP.venous.o2, M.PP.venous.co2], ["Udara alveolus", M.PP.alv.o2, M.PP.alv.co2], ["Darah yang meninggalkan peparu", `about ${M.PP.arterial.o2}`, M.PP.arterial.co2]])}
      <p>Dalam peparu (<b>respirasi luar</b>), O₂ bergerak ke dalam darah menuruni kecerunan ${M.PP.alv.o2} − ${M.PP.venous.o2} = ${M.PP.alv.o2 - M.PP.venous.o2} mm Hg; CO₂ bergerak keluar menuruni kecerunan hanya ${M.PP.venous.co2 - M.PP.alv.co2} mm Hg, tetapi CO₂ larut dan meresap jauh lebih mudah sehingga pertukarannya sepadan. Dalam tisu (<b>respirasi dalam</b>) kecerunan berbalik: O₂ meninggalkan darah dan CO₂ memasukinya.</p>`,
    cam: { target: [ST.gas, 2.8, 0], az: -6, el: 6, dist: 40 }, lit: 'ppBars', look: {}, scene: 'gas',
    fig: "Menuruni kecerunan",
  },
  {
    kicker: '7.5', title: "Mengangkut O₂ dan CO₂", sub: "ketepuan hemoglobin; bikarbonat",
    body: `
      <p class="lede">Sangat sedikit O₂ larut dalam plasma. Hampir semuanya dibawa oleh hemoglobin, dan jumlah yang dibawa hemoglobin bergantung pada PO₂ di sekelilingnya.</p>
      <p>Rajah melukis <b>lengkung pemisahan oksigen–hemoglobin</b>. Bentuk S-nya penting:</p>
      <ul>
        <li>Pada PO₂ peparu kira-kira ${M.PP.arterial.o2} mm Hg, hemoglobin kira-kira ${sat(M.PP.arterial.o2)}% tepu, dan lengkungnya mendatar, jadi walaupun PO₂ alveolus turun agak banyak, muatan hampir tidak berkurang.</li>
        <li>Pada ${M.PP.venous.o2} mm Hg dalam tisu yang sedang berehat, ia masih kira-kira ${sat(M.PP.venous.o2)}% tepu: darah kembali dengan simpanan. Di bahagian lengkung yang curam, penurunan kecil lagi pada PO₂, seperti dalam otot yang bekerja, membebaskan banyak O₂.</li>
      </ul>
      <p>Lebih banyak CO₂, lebih banyak asid (pH lebih rendah) dan suhu lebih tinggi, semuanya tanda tisu yang bekerja keras, menganjakkan lengkung ke kanan (<b>kesan Bohr</b>): hemoglobin melepaskan lebih banyak O₂ tepat di tempat yang memerlukannya. Lengkung biru ialah anjakan ke kanan secara ilustrasi.</p>
      ${tbl(["CO₂ diangkut sebagai", 'share'], M.CO2T)}
      <p>Kebanyakan CO₂ menjadi bikarbonat di dalam sel darah merah, dipercepat oleh enzim <b>karbonik anhidrase</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Dalam peparu, tindak balas berjalan ke arah sebaliknya dan CO₂ dihembus keluar.</p>`,
    cam: { target: [ST.curve, 4.6, 0], az: -6, el: 4, dist: 34 }, lit: 'ohCurve', look: {}, scene: 'curve',
    fig: "Lengkung berbentuk S",
  },
  {
    kicker: '7.6', title: "Kawalan pernafasan", sub: "batang otak dan kemoreseptor",
    body: `
      <p class="lede">Pernafasan berlangsung tanpa difikirkan, ditetapkan oleh <b>pusat respirasi</b> dalam medula oblongata dan pons, yang menghantar isyarat berirama ke diafragma (melalui saraf frenik) dan otot interkostal. Orang dewasa yang berehat bernafas kira-kira ${M.RATE[0]} hingga ${M.RATE[1]} kali seminit.</p>
      <p>Isyarat paling kuat untuk melaraskan pernafasan ialah <b>CO₂</b>, bukan O₂. CO₂ menghasilkan asid (H⁺) dalam darah dan cecair serebrospina; <b>kemoreseptor pusat</b> dalam medula dan <b>kemoreseptor periferi</b> dalam aorta dan arteri karotid mengesannya, dan medula mempercepat serta mendalamkan pernafasan sehingga lebihan CO₂ dihembus keluar. Kemoreseptor periferi juga bertindak balas terhadap penurunan besar O₂.</p>
      <p>Rajah menjalankan penahanan nafas: CO₂ meningkat, desakan untuk bernafas bertambah, dan apabila pernafasan disambung semula ia pantas dan dalam sehingga CO₂ kembali kepada kira-kira 40 mm Hg. Ini ialah maklum balas negatif, dan itulah sebabnya anda tidak boleh sengaja menahan nafas sehingga pengsan; desakan itu menang dahulu.</p>
      <p><b>Hiperventilasi</b> (bernafas lebih pantas daripada keperluan) menghembus keluar terlalu banyak CO₂, yang menaikkan pH darah dan boleh menyebabkan pening dan rasa kebas menggelenyar.</p>`,
    cam: { target: [ST.control + 0.4, 5.4, 0], az: -6, el: 6, dist: 46 }, lit: 'chemo', look: {}, scene: 'control',
    fig: "Didorong oleh CO₂",
  },
];

const way = k => ({ text: `${aw(k).name}: ${aw(k).does}.`, facts: s => [['zone', aw(k).zone], ["diterangi sekarang", awNow(s).name]] });
export const PLATES = {
  headB: { text: "Kepala dan dada, lutsinar.", facts: () => [['lungs', "kanan (3 lobus) dan kiri (2 lobus)"]] },
  nose: way('nose'), pharynx: way('pharynx'), larynx: way('larynx'), trachea: way('trachea'), bronchi: way('bronchi'), bronchioles: way('bronchioles'), alveoli: way('alveoli'),
  alveolusA: { text: "Satu alveolus.", facts: () => [["pertukaran melalui", 'diffusion']] },
  alvCells: { text: "Sel dinding alveolus.", facts: () => M.ALV_CELLS.map(c => [c[0], c[2]]) },
  capA: { text: "Kapilari pulmonari membalut alveolus.", facts: () => [["PO₂ yang tiba", `${M.PP.venous.o2} mm Hg`], ["PO₂ yang meninggalkan", `kira-kira ${M.PP.arterial.o2} mm Hg`]] },
  gasesA: { text: "O₂ meresap ke dalam darah, CO₂ keluar.", facts: () => [['membrane', "dinding alveolus + dinding kapilari"]] },
  chest: { text: "Rongga toraks.", facts: () => [['law', "P₁V₁ = P₂V₂"]] },
  lungsB: { text: "Peparu, mengembang dan mengecut semula bersama dada.", facts: s => [["isi padu sekarang", `${(M.BOY.v0 + M.BOY.dv * M.breathAt(M.U(s, 'boyle'))).toFixed(2)} L (ilustrasi)`]] },
  diaphragm: { text: "Diafragma: otot utama pernafasan.", facts: s => [['now', Math.sin(2 * Math.PI * M.U(s, 'boyle')) > 0 ? "mengecut: menyedut nafas" : "mengendur: menghembus nafas"]] },
  airB: { text: "Udara bergerak menuruni kecerunan tekanannya.", facts: s => [["tekanan di dalam sekarang", `${M.pressNow(M.U(s, 'boyle')).toFixed(1)} mm Hg`], ['outside', `${M.ATM} mm Hg`]] },
  spiro: { text: "Spirogram (masa ilustrasi).", facts: s => { const t = M.U(s, 'spiro') * M.SP.span; return [["isi padu dalam peparu sekarang", `${Math.round(M.spAt(t))} mL`]]; } },
  volBars: { text: "Empat isi padu peparu, disusun bertindan.", facts: () => [["kapasiti vital", `${M.VC} mL`], ["kapasiti peparu keseluruhan", `${M.TLC} mL`]] },
  alvAir: { text: "Udara alveolus.", facts: () => [['PO₂', `${M.PP.alv.o2} mm Hg`], ['PCO₂', `${M.PP.alv.co2} mm Hg`]] },
  capG: { text: "Darah dalam kapilari pulmonari, mengalir dari vena badan menuju sebelah kiri jantung.", facts: () => [['arriving', `PO₂ ${M.PP.venous.o2}, PCO₂ ${M.PP.venous.co2}`], ['leaving', `PO₂ kira-kira ${M.PP.arterial.o2}, PCO₂ ${M.PP.arterial.co2}`]] },
  gasesG: { text: "O₂ dan CO₂ meresap, masing-masing menuruni kecerunannya sendiri.", facts: () => [["Kecerunan O₂", `${M.PP.alv.o2 - M.PP.venous.o2} mm Hg`], ["Kecerunan CO₂", `${M.PP.venous.co2 - M.PP.alv.co2} mm Hg`]] },
  ppBars: { text: "Tekanan separa O₂ (merah) dan CO₂ (biru).", facts: () => [["udara pada aras laut, PO₂", `kira-kira ${M.PP.air.o2} mm Hg`]] },
  ohCurve: { text: "Lengkung pemisahan oksigen–hemoglobin.", facts: () => [[`pada ${M.PP.arterial.o2} mm Hg`, `kira-kira ${sat(M.PP.arterial.o2)}%`], [`pada ${M.PP.venous.o2} mm Hg`, `kira-kira ${sat(M.PP.venous.o2)}%`]] },
  shifted: { text: "Lengkung beralih ke kanan (ilustrasi): kesan Bohr.", facts: () => [["disebabkan oleh", "lebih banyak CO₂, pH lebih rendah, suhu lebih tinggi"]] },
  ohPoints: { text: "Ketepuan dalam peparu dan dalam tisu yang berehat.", facts: () => [["dibebaskan ketika rehat", `kira-kira ${sat(M.PP.arterial.o2) - sat(M.PP.venous.o2)} mata peratusan`]] },
  medullaB: { text: "Pusat respirasi dalam medula dan pons.", facts: () => [["kadar ketika rehat", `kira-kira ${M.RATE[0]}–${M.RATE[1]} nafas/min`]] },
  chemo: { text: "Kemoreseptor: pusat (medula) dan periferi (badan aorta dan karotid).", facts: () => [["isyarat utama", "CO₂, dikesan sebagai H⁺"]] },
  lungsC: { text: "Peparu, bernafas pada kadar yang ditetapkan oleh medula.", facts: s => { const c = M.ctlAt(M.U(s, 'control')); return [["kadar sekarang", c.rate ? `${Math.round(c.rate)} breaths/min` : 'holding']]; } },
  co2Meter: { text: "PCO₂ darah (gelung ilustrasi).", facts: s => [['now', `${M.ctlAt(M.U(s, 'control')).co2.toFixed(0)} mm Hg`], ['normal', "kira-kira 40 mm Hg"]] },
};
