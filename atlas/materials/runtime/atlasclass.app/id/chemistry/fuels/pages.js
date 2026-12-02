// The chapter, page by page (IB Chemistry Reactivity 1.3, energy from fuels): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const FU = M.FUELS, CH4 = FU.ch4, OCT = FU.oct, ETH = FU.eth, H2 = FU.h2, MEOH = FU.meoh;
const CO2 = "CO<sub>2</sub>", H2O = "H<sub>2</sub>O", O2 = "O<sub>2</sub>";
const ROW = k => `<tr><td>${FU[k].name}</td><td>${FU[k].f}</td><td>${f(FU[k].dHc, 0)}</td><td>${f(M.specE(k))}</td><td>${FU[k].rho ? f(M.densE(k)) : '–'}</td></tr>`;
const CO2KG = 1000 / CH4.M * M.M_CO2 / 1000;                               // kg CO₂ per kg methane
const OCT_L = 1000 * OCT.rho / OCT.M, OCT_CO2 = OCT_L * 8 * M.M_CO2 / 1000;   // mol per liter; kg CO₂ per liter

export const PAGES = [
  {
    kicker: "Bab 11", title: "Energi dari bahan bakar", sub: "membakar, menyimpan, dan mengubah energi kimia",
    body: `
      <p class="lede">Bahan bakar adalah zat yang melepaskan energi yang berguna ketika bereaksi, biasanya dengan oksigen. Sebagian besar energi dunia masih berasal dari pembakaran senyawa karbon.</p>
      <p>Pada gambar, metana, komponen utama gas alam, terbakar. Dengan oksigen yang cukup, setiap atom karbon berakhir sebagai karbon dioksida dan ${f(-CH4.dHc, 0)} kJ dilepaskan per mol metana. Dengan oksigen yang terlalu sedikit, sebagian karbon berhenti pada karbon monoksida, dan energi yang keluar lebih sedikit.</p>
      <p>Bab ini, untuk IB Chemistry, membahas pembakaran sempurna dan tak sempurna, bahan bakar fosil, cara membandingkan bahan bakar menurut energi spesifik dan kerapatan energi, karbon dioksida yang mereka lepaskan, biofuel yang dibuat melalui fotosintesis, dan sel bahan bakar, yang mengubah energi bahan bakar menjadi listrik tanpa membakarnya.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'complete', look: {}, scene: 'burn',
    fig: "Metana terbakar",
  },
  {
    kicker: "Reaktivitas 1.3 · IB Chemistry", title: "Pembakaran sempurna dan tidak sempurna", sub: "ke mana karbon berakhir",
    body: `
      <p class="lede">Pembakaran adalah reaksi eksotermik bahan bakar dengan oksigen. Ketika senyawa karbon terbakar dalam oksigen yang melimpah, pembakarannya <b>sempurna</b>: produknya karbon dioksida dan air.</p>
      <div class="eq">${tex(String.raw`\text{CH}_4(g) + 2\,\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\,\text{H}_2\text{O}(l) \qquad \Delta H = ${t(CH4.dHc, 0)}\ \text{kJ mol}^{-1}`)}</div>
      <p>Dengan pasokan oksigen terbatas, pembakaran menjadi <b>tak sempurna</b>. Hidrogen tetap menjadi air, tetapi sebagian karbon tersisa sebagai karbon monoksida, CO, atau sebagai karbon itu sendiri, C, yang tampak sebagai jelaga:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}2\,\text{CH}_4 + 3\,\text{O}_2 &\rightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O} \\ \text{CH}_4 + \text{O}_2 &\rightarrow \text{C} + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Pembakaran tak sempurna melepaskan energi lebih sedikit per mol bahan bakar, karena karbonnya tidak teroksidasi sepenuhnya. <b>Contoh.</b> CO terbakar lebih lanjut menjadi CO<sub>2</sub> dengan ΔH = ${f(M.DHC_CO, 0)} kJ mol<sup>−1</sup>, sehingga berhenti di CO berarti melepaskan sebanyak itu saja:</p>
      <div class="eq">${tex(String.raw`${f(-CH4.dHc, 0)} - ${f(-M.DHC_CO, 0)} = ${f(M.Q_CO, 0)}\ \text{kJ per mol CH}_4`)}</div>
      <p>Itu ${f(100 * M.Q_CO / -CH4.dHc, 0)}% dari energinya. Berhenti di jelaga (C terbakar dengan ΔH = ${f(M.DHC_C, 0)} kJ mol<sup>−1</sup>) hanya menyisakan ${f(M.Q_SOOT, 0)} kJ.</p>
      <p>Produknya juga penting. Karbon monoksida beracun: ia mengikat hemoglobin lebih kuat daripada oksigen dan mengurangi pasokan oksigen dalam darah. Gas ini tidak berwarna dan tidak berbau. Partikel jelaga merusak paru-paru dan menghitamkan permukaan. Keduanya adalah tanda bahwa nyala api membutuhkan lebih banyak udara.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'incomplete', look: {}, scene: 'burn',
    fig: "Oksigen cukup, dan terlalu sedikit",
  },
  {
    kicker: "Reaktivitas 1.3 · IB Chemistry", title: "Berapa banyak oksigen", sub: "menyetarakan persamaan pembakaran",
    body: `
      <p class="lede">Untuk menyetarakan persamaan pembakaran, setarakan karbon, lalu hidrogen, dan oksigen terakhir, karena O<sub>2</sub> muncul sendirian. Koefisien setengah diperbolehkan untuk O<sub>2</sub>, atau seluruh persamaan dapat digandakan.</p>
      <p><b>Contoh.</b> Oktana, C<sub>8</sub>H<sub>18</sub>, model untuk bensin. Delapan karbon menghasilkan 8CO<sub>2</sub>; delapan belas hidrogen menghasilkan 9H<sub>2</sub>O. Produknya memuat 16 + 9 = 25 atom oksigen, jadi 12½ O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_8\text{H}_{18} + 12\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO}_2 + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 8\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO} + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 4\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{C} + 9\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Gambar mengikuti model sederhana nyala api dengan pasokan terbatas: oksigen pertama-tama menuju hidrogen, lalu mengubah karbon menjadi CO, dan baru kemudian CO menjadi CO<sub>2</sub>. Di bawah ${M.OCT_CO} mol O<sub>2</sub> per mol oktana, sebagian karbon tersisa sebagai jelaga; antara ${M.OCT_CO} dan ${M.OXY.hi}, CO dan CO<sub>2</sub> berbagi karbon tersebut; pada ${M.OXY.hi}, pembakaran sempurna.</p>
      <p>Nyala api nyata mencampur ketiga produk, tetapi kecenderungannya sama: semakin sedikit oksigen, semakin banyak CO dan jelaga. Itulah sebabnya mesin dan pemanas disetel untuk membakar dengan udara berlebih.</p>`,
    cam: { target: [ST.oxy, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'oxy',
    fig: "Produk terhadap oksigen yang tersedia",
  },
  {
    kicker: "Reaktivitas 1.3 · IB Chemistry", title: "Bahan bakar fosil", sub: "batu bara, minyak mentah, dan gas alam",
    body: `
      <p class="lede">Batu bara, minyak mentah, dan gas alam adalah <b>bahan bakar fosil</b>: sisa organisme yang terkubur jutaan tahun lalu dan diubah oleh panas dan tekanan tanpa udara. Mereka menyimpan energi yang dahulu ditangkap fotosintesis dari sinar matahari.</p>
      <ul><li><b>Batu bara</b> terbentuk dari tumbuhan darat di rawa. Sebagian besar terdiri atas karbon, dengan sedikit hidrogen, oksigen, belerang, dan nitrogen.</li>
      <li><b>Minyak mentah</b> terbentuk dari plankton laut. Ia adalah campuran hidrokarbon, yang dipisahkan dengan distilasi bertingkat menjadi bahan bakar seperti bensin, minyak tanah, dan solar.</li>
      <li><b>Gas alam</b> terbentuk dengan cara yang sama seperti minyak dan ditemukan bersamanya. Sebagian besar berupa metana.</li></ul>
      <p>Semuanya <b>tak terbarukan</b>: terbentuknya jauh lebih lambat daripada pemakaian kita. Keunggulannya adalah energi spesifik yang tinggi, kemudahan pengangkutan (minyak, gas), dan infrastruktur yang sudah ada. Kekurangannya adalah CO<sub>2</sub> yang dilepaskan, polusi seperti SO<sub>2</sub> dari belerang dalam batu bara dan CO dari pembakaran tak sempurna, serta kerusakan akibat penambangannya.</p>
      <p>Perbandingan atom hidrogen terhadap karbon naik dari batu bara ke minyak ke gas. Semakin banyak energi berasal dari pembentukan air daripada CO<sub>2</sub>, itulah sebabnya gas alam melepaskan karbon dioksida paling sedikit untuk setiap megajoule (halaman berikutnya).</p>`,
    cam: { target: [ST.fossil, -0.5, 0], az: 0, el: 6, dist: 27 }, lit: 'gas', look: {}, scene: 'fossil',
    fig: "Tiga bahan bakar fosil",
  },
  {
    kicker: "Reaktivitas 1.3 · IB Chemistry", title: "Energi spesifik dan kerapatan energi", sub: "per kilogram, dan per liter",
    body: `
      <p class="lede">Dua besaran membandingkan bahan bakar. <b>Energi spesifik</b> adalah energi yang dilepaskan per satuan massa; <b>kerapatan energi</b> adalah energi yang dilepaskan per satuan volume.</p>
      <div class="eq">${tex(String.raw`\text{specific energy} = \frac{\text{energy released}}{\text{mass of fuel}} \qquad \text{energy density} = \frac{\text{energy released}}{\text{volume of fuel}}`)}</div>
      <p><b>Contoh.</b> Oktana: ΔH<sub>c</sub> = ${f(OCT.dHc, 0)} kJ mol<sup>−1</sup>, <i>M</i> = ${f(OCT.M, 2)} g mol<sup>−1</sup>, massa jenis ${OCT.rho} g cm<sup>−3</sup>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{specific energy} &= \frac{${f(-OCT.dHc, 0)}\ \text{kJ}}{${f(OCT.M, 2)}\ \text{g}} = ${f(M.specE('oct'), 1)}\ \text{kJ g}^{-1} = ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \\ \text{energy density} &= ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \times ${OCT.rho}\ \text{kg L}^{-1} = ${f(M.densE('oct'), 1)}\ \text{MJ L}^{-1}\end{aligned}`)}</div>
      <table class="data"><tr><th>bahan bakar</th><th></th><th>ΔH<sub>c</sub> (kJ mol<sup>−1</sup>)</th><th>MJ kg<sup>−1</sup></th><th>MJ L<sup>−1</sup></th></tr>${M.SCAT.map(ROW).join('')}</table>
      <p>Hidrogen memiliki energi spesifik tertinggi dengan selisih jauh, ${f(M.specE('h2'), 0)} MJ kg<sup>−1</sup>, tetapi bahkan setelah dicairkan pada −253 °C ia begitu ringan (${H2.rho} g cm<sup>−3</sup>) sehingga kerapatan energinya hanya ${f(M.densE('h2'), 1)} MJ L<sup>−1</sup>, kurang dari sepertiga kerapatan energi oktana. Metana di sini dihitung sebagai gas alam cair; sebagai gas, keduanya akan beberapa ratus kali lebih rendah per liter.</p>
      <p>Energi spesifik penting ketika massa itu mahal, seperti pada pesawat dan roket; kerapatan energi penting ketika ruang terbatas, seperti pada tangki mobil. Etanol dan metanol sudah mengandung oksigen, sehingga melepaskan lebih sedikit per gram daripada hidrokarbon.</p>`,
    cam: { target: [ST.energy, -0.7, 0], az: 0, el: 6, dist: 29 }, lit: 'scatMarker', look: {}, scene: 'energy',
    fig: "Per kilogram terhadap per liter",
  },
  {
    kicker: "Reaktivitas 1.3 · IB Chemistry", title: "Karbon dioksida dan iklim", sub: "karbon dalam setiap bahan bakar pergi ke suatu tempat",
    body: `
      <p class="lede">Setiap atom karbon dalam bahan bakar yang terbakar sempurna menjadi satu molekul CO<sub>2</sub>. Membakar bahan bakar fosil mengembalikan ke atmosfer, dalam hitungan dekade, karbon yang terkubur selama jutaan tahun.</p>
      <p><b>Contoh.</b> Membakar 1.00 kg metana:</p>
      <div class="eq">${tex(String.raw`n = \frac{1000}{${f(CH4.M, 2)}} = ${f(1000 / CH4.M, 1)}\ \text{mol} \qquad m_{\text{CO}_2} = ${f(1000 / CH4.M, 1)} \times ${f(M.M_CO2, 2)} = ${f(CO2KG * 1000, 0)}\ \text{g}`)}</div>
      <p>Jadi setiap kilogram metana menghasilkan ${f(CO2KG, 2)} kg CO<sub>2</sub>: lebih besar daripada massanya sendiri, karena oksigennya berasal dari udara. Satu liter oktana (${f(OCT_L, 2)} mol) menghasilkan ${f(OCT_CO2, 2)} kg.</p>
      <p>Untuk membandingkan bahan bakar secara adil, bagilah dengan energi yang dilepaskan. Gambar menunjukkan gram CO<sub>2</sub> per megajoule: batu bara (dianggap karbon) ${f(M.co2PerMJ('c'), 0)}, minyak (sebagai oktana) ${f(M.co2PerMJ('oct'), 0)}, gas alam (metana) ${f(M.co2PerMJ('ch4'), 0)}. Semakin banyak hidrogen per karbon, semakin sedikit CO<sub>2</sub> per satuan energi.</p>
      <p>CO<sub>2</sub> adalah gas rumah kaca: ia menyerap radiasi inframerah yang dipancarkan permukaan Bumi. Konsentrasinya telah naik dari sekitar ${M.CO2_PRE} ppm sebelum industrialisasi menjadi ${f(M.CO2_2023, 0)} ppm (2023), terutama akibat pembakaran bahan bakar fosil, dan penyerapan tambahan itu memanaskan iklim. Metana, yang lepas dari kebocoran sumur dan pipa gas, adalah gas rumah kaca yang lebih kuat per molekul daripada CO<sub>2</sub>.</p>`,
    cam: { target: [ST.fossil, -0.3, 0], az: 0, el: 6, dist: 26 }, lit: 'co2Bars', look: {}, scene: 'fossil',
    fig: "Karbon dioksida per megajoule",
  },
  {
    kicker: "Reaktivitas 1.3 · IB Chemistry", title: "Biofuel", sub: "bahan bakar dari sinar Matahari tahun ini",
    body: `
      <p class="lede"><b>Biofuel</b> dibuat dari materi hidup, seperti tanaman, kayu, atau limbah. Energinya berasal dari sinar matahari melalui fotosintesis, belum lama ini dan bukan jutaan tahun lalu.</p>
      <div class="eq">${tex(String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`)}</div>
      <p>Klorofil menyerap cahaya; energinya tersimpan dalam glukosa. Ragi kemudian memfermentasi glukosa menjadi etanol, tanpa oksigen:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_6\text{H}_{12}\text{O}_6 &\rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 \\ \text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 &\rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Ikuti karbonnya pada gambar. Enam molekul CO<sub>2</sub> masuk ke dalam satu glukosa; fermentasi mengembalikan dua, dan pembakaran kedua molekul etanol mengembalikan empat. Pada prinsipnya bahan bakar ini <b>netral karbon</b>: ia mengembalikan apa yang diambil tumbuhan.</p>
      <p>Dalam praktiknya, menanam, memanen, memupuk, memfermentasi, dan menyuling semuanya memakai energi, sering kali dari bahan bakar fosil, sehingga penghematannya lebih kecil. Tanaman biofuel juga bersaing dengan tanaman pangan untuk lahan dan air. Biodiesel dan biogas (metana dari limbah yang membusuk) adalah biofuel lainnya. Energi spesifik etanol, ${f(M.specE('eth'))} MJ kg<sup>−1</sup>, lebih rendah daripada bensin, sehingga sering dicampurkan dengannya.</p>`,
    cam: { target: [ST.bio, -0.4, 0], az: 0, el: 6, dist: 31 }, lit: 'carbons', look: {}, scene: 'bio',
    fig: "Karbon dari udara dan kembali lagi",
  },
  {
    kicker: "Reaktivitas 1.3 · IB Chemistry", title: "Sel bahan bakar", sub: "listrik dari bahan bakar, tanpa nyala api",
    body: `
      <p class="lede"><b>Sel bahan bakar</b> mengubah energi kimia bahan bakar langsung menjadi energi listrik. Bahan bakar dan oksidator dipasok terus-menerus dan bereaksi pada elektrode yang terpisah, sehingga tidak pernah terbakar.</p>
      <p>Pada sel bahan bakar hidrogen dengan elektrolit asam (membran penukar proton), hidrogen dioksidasi di <b>anode</b> (negatif) dan oksigen direduksi di <b>katode</b> (positif):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{H}_2 &\rightarrow 2\,\text{H}^+ + 2\,e^- \\ \text{cathode:}\quad \text{O}_2 + 4\,\text{H}^+ + 4\,e^- &\rightarrow 2\,\text{H}_2\text{O} \\ \text{overall:}\quad 2\,\text{H}_2 + \text{O}_2 &\rightarrow 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Elektron berjalan melalui sirkuit luar, melakukan kerja pada lampu; ion H<sup>+</sup> berjalan melalui membran. Dengan elektrolit basa, ion OH<sup>−</sup> yang membawa muatan: H<sub>2</sub> + 2OH<sup>−</sup> → 2H<sub>2</sub>O + 2e<sup>−</sup> dan O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup> → 4OH<sup>−</sup>.</p>
      <p>Satu-satunya produk adalah air: ${f(M.H2O_PER_KG_H2, 2)} kg untuk setiap kilogram hidrogen. Sel bahan bakar lebih efisien daripada membakar bahan bakar dalam mesin, yang mengubah banyak energi menjadi kalor buangan. Namun sebagian besar hidrogen masih dibuat dari gas alam, dan sulit disimpan, seperti ditunjukkan kerapatan energinya.</p>`,
    cam: { target: [ST.cell, 3.1, 0], az: 0, el: 6, dist: 22 }, lit: 'circuit', look: {}, scene: 'cell',
    fig: "Sel bahan bakar hidrogen",
  },
  {
    kicker: "Reaktivitas 1.3 · IB Chemistry", title: "Sel bahan bakar metanol", sub: "bahan bakar cair, enam elektron per molekul",
    body: `
      <p class="lede">Sel bahan bakar metanol langsung memakai bahan bakar cair, yang lebih mudah disimpan dan dibawa daripada hidrogen. Metanol bereaksi dengan air di anode:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{CH}_3\text{OH} + \text{H}_2\text{O} &\rightarrow \text{CO}_2 + 6\,\text{H}^+ + 6\,e^- \\ \text{cathode:}\quad \tfrac32\,\text{O}_2 + 6\,\text{H}^+ + 6\,e^- &\rightarrow 3\,\text{H}_2\text{O} \\ \text{overall:}\quad \text{CH}_3\text{OH} + \tfrac32\,\text{O}_2 &\rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Untuk menulis setengah persamaan anode, setarakan karbon, tambahkan air untuk menyetarakan oksigen, tambahkan H<sup>+</sup> untuk menyetarakan hidrogen, lalu tambahkan elektron untuk menyetarakan muatan. Karbon berubah dari bilangan oksidasi −2 dalam metanol menjadi +4 dalam CO<sub>2</sub>: enam elektron per molekul, dibandingkan dua per H<sub>2</sub>.</p>
      <p><b>Contoh.</b> 1.00 mol metanol melewatkan ${M.E_PER.meoh} mol elektron, muatan sebesar ${M.E_PER.meoh} × ${M.F} = ${(M.E_PER.meoh * M.F / 1e5).toFixed(2)} × 10<sup>5</sup> C, melalui sirkuit.</p>
      <p>Berbeda dengan sel hidrogen, sel metanol mengeluarkan CO<sub>2</sub>. Reaksi keseluruhannya sama dengan membakar metanol, sehingga ia melepaskan paling banyak ${f(-MEOH.dHc, 0)} kJ per mol, dan dalam sel sebagian besarnya sebagai energi listrik, bukan kalor.</p>`,
    cam: { target: [ST.cell, -3.7, 0], az: 0, el: 6, dist: 22 }, lit: 'meohCell', look: {}, scene: 'cell',
    fig: "Sel bahan bakar metanol",
  },
];

const T0 = s => M.tOf(s, 'oxy'), x0 = s => M.oxyX(T0(s));
export const PLATES = {
  complete: { text: "Satu molekul metana dan dua molekul oksigen: ikatannya putus dan atom-atomnya bergabung kembali sebagai karbon dioksida dan dua molekul air.", facts: () => [['ΔH', `${f(CH4.dHc, 0)} kJ per mol CH₄`], ["karbon berakhir sebagai", 'CO₂']] },
  incomplete: { text: "Dua molekul metana dan hanya tiga molekul oksigen: karbon berhenti pada karbon monoksida.", facts: () => [['released', `${f(M.Q_CO, 0)} kJ per mol CH₄`], ["karbon berakhir sebagai", 'CO']] },
  heatOut: { text: "Energi yang dilepaskan, digambar per mol metana yang terbakar: lebih pendek untuk pembakaran tak sempurna.", facts: () => [['complete', `${f(-CH4.dHc, 0)} kJ`], ["menjadi CO", `${f(M.Q_CO, 0)} kJ`], ["menjadi jelaga", `${f(M.Q_SOOT, 0)} kJ`]] },
  sootC: { text: "Mol karbon yang tersisa sebagai jelaga per mol oktana: seluruh 8 pada 4½ mol O₂, tidak ada mulai dari 8½.", facts: s => [['now', f(M.soot(x0(s)), 2)]] },
  coC: { text: "Mol karbon monoksida: puncaknya 8 ketika 8½ mol O₂ dipasok.", facts: s => [['now', f(M.co(x0(s)), 2)]] },
  co2C: { text: "Mol karbon dioksida: naik dari 8½ mol O₂ hingga 8 pada 12½, pembakaran sempurna.", facts: s => [['now', f(M.co2(x0(s)), 2)]] },
  oxMarker: { text: "Oksigen yang dipasok per mol oktana, menyapu dari 4½ ke 12½ dan kembali.", facts: s => [['O₂', `${f(x0(s), 2)} mol`], ["C, CO, CO₂", `${f(M.soot(x0(s)), 1)}, ${f(M.co(x0(s)), 1)}, ${f(M.co2(x0(s)), 1)} mol`]] },
  coal: { text: "Batu bara: terbentuk dari tumbuhan yang terkubur di rawa; sebagian besar karbon.", facts: () => [["dianggap sebagai", "karbon, ΔHc −394 kJ/mol"], ["energi spesifik", `${f(M.specE('c'))} MJ/kg`]] },
  oil: { text: "Minyak mentah: campuran hidrokarbon dari plankton laut, dipisahkan dengan distilasi bertingkat.", facts: () => [["dianggap sebagai", "oktana, C₈H₁₈"], ["energi spesifik", `${f(M.specE('oct'))} MJ/kg`]] },
  gas: { text: "Gas alam: sebagian besar metana, sering ditemukan bersama minyak.", facts: () => [["dianggap sebagai", "metana, CH₄"], ["energi spesifik", `${f(M.specE('ch4'))} MJ/kg`]] },
  co2Bars: { text: "Gram CO₂ yang dilepaskan untuk setiap megajoule kalor: karbon dalam satu mol bahan bakar × 44.01 g, dibagi energi yang dilepaskannya.", facts: () => M.FOSSIL.map(F => [F.name, `${f(M.co2PerMJ(F.key), 1)} g/MJ`]) },
  fuelDots: { text: "Lima bahan bakar, diletakkan menurut energi spesifik (mendatar) dan kerapatan energi (ke atas), sebagai cairan.", facts: () => M.SCAT.map(k => [FU[k].name, `${f(M.specE(k))} MJ/kg, ${f(M.densE(k))} MJ/L`]) },
  densLine: { text: "Garis melalui titik asal dan bahan bakar: kemiringannya adalah massa jenis bahan bakar, karena MJ/L = MJ/kg × kg/L.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['density', `${FU[k].rho} kg/L`]]; } },
  scatMarker: { text: "Bahan bakar yang sedang ditunjuk penanda.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['fuel', `${FU[k].name}, ${FU[k].f.replace(/<\/?sub>/g, '')}`], ['ΔHc', `${f(FU[k].dHc, 0)} kJ/mol`], ["energi spesifik", `${f(M.specE(k))} MJ/kg`], ["kerapatan energi", `${f(M.densE(k))} MJ/L (${FU[k].as})`]]; } },
  plant: { text: "Fotosintesis: energi cahaya tersimpan dalam glukosa, yang dibuat dari CO₂ dan air.", facts: () => [['equation', "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"]] },
  fermenter: { text: "Fermentasi oleh ragi, tanpa oksigen: glukosa menjadi etanol, melepaskan dua dari enam karbon sebagai CO₂.", facts: () => [['equation', "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"]] },
  burner: { text: "Pembakaran etanol mengembalikan empat karbon lainnya sebagai CO₂.", facts: () => [['equation', "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"], ['ΔHc', `${f(ETH.dHc, 0)} kJ/mol`]] },
  carbons: { text: "Enam atom karbon, diikuti sepanjang siklus. Oksigen merah menunjukkan saat sebuah karbon berada dalam CO₂.", facts: s => [['stage', M.BIO_STAGES[M.bioStage(M.tOf(s, 'bio'))]], ["diambil, dikembalikan", '6, 2 + 4']] },
  h2Cell: { text: "Sel bahan bakar hidrogen: dua elektrode di kedua sisi sebuah membran.", facts: () => [["anode (−)", "H₂ → 2H⁺ + 2e⁻"], ["katode (+)", "O₂ + 4H⁺ + 4e⁻ → 2H₂O"]] },
  meohCell: { text: "Sel bahan bakar metanol langsung: metanol dan air masuk di anode, CO₂ keluar.", facts: () => [["anode (−)", "CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻"], ["katode (+)", "1½O₂ + 6H⁺ + 6e⁻ → 3H₂O"]] },
  circuit: { text: "Elektron yang dilepaskan di anode mengalir melalui sirkuit luar, menyalakan lampu, menuju katode.", facts: () => [["per H₂", `${M.E_PER.h2} e⁻`], ["per CH₃OH", `${M.E_PER.meoh} e⁻`]] },
  membrane: { text: "Elektrolit: ia membawa ion H⁺ dari anode ke katode, dan menghalangi elektron, yang harus berputar melalui sirkuit.", facts: () => [['carries', "H⁺ (asam), atau OH⁻ ke arah sebaliknya (basa)"]] },
  fuelIn: { text: "Bahan bakar tiba di anode dan oksigen di katode, terus-menerus, selama sel bekerja.", facts: () => [] },
  products: { text: "Air keluar dari katode; sel metanol juga mengeluarkan CO₂ di anode.", facts: () => [["air per kg H₂", `${f(M.H2O_PER_KG_H2, 2)} kg`]] },
};
