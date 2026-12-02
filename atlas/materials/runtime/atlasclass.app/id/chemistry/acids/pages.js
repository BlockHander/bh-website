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
    kicker: "Bab 8", title: "Asam dan basa", sub: "proton, diberikan dan diambil",
    body: `
      <p class="lede">Asam melepaskan sebuah proton, yaitu ion H<sup>+</sup>. Basa menerimanya. Setiap reaksi dalam bab ini adalah perpindahan proton itu.</p>
      <p>Pada gambar, natrium hidroksida menetes dari buret ke dalam asam asetat. Setiap OH<sup>−</sup> mengambil sebuah proton dari molekul ${HA}, dan grafik mencatat pH saat basa ditambahkan: pada awalnya perlahan, lalu naik tiba-tiba saat asam habis, kemudian perlahan lagi.</p>
      <p>Bab ini dimulai dengan air, yang saling memberikan proton, dan skala pH. Lalu asam kuat dan asam lemah, bagaimana struktur menentukan kekuatan asam, titrasi, dan buffer: campuran yang menjaga pH tetap stabil saat asam atau basa ditambahkan. Bab ini diakhiri dengan bagaimana pH mengubah apa yang larut.</p>
    `,
    cam: { target: [ST.titr + 0.6, 0.6, 0], az: 6, el: 6, dist: 38 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "Titrasi saat berlangsung",
  },
  {
    kicker: '8.1', title: "Air, pH, dan pOH", sub: "air memberikan proton kepada dirinya sendiri",
    body: `
      <p class="lede">Dalam air murni, sesekali satu molekul memberikan proton kepada molekul lain:</p>
      <div class="eq">${tex(String.raw`2\,\mathrm{H_2O}(l) \rightleftharpoons ${tH3O}(aq) + ${tOH}(aq)`)}</div>
      <p>Tetapan kesetimbangannya adalah <b>tetapan hasil kali ion air</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_w &= [${tH3O}][${tOH}] \\ &= 1.0\times10^{-14}\ \text{at 25 °C}\end{aligned}`)}</div>
      <p>Dalam air murni, ion-ion terbentuk berpasangan, sehingga [${H3O}] = [${OH}] = 1.0 × 10<sup>−7</sup> M. Larutan bersifat <b>netral</b> jika keduanya sama, <b>asam</b> jika [${H3O}] lebih besar, <b>basa</b> jika [${OH}] lebih besar. Setiap larutan berair memuat kedua ion, dan hasil kalinya selalu <i>K</i><sub>w</sub>.</p>
      <p>Konsentrasi sekecil ini dinyatakan dengan logaritma: <b>pH</b> = −log[${H3O}], <b>pOH</b> = −log[${OH}]. Mengambil −log dari <i>K</i><sub>w</sub> menghasilkan pH + pOH = 14.00 pada 25 °C: batang merah dan biru pada gambar selalu berjumlah 14. Satu satuan pH berarti faktor 10 pada [${H3O}].</p>
      <p><b>Contoh.</b> [${H3O}] = ${sci(x1)} M: pH = ${f(M.p(x1))}, pOH = ${f(14 - M.p(x1))}, [${OH}] = <i>K</i><sub>w</sub>/[${H3O}] = ${sci(M.KW / x1)} M. Nilai pH memiliki jumlah angka desimal yang sama dengan jumlah angka penting pada konsentrasi.</p>
      <table class="data">
        <tr><th>suhu</th>${M.KW_T.map(([c]) => `<td>${c} °C</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>w</sub></th>${M.KW_T.map(([, k]) => `<td>${sci(k, k < 1e-14 ? 2 : k > 2e-14 ? 2 : 1)}</td>`).join('')}</tr>
        <tr><th>pH air murni</th>${M.KW_T.map(([, k]) => `<td>${f(M.neutralPH(k))}</td>`).join('')}</tr>
      </table>
      <p>Ionisasi menyerap kalor, sehingga <i>K</i><sub>w</sub> membesar seiring suhu. Air pada 50 °C memiliki pH ${f(M.neutralPH(M.KW_T[2][1]))} dan tetap netral, karena [${H3O}] masih sama dengan [${OH}]. pH 7 berarti netral hanya pada 25 °C.</p>
    `,
    cam: { target: [ST.water, 0.5, 0], az: 6, el: 8, dist: 27 }, lit: 'pair', look: {}, scene: 'water',
    fig: "Autoionisasi dan skala pH",
  },
  {
    kicker: '8.2', title: "Asam kuat dan basa kuat", sub: "terionisasi sempurna",
    body: `
      <p class="lede"><b>Asam kuat</b> terionisasi sempurna dalam air. Tidak ada molekul asam yang tersisa, hanya ion:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{HCl}(aq) + \mathrm{H_2O}(l) \\ &\rightarrow ${tH3O}(aq) + \mathrm{Cl^-}(aq)\end{aligned}`)}</div>
      <p>Jadi [${H3O}] sama dengan konsentrasi asamnya. Toples kiri berisi HCl ${M.ION.c.toFixed(2)} M: seluruh ${M.ION.n} satuan rumusnya telah menjadi ${H3O} dan Cl<sup>−</sup>, dan pH-nya −log ${M.ION.c.toFixed(2)} = ${f(M.STRONG_PH)}.</p>
      <p>Asam kuat yang perlu diketahui: HCl, HBr, HI, HNO<sub>3</sub>, HClO<sub>4</sub>, dan H<sub>2</sub>SO<sub>4</sub> (proton pertamanya). Basa kuat: hidroksida golongan 1 (LiOH, NaOH, KOH …) dan hidroksida Ca, Sr, dan Ba. Semuanya terdisosiasi sempurna, dan setiap Ba(OH)<sub>2</sub> menghasilkan dua OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>larutan</th><th>[${H3O}] atau [${OH}]</th><th>pH</th></tr>
        <tr><td>HNO<sub>3</sub> ${M.EX2.hno3.toFixed(3)} M</td><td>[${H3O}] = ${M.EX2.hno3.toFixed(3)} M</td><td>${f(M.ex2Acid)}</td></tr>
        <tr><td>Ba(OH)<sub>2</sub> ${M.EX2.baoh2.toFixed(4)} M</td><td>[${OH}] = 2 × ${M.EX2.baoh2.toFixed(4)} = ${(2 * M.EX2.baoh2).toFixed(3)} M</td><td>14.00 − ${f(14 - M.ex2Base)} = ${f(M.ex2Base)}</td></tr>
      </table>
      <p>Untuk basa, cari [${OH}] lebih dahulu, lalu pOH, kemudian pH = 14.00 − pOH.</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: 6, el: 12, dist: 31 }, lit: 'strong', look: {}, scene: 'ion',
    fig: "Asam kuat di samping asam lemah",
  },
  {
    kicker: '8.3', title: "Asam lemah dan basa lemah", sub: "terionisasi sedikit, pada kesetimbangan",
    body: `
      <p class="lede"><b>Asam lemah</b> hanya terionisasi sebagian. Sebagian besar molekulnya tetap utuh, dan ionisasinya merupakan kesetimbangan dengan <b>tetapan disosiasi asam</b> <i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + \mathrm{H_2O} \\ &\rightleftharpoons ${tH3O} + ${tA}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}K_a &= \frac{[${tH3O}][${tA}]}{[${tHA}]} \\ &= ${st(M.KA)}\end{aligned}`)}</div>
      <p><b>Contoh.</b> Toples kanan berisi asam asetat ${M.ION.c.toFixed(2)} M. Misalkan <i>x</i> = [${H3O}] = [${AC}]. Karena <i>K</i><sub>a</sub> kecil, <i>x</i> kecil dibandingkan ${M.ION.c.toFixed(2)}, sehingga</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{x^2}{${M.ION.c.toFixed(2)} - x} &\approx \frac{x^2}{${M.ION.c.toFixed(2)}} = ${st(M.KA)} \\ x &= ${st(M.APPROX_X, 2)}\ \text{M} \\ \text{pH} &= ${f(M.p(M.APPROX_X))}\end{aligned}`)}</div>
      <p>Periksa pendekatannya: <i>x</i> adalah ${f(100 * M.APPROX_X / M.ION.c, 1)}% dari ${M.ION.c.toFixed(2)}, di bawah 5%, jadi pengabaiannya aman (penyelesaian eksak memberi pH ${f(M.WEAK_PH)}). <b>Persen ionisasi</b>, 100<i>x</i>/[HA]<sub>0</sub>, adalah ${f(M.WEAK_PCT, 1)}%. Konsentrasinya sama dengan HCl, tetapi pH-nya ${f(M.p(M.APPROX_X))}, bukan ${f(M.STRONG_PH)}. Dalam toples, paling banyak satu dari ${M.ION.n} molekul terurai pada suatu saat; rata-rata sepanjang waktu, ${f(M.WEAK_PCT, 1)}%.</p>
      <p>Encerkan asam sepuluh kali lipat, menjadi ${M.DILUTE.c.toFixed(3)} M, dan persen ionisasi naik menjadi ${f(M.DILUTE_PCT, 1)}%, meskipun [${H3O}] turun.</p>
      <p><b>Basa lemah</b> mengambil proton dari air, dengan <b>tetapan disosiasi basa</b> <i>K</i><sub>b</sub>. Untuk NH<sub>3</sub> ${M.NH3.c.toFixed(2)} M, <i>K</i><sub>b</sub> = ${sci(M.KB_NH3)}:</p>
      <div class="eq">${tex(String.raw`\mathrm{NH_3} + \mathrm{H_2O} \rightleftharpoons \mathrm{NH_4^+} + ${tOH}`)}</div>
      <p>[${OH}] = √(<i>K</i><sub>b</sub> × ${M.NH3.c.toFixed(2)}) = ${sci(M.NH3_OH, 2)} M, pOH = ${f(M.p(M.NH3_OH))}, pH = ${f(M.NH3_PH)}.</p>
      <p>Untuk asam dan basa konjugasinya, <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>: <i>K</i><sub>b</sub> asetat adalah ${sci(M.KB_AC)}. Semakin kuat asam, semakin lemah basa konjugasinya.</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: -6, el: 12, dist: 31 }, lit: 'weak', look: {}, scene: 'ion',
    fig: "Asam kuat di samping asam lemah",
  },
  {
    kicker: '8.4', title: "Reaksi asam–basa", sub: "proton berpindah tangan",
    body: `
      <p class="lede">Dalam reaksi <b>Brønsted–Lowry</b>, asam memberikan proton dan basa menerimanya. Pada gambar, hidroksida mengambil proton dari asam asetat:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + ${tOH} \\ &\rightarrow ${tA} + \mathrm{H_2O}\end{aligned}`)}</div>
      <p>Sisa asam, ${AC}, adalah <b>basa konjugasinya</b>; basa menjadi <b>asam konjugasinya</b>, H<sub>2</sub>O. Pasangan konjugasi berbeda satu H<sup>+</sup>. Awan biru adalah muatan negatif: awalnya berada pada hidroksida dan berakhir terbagi di antara dua atom O asetat. Air dapat bertindak sebagai asam maupun basa: air bersifat <b>amfoter</b>.</p>
      <p>Reaksi asam dengan basa kuat, atau basa dengan asam kuat, berlangsung hampir tuntas. Jadi lakukan stoikiometri dahulu, baru kesetimbangan. Pada titik ketika jumlah molnya sama:</p>
      <table class="data">
        <tr><th>campuran</th><th>persamaan ion bersih</th><th>larutan</th></tr>
        <tr><td>asam kuat + basa kuat</td><td>H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</td><td>netral, pH 7</td></tr>
        <tr><td>asam lemah + basa kuat</td><td>HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O</td><td>basa: A<sup>−</sup> adalah basa lemah</td></tr>
        <tr><td>asam kuat + basa lemah</td><td>B + H<sub>3</sub>O<sup>+</sup> → BH<sup>+</sup> + H<sub>2</sub>O</td><td>asam: BH<sup>+</sup> adalah asam lemah</td></tr>
      </table>
      <p>Asam dan basa lemah ditulis sebagai molekul, yang kuat sebagai ion, dan ion penonton seperti Na<sup>+</sup> dihilangkan.</p>
      <p><b>Dinetralkan sebagian.</b> Campurkan ${M.MIX4.va.toFixed(1)} mL ${HA} ${M.MIX4.ca.toFixed(2)} M dengan ${M.MIX4.vb.toFixed(1)} mL NaOH ${M.MIX4.cb.toFixed(2)} M: ${(M.mix4.na * 1000).toFixed(1)} mmol asam, ${(M.mix4.nb * 1000).toFixed(1)} mmol OH<sup>−</sup>. Basa habis terpakai, menyisakan ${(M.mix4.HA * 1000).toFixed(1)} mmol ${HA} dan ${(M.mix4.A * 1000).toFixed(1)} mmol ${AC}: asam lemah beserta basa konjugasinya, yaitu <b>buffer</b> (8.8), pada pH = p<i>K</i><sub>a</sub> = ${f(M.mix4.pH)}.</p>
    `,
    cam: { target: [ST.react + 2.0, 0.6, 0], az: 0, el: 12, dist: 20 }, lit: 'proton', look: {}, scene: 'react',
    fig: "Sebuah proton berpindah tangan",
  },
  {
    kicker: '8.5', title: "Titrasi", sub: "membaca kurvanya",
    body: `
      <p class="lede">Dalam <b>titrasi</b>, basa dengan konsentrasi diketahui ditambahkan ke asam sampai bereaksi seluruhnya: <b>titik ekuivalen</b>, yaitu saat mol basa yang ditambahkan = mol asam mula-mula.</p>
      <p>Di sini ${T.Va.toFixed(1)} mL ${HA} ${T.Ca.toFixed(3)} M dititrasi dengan NaOH ${T.Cb.toFixed(3)} M. Titik ekuivalennya berada pada</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_b &= \frac{C_a V_a}{C_b} = \frac{(${T.Ca.toFixed(3)})(${T.Va.toFixed(1)}\ \text{mL})}{${T.Cb.toFixed(3)}} \\ &= ${M.VEQ.toFixed(1)}\ \text{mL}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>NaOH yang ditambahkan</th><th>dalam labu</th><th>pH</th></tr>
        <tr><td>0 mL</td><td>asam lemah saja</td><td>${f(M.PH0)}</td></tr>
        <tr><td>${M.VHALF.toFixed(2)} mL, setengah ekuivalen</td><td>[${HA}] = [${AC}]</td><td>p<i>K</i><sub>a</sub> = ${PKA}</td></tr>
        <tr><td>${M.VEQ.toFixed(1)} mL, ekuivalen</td><td>hanya ${AC} ${M.EQ_A.toFixed(4)} M</td><td>${f(M.PH_EQ)}</td></tr>
        <tr><td>${M.PAST.V.toFixed(1)} mL</td><td>OH<sup>−</sup> berlebih, ${sci(M.PAST_OH, 2)} M</td><td>${f(M.PAST_PH)}</td></tr>
      </table>
      <p>Sebelum ekuivalen, labu berisi asam dan basa konjugasinya, yaitu buffer, sehingga pH naik perlahan. Di tengah jalan, setengah asam telah berubah dan [HA] = [A<sup>−</sup>], sehingga pH = p<i>K</i><sub>a</sub> (biru): p<i>K</i><sub>a</sub> dapat dibaca dari kurva di titik ini. Pada titik ekuivalen hanya asetat yang tersisa, basa lemah: [${OH}] = √(<i>K</i><sub>b</sub> × ${M.EQ_A.toFixed(4)}) = ${sci(M.EQ_OH, 1)} M, sehingga pH-nya ${f(M.PH_EQ)}, di atas 7. Fenolftalein dalam labu berubah merah muda (di sini merah) di atas pH ${T.ind}, tepat pada lonjakan yang curam.</p>
      <p>Asam kuat yang dititrasi dengan basa kuat mencapai ekuivalen pada pH 7; basa lemah yang dititrasi dengan asam kuat, di bawah 7. Asam diprotik seperti H<sub>2</sub>SO<sub>3</sub> menunjukkan dua titik ekuivalen, dan yang kedua memerlukan basa sebanyak yang pertama.</p>
    `,
    cam: { target: [ST.titr + 2.2, -0.2, 0], az: -4, el: 3, dist: 30 }, lit: 'halfeq', look: {}, scene: 'titr',
    fig: "Asam lemah dititrasi dengan NaOH",
  },
  {
    kicker: '8.6', title: "Struktur dan kekuatan asam", sub: "mengapa sebagian proton lebih mudah lepas",
    body: `
      <p class="lede">Seberapa mudah suatu asam melepaskan protonnya bergantung pada seberapa kuat H terikat, dan pada seberapa stabil basa konjugatnya setelah proton itu lepas.</p>
      <p><b>Asam H–X.</b> Menuruni golongan 17, atom halogen makin besar, ikatan H–X makin panjang dan lemah, dan asamnya makin kuat. Di sini kekuatan ikatan lebih berpengaruh daripada kepolaran: F paling elektronegatif, namun HF satu-satunya yang lemah.</p>
      <table class="data">
        <tr><th></th>${M.HX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>entalpi ikatan H–X (kJ/mol)</th>${M.HX.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>dalam air</th>${M.HX.map(([, , k]) => `<td>${k ? `lemah, <i>K</i><sub>a</sub> = ${sci(k)}` : 'strong'}</td>`).join('')}</tr>
      </table>
      <p><b>Oksoasam</b>, tempat H terikat pada O. Atom pusat yang lebih elektronegatif menarik rapatan elektron menjauh dari ikatan O–H dan menstabilkan muatan negatif yang tertinggal:</p>
      <table class="data">
        <tr><th></th>${M.HOX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>keelektronegatifan X</th>${M.HOX.map(([, e]) => `<td>${e.toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>a</sub></th>${M.HOX.map(([, , k]) => `<td>${sci(k)}</td>`).join('')}</tr>
      </table>
      <p>Atom O yang lebih banyak pada atom pusat memberi efek yang sama, dengan lebih kuat. Pada gambar, setiap asam melepaskan protonnya (merah), dan awan biru menunjukkan letak muatan negatif basa konjugatnya: pada satu O di ClO<sup>−</sup>, terbagi pada dua O di ClO<sub>2</sub><sup>−</sup> dan pada tiga O di ClO<sub>3</sub><sup>−</sup>. Muatan yang tersebar melalui resonansi lebih stabil, sehingga HOCl (<i>K</i><sub>a</sub> = ${sci(M.OXO[0].Ka)}) lemah, HClO<sub>2</sub> (<i>K</i><sub>a</sub> = ${sci(M.OXO[1].Ka)}) jauh lebih kuat, dan HClO<sub>3</sub> serta HClO<sub>4</sub> kuat.</p>
      <p><b>Asam karboksilat.</b> Asam asetat (p<i>K</i><sub>a</sub> ${PKA}) jauh lebih kuat daripada etanol (p<i>K</i><sub>a</sub> sekitar 16), padahal keduanya melepaskan H dari O–H: muatan asetat terbagi pada dua atom O melalui resonansi, sedangkan muatan etoksida berada pada satu O.</p>`,
    cam: { target: [ST.struct, 0.3, 0], az: 0, el: 14, dist: 30 }, lit: 'hclo3', look: {}, scene: 'struct',
    fig: "HOCl, HClO₂, dan HClO₃ melepas proton",
  },
  {
    kicker: '8.7', title: "pH dan pKa", sub: "bentuk mana yang dominan",
    body: `
      <p class="lede">Bandingkan pH larutan dengan p<i>K</i><sub>a</sub> asam di dalamnya, dan kamu tahu bentuk asam mana yang mayoritas.</p>
      <table class="data">
        <tr><th>pH &lt; p<i>K</i><sub>a</sub></th><td>[HA] &gt; [A<sup>−</sup>]: sebagian besar terprotonasi</td></tr>
        <tr><th>pH = p<i>K</i><sub>a</sub></th><td>[HA] = [A<sup>−</sup>]</td></tr>
        <tr><th>pH &gt; p<i>K</i><sub>a</sub></th><td>[A<sup>−</sup>] &gt; [HA]: sebagian besar terdeprotonasi</td></tr>
      </table>
      <p>Setiap selisih satu satuan pH dari p<i>K</i><sub>a</sub> berarti faktor 10 lagi pada [A<sup>−</sup>]/[HA]. Untuk asam asetat (p<i>K</i><sub>a</sub> ${PKA}) pada pH ${f(M.PKA - 1)}, bentuk asamnya ${f(100 * M.fracHA(M.PKA - 1), 0)}%; pada pH ${f(M.PKA + 1)}, ${f(100 * M.fracHA(M.PKA + 1), 0)}%.</p>
      <p>Pada gambar, garis merah menyapu nilai pH. Kurva hitam adalah fraksi asam asetat yang masih terprotonasi, kurva biru adalah fraksi dalam bentuk asetat; keduanya berpotongan di p<i>K</i><sub>a</sub>. Baki berisi dua puluh molekul menghitung jumlahnya.</p>
      <p><b>Indikator.</b> Indikator asam–basa adalah asam lemah, HIn, yang kedua bentuknya berbeda warna. Warnanya berubah pada kisaran p<i>K</i><sub>a</sub> ± 1 dari indikator itu. Untuk titrasi, pilih indikator yang rentangnya mencakup pH titik ekuivalen:</p>
      <table class="data">
        <tr><th>indikator</th><th>berubah pada pH</th></tr>
        ${M.INDICATORS.map(([n, a, b]) => `<tr><td>${n}</td><td>${a.toFixed(1)}–${b.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>Asam asetat yang dititrasi dengan NaOH (ekuivalen pada pH ${f(M.PH_EQ)}) memerlukan fenolftalein; metil merah sudah berubah warna jauh sebelum titik ekuivalen.</p>`,
    cam: { target: [ST.dist - 0.4, 0.1, 0], az: -4, el: 4, dist: 29 }, lit: 'tray', look: {}, scene: 'dist',
    fig: "Asam asetat dan asetat terhadap pH",
  },
  {
    kicker: '8.8', title: "Larutan penyangga", sub: "menjaga pH tetap stabil",
    body: `
      <p class="lede"><b>Penyangga</b> berisi asam lemah dan basa konjugasinya, keduanya dalam jumlah besar. Tambahkan sedikit asam atau basa kuat dan pH-nya nyaris tidak bergeser.</p>
      <p>Masing-masing pasangan menangani satu jenis pengganggu, mengubah asam atau basa kuat menjadi yang lemah:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}${tH3O} + ${tA} \\ \rightarrow ${tHA} + \mathrm{H_2O} \\[4pt] ${tOH} + ${tHA} \\ \rightarrow ${tA} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>Wadahnya berukuran ${M.BUF.V.toFixed(2)} L berisi masing-masing ${(M.BUF.HA * M.BUF.mol).toFixed(3)} mol; setiap molekul yang digambar mewakili ${M.BUF.mol.toFixed(3)} mol, dan setiap awan biru menandai satu asetat. Tiga H<sub>3</sub>O<sup>+</sup> masuk dan terserap; lalu tiga OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>tambahkan ke 1.00 L</th><th>penyangga</th><th>air murni</th></tr>
        <tr><td>tidak ada</td><td>${PKA}</td><td>7.00</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol HCl</td><td>${f(M.BUF_ACID)}</td><td>${f(M.WATER_ACID)}</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol NaOH</td><td>${f(M.BUF_BASE)}</td><td>${f(14 - M.WATER_ACID)}</td></tr>
      </table>
      <p>Dengan HCl, asetat turun menjadi ${((M.BUF.A - 1) * M.BUF.mol).toFixed(3)} mol dan asam asetat naik menjadi ${((M.BUF.HA + 1) * M.BUF.mol).toFixed(3)} mol. Asam yang ditambahkan kini menjadi asam lemah, yang hampir tidak terionisasi, dan rasio kedua pasangan hampir tidak berubah, sehingga pH hanya turun ${f(M.PKA - M.BUF_ACID)}. Dalam air, asam yang sama menurunkan pH sebesar lima satuan.</p>
      <p>Asam kuat dengan garamnya, seperti HCl dengan NaCl, bukan penyangga: Cl<sup>−</sup> terlalu lemah sebagai basa untuk menyerap H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.buffer + 0.2, 0.6, 0], az: 0, el: 10, dist: 27 }, lit: 'added', look: {}, scene: 'buffer',
    fig: "Larutan penyangga menyerap asam dan basa",
  },
  {
    kicker: '8.9', title: "Persamaan Henderson–Hasselbalch", sub: "pH dari suatu perbandingan",
    body: `
      <p class="lede">Ambil −log dari kedua ruas ekspresi <i>K</i><sub>a</sub> dan selesaikan untuk pH:</p>
      <div class="eq">${tex(String.raw`\text{pH} = \text{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>pH penyangga ditentukan oleh <i>rasio</i> pasangannya. Jumlah yang sama memberi pH = p<i>K</i><sub>a</sub>; basa sepuluh kali lebih banyak daripada asam, p<i>K</i><sub>a</sub> + 1; sepersepuluhnya, p<i>K</i><sub>a</sub> − 1. Pada gambar, rasio berayun dan titik bergeser naik turun pada garis berkemiringan 1 yang melalui p<i>K</i><sub>a</sub>.</p>
      <p>Gunakan jumlah setelah reaksi apa pun dengan asam atau basa kuat yang ditambahkan. Kedua pasangan berada dalam satu volume, jadi rasio mol sama baiknya dengan rasio molaritas.</p>
      <p><b>Contoh.</b> ${EX9A()} </p>
      <p><b>Merancang penyangga.</b> Untuk pH ${M.EX9.target.toFixed(2)} dari asam asetat dan natrium asetat:</p>
      <div class="eq">${tex(String.raw`\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 10^{\,${M.EX9.target.toFixed(2)} - ${PKA}} = ${f(M.ex9Ratio)}`)}</div>
      <p>Pilih asam yang p<i>K</i><sub>a</sub>-nya berada dalam kisaran 1 dari pH yang diinginkan. Mengencerkan penyangga dengan air tidak mengubah rasio, sehingga pH juga tidak berubah.</p>`,
    cam: { target: [ST.hh - 1.6, -0.2, 0], az: -4, el: 4, dist: 26 }, lit: 'line', look: {}, scene: 'hh',
    fig: "pH terhadap perbandingan kedua pasangan",
  },
  {
    kicker: '8.10', title: "Kapasitas penyangga", sub: "seberapa banyak yang dapat diserap penyangga",
    body: `
      <p class="lede"><b>Kapasitas penyangga</b> adalah seberapa banyak asam atau basa kuat yang dapat ditahan penyangga sebelum pH-nya berubah tajam. Kapasitas bertambah seiring jumlah kedua pasangannya.</p>
      <p>Kedua penyangga pada gambar memiliki pH yang sama, ${PKA}, karena masing-masing berisi ${HA} dan ${AC} dalam jumlah sama. Yang satu ${M.CAP.lo.toFixed(3)} M untuk tiap pasangan, yang lain ${M.CAP.hi.toFixed(2)} M. HCl dimasukkan ke keduanya. Setiap H<sub>3</sub>O<sup>+</sup> menghabiskan satu asetat; ketika asetat habis, asam berikutnya tidak punya apa pun untuk bereaksi dan pH turun cepat. Penyangga encer habis pada ${M.CAP.lo.toFixed(3)} mol per liter, yang pekat pada ${M.CAP.hi.toFixed(2)}.</p>
      <table class="data">
        <tr><th>setelah ${M.CAP.ex.toFixed(3)} mol HCl per liter</th><th>pH</th></tr>
        <tr><td>penyangga ${M.CAP.lo.toFixed(3)} M</td><td>${PKA} + log(${(M.CAP.lo - M.CAP.ex).toFixed(3)}/${(M.CAP.lo + M.CAP.ex).toFixed(3)}) = ${f(M.capHH(M.CAP.lo))}</td></tr>
        <tr><td>penyangga ${M.CAP.hi.toFixed(2)} M</td><td>${PKA} + log(${(M.CAP.hi - M.CAP.ex).toFixed(2)}/${(M.CAP.hi + M.CAP.ex).toFixed(2)}) = ${f(M.capHH(M.CAP.hi))}</td></tr>
        <tr><td>air murni</td><td>−log ${M.CAP.ex.toFixed(3)} = ${f(M.CAP_WATER)}</td></tr>
      </table>
      <p>Rasio juga penting. Kapasitas penyangga terhadap asam adalah jumlah A<sup>−</sup>-nya; kapasitas terhadap basa adalah jumlah HA-nya. Dengan jumlah yang sama, penyangga menahan keduanya sama baik; dengan A<sup>−</sup> lebih banyak daripada HA, ia menahan lebih banyak asam daripada basa.</p>`,
    cam: { target: [ST.cap + 0.6, 0.2, 0], az: -4, el: 4, dist: 27 }, lit: 'dilute', look: {}, scene: 'cap',
    fig: "Dua penyangga, pH sama, berbeda sepuluh kali lipat",
  },
  {
    kicker: '8.11', title: "pH dan kelarutan", sub: "asam melarutkan garam dari basa lemah",
    body: `
      <p class="lede">Garam yang anionnya basa lemah lebih mudah larut saat pH turun.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\mathrm{CaF_2}(s) \rightleftharpoons \mathrm{Ca^{2+}}(aq) + 2\,\mathrm{F^-}(aq) \\ \mathrm{F^-} + ${tH3O} \rightarrow \mathrm{HF} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>F<sup>−</sup> adalah basa konjugat dari asam lemah, HF. Dalam asam, H<sub>3</sub>O<sup>+</sup> mengeluarkan F<sup>−</sup> dari larutan sebagai HF. Itu menurunkan [F<sup>−</sup>], sehingga <i>Q</i> turun di bawah <i>K</i><sub>sp</sub> dan lebih banyak padatan larut (Le Châtelier). Pada gambar, kristal dalam air netral sesekali melepas satu ion lalu menariknya kembali; dalam asam, setiap F<sup>−</sup> yang keluar tertangkap sebagai HF dan kristal melarut.</p>
      <table class="data">
        <tr><th>lebih larut dalam asam</th><td>garam dari anion basa: OH<sup>−</sup>, F<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, PO<sub>4</sub><sup>3−</sup>, S<sup>2−</sup> (Mg(OH)<sub>2</sub>, CaF<sub>2</sub>, CaCO<sub>3</sub> …)</td></tr>
        <tr><th>tidak dipengaruhi pH</th><td>garam dari basa konjugat asam kuat: Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup> (AgCl, PbI<sub>2</sub> …)</td></tr>
      </table>
      <p>Penalaran yang sama berlaku sebaliknya: menaikkan pH menambah OH<sup>−</sup>, ion senama, dan membuat Mg(OH)<sub>2</sub> kurang larut. Yang penting di sini adalah arah perubahannya; tidak perlu menghitung kelarutan pada pH tertentu.</p>`,
    cam: { target: [ST.sol, 0.4, 0], az: 0, el: 14, dist: 26 }, lit: 'acid', look: {}, scene: 'sol',
    fig: "CaF₂ dalam air netral dan dalam asam",
  },
];
function EX9A() {
  return `Sebuah penyangga berisi ${M.EX9.A.toFixed(2)} M CH<sub>3</sub>COONa dan ${M.EX9.HA.toFixed(2)} M ${HA}: pH = ${PKA} + log(${M.EX9.A.toFixed(2)}/${M.EX9.HA.toFixed(2)}) = ${PKA} + ${f(Math.log10(M.EX9.A / M.EX9.HA))} = ${f(M.ex9PH)}.`;
}

// ---------- click a thing: what it is, with its live numbers ----------
const r2 = x => f(x, 2);
export const PLATES = {
  burette: { text: `Buret mengeluarkan volume titran yang terukur. Buret ini berisi NaOH ${T.Cb.toFixed(3)} M; volume yang ditambahkan dibaca dari skala.`, facts: s => [["NaOH ditambahkan", `${M.titrV(s).toFixed(1)} mL`], ["mol OH⁻ ditambahkan", `${(T.Cb * M.titrV(s)).toFixed(2)} mmol`]] },
  flask: { text: `${T.Va.toFixed(1)} mL asam asetat ${T.Ca.toFixed(3)} M (${(T.Ca * T.Va).toFixed(2)} mmol) dengan setetes fenolftalein, yang berubah merah muda di atas pH ${T.ind}.`, facts: s => { const V = M.titrV(s), nA = T.Ca * T.Va, nB = T.Cb * V; return [["CH₃COOH tersisa", `${Math.max(nA - nB, 0).toFixed(2)} mmol`], ["CH₃COO⁻ terbentuk", `${Math.min(nA, nB).toFixed(2)} mmol`], ["OH⁻ berlebih", `${Math.max(nB - nA, 0).toFixed(2)} mmol`]]; } },
  curve: { text: "Kurva titrasi: naik perlahan melalui daerah penyangga, lonjakan curam di titik ekuivalen, lalu naik perlahan oleh kelebihan basa.", facts: s => { const V = M.titrV(s); return [['V', `${V.toFixed(1)} mL`], ['pH', r2(M.titrPH(V))]]; } },
  halfeq: { text: "Di tengah jalan menuju ekuivalen, setengah asam telah menjadi asetat: [HA] = [A⁻], sehingga pH = pKa. Begitulah cara membaca pKa dari kurva.", facts: () => [['volume', `${M.VHALF.toFixed(2)} mL`], ["pH = pKa", PKA], ["Ka", '1.8 × 10⁻⁵']] },
  equiv: { text: "Pada titik ekuivalen semua asam telah bereaksi. Hanya asetat, basa lemah, yang tersisa, sehingga pH berada di atas 7.", facts: () => [['volume', `${M.VEQ.toFixed(1)} mL`], ['[CH₃COO⁻]', `${M.EQ_A.toFixed(4)} M`], ['pH', r2(M.PH_EQ)]] },
  waters: { text: "Air cair. Pada 25 °C hanya sekitar dua molekul dari satu miliar yang terionisasi pada suatu saat.", facts: () => [["[H₃O⁺] = [OH⁻]", "1.0 × 10⁻⁷ M"], ["Kw", '1.0 × 10⁻¹⁴']] },
  pair: { text: "Autoionisasi: satu molekul air memberikan proton (merah) kepada molekul lain, membentuk H₃O⁺ dan OH⁻. Kebalikannya, netralisasi, terjadi sama seringnya saat kesetimbangan.", facts: s => [['now', M.pairState(s).ions ? "H₃O⁺ + OH⁻" : "2 H₂O"]] },
  scale: { text: "pH dan pOH pada 25 °C: apa pun larutannya, pH + pOH = 14.00 karena [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴.", facts: s => { const pH = M.scalePH(s); return [['pH', r2(pH)], ['pOH', r2(14 - pH)], ['[H₃O⁺]', `${sciU(10 ** -pH, 1)} M`], ['[OH⁻]', `${sciU(10 ** (pH - 14), 1)} M`]]; } },
  strong: { text: "Asam kuat terionisasi sempurna: toples berisi H₃O⁺ dan Cl⁻, tanpa molekul HCl.", facts: () => [["[HCl] formal", "0.10 M"], ['[H₃O⁺]', "0.10 M"], ['pH', r2(M.STRONG_PH)]] },
  weak: { text: "Asam lemah hanya sedikit terionisasi; molekul terurai dan bergabung kembali, yaitu kesetimbangan. Awan biru menandai ion asetat selama ion itu ada.", facts: s => [["terionisasi sekarang", `${M.ionizedNow(s)} of ${M.ION.n}`], ["rata-rata", `${M.WEAK_PCT.toFixed(1)}%`], ['[H₃O⁺]', `${sciU(M.WEAK_X, 2)} M`], ['pH', r2(M.WEAK_PH)]] },
  acetic: { text: "Asam asetat, CH₃COOH, memberikan H pada ikatan O–H-nya kepada hidroksida dan menjadi asetat, CH₃COO⁻, basa konjugatnya. Muatannya dibagi oleh kedua atom O.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'CH₃COOH' : 'CH₃COO⁻']] },
  hydroxide: { text: "Hidroksida, basa kuat, mengambil proton dan menjadi air, asam konjugatnya.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'OH⁻' : 'H₂O']] },
  proton: { text: "Proton, H⁺. Proton berpindah dari asam ke basa; tidak ada hal lain dalam reaksi Brønsted–Lowry yang berganti pasangan.", facts: () => [['acid', "memberi H⁺"], ['base', "menerima H⁺"]] },
  hocl: { text: "Asam hipoklorit. Setelah H lepas, muatan negatif pada ClO⁻ berada pada satu atom O: asam lemah.", facts: () => [["Ka", '3.0 × 10⁻⁸'], ["atom O pada Cl", '1']] },
  hclo2: { text: "Asam klorit. Muatan pada ClO₂⁻ dibagi oleh dua atom O melalui resonansi: asam yang jauh lebih kuat.", facts: () => [["Ka", '1.1 × 10⁻²'], ["atom O pada Cl", '2']] },
  hclo3: { text: "Asam klorat. Muatan pada ClO₃⁻ tersebar pada tiga atom O: asam kuat.", facts: () => [["Ka", "besar (kuat)"], ["atom O pada Cl", '3']] },
  fractions: { text: "Fraksi asam asetat dalam tiap bentuk terhadap pH. Keduanya sama besar saat pH = pKa.", facts: s => { const pH = M.distPH(s), fr = M.fracHA(pH); return [['pH', r2(pH)], ['CH₃COOH', `${(100 * fr).toFixed(0)}%`], ['CH₃COO⁻', `${(100 * (1 - fr)).toFixed(0)}%`]]; } },
  tray: { text: "Dua puluh molekul asam asetat pada pH yang divariasikan: berapa yang masih membawa protonnya.", facts: s => { const pH = M.distPH(s); return [["pH − pKa", r2(pH - M.PKA)], ['protonated', `${Math.round(20 * M.fracHA(pH))} dari 20`]]; } },
  buffer: { text: "Penyangga asam asetat–asetat. Asetat (awan biru) menyerap H₃O⁺ yang ditambahkan; asam asetat memberikan proton kepada OH⁻ yang ditambahkan.", facts: s => { const b = M.bufNow(s); return [['CH₃COOH', `${(b.HA * M.BUF.mol).toFixed(3)} mol`], ['CH₃COO⁻', `${(b.A * M.BUF.mol).toFixed(3)} mol`], ['pH', r2(b.pH)]]; } },
  added: { text: "Asam kuat lalu basa kuat, masing-masing 0.010 mol setiap kali. Masing-masing diubah menjadi air dan pasangan lemah dari penyangga.", facts: s => [["proton yang diserap, bersih", `${M.bufNet(s)}`]] },
  gauge: { text: "pH penyangga (merah) di samping pH air murni dengan penambahan yang sama (abu-abu).", facts: s => { const b = M.bufNow(s); return [['buffer', r2(b.pH)], ['water', r2(b.water)]]; } },
  line: { text: "pH = pKa + log([A⁻]/[HA]): garis lurus dengan kemiringan 1 yang melalui pKa.", facts: s => { const L = M.hhLog(s); return [['[A⁻]/[HA]', r2(10 ** L)], ["rasio log", r2(L)], ['pH', r2(M.PKA + L)]]; } },
  bars: { text: "Konsentrasi asam asetat (abu-abu) dan asetat (biru), yang selalu berjumlah 0.20 M.", facts: s => { const L = M.hhLog(s), a = 0.2 * 10 ** L / (1 + 10 ** L); return [['[HA]', `${(0.2 - a).toFixed(3)} M`], ['[A⁻]', `${a.toFixed(3)} M`]]; } },
  dilute: { text: "Penyangga dengan masing-masing pasangan 0.050 M. pH bertahan di sekitar 4.74 sampai 0.050 mol asetat per liter habis terpakai.", facts: s => { const x = M.capX(s); return [["HCl ditambahkan", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.lo, x))]]; } },
  conc: { text: "Penyangga dengan masing-masing pasangan 0.50 M: pH sama, kapasitas sepuluh kali lipat.", facts: s => { const x = M.capX(s); return [["HCl ditambahkan", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.hi, x))]]; } },
  reserve: { text: "Asetat yang tersisa dalam tiap penyangga. Kapasitas terhadap asam sebesar jumlah ini: saat mencapai nol, penyangga habis.", facts: s => { const x = M.capX(s); return [["larutan penyangga 0.050 M", `${Math.max(M.CAP.lo - x, 0).toFixed(3)} mol/L`], ["larutan penyangga 0.50 M", `${Math.max(M.CAP.hi - x, 0).toFixed(3)} mol/L`]]; } },
  neutral: { text: "CaF₂ dalam air netral: beberapa ion meninggalkan kristal dan kembali. Pelarutan dan pengendapan seimbang dengan sedikit yang terlarut.", facts: () => [['pH', '7']] },
  acid: { text: "CaF₂ dalam asam: setiap F⁻ yang lepas bertemu H₃O⁺ dan menjadi HF, sehingga tidak bisa kembali, dan kristal terus melarut.", facts: () => [['pH', '2'], ["F⁻ + H₃O⁺", "→ HF + H₂O"]] },
};
