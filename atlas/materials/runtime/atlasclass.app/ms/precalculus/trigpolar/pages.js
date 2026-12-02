// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const p = M.piStr;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { PI } = M, W = M.WHEEL, R2 = M.RAD.R, X2 = M.RAD.EX;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Fungsi trigonometri dan kutub", sub: "berpusing, dan berpusing lagi",
    body: `
      <p class="lede">Satu titik bergerak mengelilingi bulatan. Ketinggiannya naik, turun, dan naik semula, berulang selama-lamanya. Fungsi yang menerangkan ketinggian dan lebar itu ialah <b>sinus</b> dan <b>kosinus</b>, dan segala-galanya dalam bab ini berkembang daripadanya.</p>
      <p>Rajah memutarkan satu titik mengelilingi <b>bulatan unit</b> (jejari 1). Ketinggiannya, dibawa merentas ke kanan, melukis graf ${tex.inline(String.raw`y = \sin\theta`)} melawan sudut θ: naik ke 1 pada suku pusingan, kembali ke 0 pada separuh pusingan, turun ke −1, dan kembali ke permulaan selepas satu pusingan penuh, θ = 2π.</p>
      <p>Bab ini membina fungsi trigonometri daripada bulatan (3.1–3.4), membentuknya menjadi <b>sinusoid</b> yang memodelkan air pasang surut, roda dan musim (3.5–3.7), menambah tangen, songsang dan salingan (3.8–3.11), serta identiti yang menghubungkannya (3.12). Ia berakhir dengan <b>koordinat kutub</b>, tempat satu titik dinamakan melalui jarak dan sudutnya, dan lengkung yang dilukisnya (3.13–3.15).</p>
      <p>Ini ialah Unit 3 AP Precalculus, kira-kira 30–35% daripada peperiksaan.</p>`,
    cam: cam('open', 21, { az: -8, el: 5 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Bulatan unit dan lengkung sinus",
  },
  {
    kicker: '3.1', title: "Fenomena berkala", sub: "corak yang sama, berulang-ulang",
    body: `
      <p class="lede">Satu fungsi bersifat <b>berkala</b> jika outputnya berulang pada selang yang tetap: wujud nombor positif <i>k</i> dengan <i>f</i>(<i>x</i> + <i>k</i>) = <i>f</i>(<i>x</i>) untuk setiap <i>x</i>. <i>k</i> terkecil sedemikian ialah <b>tempoh</b>.</p>
      <p>Air pasang surut, jam siang, degupan jantung dan roda yang berputar semuanya berkala. Satu tempoh graf, satu <b>kitaran</b>, menentukan keseluruhan fungsi: setiap kitaran lain ialah salinan yang dianjak sebanyak gandaan tempoh.</p>
      <p>Rajah melakarkan graf ${tex.inline(String.raw`g(x) = 2\sin\left(\tfrac{\pi x}{2}\right) + \sin(\pi x)`)}, dengan tempoh ${M.PER.P}. Bahagian merah ialah satu kitaran; dua titik merah, berjarak ${M.PER.P}, sentiasa berada pada ketinggian yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} g(x + ${M.PER.P}) = g(x) \\ g(13) = g(9) = g(5) = g(1) = ${g(M.g1(1))} \end{gathered}`)}</div>
      <p>Apa sahaja yang berlaku dalam satu kitaran berlaku dalam setiap kitaran. <i>g</i> mencapai maksimumnya ${g(M.G1MAX)} pada <i>x</i> = 2/3, jadi juga pada 2/3 + 4<i>k</i> untuk setiap integer <i>k</i>. Selang tempat ia menokok atau menyusut, dan tempat ia cekung ke atas atau ke bawah, berulang dengan cara yang sama. Begitu juga kadar perubahan purata: pada sebarang selang satu tempoh penuh ia ialah 0, kerana fungsi itu berakhir di tempat ia bermula.</p>`,
    cam: cam('per', 19, { az: -8 }), lit: 'perCycle', look: {}, scene: 'per',
    fig: "Satu kitaran, berulang",
  },
  {
    kicker: '3.2', title: "Sinus, kosinus, dan tangen", sub: "satu sudut, diukur dalam jejari",
    body: `
      <p class="lede">Satu sudut dalam <b>kedudukan piawai</b> bermula pada paksi-<i>x</i> positif dan berputar lawan arah jam (ikut arah jam untuk sudut negatif) ke <b>sinar sisi</b>nya. Saiznya dalam <b>radian</b> ialah lengkok yang dipotongnya, diukur dalam jejari.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{s}{r}, \qquad 2\pi \text{ rad} = 360^\circ`)}</div>
      <p>Pada bulatan unit, panjang lengkok biru ialah θ itu sendiri; pada bulatan berjejari ${R2}, lengkok merah ialah ${R2} kali ganda lebih panjang. Untuk <b>θ = ${X2}</b> radian, lengkok merah ialah ${g(M.arc(R2, X2))}, dan ${X2} rad = ${X2} · 180°/π ≈ ${f(M.deg(X2), 2)}°.</p>
      <p>Di tempat sinar sisi bertemu bulatan berjejari <i>r</i>, pada titik (<i>x</i>, <i>y</i>), ketiga-tiga nisbah tidak bergantung pada <i>r</i>, kerana segi tiga itu serupa:</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{y}{r}, \quad \cos\theta = \frac{x}{r}, \quad \tan\theta = \frac{y}{x}`)}</div>
      <p>Pada θ = ${X2} dengan jejari ${R2}, titiknya ialah (${f(R2 * Math.cos(X2), 3)}, ${f(R2 * Math.sin(X2), 3)}), jadi sin ${X2} = ${f(R2 * Math.sin(X2), 3)}/${R2} = ${f(Math.sin(X2), 3)} dan cos ${X2} = ${f(Math.cos(X2), 3)}. Pada bulatan unit, <i>r</i> = 1 dan titiknya hanyalah (cos θ, sin θ). Tangen ialah kecerunan sinar sisi.</p>
      <p>Sudut yang berbeza dengan bilangan pusingan penuh, θ dan θ + 2π<i>k</i>, berkongsi sinar sisi, jadi ia mempunyai sinus, kosinus dan tangen yang sama.</p>`,
    cam: cam('rad', 14.5, { az: 6 }), lit: 'radArc', look: {}, scene: 'rad',
    fig: "Satu sudut sebagai lengkok, dalam jejari",
  },
  {
    kicker: '3.3', title: "Nilai fungsi sinus dan kosinus", sub: "sudut istimewa, dan tandanya",
    body: `
      <p class="lede">Bagi beberapa sudut, nilai tepat datang daripada dua segi tiga: segi tiga 45°–45°–90° (sisi 1, 1, √2) dan segi tiga 30°–60°–90° (sisi 1, √3, 2), dilukis dengan hipotenus 1 di dalam bulatan unit.</p>
      ${rows(['θ', '0', 'π/6', 'π/4', 'π/3', 'π/2'], [["sin θ", '0', '1/2', '√2/2', '√3/2', '1'], ["cos θ", '1', '√3/2', '√2/2', '1/2', '0'], ["tan θ", '0', '√3/3', '1', '√3', 'undefined']])}
      <p>Setiap sudut istimewa yang lain menggunakan semula nombor ini. <b>Sudut rujukan</b>nya ialah sudut tirus antara sinar sisinya dan paksi-<i>x</i>; nilainya mempunyai saiz sudut itu, dan tanda koordinat titik dalam sukuannya.</p>
      <p><b>Contoh.</b> θ = ${p(M.VAL_EX)} berakhir dalam sukuan II, dengan sudut rujukan ${p(M.refAngle(M.VAL_EX))}. Di situ <i>x</i> &lt; 0 dan <i>y</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{2}, \quad \sin\tfrac{5\pi}{6} = \tfrac12 \\ \tan\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{3} \end{gathered}`)}</div>
      <p>Tanda mengikut sukuan: dalam I ketiga-tiganya positif; dalam II hanya sinus; dalam III hanya tangen; dalam IV hanya kosinus. Dan kerana titik itu berada pada bulatan unit, setiap sudut mempunyai ${tex.inline(String.raw`\cos^2\theta + \sin^2\theta = 1`)}, jadi kedua-dua nilai berada dalam [−1, 1].</p>`,
    cam: cam('val', 14, { az: -6 }), lit: 'valLegs', look: {}, scene: 'val',
    fig: "Titik istimewa bulatan unit",
  },
  {
    kicker: '3.4', title: "Graf fungsi sinus dan kosinus", sub: "bulatan, dibentangkan",
    body: `
      <p class="lede">Apabila θ bertambah, titik pada bulatan unit berputar berulang-ulang. Koordinat-<i>y</i>nya, digrafkan melawan θ, ialah lengkung sinus; koordinat-<i>x</i>nya ialah lengkung kosinus.</p>
      <p>Kedua-dua fungsi menerima setiap input nyata dan memberi output dalam [−1, 1]. Kedua-duanya bertempoh 2π. Ia berbeza pada tempat satu kitaran bermula:</p>
      ${rows(["<i>x</i>", '0', 'π/2', 'π', '3π/2', '2π'], [["sin <i>x</i>", '0', '1', '0', '−1', '0'], ["cos <i>x</i>", '1', '0', '−1', '0', '1']])}
      <p>Baca hirisan rajah pada sebarang <i>x</i>: titik merah ialah sin <i>x</i>, titik biru cos <i>x</i>. Apabila satu berada pada maksimum atau minimum, yang lain ialah 0.</p>
      <ul class="rules">
        <li><b>Sinus ialah ganjil</b>: sin(−<i>x</i>) = −sin <i>x</i>, graf simetri pada asalan.</li>
        <li><b>Kosinus ialah genap</b>: cos(−<i>x</i>) = cos <i>x</i>, graf simetri pada paksi-<i>y</i>.</li>
        <li>Sinus menokok pada (−π/2, π/2), semasa titik mendaki sisi kanan bulatan, dan menyusut pada (π/2, 3π/2); kosinus menyusut pada (0, π) dan menokok pada (π, 2π).</li>
      </ul>
      <p>Setiap satu berkala: sifar sinus pada <i>k</i>π, maksimumnya pada π/2 + 2<i>k</i>π; sifar kosinus pada π/2 + <i>k</i>π, maksimumnya pada 2<i>k</i>π.</p>`,
    cam: cam('graph', 19, { az: 6 }), lit: 'gSlice', look: {}, scene: 'graph',
    fig: "sin x dan cos x, bersebelahan",
  },
  {
    kicker: '3.5', title: "Fungsi sinusoid", sub: "amplitud, garis tengah, tempoh",
    body: `
      <p class="lede">Satu <b>fungsi sinusoid</b> ialah sebarang penjelmaan sinus. Kosinus ialah salah satunya: ia ialah sinus yang dianjak π/2 ke kiri, ${tex.inline(String.raw`\cos\theta = \sin\left(\theta + \tfrac{\pi}{2}\right)`)}.</p>
      <p>Setiap sinusoid berayun antara maksimum dan minimum. Cirinya:</p>
      <ul class="rules">
        <li><b>Garis tengah</b>: garis mengufuk di pertengahan, ${tex.inline(String.raw`y = \tfrac{\max + \min}{2}`)}.</li>
        <li><b>Amplitud</b>: jarak dari garis tengah ke maksimum, ${tex.inline(String.raw`\tfrac{\max - \min}{2}`)}.</li>
        <li><b>Tempoh</b>: panjang satu kitaran; <b>frekuensi</b> ialah 1/tempoh, bilangan kitaran bagi setiap unit input.</li>
      </ul>
      <p><b>Contoh.</b> Sinusoid dalam rajah mempunyai maksimum ${M.SIN5.max} dan minimum ${M.SIN5.min}, dan berulang setiap ${M.SIN5.P}. Jadi garis tengahnya ialah <i>y</i> = (${M.SIN5.max} + ${M.SIN5.min})/2 = ${M.SIN5.D}, amplitudnya (${M.SIN5.max} − ${M.SIN5.min})/2 = ${M.SIN5.A}, frekuensinya 1/${M.SIN5.P}, dan</p>
      <div class="eq">${tex(String.raw`y = ${M.SIN5.A}\sin\left(\tfrac{2\pi}{${M.SIN5.P}}x\right) + ${M.SIN5.D} = ${M.SIN5.A}\sin\tfrac{\pi x}{3} + ${M.SIN5.D}`)}</div>
      <p>Ikuti garis tangen merah. Di atas garis tengah graf cekung ke bawah; di bawahnya, cekung ke atas. Ia menukar kecekungan, pada <b>titik lengkok balas</b>, setiap kali ia menyilang garis tengah, yang juga tempat ia paling curam.</p>`,
    cam: cam('sinu', 19, { az: -6 }), lit: 'sTan', look: {}, scene: 'sinu',
    fig: "Garis tengah, amplitud dan tempoh sinusoid",
  },
  {
    kicker: '3.6', title: "Penjelmaan fungsi sinusoid", sub: "empat nombor membentuk setiap gelombang",
    body: `
      <p class="lede">Setiap sinusoid boleh ditulis ${tex.inline(String.raw`f(x) = a\sin\big(b(x - h)\big) + d`)} (atau yang sama dengan kosinus). Setiap nombor melakukan satu tugas:</p>
      <ul class="rules">
        <li><b>|<i>a</i>|</b> ialah amplitud, regangan mencancang; <i>a</i> &lt; 0 juga memantulkan graf pada garis tengahnya.</li>
        <li><b><i>b</i></b> ialah mampatan mengufuk: tempohnya menjadi ${tex.inline(String.raw`\tfrac{2\pi}{|b|}`)}.</li>
        <li><b><i>h</i></b> ialah anjakan fasa: kitaran yang bermula pada 0 bermula pada <i>x</i> = <i>h</i>.</li>
        <li><b><i>d</i></b> ialah anjakan mencancang: garis tengahnya ialah <i>y</i> = <i>d</i>.</li>
      </ul>
      <p>CED menulis perkara yang sama sebagai ${tex.inline(String.raw`a\sin\big(b(\theta + c)\big) + d`)}, dengan <i>c</i> = −<i>h</i>. Rajah menukarkan ${tex.inline(String.raw`\sin x`)} kelabu kepada lengkung merah satu nombor demi satu:</p>
      <div class="eq">${tex(String.raw`f(x) = ${M.EX6.a}\sin\Big(${M.EX6.b}\big(x - \tfrac{\pi}{4}\big)\Big) + ${M.EX6.d}`)}</div>
      <p>Amplitud ${M.EX6.a}, tempoh 2π/${M.EX6.b} = ${p(2 * PI / M.EX6.b)}, anjakan fasa ${p(M.EX6.c)} ke kanan, garis tengah <i>y</i> = ${M.EX6.d}. Jadi julatnya ialah [${M.EX6.d - M.EX6.a}, ${M.EX6.d + M.EX6.a}], satu kitaran bermula pada (${p(M.EX6.c)}, ${M.EX6.d}), dan maksimum pertama ialah suku tempoh kemudian, pada <i>x</i> = ${p(M.EX6.c + PI / M.EX6.b / 2)}: <i>f</i>(${p(M.EX6.c + PI / M.EX6.b / 2)}) = ${g(M.f6(M.EX6, M.EX6.c + PI / M.EX6.b / 2))}.</p>
      <p>Berhati-hati dengan susunan di dalam: ${tex.inline(String.raw`\sin(2x - \tfrac{\pi}{2})`)} = ${tex.inline(String.raw`\sin\big(2(x - \tfrac{\pi}{4})\big)`)} menganjak sebanyak π/4, bukan π/2. Faktorkan <i>b</i> dahulu.</p>`,
    cam: cam('trans', 18, { az: 6 }), lit: 'tCurve', look: {}, scene: 'trans',
    fig: "sin x, diregang, dimampat, digelongsorkan dan diangkat",
  },
  {
    kicker: '3.7', title: "Konteks sinusoid dan pemodelan data", sub: "sebuah roda, ditulis sebagai fungsi",
    body: `
      <p class="lede">Apa sahaja yang berulang dengan lancar boleh dimodelkan oleh sinusoid. Baca maksimum, minimum, tempoh dan tempat satu kitaran bermula, dan keempat-empat nombor itu menyusul.</p>
      <p><b>Contoh.</b> Roda Ferris berjejari ${W.R} m mempunyai pusat ${W.C} m di atas tanah dan berputar sekali setiap ${W.P} minit. Seorang penunggang menaikinya di bahagian bawah pada <i>t</i> = 0.</p>
      <ul class="rules">
        <li>Terendah ${W.C - W.R} m, tertinggi ${W.C + W.R} m: garis tengah ${W.C}, amplitud ${W.R}.</li>
        <li>Tempoh ${W.P} min, jadi <i>b</i> = 2π/${W.P} = ${p(2 * PI / W.P)}.</li>
        <li>Perjalanan bermula pada minimum, bentuk −cos, jadi tiada anjakan fasa diperlukan.</li>
      </ul>
      <div class="eq">${tex(String.raw`h(t) = ${W.C} - ${W.R}\cos\left(\tfrac{2\pi t}{${W.P}}\right)`)}</div>
      <p>Selepas ${W.EX} minit, <i>h</i>(${W.EX}) = ${W.C} − ${W.R} cos(3π/4) ≈ ${f(M.h7(W.EX), 2)} m. Penunggang itu berada di atas ${W.LEVEL} m semasa ${tex.inline(String.raw`\cos\left(\tfrac{2\pi t}{8}\right) < -\tfrac12`)}, dari <i>t</i> = ${g(M.ABOVE7[0])} hingga ${g(M.ABOVE7[1])} min: ${g(M.ABOVE7[1] - M.ABOVE7[0])} minit bagi setiap pusingan.</p>
      <p>Daripada <b>data</b>, baca nombor yang sama daripada jadual: separuh sela antara nilai tertinggi dan terendah ialah amplitud, puratanya garis tengah, masa antara dua puncak ialah tempoh. Regresi sinusoid pada kalkulator memadankannya dengan kuasa dua terkecil.</p>`,
    cam: cam('model', 22, { dx: 0, az: -5 }), lit: 'rider', look: {}, scene: 'model',
    fig: "Ketinggian penunggang, melawan masa",
  },
  {
    kicker: '3.8', title: "Fungsi tangen", sub: "kecerunan yang menuju infiniti",
    body: `
      <p class="lede">${tex.inline(String.raw`\tan\theta = \dfrac{\sin\theta}{\cos\theta}`)} ialah kecerunan sinar sisi. Panjangkan sinar itu sehingga ia bertemu garis mencancang <i>x</i> = 1: ia bertemu pada ketinggian tan θ.</p>
      <p>Apabila θ menghampiri π/2, sinar itu tegak, titik pertemuan mendaki tanpa batas, dan graf mempunyai <b>asimptot mencancang</b>. Di mana-mana cos θ = 0, pada θ = π/2 + <i>k</i>π, tangen tidak tertakrif.</p>
      <ul class="rules">
        <li>Tempoh π, bukan 2π: θ dan θ + π terletak pada satu garis melalui asalan, jadi ia mempunyai kecerunan yang sama.</li>
        <li>Sifar pada <i>k</i>π, tempat sin θ = 0; julat semua nombor nyata.</li>
        <li>Menokok pada setiap selang antara asimptot; ganjil, seperti sinus.</li>
      </ul>
      <p><b>Contoh.</b> ${tex.inline(String.raw`\tan\tfrac{\pi}{3} = \dfrac{\sqrt3/2}{1/2} = \sqrt3 \approx`)} ${f(Math.tan(M.TAN_EX), 3)}.</p>
      <p>Tangen menjelma seperti sinus: ${tex.inline(String.raw`f(x) = a\tan\big(b(x - h)\big) + d`)} bertempoh ${tex.inline(String.raw`\tfrac{\pi}{|b|}`)}. Jadi ${tex.inline(String.raw`y = 2\tan(3x)`)} bertempoh π/3 dan mempunyai asimptot pada <i>x</i> = π/6 + <i>k</i>π/3.</p>`,
    cam: cam('tan', 21, { az: -6 }), lit: 'tanRay', look: {}, scene: 'tan',
    fig: "Sinar bertemu x = 1 pada tan θ",
  },
  {
    kicker: '3.9', title: "Fungsi trigonometri songsang", sub: "daripada nilai kembali kepada sudut",
    body: `
      <p class="lede">Sinus mengambil setiap nilai dalam [−1, 1] berkali-kali tanpa had, jadi ia tidak mempunyai songsang seadanya. Kekalkan satu bahagian yang mengambil setiap nilai sekali, dan bahagian itu boleh dibalikkan.</p>
      ${rows(['', "domain terhad", 'inverse', "domainnya", "julatnya"], [['sin', "[−π/2, π/2]", 'arcsin', '[−1, 1]', "[−π/2, π/2]"], ['cos', "[0, π]", 'arccos', '[−1, 1]', "[0, π]"], ['tan', "(−π/2, π/2)", 'arctan', "semua nombor nyata", "(−π/2, π/2)"]])}
      <p>${tex.inline(String.raw`\arcsin x`)} (juga ${tex.inline(String.raw`\sin^{-1}x`)}) ialah sudut dalam [−π/2, π/2] yang sinusnya <i>x</i>. Grafnya ialah bahagian sinus yang dikekalkan dan dipantulkan merentasi <i>y</i> = <i>x</i>: dalam rajah, setiap titik hitam (θ, sin θ) mempunyai kembar merah (sin θ, θ).</p>
      <p><b>Contoh.</b></p>
      <div class="eq">${tex(String.raw`\begin{gathered} \arcsin\tfrac12 = \tfrac{\pi}{6}, \quad \arccos\left(-\tfrac12\right) = \tfrac{2\pi}{3} \\ \arctan 1 = \tfrac{\pi}{4} \end{gathered}`)}</div>
      <p>Songsang hanya membuat asal julatnya sendiri: ${tex.inline(String.raw`\sin(\arcsin x) = x`)} untuk setiap <i>x</i> dalam [−1, 1], tetapi ${tex.inline(String.raw`\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \arcsin\tfrac12 = \tfrac{\pi}{6}`)}, bukan 5π/6.</p>`,
    cam: cam('inv', 13.5, { az: 6 }), lit: 'iPair', look: {}, scene: 'inv',
    fig: "arcsin sebagai bahagian sinus yang dipantulkan",
  },
  {
    kicker: '3.10', title: "Persamaan dan ketaksamaan trigonometri", sub: "setiap sudut yang sesuai",
    body: `
      <p class="lede">Persamaan seperti sin <i>x</i> = <i>k</i> bertanya di mana lengkung menyilang aras <i>y</i> = <i>k</i>. Pada satu tempoh biasanya terdapat dua jawapan; pada semua nombor nyata, bilangan tak terhingga.</p>
      <p><b>Contoh.</b> Selesaikan ${tex.inline(String.raw`2\sin x - 1 = 0`)} pada [0, 2π). Maka sin <i>x</i> = ${M.EQ.EX}. Songsang memberi satu jawapan, arcsin ${M.EQ.EX} = ${p(Math.asin(M.EQ.EX))}; simetri bulatan memberi jawapan yang lain, π − π/6:</p>
      <div class="eq">${tex(String.raw`x = \tfrac{\pi}{6} \quad\text{or}\quad x = \tfrac{5\pi}{6}`)}</div>
      <p>Pada semua nombor nyata, dengan menambah pusingan penuh: ${tex.inline(String.raw`x = \tfrac{\pi}{6} + 2\pi k`)} atau ${tex.inline(String.raw`x = \tfrac{5\pi}{6} + 2\pi k`)} untuk setiap integer <i>k</i>.</p>
      <p><b>Ketaksamaan</b> bertanya di mana lengkung berada di atas atau di bawah aras. Antara dua persilangan, sinus berada di atas ${M.EQ.EX}, jadi pada [0, 2π)</p>
      <div class="eq">${tex(String.raw`\sin x \ge \tfrac12 \iff \tfrac{\pi}{6} \le x \le \tfrac{5\pi}{6}`)}</div>
      <p>Dalam rajah, aras itu bergerak; titik merah ialah penyelesaian sin <i>x</i> = <i>k</i>, palang biru ialah penyelesaian sin <i>x</i> ≥ <i>k</i>.</p>
      <p>Persamaan kuadratik dalam sinus difaktorkan seperti kuadratik biasa: ${tex.inline(String.raw`2\sin^2 x - \sin x - 1 = (2\sin x + 1)(\sin x - 1) = 0`)}, jadi sin <i>x</i> = 1 (<i>x</i> = π/2) atau sin <i>x</i> = −1/2 (<i>x</i> = 7π/6, 11π/6): tiga penyelesaian dalam [0, 2π).</p>`,
    cam: cam('eqn', 17.5, { az: -6 }), lit: 'eLevel', look: {}, scene: 'eqn',
    fig: "sin x = k, dan sin x ≥ k",
  },
  {
    kicker: '3.11', title: "Fungsi sekan, kosekan, dan kotangen", sub: "satu per setiap satunya",
    body: `
      <p class="lede">Salingan bagi ketiga-tiga fungsi melengkapkan set itu:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta} \\ \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{1}{\tan\theta} \end{gathered}`)}</div>
      <p>Salingan tidak tertakrif di mana yang asal ialah 0, dan besar di mana yang asal kecil. Jadi sekan mempunyai asimptot mencancang di mana-mana cos θ = 0, dan di mana cos θ = ±1 kedua-dua graf bersentuhan. Oleh sebab |cos θ| ≤ 1, |sec θ| ≥ 1: sekan tidak pernah mengambil nilai yang tegas antara −1 dan 1.</p>
      ${rows(['', "tidak tertakrif pada", 'range', 'period'], [['sec', "π/2 + <i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['csc', "<i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['cot', "<i>k</i>π", "semua nombor nyata", 'π']])}
      <p><b>Contoh.</b> ${tex.inline(String.raw`\sec\tfrac{\pi}{3} = \dfrac{1}{1/2} = 2`)}, ${tex.inline(String.raw`\csc\tfrac{\pi}{6} = 2`)}, ${tex.inline(String.raw`\cot\tfrac{\pi}{4} = 1`)}. Dan ${tex.inline(String.raw`\sec\theta = 2`)} mempunyai penyelesaian yang sama seperti cos θ = 1/2: θ = π/3 + 2π<i>k</i> atau 5π/3 + 2π<i>k</i>.</p>
      <p>Kosekan ialah sekan yang dianjak π/2, seperti sinus ialah kosinus yang dianjak. Kotangen menyusut pada setiap selang antara asimptotnya, bertentangan dengan tangen.</p>`,
    cam: cam('recip', 18.5, { az: 6 }), lit: 'rSec', look: {}, scene: 'recip',
    fig: "sec x = 1/cos x",
  },
  {
    kicker: '3.12', title: "Perwakilan setara bagi fungsi trigonometri", sub: "identiti: fungsi yang sama, ditulis semula",
    body: `
      <p class="lede">Satu <b>identiti</b> ialah persamaan yang benar untuk setiap input yang kedua-dua sisinya tertakrif. Yang pertama datang terus daripada bulatan unit: titik (cos θ, sin θ) berada pada jarak 1 dari asalan.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sin^2\theta + \cos^2\theta = 1 \\ 1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta \end{gathered}`)}</div>
      <p>(Bahagikan yang pertama dengan cos² θ, atau sin² θ, untuk dua yang lain.) Dalam rajah, sin² <i>x</i> merah dan cos² <i>x</i> biru bertukar tempat, tetapi palang bertindan sentiasa mencapai 1.</p>
      <p><b>Identiti hasil tambah</b> dan identiti <b>sudut berganda</b> yang menyusul daripadanya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \sin(\alpha + \beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\ \cos(\alpha + \beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\ \sin 2\theta &= 2\sin\theta\cos\theta \\ \cos 2\theta &= \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1 \end{aligned}`)}</div>
      <p><b>Contoh.</b> sin θ = 3/5 dengan θ dalam sukuan II. Maka cos² θ = 1 − 9/25 = 16/25, dan kosinus negatif di situ, jadi cos θ = ${g(M.ID.c)} = −4/5. Maka sin 2θ = 2(3/5)(−4/5) = −24/25 = ${g(M.ID.s2)}, dan cos 2θ = 1 − 2(9/25) = 7/25 = ${g(M.ID.c2)}.</p>
      <p>Dan sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4 ≈ ${f(M.SIN75, 4)}. Identiti juga menulis semula persamaan menjadi yang boleh diselesaikan: ${tex.inline(String.raw`\cos 2x = \sin x`)} menjadi ${tex.inline(String.raw`1 - 2\sin^2 x = \sin x`)}, satu kuadratik dalam sin <i>x</i>.</p>`,
    cam: cam('ident', 17, { az: -6 }), lit: 'idSlice', look: {}, scene: 'ident',
    fig: "sin² x + cos² x = 1",
  },
  {
    kicker: '3.13', title: "Trigonometri dan koordinat kutub", sub: "satu jarak dan satu sudut",
    body: `
      <p class="lede">Satu titik boleh dinamakan melalui jaraknya dari asalan (<b>kutub</b>) dan sudut sinarnya: <b>koordinat kutub</b> (<i>r</i>, θ). Trigonometri dalam 3.2 menukar antara kedua-dua sistem.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta, \quad y = r\sin\theta \\ r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x} \end{gathered}`)}</div>
      <p><b>Kutub kepada segi empat tepat.</b> (3, ${p(M.POL.EX)}) ialah (3 cos ${p(M.POL.EX)}, 3 sin ${p(M.POL.EX)}) = (−3/2, 3√3/2) ≈ (${f(M.toXY(M.POL.R, M.POL.EX)[0])}, ${f(M.toXY(M.POL.R, M.POL.EX)[1], 3)}).</p>
      <p><b>Segi empat tepat kepada kutub.</b> (${M.RECT13[0]}, ${M.RECT13[1]}): <i>r</i> = √(4 + 4) = 2√2 ≈ ${f(M.toPolar(...M.RECT13)[0], 3)}; tan θ = −1, dan titik itu berada dalam sukuan II, jadi θ = ${p(M.toPolar(...M.RECT13)[1])}, bukan −π/4. Sentiasa semak sukuan.</p>
      <p>Satu titik mempunyai banyak nama: (<i>r</i>, θ + 2π<i>k</i>) ialah titik yang sama, begitu juga (−<i>r</i>, θ + π). <b><i>r</i> negatif</b> bermakna melangkah ke belakang, ke atas sinar yang bertentangan dengan θ: dalam rajah, titik biru (${M.POL.NEG}, θ) sentiasa berada di seberang kutub daripada titik merah.</p>
      <p><b>Nombor kompleks.</b> <i>a</i> + <i>bi</i> ialah titik (<i>a</i>, <i>b</i>) pada satah kompleks, jadi ia juga mempunyai bentuk kutub, ${tex.inline(String.raw`r(\cos\theta + i\sin\theta)`)}. Contohnya ${tex.inline(String.raw`1 + i\sqrt3 = 2\left(\cos\tfrac{\pi}{3} + i\sin\tfrac{\pi}{3}\right)`)}: <i>r</i> = √(1 + 3) = 2 dan θ = arctan √3 = π/3.</p>`,
    cam: cam('coord', 14.5, { az: 6 }), lit: 'cPt', look: {}, scene: 'coord',
    fig: "Titik (3, θ) dan (−2, θ)",
  },
  {
    kicker: '3.14', title: "Graf fungsi kutub", sub: "r sebagai fungsi θ",
    body: `
      <p class="lede">Fungsi kutub <i>r</i> = <i>f</i>(θ) memberi satu jarak bagi setiap sudut. Grafkannya dengan menyapu θ dan melangkah keluar <i>r</i> di sepanjang setiap sinar, atau bacalah daripada graf biasa <i>r</i> melawan θ di sebelahnya.</p>
      <p><b>Contoh.</b> ${tex.inline(String.raw`r = 3\sin 2\theta`)}:</p>
      ${rows(['θ', ...M.ROSE_TH.map(p)], [["<i>r</i>", ...M.ROSE_TH.map(th => g(M.rRose(th)))]])}
      <p>Dari θ = 0 hingga π/2, <i>r</i> bertambah daripada 0 kepada 3 (pada θ = π/4) dan mengecil semula: satu kelopak, dalam sukuan I. Dari π/2 hingga π, <i>r</i> negatif, jadi setiap titik mendarat pada sinar yang bertentangan: kelopak kedua berada dalam sukuan IV, bukan II. Empat kelopak kesemuanya, dari 0 hingga 2π.</p>
      <p>Keluarga yang perlu diketahui:</p>
      <ul class="rules">
        <li><b>Bulatan</b>: <i>r</i> = <i>a</i> (berpusat pada kutub), <i>r</i> = <i>a</i> cos θ atau <i>a</i> sin θ (melalui kutub).</li>
        <li><b>Ros</b>: <i>r</i> = <i>a</i> sin <i>n</i>θ atau <i>a</i> cos <i>n</i>θ, kelopak sepanjang |<i>a</i>|: <i>n</i> kelopak untuk <i>n</i> ganjil, 2<i>n</i> untuk <i>n</i> genap.</li>
        <li><b>Limason</b>: <i>r</i> = <i>a</i> + <i>b</i> cos θ: lekuk atau bujur apabila |<i>a</i>| &gt; |<i>b</i>|, kardioid apabila |<i>a</i>| = |<i>b</i>|, gelung dalam apabila |<i>a</i>| &lt; |<i>b</i>| (3.15).</li>
      </ul>`,
    cam: cam('rose', 22, { dy: 0.1, az: -5 }), lit: 'roseTrace', look: {}, scene: 'rose',
    fig: "Ros r = 3 sin 2θ",
  },
  {
    kicker: '3.15', title: "Kadar perubahan dalam fungsi kutub", sub: "menghampiri kutub, atau menjauhinya",
    body: `
      <p class="lede">Bagi <i>r</i> = <i>f</i>(θ), tanda <i>r</i> dan arah ia berubah menunjukkan sama ada titik bergerak menghampiri kutub atau menjauhinya.</p>
      <ul class="rules">
        <li><i>r</i> positif dan menokok, atau negatif dan menyusut: jarak |<i>r</i>| dari kutub <b>bertambah</b>.</li>
        <li><i>r</i> positif dan menyusut, atau negatif dan menokok: jarak <b>berkurang</b>.</li>
      </ul>
      <p>Anak panah merah dalam rajah menunjukkannya: menghala keluar apabila jarak bertambah, ke dalam apabila ia mengecil. Di mana <i>r</i> mempunyai maksimum relatif (positif) atau minimum relatif (negatif), titik itu berada pada jarak terjauh relatif.</p>
      <p><b>Kadar perubahan purata</b> bagi <i>r</i> pada [<i>a</i>, <i>b</i>] ialah kecerunan sekan pada graf <i>r</i>–θ, dalam unit <i>r</i> bagi setiap radian. Pada ${tex.inline(String.raw`r = 1 + 2\cos\theta`)}:</p>
      <div class="eq">${tex(String.raw`\frac{r(\pi/2) - r(0)}{\pi/2 - 0} = \frac{${M.rLim(M.PR_IV[1]).toFixed(0)} - ${M.rLim(M.PR_IV[0])}}{\pi/2} = -\frac{4}{\pi}`)}</div>
      <p>Itu kira-kira ${f(M.avgRate(M.rLim, ...M.PR_IV), 3)} bagi setiap radian. Pada [0, π/2], <i>r</i> positif dan menyusut: titik bergerak menghampiri kutub. Pada [2π/3, π], <i>r</i> jatuh daripada 0 kepada −1, kadar purata −3/π ≈ ${f(M.avgRate(M.rLim, ...M.PR_IV2), 3)}: negatif dan menyusut, jadi titik bergerak <i>menjauhi</i> kutub, melukis gelung dalam.</p>
      <p>Kadar purata juga menganggar nilai: berhampiran θ = 0, <i>r</i> berubah kira-kira −4/π bagi setiap radian pada selang itu, jadi <i>r</i>(π/4) ≈ 3 − (4/π)(π/4) = 2. (Nilai sebenar ialah 1 + √2 ≈ ${f(M.rLim(PI / 4), 3)}; kadarnya tidak malar.)</p>`,
    cam: cam('prate', 22, { dy: 0.25, az: 5 }), lit: 'lPt', look: {}, scene: 'prate',
    fig: "r = 1 + 2 cos θ: menghampiri kutub, atau menjauhinya",
  },
];

const ang = th => `${f(th)} rad`;
export const PLATES = {
  // opener
  oCircle: { text: "Bulatan unit: setiap titik padanya berada pada jarak 1 dari asalan, jadi x² + y² = 1. Lilitannya ialah 2π, jadi sudut dalam radian ialah lengkok yang dipotongnya.", facts: () => [['radius', '1'], ['circumference', '2π']] },
  oPoint: { text: "Titik pada sudut θ pada bulatan unit ialah (cos θ, sin θ). Kaki merah ialah ketinggiannya, sin θ.", facts: s => [['θ', ang(s.open)], ["cos θ", f(Math.cos(s.open), 3)], ["sin θ", f(Math.sin(s.open), 3)]] },
  oSine: { text: "Fungsi sinus: sudut masuk, ketinggian keluar. Satu pusingan penuh titik itu, 2π, ialah satu kitaran graf.", facts: () => [['period', '2π'], ['range', '[−1, 1]']] },
  oCarry: { text: "Garis kelabu membawa ketinggian titik merentas: titik merah pada graf berada di (θ, sin θ).", facts: s => [['θ', ang(s.open)], ["sin θ", f(Math.sin(s.open), 3)]] },
  // 3.1
  perCurve: { text: "g(x) = 2 sin(πx/2) + sin(πx): bukan gelombang sinus mudah, tetapi berkala. Setiap 4 unit ia berulang dengan tepat.", facts: () => [['period', `${M.PER.P}`], ['maximum', g(M.G1MAX)], ['minimum', g(-M.G1MAX)]] },
  perCycle: { text: "Satu kitaran: graf pada sebarang selang sepanjang 4. Dua titik merah berjarak 4, jadi ia sentiasa pada ketinggian yang sama.", facts: s => [['x', f(s.per)], ['g(x)', f(M.g1(s.per), 3)], ['g(x + 4)', f(M.g1(s.per + M.PER.P), 3)]] },
  perSpan: { text: "Tempoh ialah k terkecil dengan g(x + k) = g(x) untuk semua x. Di sini k = 4: anjakkan graf sebanyak 4 dan ia jatuh tepat di atas dirinya.", facts: () => [['period', `${M.PER.P}`], ["kadar purata pada satu tempoh", '0']] },
  // 3.2
  radCircles: { text: "Bulatan berjejari 1 dan 2.5 mengelilingi pusat yang sama. Satu sudut memotong lengkok yang panjangnya berbeza pada kedua-duanya, berkadar dengan jejari.", facts: () => [['radii', `1 dan ${R2}`]] },
  radRay: { text: "Sinar sisi bagi sudut itu. Di tempat ia bertemu bulatan berjejari r, titik (x, y) memberi sin θ = y/r, cos θ = x/r dan tan θ = y/x.", facts: s => [['θ', ang(s.rad)], ["(x, y)", `(${f(R2 * Math.cos(s.rad))}, ${f(R2 * Math.sin(s.rad))})`]] },
  radArc: { text: "Lengkok yang dipotong oleh sudut itu. Pada bulatan unit (biru) panjang lengkok ialah θ; pada jejari 2.5 (merah) ia ialah 2.5θ. Radian mengukur sudut dalam jejari: θ = s/r.", facts: s => [['θ', ang(s.rad)], ["dalam darjah", `${f(M.deg(s.rad), 1)}°`], ["lengkok merah", f(M.arc(R2, s.rad))]] },
  radTri: { text: "Segi tiga bersudut tegak di bawah titik: kaki |x| dan |y|, hipotenus r. Serupa untuk setiap jejari, jadi nisbahnya bergantung hanya pada θ.", facts: s => [["y/r = sin θ", f(Math.sin(s.rad), 3)], ["x/r = cos θ", f(Math.cos(s.rad), 3)]] },
  // 3.3
  valCircle: { text: "Bulatan unit. Titik padanya pada sudut θ ialah (cos θ, sin θ), sebab itulah kedua-dua nilai berada dalam [−1, 1].", facts: () => [['equation', "x² + y² = 1"]] },
  valSpecial: { text: "Enam belas sudut istimewa: gandaan π/6 dan π/4. Koordinatnya dibina daripada 1/2, √2/2 dan √3/2, dengan tanda ditentukan oleh sukuan.", facts: () => [['count', `${M.SPECIAL.length}`], ["dalam sukuan I", "π/6, π/4, π/3"]] },
  valPt: { text: "Titik pada sudut θ. Sudut rujukannya, sudut tirus yang dibuat oleh sinarnya dengan paksi-x, menentukan saiz koordinatnya.", facts: s => [['θ', ang(s.val)], ["sudut rujukan", ang(M.refAngle(s.val))]] },
  valLegs: { text: "cos θ ialah x titik itu (biru), sin θ ialah y-nya (merah). Setiap satu negatif apabila kaki menghala ke kiri atau ke bawah.", facts: s => [["cos θ", f(Math.cos(s.val), 3)], ["sin θ", f(Math.sin(s.val), 3)]] },
  // 3.4
  gSin: { text: "y = sin x: sifar pada kπ, maksimum 1 pada π/2 + 2kπ, minimum −1 pada 3π/2 + 2kπ. Ganjil: simetri pada asalan.", facts: () => [['period', '2π'], ['sin(π/2)', '1']] },
  gCos: { text: "y = cos x: lengkung sinus yang dianjak π/2 ke kiri. Maksimum 1 pada 2kπ, sifar pada π/2 + kπ. Genap: simetri pada paksi-y.", facts: () => [['period', '2π'], ["cos 0", '1']] },
  gSlice: { text: "Hirisan mencancang pada satu input: titik merah ialah sin x, titik biru cos x. Kuasa duanya sentiasa berjumlah 1.", facts: s => [['x', f(s.graph)], ["sin x", f(Math.sin(s.graph), 3)], ["cos x", f(Math.cos(s.graph), 3)]] },
  // 3.5
  sCurve: { text: "y = 3 sin(πx/3) + 4, sinusoid dengan maksimum 7, minimum 1 dan tempoh 6.", facts: () => [['max', `${M.SIN5.max}`], ['min', `${M.SIN5.min}`], ['frequency', `1/${M.SIN5.P}`]] },
  sMid: { text: "Garis tengah y = 4, di pertengahan antara 7 dan 1. Graf menyilangnya setiap separuh tempoh, pada titik lengkok balasnya, tempat ia paling curam.", facts: () => [['midline', `y = ${M.SIN5.D}`], ["titik lengkok balas", "x = 0, 3, 6, 9, 12"]] },
  sSpans: { text: "Amplitud ialah jarak dari garis tengah ke maksimum, 3; tempoh ialah panjang satu kitaran, 6.", facts: () => [['amplitude', `${M.SIN5.A}`], ['period', `${M.SIN5.P}`]] },
  sTan: { text: "Garis tangen menunggang lengkung. Di atas garis tengah ia berada di atas lengkung (cekung ke bawah); di bawah, di bawah lengkung (cekung ke atas).", facts: s => [['x', f(s.sinu)], ['y', f(M.s5(s.sinu), 3)], ['concave', M.s5(s.sinu) > M.SIN5.D + 1e-9 ? 'down' : M.s5(s.sinu) < M.SIN5.D - 1e-9 ? 'up' : 'neither']] },
  // 3.6
  tGhost: { text: "y = sin x, induk: amplitud 1, tempoh 2π, garis tengah y = 0, satu kitaran bermula pada 0.", facts: () => [["a, b, h, d", '1, 1, 0, 0']] },
  tCurve: { text: "Sinusoid yang dijelmakan. a menentukan amplitud, b tempoh 2π/b, h tempat satu kitaran bermula, d garis tengah.", facts: s => { const q = M.trans6(s.trans); return [['a', f(q.a)], ['b', f(q.b)], ['h', f(q.c)], ['d', f(q.d)], ['period', f(2 * PI / q.b)]]; } },
  tMid: { text: "Garis tengah y = d, dan titik (h, d) tempat satu kitaran bermula: pada garis tengah, menuju ke atas (untuk a > 0).", facts: s => { const q = M.trans6(s.trans); return [["(h, d)", `(${f(q.c)}, ${f(q.d)})`]]; } },
  // 3.7
  wheel: { text: "Roda berjejari 20 m, pusat 22 m di atas tanah, satu pusingan setiap 8 minit. Ketinggian penunggang ialah sinusoid terhadap masa.", facts: () => [['radius', `${W.R} m`], ['centre', `${W.C} m`], ['period', `${W.P} min`]] },
  rider: { text: "Penunggang, menaiki di bahagian bawah. Palang merah ialah ketinggian h(t), dibawa merentas ke graf.", facts: s => [['t', `${f(s.model)} min`], ['h', `${f(M.h7(s.model), 1)} m`]] },
  hCurve: { text: "h(t) = 22 − 20 cos(2πt/8): garis tengah 22, amplitud 20, tempoh 8. Tolak kosinus kerana perjalanan bermula pada minimum.", facts: () => [['h(0)', `${W.C - W.R} m`], ['h(4)', `${W.C + W.R} m`], [`h(${W.EX})`, `${f(M.h7(W.EX), 2)} m`]] },
  hKey: { text: "Titik yang menentukan model: satu minimum dan satu maksimum memberi garis tengah dan amplitud, dua minimum memberi tempoh.", facts: () => [['midline', `${W.C} m`], ['amplitude', `${W.R} m`], ['period', `${W.P} min`]] },
  // 3.8
  tanCircle: { text: "Bulatan unit dan garis mencancang x = 1, tangen kepadanya pada (1, 0): garis yang memberi tangen namanya.", facts: () => [['line', "x = 1"]] },
  tanRay: { text: "Sinar sisi, dipanjangkan untuk bertemu x = 1. Kecerunannya, dan ketinggian tempat ia bertemu garis itu, ialah tan θ = sin θ / cos θ.", facts: s => [['θ', ang(s.tan)], ["tan θ", f(Math.tan(s.tan), 3)]] },
  tanCurve: { text: "y = tan x: tempoh π, sifar pada kπ, menokok pada setiap cabang, mengambil setiap nilai nyata sekali bagi setiap cabang.", facts: () => [['period', 'π'], ['tan(π/3)', f(Math.tan(M.TAN_EX), 3)]] },
  tanAsym: { text: "Asimptot mencancang di mana cos x = 0: x = ±π/2, ±3π/2, …. Di situ sinar itu mencancang dan tidak pernah bertemu x = 1.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  // 3.9
  iSin: { text: "Sinus yang dihadkan kepada [−π/2, π/2] (hitam) mengambil setiap nilai dalam [−1, 1] tepat sekali, jadi ia mempunyai songsang. Bahagian selebihnya (kelabu) ditinggalkan.", facts: () => [['domain', "[−π/2, π/2]"], ['range', '[−1, 1]']] },
  iArc: { text: "y = arcsin x: sudut dalam [−π/2, π/2] yang sinusnya x. Bahagian sinus yang dikekalkan, dipantulkan merentasi y = x.", facts: () => [['arcsin(1/2)', p(Math.asin(M.INV_EX))], ['arcsin(1)', 'π/2']] },
  iMirror: { text: "Garis y = x. Menukar koordinat setiap titik memantulkannya merentasi garis ini: itulah yang dilakukan oleh penyongsangan fungsi pada grafnya.", facts: () => [['line', "y = x"]] },
  iPair: { text: "Satu titik (θ, sin θ) pada sinus dan kembarnya (sin θ, θ) pada arcsin, imej cermin merentasi y = x.", facts: s => [['θ', f(s.inv, 3)], ["sin θ", f(Math.sin(s.inv), 3)], ['arcsin(sin θ)', f(Math.asin(Math.sin(s.inv)), 3)]] },
  // 3.10
  eCurve: { text: "Satu tempoh sinus, [0, 2π]. Satu aras antara −1 dan 1 menyilanginya dua kali dalam tempoh itu.", facts: () => [['period', '2π']] },
  eLevel: { text: "Aras y = k, dan penyelesaian sin x = k: arcsin k dan π − arcsin k, dibawa ke dalam [0, 2π).", facts: s => { const [a, b] = M.solve10(s.eqn); return [['k', f(s.eqn, 3)], ['solutions', `${f(a, 3)}, ${f(b, 3)}`]]; } },
  eSet: { text: "Penyelesaian sin x ≥ k: input tempat lengkung berada pada atau di atas aras, ditunjukkan sebagai selang biru pada paksi-x.", facts: s => [['k', f(s.eqn, 3)], ['intervals', M.above10(s.eqn).map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(' ∪ ')]] },
  // 3.11
  rCos: { text: "y = cos x, antara −1 dan 1. Sifarnya menjadi asimptot sekan; puncak dan lembahnya, tempat kedua-duanya bersentuhan.", facts: () => [['range', '[−1, 1]']] },
  rSec: { text: "y = sec x = 1/cos x. Di mana cos x kecil, sec x besar; ia tidak pernah tegas antara −1 dan 1.", facts: () => [['sec(π/3)', g(M.sec(M.REC_EX))], ['range', "|y| ≥ 1"]] },
  rAsym: { text: "Asimptot mencancang pada x = π/2 + kπ, tempat cos x = 0 dan 1/cos x tidak tertakrif.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  rPair: { text: "Pada satu input, cos x (biru) dan salingannya sec x (merah). Hasil darabnya sentiasa 1.", facts: s => [['x', f(s.recip)], ["cos x", f(Math.cos(s.recip), 3)], ["sec x", f(M.sec(s.recip), 3)]] },
  // 3.12
  idSin2: { text: "y = sin² x: sentiasa antara 0 dan 1, dengan tempoh π. Puncaknya pada π/2 + kπ.", facts: s => [["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  idCos2: { text: "y = cos² x: sin² x yang dianjak π/2. Di mana satu ialah 1, yang lain ialah 0.", facts: s => [["cos² x", f(Math.cos(s.ident) ** 2, 3)]] },
  idOne: { text: "y = 1: hasil tambah sin² x + cos² x, pada setiap x. Itulah bulatan unit, x² + y² = 1, dalam penyamaran.", facts: () => [['sum', '1']] },
  idSlice: { text: "cos² x (biru) dengan sin² x (merah) bertindan di atasnya: palang sentiasa mencapai tepat 1.", facts: s => [['x', f(s.ident)], ["cos² x", f(Math.cos(s.ident) ** 2, 3)], ["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  // 3.13
  cPt: { text: "Titik (3, θ): 3 keluar di sepanjang sinar pada sudut θ. Dalam koordinat segi empat tepat, (3 cos θ, 3 sin θ).", facts: s => { const [x, y] = M.toXY(M.POL.R, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cNeg: { text: "Titik (−2, θ): r negatif melangkah ke belakang, ke atas sinar yang bertentangan dengan θ. Ia titik yang sama dengan (2, θ + π).", facts: s => { const [x, y] = M.toXY(M.POL.NEG, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cAngle: { text: "Sudut θ, diukur lawan arah jam dari paksi kutub (paksi-x positif). Menambah 2π menamakan sinar yang sama.", facts: s => [['θ', ang(s.coord)], ["dalam darjah", `${f(M.deg(s.coord), 1)}°`]] },
  // 3.14
  roseCurve: { text: "r = 3 sin 2θ: ros empat kelopak sepanjang 3, dilukis sekali apabila θ bergerak dari 0 hingga 2π.", facts: () => [['petals', '4'], ["r terpanjang", `${M.ROSE.A} pada θ = π/4`]] },
  roseTrace: { text: "Titik pada sudut θ, dengan bahagian yang baru dilukisnya. Apabila r negatif ia berada pada sinar yang bertentangan dengan θ (kelabu).", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  roseGraph: { text: "r melawan θ pada paksi biasa: gelombang sinus bertempoh π. Setiap lengkung di atas paksi ialah kelopak pada sinarnya sendiri; setiap lekuk di bawah ialah kelopak di sisi bertentangan.", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  // 3.15
  lCurve: { text: "r = 1 + 2 cos θ, limason. r = 3 pada θ = 0; r = 0 pada θ = 2π/3 dan 4π/3; antara keduanya r negatif dan melukis gelung dalam.", facts: () => [['r(0)', `${M.rLim(0)}`], ['r(π)', `${M.rLim(PI)}`]] },
  lPt: { text: "Titik dan jaraknya |r| dari kutub. Anak panah merah menghala keluar apabila |r| bertambah, ke dalam apabila ia mengecil.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)], ['distance', M.away(s.prate) > 0 ? 'increasing' : 'decreasing']] },
  lGraph: { text: "r = 1 + 2 cos θ melawan θ. Di mana ia berada di atas paksi dan menaik, atau di bawah dan menurun, titik bergerak menjauhi kutub.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)]] },
  lChord: { text: "Sekan dari θ = 0 hingga π/2: r berubah daripada 3 kepada 1, jadi kadar perubahan purata ialah −2/(π/2) = −4/π bagi setiap radian.", facts: () => [["kadar purata", f(M.avgRate(M.rLim, ...M.PR_IV), 3)]] },
};
