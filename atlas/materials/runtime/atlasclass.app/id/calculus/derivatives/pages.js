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
    kicker: "Bab 2", title: "Turunan", sub: "gradien di suatu titik",
    body: `
      <p class="lede">Turunan mengukur seberapa cepat fungsi berubah pada satu nilai masukan: kemiringan grafiknya di satu titik.</p>
      <p>Grafik atas adalah <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>. Garis merah menyentuhnya dengan kecuraman yang sama seperti kurva: <b>garis singgung</b>. Grafik bawah memplot kemiringan garis singgung di setiap <i>x</i>. Itu adalah fungsi baru, yaitu <b>turunan</b>, <i>f</i> ′(<i>x</i>) = <i>x</i>² − 1.</p>
      <p>Saat <i>f</i> naik, <i>f</i> ′ positif. Saat <i>f</i> turun, <i>f</i> ′ negatif. Di puncak dan lembah, <i>x</i> = ±1, garis singgung mendatar dan <i>f</i> ′ = 0.</p>
      <p>Bab ini mendefinisikan turunan sebagai limit, memperkirakannya dari data, mencari di mana turunan tidak ada, dan menyusun aturan untuk mencarinya tanpa limit.</p>`,
    cam: { target: [ST.pair + 0.3, -2.4, 0], az: 20, el: 9, dist: 32 }, lit: 'ftangent', look: {}, scene: 'pair',
    fig: "Sebuah fungsi dan turunannya",
  },
  {
    kicker: '2.1', title: "Laju perubahan", sub: "dari garis sekan ke garis singgung",
    body: `
      <p class="lede">Sebuah kereta berada pada <i>s</i>(<i>t</i>) = <i>t</i>² meter setelah <i>t</i> detik. Seberapa cepat geraknya pada <i>t</i> = ${SA} s?</p>
      <p><b>Laju perubahan rata-rata</b> pada [${SA}, ${SA} + <i>h</i>] adalah kemiringan <b>garis sekan</b> yang melalui <i>P</i> dan <i>Q</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{s(${SA}+h) - s(${SA})}{h} &= \frac{(${SA}+h)^2 - ${M.s(SA)}}{h} \\ &= ${M.ds(SA)} + h\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>h</i> (s)</th>${M.SEC.hs.map(h => `<td>${num(h)}</td>`).join('')}</tr>
        <tr><th>kecepatan rata-rata (m/s)</th>${M.SEC.hs.map(h => `<td>${num(M.secSlope(h))}</td>`).join('')}</tr>
      </table>
      <p>Saat <i>h</i> → 0, <i>Q</i> bergeser ke <i>P</i>, sekan berubah menjadi garis singgung, dan nilai rata-rata mendekati ${M.ds(SA)}. <b>Laju perubahan sesaat</b> pada <i>t</i> = ${SA} adalah ${M.ds(SA)} m/s, yaitu kemiringan garis singgung di <i>P</i>.</p>
      <p>Satuan laju adalah satuan keluaran per satuan masukan: di sini meter per detik.</p>`,
    cam: { target: [ST.sec + 1, 2.25, 0], az: -10, el: 4, dist: 19.5 }, lit: 'secant', look: {}, scene: 'sec',
    fig: "Garis sekan menjadi garis singgung",
  },
  {
    kicker: '2.2', title: "Turunan", sub: "limit dari hasil bagi selisih",
    body: `
      <p class="lede">Turunan <i>f</i> di <i>x</i> = <i>a</i> adalah limit kemiringan sekan, jika limit itu ada:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f'(a) &= \lim_{h\to0}\frac{f(a+h) - f(a)}{h} \\ &= \lim_{x\to a}\frac{f(x) - f(a)}{x - a}\end{aligned}`)}</div>
      <p>Kedua bentuk itu adalah limit yang sama, dengan <i>x</i> = <i>a</i> + <i>h</i>. Jika limitnya ada, <i>f</i> <b>terdiferensialkan</b> di <i>a</i>.</p>
      <p>Biarkan <i>a</i> berubah, maka <i>f</i> ′ adalah sebuah fungsi. Untuk <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>, jabarkan dan sederhanakan <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{f(x+h) - f(x)}{h} \\ &= x^2 + xh + \tfrac13h^2 - 1 \;\to\; x^2 - 1\end{aligned}`)}</div>
      <p><i>f</i> ′(<i>x</i>), <i>y</i> ′, <i>dy</i>/<i>dx</i>, dan (<i>d</i>/<i>dx</i>) <i>f</i>(<i>x</i>) semuanya menyatakan turunan. Di <i>x</i> = ${PA}, <i>f</i> ′(${PA}) = ${M.dg(PA)}, sehingga garis singgung di sana adalah ${tex.inline(String.raw`y = ${fr(M.g(PA))} + ${M.dg(PA)}(x - ${PA})`)}.</p>`,
    cam: { target: [ST.pair, -2.4, 0], az: -8, el: 3, dist: 30 }, lit: 'fderiv', look: {}, scene: 'pair',
    fig: "f′ menggambarkan gradien f",
  },
  {
    kicker: '2.3', title: "Mengestimasi turunan", sub: "dari tabel nilai",
    body: `
      <p class="lede">Dari sebuah tabel, turunan hanya dapat diperkirakan, dengan kemiringan sekan di antara bacaan terdekat. Secangkir kopi mendingin; untuk memperkirakan <i>T</i> ′(${C.at}), gunakan bacaan di kedua sisi <i>t</i> = ${C.at}:</p>
      <table class="data">
        <tr><th><i>t</i> (menit)</th>${M.TABLE.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        <tr><th><i>T</i>(<i>t</i>) (°C)</th>${M.TABLE.map(([, y]) => `<td>${y.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}T'(${C.at}) &\approx \frac{T(${C.hi}) - T(${C.lo})}{${C.hi} - ${C.lo}} \\ &= \frac{${M.Tread(C.hi).toFixed(1)} - ${M.Tread(C.lo).toFixed(1)}}{${C.hi - C.lo}} \\ &= ${t(M.ESTIMATE)}\ {}^\circ\text{C/min}\end{aligned}`)}</div>
      <p>Dalam konteks: pada <i>t</i> = ${C.at} menit suhu turun sekitar ${f(-M.ESTIMATE, 1)} °C per menit. Satuan: satuan <i>T</i> per satuan <i>t</i>.</p>
      <p>Warna biru menunjukkan <b>hasil bagi selisih simetris</b> [<i>T</i>(7 + <i>h</i>) − <i>T</i>(7 − <i>h</i>)]/2<i>h</i> yang mengecil menuju garis singgung sebenarnya, kemiringan ${f(M.dT(C.at))}.</p>`,
    cam: { target: [ST.cool + 3, 3.1, 0], az: -6, el: 3, dist: 23 }, lit: 'chord', look: {}, scene: 'cool',
    fig: "Mengestimasi T′(7)",
  },
  {
    kicker: '2.4', title: "Keterdiferensialan dan kekontinuan", sub: "saat turunan tidak ada",
    body: `
      <p class="lede">Jika <i>f</i> terdiferensialkan di <i>a</i>, maka <i>f</i> kontinu di <i>a</i>. Kebalikannya tidak benar.</p>
      <p>Turunan mensyaratkan kemiringan sekan dari kiri (biru) dan kanan (merah) mendekati bilangan <b>hingga yang sama</b>. Di <i>x</i> = 0:</p>
      <table class="data">
        <tr><th></th><th>kiri</th><th>kanan</th></tr>
        <tr><td>sudut, |<i>x</i>|</td><td>−1</td><td>1</td></tr>
        <tr><td>puncak runcing, <i>x</i><sup>2/3</sup></td><td>−∞</td><td>+∞</td></tr>
        <tr><td>garis singgung vertikal, <i>x</i><sup>1/3</sup></td><td>+∞</td><td>+∞</td></tr>
        <tr><td>lompatan</td><td>−∞</td><td>${f(M.rightSlope(M.FAILS[3].f, 1), 1)}</td></tr>
      </table>
      <p>Tiga yang pertama kontinu di 0 tetapi tidak terdiferensialkan di sana; lompatan bahkan tidak kontinu.</p>
      <p><b>Sambungan.</b> <i>g</i>(<i>x</i>) = <i>x</i>² untuk <i>x</i> ≤ ${M.PIECE.at}, 2<i>x</i> − 1 untuk <i>x</i> > ${M.PIECE.at}. Kedua bagian bernilai ${M.PIECE.left(M.PIECE.at)} di <i>x</i> = ${M.PIECE.at}, sehingga <i>g</i> kontinu; kemiringan ${M.PIECE.dleft(M.PIECE.at)} dan ${M.PIECE.dright(M.PIECE.at)} sama, sehingga <i>g</i> ′(${M.PIECE.at}) = ${M.PIECE.dright(M.PIECE.at)}. Periksa kekontinuan lebih dulu: tanpa itu, kemiringan yang sama tidak berarti apa-apa.</p>`,
    cam: { target: [ST.diff, 0.35, 0], az: -5, el: 3, dist: 25 }, lit: 'corner', look: {}, scene: 'diff',
    fig: "Garis sekan kiri dan kanan di x = 0",
  },
  {
    kicker: '2.5', title: "Aturan pangkat", sub: "turunkan pangkatnya ke depan, kurangi satu",
    body: `
      <p class="lede">Untuk setiap bilangan real <i>n</i>, ${tex.inline(String.raw`\dfrac{d}{dx}\,x^n = n\,x^{n-1}`)}.</p>
      <p><b>Mengapa, untuk <i>n</i> = 3.</b> Perbesar kubus bersisi <i>x</i> sebesar Δ<i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{(x+\Delta x)^3 - x^3}{\Delta x} \\ &= 3x^2 + 3x\,\Delta x + (\Delta x)^2 \;\to\; 3x^2\end{aligned}`)}</div>
      <p>Tiga lempeng merah adalah 3<i>x</i>²Δ<i>x</i>; batang biru dan sudut hitam mengecil lebih cepat daripada Δ<i>x</i>. Di <i>x</i> = ${M.CUBE.x} volume bertambah sebesar ${M.cubeSlope} satuan kubik per satuan sisi.</p>
      <p>Ubah akar dan kebalikan menjadi pangkat terlebih dahulu:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><th>sebagai pangkat</th><th><i>f</i> ′(<i>x</i>)</th></tr>
        <tr><td><i>x</i><sup>5</sup></td><td><i>x</i><sup>5</sup></td><td>5<i>x</i><sup>4</sup></td></tr>
        <tr><td>1/<i>x</i><sup>2</sup></td><td><i>x</i><sup>−2</sup></td><td>−2<i>x</i><sup>−3</sup> = −2/<i>x</i><sup>3</sup></td></tr>
        <tr><td>√<i>x</i></td><td><i>x</i><sup>1/2</sup></td><td>½<i>x</i><sup>−1/2</sup> = 1/(2√<i>x</i>)</td></tr>
      </table>
      <p>Eksponen harus konstanta: 2<sup><i>x</i></sup> bukan fungsi pangkat.</p>`,
    cam: { target: [ST.cube + 0.5, 0.5, 0.5], az: 36, el: 24, dist: 21 }, lit: 'slabs', look: {}, scene: 'cube',
    fig: "(x + Δx)³, dibongkar",
  },
  {
    kicker: '2.6', title: "Jumlah dan kelipatan konstanta", sub: "turunkan suku demi suku",
    body: `
      <p class="lede">Turunan berlaku untuk jumlah, selisih, dan faktor konstanta, dan konstanta saja memiliki turunan 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}(c)' = 0 \qquad (c\,f)' = c\,f' \\ (f \pm g)' = f' \pm g'\end{gathered}`)}</div>
      <p>Pada gambar, <i>u</i> = <i>x</i>²/2 (biru) memiliki kemiringan <i>x</i> dan <i>v</i> = 3 − <i>x</i> (abu-abu) memiliki kemiringan −1. Di setiap <i>x</i>, kemiringan <i>u</i> + <i>v</i> (hitam) adalah jumlah keduanya, <i>x</i> − 1. Konstanta 3 mengangkat <i>v</i> tanpa memiringkannya.</p>
      <p><b>Contoh.</b> Suku demi suku:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f(x) &= 4x^3 - 5x^2 + 7x - 2 \\ f'(x) &= 12x^2 - 10x + 7\end{aligned}`)}</div>
      <p>sehingga <i>f</i> ′(${M.POLY.at}) = ${M.dpoly(M.POLY.at)}. Suku −2 tidak memberi sumbangan.</p>
      <p>Pecah dulu: (<i>x</i>² + 3)/<i>x</i> = <i>x</i> + 3<i>x</i><sup>−1</sup> memiliki turunan 1 − 3/<i>x</i>².</p>`,
    cam: { target: [ST.sum + 1.25, 2.75, 0], az: -8, el: 3, dist: 25.5 }, lit: 'uv', look: {}, scene: 'sum',
    fig: "Gradien dijumlahkan",
  },
  {
    kicker: '2.7', title: "Sinus, kosinus, eˣ dan ln x", sub: "empat turunan yang perlu diketahui",
    body: `
      <p class="lede">Dengan <i>x</i> dalam radian:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>sin <i>x</i></td><td>cos <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>ln <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>cos <i>x</i></td><td>−sin <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>1/<i>x</i></td></tr>
      </table>
      <p><b>Atas.</b> Titik biru memplot kemiringan sin <i>x</i>, dan menelusuri cos <i>x</i>: 1 di <i>x</i> = 0, 0 di puncak, −1 di ±π.</p>
      <p><b>Bawah.</b> <i>e</i><sup><i>x</i></sup> adalah turunannya sendiri: kemiringannya sama dengan tingginya (putus-putus). ln <i>x</i> adalah bayangan cerminnya terhadap <i>y</i> = <i>x</i>, sehingga kemiringannya saling berkebalikan: <i>e</i><sup><i>a</i></sup> di (<i>a</i>, <i>e</i><sup><i>a</i></sup>), 1/<i>e</i><sup><i>a</i></sup> di (<i>e</i><sup><i>a</i></sup>, <i>a</i>).</p>
      <p><b>Contoh.</b> Dengan aturan dari 2.6:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\tfrac{d}{dx}\big(3\sin x - 2e^x + 5\ln x\big) \\ &= 3\cos x - 2e^x + \tfrac5x\end{aligned}`)}</div>
      <p>Di <i>x</i> = ${M.MIX.at}: 3 cos 1 − 2<i>e</i> + 5 = ${f(M.MIX.df(M.MIX.at), 3)}.</p>`,
    cam: { target: [ST.trig + 0.4, -0.75, 0], az: -6, el: 3, dist: 34 }, lit: 'cos', look: {}, scene: 'trig',
    fig: "Gradien sin x, eˣ dan ln x",
  },
  {
    kicker: '2.8', title: "Aturan hasil kali", sub: "bukan hasil kali turunan-turunannya",
    body: `
      <div class="eq">${tex(String.raw`(f g)' = f'g + f g'`)}</div>
      <p class="lede">Bayangkan <i>f</i>·<i>g</i> sebagai luas persegi panjang dengan sisi <i>f</i> dan <i>g</i>.</p>
      <p>Geser <i>x</i> sebesar Δ<i>x</i>. Luasnya bertambah dengan strip merah <i>f</i>·Δ<i>g</i>, strip biru <i>g</i>·Δ<i>f</i>, dan sudut hitam Δ<i>f</i>·Δ<i>g</i>. Bagi dengan Δ<i>x</i> lalu biarkan menuju 0: strip menghasilkan <i>f g</i> ′ + <i>g f</i> ′, dan sudutnya lenyap.</p>
      <p><b>Dari tabel.</b> <i>f</i>(2) = ${M.PROD.f}, <i>f</i> ′(2) = ${M.PROD.df}, <i>g</i>(2) = ${M.PROD.g}, <i>g</i> ′(2) = ${M.PROD.dg}. Untuk <i>h</i> = <i>f g</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}h'(2) &= f'(2)g(2) + f(2)g'(2) \\ &= ${M.PROD.df}\cdot${M.PROD.g} + ${M.PROD.f}\cdot${M.PROD.dg} = ${M.PROD_RATE}\end{aligned}`)}</div>
      <p>bukan <i>f</i> ′(2)<i>g</i> ′(2) = ${M.PROD.df * M.PROD.dg}. Itulah yang ditunjukkan gambar: sisi ${M.PROD.f} dan ${M.PROD.g}, bertambah sebesar ${M.PROD.df} dan ${M.PROD.dg} per satuan <i>x</i>.</p>
      <p><b>Dari rumus.</b> (<i>x</i>²<i>e</i><sup><i>x</i></sup>)′ = 2<i>x</i> <i>e</i><sup><i>x</i></sup> + <i>x</i>²<i>e</i><sup><i>x</i></sup> = <i>x e</i><sup><i>x</i></sup>(<i>x</i> + 2).</p>`,
    cam: { target: [ST.prod + 2, 1.2, 0], az: -16, el: 24, dist: 16.5 }, lit: 'stripG', look: {}, scene: 'prod',
    fig: "Luas f·g, yang bertambah",
  },
  {
    kicker: '2.9', title: "Aturan hasil bagi", sub: "bawah d-atas dikurang atas d-bawah",
    body: `
      <div class="eq">${tex(String.raw`\left(\frac{f}{g}\right)' = \frac{f'g - f g'}{g^2}, \quad g \ne 0`)}</div>
      <p class="lede">Urutan penting: menukar kedua suku di pembilang membalik tandanya.</p>
      <p><b>Contoh.</b> <i>q</i>(<i>x</i>) = (3<i>x</i> + 1)/(<i>x</i>² + 1): <i>f</i> = 3<i>x</i> + 1, <i>f</i> ′ = 3, <i>g</i> = <i>x</i>² + 1, <i>g</i> ′ = 2<i>x</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q'(x) &= \frac{3(x^2+1) - (3x+1)(2x)}{(x^2+1)^2} \\ &= \frac{-3x^2 - 2x + 3}{(x^2+1)^2}\end{aligned}`)}</div>
      <p>Di <i>x</i> = ${M.QUOT.at}: <i>q</i> ′(1) = (3·2 − 4·2)/2² = ${tex.inline(fr(M.dq(M.QUOT.at)))}. Membagi kedua turunan, 3/(2·1) = 3/2, adalah salah, bahkan tandanya pun salah.</p>
      <p>Kurva biru adalah <i>q</i> ′. Kurva ini memotong nol di titik tempat garis singgung mendatar: di puncak (<i>x</i> = ${f(M.QPEAK, 3)}) dan di lembah (<i>x</i> = ${f(M.QLOW, 3)}).</p>`,
    cam: { target: [ST.quot, 1, 0], az: -6, el: 3, dist: 24 }, lit: 'dquot', look: {}, scene: 'quot',
    fig: "q dan gradiennya q′",
  },
  {
    kicker: '2.10', title: "Tangen, kotangen, sekan, kosekan", sub: "dari sinus, kosinus, dan aturan hasil bagi",
    body: `
      <p class="lede">Tulis masing-masing sebagai hasil bagi sinus dan kosinus, lalu gunakan 2.9. Untuk tan <i>x</i> = sin <i>x</i>/cos <i>x</i>, pembilangnya adalah cos <i>x</i> · cos <i>x</i> − sin <i>x</i> · (−sin <i>x</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(\tan x)' &= \frac{\cos^2 x + \sin^2 x}{\cos^2 x} \\ &= \frac{1}{\cos^2 x} = \sec^2 x\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>tan <i>x</i></td><td>cot <i>x</i></td><td>sec <i>x</i></td><td>csc <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>sec² <i>x</i></td><td>−csc² <i>x</i></td><td>sec <i>x</i> tan <i>x</i></td><td>−csc <i>x</i> cot <i>x</i></td></tr>
      </table>
      <p>Fungsi berawalan “ko-” bertanda minus.</p>
      <p>Pada gambar, tan <i>x</i> naik di antara asimtotnya di ±π/2 dan tidak pernah mendatar: kemiringannya sec² <i>x</i> (biru) tidak pernah kurang dari 1, dan hanya bernilai 1 di <i>x</i> = 0. Di <i>x</i> = π/4 kemiringannya sec²(π/4) = ${f(M.sec2(Math.PI / 4), 0)}.</p>
      <p><b>Contoh.</b> Di <i>x</i> = π/3, (sec <i>x</i>)′ = sec(π/3) tan(π/3) = 2√3 ≈ ${f(Math.tan(Math.PI / 3) / Math.cos(Math.PI / 3), 3)}.</p>`,
    cam: { target: [ST.tan, 0.75, 0], az: -6, el: 3, dist: 25.5 }, lit: 'sec2', look: {}, scene: 'tan',
    fig: "tan x dan gradiennya sec² x",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const F = (x, n = 3) => f(x, n);
const failFacts = k => s => {
  const h = M.diffH(s.c), fn = M.FAILS.find(x => x.key === k).f;
  return [['h', F(h)], ["gradien sekan kiri", F(M.leftSlope(fn, h), 2)], ["gradien sekan kanan", F(M.rightSlope(fn, h), 2)]];
};
export const PLATES = {
  fcurve: { text: "f(x) = x³/3 − x naik, berbalik di x = −1, turun, berbalik di x = 1, lalu naik lagi.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f(x)', F(M.g(x))]]; } },
  ftangent: { text: "Garis singgung menyentuh kurva di satu titik dan memiliki kemiringan kurva di sana. Kemiringannya adalah turunan di x tersebut.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ["gradien f′(x) = x² − 1", F(M.dg(x))], ["jadi f", Math.abs(M.dg(x)) < 0.02 ? 'turning' : M.dg(x) > 0 ? 'increasing' : 'decreasing']]; } },
  fderiv: { text: "Turunan sebagai fungsi: tingginya di setiap x adalah kemiringan f di x itu. Nilainya nol di x = ±1, tempat f berbalik, dan negatif di antaranya, tempat f turun.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f′(x)', F(M.dg(x))]]; } },
  sgraph: { text: "Posisi kereta, s(t) = t² meter. Lebih curam berarti lebih cepat. P menandai t = 1 s.", facts: () => [['P', '(1, 1)'], ['s′(t)', '2t'], ['s′(1)', "2 m/s"]] },
  secant: { text: "Garis sekan menghubungkan P ke Q, h detik kemudian. Kemiringannya adalah kecepatan rata-rata pada selang itu, 2 + h. Saat h mengecil, garis ini berputar menjadi garis singgung.", facts: s => { const h = M.secH(s.c); return [['h', `${F(h)} s`], ["Δs", `${F(M.s(1 + h) - M.s(1))} m`], ["gradien Δs/h", `${F(M.secSlope(h))} m/s`]]; } },
  stangent: { text: "Garis singgung di P: limit dari garis-garis sekan. Kemiringannya, 2 m/s, adalah kecepatan kereta pada saat t = 1 s.", facts: () => [['slope', "2.000 m/s"], ['line', "s = 1 + 2(t − 1)"]] },
  formula: { text: "Tabel ini berasal dari T = 22 + 68e^(−t/10), pendinginan Newton menuju ruangan bersuhu 22 °C. Hanya dengan tabel, kurva ini tidak diketahui.", facts: () => [["T′(7) tepat", `${F(M.dT(M.COOL.at))} °C/min`]] },
  data: { text: "Lima pembacaan. Di antaranya tidak ada yang diukur, sehingga kemiringan hanya dapat diperkirakan.", facts: () => M.TABLE.map(([x, y]) => [`T(${x})`, `${y.toFixed(1)} °C`]) },
  chord: { text: "Garis sekan yang melintasi pembacaan di t = 5 dan t = 9, yang terdekat di kedua sisi 7. Kemiringannya adalah perkiraan T′(7).", facts: () => [['slope', `(${M.Tread(9).toFixed(1)} − ${M.Tread(5).toFixed(1)})/4`], ["T′(7) ≈", `${f(M.ESTIMATE)} °C/min`]] },
  symm: { text: "Garis sekan yang berpusat di t = 7, dari 7 − h sampai 7 + h. Pada h = 2 ia adalah sekan dari tabel; saat h mengecil ia menjadi garis singgung.", facts: s => { const h = M.coolH(s.c); return [['h', `${F(h)} min`], ["[T(7+h) − T(7−h)]/2h", `${F(M.symDiff(M.T, M.COOL.at, h))} °C/min`], ['T′(7)', `${F(M.dT(M.COOL.at))} °C/min`]]; } },
  corner: { text: "y = |x|. Kontinu, tetapi kemiringannya −1 di kiri dan 1 di kanan. Garis-garis sekan tidak pernah sepakat, sehingga tidak ada turunan di 0.", facts: failFacts('corner') },
  cusp: { text: "y = x^(2/3). Kontinu; kedua sisi datang secara vertikal dari arah berlawanan, kemiringan → −∞ dan +∞.", facts: failFacts('cusp') },
  vert: { text: "y = x^(1/3). Kontinu; kedua sekan menjadi vertikal. Garis singgung ada tetapi kemiringannya tak hingga, sehingga f′(0) tidak ada.", facts: failFacts('vert') },
  jump: { text: "Sebuah lompatan: f(0) = 0, tetapi tepat di kiri 0 grafik mendekati 1. Tidak kontinu, sehingga tidak terdiferensialkan; sekan-sekan kiri membesar tanpa batas.", facts: failFacts('jump') },
  cube: { text: "Sebuah kubus bersisi x = 2: volume x³ = 8.", facts: () => [['x', '2'], ['x³', '8']] },
  slabs: { text: "Tiga lempengan, masing-masing x kali x kali Δx: bersama-sama 3x²Δx, bagian volume baru yang sebanding dengan Δx. Bagi dengan Δx: 3x².", facts: s => { const dx = M.cubeDx(s.c); return [["Δx", F(dx)], ['3x²Δx', F(3 * 4 * dx)], ['ΔV/Δx', F(M.cubeRate(dx))], ['3x²', `${M.cubeSlope}`]]; } },
  rods: { text: "Tiga batang, masing-masing x kali Δx kali Δx. Setelah dibagi Δx, masih ada Δx, sehingga lenyap dalam limit.", facts: s => { const dx = M.cubeDx(s.c); return [['3x(Δx)²', F(3 * 2 * dx * dx, 4)], ["÷ Δx", F(6 * dx, 4)]]; } },
  corner3: { text: "Kubus sudut, Δx di setiap sisi: (Δx)³. Setelah dibagi Δx menjadi (Δx)², lenyap dalam limit.", facts: s => { const dx = M.cubeDx(s.c); return [['(Δx)³', F(dx ** 3, 4)]]; } },
  u: { text: "u(x) = x²/2: gradien x.", facts: s => { const x = M.sumX(s.c); return [['x', F(x)], ['u′(x)', F(M.du(x))]]; } },
  v: { text: "v(x) = 3 − x: garis dengan kemiringan −1 di mana-mana. Angka 3 menentukan tingginya, bukan kemiringannya.", facts: () => [['v′(x)', '−1']] },
  uv: { text: "u + v = x²/2 − x + 3. Di setiap x, kemiringan garis singgungnya adalah jumlah kedua kemiringan lainnya.", facts: s => { const x = M.sumX(s.c); return [['u′', F(M.du(x))], ['v′', F(M.dv(x))], ["(u + v)′", F(M.du(x) + M.dv(x))]]; } },
  sin: { text: "Garis singgung pada y = sin x. Kemiringannya adalah cos x.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["sin x", F(Math.sin(x))], ['slope', F(Math.cos(x))]]; } },
  cos: { text: "Tinggi titik biru adalah kemiringan sin x pada x yang sama. Lintasannya adalah y = cos x.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["cos x", F(Math.cos(x))]]; } },
  exp: { text: "y = eˣ: kemiringan di setiap titik sama dengan tingginya. Garis tegak abu-abu adalah tingginya; garis singgung merah memiliki kemiringan itu.", facts: s => { const a = M.expA(s.c); return [['x', F(a)], ['eˣ', F(Math.exp(a))], ['slope', F(Math.exp(a))]]; } },
  ln: { text: "y = ln x adalah pencerminan y = eˣ terhadap y = x, yang mengubah setiap kemiringan m menjadi 1/m. Jadi kemiringan ln x di x adalah 1/x.", facts: s => { const a = M.expA(s.c), x = Math.exp(a); return [['x', F(x)], ["ln x", F(a)], ["gradien 1/x", F(1 / x)]]; } },
  area: { text: `Persegi panjang dengan sisi f(2) = ${M.PROD.f} dan g(2) = ${M.PROD.g}: luasnya adalah hasil kali f·g = ${M.PROD.f * M.PROD.g}.`, facts: () => [['f·g', `${M.PROD.f * M.PROD.g}`]] },
  stripG: { text: "f tetap, g bertambah sebesar Δg = g′Δx: sebuah jalur f·Δg. Per Δx: f·g′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['f·Δg', F(M.PROD.f * M.PROD.dg * dx)], ['f·g′', `${M.PROD.f * M.PROD.dg}`]]; } },
  stripF: { text: "g tetap, f bertambah sebesar Δf = f′Δx: sebuah jalur g·Δf. Per Δx: g·f′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['g·Δf', F(M.PROD.g * M.PROD.df * dx)], ['g·f′', `${M.PROD.g * M.PROD.df}`]]; } },
  cornerFG: { text: "Sudutnya Δf·Δg = f′g′(Δx)². Setelah dibagi Δx, masih ada Δx, sehingga lenyap dalam limit.", facts: s => { const dx = M.prodDx(s.c); return [['Δf·Δg', F(M.PROD.df * M.PROD.dg * dx * dx, 4)], ['ΔA/Δx', F(M.prodRate(dx))], ['limit', `${M.PROD_RATE}`]]; } },
  quot: { text: "q = (3x + 1)/(x² + 1), beserta garis singgungnya.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q(x)', F(M.q(x))], ['q′(x)', F(M.dq(x))]]; } },
  dquot: { text: "q′ menurut aturan hasil bagi. Positif saat q naik, nol di puncak dan lembahnya, negatif saat q turun.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q′(x)', F(M.dq(x))]]; } },
  tan: { text: "y = tan x = sin x / cos x, tidak terdefinisi di tempat cos x = 0. Selalu naik di antara asimtot-asimtotnya.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["tan x", F(Math.tan(x))], ['slope', F(M.sec2(x))]]; } },
  sec2: { text: "sec² x = 1/cos² x, kemiringan tan x. Tidak pernah kurang dari 1.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["sec² x", F(M.sec2(x))]]; } },
};
