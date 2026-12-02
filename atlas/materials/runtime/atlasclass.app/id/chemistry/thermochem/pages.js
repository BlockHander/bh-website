// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 1) => (x > 0 ? '+' : '') + f(x, n);                              // with its sign either way
const S = M.SALTS, CAL = M.CAL, EQ = M.EQ, D = M.DHF;
const H2O = "H<sub>2</sub>O", CO2 = "CO<sub>2</sub>", CH4 = "CH<sub>4</sub>", O2 = "O<sub>2</sub>", H2 = "H<sub>2</sub>";
const kJr = "kJ/mol<sub>rxn</sub>";

export const PAGES = [
  {
    kicker: "Bab 6", title: "Termokimia", sub: "kalor reaksi",
    body: `
      <p class="lede">Setiap reaksi kimia dan setiap perubahan wujud memindahkan energi antara zat yang berubah dan segala sesuatu di sekitarnya. Termokimia mengukur energi itu sebagai kalor.</p>
      <p>Di dalam cangkir, asam dan basa bereaksi. Energi yang dilepaskan reaksi itu masuk ke air, dan termometer naik ${f(M.CAL_DT)} °C. Dari kenaikan itu, massa air, dan banyaknya kalor yang dibutuhkan air per derajat, kalor reaksi dapat dihitung.</p>
      <p>Bab ini mengikuti energi sebagai kalor: ke arah mana ia mengalir, bagaimana ia diukur, apa yang terjadi saat melebur dan mendidih, dan bagaimana kalor reaksi diperoleh dari ikatan, dari tabel entalpi pembentukan, dan dari penjumlahan reaksi.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 16, el: 10, dist: 31 }, lit: 'thermo', look: {}, scene: 'cal',
    fig: "Reaksi menghangatkan air",
  },
  {
    kicker: '6.1', title: "Proses endotermik dan eksotermik", sub: "ke mana arah aliran kalor",
    body: `
      <p class="lede"><b>Sistem</b> adalah zat yang dipelajari: misalnya garam dan air tempat ia larut. <b>Lingkungan</b> adalah segala sesuatu yang lain. Energi yang diperoleh sistem hilang dari lingkungan, dan sebaliknya.</p>
      <p>Suatu proses bersifat <b>endoterm</b> jika sistem menyerap kalor dari lingkungan, dan <b>eksoterm</b> jika sistem melepaskan kalor ke lingkungan. Termometer membaca lingkungan: suhunya turun pada proses endoterm dan naik pada proses eksoterm.</p>
      <p>Memutus ikatan atau menarik partikel hingga terpisah melawan gaya tariknya selalu membutuhkan energi. Membentuk ikatan atau gaya tarik selalu melepaskan energi. Suatu proses bersifat eksoterm jika energi yang dilepaskan saat pembentukan lebih besar daripada energi yang dibutuhkan untuk memutus.</p>
      <p>Ini berlaku untuk perubahan fisika maupun reaksi. Melebur dan mendidih bersifat endoterm; membeku dan mengembun bersifat eksoterm. Pelarutan bisa berjalan ke dua arah: NH<sub>4</sub>NO<sub>3</sub> menyerap ${f(S.cold.dH)} kJ per mol yang dilarutkan, dan CaCl<sub>2</sub> melepaskan ${f(-S.hot.dH)} kJ per mol.</p>
      <p><b>Contoh.</b> ${f(M.PACK.salt)} g ${S.cold.html} (${S.cold.M} g/mol) dilarutkan dalam ${f(M.PACK.water)} g air pada ${f(M.PACK.T0)} °C. Zat ini menyerap kalor (<i>q</i> > 0), yang berasal dari ${f(M.PACK.salt + M.PACK.water)} g larutan, sehingga ΔT larutan bernilai negatif:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.PACK.salt)}}{${S.cold.M}} = ${M.packN('cold').toFixed(3)}\ \text{mol} \\ q &= ${M.packN('cold').toFixed(3)} \times ${f(S.cold.dH)} = ${M.packQ('cold').toFixed(2)}\ \text{kJ} \\ \Delta T &= \frac{-${(M.packQ('cold') * 1000).toFixed(0)}}{(${f(M.PACK.salt + M.PACK.water)})(${M.C_WATER})} = ${t(M.packDT('cold'))}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>Kantong dingin turun hingga ${f(M.PACK.T0 + M.packDT('cold'))} °C. Massa ${S.hot.html} yang sama menghangatkan airnya sebesar ${f(M.packDT('hot'))} °C, menjadi ${f(M.PACK.T0 + M.packDT('hot'))} °C.</p>`,
    cam: { target: [ST.exo, 0.7, 0], az: 0, el: 8, dist: 31 }, lit: 'heatOut', look: {}, scene: 'exo',
    fig: "Kalor masuk, kalor keluar",
  },
  {
    kicker: '6.2', title: "Diagram energi", sub: "reaktan, produk, dan tanjakan di antaranya",
    body: `
      <p class="lede">Diagram energi memplot entalpi <i>H</i> sistem yang bereaksi terhadap kemajuan reaksi. Reaktan berada di kiri, produk di kanan.</p>
      <p>Selisih tinggi di antara keduanya adalah <b>entalpi reaksi</b>:</p>
      <div class="eq">${tex(String.raw`\Delta H = H_\text{products} - H_\text{reactants}`)}</div>
      <p>Pada reaksi eksoterm, produk berada lebih rendah, sehingga Δ<i>H</i> < 0; energi yang hilang itu keluar sebagai kalor. Pembakaran metana, ${CH4} + 2 ${O2} → ${CO2} + 2 ${H2O}(l), memiliki Δ<i>H</i> = ${f(M.DH_COMB)} ${kJr}.</p>
      <p>Pada reaksi endoterm, produk berada lebih tinggi, sehingga Δ<i>H</i> > 0. N<sub>2</sub> + ${O2} → 2 NO memiliki Δ<i>H</i> = ${sg(M.DH_NO)} ${kJr}.</p>
      <p>Di antara kedua tingkat itu ada sebuah punuk. Tingginya di atas reaktan adalah <b>energi aktivasi</b>, <i>E</i><sub>a</sub>: energi yang dibutuhkan partikel yang bertumbukan untuk menata ulang. Energi ini menentukan seberapa cepat reaksi berlangsung, bukan seberapa banyak kalor yang dilepaskan. Δ<i>H</i> hanya bergantung pada keadaan awal dan akhir sistem.</p>`,
    cam: { target: [ST.diag, 0.4, 0], az: 0, el: 4, dist: 43 }, lit: 'dHexo', look: {}, scene: 'diag',
    fig: "Eksotermik dan endotermik",
  },
  {
    kicker: '6.3', title: "Perpindahan kalor dan kesetimbangan termal", sub: "dari panas ke dingin, hingga suhunya sama",
    body: `
      <p class="lede">Suhu mengukur energi kinetik rata-rata partikel suatu zat. Ketika benda panas menyentuh benda dingin, partikelnya bertumbukan di batas, dan rata-rata partikel yang lebih cepat kehilangan energi kepada partikel yang lebih lambat.</p>
      <p>Perpindahan energi karena perbedaan suhu itu adalah <b>kalor</b>. Kalor selalu mengalir dari suhu yang lebih tinggi ke yang lebih rendah, dan berhenti ketika keduanya mencapai suhu yang sama: <b>kesetimbangan termal</b>.</p>
      <p>Jika tidak ada kalor yang lolos, setiap joule yang hilang dari benda panas diterima oleh benda dingin:</p>
      <div class="eq">${tex(String.raw`q_\text{hot} = -q_\text{cold}`)}</div>
      <p><b>Contoh.</b> ${f(EQ.mCu)} g tembaga (<i>c</i> = ${M.C_CU} J/g °C) pada ${f(EQ.TCu)} °C dimasukkan ke dalam ${f(EQ.mW)} g air pada ${f(EQ.TW)} °C. Samakan kalor yang dilepas dengan kalor yang diterima, lalu selesaikan untuk suhu akhir:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&(${f(EQ.mCu)})(${M.C_CU})(${f(EQ.TCu)} - T_f) \\ &\quad = (${f(EQ.mW)})(${M.C_WATER})(T_f - ${f(EQ.TW)}) \\ &T_f = ${M.T_FINAL.toFixed(1)}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>Suhu tembaga turun ${f(EQ.TCu - M.T_FINAL)} °C; suhu air naik hanya ${f(M.T_FINAL - EQ.TW)} °C. Keduanya terlibat dalam kalor yang sama sebesar ${(M.Q_EQ / 1000).toFixed(2)} kJ, tetapi air membutuhkan energi per derajat yang jauh lebih besar.</p>`,
    cam: { target: [ST.equil, 0.2, 0], az: 8, el: 6, dist: 30 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "Tembaga dan air mencapai satu suhu yang sama",
  },
  {
    kicker: '6.4', title: "Kapasitas kalor dan kalorimetri", sub: "q = mcΔT",
    body: `
      <p class="lede">Kalor yang dibutuhkan untuk menghangatkan sampel sebanding dengan massanya dan dengan kenaikan suhunya:</p>
      <div class="eq">${tex(String.raw`q = mc\,\Delta T`)}</div>
      <p><i>c</i> adalah <b>kalor jenis</b>, yaitu kalor untuk menaikkan suhu 1 g sebesar 1 °C. <b>Kapasitas kalor</b> <i>C</i> = <i>mc</i> adalah kalor untuk menaikkan suhu seluruh benda sebesar 1 °C. <i>q</i> positif berarti sampel menerima kalor.</p>
      <table class="data">
        <tr><th>zat</th><td>air</td><td>aluminium</td><td>besi</td><td>tembaga</td></tr>
        <tr><th><i>c</i> (J/g °C)</th><td>${M.C_WATER}</td><td>${M.C_AL}</td><td>${M.C_FE}</td><td>${M.C_CU}</td></tr>
      </table>
      <p><b>Kalorimeter</b> menjalankan suatu proses di dalam air bermassa tertentu dan mengukur seberapa besar suhu air berubah. Pada kalorimeter cangkir kopi, cangkir menahan kalor, sehingga kalor yang dilepaskan reaksi sama dengan kalor yang diterima larutan: <i>q</i><sub>rxn</sub> = −<i>q</i><sub>soln</sub>.</p>
      <p><b>Contoh.</b> ${f(CAL.V)} mL HCl ${CAL.M.toFixed(2)} M dan ${f(CAL.V)} mL NaOH ${CAL.M.toFixed(2)} M, keduanya pada ${f(CAL.Ti)} °C, dicampur. Suhu naik menjadi ${f(CAL.Tf)} °C. Anggap larutan sebagai ${f(M.CAL_MASS)} g air:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_\text{soln} &= (${f(M.CAL_MASS)})(${M.C_WATER})(${f(M.CAL_DT)}) \\ &= ${M.CAL_Q.toFixed(0)}\ \text{J} \\ n_{\text{H}_2\text{O}} &= (${(CAL.V / 1000).toFixed(3)})(${CAL.M.toFixed(2)}) = ${M.CAL_N.toFixed(4)}\ \text{mol} \\ \Delta H &= \frac{-${(M.CAL_Q / 1000).toFixed(2)}\ \text{kJ}}{${M.CAL_N.toFixed(4)}\ \text{mol}} \\ &= ${t(M.CAL_DH)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>Tandanya negatif karena reaksi melepaskan kalor yang diterima air. Kalor yang hilang melalui cangkir atau ke udara membuat Δ<i>T</i> terukur terlalu kecil, sehingga besar Δ<i>H</i> juga terlalu kecil.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 6, el: 6, dist: 29 }, lit: 'tcurve', look: {}, scene: 'cal',
    fig: "Kalorimeter gelas kopi",
  },
  {
    kicker: '6.5', title: "Energi perubahan fase", sub: "bagian datar pada kurva pemanasan",
    body: `
      <p class="lede">Panaskan ${f(M.HEAT.m)} g es dengan laju tetap dari ${f(M.HEAT.T0)} °C hingga menjadi uap pada ${f(M.HEAT.T1)} °C. Suhu naik, berhenti saat es melebur, naik lagi, lalu berhenti lagi saat air mendidih.</p>
      <p>Pada bagian yang miring, kalor mempercepat gerak partikel: <i>q</i> = <i>mc</i>Δ<i>T</i>, dengan <i>c</i> yang berbeda untuk tiap fase. Pada bagian yang datar, kalor dipakai untuk menarik partikel menjauh melawan gaya tarik antarpartikel, bukan menambah energi kinetik, sehingga suhu tetap. Di sana <i>q</i> = <i>n</i>Δ<i>H</i>, dengan <b>entalpi peleburan</b> Δ<i>H</i><sub>fus</sub> = ${M.DH_FUS} kJ/mol dan <b>entalpi penguapan</b> Δ<i>H</i><sub>vap</sub> = ${M.DH_VAP} kJ/mol.</p>
      <table class="data">
        <tr><th>tahap</th><th>cara</th><th><i>q</i> (kJ)</th></tr>
        ${M.HEAT_STEPS.map(([name, q], i) => `<tr><td>${name}</td><td>${[`<i>mc</i><sub>es</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>fus</sub>`, `<i>mc</i><sub>air</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>vap</sub>`, `<i>mc</i><sub>uap</sub>Δ<i>T</i>`][i]}</td><td>${q.toFixed(2)}</td></tr>`).join('')}
        <tr><th>total</th><td></td><td>${M.HEAT_TOTAL.toFixed(1)}</td></tr>
      </table>
      <p>Di sini <i>n</i> = ${f(M.HEAT.m)}/${M.M_H2O} = ${M.HEAT_N.toFixed(3)} mol. Pendidihan membutuhkan kalor paling banyak: peleburan hanya melonggarkan gaya tarik, sedangkan pendidihan memisahkan molekul sepenuhnya.</p>
      <p>Jika dibalik, setiap tahap melepaskan kalor yang sama: pengembunan dan pembekuan bersifat eksotermik, dengan Δ<i>H</i> = −Δ<i>H</i><sub>vap</sub> dan −Δ<i>H</i><sub>fus</sub>.</p>`,
    cam: { target: [ST.phase - 0.3, 0.5, 0], az: 4, el: 5, dist: 35 }, lit: 'hcurve', look: {}, scene: 'phase',
    fig: "Kurva pemanasan air",
  },
  {
    kicker: '6.6', title: "Entalpi reaksi", sub: "ΔH berlaku untuk persamaan sebagaimana tertulis",
    body: `
      <p class="lede">Pada tekanan tetap, kalor yang diserap atau dilepaskan suatu reaksi adalah <b>perubahan entalpi</b>, Δ<i>H</i>. Nilainya dinyatakan per mol reaksi: satu kali jalannya persamaan setara seperti yang tertulis, dengan koefisien sebagai mol.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}2\,\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\,\text{H}_2\text{O}(l) \\ \Delta H = ${t(M.DH_H2)}\ \text{kJ/mol}_\text{rxn}\end{gathered}`)}</div>
      <p>Artinya ${f(-M.DH_H2)} kJ dilepaskan untuk setiap 2 mol ${H2} dan 1 mol ${O2} yang dipakai, atau 2 mol air yang terbentuk. Jika persamaan diubah, Δ<i>H</i> ikut berubah:</p>
      <table class="data">
        <tr><th>persamaan</th><th>Δ<i>H</i> (kJ)</th></tr>
        <tr><td>2 ${H2} + ${O2} → 2 ${H2O}</td><td>${f(M.DH_H2)}</td></tr>
        <tr><td>${H2} + ½ ${O2} → ${H2O}</td><td>${f(M.DH_H2 / 2)}</td></tr>
        <tr><td>2 ${H2O} → 2 ${H2} + ${O2}</td><td>${sg(-M.DH_H2)}</td></tr>
      </table>
      <p>Jika koefisien dibagi dua, Δ<i>H</i> juga menjadi setengahnya; jika reaksi dibalik, tanda Δ<i>H</i> berubah.</p>
      <p><b>Contoh.</b> Berapa kalor yang dilepaskan saat ${f(M.BURN.g)} g ${H2} dibakar?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{H}_2} &= \frac{${f(M.BURN.g)}}{${M.M_H2}} = ${(M.BURN.g / M.M_H2).toFixed(3)}\ \text{mol} \\ n_\text{rxn} &= \frac{${(M.BURN.g / M.M_H2).toFixed(3)}}{2} = ${M.BURN_NRXN.toFixed(3)}\ \text{mol} \\ q &= ${M.BURN_NRXN.toFixed(3)} \times (${t(M.DH_H2)}) \\ &= ${t(M.BURN_Q, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Sekitar ${f(-M.BURN_Q, 0)} kJ dilepaskan sebagai kalor. Pada gambar, setiap kejadian adalah satu mol reaksi, dan masing-masing menambah ${f(-M.DH_H2)} kJ pada kalor yang dilepaskan.</p>`,
    cam: { target: [ST.rxn - 0.3, 0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'heatbar', look: {}, scene: 'rxn',
    fig: "Setiap mol reaksi, kalor yang sama",
  },
  {
    kicker: '6.7', title: "Entalpi ikatan", sub: "energi masuk untuk memutus, energi keluar untuk membentuk",
    body: `
      <p class="lede">Reaksi dapat dibayangkan dalam dua tahap: putuskan semua ikatan pada pereaksi, lalu bentuk semua ikatan pada produk. Pemutusan ikatan membutuhkan energi; pembentukannya melepaskan energi.</p>
      <p><b>Entalpi ikatan</b> adalah energi untuk memutuskan satu mol ikatan dalam fase gas. Tabel mencantumkan nilai rata-rata dari banyak molekul:</p>
      <table class="data">
        <tr><th>ikatan</th>${Object.keys(M.BE).map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>kJ/mol</th>${Object.values(M.BE).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H = &\textstyle\sum(\text{bonds broken}) \\ &- \textstyle\sum(\text{bonds formed})\end{aligned}`)}</div>
      <p><b>Contoh.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(g). Gambar strukturnya dan hitung ikatannya: 4 C–H dan 2 O=O diputuskan; 2 C=O dan 4 O–H dibentuk. Dalam kJ per mol reaksi:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in} &= 4(${M.BE['C–H']}) + 2(${M.BE['O=O']}) = ${M.BE_IN} \\ \text{out} &= 2(${M.BE['C=O']}) + 4(${M.BE['O–H']}) = ${M.BE_OUT} \\ \Delta H &= ${M.BE_IN} - ${M.BE_OUT} = ${M.DH_BOND}\ \text{kJ}\end{aligned}`)}</div>
      <p>Ikatan yang dibentuk lebih kuat daripada ikatan yang diputuskan, sehingga reaksinya eksotermik. Hasil pengukurannya ${f(M.DH_COMB_G)} kJ: perkiraan ini mendekati tetapi tidak tepat, karena setiap nilai tabel adalah rata-rata dan bukan ikatan pada molekul ini.</p>`,
    cam: { target: [ST.bond + 1.2, 0.6, 0], az: 0, el: 5, dist: 34 }, lit: 'dHbond', look: {}, scene: 'bond',
    fig: "Ikatan putus, ikatan terbentuk",
  },
  {
    kicker: '6.8', title: "Entalpi pembentukan", sub: "setiap senyawa diukur dari unsur-unsurnya",
    body: `
      <p class="lede"><b>Entalpi pembentukan standar</b>, Δ<i>H</i>°<sub>f</sub>, adalah perubahan entalpi ketika satu mol senyawa terbentuk dari unsur-unsurnya dalam keadaan standar (1 atm, biasanya 25 °C).</p>
      <p>Untuk unsur dalam keadaan standar, seperti ${O2}(g), ${H2}(g), atau C(s, grafit), Δ<i>H</i>°<sub>f</sub> = 0. Pembentukan didefinisikan dari unsur-unsurnya, sehingga unsur-unsur itulah titik nolnya.</p>
      <table class="data">
        <tr><th>zat</th><td>${CH4}(g)</td><td>${CO2}(g)</td><td>${H2O}(l)</td><td>${H2O}(g)</td></tr>
        <tr><th>Δ<i>H</i>°<sub>f</sub> (kJ/mol)</th><td>${f(D.CH4)}</td><td>${f(D.CO2)}</td><td>${f(D.H2Ol)}</td><td>${f(D.H2Og)}</td></tr>
      </table>
      <p>Setiap reaksi dapat dijalankan, di atas kertas, dengan menguraikan pereaksi menjadi unsur-unsurnya lalu membentuk produk. Hasilnya</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ_\text{rxn} = &\textstyle\sum n\,\Delta H^\circ_f(\text{products}) \\ &- \textstyle\sum n\,\Delta H^\circ_f(\text{reactants})\end{aligned}`)}</div>
      <p><b>Contoh.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(l):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ &= [${t(D.CO2)} + 2(${t(D.H2Ol)})] \\ &\quad - [${t(D.CH4)} + 2(0)] \\ &= ${t(M.DH_COMB)}\ \text{kJ/mol}_\text{rxn}\end{aligned}`)}</div>
      <p>Kalikan setiap Δ<i>H</i>°<sub>f</sub> dengan koefisiennya, dan perhatikan wujudnya: air sebagai gas memberi ${f(M.DH_COMB_G)} kJ.</p>`,
    cam: { target: [ST.form + 1.2, 0.2, 0], az: 0, el: 5, dist: 36 }, lit: 'dHform', look: {}, scene: 'form',
    fig: "Melalui unsur-unsur",
  },
  {
    kicker: '6.9', title: "Hukum Hess", sub: "jumlahkan tahapnya, jumlahkan ΔH-nya",
    body: `
      <p class="lede">Entalpi adalah <b>fungsi keadaan</b>: Δ<i>H</i> hanya bergantung pada keadaan awal dan akhir suatu proses, bukan pada lintasannya. Jadi jika suatu reaksi merupakan jumlah dari beberapa tahap, Δ<i>H</i>-nya adalah jumlah dari tahap-tahap itu. Inilah <b>hukum Hess</b>.</p>
      <p>Karbon dapat terbakar langsung menjadi ${CO2}, atau lebih dulu menjadi CO lalu menjadi ${CO2}:</p>
      <table class="data">
        <tr><td>C(s) + ½ ${O2}(g) → CO(g)</td><td>${f(M.HESS.co)} kJ</td></tr>
        <tr><td>CO(g) + ½ ${O2}(g) → ${CO2}(g)</td><td>${f(M.HESS_2)} kJ</td></tr>
        <tr><th>C(s) + ${O2}(g) → ${CO2}(g)</th><th>${f(M.HESS.co2)} kJ</th></tr>
      </table>
      <p>Agar persamaan yang diberikan berjumlah menjadi persamaan target: <b>balikkan</b> satu persamaan dan ubah tanda Δ<i>H</i>-nya; <b>kalikan</b> satu persamaan dengan suatu faktor dan kalikan Δ<i>H</i>-nya dengan faktor yang sama; lalu jumlahkan, dengan mencoret zat yang muncul di kedua ruas.</p>
      <p><b>Contoh.</b> Tentukan Δ<i>H</i> untuk 2 C(s) + ${H2}(g) → C<sub>2</sub>H<sub>2</sub>(g) dari tiga reaksi pembakaran:</p>
      <table class="data">
        <tr><td>(1) C(s) + ${O2} → ${CO2}</td><td>${f(M.ACET.c)}</td><td>× 2</td></tr>
        <tr><td>(2) ${H2} + ½ ${O2} → ${H2O}(l)</td><td>${f(M.ACET.h2)}</td><td>tetap</td></tr>
        <tr><td>(3) C<sub>2</sub>H<sub>2</sub> + ⁵⁄₂ ${O2} → 2 ${CO2} + ${H2O}(l)</td><td>${f(M.ACET.c2h2)}</td><td>dibalik</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= 2(${t(M.ACET.c)}) + (${t(M.ACET.h2)}) \\ &\quad + ${t(-M.ACET.c2h2)} \\ &= ${sg(M.ACET_DH).replace('−', '-')}\ \text{kJ}\end{aligned}`)}</div>
      <p>${CO2}, air, dan ⁵⁄₂ ${O2} saling meniadakan, menyisakan reaksi target. Jawabannya positif: asetilena berada ${f(M.ACET_DH)} kJ di atas unsur-unsur penyusunnya.</p>`,
    cam: { target: [ST.hess + 0.4, 0.2, 0], az: 0, el: 5, dist: 32 }, lit: 'direct', look: {}, scene: 'hess',
    fig: "Dua jalur, satu ΔH",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const T1 = x => `${x.toFixed(1)} °C`;
export const PLATES = {
  coldpack: { text: `${M.PACK.salt.toFixed(1)} g NH₄NO₃ melarut dalam ${M.PACK.water.toFixed(1)} g air. Pelarutannya menyerap kalor, sehingga air di sekitarnya menjadi dingin: endotermik.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["ΔH pelarutan", `+${S.cold.dH} kJ/mol`], ['temperature', T1(M.packT('cold', s.c))]] },
  hotpack: { text: `${M.PACK.salt.toFixed(1)} g CaCl₂ melarut dalam ${M.PACK.water.toFixed(1)} g air. Ion-ionnya menarik air dengan kuat; pembentukan gaya tarik itu melepaskan lebih banyak energi daripada yang dibutuhkan untuk memecah kristal, sehingga air menghangat: eksotermik.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["ΔH pelarutan", `${f(S.hot.dH)} kJ/mol`], ['temperature', T1(M.packT('hot', s.c))]] },
  heatIn: { text: "Kalor mengalir dari lingkungan ke sistem. Kalor hanya mengalir selama garam melarut.", facts: s => [["kalor yang diserap sejauh ini", `${(M.packQ('cold') * M.packU(s.c)).toFixed(2)} kJ`]] },
  heatOut: { text: "Kalor mengalir dari sistem keluar ke lingkungan. Termometer mengukur lingkungan, sehingga suhunya naik.", facts: s => [["kalor yang dilepas sejauh ini", `${(-M.packQ('hot') * M.packU(s.c)).toFixed(2)} kJ`]] },
  exoDiag: { text: "Metana terbakar. Produk berada di bawah pereaksi; selisihnya dilepaskan sebagai kalor.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol reaksi`]] },
  endoDiag: { text: "Nitrogen dan oksigen membentuk NO, seperti dalam mesin yang panas. Produk berada di atas pereaksi; selisihnya diserap sebagai kalor.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol reaksi`]] },
  dHexo: { text: "ΔH = H(produk) − H(pereaksi). Mengarah ke bawah: negatif, eksotermik.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol reaksi`]] },
  dHendo: { text: "ΔH = H(produk) − H(pereaksi). Mengarah ke atas: positif, endotermik.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol reaksi`]] },
  eaExo: { text: "Energi aktivasi: seberapa tinggi penghalang berada di atas pereaksi. Ia menentukan laju, bukan ΔH.", facts: () => [] },
  eaEndo: { text: "Energi aktivasi reaksi endotermik paling sedikit sebesar ΔH-nya, karena penghalangnya berada di atas produk.", facts: () => [] },
  tgraph: { text: "Kedua suhu terhadap waktu. Keduanya mendekati suhu akhir yang sama lalu tetap di sana: kesetimbangan termal.", facts: s => [['copper', T1(M.tCu(s.c))], ['water', T1(M.tW(s.c))], ['final', T1(M.T_FINAL)]] },
  copper: { text: `${EQ.mCu.toFixed(1)} g tembaga, c = ${M.C_CU} J/g °C. Kapasitas kalornya hanya ${M.CCU.toFixed(1)} J/°C, sehingga suhunya mudah berubah.`, facts: s => [['temperature', T1(M.tCu(s.c))], ["kapasitas kalor mc", `${M.CCU.toFixed(1)} J/°C`]] },
  water: { text: `${EQ.mW.toFixed(1)} g air, c = ${M.C_WATER} J/g °C: kapasitas kalor ${M.CW.toFixed(0)} J/°C, lebih dari dua puluh kali kapasitas tembaga.`, facts: s => [['temperature', T1(M.tW(s.c))], ["kapasitas kalor mc", `${M.CW.toFixed(0)} J/°C`]] },
  flow: { text: "Kalor: energi yang berpindah dari partikel-partikel yang bergerak lebih cepat pada benda yang lebih panas ke partikel yang lebih lambat pada benda yang lebih dingin, melalui tumbukan di perbatasan. Perpindahannya melambat saat kedua suhu saling mendekat dan berhenti saat suhunya sama.", facts: s => [["kalor yang berpindah sejauh ini", `${M.eqQ(s.c).toFixed(0)} J`], ["seluruhnya", `${M.Q_EQ.toFixed(0)} J`]] },
  cup: { text: "Dua cangkir busa bersarang dan sebuah tutup. Busa menghantarkan kalor dengan buruk, sehingga hampir seluruh kalor reaksi tetap berada dalam larutan. Kapasitas kalor cangkir sendiri dianggap dapat diabaikan.", facts: () => [] },
  soln: { text: `${M.CAL_MASS.toFixed(1)} g larutan, dianggap memiliki kalor jenis air. H₃O⁺ (merah) dan OH⁻ (biru) bertemu dan membentuk air, melepaskan kalor ke dalamnya.`, facts: s => [['temperature', T1(M.calT(s.c))], ["kalor yang diterima sejauh ini", `${(M.CAL_MASS * M.C_WATER * (M.calT(s.c) - CAL.Ti)).toFixed(0)} J`]] },
  thermo: { text: "Termometer mengukur larutan, yaitu lingkungan reaksi. Kenaikan suhu berarti reaksinya eksotermik.", facts: s => [['reading', T1(M.calT(s.c))]] },
  tcurve: { text: `Suhu tetap datar pada ${CAL.Ti.toFixed(1)} °C hingga larutan dicampur, lalu naik cepat hingga ${CAL.Tf.toFixed(1)} °C.`, facts: s => [["T sekarang", T1(M.calT(s.c))], ['ΔT', `${M.CAL_DT.toFixed(1)} °C`], ["q = mcΔT", `${M.CAL_Q.toFixed(0)} J`]] },
  hcurve: { text: "Suhu terhadap kalor yang ditambahkan. Miring saat satu fase menghangat; datar pada 0 °C dan 100 °C saat terjadi perubahan fase.", facts: s => { const q = M.heatQ(s.c); return [["kalor yang ditambahkan", `${q.toFixed(1)} kJ`], ['temperature', T1(M.heatT(q))], ['now', M.heatStage(q)]]; } },
  sample: { text: "Molekul-molekul air: terkunci dalam kisi yang bergetar, lalu saling bergeser, lalu terbang bebas. Kalor pada tahap datar dipakai untuk memisahkan molekul-molekul itu.", facts: s => { const q = M.heatQ(s.c); return [["cair atau gas", `${(100 * M.melted(q)).toFixed(0)}%`], ['gas', `${(100 * M.boiled(q)).toFixed(0)}%`]]; } },
  mix: { text: "Dua H₂ dan satu O₂ menjadi dua H₂O: satu kali jalannya persamaan seperti yang tertulis. Setiap letupan adalah kalor yang dilepaskan.", facts: s => [["mol reaksi", M.rxnDone(s.c).toFixed(2)]] },
  heatbar: { text: `Kalor yang dilepaskan: ${f(-M.DH_H2)} kJ per mol reaksi, sehingga bertambah dalam langkah yang sama besar.`, facts: s => [['released', `${(-M.DH_H2 * M.rxnDone(s.c)).toFixed(1)} kJ`], ['ΔH', `${f(M.DH_H2)} kJ/mol reaksi`]] },
  atoms: { text: "Metana dan dua molekul oksigen terurai menjadi atom-atom, yang kemudian bergabung menjadi karbon dioksida dan dua molekul air.", facts: s => { const b = M.bondStep(s.c); return [["ikatan terputus", `${Math.min(Math.floor(b), 6)} dari 6`], ["ikatan terbentuk", `${Math.max(Math.floor(b) - 6, 0)} dari 6`]]; } },
  ladder: { text: "Entalpi, selangkah demi selangkah: naik sebesar setiap entalpi ikatan saat ikatan putus, turun sebesar itu saat ikatan terbentuk.", facts: s => [["H sekarang", `${f(M.bondH(M.bondStep(s.c)), 0)} kJ`], ["puncak (atom bebas)", `+${M.BE_IN} kJ`]] },
  dHbond: { text: "Di mana tangga berakhir: ikatan yang diputuskan dikurangi ikatan yang dibentuk.", facts: () => [['broken', `${M.BE_IN} kJ`], ['formed', `${M.BE_OUT} kJ`], ['ΔH', `${M.DH_BOND} kJ`]] },
  elements: { text: "Karbon, hidrogen, dan oksigen dalam keadaan standarnya. Entalpi pembentukannya nol menurut definisi: tingkat acuan tempat semua ΔH°f diukur.", facts: () => [['ΔH°f', '0']] },
  reactants: { text: "Satu mol CH₄ dan dua mol O₂.", facts: () => [["Σ nΔH°f", `${f(D.CH4)} kJ`]] },
  products: { text: "Satu mol CO₂ dan dua mol H₂O cair.", facts: () => [["Σ nΔH°f", `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  formPath: { text: "Naik: menguraikan CH₄ menjadi unsur-unsurnya, kebalikan dari pembentukannya. Turun: membentuk CO₂ dan dua H₂O dari unsur-unsurnya.", facts: () => [['up', `+${f(-D.CH4)} kJ`], ['down', `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  dHform: { text: "Reaksi berjalan langsung dari pereaksi ke hasil reaksi; ΔH-nya sama dengan lintasan melalui unsur-unsurnya.", facts: () => [['ΔH°rxn', `${f(M.DH_COMB)} kJ`]] },
  hessTop: { text: "Grafit dan oksigen: unsur, H = 0.", facts: () => [] },
  hessMid: { text: "Karbon monoksida dan oksigen yang masih akan bereaksi. Tidak semua jalur harus melewati titik ini.", facts: () => [["ΔH°f CO", `${f(D.CO)} kJ/mol`]] },
  hessBot: { text: "Karbon dioksida.", facts: () => [["ΔH°f CO₂", `${f(D.CO2)} kJ/mol`]] },
  direct: { text: "Karbon dibakar langsung menjadi CO₂.", facts: () => [['ΔH', `${f(M.HESS.co2)} kJ`]] },
  twostep: { text: "Karbon menjadi CO, lalu CO menjadi CO₂. Kedua tahap itu dijumlahkan menjadi satu reaksi: awal yang sama, akhir yang sama, ΔH yang sama.", facts: () => [["tahap 1", `${f(M.HESS.co)} kJ`], ["tahap 2", `${f(M.HESS_2)} kJ`], ['sum', `${f(M.HESS.co + M.HESS_2)} kJ`]] },
};
