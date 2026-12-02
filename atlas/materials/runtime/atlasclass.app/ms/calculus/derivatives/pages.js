// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const fr = x => { const [p, q] = M.fraction(x); return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`; };
const num = x => +x.toFixed(4);                                                   // 2.5, 0.1: no trailing zeros
const { a: SA } = M.SEC, PA = M.PAIR.at, C = M.COOL;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Terbitan", sub: "kecerunan pada satu titik",
    body: `
      <p class="lede">Terbitan mengukur seberapa cepat suatu fungsi berubah pada satu input: kecerunan grafnya pada satu titik.</p>
      <p>Graf atas ialah <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>. Garis merah menyentuhnya dengan kecuraman yang sama seperti lengkung itu: <b>garis tangen</b>. Graf bawah memplot kecerunan tangen pada setiap <i>x</i>. Itulah fungsi baharu, iaitu <b>terbitan</b>, <i>f</i> ′(<i>x</i>) = <i>x</i>² − 1.</p>
      <p>Apabila <i>f</i> naik, <i>f</i> ′ positif. Apabila <i>f</i> turun, <i>f</i> ′ negatif. Pada puncak dan lembah, <i>x</i> = ±1, tangen adalah mendatar dan <i>f</i> ′ = 0.</p>
      <p>Bab ini mentakrifkan terbitan sebagai had, menganggarnya daripada data, mencari tempat ia tidak wujud, dan membina petua yang mencarinya tanpa had.</p>`,
    cam: { target: [ST.pair + 0.3, -2.4, 0], az: 20, el: 9, dist: 32 }, lit: 'ftangent', look: {}, scene: 'pair',
    fig: "Satu fungsi dan terbitannya",
  },
  {
    kicker: '2.1', title: "Kadar perubahan", sub: "daripada sekan kepada tangen",
    body: `
      <p class="lede">Sebuah kereta sorong berada pada <i>s</i>(<i>t</i>) = <i>t</i>² meter selepas <i>t</i> saat. Berapa lajunya pada <i>t</i> = ${SA} s?</p>
      <p><b>Kadar perubahan purata</b> dalam [${SA}, ${SA} + <i>h</i>] ialah kecerunan <b>garis sekan</b> melalui <i>P</i> dan <i>Q</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{s(${SA}+h) - s(${SA})}{h} &= \frac{(${SA}+h)^2 - ${M.s(SA)}}{h} \\ &= ${M.ds(SA)} + h\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>h</i> (s)</th>${M.SEC.hs.map(h => `<td>${num(h)}</td>`).join('')}</tr>
        <tr><th>halaju purata (m/s)</th>${M.SEC.hs.map(h => `<td>${num(M.secSlope(h))}</td>`).join('')}</tr>
      </table>
      <p>Apabila <i>h</i> → 0, <i>Q</i> menggelongsor ke <i>P</i>, sekan menjadi tangen, dan purata menghampiri ${M.ds(SA)}. <b>Kadar perubahan seketika</b> pada <i>t</i> = ${SA} ialah ${M.ds(SA)} m/s, iaitu kecerunan tangen pada <i>P</i>.</p>
      <p>Unit kadar ialah unit output bagi setiap unit input: meter per saat di sini.</p>`,
    cam: { target: [ST.sec + 1, 2.25, 0], az: -10, el: 4, dist: 19.5 }, lit: 'secant', look: {}, scene: 'sec',
    fig: "Sekan menjadi tangen",
  },
  {
    kicker: '2.2', title: "Terbitan", sub: "had bagi hasil bahagi beza",
    body: `
      <p class="lede">Terbitan <i>f</i> pada <i>x</i> = <i>a</i> ialah had kecerunan sekan, jika had itu wujud:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f'(a) &= \lim_{h\to0}\frac{f(a+h) - f(a)}{h} \\ &= \lim_{x\to a}\frac{f(x) - f(a)}{x - a}\end{aligned}`)}</div>
      <p>Kedua-dua bentuk ialah had yang sama, dengan <i>x</i> = <i>a</i> + <i>h</i>. Apabila ia wujud, <i>f</i> <b>terbezakan</b> pada <i>a</i>.</p>
      <p>Biarkan <i>a</i> berubah dan <i>f</i> ′ menjadi fungsi. Bagi <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>, kembangkan dan batalkan <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{f(x+h) - f(x)}{h} \\ &= x^2 + xh + \tfrac13h^2 - 1 \;\to\; x^2 - 1\end{aligned}`)}</div>
      <p><i>f</i> ′(<i>x</i>), <i>y</i> ′, <i>dy</i>/<i>dx</i> dan (<i>d</i>/<i>dx</i>) <i>f</i>(<i>x</i>) semuanya menamakannya. Pada <i>x</i> = ${PA}, <i>f</i> ′(${PA}) = ${M.dg(PA)}, jadi garis tangen di situ ialah ${tex.inline(String.raw`y = ${fr(M.g(PA))} + ${M.dg(PA)}(x - ${PA})`)}.</p>`,
    cam: { target: [ST.pair, -2.4, 0], az: -8, el: 3, dist: 30 }, lit: 'fderiv', look: {}, scene: 'pair',
    fig: "f′ memplot kecerunan f",
  },
  {
    kicker: '2.3', title: "Menganggar terbitan", sub: "daripada jadual nilai",
    body: `
      <p class="lede">Daripada jadual, terbitan hanya boleh dianggar, dengan kecerunan sekan merentasi bacaan terdekat. Secawan kopi menyejuk; untuk menganggar <i>T</i> ′(${C.at}), gunakan bacaan di kedua-dua belah <i>t</i> = ${C.at}:</p>
      <table class="data">
        <tr><th><i>t</i> (min)</th>${M.TABLE.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        <tr><th><i>T</i>(<i>t</i>) (°C)</th>${M.TABLE.map(([, y]) => `<td>${y.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}T'(${C.at}) &\approx \frac{T(${C.hi}) - T(${C.lo})}{${C.hi} - ${C.lo}} \\ &= \frac{${M.Tread(C.hi).toFixed(1)} - ${M.Tread(C.lo).toFixed(1)}}{${C.hi - C.lo}} \\ &= ${t(M.ESTIMATE)}\ {}^\circ\text{C/min}\end{aligned}`)}</div>
      <p>Dalam konteks: pada <i>t</i> = ${C.at} min suhu menurun kira-kira ${f(-M.ESTIMATE, 1)} °C seminit. Unit: unit <i>T</i> per unit <i>t</i>.</p>
      <p>Warna biru, <b>hasil bahagi beza simetri</b> [<i>T</i>(7 + <i>h</i>) − <i>T</i>(7 − <i>h</i>)]/2<i>h</i> mengecil ke tangen sebenar, kecerunan ${f(M.dT(C.at))}.</p>`,
    cam: { target: [ST.cool + 3, 3.1, 0], az: -6, el: 3, dist: 23 }, lit: 'chord', look: {}, scene: 'cool',
    fig: "Menganggar T′(7)",
  },
  {
    kicker: '2.4', title: "Kebolehbezaan dan keselanjaran", sub: "tempat terbitan gagal",
    body: `
      <p class="lede">Jika <i>f</i> terbezakan pada <i>a</i>, maka <i>f</i> selanjar pada <i>a</i>. Songsangnya tidak benar.</p>
      <p>Terbitan memerlukan kecerunan sekan dari kiri (biru) dan kanan (merah) menghampiri nombor <b>terhingga yang sama</b>. Pada <i>x</i> = 0:</p>
      <table class="data">
        <tr><th></th><th>kiri</th><th>kanan</th></tr>
        <tr><td>sudut, |<i>x</i>|</td><td>−1</td><td>1</td></tr>
        <tr><td>puncak tajam, <i>x</i><sup>2/3</sup></td><td>−∞</td><td>+∞</td></tr>
        <tr><td>tangen menegak, <i>x</i><sup>1/3</sup></td><td>+∞</td><td>+∞</td></tr>
        <tr><td>lompatan</td><td>−∞</td><td>${f(M.rightSlope(M.FAILS[3].f, 1), 1)}</td></tr>
      </table>
      <p>Tiga yang pertama selanjar pada 0 tetapi tidak terbezakan di situ; lompatan itu malah tidak selanjar.</p>
      <p><b>Satu cantuman.</b> <i>g</i>(<i>x</i>) = <i>x</i>² untuk <i>x</i> ≤ ${M.PIECE.at}, 2<i>x</i> − 1 untuk <i>x</i> > ${M.PIECE.at}. Kedua-dua bahagian memberi ${M.PIECE.left(M.PIECE.at)} pada <i>x</i> = ${M.PIECE.at}, jadi <i>g</i> selanjar; kecerunan ${M.PIECE.dleft(M.PIECE.at)} dan ${M.PIECE.dright(M.PIECE.at)} sama, jadi <i>g</i> ′(${M.PIECE.at}) = ${M.PIECE.dright(M.PIECE.at)}. Semak keselanjaran dahulu: tanpanya, kecerunan yang sepadan tidak bermakna.</p>`,
    cam: { target: [ST.diff, 0.35, 0], az: -5, el: 3, dist: 25 }, lit: 'corner', look: {}, scene: 'diff',
    fig: "Sekan kiri dan kanan pada x = 0",
  },
  {
    kicker: '2.5', title: "Petua kuasa", sub: "turunkan kuasa ke hadapan, kurangkan kuasa sebanyak satu",
    body: `
      <p class="lede">Bagi sebarang nombor nyata <i>n</i>, ${tex.inline(String.raw`\dfrac{d}{dx}\,x^n = n\,x^{n-1}`)}.</p>
      <p><b>Mengapa, untuk <i>n</i> = 3.</b> Besarkan kubus bersisi <i>x</i> sebanyak Δ<i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{(x+\Delta x)^3 - x^3}{\Delta x} \\ &= 3x^2 + 3x\,\Delta x + (\Delta x)^2 \;\to\; 3x^2\end{aligned}`)}</div>
      <p>Tiga papak merah ialah 3<i>x</i>²Δ<i>x</i>; rod biru dan sudut hitam mengecil lebih cepat daripada Δ<i>x</i>. Pada <i>x</i> = ${M.CUBE.x} isi padu bertambah pada ${M.cubeSlope} unit padu bagi setiap unit sisi.</p>
      <p>Tulis semula punca dan salingan sebagai kuasa dahulu:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><th>sebagai kuasa</th><th><i>f</i> ′(<i>x</i>)</th></tr>
        <tr><td><i>x</i><sup>5</sup></td><td><i>x</i><sup>5</sup></td><td>5<i>x</i><sup>4</sup></td></tr>
        <tr><td>1/<i>x</i><sup>2</sup></td><td><i>x</i><sup>−2</sup></td><td>−2<i>x</i><sup>−3</sup> = −2/<i>x</i><sup>3</sup></td></tr>
        <tr><td>√<i>x</i></td><td><i>x</i><sup>1/2</sup></td><td>½<i>x</i><sup>−1/2</sup> = 1/(2√<i>x</i>)</td></tr>
      </table>
      <p>Eksponen mestilah pemalar: 2<sup><i>x</i></sup> bukan fungsi kuasa.</p>`,
    cam: { target: [ST.cube + 0.5, 0.5, 0.5], az: 36, el: 24, dist: 21 }, lit: 'slabs', look: {}, scene: 'cube',
    fig: "(x + Δx)³, dibongkar",
  },
  {
    kicker: '2.6', title: "Hasil tambah dan gandaan malar", sub: "bezakan sebutan demi sebutan",
    body: `
      <p class="lede">Terbitan melalui hasil tambah, hasil tolak dan faktor pemalar, dan pemalar sahaja mempunyai terbitan 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}(c)' = 0 \qquad (c\,f)' = c\,f' \\ (f \pm g)' = f' \pm g'\end{gathered}`)}</div>
      <p>Dalam rajah, <i>u</i> = <i>x</i>²/2 (biru) mempunyai kecerunan <i>x</i> dan <i>v</i> = 3 − <i>x</i> (kelabu) mempunyai kecerunan −1. Pada setiap <i>x</i> kecerunan <i>u</i> + <i>v</i> (hitam) ialah hasil tambah keduanya, <i>x</i> − 1. Pemalar 3 mengangkat <i>v</i> tanpa mencondongkannya.</p>
      <p><b>Contoh.</b> Sebutan demi sebutan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f(x) &= 4x^3 - 5x^2 + 7x - 2 \\ f'(x) &= 12x^2 - 10x + 7\end{aligned}`)}</div>
      <p>jadi <i>f</i> ′(${M.POLY.at}) = ${M.dpoly(M.POLY.at)}. −2 tidak menyumbang apa-apa.</p>
      <p>Pisahkan dahulu: (<i>x</i>² + 3)/<i>x</i> = <i>x</i> + 3<i>x</i><sup>−1</sup> mempunyai terbitan 1 − 3/<i>x</i>².</p>`,
    cam: { target: [ST.sum + 1.25, 2.75, 0], az: -8, el: 3, dist: 25.5 }, lit: 'uv', look: {}, scene: 'sum',
    fig: "Kecerunan bertambah",
  },
  {
    kicker: '2.7', title: "Sinus, kosinus, eˣ dan ln x", sub: "empat terbitan yang perlu diketahui",
    body: `
      <p class="lede">Dengan <i>x</i> dalam radian:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>sin <i>x</i></td><td>cos <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>ln <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>cos <i>x</i></td><td>−sin <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>1/<i>x</i></td></tr>
      </table>
      <p><b>Atas.</b> Titik biru memplot kecerunan sin <i>x</i>, dan menjejak cos <i>x</i>: 1 pada <i>x</i> = 0, 0 pada puncak, −1 pada ±π.</p>
      <p><b>Bawah.</b> <i>e</i><sup><i>x</i></sup> ialah terbitannya sendiri: kecerunannya sama dengan ketinggiannya (putus-putus). ln <i>x</i> ialah imej cerminnya pada <i>y</i> = <i>x</i>, jadi kecerunannya saling salingan: <i>e</i><sup><i>a</i></sup> pada (<i>a</i>, <i>e</i><sup><i>a</i></sup>), 1/<i>e</i><sup><i>a</i></sup> pada (<i>e</i><sup><i>a</i></sup>, <i>a</i>).</p>
      <p><b>Contoh.</b> Dengan petua 2.6:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\tfrac{d}{dx}\big(3\sin x - 2e^x + 5\ln x\big) \\ &= 3\cos x - 2e^x + \tfrac5x\end{aligned}`)}</div>
      <p>Pada <i>x</i> = ${M.MIX.at}: 3 cos 1 − 2<i>e</i> + 5 = ${f(M.MIX.df(M.MIX.at), 3)}.</p>`,
    cam: { target: [ST.trig + 0.4, -0.75, 0], az: -6, el: 3, dist: 34 }, lit: 'cos', look: {}, scene: 'trig',
    fig: "Kecerunan sin x, eˣ dan ln x",
  },
  {
    kicker: '2.8', title: "Petua hasil darab", sub: "bukan hasil darab bagi terbitan-terbitan itu",
    body: `
      <div class="eq">${tex(String.raw`(f g)' = f'g + f g'`)}</div>
      <p class="lede">Anggap <i>f</i>·<i>g</i> sebagai luas segi empat tepat dengan sisi <i>f</i> dan <i>g</i>.</p>
      <p>Ubah <i>x</i> sebanyak Δ<i>x</i>. Luas bertambah dengan jalur merah <i>f</i>·Δ<i>g</i>, jalur biru <i>g</i>·Δ<i>f</i>, dan sudut hitam Δ<i>f</i>·Δ<i>g</i>. Bahagikan dengan Δ<i>x</i> dan biarkan menuju 0: jalur-jalur itu memberi <i>f g</i> ′ + <i>g f</i> ′, dan sudut itu lenyap.</p>
      <p><b>Daripada jadual.</b> <i>f</i>(2) = ${M.PROD.f}, <i>f</i> ′(2) = ${M.PROD.df}, <i>g</i>(2) = ${M.PROD.g}, <i>g</i> ′(2) = ${M.PROD.dg}. Bagi <i>h</i> = <i>f g</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}h'(2) &= f'(2)g(2) + f(2)g'(2) \\ &= ${M.PROD.df}\cdot${M.PROD.g} + ${M.PROD.f}\cdot${M.PROD.dg} = ${M.PROD_RATE}\end{aligned}`)}</div>
      <p>bukan <i>f</i> ′(2)<i>g</i> ′(2) = ${M.PROD.df * M.PROD.dg}. Itulah rajah itu: sisi ${M.PROD.f} dan ${M.PROD.g}, bertambah pada ${M.PROD.df} dan ${M.PROD.dg} bagi setiap unit <i>x</i>.</p>
      <p><b>Daripada rumus.</b> (<i>x</i>²<i>e</i><sup><i>x</i></sup>)′ = 2<i>x</i> <i>e</i><sup><i>x</i></sup> + <i>x</i>²<i>e</i><sup><i>x</i></sup> = <i>x e</i><sup><i>x</i></sup>(<i>x</i> + 2).</p>`,
    cam: { target: [ST.prod + 2, 1.2, 0], az: -16, el: 24, dist: 16.5 }, lit: 'stripG', look: {}, scene: 'prod',
    fig: "Luas f·g, bertambah",
  },
  {
    kicker: '2.9', title: "Petua hasil bahagi", sub: "bawah d-atas tolak atas d-bawah",
    body: `
      <div class="eq">${tex(String.raw`\left(\frac{f}{g}\right)' = \frac{f'g - f g'}{g^2}, \quad g \ne 0`)}</div>
      <p class="lede">Susunan penting: menukar dua sebutan di atas akan membalikkan tanda.</p>
      <p><b>Contoh.</b> <i>q</i>(<i>x</i>) = (3<i>x</i> + 1)/(<i>x</i>² + 1): <i>f</i> = 3<i>x</i> + 1, <i>f</i> ′ = 3, <i>g</i> = <i>x</i>² + 1, <i>g</i> ′ = 2<i>x</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q'(x) &= \frac{3(x^2+1) - (3x+1)(2x)}{(x^2+1)^2} \\ &= \frac{-3x^2 - 2x + 3}{(x^2+1)^2}\end{aligned}`)}</div>
      <p>Pada <i>x</i> = ${M.QUOT.at}: <i>q</i> ′(1) = (3·2 − 4·2)/2² = ${tex.inline(fr(M.dq(M.QUOT.at)))}. Membahagikan terbitan, 3/(2·1) = 3/2, adalah salah, malah tandanya pun salah.</p>
      <p>Lengkung biru ialah <i>q</i> ′. Ia memotong sifar di tempat tangen mendatar: di puncak (<i>x</i> = ${f(M.QPEAK, 3)}) dan di dasar (<i>x</i> = ${f(M.QLOW, 3)}).</p>`,
    cam: { target: [ST.quot, 1, 0], az: -6, el: 3, dist: 24 }, lit: 'dquot', look: {}, scene: 'quot',
    fig: "q dan kecerunannya q′",
  },
  {
    kicker: '2.10', title: "Tangen, kotangen, sekan, kosekan", sub: "daripada sinus, kosinus dan petua hasil bahagi",
    body: `
      <p class="lede">Tulis setiap satu sebagai hasil bahagi sin dan kos, kemudian guna 2.9. Bagi tan <i>x</i> = sin <i>x</i>/cos <i>x</i>, pengangka ialah cos <i>x</i> · cos <i>x</i> − sin <i>x</i> · (−sin <i>x</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(\tan x)' &= \frac{\cos^2 x + \sin^2 x}{\cos^2 x} \\ &= \frac{1}{\cos^2 x} = \sec^2 x\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>tan <i>x</i></td><td>cot <i>x</i></td><td>sec <i>x</i></td><td>csc <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>sec² <i>x</i></td><td>−csc² <i>x</i></td><td>sec <i>x</i> tan <i>x</i></td><td>−csc <i>x</i> cot <i>x</i></td></tr>
      </table>
      <p>Fungsi berawalan “ko” mengambil tanda tolak.</p>
      <p>Dalam rajah, tan <i>x</i> menaik antara asimptotnya di ±π/2 dan tidak pernah mendatar: kecerunannya sec² <i>x</i> (biru) tidak pernah kurang daripada 1, dan bernilai 1 hanya pada <i>x</i> = 0. Pada <i>x</i> = π/4 kecerunannya ialah sec²(π/4) = ${f(M.sec2(Math.PI / 4), 0)}.</p>
      <p><b>Contoh.</b> Pada <i>x</i> = π/3, (sec <i>x</i>)′ = sec(π/3) tan(π/3) = 2√3 ≈ ${f(Math.tan(Math.PI / 3) / Math.cos(Math.PI / 3), 3)}.</p>`,
    cam: { target: [ST.tan, 0.75, 0], az: -6, el: 3, dist: 25.5 }, lit: 'sec2', look: {}, scene: 'tan',
    fig: "tan x dan kecerunannya sec² x",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const F = (x, n = 3) => f(x, n);
const failFacts = k => s => {
  const h = M.diffH(s.c), fn = M.FAILS.find(x => x.key === k).f;
  return [['h', F(h)], ["kecerunan sekan kiri", F(M.leftSlope(fn, h), 2)], ["kecerunan sekan kanan", F(M.rightSlope(fn, h), 2)]];
};
export const PLATES = {
  fcurve: { text: "f(x) = x³/3 − x menaik, berpusing pada x = −1, menurun, berpusing pada x = 1, dan menaik semula.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f(x)', F(M.g(x))]]; } },
  ftangent: { text: "Garis tangen menyentuh lengkung pada satu titik dan mempunyai kecerunan lengkung di situ. Kecerunannya ialah terbitan pada x itu.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ["kecerunan f′(x) = x² − 1", F(M.dg(x))], ["maka f ialah", Math.abs(M.dg(x)) < 0.02 ? 'turning' : M.dg(x) > 0 ? 'increasing' : 'decreasing']]; } },
  fderiv: { text: "Terbitan sebagai fungsi: tingginya pada setiap x ialah kecerunan f pada x itu. Ia sifar pada x = ±1, tempat f berpusing, dan negatif di antaranya, tempat f menurun.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f′(x)', F(M.dg(x))]]; } },
  sgraph: { text: "Kedudukan kereta sorong, s(t) = t² meter. Lebih curam bermakna lebih laju. P menandakan t = 1 s.", facts: () => [['P', '(1, 1)'], ['s′(t)', '2t'], ['s′(1)', "2 m/s"]] },
  secant: { text: "Sekan menyambung P ke Q, h saat kemudian. Kecerunannya ialah halaju purata dalam sela itu, 2 + h. Apabila h mengecil, ia berputar menjadi tangen.", facts: s => { const h = M.secH(s.c); return [['h', `${F(h)} s`], ["Δs", `${F(M.s(1 + h) - M.s(1))} m`], ["kecerunan Δs/h", `${F(M.secSlope(h))} m/s`]]; } },
  stangent: { text: "Tangen di P: had bagi sekan. Kecerunannya, 2 m/s, ialah halaju kereta sorong pada seketika t = 1 s.", facts: () => [['slope', "2.000 m/s"], ['line', "s = 1 + 2(t − 1)"]] },
  formula: { text: "Jadual itu datang daripada T = 22 + 68e^(−t/10), penyejukan Newton menuju bilik bersuhu 22 °C. Dengan jadual sahaja, lengkung ini tidak diketahui.", facts: () => [["T′(7) tepat", `${F(M.dT(M.COOL.at))} °C/min`]] },
  data: { text: "Lima bacaan itu. Di antaranya tiada apa yang diukur, jadi kecerunan hanya boleh dianggar.", facts: () => M.TABLE.map(([x, y]) => [`T(${x})`, `${y.toFixed(1)} °C`]) },
  chord: { text: "Sekan merentasi bacaan pada t = 5 dan t = 9, yang terdekat di kedua-dua belah 7. Kecerunannya ialah anggaran bagi T′(7).", facts: () => [['slope', `(${M.Tread(9).toFixed(1)} − ${M.Tread(5).toFixed(1)})/4`], ["T′(7) ≈", `${f(M.ESTIMATE)} °C/min`]] },
  symm: { text: "Sekan berpusat pada t = 7, dari 7 − h hingga 7 + h. Pada h = 2 ia ialah sekan jadual; apabila h mengecil ia menjadi tangen.", facts: s => { const h = M.coolH(s.c); return [['h', `${F(h)} min`], ["[T(7+h) − T(7−h)]/2h", `${F(M.symDiff(M.T, M.COOL.at, h))} °C/min`], ['T′(7)', `${F(M.dT(M.COOL.at))} °C/min`]]; } },
  corner: { text: "y = |x|. Selanjar, tetapi kecerunannya −1 di kiri dan 1 di kanan. Sekan tidak pernah sepakat, jadi tiada terbitan pada 0.", facts: failFacts('corner') },
  cusp: { text: "y = x^(2/3). Selanjar; kedua-dua belah datang secara menegak dari arah bertentangan, kecerunan → −∞ dan +∞.", facts: failFacts('cusp') },
  vert: { text: "y = x^(1/3). Selanjar; kedua-dua sekan menjadi menegak. Tangen wujud tetapi kecerunannya tak terhingga, jadi f′(0) tidak wujud.", facts: failFacts('vert') },
  jump: { text: "Satu lompatan: f(0) = 0, tetapi tepat di kiri 0 graf hampir 1. Tidak selanjar, jadi tidak terbezakan; sekan kiri membesar tanpa batas.", facts: failFacts('jump') },
  cube: { text: "Sebuah kubus bersisi x = 2: isi padu x³ = 8.", facts: () => [['x', '2'], ['x³', '8']] },
  slabs: { text: "Tiga papak, setiap satu x kali x kali Δx: bersama 3x²Δx, bahagian isi padu baharu yang berkadar dengan Δx. Bahagi dengan Δx: 3x².", facts: s => { const dx = M.cubeDx(s.c); return [["Δx", F(dx)], ['3x²Δx', F(3 * 4 * dx)], ['ΔV/Δx', F(M.cubeRate(dx))], ['3x²', `${M.cubeSlope}`]]; } },
  rods: { text: "Tiga rod, setiap satu x kali Δx kali Δx. Selepas dibahagi dengan Δx ia masih mengandungi Δx, jadi ia lenyap dalam had.", facts: s => { const dx = M.cubeDx(s.c); return [['3x(Δx)²', F(3 * 2 * dx * dx, 4)], ["÷ Δx", F(6 * dx, 4)]]; } },
  corner3: { text: "Kubus sudut, Δx pada setiap sisi: (Δx)³. Dibahagi dengan Δx ia menjadi (Δx)², hilang dalam had.", facts: s => { const dx = M.cubeDx(s.c); return [['(Δx)³', F(dx ** 3, 4)]]; } },
  u: { text: "u(x) = x²/2: kecerunan x.", facts: s => { const x = M.sumX(s.c); return [['x', F(x)], ['u′(x)', F(M.du(x))]]; } },
  v: { text: "v(x) = 3 − x: garis berkecerunan −1 di mana-mana. Nombor 3 menentukan tingginya, bukan kecerunannya.", facts: () => [['v′(x)', '−1']] },
  uv: { text: "u + v = x²/2 − x + 3. Pada setiap x kecerunan tangennya ialah hasil tambah dua kecerunan yang lain.", facts: s => { const x = M.sumX(s.c); return [['u′', F(M.du(x))], ['v′', F(M.dv(x))], ["(u + v)′", F(M.du(x) + M.dv(x))]]; } },
  sin: { text: "Tangen kepada y = sin x. Kecerunannya ialah cos x.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["sin x", F(Math.sin(x))], ['slope', F(Math.cos(x))]]; } },
  cos: { text: "Ketinggian titik biru ialah kecerunan sin x pada x yang sama. Lintasannya ialah y = cos x.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["cos x", F(Math.cos(x))]]; } },
  exp: { text: "y = eˣ: kecerunan pada setiap titik sama dengan ketinggian. Garis tegak kelabu ialah ketinggian; tangen merah mempunyai kecerunan itu.", facts: s => { const a = M.expA(s.c); return [['x', F(a)], ['eˣ', F(Math.exp(a))], ['slope', F(Math.exp(a))]]; } },
  ln: { text: "y = ln x ialah pantulan y = eˣ merentasi y = x, yang menukar setiap kecerunan m kepada 1/m. Jadi kecerunan ln x pada x ialah 1/x.", facts: s => { const a = M.expA(s.c), x = Math.exp(a); return [['x', F(x)], ["ln x", F(a)], ["kecerunan 1/x", F(1 / x)]]; } },
  area: { text: `Segi empat tepat dengan sisi f(2) = ${M.PROD.f} dan g(2) = ${M.PROD.g}: luasnya ialah hasil darab f·g = ${M.PROD.f * M.PROD.g}.`, facts: () => [['f·g', `${M.PROD.f * M.PROD.g}`]] },
  stripG: { text: "f kekal, g bertambah sebanyak Δg = g′Δx: satu jalur f·Δg. Setiap Δx: f·g′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['f·Δg', F(M.PROD.f * M.PROD.dg * dx)], ['f·g′', `${M.PROD.f * M.PROD.dg}`]]; } },
  stripF: { text: "g kekal, f bertambah sebanyak Δf = f′Δx: satu jalur g·Δf. Setiap Δx: g·f′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['g·Δf', F(M.PROD.g * M.PROD.df * dx)], ['g·f′', `${M.PROD.g * M.PROD.df}`]]; } },
  cornerFG: { text: "Sudut Δf·Δg = f′g′(Δx)². Dibahagi dengan Δx ia masih mengandungi Δx, jadi ia lenyap dalam had.", facts: s => { const dx = M.prodDx(s.c); return [['Δf·Δg', F(M.PROD.df * M.PROD.dg * dx * dx, 4)], ['ΔA/Δx', F(M.prodRate(dx))], ['limit', `${M.PROD_RATE}`]]; } },
  quot: { text: "q = (3x + 1)/(x² + 1), dengan tangennya.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q(x)', F(M.q(x))], ['q′(x)', F(M.dq(x))]]; } },
  dquot: { text: "q′ menggunakan petua hasil bahagi. Positif apabila q menaik, sifar pada puncak dan dasarnya, negatif apabila ia menurun.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q′(x)', F(M.dq(x))]]; } },
  tan: { text: "y = tan x = sin x / cos x, tak tertakrif apabila cos x = 0. Sentiasa menokok antara asimptot.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["tan x", F(Math.tan(x))], ['slope', F(M.sec2(x))]]; } },
  sec2: { text: "sec² x = 1/cos² x, kecerunan tan x. Tidak pernah kurang daripada 1.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["sec² x", F(M.sec2(x))]]; } },
};
