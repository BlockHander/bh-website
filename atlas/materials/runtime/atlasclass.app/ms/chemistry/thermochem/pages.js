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
    kicker: "Bab 6", title: "Termokimia", sub: "haba tindak balas",
    body: `
      <p class="lede">Setiap tindak balas kimia dan setiap perubahan keadaan memindahkan tenaga antara bahan yang berubah dengan segala yang mengelilinginya. Termokimia mengukur tenaga itu sebagai haba.</p>
      <p>Dalam cawan, asid dan bes bertindak balas. Tenaga yang dibebaskan oleh tindak balas itu masuk ke dalam air, dan termometer naik ${f(M.CAL_DT)} °C. Daripada kenaikan itu, jisim air dan jumlah haba yang diperlukan air bagi setiap darjah, haba tindak balas dapat dikira.</p>
      <p>Bab ini mengikuti tenaga sebagai haba: ke arah mana ia mengalir, bagaimana ia diukur, apa yang berlaku semasa peleburan dan pendidihan, dan bagaimana haba tindak balas diperoleh daripada ikatan, daripada jadual entalpi pembentukan, dan daripada penambahan tindak balas.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 16, el: 10, dist: 31 }, lit: 'thermo', look: {}, scene: 'cal',
    fig: "Tindak balas memanaskan air",
  },
  {
    kicker: '6.1', title: "Proses endotermik dan eksotermik", sub: "arah aliran haba",
    body: `
      <p class="lede"><b>Sistem</b> ialah bahan yang dikaji: garam dan air yang melarutkannya, misalnya. <b>Persekitaran</b> ialah segala yang lain. Tenaga yang diperoleh sistem hilang daripada persekitaran, dan sebaliknya.</p>
      <p>Suatu proses bersifat <b>endotermik</b> apabila sistem menyerap haba daripada persekitaran, dan <b>eksotermik</b> apabila sistem membebaskan haba kepadanya. Termometer membaca persekitaran: bacaannya turun dalam proses endotermik dan naik dalam proses eksotermik.</p>
      <p>Memutuskan ikatan atau menarik zarah berjauhan melawan tarikannya sentiasa memerlukan tenaga. Membentuk ikatan atau tarikan sentiasa membebaskannya. Suatu proses bersifat eksotermik apabila apa yang dibentuknya membebaskan lebih banyak tenaga daripada kos memutuskan apa yang dipecahkannya.</p>
      <p>Ini meliputi perubahan fizik dan juga tindak balas. Peleburan dan pendidihan bersifat endotermik; pembekuan dan kondensasi bersifat eksotermik. Pelarutan boleh berlaku dengan kedua-dua cara: NH<sub>4</sub>NO<sub>3</sub> menyerap ${f(S.cold.dH)} kJ bagi setiap mol yang dilarutkan, dan CaCl<sub>2</sub> membebaskan ${f(-S.hot.dH)} kJ bagi setiap mol.</p>
      <p><b>Contoh.</b> ${f(M.PACK.salt)} g ${S.cold.html} (${S.cold.M} g/mol) dilarutkan dalam ${f(M.PACK.water)} g air pada ${f(M.PACK.T0)} °C. Ia menyerap haba (<i>q</i> > 0), yang diambil daripada ${f(M.PACK.salt + M.PACK.water)} g larutan, maka ΔT larutan itu negatif:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.PACK.salt)}}{${S.cold.M}} = ${M.packN('cold').toFixed(3)}\ \text{mol} \\ q &= ${M.packN('cold').toFixed(3)} \times ${f(S.cold.dH)} = ${M.packQ('cold').toFixed(2)}\ \text{kJ} \\ \Delta T &= \frac{-${(M.packQ('cold') * 1000).toFixed(0)}}{(${f(M.PACK.salt + M.PACK.water)})(${M.C_WATER})} = ${t(M.packDT('cold'))}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>Pek sejuk itu turun ke ${f(M.PACK.T0 + M.packDT('cold'))} °C. Jisim ${S.hot.html} yang sama memanaskan airnya sebanyak ${f(M.packDT('hot'))} °C, ke ${f(M.PACK.T0 + M.packDT('hot'))} °C.</p>`,
    cam: { target: [ST.exo, 0.7, 0], az: 0, el: 8, dist: 31 }, lit: 'heatOut', look: {}, scene: 'exo',
    fig: "Haba masuk, haba keluar",
  },
  {
    kicker: '6.2', title: "Gambar rajah tenaga", sub: "bahan tindak balas, hasil dan pendakian di antara keduanya",
    body: `
      <p class="lede">Gambar rajah tenaga memplot entalpi <i>H</i> bagi sistem yang bertindak balas melawan kemajuan tindak balas. Bahan tindak balas di sebelah kiri, hasil di sebelah kanan.</p>
      <p>Beza ketinggian antara keduanya ialah <b>entalpi tindak balas</b>:</p>
      <div class="eq">${tex(String.raw`\Delta H = H_\text{products} - H_\text{reactants}`)}</div>
      <p>Dalam tindak balas eksotermik, hasil terletak lebih rendah, jadi Δ<i>H</i> < 0; tenaga yang hilang telah keluar sebagai haba. Pembakaran metana, ${CH4} + 2 ${O2} → ${CO2} + 2 ${H2O}(l), mempunyai Δ<i>H</i> = ${f(M.DH_COMB)} ${kJr}.</p>
      <p>Dalam tindak balas endotermik, hasil terletak lebih tinggi, jadi Δ<i>H</i> > 0. N<sub>2</sub> + ${O2} → 2 NO mempunyai Δ<i>H</i> = ${sg(M.DH_NO)} ${kJr}.</p>
      <p>Di antara kedua-dua aras itu terdapat bonggol. Ketinggiannya di atas bahan tindak balas ialah <b>tenaga pengaktifan</b>, <i>E</i><sub>a</sub>: tenaga yang diperlukan zarah yang berlanggar untuk menyusun semula. Ia menentukan kelajuan tindak balas, bukan jumlah haba yang dibebaskan. Δ<i>H</i> hanya bergantung pada kedudukan awal dan akhir sistem.</p>`,
    cam: { target: [ST.diag, 0.4, 0], az: 0, el: 4, dist: 43 }, lit: 'dHexo', look: {}, scene: 'diag',
    fig: "Eksotermik dan endotermik",
  },
  {
    kicker: '6.3', title: "Pemindahan haba dan keseimbangan terma", sub: "daripada panas ke sejuk, sehingga suhu menjadi sama",
    body: `
      <p class="lede">Suhu mengukur purata tenaga kinetik zarah sesuatu bahan. Apabila objek panas menyentuh objek sejuk, zarahnya berlanggar pada sempadan, dan secara purata zarah yang lebih laju kehilangan tenaga kepada zarah yang lebih perlahan.</p>
      <p>Pemindahan tenaga akibat beza suhu itu ialah <b>haba</b>. Ia sentiasa mengalir daripada suhu yang lebih tinggi ke suhu yang lebih rendah, dan berhenti apabila kedua-duanya mencapai suhu yang sama: <b>keseimbangan terma</b>.</p>
      <p>Jika tiada haba yang terlepas, setiap joule yang hilang daripada objek panas diperoleh objek sejuk:</p>
      <div class="eq">${tex(String.raw`q_\text{hot} = -q_\text{cold}`)}</div>
      <p><b>Contoh.</b> ${f(EQ.mCu)} g kuprum (<i>c</i> = ${M.C_CU} J/g °C) pada ${f(EQ.TCu)} °C dijatuhkan ke dalam ${f(EQ.mW)} g air pada ${f(EQ.TW)} °C. Samakan haba yang hilang dengan haba yang diperoleh dan selesaikan untuk suhu akhir:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&(${f(EQ.mCu)})(${M.C_CU})(${f(EQ.TCu)} - T_f) \\ &\quad = (${f(EQ.mW)})(${M.C_WATER})(T_f - ${f(EQ.TW)}) \\ &T_f = ${M.T_FINAL.toFixed(1)}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>Kuprum turun ${f(EQ.TCu - M.T_FINAL)} °C; air hanya naik ${f(M.T_FINAL - EQ.TW)} °C. Kedua-duanya mengambil bahagian dalam ${(M.Q_EQ / 1000).toFixed(2)} kJ haba yang sama, tetapi air memerlukan jauh lebih banyak tenaga bagi setiap darjah.</p>`,
    cam: { target: [ST.equil, 0.2, 0], az: 8, el: 6, dist: 30 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "Kuprum dan air mencapai satu suhu",
  },
  {
    kicker: '6.4', title: "Muatan haba dan kalorimetri", sub: "q = mcΔT",
    body: `
      <p class="lede">Haba yang diperlukan untuk memanaskan suatu sampel berkadar dengan jisimnya dan kenaikan suhunya:</p>
      <div class="eq">${tex(String.raw`q = mc\,\Delta T`)}</div>
      <p><i>c</i> ialah <b>muatan haba tentu</b>, iaitu haba untuk memanaskan 1 g sebanyak 1 °C. <b>Muatan haba</b> <i>C</i> = <i>mc</i> ialah haba untuk memanaskan seluruh objek sebanyak 1 °C. <i>q</i> positif bermaksud sampel memperoleh haba.</p>
      <table class="data">
        <tr><th>bahan</th><td>air</td><td>aluminium</td><td>besi</td><td>kuprum</td></tr>
        <tr><th><i>c</i> (J/g °C)</th><td>${M.C_WATER}</td><td>${M.C_AL}</td><td>${M.C_FE}</td><td>${M.C_CU}</td></tr>
      </table>
      <p><b>Kalorimeter</b> menjalankan suatu proses di dalam jisim air yang diketahui dan mengukur perubahan suhu air itu. Dalam kalorimeter cawan kopi, cawan menahan haba, jadi haba yang dibebaskan tindak balas ialah haba yang diperoleh larutan: <i>q</i><sub>rxn</sub> = −<i>q</i><sub>soln</sub>.</p>
      <p><b>Contoh.</b> ${f(CAL.V)} mL HCl ${CAL.M.toFixed(2)} M dan ${f(CAL.V)} mL NaOH ${CAL.M.toFixed(2)} M, kedua-duanya pada ${f(CAL.Ti)} °C, dicampurkan. Suhu naik ke ${f(CAL.Tf)} °C. Anggap larutan itu sebagai ${f(M.CAL_MASS)} g air:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_\text{soln} &= (${f(M.CAL_MASS)})(${M.C_WATER})(${f(M.CAL_DT)}) \\ &= ${M.CAL_Q.toFixed(0)}\ \text{J} \\ n_{\text{H}_2\text{O}} &= (${(CAL.V / 1000).toFixed(3)})(${CAL.M.toFixed(2)}) = ${M.CAL_N.toFixed(4)}\ \text{mol} \\ \Delta H &= \frac{-${(M.CAL_Q / 1000).toFixed(2)}\ \text{kJ}}{${M.CAL_N.toFixed(4)}\ \text{mol}} \\ &= ${t(M.CAL_DH)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>Tandanya negatif kerana tindak balas membebaskan haba yang diperoleh air. Haba yang hilang melalui cawan atau ke udara menjadikan Δ<i>T</i> yang diukur terlalu kecil, dan magnitud Δ<i>H</i> juga terlalu kecil.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 6, el: 6, dist: 29 }, lit: 'tcurve', look: {}, scene: 'cal',
    fig: "Kalorimeter cawan kopi",
  },
  {
    kicker: '6.5', title: "Tenaga perubahan fasa", sub: "langkah mendatar pada lengkung pemanasan",
    body: `
      <p class="lede">Panaskan ${f(M.HEAT.m)} g ais pada kadar tetap dari ${f(M.HEAT.T0)} °C hingga menjadi stim pada ${f(M.HEAT.T1)} °C. Suhu naik, berhenti ketika ais melebur, naik lagi, dan berhenti sekali lagi ketika air mendidih.</p>
      <p>Pada bahagian yang curam, haba menjadikan zarah bergerak lebih laju: <i>q</i> = <i>mc</i>Δ<i>T</i>, dengan setiap fasa mempunyai <i>c</i> tersendiri. Pada bahagian yang mendatar, haba digunakan untuk menarik zarah berjauhan melawan daya tarikan antara zarah, bukan untuk tenaga kinetik, jadi suhu kekal. Di sini <i>q</i> = <i>n</i>Δ<i>H</i>, dengan <b>entalpi pelakuran</b> Δ<i>H</i><sub>fus</sub> = ${M.DH_FUS} kJ/mol dan <b>entalpi pengewapan</b> Δ<i>H</i><sub>vap</sub> = ${M.DH_VAP} kJ/mol.</p>
      <table class="data">
        <tr><th>langkah</th><th>cara</th><th><i>q</i> (kJ)</th></tr>
        ${M.HEAT_STEPS.map(([name, q], i) => `<tr><td>${name}</td><td>${[`<i>mc</i><sub>ais</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>fus</sub>`, `<i>mc</i><sub>air</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>vap</sub>`, `<i>mc</i><sub>stim</sub>Δ<i>T</i>`][i]}</td><td>${q.toFixed(2)}</td></tr>`).join('')}
        <tr><th>jumlah</th><td></td><td>${M.HEAT_TOTAL.toFixed(1)}</td></tr>
      </table>
      <p>Di sini <i>n</i> = ${f(M.HEAT.m)}/${M.M_H2O} = ${M.HEAT_N.toFixed(3)} mol. Pendidihan memerlukan haba paling banyak: peleburan hanya melonggarkan daya tarikan, manakala pendidihan memisahkan molekul sepenuhnya.</p>
      <p>Jika dibalikkan, setiap langkah membebaskan haba yang sama: pemeluwapan dan pembekuan adalah eksotermik, dengan Δ<i>H</i> = −Δ<i>H</i><sub>vap</sub> dan −Δ<i>H</i><sub>fus</sub>.</p>`,
    cam: { target: [ST.phase - 0.3, 0.5, 0], az: 4, el: 5, dist: 35 }, lit: 'hcurve', look: {}, scene: 'phase',
    fig: "Lengkung pemanasan air",
  },
  {
    kicker: '6.6', title: "Entalpi tindak balas", sub: "ΔH tertakluk pada persamaan seperti yang ditulis",
    body: `
      <p class="lede">Pada tekanan tetap, haba yang diserap atau dibebaskan oleh suatu tindak balas ialah <b>perubahan entalpi</b>, Δ<i>H</i>. Ia dinyatakan bagi setiap mol tindak balas: sekali melalui persamaan seimbang seperti yang ditulis, dengan pekalinya dalam mol.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}2\,\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\,\text{H}_2\text{O}(l) \\ \Delta H = ${t(M.DH_H2)}\ \text{kJ/mol}_\text{rxn}\end{gathered}`)}</div>
      <p>Itu ialah ${f(-M.DH_H2)} kJ dibebaskan bagi setiap 2 mol ${H2} dan 1 mol ${O2} yang digunakan, atau 2 mol air yang terbentuk. Jika persamaan berubah, Δ<i>H</i> turut berubah:</p>
      <table class="data">
        <tr><th>persamaan</th><th>Δ<i>H</i> (kJ)</th></tr>
        <tr><td>2 ${H2} + ${O2} → 2 ${H2O}</td><td>${f(M.DH_H2)}</td></tr>
        <tr><td>${H2} + ½ ${O2} → ${H2O}</td><td>${f(M.DH_H2 / 2)}</td></tr>
        <tr><td>2 ${H2O} → 2 ${H2} + ${O2}</td><td>${sg(-M.DH_H2)}</td></tr>
      </table>
      <p>Separuhkan pekali dan Δ<i>H</i> turut separuh; balikkan tindak balas dan tanda Δ<i>H</i> bertukar.</p>
      <p><b>Contoh.</b> Berapakah haba yang dibebaskan apabila ${f(M.BURN.g)} g ${H2} dibakar?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{H}_2} &= \frac{${f(M.BURN.g)}}{${M.M_H2}} = ${(M.BURN.g / M.M_H2).toFixed(3)}\ \text{mol} \\ n_\text{rxn} &= \frac{${(M.BURN.g / M.M_H2).toFixed(3)}}{2} = ${M.BURN_NRXN.toFixed(3)}\ \text{mol} \\ q &= ${M.BURN_NRXN.toFixed(3)} \times (${t(M.DH_H2)}) \\ &= ${t(M.BURN_Q, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Kira-kira ${f(-M.BURN_Q, 0)} kJ keluar sebagai haba. Dalam rajah, setiap peristiwa ialah satu mol tindak balas, dan setiap satu menambah ${f(-M.DH_H2)} kJ kepada haba yang keluar.</p>`,
    cam: { target: [ST.rxn - 0.3, 0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'heatbar', look: {}, scene: 'rxn',
    fig: "Setiap mol tindak balas, haba yang sama",
  },
  {
    kicker: '6.7', title: "Entalpi ikatan", sub: "tenaga masuk untuk memutuskan, tenaga keluar untuk membentuk",
    body: `
      <p class="lede">Suatu tindak balas boleh dibayangkan dalam dua peringkat: putuskan setiap ikatan dalam bahan tindak balas, kemudian bentukkan setiap ikatan dalam hasil. Pemutusan ikatan memerlukan tenaga; pembentukan ikatan membebaskannya.</p>
      <p><b>Entalpi ikatan</b> ialah tenaga untuk memutuskan satu mol ikatan dalam fasa gas. Jadual menyenaraikan purata bagi banyak molekul:</p>
      <table class="data">
        <tr><th>ikatan</th>${Object.keys(M.BE).map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>kJ/mol</th>${Object.values(M.BE).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H = &\textstyle\sum(\text{bonds broken}) \\ &- \textstyle\sum(\text{bonds formed})\end{aligned}`)}</div>
      <p><b>Contoh.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(g). Lukis struktur dan kira ikatan: 4 C–H dan 2 O=O diputuskan; 2 C=O dan 4 O–H dibentuk. Dalam kJ bagi setiap mol tindak balas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in} &= 4(${M.BE['C–H']}) + 2(${M.BE['O=O']}) = ${M.BE_IN} \\ \text{out} &= 2(${M.BE['C=O']}) + 4(${M.BE['O–H']}) = ${M.BE_OUT} \\ \Delta H &= ${M.BE_IN} - ${M.BE_OUT} = ${M.DH_BOND}\ \text{kJ}\end{aligned}`)}</div>
      <p>Ikatan yang dibentuk lebih kuat daripada ikatan yang diputuskan, jadi tindak balas ini eksotermik. Nilai yang diukur ialah ${f(M.DH_COMB_G)} kJ: anggaran ini hampir tetapi tidak tepat, kerana setiap nilai dalam jadual ialah purata dan bukan ikatan dalam molekul ini.</p>`,
    cam: { target: [ST.bond + 1.2, 0.6, 0], az: 0, el: 5, dist: 34 }, lit: 'dHbond', look: {}, scene: 'bond',
    fig: "Ikatan diputuskan, ikatan dibentuk",
  },
  {
    kicker: '6.8', title: "Entalpi pembentukan", sub: "setiap sebatian diukur daripada unsur-unsurnya",
    body: `
      <p class="lede"><b>Entalpi pembentukan piawai</b>, Δ<i>H</i>°<sub>f</sub>, ialah perubahan entalpi apabila satu mol sebatian terbentuk daripada unsur-unsurnya dalam keadaan piawai (1 atm, biasanya 25 °C).</p>
      <p>Bagi unsur dalam keadaan piawai, seperti ${O2}(g), ${H2}(g) atau C(s, grafit), Δ<i>H</i>°<sub>f</sub> = 0. Pembentukan ditakrifkan daripada unsur, maka unsur ialah sifar.</p>
      <table class="data">
        <tr><th>bahan</th><td>${CH4}(g)</td><td>${CO2}(g)</td><td>${H2O}(l)</td><td>${H2O}(g)</td></tr>
        <tr><th>Δ<i>H</i>°<sub>f</sub> (kJ/mol)</th><td>${f(D.CH4)}</td><td>${f(D.CO2)}</td><td>${f(D.H2Ol)}</td><td>${f(D.H2Og)}</td></tr>
      </table>
      <p>Mana-mana tindak balas boleh dijalankan, di atas kertas, dengan menguraikan bahan tindak balas kepada unsur, kemudian membentuk hasil. Ini memberikan</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ_\text{rxn} = &\textstyle\sum n\,\Delta H^\circ_f(\text{products}) \\ &- \textstyle\sum n\,\Delta H^\circ_f(\text{reactants})\end{aligned}`)}</div>
      <p><b>Contoh.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(l):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ &= [${t(D.CO2)} + 2(${t(D.H2Ol)})] \\ &\quad - [${t(D.CH4)} + 2(0)] \\ &= ${t(M.DH_COMB)}\ \text{kJ/mol}_\text{rxn}\end{aligned}`)}</div>
      <p>Darabkan setiap Δ<i>H</i>°<sub>f</sub> dengan pekalinya, dan perhatikan keadaan fizik: air sebagai gas memberikan ${f(M.DH_COMB_G)} kJ.</p>`,
    cam: { target: [ST.form + 1.2, 0.2, 0], az: 0, el: 5, dist: 36 }, lit: 'dHform', look: {}, scene: 'form',
    fig: "Melalui unsur",
  },
  {
    kicker: '6.9', title: "Hukum Hess", sub: "tambah langkah, tambah ΔH-nya",
    body: `
      <p class="lede">Entalpi ialah <b>fungsi keadaan</b>: Δ<i>H</i> hanya bergantung pada keadaan awal dan akhir sesuatu proses, bukan pada lintasannya. Jadi jika sesuatu tindak balas ialah hasil tambah beberapa langkah, Δ<i>H</i>-nya ialah hasil tambah nilai bagi langkah-langkah itu. Itulah <b>hukum Hess</b>.</p>
      <p>Karbon boleh terbakar terus menjadi ${CO2}, atau mula-mula menjadi CO dan kemudian menjadi ${CO2}:</p>
      <table class="data">
        <tr><td>C(s) + ½ ${O2}(g) → CO(g)</td><td>${f(M.HESS.co)} kJ</td></tr>
        <tr><td>CO(g) + ½ ${O2}(g) → ${CO2}(g)</td><td>${f(M.HESS_2)} kJ</td></tr>
        <tr><th>C(s) + ${O2}(g) → ${CO2}(g)</th><th>${f(M.HESS.co2)} kJ</th></tr>
      </table>
      <p>Untuk menjadikan persamaan yang diberi bercantum kepada sasaran: <b>songsangkan</b> satu persamaan dan tukar tanda Δ<i>H</i>-nya; <b>darabkan</b> satu persamaan dengan satu faktor dan darabkan Δ<i>H</i>-nya dengan faktor yang sama; kemudian tambahkan, dengan membatalkan apa yang muncul di kedua-dua belah.</p>
      <p><b>Contoh.</b> Cari Δ<i>H</i> bagi 2 C(s) + ${H2}(g) → C<sub>2</sub>H<sub>2</sub>(g) daripada tiga pembakaran:</p>
      <table class="data">
        <tr><td>(1) C(s) + ${O2} → ${CO2}</td><td>${f(M.ACET.c)}</td><td>× 2</td></tr>
        <tr><td>(2) ${H2} + ½ ${O2} → ${H2O}(l)</td><td>${f(M.ACET.h2)}</td><td>kekal</td></tr>
        <tr><td>(3) C<sub>2</sub>H<sub>2</sub> + ⁵⁄₂ ${O2} → 2 ${CO2} + ${H2O}(l)</td><td>${f(M.ACET.c2h2)}</td><td>disongsangkan</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= 2(${t(M.ACET.c)}) + (${t(M.ACET.h2)}) \\ &\quad + ${t(-M.ACET.c2h2)} \\ &= ${sg(M.ACET_DH).replace('−', '-')}\ \text{kJ}\end{aligned}`)}</div>
      <p>${CO2}, air dan ⁵⁄₂ ${O2} saling membatalkan, meninggalkan sasaran. Jawapannya positif: asetilena berada ${f(M.ACET_DH)} kJ di atas unsur-unsurnya.</p>`,
    cam: { target: [ST.hess + 0.4, 0.2, 0], az: 0, el: 5, dist: 32 }, lit: 'direct', look: {}, scene: 'hess',
    fig: "Dua laluan, satu ΔH",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const T1 = x => `${x.toFixed(1)} °C`;
export const PLATES = {
  coldpack: { text: `${M.PACK.salt.toFixed(1)} g NH₄NO₃ melarut dalam ${M.PACK.water.toFixed(1)} g air. Pelarutan ini menyerap haba, maka air di sekelilingnya menjadi sejuk: endotermik.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["ΔH larutan", `+${S.cold.dH} kJ/mol`], ['temperature', T1(M.packT('cold', s.c))]] },
  hotpack: { text: `${M.PACK.salt.toFixed(1)} g CaCl₂ melarut dalam ${M.PACK.water.toFixed(1)} g air. Ionnya menarik air dengan kuat; pembentukan tarikan itu membebaskan lebih banyak tenaga daripada kos memecahkan hablur, maka air menjadi panas: eksotermik.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["ΔH larutan", `${f(S.hot.dH)} kJ/mol`], ['temperature', T1(M.packT('hot', s.c))]] },
  heatIn: { text: "Haba mengalir dari persekitaran ke dalam sistem. Ia hanya mengalir semasa garam sedang melarut.", facts: s => [["haba diserap setakat ini", `${(M.packQ('cold') * M.packU(s.c)).toFixed(2)} kJ`]] },
  heatOut: { text: "Haba mengalir dari sistem keluar ke persekitaran. Termometer membaca suhu persekitaran, jadi bacaannya naik.", facts: s => [["haba dibebaskan setakat ini", `${(-M.packQ('hot') * M.packU(s.c)).toFixed(2)} kJ`]] },
  exoDiag: { text: "Metana terbakar. Hasil berada di bawah bahan tindak balas; perbezaannya keluar sebagai haba.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol tb`]] },
  endoDiag: { text: "Nitrogen dan oksigen membentuk NO, seperti dalam enjin panas. Hasil berada di atas bahan tindak balas; perbezaannya diserap sebagai haba.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol tb`]] },
  dHexo: { text: "ΔH = H(hasil) − H(bahan tindak balas). Menunjuk ke bawah: negatif, eksotermik.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol tb`]] },
  dHendo: { text: "ΔH = H(hasil) − H(bahan tindak balas). Menunjuk ke atas: positif, endotermik.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol tb`]] },
  eaExo: { text: "Tenaga pengaktifan: setinggi mana sawar berada di atas bahan tindak balas. Ia menentukan kadar, bukan ΔH.", facts: () => [] },
  eaEndo: { text: "Tenaga pengaktifan bagi tindak balas endotermik sekurang-kurangnya sama besar dengan ΔH, kerana sawar berada di atas hasil.", facts: () => [] },
  tgraph: { text: "Kedua-dua suhu melawan masa. Kedua-duanya menghampiri suhu akhir yang sama dan kekal di situ: keseimbangan terma.", facts: s => [['copper', T1(M.tCu(s.c))], ['water', T1(M.tW(s.c))], ['final', T1(M.T_FINAL)]] },
  copper: { text: `${EQ.mCu.toFixed(1)} g kuprum, c = ${M.C_CU} J/g °C. Muatan habanya hanya ${M.CCU.toFixed(1)} J/°C, jadi suhunya mudah berubah.`, facts: s => [['temperature', T1(M.tCu(s.c))], ["muatan haba mc", `${M.CCU.toFixed(1)} J/°C`]] },
  water: { text: `${EQ.mW.toFixed(1)} g air, c = ${M.C_WATER} J/g °C: muatan haba ${M.CW.toFixed(0)} J/°C, lebih daripada dua puluh kali ganda muatan haba kuprum.`, facts: s => [['temperature', T1(M.tW(s.c))], ["muatan haba mc", `${M.CW.toFixed(0)} J/°C`]] },
  flow: { text: "Haba: tenaga yang dipindahkan daripada zarah yang bergerak lebih laju pada jasad yang lebih panas kepada zarah yang lebih perlahan pada jasad yang lebih sejuk, melalui perlanggaran pada sempadan. Ia menjadi perlahan apabila kedua-dua suhu menghampiri satu sama lain dan berhenti apabila suhunya sama.", facts: s => [["haba dipindahkan setakat ini", `${M.eqQ(s.c).toFixed(0)} J`], ["keseluruhan", `${M.Q_EQ.toFixed(0)} J`]] },
  cup: { text: "Dua cawan busa bersarang dan satu penutup. Busa mengalirkan haba dengan lemah, jadi hampir semua haba tindak balas kekal dalam larutan. Muatan haba cawan itu sendiri diabaikan.", facts: () => [] },
  soln: { text: `${M.CAL_MASS.toFixed(1)} g larutan, dianggap mempunyai haba tentu air. H₃O⁺ (merah) dan OH⁻ (biru) bertemu dan membentuk air, membebaskan haba ke dalamnya.`, facts: s => [['temperature', T1(M.calT(s.c))], ["haba diperoleh setakat ini", `${(M.CAL_MASS * M.C_WATER * (M.calT(s.c) - CAL.Ti)).toFixed(0)} J`]] },
  thermo: { text: "Termometer membaca suhu larutan, iaitu persekitaran tindak balas. Kenaikan suhu bermakna tindak balas itu eksotermik.", facts: s => [['reading', T1(M.calT(s.c))]] },
  tcurve: { text: `Suhu, mendatar pada ${CAL.Ti.toFixed(1)} °C sehingga larutan dicampurkan, kemudian naik dengan cepat ke ${CAL.Tf.toFixed(1)} °C.`, facts: s => [["T sekarang", T1(M.calT(s.c))], ['ΔT', `${M.CAL_DT.toFixed(1)} °C`], ["q = mcΔT", `${M.CAL_Q.toFixed(0)} J`]] },
  hcurve: { text: "Suhu melawan haba yang ditambah. Curam ketika satu fasa menjadi panas; mendatar pada 0 °C dan 100 °C ketika fasa berubah.", facts: s => { const q = M.heatQ(s.c); return [["haba ditambah", `${q.toFixed(1)} kJ`], ['temperature', T1(M.heatT(q))], ['now', M.heatStage(q)]]; } },
  sample: { text: "Molekul air: tetap dalam kekisi yang bergetar, kemudian menggelongsor antara satu sama lain, kemudian terbang bebas. Haba pada bahagian mendatar digunakan untuk memisahkannya.", facts: s => { const q = M.heatQ(s.c); return [["cecair atau gas", `${(100 * M.melted(q)).toFixed(0)}%`], ['gas', `${(100 * M.boiled(q)).toFixed(0)}%`]]; } },
  mix: { text: "Dua H₂ dan satu O₂ menjadi dua H₂O: sekali melalui persamaan seperti yang ditulis. Setiap letusan ialah haba yang dibebaskan.", facts: s => [["mol tindak balas", M.rxnDone(s.c).toFixed(2)]] },
  heatbar: { text: `Haba yang dibebaskan: ${f(-M.DH_H2)} kJ bagi setiap mol tindak balas, jadi ia bertambah dengan langkah yang sama.`, facts: s => [['released', `${(-M.DH_H2 * M.rxnDone(s.c)).toFixed(1)} kJ`], ['ΔH', `${f(M.DH_H2)} kJ/mol tb`]] },
  atoms: { text: "Metana dan dua molekul oksigen terurai menjadi atom, yang kemudian bercantum sebagai karbon dioksida dan dua molekul air.", facts: s => { const b = M.bondStep(s.c); return [["ikatan diputuskan", `${Math.min(Math.floor(b), 6)} daripada 6`], ["ikatan terbentuk", `${Math.max(Math.floor(b) - 6, 0)} daripada 6`]]; } },
  ladder: { text: "Entalpi, langkah demi langkah: naik sebanyak setiap entalpi ikatan apabila ikatan diputuskan, turun sebanyak itu apabila ikatan dibentuk.", facts: s => [["H sekarang", `${f(M.bondH(M.bondStep(s.c)), 0)} kJ`], ["atas (atom bebas)", `+${M.BE_IN} kJ`]] },
  dHbond: { text: "Tempat tangga berakhir: ikatan yang diputuskan tolak ikatan yang dibentuk.", facts: () => [['broken', `${M.BE_IN} kJ`], ['formed', `${M.BE_OUT} kJ`], ['ΔH', `${M.DH_BOND} kJ`]] },
  elements: { text: "Karbon, hidrogen dan oksigen dalam keadaan piawainya. Entalpi pembentukannya ialah sifar mengikut takrifan: aras yang menjadi rujukan bagi setiap ΔH°f.", facts: () => [['ΔH°f', '0']] },
  reactants: { text: "Satu mol CH₄ dan dua mol O₂.", facts: () => [["Σ nΔH°f", `${f(D.CH4)} kJ`]] },
  products: { text: "Satu mol CO₂ dan dua mol H₂O cecair.", facts: () => [["Σ nΔH°f", `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  formPath: { text: "Ke atas: CH₄ dibongkar menjadi unsurnya, songsangan pembentukannya. Ke bawah: CO₂ dan dua H₂O terbentuk daripada unsur.", facts: () => [['up', `+${f(-D.CH4)} kJ`], ['down', `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  dHform: { text: "Tindak balas berlaku terus daripada bahan tindak balas kepada hasil; ΔH adalah sama dengan laluan melalui unsur.", facts: () => [['ΔH°rxn', `${f(M.DH_COMB)} kJ`]] },
  hessTop: { text: "Grafit dan oksigen: unsur, H = 0.", facts: () => [] },
  hessMid: { text: "Karbon monoksida dan oksigen yang masih akan bertindak balas. Tidak semua laluan perlu melalui sini.", facts: () => [["ΔH°f bagi CO", `${f(D.CO)} kJ/mol`]] },
  hessBot: { text: "Karbon dioksida.", facts: () => [["ΔH°f bagi CO₂", `${f(D.CO2)} kJ/mol`]] },
  direct: { text: "Karbon dibakar terus menjadi CO₂.", facts: () => [['ΔH', `${f(M.HESS.co2)} kJ`]] },
  twostep: { text: "Karbon kepada CO, kemudian CO kepada CO₂. Kedua-dua langkah ini bergabung menjadi satu: permulaan yang sama, pengakhiran yang sama, ΔH yang sama.", facts: () => [["langkah 1", `${f(M.HESS.co)} kJ`], ["langkah 2", `${f(M.HESS_2)} kJ`], ['sum', `${f(M.HESS.co + M.HESS_2)} kJ`]] },
};
