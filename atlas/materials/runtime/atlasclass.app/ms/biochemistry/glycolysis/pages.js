// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const A = M.ATP;
const lnQ = Math.log(A.adp * A.pi / A.atp);
const keqATP = M.keq(A.dG0);
const ald = M.STEPS[3];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Glikolisis", sub: "glukosa dipecahkan, ATP dihasilkan, NAD⁺ digunakan",
    body: `
      <p class="lede">Glikolisis memecahkan satu glukosa kepada dua piruvat dalam sepuluh langkah, dalam sitosol hampir setiap sel di Bumi. Ia tidak memerlukan oksigen, dan ia menghasilkan dua ATP.</p>
      <p>Rajah mengikuti enam karbon glukosa (hitam) menuruni laluan itu. Dalam lima langkah pertama, <b>fasa persediaan</b>, sel <i>menggunakan</i> dua ATP untuk meletakkan fosfat (merah) pada gula, kemudian memotongnya menjadi dua separuh tiga karbon. Dalam lima yang terakhir, <b>fasa pulangan</b>, setiap separuh dioksidakan dan menghasilkan dua ATP, jadi empat semuanya, dan satu NADH.</p>
      <div class="eq">${tex(String.raw`\text{glucose} + 2\,\mathrm{NAD^+} + 2\,\mathrm{ADP} + 2\,\mathrm{P_i} \rightarrow 2\,\text{pyruvate} + 2\,\mathrm{NADH} + 2\,\mathrm{H^+} + 2\,\mathrm{ATP} + 2\,\mathrm{H_2O}`)}</div>
      <p>Bab ini bermula dengan perakaunan tenaga bebas yang menjalankan metabolisme, kemudian menyusuri laluan itu, mencari tiga langkah yang menentukan arah dan kelajuannya, mengikuti apa yang berlaku kepada NADH apabila tiada oksigen, dan berakhir dengan laluan yang berjalan ke arah sebaliknya: <b>glukoneogenesis</b>.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'carbons', look: { gng: 0 }, scene: 'path',
    fig: "Glukosa, menuruni sepuluh langkah",
  },
  {
    kicker: '4.1', title: "Tenaga bebas dan ATP", sub: "ΔG = ΔG°′ + RT ln Q",
    body: `
      <p class="lede">Sesuatu tindak balas berjalan ke hadapan hanya jika perubahan tenaga bebasnya negatif. Dalam sel, perubahan itu bergantung pada kepekatan, bukan hanya pada nilai piawai dalam jadual.</p>
      <div class="eq">${tex(String.raw`\Delta G = \Delta G'^\circ + RT \ln Q, \qquad \Delta G'^\circ = -RT\ln K'_{eq}`)}</div>
      <p>Δ<i>G</i>′° ialah perubahan di bawah keadaan piawai biokimia (1 M bagi segala-galanya, pH 7). <i>Q</i> ialah nisbah hasil kepada bahan tindak balas yang sebenarnya ada. Pada keseimbangan Δ<i>G</i> = 0.</p>
      <p><b>ATP</b> membawa tenaga bebas antara tindak balas. Menyingkirkan fosfat hujung (γ)nya membebaskan banyak tenaga: Δ<i>G</i>′° = ${A.dG0} kJ/mol (<i>K</i>′<sub>eq</sub> ≈ ${sci(keqATP)} pada 37 °C). Hasilnya distabilkan oleh resonans dan oleh kurangnya kesesakan cas negatif.</p>
      <p><b>Contoh penyelesaian.</b> Dalam sel darah merah manusia, [ATP] = ${A.atp * 1e3} mM, [ADP] = ${A.adp * 1e3} mM, [P<sub>i</sub>] = ${A.pi * 1e3} mM. Pada 37 °C, <i>RT</i> = ${f2(M.RT)} kJ/mol:</p>
      <div class="eq">${tex(String.raw`\Delta G = ${A.dG0} + ${f2(M.RT)}\ln\frac{(${A.adp * 1e3}\times10^{-3})(${A.pi * 1e3}\times10^{-3})}{${A.atp * 1e3}\times10^{-3}} = ${A.dG0} + (${f1(M.RT * lnQ)}) = ${f1(M.dGcell)}\ \text{kJ/mol}`)}</div>
      <p>Sel mengekalkan ATP jauh daripada keseimbangan dengan ADP, jadi hidrolisisnya membebaskan jauh lebih banyak daripada nilai jadual. Itulah tenaga bebas yang dibelanjakan sel.</p>
      <p><b>Gandingan.</b> Tindak balas yang tidak menguntungkan berjalan ke hadapan apabila ia berkongsi perantara dengan yang menguntungkan, supaya kedua-dua Δ<i>G</i> bercantum. Glukosa + P<sub>i</sub> → glukosa 6-fosfat (+13.8 kJ/mol) tidak berlaku; glukosa + ATP → glukosa 6-fosfat + ADP berlaku (${M.STEPS[0][3]} kJ/mol), langkah pertama glikolisis.</p>`,
    cam: { target: [ST.atp - 0.6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'gamma', look: {}, scene: 'atp',
    fig: "ATP, kehilangan dan memperoleh semula fosfat γ-nya",
  },
  {
    kicker: '4.2', title: "Sepuluh langkah", sub: "labur dua ATP, kutip empat",
    body: `
      <p class="lede">Setiap langkah dimangkinkan oleh enzimnya sendiri. Logiknya ialah memerangkap glukosa, membelahnya sama rata, kemudian memindahkan kumpulan fosfat kepada ADP.</p>
      <table class="data">
        <tr><th>langkah</th><th>enzim</th><th>apa yang berlaku</th></tr>
        <tr><td>1</td><td>heksokinase</td><td>ATP memfosforilkan glukosa, memerangkapnya dalam sel</td></tr>
        <tr><td>2</td><td>fosfoheksosa isomerase</td><td>glukosa 6-P kepada fruktosa 6-P</td></tr>
        <tr><td>3</td><td>fosfofruktokinase-1</td><td>ATP kedua digunakan: fruktosa 1,6-bisfosfat (langkah tertentu)</td></tr>
        <tr><td>4</td><td>aldolase</td><td>gula enam karbon dipotong menjadi dua triosa</td></tr>
        <tr><td>5</td><td>trios fosfat isomerase</td><td>DHAP kepada gliseraldehid 3-P, jadi kedua-dua separuh diteruskan</td></tr>
        <tr><td>6</td><td>gliseraldehid 3-P dehidrogenase</td><td>pengoksidaan: NAD<sup>+</sup> kepada NADH, dan P<sub>i</sub> ditambah</td></tr>
        <tr><td>7</td><td>fosfogliserat kinase</td><td>1,3-BPG memberi fosfat kepada ADP: ATP</td></tr>
        <tr><td>8</td><td>fosfogliserat mutase</td><td>fosfat berpindah dari C-3 ke C-2</td></tr>
        <tr><td>9</td><td>enolase</td><td>air disingkirkan: fosfoenolpiruvat (PEP)</td></tr>
        <tr><td>10</td><td>piruvat kinase</td><td>PEP memberi fosfatnya kepada ADP: ATP</td></tr>
      </table>
      <p>Langkah 6 hingga 10 berlaku dua kali bagi setiap glukosa. Langkah 7 dan 10 ialah <b>fosforilasi aras substrat</b>: fosfat yang dipindahkan terus daripada substrat bertenaga tinggi kepada ADP. Jumlahnya: −2 ATP dalam langkah 1 dan 3, +2 dalam langkah 7 dan +2 dalam langkah 10, bersih <b>2 ATP</b>, ditambah <b>2 NADH</b> daripada langkah 6.</p>
      <p>Piruvat masih memegang kebanyakan tenaga glukosa. Dengan oksigen, ia diteruskan ke kitar asid sitrik (Bab 5); tanpa oksigen, ia diturunkan (halaman 4.5).</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'energy', look: { gng: 0 }, scene: 'path',
    fig: "Jumlahnya: −2, +4",
  },
  {
    kicker: '4.3', title: "Langkah yang menentukan", sub: "jauh daripada keseimbangan, dan hampir dengannya",
    body: `
      <p class="lede">Yang penting dalam sel ialah Δ<i>G</i>, bukan Δ<i>G</i>′°. Apabila diukur dalam sel darah merah, tujuh langkah glikolisis berada hampir dengan keseimbangan dan tiga jauh daripadanya.</p>
      <table class="data">
        <tr><th>langkah</th><th>Δ<i>G</i>′° (kJ/mol)</th><th>Δ<i>G</i> dalam sel darah merah</th></tr>
        ${M.STEPS.map(s => `<tr><td>${s[0]}</td><td>${sgn(s[3])}</td><td>${sgn(s[4])}</td></tr>`).join('')}
      </table>
      <p><b>Hampir dengan keseimbangan</b> (Δ<i>G</i> hampir 0): langkah ini berjalan ke arah mana sahaja yang ditolak oleh kepekatan. Aldolase ialah kes yang ketara: Δ<i>G</i>′° = +${ald[3]} kJ/mol, sangat tidak menguntungkan di atas kertas, namun ${sgn(ald[4])} kJ/mol dalam sel, kerana hasilnya dikekalkan pada kepekatan yang sangat rendah (dua hasil daripada satu substrat menjadikan <i>Q</i> kecil).</p>
      <p><b>Jauh daripada keseimbangan</b>: langkah 1 (heksokinase), 3 (fosfofruktokinase-1) dan 10 (piruvat kinase). Ia secara berkesan tidak berbalik, ia memberi arah kepada laluan, dan di sinilah laluan itu <b>dikawal selia</b>: mengubah aktiviti enzim yang hampir dengan keseimbangan hampir tidak mengubah fluks, tetapi ketiga-tiga ini mengawalnya.</p>
      <p>Sepanjang keseluruhan laluan, nilai Δ<i>G</i>′° dalam jadual (dengan langkah 6–10 dikira dua kali) berjumlah ${f1(M.sumDG0)} kJ/mol, dan Δ<i>G</i> berjumlah ${f1(M.sumDG)} kJ/mol. Glikolisis berjalan menurun sepanjang jalan.</p>`,
    cam: { target: [ST.profile, -1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'irrev', look: {}, scene: 'profile',
    fig: "ΔG bagi setiap langkah, dalam sel darah merah",
  },
  {
    kicker: '4.4', title: "Mengawal selia glikolisis", sub: "fosfofruktokinase-1 membaca tenaga sel",
    body: `
      <p class="lede">Sel menjalankan glikolisis dengan pantas apabila ia memerlukan ATP dan perlahan apabila ia mempunyai banyak. Titik kawalan utama ialah fosfofruktokinase-1 (PFK-1), langkah pertama yang tertentu kepada glikolisis sahaja.</p>
      <ul>
        <li><b>ATP</b> ialah substrat PFK-1 dan juga perencat alosterik: pada kepekatan tinggi ia mengikat tapak pengawalaturan dan menaikkan <i>K</i><sub>0.5</sub> enzim bagi fruktosa 6-fosfat. Dalam rajah (nombor hipotesis), <i>K</i><sub>0.5</sub> berayun antara ${M.PFK.lowATP} dan ${M.PFK.highATP} mM.</li>
        <li><b>AMP</b> dan <b>ADP</b>, yang meningkat apabila ATP digunakan, melegakan perencatan. Oleh sebab adenilat kinase mengekalkan 2 ADP ⇌ ATP + AMP hampir dengan keseimbangan, penurunan kecil dalam ATP memberi peningkatan relatif yang besar dalam AMP: isyarat yang peka.</li>
        <li><b>Sitrat</b>, tanda bahawa kitar asid sitrik penuh, merencat PFK-1.</li>
        <li><b>Fruktosa 2,6-bisfosfat</b>, dihasilkan apabila gula darah tinggi (diisyaratkan oleh insulin), ialah pengaktif yang kuat dalam hati.</li>
      </ul>
      <p>Pada ${M.PFK.highATP / 2} mM fruktosa 6-fosfat, enzim berjalan pada ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.lowATP) * 100)}% daripada maksimumnya apabila ATP rendah, dan ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.highATP) * 100)}% apabila ATP tinggi.</p>
      <p>Dua langkah tak berbalik yang lain juga dikawal selia: heksokinase direncat oleh hasilnya sendiri, glukosa 6-fosfat; piruvat kinase direncat oleh ATP dan alanina dan diaktifkan oleh fruktosa 1,6-bisfosfat (pengaktifan <b>suap depan</b> daripada langkah sebelumnya).</p>`,
    cam: { target: [ST.pfk, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pfkNow', look: {}, scene: 'pfk',
    fig: "ATP memperlahankan PFK-1",
  },
  {
    kicker: '4.5', title: "Penapaian", sub: "menjana semula NAD⁺ tanpa oksigen",
    body: `
      <p class="lede">Langkah 6 memerlukan NAD<sup>+</sup>, dan sel hanya mempunyai sedikit. Tanpa oksigen untuk mengoksidakan semula NADH, glikolisis akan berhenti dalam beberapa saat melainkan sel menemui cara lain untuk menyerahkan elektron.</p>
      <p>Jawapannya ialah menyerahkannya kepada piruvat. Dalam <b>penapaian asid laktik</b> (otot semasa pecutan, sel darah merah, banyak bakteria), laktat dehidrogenase menurunkan piruvat kepada laktat:</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \mathrm{NADH} + \mathrm{H^+} \rightarrow \text{lactate} + \mathrm{NAD^+}, \qquad \Delta G'^\circ = ${M.LDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>Rajah ialah gelung itu: NAD<sup>+</sup> (putih) mengambil elektron pada GAPDH dan menjadi NADH (biru); NADH memberikannya kepada piruvat pada LDH dan menjadi NAD<sup>+</sup> semula. Tiada NADH bersih dihasilkan, dan sel mengekalkan <b>2 ATP</b> bagi setiap glukosa daripada glikolisis.</p>
      <p>Dalam <b>penapaian alkohol</b> (yis), piruvat mula-mula dinyahkarboksilkan kepada asetaldehid, membebaskan CO<sub>2</sub>, dan asetaldehid diturunkan kepada etanol oleh NADH. CO<sub>2</sub> menaikkan roti; etanol terdapat dalam bir dan wain.</p>
      <p>Dua ATP bagi setiap glukosa ialah hasil yang kecil. Mengoksidakan glukosa sepenuhnya dengan oksigen memberi kira-kira 30 hingga 32 (Bab 6), jadi sel yang menapai membakar glukosa kira-kira lima belas kali lebih pantas untuk mendapat ATP yang sama. Laktat yang dihasilkan oleh otot pergi ke hati, yang menukarnya kembali kepada glukosa: <b>kitar Cori</b>.</p>`,
    cam: { target: [ST.ferm, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'carriers', look: {}, scene: 'ferm',
    fig: "NAD⁺ dan NADH, berputar-putar",
  },
  {
    kicker: '4.6', title: "Glukoneogenesis", sub: "menghasilkan glukosa dengan mengelilingi langkah tak berbalik",
    body: `
      <p class="lede">Hati dan ginjal menghasilkan glukosa daripada piruvat, laktat, gliserol dan kebanyakan asid amino. Ia menggunakan tujuh langkah glikolisis yang berbalik secara songsang dan enzim baharu untuk mengelilingi tiga yang tidak boleh diterbalikkan.</p>
      <table class="data">
        <tr><th>lencongan</th><th>enzim</th><th>mengelilingi</th></tr>
        ${M.BYPASS.map(([r, e, s]) => `<tr><td>${r}</td><td>${e}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Lencongan pertama mengambil dua langkah dan dua petak: piruvat karboksilase, dalam mitokondrion, menggunakan ATP untuk menambah CO<sub>2</sub> dan menghasilkan oksaloasetat; PEP karboksikinase menggunakan GTP untuk menyingkirkannya semula dan menghasilkan PEP. Membelanjakan tenaga dua kali itulah yang menjadikan arah songsang menguntungkan.</p>
      <p><b>Kosnya.</b> Dua piruvat kepada satu glukosa memerlukan ${M.GNG.atp} ATP, ${M.GNG.gtp} GTP dan ${M.GNG.nadh} NADH, berbanding 2 ATP dan 2 NADH yang diberikan glikolisis dalam arah lain. Empat ikatan fosfoanhidrida tambahan itu ialah harga untuk menjadikan kedua-dua arah berjalan menurun.</p>
      <p><b>Pengawalaturan salingan.</b> Jika kedua-dua laluan berjalan serentak, sel hanya akan membakar ATP dalam <b>kitar sia-sia</b>. Jadi isyarat yang mempercepat satu memperlahankan yang lain: fruktosa 2,6-bisfosfat dan AMP mengaktifkan PFK-1 dan merencat fruktosa 1,6-bisfosfatase; asetil-CoA mengaktifkan piruvat karboksilase sambil merencat pengoksidaan piruvat.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'bypass', look: { gng: 1 }, scene: 'path',
    fig: "Tiga lencongan menyokong laluan",
  },
];

export const PLATES = {
  adenosine: { text: "Adenosina: bes adenina bercantum dengan gula ribosa. Fosfat tergantung pada karbon 5′ ribosa.", facts: () => [] },
  phosphates: { text: "Fosfat α dan β. Dalam ADP, fosfat β ialah hujung rantai.", facts: () => [] },
  gamma: { text: "Fosfat γ: dipindahkan kepada molekul lain, atau dibebaskan sebagai fosfat tak organik (Pi).", facts: () => [["ΔG°′ hidrolisis", `${A.dG0} kJ/mol`], ["ΔG dalam sel darah merah", `${f1(M.dGcell)} kJ/mol`]] },
  dgbars: { text: "Tindak balas yang sama, dua perubahan tenaga bebas: pada 1 M bagi segala-galanya, dan pada kepekatan yang dikekalkan sel.", facts: () => [["ATP, ADP, Pi", `${A.atp * 1e3}, ${A.adp * 1e3}, ${A.pi * 1e3} mM`]] },
  stations: { text: "Sepuluh perantara dari glukosa ke piruvat. Setiap satu selepas glukosa membawa fosfat, yang mengekalkannya di dalam sel.", facts: () => [] },
  carbons: { text: "Enam karbon glukosa. Selepas aldolase dan trios fosfat isomerase, dua molekul tiga karbon yang serupa meneruskan bersama.", facts: s => { const t = M.tally(s.c); return [["langkah selesai", `${t.k} of ${M.MOVES.length}`]]; } },
  energy: { text: "Tenaga masuk dan keluar, bagi setiap glukosa: 2 ATP digunakan (merah), 4 ATP dan 2 NADH dihasilkan (biru).", facts: s => { const t = M.tally(s.c); return [["ATP bersih", sgn(t.atp) || '0'], ['NADH', `${t.nadh}`]]; } },
  bypass: { text: "Tiga lencongan yang diambil glukoneogenesis mengelilingi langkah tak berbalik glikolisis.", facts: () => M.BYPASS.map(([, e, s]) => [s, e]) },
  irrev: { text: "Heksokinase, fosfofruktokinase-1 dan piruvat kinase: ΔG negatif yang besar dalam sel. Ini menentukan arah dan dikawal selia.", facts: () => M.STEPS.filter(s => M.IRREV.includes(s[0])).map(s => [s[2], `${s[4]} kJ/mol`]) },
  rev: { text: "Langkah lain: ΔG hampir sifar, jadi enzim yang sama berfungsi untuk glukoneogenesis secara songsang.", facts: () => [] },
  lowATP: { text: "PFK-1 apabila ATP rendah: afiniti tinggi untuk fruktosa 6-fosfat, jadi glikolisis berjalan.", facts: () => [['K0.5', `${M.PFK.lowATP} mM`]] },
  highATP: { text: "PFK-1 apabila ATP tinggi: ATP pada tapak pengawalaturan merendahkan afinitinya, jadi glikolisis memperlahan.", facts: () => [['K0.5', `${M.PFK.highATP} mM`]] },
  pfkNow: { text: "PFK-1 apabila cas tenaga sel naik dan turun.", facts: s => [['K0.5', `${f1(M.pfkK(s.c))} mM`]] },
  loop: { text: "Laluan yang diambil NAD⁺: diturunkan dalam glikolisis, dioksidakan semula oleh penapaian.", facts: () => [] },
  gapdh: { text: "Gliseraldehid 3-fosfat dehidrogenase, langkah 6: satu-satunya pengoksidaan dalam glikolisis.", facts: () => [['makes', "2 NADH bagi setiap glukosa"]] },
  ldh: { text: "Laktat dehidrogenase: piruvat mengambil elektron NADH dan menjadi laktat.", facts: () => [['ΔG°′', `${M.LDH.dG0} kJ/mol`]] },
  carriers: { text: "NAD⁺ (putih) dan NADH (biru): satu pembawa, mengulang-alik elektron daripada GAPDH kepada LDH.", facts: () => [] },
};
