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
    kicker: "Bab 4", title: "Glikolisis", sub: "glukosa terbelah, ATP terbentuk, NAD⁺ terpakai",
    body: `
      <p class="lede">Glikolisis membelah satu glukosa menjadi dua piruvat dalam sepuluh langkah, di sitosol hampir setiap sel di Bumi. Ia tidak memerlukan oksigen, dan menghasilkan dua ATP.</p>
      <p>Gambar ini mengikuti enam karbon glukosa (hitam) menuruni lintasan. Pada lima langkah pertama, <b>fase persiapan</b>, sel <i>mengeluarkan</i> dua ATP untuk memasang fosfat (merah) pada gula, lalu memotongnya menjadi dua bagian berkarbon tiga. Pada lima langkah terakhir, <b>fase hasil</b>, setiap bagian dioksidasi dan menghasilkan dua ATP, jadi empat seluruhnya, dan satu NADH.</p>
      <div class="eq">${tex(String.raw`\text{glucose} + 2\,\mathrm{NAD^+} + 2\,\mathrm{ADP} + 2\,\mathrm{P_i} \rightarrow 2\,\text{pyruvate} + 2\,\mathrm{NADH} + 2\,\mathrm{H^+} + 2\,\mathrm{ATP} + 2\,\mathrm{H_2O}`)}</div>
      <p>Bab ini dimulai dengan pembukuan energi bebas yang menjalankan metabolisme, lalu menelusuri lintasannya, menemukan tiga langkah yang menentukan arah dan kecepatannya, mengikuti apa yang terjadi pada NADH ketika tidak ada oksigen, dan berakhir dengan lintasan yang berjalan ke arah sebaliknya: <b>glukoneogenesis</b>.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'carbons', look: { gng: 0 }, scene: 'path',
    fig: "Glukosa, menuruni sepuluh langkah",
  },
  {
    kicker: '4.1', title: "Energi bebas dan ATP", sub: "ΔG = ΔG°′ + RT ln Q",
    body: `
      <p class="lede">Reaksi berjalan maju hanya jika perubahan energi bebasnya negatif. Dalam sel, perubahan itu bergantung pada konsentrasi, bukan hanya pada nilai standar dalam tabel.</p>
      <div class="eq">${tex(String.raw`\Delta G = \Delta G'^\circ + RT \ln Q, \qquad \Delta G'^\circ = -RT\ln K'_{eq}`)}</div>
      <p>Δ<i>G</i>′° adalah perubahan pada kondisi standar biokimia (1 M untuk segalanya, pH 7). <i>Q</i> adalah perbandingan produk terhadap pereaksi yang sebenarnya ada. Pada kesetimbangan Δ<i>G</i> = 0.</p>
      <p><b>ATP</b> membawa energi bebas antar reaksi. Melepas fosfat ujungnya (γ) membebaskan banyak energi: Δ<i>G</i>′° = ${A.dG0} kJ/mol (<i>K</i>′<sub>eq</sub> ≈ ${sci(keqATP)} pada 37 °C). Produknya distabilkan oleh resonansi dan oleh berkurangnya kerapatan muatan negatif.</p>
      <p><b>Contoh soal.</b> Pada sel darah merah manusia, [ATP] = ${A.atp * 1e3} mM, [ADP] = ${A.adp * 1e3} mM, [P<sub>i</sub>] = ${A.pi * 1e3} mM. Pada 37 °C, <i>RT</i> = ${f2(M.RT)} kJ/mol:</p>
      <div class="eq">${tex(String.raw`\Delta G = ${A.dG0} + ${f2(M.RT)}\ln\frac{(${A.adp * 1e3}\times10^{-3})(${A.pi * 1e3}\times10^{-3})}{${A.atp * 1e3}\times10^{-3}} = ${A.dG0} + (${f1(M.RT * lnQ)}) = ${f1(M.dGcell)}\ \text{kJ/mol}`)}</div>
      <p>Sel menjaga ATP jauh dari kesetimbangan dengan ADP, sehingga hidrolisisnya membebaskan jauh lebih banyak daripada nilai tabel. Itulah energi bebas yang dibelanjakan sel.</p>
      <p><b>Penggandengan.</b> Reaksi yang tidak menguntungkan berjalan maju ketika berbagi zat antara dengan reaksi yang menguntungkan, sehingga kedua Δ<i>G</i> dijumlahkan. Glukosa + P<sub>i</sub> → glukosa 6-fosfat (+13.8 kJ/mol) tidak berjalan; glukosa + ATP → glukosa 6-fosfat + ADP berjalan (${M.STEPS[0][3]} kJ/mol), yaitu langkah pertama glikolisis.</p>`,
    cam: { target: [ST.atp - 0.6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'gamma', look: {}, scene: 'atp',
    fig: "ATP, melepas dan memperoleh kembali fosfat γ-nya",
  },
  {
    kicker: '4.2', title: "Sepuluh langkah", sub: "menanam dua ATP, memanen empat",
    body: `
      <p class="lede">Setiap langkah dikatalisis oleh enzimnya sendiri. Logikanya adalah menjebak glukosa, membelahnya sama rata, lalu memindahkan gugus fosfat ke ADP.</p>
      <table class="data">
        <tr><th>langkah</th><th>enzim</th><th>yang terjadi</th></tr>
        <tr><td>1</td><td>heksokinase</td><td>ATP memfosforilasi glukosa, menjebaknya di dalam sel</td></tr>
        <tr><td>2</td><td>fosfoheksosa isomerase</td><td>glukosa 6-P menjadi fruktosa 6-P</td></tr>
        <tr><td>3</td><td>fosfofruktokinase-1</td><td>ATP kedua dipakai: fruktosa 1,6-bisfosfat (langkah penentu)</td></tr>
        <tr><td>4</td><td>aldolase</td><td>gula berkarbon enam dipotong menjadi dua triosa</td></tr>
        <tr><td>5</td><td>triosa fosfat isomerase</td><td>DHAP menjadi gliseraldehida 3-P, sehingga kedua bagian berlanjut</td></tr>
        <tr><td>6</td><td>gliseraldehida 3-P dehidrogenase</td><td>oksidasi: NAD<sup>+</sup> menjadi NADH, dan P<sub>i</sub> ditambahkan</td></tr>
        <tr><td>7</td><td>fosfogliserat kinase</td><td>1,3-BPG memberikan fosfat ke ADP: ATP</td></tr>
        <tr><td>8</td><td>fosfogliserat mutase</td><td>fosfat berpindah dari C-3 ke C-2</td></tr>
        <tr><td>9</td><td>enolase</td><td>air dilepas: fosfoenolpiruvat (PEP)</td></tr>
        <tr><td>10</td><td>piruvat kinase</td><td>PEP memberikan fosfatnya ke ADP: ATP</td></tr>
      </table>
      <p>Langkah 6 sampai 10 terjadi dua kali per glukosa. Langkah 7 dan 10 adalah <b>fosforilasi tingkat substrat</b>: fosfat yang diteruskan langsung dari substrat berenergi tinggi ke ADP. Hitungannya: −2 ATP pada langkah 1 dan 3, +2 pada langkah 7 dan +2 pada langkah 10, bersih <b>2 ATP</b>, ditambah <b>2 NADH</b> dari langkah 6.</p>
      <p>Piruvat masih menyimpan sebagian besar energi glukosa. Dengan oksigen, ia berlanjut ke siklus asam sitrat (Bab 5); tanpa oksigen, ia direduksi (halaman 4.5).</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'energy', look: { gng: 0 }, scene: 'path',
    fig: "Hitungannya: −2, +4",
  },
  {
    kicker: '4.3', title: "Langkah mana yang menentukan", sub: "jauh dari kesetimbangan, dan dekat dengannya",
    body: `
      <p class="lede">Yang penting dalam sel adalah Δ<i>G</i>, bukan Δ<i>G</i>′°. Menurut pengukuran pada sel darah merah, tujuh langkah glikolisis berada dekat kesetimbangan dan tiga langkah jauh darinya.</p>
      <table class="data">
        <tr><th>langkah</th><th>Δ<i>G</i>′° (kJ/mol)</th><th>Δ<i>G</i> pada sel darah merah</th></tr>
        ${M.STEPS.map(s => `<tr><td>${s[0]}</td><td>${sgn(s[3])}</td><td>${sgn(s[4])}</td></tr>`).join('')}
      </table>
      <p><b>Dekat kesetimbangan</b> (Δ<i>G</i> mendekati 0): langkah-langkah ini berjalan ke arah mana pun yang didorong oleh konsentrasi. Aldolase adalah kasus yang mencolok: Δ<i>G</i>′° = +${ald[3]} kJ/mol, sangat tidak menguntungkan di atas kertas, namun ${sgn(ald[4])} kJ/mol di dalam sel, karena produknya dijaga pada konsentrasi yang sangat rendah (dua produk dari satu substrat membuat <i>Q</i> kecil).</p>
      <p><b>Jauh dari kesetimbangan</b>: langkah 1 (heksokinase), 3 (fosfofruktokinase-1), dan 10 (piruvat kinase). Langkah-langkah ini praktis tidak dapat dibalik, memberi arah pada lintasan, dan di sinilah lintasan <b>diatur</b>: mengubah aktivitas enzim yang dekat kesetimbangan hampir tidak mengubah fluks, tetapi ketiga langkah ini mengendalikannya.</p>
      <p>Pada seluruh lintasan, nilai Δ<i>G</i>′° dalam tabel (menghitung langkah 6–10 dua kali) berjumlah ${f1(M.sumDG0)} kJ/mol, dan nilai Δ<i>G</i> berjumlah ${f1(M.sumDG)} kJ/mol. Glikolisis berjalan menuruni gradien sepanjang jalan.</p>`,
    cam: { target: [ST.profile, -1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'irrev', look: {}, scene: 'profile',
    fig: "ΔG setiap langkah, pada sel darah merah",
  },
  {
    kicker: '4.4', title: "Mengatur glikolisis", sub: "fosfofruktokinase-1 membaca energi sel",
    body: `
      <p class="lede">Sel menjalankan glikolisis dengan cepat ketika membutuhkan ATP dan lambat ketika ATP berlimpah. Titik kendali utamanya adalah fosfofruktokinase-1 (PFK-1), langkah pertama yang hanya menuju glikolisis.</p>
      <ul>
        <li><b>ATP</b> adalah substrat PFK-1 sekaligus inhibitor alosterik: pada konsentrasi tinggi ia mengikat sisi regulator dan menaikkan <i>K</i><sub>0.5</sub> enzim untuk fruktosa 6-fosfat. Pada gambar (angka hipotetis), <i>K</i><sub>0.5</sub> berayun antara ${M.PFK.lowATP} dan ${M.PFK.highATP} mM.</li>
        <li><b>AMP</b> dan <b>ADP</b>, yang naik ketika ATP dipakai, meniadakan penghambatan itu. Karena adenilat kinase menjaga 2 ADP ⇌ ATP + AMP dekat kesetimbangan, penurunan kecil pada ATP menghasilkan kenaikan relatif yang besar pada AMP: sinyal yang peka.</li>
        <li><b>Sitrat</b>, tanda bahwa siklus asam sitrat penuh, menghambat PFK-1.</li>
        <li><b>Fruktosa 2,6-bisfosfat</b>, yang dibuat ketika gula darah tinggi (disinyalkan oleh insulin), adalah aktivator kuat di hati.</li>
      </ul>
      <p>Pada fruktosa 6-fosfat ${M.PFK.highATP / 2} mM, enzim berjalan pada ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.lowATP) * 100)}% dari maksimumnya ketika ATP rendah, dan ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.highATP) * 100)}% ketika ATP tinggi.</p>
      <p>Dua langkah tak terbalikkan lainnya juga diatur: heksokinase dihambat oleh produknya sendiri, glukosa 6-fosfat; piruvat kinase dihambat oleh ATP dan alanin serta diaktifkan oleh fruktosa 1,6-bisfosfat (aktivasi <b>maju</b> dari langkah sebelumnya).</p>`,
    cam: { target: [ST.pfk, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pfkNow', look: {}, scene: 'pfk',
    fig: "ATP memperlambat PFK-1",
  },
  {
    kicker: '4.5', title: "Fermentasi", sub: "meregenerasi NAD⁺ tanpa oksigen",
    body: `
      <p class="lede">Langkah 6 memerlukan NAD<sup>+</sup>, dan sel hanya memilikinya dalam jumlah kecil. Tanpa oksigen untuk mengoksidasi kembali NADH, glikolisis akan berhenti dalam hitungan detik kecuali sel menemukan cara lain untuk melepaskan elektron.</p>
      <p>Jawabannya adalah menyerahkannya kepada piruvat. Pada <b>fermentasi asam laktat</b> (otot saat berlari cepat, sel darah merah, banyak bakteri), laktat dehidrogenase mereduksi piruvat menjadi laktat:</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \mathrm{NADH} + \mathrm{H^+} \rightarrow \text{lactate} + \mathrm{NAD^+}, \qquad \Delta G'^\circ = ${M.LDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>Gambar ini adalah lingkarannya: NAD<sup>+</sup> (putih) menerima elektron pada GAPDH dan menjadi NADH (biru); NADH memberikannya kepada piruvat pada LDH dan menjadi NAD<sup>+</sup> lagi. Tidak ada NADH bersih yang dibuat, dan sel mempertahankan <b>2 ATP</b> per glukosa dari glikolisis.</p>
      <p>Pada <b>fermentasi alkohol</b> (ragi), piruvat pertama-tama didekarboksilasi menjadi asetaldehida, melepaskan CO<sub>2</sub>, dan asetaldehida direduksi menjadi etanol oleh NADH. CO<sub>2</sub> membuat roti mengembang; etanol ada dalam bir dan anggur.</p>
      <p>Dua ATP per glukosa adalah hasil yang kecil. Mengoksidasi glukosa sepenuhnya dengan oksigen menghasilkan sekitar 30 sampai 32 (Bab 6), sehingga sel yang berfermentasi membakar glukosa sekitar lima belas kali lebih cepat untuk mendapatkan ATP yang sama. Laktat yang dibuat otot pergi ke hati, yang mengubahnya kembali menjadi glukosa: <b>siklus Cori</b>.</p>`,
    cam: { target: [ST.ferm, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'carriers', look: {}, scene: 'ferm',
    fig: "NAD⁺ dan NADH, berputar-putar",
  },
  {
    kicker: '4.6', title: "Glukoneogenesis", sub: "membuat glukosa dengan memutari langkah-langkah tak terbalikkan",
    body: `
      <p class="lede">Hati dan ginjal membuat glukosa dari piruvat, laktat, gliserol, dan sebagian besar asam amino. Mereka memakai tujuh langkah glikolisis yang reversibel secara terbalik dan enzim baru untuk mengitari tiga langkah yang tidak dapat dibalik.</p>
      <table class="data">
        <tr><th>jalan pintas</th><th>enzim</th><th>mengitari</th></tr>
        ${M.BYPASS.map(([r, e, s]) => `<tr><td>${r}</td><td>${e}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Jalan pintas pertama memerlukan dua langkah dan dua kompartemen: piruvat karboksilase, di mitokondrion, memakai ATP untuk menambahkan CO<sub>2</sub> dan membentuk oksaloasetat; PEP karboksikinase memakai GTP untuk melepasnya lagi dan membentuk PEP. Mengeluarkan energi dua kali itulah yang membuat arah sebaliknya menguntungkan.</p>
      <p><b>Biayanya.</b> Dua piruvat menjadi satu glukosa memerlukan ${M.GNG.atp} ATP, ${M.GNG.gtp} GTP, dan ${M.GNG.nadh} NADH, dibandingkan 2 ATP dan 2 NADH yang dihasilkan glikolisis pada arah sebaliknya. Empat ikatan fosfoanhidrida tambahan itu adalah harga agar kedua arah berjalan menuruni gradien.</p>
      <p><b>Pengaturan timbal balik.</b> Jika kedua lintasan berjalan sekaligus, sel hanya akan membakar ATP dalam <b>siklus sia-sia</b>. Jadi sinyal yang mempercepat satu lintasan memperlambat yang lain: fruktosa 2,6-bisfosfat dan AMP mengaktifkan PFK-1 dan menghambat fruktosa 1,6-bisfosfatase; asetil-KoA mengaktifkan piruvat karboksilase sambil menghambat oksidasi piruvat.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'bypass', look: { gng: 1 }, scene: 'path',
    fig: "Tiga jalan pintas menaiki kembali lintasan",
  },
];

export const PLATES = {
  adenosine: { text: "Adenosin: basa adenin yang terikat pada gula ribosa. Fosfat-fosfatnya menggantung pada karbon 5′ ribosa.", facts: () => [] },
  phosphates: { text: "Fosfat α dan β. Pada ADP, fosfat β adalah ujung rantai.", facts: () => [] },
  gamma: { text: "Fosfat γ: dipindahkan ke molekul lain, atau dilepas sebagai fosfat anorganik (Pi).", facts: () => [["ΔG°′ hidrolisis", `${A.dG0} kJ/mol`], ["ΔG pada sel darah merah", `${f1(M.dGcell)} kJ/mol`]] },
  dgbars: { text: "Reaksi yang sama, dua perubahan energi bebas: pada 1 M untuk segalanya, dan pada konsentrasi yang dijaga sel.", facts: () => [["ATP, ADP, Pi", `${A.atp * 1e3}, ${A.adp * 1e3}, ${A.pi * 1e3} mM`]] },
  stations: { text: "Sepuluh zat antara dari glukosa hingga piruvat. Setiap zat setelah glukosa membawa fosfat, yang menahannya di dalam sel.", facts: () => [] },
  carbons: { text: "Enam karbon glukosa. Setelah aldolase dan triosa fosfat isomerase, dua molekul berkarbon tiga yang identik berlanjut bersama.", facts: s => { const t = M.tally(s.c); return [["langkah selesai", `${t.k} of ${M.MOVES.length}`]]; } },
  energy: { text: "Energi masuk dan keluar, per glukosa: 2 ATP dipakai (merah), 4 ATP dan 2 NADH dibentuk (biru).", facts: s => { const t = M.tally(s.c); return [["ATP bersih", sgn(t.atp) || '0'], ['NADH', `${t.nadh}`]]; } },
  bypass: { text: "Tiga jalan memutar yang ditempuh glukoneogenesis di sekitar langkah-langkah glikolisis yang tak terbalikkan.", facts: () => M.BYPASS.map(([, e, s]) => [s, e]) },
  irrev: { text: "Heksokinase, fosfofruktokinase-1, dan piruvat kinase: ΔG negatif besar di dalam sel. Ketiganya menentukan arah dan diatur.", facts: () => M.STEPS.filter(s => M.IRREV.includes(s[0])).map(s => [s[2], `${s[4]} kJ/mol`]) },
  rev: { text: "Langkah-langkah lainnya: ΔG mendekati nol, sehingga enzim yang sama melayani glukoneogenesis secara terbalik.", facts: () => [] },
  lowATP: { text: "PFK-1 ketika ATP rendah: afinitas tinggi terhadap fruktosa 6-fosfat, sehingga glikolisis berjalan.", facts: () => [['K0.5', `${M.PFK.lowATP} mM`]] },
  highATP: { text: "PFK-1 ketika ATP tinggi: ATP pada sisi regulator menurunkan afinitasnya, sehingga glikolisis melambat.", facts: () => [['K0.5', `${M.PFK.highATP} mM`]] },
  pfkNow: { text: "PFK-1 ketika muatan energi sel naik dan turun.", facts: s => [['K0.5', `${f1(M.pfkK(s.c))} mM`]] },
  loop: { text: "Jalur yang ditempuh NAD⁺: direduksi pada glikolisis, dioksidasi kembali oleh fermentasi.", facts: () => [] },
  gapdh: { text: "Gliseraldehida 3-fosfat dehidrogenase, langkah 6: satu-satunya oksidasi dalam glikolisis.", facts: () => [['makes', "2 NADH per glukosa"]] },
  ldh: { text: "Laktat dehidrogenase: piruvat menerima elektron NADH dan menjadi laktat.", facts: () => [['ΔG°′', `${M.LDH.dG0} kJ/mol`]] },
  carriers: { text: "NAD⁺ (putih) dan NADH (biru): satu pembawa yang mengangkut elektron dari GAPDH ke LDH.", facts: () => [] },
};
