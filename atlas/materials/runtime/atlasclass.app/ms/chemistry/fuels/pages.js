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
    kicker: "Bab 11", title: "Tenaga daripada bahan api", sub: "membakar, menyimpan dan menukar tenaga kimia",
    body: `
      <p class="lede">Bahan api ialah bahan yang membebaskan tenaga berguna apabila bertindak balas, biasanya dengan oksigen. Kebanyakan tenaga dunia masih datang daripada pembakaran sebatian karbon.</p>
      <p>Dalam rajah, metana, komponen utama gas asli, terbakar. Dengan oksigen mencukupi, setiap atom karbon berakhir sebagai karbon dioksida dan ${f(-CH4.dHc, 0)} kJ dibebaskan per mol metana. Dengan terlalu sedikit, sebahagian karbon berhenti sebagai karbon monoksida, dan tenaga yang keluar lebih sedikit.</p>
      <p>Bab ini, untuk IB Chemistry, merangkumi pembakaran lengkap dan tidak lengkap, bahan api fosil, cara bahan api dibandingkan melalui tenaga tentu dan ketumpatan tenaga, karbon dioksida yang dibebaskannya, biobahan api yang dibuat melalui fotosintesis, dan sel bahan api, yang menukar tenaga bahan api kepada elektrik tanpa membakarnya.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'complete', look: {}, scene: 'burn',
    fig: "Metana terbakar",
  },
  {
    kicker: "Kereaktifan 1.3 · IB Kimia", title: "Pembakaran lengkap dan tidak lengkap", sub: "tempat karbon berakhir",
    body: `
      <p class="lede">Pembakaran ialah tindak balas eksotermik bahan api dengan oksigen. Apabila sebatian karbon terbakar dalam oksigen yang banyak, pembakaran adalah <b>lengkap</b>: hasilnya karbon dioksida dan air.</p>
      <div class="eq">${tex(String.raw`\text{CH}_4(g) + 2\,\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\,\text{H}_2\text{O}(l) \qquad \Delta H = ${t(CH4.dHc, 0)}\ \text{kJ mol}^{-1}`)}</div>
      <p>Dengan bekalan oksigen yang terhad, pembakaran adalah <b>tidak lengkap</b>. Hidrogen masih menjadi air, tetapi sebahagian karbon tinggal sebagai karbon monoksida, CO, atau sebagai karbon itu sendiri, C, yang kelihatan sebagai jelaga:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}2\,\text{CH}_4 + 3\,\text{O}_2 &\rightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O} \\ \text{CH}_4 + \text{O}_2 &\rightarrow \text{C} + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Pembakaran tidak lengkap membebaskan tenaga yang lebih sedikit per mol bahan api, kerana karbon tidak teroksida sepenuhnya. <b>Contoh.</b> CO terbakar seterusnya menjadi CO<sub>2</sub> dengan ΔH = ${f(M.DHC_CO, 0)} kJ mol<sup>−1</sup>, jadi berhenti pada CO melepaskan sejumlah itu:</p>
      <div class="eq">${tex(String.raw`${f(-CH4.dHc, 0)} - ${f(-M.DHC_CO, 0)} = ${f(M.Q_CO, 0)}\ \text{kJ per mol CH}_4`)}</div>
      <p>Itu ${f(100 * M.Q_CO / -CH4.dHc, 0)}% daripada tenaga. Berhenti pada jelaga (C terbakar dengan ΔH = ${f(M.DHC_C, 0)} kJ mol<sup>−1</sup>) hanya meninggalkan ${f(M.Q_SOOT, 0)} kJ.</p>
      <p>Hasilnya juga penting. Karbon monoksida toksik: ia mengikat hemoglobin lebih kuat daripada oksigen dan mengurangkan bekalan oksigen dalam darah. Ia tiada warna atau bau. Zarah jelaga merosakkan paru-paru dan menghitamkan permukaan. Kedua-duanya petanda bahawa nyalaan memerlukan lebih banyak udara.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'incomplete', look: {}, scene: 'burn',
    fig: "Oksigen yang cukup, dan terlalu sedikit",
  },
  {
    kicker: "Kereaktifan 1.3 · IB Kimia", title: "Berapa banyak oksigen", sub: "mengimbangkan persamaan pembakaran",
    body: `
      <p class="lede">Untuk mengimbangkan persamaan pembakaran, imbangkan karbon, kemudian hidrogen, dan oksigen yang terakhir, kerana O<sub>2</sub> muncul sendirian. Pecahan separuh dibenarkan untuk O<sub>2</sub>, atau seluruh persamaan boleh digandakan.</p>
      <p><b>Contoh.</b> Oktana, C<sub>8</sub>H<sub>18</sub>, model bagi petrol. Lapan karbon memberi 8CO<sub>2</sub>; lapan belas hidrogen memberi 9H<sub>2</sub>O. Hasilnya mengandungi 16 + 9 = 25 atom oksigen, jadi 12½ O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_8\text{H}_{18} + 12\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO}_2 + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 8\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO} + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 4\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{C} + 9\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Rajah mengikut model ringkas nyalaan dengan bekalan terhad: oksigen pergi ke hidrogen dahulu, kemudian menukar karbon kepada CO, dan hanya selepas itu CO kepada CO<sub>2</sub>. Di bawah ${M.OCT_CO} mol O<sub>2</sub> per mol oktana, sebahagian karbon tinggal sebagai jelaga; antara ${M.OCT_CO} dan ${M.OXY.hi}, CO dan CO<sub>2</sub> berkongsi karbon; pada ${M.OXY.hi}, pembakaran adalah lengkap.</p>
      <p>Nyalaan sebenar mencampurkan ketiga-tiga hasil, tetapi aliran yang sama: semakin sedikit oksigen, semakin banyak CO dan jelaga. Sebab itulah enjin dan pemanas ditala untuk terbakar dengan udara berlebihan.</p>`,
    cam: { target: [ST.oxy, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'oxy',
    fig: "Hasil melawan bekalan oksigen",
  },
  {
    kicker: "Kereaktifan 1.3 · IB Kimia", title: "Bahan api fosil", sub: "arang batu, minyak mentah dan gas asli",
    body: `
      <p class="lede">Arang batu, minyak mentah dan gas asli ialah <b>bahan api fosil</b>: sisa organisma yang tertimbus berjuta tahun lalu dan diubah oleh haba dan tekanan tanpa udara. Ia menyimpan tenaga yang ditangkap oleh fotosintesis daripada cahaya matahari dahulu.</p>
      <ul><li><b>Arang batu</b> terbentuk daripada tumbuhan darat di paya. Ia kebanyakannya karbon, dengan sedikit hidrogen, oksigen, sulfur dan nitrogen.</li>
      <li><b>Minyak mentah</b> terbentuk daripada plankton marin. Ia campuran hidrokarbon, diasingkan melalui penyulingan berperingkat menjadi bahan api seperti petrol, kerosin dan diesel.</li>
      <li><b>Gas asli</b> terbentuk dengan cara yang sama seperti minyak dan ditemui bersamanya. Ia kebanyakannya metana.</li></ul>
      <p>Ia <b>tidak boleh diperbaharui</b>: ia terbentuk jauh lebih perlahan daripada kita menggunakannya. Kelebihannya ialah tenaga tentu yang tinggi, kemudahan pengangkutan (minyak, gas) dan infrastruktur sedia ada. Kelemahannya ialah CO<sub>2</sub> yang dibebaskannya, pencemaran seperti SO<sub>2</sub> daripada sulfur dalam arang batu dan CO daripada pembakaran tidak lengkap, dan kerosakan akibat pengekstrakannya.</p>
      <p>Nisbah atom hidrogen kepada karbon meningkat daripada arang batu ke minyak ke gas. Lebih banyak tenaga kemudiannya datang daripada pembentukan air dan bukan CO<sub>2</sub>, sebab itulah gas asli membebaskan karbon dioksida paling sedikit bagi setiap megajoule (halaman berikutnya).</p>`,
    cam: { target: [ST.fossil, -0.5, 0], az: 0, el: 6, dist: 27 }, lit: 'gas', look: {}, scene: 'fossil',
    fig: "Tiga bahan api fosil",
  },
  {
    kicker: "Kereaktifan 1.3 · IB Kimia", title: "Tenaga tentu dan ketumpatan tenaga", sub: "bagi setiap kilogram, dan bagi setiap liter",
    body: `
      <p class="lede">Dua nombor membandingkan bahan api. <b>Tenaga tentu</b> ialah tenaga yang dibebaskan per unit jisim; <b>ketumpatan tenaga</b> ialah tenaga yang dibebaskan per unit isi padu.</p>
      <div class="eq">${tex(String.raw`\text{specific energy} = \frac{\text{energy released}}{\text{mass of fuel}} \qquad \text{energy density} = \frac{\text{energy released}}{\text{volume of fuel}}`)}</div>
      <p><b>Contoh.</b> Oktana: ΔH<sub>c</sub> = ${f(OCT.dHc, 0)} kJ mol<sup>−1</sup>, <i>M</i> = ${f(OCT.M, 2)} g mol<sup>−1</sup>, ketumpatan ${OCT.rho} g cm<sup>−3</sup>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{specific energy} &= \frac{${f(-OCT.dHc, 0)}\ \text{kJ}}{${f(OCT.M, 2)}\ \text{g}} = ${f(M.specE('oct'), 1)}\ \text{kJ g}^{-1} = ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \\ \text{energy density} &= ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \times ${OCT.rho}\ \text{kg L}^{-1} = ${f(M.densE('oct'), 1)}\ \text{MJ L}^{-1}\end{aligned}`)}</div>
      <table class="data"><tr><th>bahan api</th><th></th><th>ΔH<sub>c</sub> (kJ mol<sup>−1</sup>)</th><th>MJ kg<sup>−1</sup></th><th>MJ L<sup>−1</sup></th></tr>${M.SCAT.map(ROW).join('')}</table>
      <p>Hidrogen mempunyai tenaga tentu tertinggi dengan jauh, ${f(M.specE('h2'), 0)} MJ kg<sup>−1</sup>, tetapi walaupun dicecairkan pada −253 °C ia begitu ringan (${H2.rho} g cm<sup>−3</sup>) sehingga ketumpatan tenaganya hanya ${f(M.densE('h2'), 1)} MJ L<sup>−1</sup>, kurang daripada satu pertiga oktana. Metana dikira di sini sebagai gas asli cecair; sebagai gas, kedua-duanya beberapa ratus kali lebih rendah per liter.</p>
      <p>Tenaga tentu penting apabila jisim mahal, seperti pada kapal terbang dan roket; ketumpatan tenaga penting apabila ruang terhad, seperti dalam tangki kereta. Etanol dan metanol sudah mengandungi oksigen, jadi ia membebaskan kurang per gram berbanding hidrokarbon.</p>`,
    cam: { target: [ST.energy, -0.7, 0], az: 0, el: 6, dist: 29 }, lit: 'scatMarker', look: {}, scene: 'energy',
    fig: "Setiap kilogram melawan setiap liter",
  },
  {
    kicker: "Kereaktifan 1.3 · IB Kimia", title: "Karbon dioksida dan iklim", sub: "karbon dalam setiap bahan api pergi ke suatu tempat",
    body: `
      <p class="lede">Setiap atom karbon dalam bahan api yang terbakar sepenuhnya menjadi molekul CO<sub>2</sub>. Membakar bahan api fosil mengembalikan ke atmosfera, dalam beberapa dekad, karbon yang tertimbus berjuta tahun.</p>
      <p><b>Contoh.</b> Membakar 1.00 kg metana:</p>
      <div class="eq">${tex(String.raw`n = \frac{1000}{${f(CH4.M, 2)}} = ${f(1000 / CH4.M, 1)}\ \text{mol} \qquad m_{\text{CO}_2} = ${f(1000 / CH4.M, 1)} \times ${f(M.M_CO2, 2)} = ${f(CO2KG * 1000, 0)}\ \text{g}`)}</div>
      <p>Jadi setiap kilogram metana menghasilkan ${f(CO2KG, 2)} kg CO<sub>2</sub>: lebih daripada jisimnya sendiri, kerana oksigen datang daripada udara. Seliter oktana (${f(OCT_L, 2)} mol) menghasilkan ${f(OCT_CO2, 2)} kg.</p>
      <p>Untuk membandingkan bahan api secara adil, bahagikan dengan tenaga yang dibebaskan. Rajah menunjukkan gram CO<sub>2</sub> per megajoule: arang batu (dianggap karbon) ${f(M.co2PerMJ('c'), 0)}, minyak (sebagai oktana) ${f(M.co2PerMJ('oct'), 0)}, gas asli (metana) ${f(M.co2PerMJ('ch4'), 0)}. Semakin banyak hidrogen per karbon, semakin sedikit CO<sub>2</sub> per unit tenaga.</p>
      <p>CO<sub>2</sub> ialah gas rumah hijau: ia menyerap sinaran inframerah yang dipancarkan oleh permukaan Bumi. Kepekatannya telah meningkat daripada kira-kira ${M.CO2_PRE} ppm sebelum perindustrian kepada ${f(M.CO2_2023, 0)} ppm (2023), terutamanya daripada pembakaran bahan api fosil, dan penyerapan tambahan itu memanaskan iklim. Metana, yang dilepaskan oleh kebocoran daripada telaga gas dan saluran paip, ialah gas rumah hijau yang lebih kuat per molekul berbanding CO<sub>2</sub>.</p>`,
    cam: { target: [ST.fossil, -0.3, 0], az: 0, el: 6, dist: 26 }, lit: 'co2Bars', look: {}, scene: 'fossil',
    fig: "Karbon dioksida bagi setiap megajoule",
  },
  {
    kicker: "Kereaktifan 1.3 · IB Kimia", title: "Biobahan api", sub: "bahan api daripada cahaya matahari tahun ini",
    body: `
      <p class="lede"><b>Biobahan api</b> dibuat daripada bahan hidup, seperti tanaman, kayu atau sisa. Tenaganya datang daripada cahaya matahari melalui fotosintesis, baru-baru ini dan bukan berjuta tahun lalu.</p>
      <div class="eq">${tex(String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`)}</div>
      <p>Klorofil menyerap cahaya; tenaga disimpan dalam glukosa. Yis kemudian menapai glukosa menjadi etanol, tanpa oksigen:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_6\text{H}_{12}\text{O}_6 &\rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 \\ \text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 &\rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Ikuti karbon dalam rajah. Enam molekul CO<sub>2</sub> masuk ke dalam satu glukosa; penapaian mengembalikan dua, dan membakar dua molekul etanol mengembalikan empat. Pada prinsipnya bahan api itu <b>neutral karbon</b>: ia mengembalikan apa yang diambil tumbuhan.</p>
      <p>Dalam praktik, menanam, menuai, membaja, menapai dan menyuling semuanya menggunakan tenaga, selalunya daripada bahan api fosil, jadi penjimatannya lebih kecil. Tanaman biobahan api juga bersaing dengan tanaman makanan untuk tanah dan air. Biodiesel dan biogas (metana daripada sisa yang mereput) ialah biobahan api lain. Tenaga tentu etanol, ${f(M.specE('eth'))} MJ kg<sup>−1</sup>, lebih rendah daripada petrol, jadi ia sering dicampur dengannya.</p>`,
    cam: { target: [ST.bio, -0.4, 0], az: 0, el: 6, dist: 31 }, lit: 'carbons', look: {}, scene: 'bio',
    fig: "Karbon dari udara dan kembali",
  },
  {
    kicker: "Kereaktifan 1.3 · IB Kimia", title: "Sel bahan api", sub: "elektrik daripada bahan api, tanpa nyalaan",
    body: `
      <p class="lede"><b>Sel bahan api</b> menukar tenaga kimia bahan api terus kepada tenaga elektrik. Bahan api dan pengoksida dibekalkan secara berterusan dan bertindak balas pada elektrod berasingan, jadi ia tidak pernah terbakar.</p>
      <p>Dalam sel bahan api hidrogen dengan elektrolit berasid (membran pertukaran proton), hidrogen dioksidakan pada <b>anod</b> (negatif) dan oksigen diturunkan pada <b>katod</b> (positif):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{H}_2 &\rightarrow 2\,\text{H}^+ + 2\,e^- \\ \text{cathode:}\quad \text{O}_2 + 4\,\text{H}^+ + 4\,e^- &\rightarrow 2\,\text{H}_2\text{O} \\ \text{overall:}\quad 2\,\text{H}_2 + \text{O}_2 &\rightarrow 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Elektron bergerak melalui litar luar, melakukan kerja dalam lampu; ion H<sup>+</sup> bergerak melalui membran. Dengan elektrolit beralkali, ion OH<sup>−</sup> membawa cas sebaliknya: H<sub>2</sub> + 2OH<sup>−</sup> → 2H<sub>2</sub>O + 2e<sup>−</sup> dan O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup> → 4OH<sup>−</sup>.</p>
      <p>Satu-satunya hasil ialah air: ${f(M.H2O_PER_KG_H2, 2)} kg bagi setiap kilogram hidrogen. Sel bahan api lebih cekap daripada membakar bahan api dalam enjin, yang menukar banyak tenaga menjadi haba buangan. Tetapi kebanyakan hidrogen masih dibuat daripada gas asli, dan ia sukar disimpan, seperti yang ditunjukkan oleh ketumpatan tenaganya.</p>`,
    cam: { target: [ST.cell, 3.1, 0], az: 0, el: 6, dist: 22 }, lit: 'circuit', look: {}, scene: 'cell',
    fig: "Sel bahan api hidrogen",
  },
  {
    kicker: "Kereaktifan 1.3 · IB Kimia", title: "Sel bahan api metanol", sub: "bahan api cecair, enam elektron per molekul",
    body: `
      <p class="lede">Sel bahan api metanol langsung menggunakan bahan api cecair, yang lebih mudah disimpan dan dibawa daripada hidrogen. Metanol bertindak balas dengan air pada anod:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{CH}_3\text{OH} + \text{H}_2\text{O} &\rightarrow \text{CO}_2 + 6\,\text{H}^+ + 6\,e^- \\ \text{cathode:}\quad \tfrac32\,\text{O}_2 + 6\,\text{H}^+ + 6\,e^- &\rightarrow 3\,\text{H}_2\text{O} \\ \text{overall:}\quad \text{CH}_3\text{OH} + \tfrac32\,\text{O}_2 &\rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Untuk menulis setengah persamaan anod, imbangkan karbon, tambah air untuk mengimbangkan oksigen, tambah H<sup>+</sup> untuk mengimbangkan hidrogen, kemudian tambah elektron untuk mengimbangkan cas. Karbon berubah daripada keadaan pengoksidaan −2 dalam metanol kepada +4 dalam CO<sub>2</sub>: enam elektron per molekul, berbanding dua per H<sub>2</sub>.</p>
      <p><b>Contoh.</b> 1.00 mol metanol melalui ${M.E_PER.meoh} mol elektron, cas ${M.E_PER.meoh} × ${M.F} = ${(M.E_PER.meoh * M.F / 1e5).toFixed(2)} × 10<sup>5</sup> C, melalui litar.</p>
      <p>Tidak seperti sel hidrogen, sel metanol membebaskan CO<sub>2</sub>. Tindak balas keseluruhannya sama seperti membakar metanol, jadi ia membebaskan paling banyak ${f(-MEOH.dHc, 0)} kJ per mol, dan dalam sel, sebahagian besarnya sebagai tenaga elektrik dan bukan haba.</p>`,
    cam: { target: [ST.cell, -3.7, 0], az: 0, el: 6, dist: 22 }, lit: 'meohCell', look: {}, scene: 'cell',
    fig: "Sebuah sel bahan api metanol",
  },
];

const T0 = s => M.tOf(s, 'oxy'), x0 = s => M.oxyX(T0(s));
export const PLATES = {
  complete: { text: "Satu molekul metana dan dua molekul oksigen: ikatannya putus dan atom bercantum semula sebagai karbon dioksida dan dua molekul air.", facts: () => [['ΔH', `${f(CH4.dHc, 0)} kJ per mol CH₄`], ["karbon berakhir sebagai", 'CO₂']] },
  incomplete: { text: "Dua molekul metana dan hanya tiga molekul oksigen: karbon berhenti pada karbon monoksida.", facts: () => [['released', `${f(M.Q_CO, 0)} kJ per mol CH₄`], ["karbon berakhir sebagai", 'CO']] },
  heatOut: { text: "Tenaga yang dibebaskan, dilukis per mol metana yang dibakar: lebih pendek bagi pembakaran tidak lengkap.", facts: () => [['complete', `${f(-CH4.dHc, 0)} kJ`], ["kepada CO", `${f(M.Q_CO, 0)} kJ`], ["kepada jelaga", `${f(M.Q_SOOT, 0)} kJ`]] },
  sootC: { text: "Mol karbon yang tinggal sebagai jelaga per mol oktana: kesemua 8 pada 4½ mol O₂, tiada daripada 8½ ke atas.", facts: s => [['now', f(M.soot(x0(s)), 2)]] },
  coC: { text: "Mol karbon monoksida: memuncak pada 8 apabila 8½ mol O₂ dibekalkan.", facts: s => [['now', f(M.co(x0(s)), 2)]] },
  co2C: { text: "Mol karbon dioksida: meningkat daripada 8½ mol O₂ kepada 8 pada 12½, pembakaran lengkap.", facts: s => [['now', f(M.co2(x0(s)), 2)]] },
  oxMarker: { text: "Oksigen yang dibekalkan per mol oktana, bergerak daripada 4½ ke 12½ dan kembali.", facts: s => [['O₂', `${f(x0(s), 2)} mol`], ["C, CO, CO₂", `${f(M.soot(x0(s)), 1)}, ${f(M.co(x0(s)), 1)}, ${f(M.co2(x0(s)), 1)} mol`]] },
  coal: { text: "Arang batu: terbentuk daripada tumbuhan yang tertimbus di paya; kebanyakannya karbon.", facts: () => [["diambil sebagai", "karbon, ΔHc −394 kJ/mol"], ["tenaga tentu", `${f(M.specE('c'))} MJ/kg`]] },
  oil: { text: "Minyak mentah: campuran hidrokarbon daripada plankton marin, diasingkan melalui penyulingan berperingkat.", facts: () => [["diambil sebagai", "oktana, C₈H₁₈"], ["tenaga tentu", `${f(M.specE('oct'))} MJ/kg`]] },
  gas: { text: "Gas asli: kebanyakannya metana, selalunya ditemui bersama minyak.", facts: () => [["diambil sebagai", "metana, CH₄"], ["tenaga tentu", `${f(M.specE('ch4'))} MJ/kg`]] },
  co2Bars: { text: "Gram CO₂ yang dibebaskan bagi setiap megajoule haba: karbon dalam satu mol bahan api × 44.01 g, bagi tenaga yang dibebaskannya.", facts: () => M.FOSSIL.map(F => [F.name, `${f(M.co2PerMJ(F.key), 1)} g/MJ`]) },
  fuelDots: { text: "Lima bahan api, diletakkan mengikut tenaga tentu (melintang) dan ketumpatan tenaga (menegak), sebagai cecair.", facts: () => M.SCAT.map(k => [FU[k].name, `${f(M.specE(k))} MJ/kg, ${f(M.densE(k))} MJ/L`]) },
  densLine: { text: "Garis melalui asalan dan bahan api itu: kecerunannya ialah ketumpatan bahan api, kerana MJ/L = MJ/kg × kg/L.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['density', `${FU[k].rho} kg/L`]]; } },
  scatMarker: { text: "Bahan api yang sedang ditanda oleh penanda sekarang.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['fuel', `${FU[k].name}, ${FU[k].f.replace(/<\/?sub>/g, '')}`], ['ΔHc', `${f(FU[k].dHc, 0)} kJ/mol`], ["tenaga tentu", `${f(M.specE(k))} MJ/kg`], ["ketumpatan tenaga", `${f(M.densE(k))} MJ/L (${FU[k].as})`]]; } },
  plant: { text: "Fotosintesis: tenaga cahaya disimpan dalam glukosa, dibuat daripada CO₂ dan air.", facts: () => [['equation', "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"]] },
  fermenter: { text: "Penapaian oleh yis, tanpa oksigen: glukosa kepada etanol, membebaskan dua daripada enam karbon sebagai CO₂.", facts: () => [['equation', "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"]] },
  burner: { text: "Membakar etanol mengembalikan empat karbon yang lain sebagai CO₂.", facts: () => [['equation', "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"], ['ΔHc', `${f(ETH.dHc, 0)} kJ/mol`]] },
  carbons: { text: "Enam atom karbon, diikuti mengelilingi kitar. Oksigen merah menunjukkan bila karbon berada dalam CO₂.", facts: s => [['stage', M.BIO_STAGES[M.bioStage(M.tOf(s, 'bio'))]], ["diambil, dikembalikan", '6, 2 + 4']] },
  h2Cell: { text: "Sel bahan api hidrogen: dua elektrod di kedua-dua belah membran.", facts: () => [["anod (−)", "H₂ → 2H⁺ + 2e⁻"], ["katod (+)", "O₂ + 4H⁺ + 4e⁻ → 2H₂O"]] },
  meohCell: { text: "Sel bahan api metanol langsung: metanol dan air masuk pada anod, CO₂ keluar.", facts: () => [["anod (−)", "CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻"], ["katod (+)", "1½O₂ + 6H⁺ + 6e⁻ → 3H₂O"]] },
  circuit: { text: "Elektron yang dibebaskan pada anod mengalir melalui litar luar, menyalakan lampu, ke katod.", facts: () => [["bagi setiap H₂", `${M.E_PER.h2} e⁻`], ["bagi setiap CH₃OH", `${M.E_PER.meoh} e⁻`]] },
  membrane: { text: "Elektrolit: ia membawa ion H⁺ daripada anod ke katod, dan menyekat elektron, yang mesti melalui litar.", facts: () => [['carries', "H⁺ (berasid), atau OH⁻ ke arah sebaliknya (beralkali)"]] },
  fuelIn: { text: "Bahan api tiba pada anod dan oksigen pada katod, secara berterusan, selagi sel berjalan.", facts: () => [] },
  products: { text: "Air meninggalkan katod; sel metanol juga membebaskan CO₂ pada anod.", facts: () => [["air bagi setiap kg H₂", `${f(M.H2O_PER_KG_H2, 2)} kg`]] },
};
