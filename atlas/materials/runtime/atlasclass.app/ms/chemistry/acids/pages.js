// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[-−0-9]/g, ch => '⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-−0123456789'.indexOf(ch)]), sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${sup(+e)}`; };   // plain-text 4.0 × 10²

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a number in scientific notation, as HTML (3.2 × 10⁻⁴) and inside tex
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const st = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)}\\times10^{${e}}`; };
const H3O = "H<sub>3</sub>O<sup>+</sup>", OH = "OH<sup>−</sup>", HA = "CH<sub>3</sub>COOH", AC = "CH<sub>3</sub>COO<sup>−</sup>";
const tH3O = String.raw`\mathrm{H_3O^+}`, tOH = String.raw`\mathrm{OH^-}`, tHA = String.raw`\mathrm{CH_3COOH}`, tA = String.raw`\mathrm{CH_3COO^-}`;
const PKA = f(M.PKA), Ka = sci(M.KA);
const T = M.TITR, x1 = M.EX1.H;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Asid dan bes", sub: "proton, diberi dan diambil",
    body: `
      <p class="lede">Asid memberikan proton, iaitu ion H<sup>+</sup>. Bes menerimanya. Setiap tindak balas dalam bab ini ialah satu pergerakan itu.</p>
      <p>Dalam rajah, natrium hidroksida menitis dari buret ke dalam asid asetik. Setiap OH<sup>−</sup> mengambil proton daripada satu molekul ${HA}, dan graf merekodkan pH ketika bes dimasukkan: perlahan-lahan pada mulanya, kemudian naik mendadak apabila asid habis digunakan, lalu perlahan-lahan semula.</p>
      <p>Bab ini bermula dengan air, yang memindahkan proton sesama sendiri, dan skala pH. Kemudian asid kuat dan lemah, bagaimana struktur menentukan kekuatan asid, pentitratan, dan larutan penimbal: campuran yang mengekalkan pH apabila asid atau bes ditambah. Bab ini berakhir dengan bagaimana pH mengubah apa yang larut.</p>
    `,
    cam: { target: [ST.titr + 0.6, 0.6, 0], az: 6, el: 6, dist: 38 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "Satu pentitratan, semasa berlaku",
  },
  {
    kicker: '8.1', title: "Air, pH dan pOH", sub: "air memindahkan proton kepada dirinya sendiri",
    body: `
      <p class="lede">Dalam air tulen, sesekali satu molekul menyerahkan proton kepada molekul lain:</p>
      <div class="eq">${tex(String.raw`2\,\mathrm{H_2O}(l) \rightleftharpoons ${tH3O}(aq) + ${tOH}(aq)`)}</div>
      <p>Pemalar keseimbangan ialah <b>pemalar hasil darab ion bagi air</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_w &= [${tH3O}][${tOH}] \\ &= 1.0\times10^{-14}\ \text{at 25 °C}\end{aligned}`)}</div>
      <p>Dalam air tulen, ion terhasil berpasangan, jadi [${H3O}] = [${OH}] = 1.0 × 10<sup>−7</sup> M. Larutan bersifat <b>neutral</b> apabila kedua-duanya sama, <b>berasid</b> apabila [${H3O}] lebih besar, dan <b>berbes</b> apabila [${OH}] lebih besar. Setiap larutan akueus mengandungi kedua-dua ion, dan hasil darabnya sentiasa <i>K</i><sub>w</sub>.</p>
      <p>Kepekatan sekecil ini diberikan sebagai logaritma: <b>pH</b> = −log[${H3O}], <b>pOH</b> = −log[${OH}]. Mengambil −log bagi <i>K</i><sub>w</sub> memberikan pH + pOH = 14.00 pada 25 °C: palang merah dan biru dalam rajah sentiasa berjumlah 14. Satu unit pH ialah faktor 10 dalam [${H3O}].</p>
      <p><b>Contoh.</b> [${H3O}] = ${sci(x1)} M: pH = ${f(M.p(x1))}, pOH = ${f(14 - M.p(x1))}, [${OH}] = <i>K</i><sub>w</sub>/[${H3O}] = ${sci(M.KW / x1)} M. Nilai pH mempunyai bilangan tempat perpuluhan yang sama dengan bilangan angka bererti bagi kepekatan.</p>
      <table class="data">
        <tr><th>suhu</th>${M.KW_T.map(([c]) => `<td>${c} °C</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>w</sub></th>${M.KW_T.map(([, k]) => `<td>${sci(k, k < 1e-14 ? 2 : k > 2e-14 ? 2 : 1)}</td>`).join('')}</tr>
        <tr><th>pH air tulen</th>${M.KW_T.map(([, k]) => `<td>${f(M.neutralPH(k))}</td>`).join('')}</tr>
      </table>
      <p>Pengionan menyerap haba, jadi <i>K</i><sub>w</sub> meningkat dengan suhu. Air pada 50 °C mempunyai pH ${f(M.neutralPH(M.KW_T[2][1]))} dan masih neutral, kerana [${H3O}] masih sama dengan [${OH}]. pH 7 bermakna neutral hanya pada 25 °C.</p>
    `,
    cam: { target: [ST.water, 0.5, 0], az: 6, el: 8, dist: 27 }, lit: 'pair', look: {}, scene: 'water',
    fig: "Pengautoionan dan skala pH",
  },
  {
    kicker: '8.2', title: "Asid dan bes kuat", sub: "mengion sepenuhnya",
    body: `
      <p class="lede">Satu <b>asid kuat</b> mengion sepenuhnya dalam air. Tiada molekul asid yang tinggal, hanya ion:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{HCl}(aq) + \mathrm{H_2O}(l) \\ &\rightarrow ${tH3O}(aq) + \mathrm{Cl^-}(aq)\end{aligned}`)}</div>
      <p>Jadi [${H3O}] ialah kepekatan asid itu sendiri. Balang kiri ialah HCl ${M.ION.c.toFixed(2)} M: kesemua ${M.ION.n} unit formula telah menjadi ${H3O} dan Cl<sup>−</sup>, dan pHnya ialah −log ${M.ION.c.toFixed(2)} = ${f(M.STRONG_PH)}.</p>
      <p>Asid kuat yang perlu diketahui: HCl, HBr, HI, HNO<sub>3</sub>, HClO<sub>4</sub> dan H<sub>2</sub>SO<sub>4</sub> (proton pertamanya). Bes kuat: hidroksida kumpulan 1 (LiOH, NaOH, KOH …) dan hidroksida Ca, Sr dan Ba. Kesemuanya meleraikan sepenuhnya, dan setiap Ba(OH)<sub>2</sub> memberikan dua OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>larutan</th><th>[${H3O}] atau [${OH}]</th><th>pH</th></tr>
        <tr><td>HNO<sub>3</sub> ${M.EX2.hno3.toFixed(3)} M</td><td>[${H3O}] = ${M.EX2.hno3.toFixed(3)} M</td><td>${f(M.ex2Acid)}</td></tr>
        <tr><td>Ba(OH)<sub>2</sub> ${M.EX2.baoh2.toFixed(4)} M</td><td>[${OH}] = 2 × ${M.EX2.baoh2.toFixed(4)} = ${(2 * M.EX2.baoh2).toFixed(3)} M</td><td>14.00 − ${f(14 - M.ex2Base)} = ${f(M.ex2Base)}</td></tr>
      </table>
      <p>Bagi bes, cari [${OH}] dahulu, kemudian pOH, kemudian pH = 14.00 − pOH.</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: 6, el: 12, dist: 31 }, lit: 'strong', look: {}, scene: 'ion',
    fig: "Asid kuat di sebelah asid lemah",
  },
  {
    kicker: '8.3', title: "Asid dan bes lemah", sub: "mengion sedikit, pada keseimbangan",
    body: `
      <p class="lede">Satu <b>asid lemah</b> mengion hanya sebahagian. Kebanyakan molekulnya kekal utuh, dan pengionan itu ialah keseimbangan dengan <b>pemalar penceraian asid</b> <i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + \mathrm{H_2O} \\ &\rightleftharpoons ${tH3O} + ${tA}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}K_a &= \frac{[${tH3O}][${tA}]}{[${tHA}]} \\ &= ${st(M.KA)}\end{aligned}`)}</div>
      <p><b>Contoh.</b> Balang kanan ialah asid asetik ${M.ION.c.toFixed(2)} M. Biar <i>x</i> = [${H3O}] = [${AC}]. Oleh sebab <i>K</i><sub>a</sub> kecil, <i>x</i> kecil berbanding ${M.ION.c.toFixed(2)}, dan</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{x^2}{${M.ION.c.toFixed(2)} - x} &\approx \frac{x^2}{${M.ION.c.toFixed(2)}} = ${st(M.KA)} \\ x &= ${st(M.APPROX_X, 2)}\ \text{M} \\ \text{pH} &= ${f(M.p(M.APPROX_X))}\end{aligned}`)}</div>
      <p>Semak jalan pintas ini: <i>x</i> ialah ${f(100 * M.APPROX_X / M.ION.c, 1)}% daripada ${M.ION.c.toFixed(2)}, kurang daripada 5%, jadi mengabaikannya adalah selamat (menyelesaikan secara tepat memberikan pH ${f(M.WEAK_PH)}). <b>Peratus pengionan</b>, 100<i>x</i>/[HA]<sub>0</sub>, ialah ${f(M.WEAK_PCT, 1)}%. Kepekatan sama dengan HCl, tetapi pHnya ${f(M.p(M.APPROX_X))}, bukan ${f(M.STRONG_PH)}. Dalam balang, paling banyak satu daripada ${M.ION.n} molekul terurai pada bila-bila masa; secara purata mengikut masa, ${f(M.WEAK_PCT, 1)}%.</p>
      <p>Cairkan asid sepuluh kali ganda, kepada ${M.DILUTE.c.toFixed(3)} M, dan peratus pengionan meningkat kepada ${f(M.DILUTE_PCT, 1)}%, walaupun [${H3O}] berkurang.</p>
      <p>Satu <b>bes lemah</b> mengambil proton daripada air, dengan <b>pemalar penceraian bes</b> <i>K</i><sub>b</sub>. Bagi NH<sub>3</sub> ${M.NH3.c.toFixed(2)} M, <i>K</i><sub>b</sub> = ${sci(M.KB_NH3)}:</p>
      <div class="eq">${tex(String.raw`\mathrm{NH_3} + \mathrm{H_2O} \rightleftharpoons \mathrm{NH_4^+} + ${tOH}`)}</div>
      <p>[${OH}] = √(<i>K</i><sub>b</sub> × ${M.NH3.c.toFixed(2)}) = ${sci(M.NH3_OH, 2)} M, pOH = ${f(M.p(M.NH3_OH))}, pH = ${f(M.NH3_PH)}.</p>
      <p>Bagi sesuatu asid dan bes konjugatnya, <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>: <i>K</i><sub>b</sub> asetat ialah ${sci(M.KB_AC)}. Semakin kuat asid, semakin lemah bes konjugatnya.</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: -6, el: 12, dist: 31 }, lit: 'weak', look: {}, scene: 'ion',
    fig: "Asid kuat di sebelah asid lemah",
  },
  {
    kicker: '8.4', title: "Tindak balas asid–bes", sub: "proton bertukar tangan",
    body: `
      <p class="lede">Dalam tindak balas <b>Brønsted–Lowry</b>, asid memberikan proton dan bes menerimanya. Dalam rajah, hidroksida mengambil proton daripada asid asetik:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + ${tOH} \\ &\rightarrow ${tA} + \mathrm{H_2O}\end{aligned}`)}</div>
      <p>Bahagian asid yang tinggal, ${AC}, ialah <b>bes konjugatnya</b>; bes itu menjadi <b>asid konjugatnya</b>, H<sub>2</sub>O. Pasangan konjugat berbeza sebanyak satu H<sup>+</sup>. Awan biru ialah cas negatif: ia bermula pada hidroksida dan berakhir dikongsi oleh dua atom O asetat. Air boleh bertindak sebagai asid atau bes: ia <b>amfoterik</b>.</p>
      <p>Tindak balas asid dengan bes kuat, atau bes dengan asid kuat, berlaku hampir sepenuhnya. Jadi lakukan stoikiometri dahulu, kemudian barulah keseimbangan. Pada titik apabila bilangan mol sepadan:</p>
      <table class="data">
        <tr><th>campuran</th><th>persamaan ion bersih</th><th>larutan</th></tr>
        <tr><td>asid kuat + bes kuat</td><td>H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</td><td>neutral, pH 7</td></tr>
        <tr><td>asid lemah + bes kuat</td><td>HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O</td><td>berbes: A<sup>−</sup> ialah bes lemah</td></tr>
        <tr><td>asid kuat + bes lemah</td><td>B + H<sub>3</sub>O<sup>+</sup> → BH<sup>+</sup> + H<sub>2</sub>O</td><td>berasid: BH<sup>+</sup> ialah asid lemah</td></tr>
      </table>
      <p>Asid dan bes lemah ditulis sebagai molekul, yang kuat sebagai ion, dan ion penonton seperti Na<sup>+</sup> ditinggalkan.</p>
      <p><b>Peneutralan separa.</b> Campurkan ${M.MIX4.va.toFixed(1)} mL ${HA} ${M.MIX4.ca.toFixed(2)} M dengan ${M.MIX4.vb.toFixed(1)} mL NaOH ${M.MIX4.cb.toFixed(2)} M: ${(M.mix4.na * 1000).toFixed(1)} mmol asid, ${(M.mix4.nb * 1000).toFixed(1)} mmol OH<sup>−</sup>. Bes habis digunakan, meninggalkan ${(M.mix4.HA * 1000).toFixed(1)} mmol ${HA} dan ${(M.mix4.A * 1000).toFixed(1)} mmol ${AC}: asid lemah bersama bes konjugatnya, iaitu <b>larutan penimbal</b> (8.8), pada pH = p<i>K</i><sub>a</sub> = ${f(M.mix4.pH)}.</p>
    `,
    cam: { target: [ST.react + 2.0, 0.6, 0], az: 0, el: 12, dist: 20 }, lit: 'proton', look: {}, scene: 'react',
    fig: "Satu proton bertukar tangan",
  },
  {
    kicker: '8.5', title: "Pentitratan", sub: "membaca lengkung",
    body: `
      <p class="lede">Dalam <b>pentitratan</b>, bes yang diketahui kepekatannya ditambah kepada asid sehingga bertindak balas dengan semua asid itu: <b>titik kesetaraan</b>, iaitu mol bes yang ditambah = mol asid pada awalnya.</p>
      <p>Di sini ${T.Va.toFixed(1)} mL ${HA} ${T.Ca.toFixed(3)} M dititrat dengan NaOH ${T.Cb.toFixed(3)} M. Titik kesetaraan berada pada</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_b &= \frac{C_a V_a}{C_b} = \frac{(${T.Ca.toFixed(3)})(${T.Va.toFixed(1)}\ \text{mL})}{${T.Cb.toFixed(3)}} \\ &= ${M.VEQ.toFixed(1)}\ \text{mL}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>NaOH ditambah</th><th>dalam kelalang</th><th>pH</th></tr>
        <tr><td>0 mL</td><td>asid lemah sahaja</td><td>${f(M.PH0)}</td></tr>
        <tr><td>${M.VHALF.toFixed(2)} mL, separuh kesetaraan</td><td>[${HA}] = [${AC}]</td><td>p<i>K</i><sub>a</sub> = ${PKA}</td></tr>
        <tr><td>${M.VEQ.toFixed(1)} mL, kesetaraan</td><td>${AC} ${M.EQ_A.toFixed(4)} M sahaja</td><td>${f(M.PH_EQ)}</td></tr>
        <tr><td>${M.PAST.V.toFixed(1)} mL</td><td>OH<sup>−</sup> berlebihan, ${sci(M.PAST_OH, 2)} M</td><td>${f(M.PAST_PH)}</td></tr>
      </table>
      <p>Sebelum kesetaraan, kelalang mengandungi asid dan bes konjugatnya, iaitu larutan penimbal, jadi pH naik perlahan-lahan. Di pertengahan jalan, separuh asid telah ditukar dan [HA] = [A<sup>−</sup>], jadi pH = p<i>K</i><sub>a</sub> (biru): bacalah p<i>K</i><sub>a</sub> daripada lengkung di sini. Pada kesetaraan hanya asetat yang tinggal, iaitu bes lemah: [${OH}] = √(<i>K</i><sub>b</sub> × ${M.EQ_A.toFixed(4)}) = ${sci(M.EQ_OH, 1)} M, jadi pH ialah ${f(M.PH_EQ)}, melebihi 7. Fenolftalein dalam kelalang bertukar merah jambu (merah di sini) melebihi pH ${T.ind}, tepat pada lonjakan curam.</p>
      <p>Asid kuat yang dititrat dengan bes kuat mencapai kesetaraan pada pH 7; bes lemah yang dititrat dengan asid kuat, di bawah 7. Asid diprotik seperti H<sub>2</sub>SO<sub>3</sub> menunjukkan dua titik kesetaraan, yang kedua memerlukan bes sebanyak yang pertama sekali lagi.</p>
    `,
    cam: { target: [ST.titr + 2.2, -0.2, 0], az: -4, el: 3, dist: 30 }, lit: 'halfeq', look: {}, scene: 'titr',
    fig: "Asid lemah dititrat dengan NaOH",
  },
  {
    kicker: '8.6', title: "Struktur dan kekuatan asid", sub: "mengapa sesetengah proton lebih mudah terlepas",
    body: `
      <p class="lede">Betapa mudahnya sesuatu asid melepaskan protonnya bergantung pada seberapa kuat H dipegang, dan seberapa stabil bes konjugat selepas proton itu tiada.</p>
      <p><b>Asid H–X.</b> Menuruni kumpulan 17, atom halogen menjadi lebih besar, ikatan H–X menjadi lebih panjang dan lebih lemah, dan asid menjadi lebih kuat. Kekuatan ikatan mengatasi kekutuban di sini: F paling elektronegatif, namun HF ialah satu-satunya yang lemah.</p>
      <table class="data">
        <tr><th></th>${M.HX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>Entalpi ikatan H–X (kJ/mol)</th>${M.HX.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>dalam air</th>${M.HX.map(([, , k]) => `<td>${k ? `lemah, <i>K</i><sub>a</sub> = ${sci(k)}` : 'strong'}</td>`).join('')}</tr>
      </table>
      <p><b>Oksoasid</b>, iaitu H terikat pada O. Atom pusat yang lebih elektronegatif menarik ketumpatan elektron menjauhi ikatan O–H dan menstabilkan cas negatif yang tertinggal:</p>
      <table class="data">
        <tr><th></th>${M.HOX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>keelektronegatifan X</th>${M.HOX.map(([, e]) => `<td>${e.toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>a</sub></th>${M.HOX.map(([, , k]) => `<td>${sci(k)}</td>`).join('')}</tr>
      </table>
      <p>Lebih banyak atom O pada atom pusat memberi kesan yang sama, dengan lebih kuat. Dalam rajah, setiap asid kehilangan protonnya (merah), dan awan biru menunjukkan kedudukan cas negatif bes konjugat: pada satu O dalam ClO<sup>−</sup>, dikongsi oleh dua O dalam ClO<sub>2</sub><sup>−</sup> dan tiga O dalam ClO<sub>3</sub><sup>−</sup>. Cas yang tersebar melalui resonans lebih stabil, jadi HOCl (<i>K</i><sub>a</sub> = ${sci(M.OXO[0].Ka)}) lemah, HClO<sub>2</sub> (<i>K</i><sub>a</sub> = ${sci(M.OXO[1].Ka)}) jauh lebih kuat, dan HClO<sub>3</sub> serta HClO<sub>4</sub> kuat.</p>
      <p><b>Asid karboksilik.</b> Asid asetik (p<i>K</i><sub>a</sub> ${PKA}) ialah asid yang jauh lebih kuat daripada etanol (p<i>K</i><sub>a</sub> kira-kira 16), walaupun kedua-duanya kehilangan H daripada O–H: cas asetat dikongsi oleh dua atom O melalui resonans, manakala cas etoksida terletak pada satu O.</p>`,
    cam: { target: [ST.struct, 0.3, 0], az: 0, el: 14, dist: 30 }, lit: 'hclo3', look: {}, scene: 'struct',
    fig: "HOCl, HClO₂ dan HClO₃ melepaskan proton",
  },
  {
    kicker: '8.7', title: "pH dan pKa", sub: "bentuk mana yang menang",
    body: `
      <p class="lede">Bandingkan pH sesuatu larutan dengan p<i>K</i><sub>a</sub> asid di dalamnya, dan anda tahu bentuk asid yang manakah majoriti.</p>
      <table class="data">
        <tr><th>pH &lt; p<i>K</i><sub>a</sub></th><td>[HA] &gt; [A<sup>−</sup>]: kebanyakannya terprotonasi</td></tr>
        <tr><th>pH = p<i>K</i><sub>a</sub></th><td>[HA] = [A<sup>−</sup>]</td></tr>
        <tr><th>pH &gt; p<i>K</i><sub>a</sub></th><td>[A<sup>−</sup>] &gt; [HA]: kebanyakannya ternyahprotonasi</td></tr>
      </table>
      <p>Setiap unit pH yang menjauhi p<i>K</i><sub>a</sub> ialah satu lagi faktor 10 dalam [A<sup>−</sup>]/[HA]. Bagi asid asetik (p<i>K</i><sub>a</sub> ${PKA}) pada pH ${f(M.PKA - 1)}, bentuk asid ialah ${f(100 * M.fracHA(M.PKA - 1), 0)}%; pada pH ${f(M.PKA + 1)}, ${f(100 * M.fracHA(M.PKA + 1), 0)}%.</p>
      <p>Dalam rajah, garis merah menyapu pH. Lengkung hitam ialah pecahan asid asetik yang masih terprotonasi, yang biru ialah pecahan sebagai asetat; kedua-duanya bersilang pada p<i>K</i><sub>a</sub>. Dulang berisi dua puluh molekul mengekalkan kiraan.</p>
      <p><b>Penunjuk.</b> Penunjuk asid–bes ialah asid lemah, HIn, yang dua bentuknya berwarna berbeza. Ia menukar warna dalam lingkungan p<i>K</i><sub>a</sub> ± 1 penunjuk itu. Untuk pentitratan, pilih yang julatnya mengandungi pH takat kesetaraan:</p>
      <table class="data">
        <tr><th>penunjuk</th><th>berubah warna pada pH</th></tr>
        ${M.INDICATORS.map(([n, a, b]) => `<tr><td>${n}</td><td>${a.toFixed(1)}–${b.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>Asid asetik yang dititrat dengan NaOH (kesetaraan pada pH ${f(M.PH_EQ)}) memerlukan fenolftalein; metil merah akan menukar warna jauh sebelum takat kesetaraan.</p>`,
    cam: { target: [ST.dist - 0.4, 0.1, 0], az: -4, el: 4, dist: 29 }, lit: 'tray', look: {}, scene: 'dist',
    fig: "Asid asetik dan asetat terhadap pH",
  },
  {
    kicker: '8.8', title: "Penimbal", sub: "mengekalkan pH stabil",
    body: `
      <p class="lede"><b>Penimbal</b> mengandungi asid lemah dan bes konjugatnya, kedua-duanya dalam kuantiti yang banyak. Tambah sedikit asid atau bes kuat dan pH-nya hampir tidak berubah.</p>
      <p>Setiap pasangan menangani satu jenis penceroboh, menukar asid atau bes kuat menjadi yang lemah:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}${tH3O} + ${tA} \\ \rightarrow ${tHA} + \mathrm{H_2O} \\[4pt] ${tOH} + ${tHA} \\ \rightarrow ${tA} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>Balang itu berisi ${M.BUF.V.toFixed(2)} L dengan ${(M.BUF.HA * M.BUF.mol).toFixed(3)} mol setiap satu; setiap molekul yang dilukis mewakili ${M.BUF.mol.toFixed(3)} mol, dan setiap awan biru menandakan satu asetat. Tiga H<sub>3</sub>O<sup>+</sup> jatuh masuk dan diserap; kemudian tiga OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>tambah kepada 1.00 L</th><th>penimbal</th><th>air tulen</th></tr>
        <tr><td>tiada</td><td>${PKA}</td><td>7.00</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol HCl</td><td>${f(M.BUF_ACID)}</td><td>${f(M.WATER_ACID)}</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol NaOH</td><td>${f(M.BUF_BASE)}</td><td>${f(14 - M.WATER_ACID)}</td></tr>
      </table>
      <p>Dengan HCl, asetat berkurang kepada ${((M.BUF.A - 1) * M.BUF.mol).toFixed(3)} mol dan asid asetik meningkat kepada ${((M.BUF.HA + 1) * M.BUF.mol).toFixed(3)} mol. Asid yang ditambah kini menjadi asid lemah, yang hampir tidak mengion, dan nisbah pasangan itu hampir tidak berubah, jadi pH hanya jatuh sebanyak ${f(M.PKA - M.BUF_ACID)}. Dalam air, asid yang sama menurunkan pH sebanyak lima unit.</p>
      <p>Asid kuat dengan garamnya, seperti HCl dengan NaCl, bukan penimbal: Cl<sup>−</sup> terlalu lemah sebagai bes untuk menyerap H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.buffer + 0.2, 0.6, 0], az: 0, el: 10, dist: 27 }, lit: 'added', look: {}, scene: 'buffer',
    fig: "Penimbal menyerap asid dan bes",
  },
  {
    kicker: '8.9', title: "Persamaan Henderson–Hasselbalch", sub: "pH daripada satu nisbah",
    body: `
      <p class="lede">Ambil −log pada kedua-dua belah ungkapan <i>K</i><sub>a</sub> dan selesaikan untuk pH:</p>
      <div class="eq">${tex(String.raw`\text{pH} = \text{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>pH penimbal ditentukan oleh <i>nisbah</i> pasangannya. Kuantiti yang sama memberi pH = p<i>K</i><sub>a</sub>; bes sepuluh kali ganda asid, p<i>K</i><sub>a</sub> + 1; sepersepuluh, p<i>K</i><sub>a</sub> − 1. Dalam rajah, nisbah berayun dan titik bergerak naik turun pada garis kecerunan 1 melalui p<i>K</i><sub>a</sub>.</p>
      <p>Gunakan kuantiti selepas sebarang tindak balas dengan asid atau bes kuat yang ditambah. Kedua-dua pasangan berkongsi satu isi padu, jadi nisbah mol sama baiknya dengan nisbah kemolaran.</p>
      <p><b>Contoh.</b> ${EX9A()} </p>
      <p><b>Mereka bentuk penimbal.</b> Untuk pH ${M.EX9.target.toFixed(2)} daripada asid asetik dan natrium asetat:</p>
      <div class="eq">${tex(String.raw`\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 10^{\,${M.EX9.target.toFixed(2)} - ${PKA}} = ${f(M.ex9Ratio)}`)}</div>
      <p>Pilih asid yang p<i>K</i><sub>a</sub>-nya dalam lingkungan 1 daripada pH yang dikehendaki. Mencairkan penimbal dengan air tidak mengubah nisbah, dan dengan itu pH, tidak berubah.</p>`,
    cam: { target: [ST.hh - 1.6, -0.2, 0], az: -4, el: 4, dist: 26 }, lit: 'line', look: {}, scene: 'hh',
    fig: "pH terhadap nisbah pasangan",
  },
  {
    kicker: '8.10', title: "Muatan penimbal", sub: "berapa banyak yang boleh diserap oleh penimbal",
    body: `
      <p class="lede"><b>Kapasiti penimbal</b> ialah jumlah asid atau bes kuat yang boleh diterima penimbal sebelum pH-nya berubah secara mendadak. Ia meningkat dengan kuantiti kedua-dua pasangan.</p>
      <p>Kedua-dua penimbal dalam rajah mempunyai pH yang sama, ${PKA}, kerana setiap satu mempunyai kuantiti ${HA} dan ${AC} yang sama. Satu ialah ${M.CAP.lo.toFixed(3)} M bagi setiap pasangan, yang lain ${M.CAP.hi.toFixed(2)} M. HCl dimasukkan ke dalam kedua-duanya. Setiap H<sub>3</sub>O<sup>+</sup> menggunakan satu asetat; apabila asetat habis, asid seterusnya tiada apa-apa untuk bertindak balas dan pH jatuh dengan cepat. Penimbal cair habis pada ${M.CAP.lo.toFixed(3)} mol seliter, yang pekat pada ${M.CAP.hi.toFixed(2)}.</p>
      <table class="data">
        <tr><th>selepas ${M.CAP.ex.toFixed(3)} mol HCl seliter</th><th>pH</th></tr>
        <tr><td>penimbal ${M.CAP.lo.toFixed(3)} M</td><td>${PKA} + log(${(M.CAP.lo - M.CAP.ex).toFixed(3)}/${(M.CAP.lo + M.CAP.ex).toFixed(3)}) = ${f(M.capHH(M.CAP.lo))}</td></tr>
        <tr><td>penimbal ${M.CAP.hi.toFixed(2)} M</td><td>${PKA} + log(${(M.CAP.hi - M.CAP.ex).toFixed(2)}/${(M.CAP.hi + M.CAP.ex).toFixed(2)}) = ${f(M.capHH(M.CAP.hi))}</td></tr>
        <tr><td>air tulen</td><td>−log ${M.CAP.ex.toFixed(3)} = ${f(M.CAP_WATER)}</td></tr>
      </table>
      <p>Nisbah juga penting. Kapasiti penimbal terhadap asid ialah kuantiti A<sup>−</sup>; kapasitinya terhadap bes ialah kuantiti HA. Dengan kuantiti yang sama, ia menentang kedua-duanya sama rata; dengan A<sup>−</sup> lebih banyak daripada HA, ia menerima lebih banyak asid daripada bes.</p>`,
    cam: { target: [ST.cap + 0.6, 0.2, 0], az: -4, el: 4, dist: 27 }, lit: 'dilute', look: {}, scene: 'cap',
    fig: "Dua penimbal, pH yang sama, berbeza sepuluh kali ganda",
  },
  {
    kicker: '8.11', title: "pH dan keterlarutan", sub: "asid melarutkan garam bes lemah",
    body: `
      <p class="lede">Garam yang anionnya bes lemah lebih mudah larut apabila pH menurun.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\mathrm{CaF_2}(s) \rightleftharpoons \mathrm{Ca^{2+}}(aq) + 2\,\mathrm{F^-}(aq) \\ \mathrm{F^-} + ${tH3O} \rightarrow \mathrm{HF} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>F<sup>−</sup> ialah bes konjugat bagi asid lemah, HF. Dalam asid, H<sub>3</sub>O<sup>+</sup> mengeluarkan F<sup>−</sup> daripada larutan sebagai HF. Itu merendahkan [F<sup>−</sup>], jadi <i>Q</i> jatuh di bawah <i>K</i><sub>sp</sub> dan lebih banyak pepejal melarut (Le Châtelier). Dalam rajah, hablur dalam air neutral sekali-sekala kehilangan satu ion dan mengambilnya kembali; dalam asid, setiap F<sup>−</sup> yang keluar ditangkap sebagai HF dan hablur melarut.</p>
      <table class="data">
        <tr><th>lebih larut dalam asid</th><td>garam anion bes: OH<sup>−</sup>, F<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, PO<sub>4</sub><sup>3−</sup>, S<sup>2−</sup> (Mg(OH)<sub>2</sub>, CaF<sub>2</sub>, CaCO<sub>3</sub> …)</td></tr>
        <tr><th>tidak terjejas oleh pH</th><td>garam bes konjugat asid kuat: Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup> (AgCl, PbI<sub>2</sub> …)</td></tr>
      </table>
      <p>Penaakulan yang sama berlaku sebaliknya: menaikkan pH menambah OH<sup>−</sup>, ion sepunya, dan menjadikan Mg(OH)<sub>2</sub> kurang larut. Yang penting di sini ialah arah perubahan; pengiraan keterlarutan pada pH tertentu tidak diperlukan.</p>`,
    cam: { target: [ST.sol, 0.4, 0], az: 0, el: 14, dist: 26 }, lit: 'acid', look: {}, scene: 'sol',
    fig: "CaF₂ dalam air neutral dan dalam asid",
  },
];
function EX9A() {
  return `Satu penimbal ialah ${M.EX9.A.toFixed(2)} M CH<sub>3</sub>COONa dan ${M.EX9.HA.toFixed(2)} M ${HA}: pH = ${PKA} + log(${M.EX9.A.toFixed(2)}/${M.EX9.HA.toFixed(2)}) = ${PKA} + ${f(Math.log10(M.EX9.A / M.EX9.HA))} = ${f(M.ex9PH)}.`;
}

// ---------- click a thing: what it is, with its live numbers ----------
const r2 = x => f(x, 2);
export const PLATES = {
  burette: { text: `Buret menyalurkan isi padu titran yang disukat. Ia mengandungi ${T.Cb.toFixed(3)} M NaOH; isi padu yang ditambah dibaca daripada skala.`, facts: s => [["NaOH ditambah", `${M.titrV(s).toFixed(1)} mL`], ["mol OH⁻ ditambah", `${(T.Cb * M.titrV(s)).toFixed(2)} mmol`]] },
  flask: { text: `${T.Va.toFixed(1)} mL asid asetik ${T.Ca.toFixed(3)} M (${(T.Ca * T.Va).toFixed(2)} mmol) dengan setitik fenolftalein, yang bertukar merah jambu di atas pH ${T.ind}.`, facts: s => { const V = M.titrV(s), nA = T.Ca * T.Va, nB = T.Cb * V; return [["CH₃COOH tinggal", `${Math.max(nA - nB, 0).toFixed(2)} mmol`], ["CH₃COO⁻ terhasil", `${Math.min(nA, nB).toFixed(2)} mmol`], ["OH⁻ berlebihan", `${Math.max(nB - nA, 0).toFixed(2)} mmol`]]; } },
  curve: { text: "Lengkung pentitratan: kenaikan perlahan melalui kawasan penimbal, lonjakan curam pada takat kesetaraan, kemudian kenaikan perlahan bes berlebihan.", facts: s => { const V = M.titrV(s); return [['V', `${V.toFixed(1)} mL`], ['pH', r2(M.titrPH(V))]]; } },
  halfeq: { text: "Separuh jalan menuju kesetaraan, separuh asid telah menjadi asetat: [HA] = [A⁻], jadi pH = pKa. Beginilah pKa dibaca daripada lengkung.", facts: () => [['volume', `${M.VHALF.toFixed(2)} mL`], ["pH = pKa", PKA], ["Ka", '1.8 × 10⁻⁵']] },
  equiv: { text: "Pada kesetaraan semua asid telah bertindak balas. Hanya asetat, bes lemah, yang tinggal, jadi pH melebihi 7.", facts: () => [['volume', `${M.VEQ.toFixed(1)} mL`], ['[CH₃COO⁻]', `${M.EQ_A.toFixed(4)} M`], ['pH', r2(M.PH_EQ)]] },
  waters: { text: "Air cecair. Pada 25 °C hanya kira-kira dua molekul dalam sebilion yang terion pada satu-satu masa.", facts: () => [["[H₃O⁺] = [OH⁻]", "1.0 × 10⁻⁷ M"], ["Kw", '1.0 × 10⁻¹⁴']] },
  pair: { text: "Pengautoionan: satu molekul air memberikan proton (merah) kepada yang lain, menghasilkan H₃O⁺ dan OH⁻. Tindak balas songsang, peneutralan, berlaku sama kerap pada keseimbangan.", facts: s => [['now', M.pairState(s).ions ? "H₃O⁺ + OH⁻" : "2 H₂O"]] },
  scale: { text: "pH dan pOH pada 25 °C: apa-apa pun larutannya, pH + pOH = 14.00 kerana [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴.", facts: s => { const pH = M.scalePH(s); return [['pH', r2(pH)], ['pOH', r2(14 - pH)], ['[H₃O⁺]', `${sciU(10 ** -pH, 1)} M`], ['[OH⁻]', `${sciU(10 ** (pH - 14), 1)} M`]]; } },
  strong: { text: "Asid kuat terion sepenuhnya: balang itu mengandungi H₃O⁺ dan Cl⁻, dan tiada molekul HCl.", facts: () => [["[HCl] formal", "0.10 M"], ['[H₃O⁺]', "0.10 M"], ['pH', r2(M.STRONG_PH)]] },
  weak: { text: "Asid lemah hanya mengion sedikit; molekul terurai dan bergabung semula, iaitu keseimbangan. Awan biru menandakan ion asetat selagi ia wujud.", facts: s => [["terion sekarang", `${M.ionizedNow(s)} of ${M.ION.n}`], ["secara purata", `${M.WEAK_PCT.toFixed(1)}%`], ['[H₃O⁺]', `${sciU(M.WEAK_X, 2)} M`], ['pH', r2(M.WEAK_PH)]] },
  acetic: { text: "Asid asetik, CH₃COOH, memberikan H pada O–H kepada hidroksida dan menjadi asetat, CH₃COO⁻, bes konjugatnya. Cas itu dikongsi oleh kedua-dua atom O.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'CH₃COOH' : 'CH₃COO⁻']] },
  hydroxide: { text: "Hidroksida, bes kuat, mengambil proton dan menjadi air, asid konjugatnya.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'OH⁻' : 'H₂O']] },
  proton: { text: "Proton, H⁺. Ia berpindah daripada asid kepada bes; tiada apa-apa lagi dalam tindak balas Brønsted–Lowry yang bertukar pasangan.", facts: () => [['acid', "memberi H⁺"], ['base', "menerima H⁺"]] },
  hocl: { text: "Asid hipoklorus. Selepas H pergi, cas negatif pada ClO⁻ terletak pada satu atom O: asid lemah.", facts: () => [["Ka", '3.0 × 10⁻⁸'], ["atom O pada Cl", '1']] },
  hclo2: { text: "Asid klorus. Cas pada ClO₂⁻ dikongsi oleh dua atom O melalui resonans: asid yang jauh lebih kuat.", facts: () => [["Ka", '1.1 × 10⁻²'], ["atom O pada Cl", '2']] },
  hclo3: { text: "Asid klorik. Cas pada ClO₃⁻ tersebar pada tiga atom O: asid kuat.", facts: () => [["Ka", "besar (kuat)"], ["atom O pada Cl", '3']] },
  fractions: { text: "Pecahan asid asetik dalam setiap bentuk melawan pH. Keduanya sama pada pH = pKa.", facts: s => { const pH = M.distPH(s), fr = M.fracHA(pH); return [['pH', r2(pH)], ['CH₃COOH', `${(100 * fr).toFixed(0)}%`], ['CH₃COO⁻', `${(100 * (1 - fr)).toFixed(0)}%`]]; } },
  tray: { text: "Dua puluh molekul asid asetik pada pH yang disapu: berapa banyak yang membawa protonnya.", facts: s => { const pH = M.distPH(s); return [["pH − pKa", r2(pH - M.PKA)], ['protonated', `${Math.round(20 * M.fracHA(pH))} daripada 20`]]; } },
  buffer: { text: "Penimbal asid asetik–asetat. Asetat (awan biru) menyerap H₃O⁺ yang ditambah; asid asetik memberikan proton kepada OH⁻ yang ditambah.", facts: s => { const b = M.bufNow(s); return [['CH₃COOH', `${(b.HA * M.BUF.mol).toFixed(3)} mol`], ['CH₃COO⁻', `${(b.A * M.BUF.mol).toFixed(3)} mol`], ['pH', r2(b.pH)]]; } },
  added: { text: "Asid kuat kemudian bes kuat, 0.010 mol pada satu masa. Setiap satu ditukar menjadi air dan pasangan lemak penimbal.", facts: s => [["proton diambil, bersih", `${M.bufNet(s)}`]] },
  gauge: { text: "pH penimbal (merah) di sebelah pH air tulen yang diberi tambahan yang sama (kelabu).", facts: s => { const b = M.bufNow(s); return [['buffer', r2(b.pH)], ['water', r2(b.water)]]; } },
  line: { text: "pH = pKa + log([A⁻]/[HA]): garis lurus berkecerunan 1 melalui pKa.", facts: s => { const L = M.hhLog(s); return [['[A⁻]/[HA]', r2(10 ** L)], ["nisbah log", r2(L)], ['pH', r2(M.PKA + L)]]; } },
  bars: { text: "Kepekatan asid asetik (kelabu) dan asetat (biru), sentiasa berjumlah 0.20 M.", facts: s => { const L = M.hhLog(s), a = 0.2 * 10 ** L / (1 + 10 ** L); return [['[HA]', `${(0.2 - a).toFixed(3)} M`], ['[A⁻]', `${a.toFixed(3)} M`]]; } },
  dilute: { text: "Penimbal 0.050 M bagi setiap pasangan. Ia kekal hampir pH 4.74 sehingga 0.050 mol asetat per liter habis digunakan.", facts: s => { const x = M.capX(s); return [["HCl ditambah", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.lo, x))]]; } },
  conc: { text: "Penimbal 0.50 M bagi setiap pasangan: pH sama, kapasiti sepuluh kali ganda.", facts: s => { const x = M.capX(s); return [["HCl ditambah", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.hi, x))]]; } },
  reserve: { text: "Asetat yang tinggal dalam setiap penimbal. Kapasiti terhadap asid ialah jumlah ini: apabila sifar, penimbal telah habis.", facts: s => { const x = M.capX(s); return [["penimbal 0.050 M", `${Math.max(M.CAP.lo - x, 0).toFixed(3)} mol/L`], ["penimbal 0.50 M", `${Math.max(M.CAP.hi - x, 0).toFixed(3)} mol/L`]]; } },
  neutral: { text: "CaF₂ dalam air neutral: beberapa ion meninggalkan hablur dan kembali. Pelarutan dan pemendakan seimbang dengan sedikit yang larut.", facts: () => [['pH', '7']] },
  acid: { text: "CaF₂ dalam asid: setiap F⁻ yang keluar bertemu H₃O⁺ dan menjadi HF, jadi ia tidak dapat kembali, dan hablur terus larut.", facts: () => [['pH', '2'], ["F⁻ + H₃O⁺", "→ HF + H₂O"]] },
};
