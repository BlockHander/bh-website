// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const vec = v => `⟨${g(v[0])}, ${g(v[1])}⟩`;
const mt = A => String.raw`\begin{bmatrix} ${n(A[0][0])} & ${n(A[0][1])} \\ ${n(A[1][0])} & ${n(A[1][1])} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${n(v[0])} \\ ${n(v[1])} \end{bmatrix}`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

// worked numbers
const DXR = M.avg(M.mx, M.R_A, M.R_B), DYR = M.avg(M.my, M.R_A, M.R_B);
const DXR2 = M.avg(M.mx, M.R_A2, M.R_B2), DYR2 = M.avg(M.my, M.R_A2, M.R_B2);
const SEGD = [M.SEG.B[0] - M.SEG.A[0], M.SEG.B[1] - M.SEG.A[1]];
const UV = M.VW, UMV = [M.VU[0] - M.VV[0], M.VU[1] - M.VV[1]], PQ = [M.P_TO[0] - M.P_FROM[0], M.P_TO[1] - M.P_FROM[1]];
const PA = M.vp(M.V_A), PB = M.vp(M.V_B), DP = [PB[0] - PA[0], PB[1] - PA[1]], AVV = M.scale(1 / (M.V_B - M.V_A), DP);
const DA = M.det(M.MA), ADJ = [[M.MA[1][1], -M.MA[0][1]], [-M.MA[1][0], M.MA[0][0]]];
const S1 = M.stateN(1), S2 = M.stateN(2), S3 = M.stateN(3);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Parameter, vektor, dan matriks", sub: "gerak, arah, dan transformasi",
    body: `
      <p class="lede">Sejauh ini setiap fungsi menerima satu masukan dan menghasilkan satu keluaran. Bab ini menjelaskan benda yang bergerak dan benda yang digerakkan: titik yang menempuh lintasan, anak panah dengan panjang dan arah, dan susunan bilangan yang memutar atau meregangkan seluruh bidang.</p>
      <p>Unit 4 adalah bagian dari kursus AP Precalculus, tetapi tidak diujikan pada Ujian AP.</p>
      <p>Titik pada gambar menempuh bentuk angka delapan. Posisinya adalah sepasang fungsi waktu, ${tex.inline(String.raw`x = 3\sin t`)} dan ${tex.inline(String.raw`y = 2\sin 2t`)}, dan anak panah biru menunjukkan ke mana ia menuju pada setiap saat. Grafik <i>y</i> terhadap <i>x</i> tidak akan pernah bisa menggambar kurva ini: kurva ini memotong dirinya sendiri di titik asal.</p>
      <p>Tiga alat menopang bab ini: <b>fungsi parametrik</b> (koordinat sebuah titik, masing-masing fungsi dari parameter <i>t</i>), <b>vektor</b> (besaran dengan ukuran dan arah), dan <b>matriks</b> (susunan bilangan yang bekerja pada vektor). Sepanjang jalan muncul kurva yang digambar oleh persamaan dalam <i>x</i> dan <i>y</i> tanpa menyelesaikan salah satunya: lingkaran, elips, parabola, dan hiperbola.</p>`,
    cam: cam('open', 14.5, { az: -10, el: 6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Sebuah lintasan, dan arah geraknya",
  },
  {
    kicker: '4.1', title: "Fungsi parametrik", sub: "sebuah titik untuk setiap nilai t",
    body: `
      <p class="lede"><b>Fungsi parametrik</b> memberikan kedua koordinat sebuah titik dalam variabel ketiga, parameter <i>t</i>: ${tex.inline(String.raw`f(t) = (x(t), y(t))`)}. Saat <i>t</i> menjalani sebuah interval, titik menggambar kurva, dengan suatu arah.</p>
      <p>Ambil ${tex.inline(String.raw`x(t) = t^2 - 1`)} dan ${tex.inline(String.raw`y(t) = 2t`)} untuk ${tex.inline(String.raw`${M.PT0} \le t \le ${M.PT1}`)}. Tabel nilai memberi titik-titiknya; bila dihubungkan menurut urutan <i>t</i>, titik-titik itu membentuk kurva:</p>
      ${rows(["<i>t</i>", ...M.P_T.map(t => g(t))], [["<i>x</i>(<i>t</i>)", ...M.P_T.map(t => g(M.px(t)))], ["<i>y</i>(<i>t</i>)", ...M.P_T.map(t => g(M.py(t)))]])}
      <p>Titik mulai dari (${g(M.px(M.PT0))}, ${g(M.py(M.PT0))}), bergerak ke kiri dan atas menuju (${g(M.px(0))}, 0) pada <i>t</i> = 0, lalu ke kanan dan atas menuju (${g(M.px(M.PT1))}, ${g(M.py(M.PT1))}). Kerucut pada kurva mencatat arah itu, yang tidak ditunjukkan kurva sendirian.</p>
      <p>Kurva ini bukan grafik fungsi dari <i>x</i>: pada <i>x</i> = ${g(M.px(2))} ada dua titik, ${g(M.py(-2))} dan ${g(M.py(2))}. Kurva parametrik boleh melakukannya. <b>Mengeliminasi parameter</b> memulihkan persamaan dalam <i>x</i> dan <i>y</i>: dari ${tex.inline(String.raw`t = y/2`)},</p>
      <div class="eq">${tex(String.raw`x = \left(\frac{y}{2}\right)^2 - 1 = \frac{y^2}{4} - 1`)}</div>
      <p>Persamaan itu mempertahankan titik-titiknya tetapi kehilangan waktunya: ia tidak lagi mengatakan di mana titik berada pada <i>t</i> = 1, atau ke arah mana ia bergerak.</p>`,
    cam: cam('param', 14, { az: -8 }), lit: 'pPoint', look: {}, scene: 'param',
    fig: "x = t² − 1, y = 2t",
  },
  {
    kicker: '4.2', title: "Fungsi parametrik yang memodelkan gerak pada bidang", sub: "kiri dan kanan dari x(t), atas dan bawah dari y(t)",
    body: `
      <p class="lede">Bila <i>t</i> adalah waktu, fungsi parametrik adalah gerak sebuah partikel pada bidang. Setiap koordinat dapat dibaca sendiri: <i>x</i>(<i>t</i>) adalah posisi kiri–kanan, <i>y</i>(<i>t</i>) posisi atas–bawah.</p>
      <p>Partikel di sini memiliki ${tex.inline(String.raw`x(t) = t^2 - 4t + 5`)} dan ${tex.inline(String.raw`y(t) = t^3 - 6t^2 + 9t`)} untuk ${tex.inline(String.raw`${M.MT0} \le t \le ${M.MT1}`)}:</p>
      ${rows(["<i>t</i>", ...M.M_T.map(String)], [["<i>x</i>(<i>t</i>)", ...M.M_T.map(t => g(M.mx(t)))], ["<i>y</i>(<i>t</i>)", ...M.M_T.map(t => g(M.my(t)))]])}
      <p>Kedua grafik di bawah lintasan membedakan geraknya:</p>
      <ul>
        <li><i>x</i>(<i>t</i>) turun untuk ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_X} dan naik untuk ${M.TURN_X} &lt; <i>t</i> &lt; ${M.MT1}: partikel bergerak ke <b>kiri</b>, lalu ke <b>kanan</b>. Titik paling kirinya (${g(M.mx(M.TURN_X))}, ${g(M.my(M.TURN_X))}), pada minimum <i>x</i>(<i>t</i>).</li>
        <li><i>y</i>(<i>t</i>) naik untuk ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_Y[0]}, turun untuk ${M.TURN_Y[0]} &lt; <i>t</i> &lt; ${M.TURN_Y[1]}, dan naik lagi untuk ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}: <b>naik</b>, <b>turun</b>, <b>naik</b>. Tinggi terbesarnya, ${g(M.my(1))}, dicapai dua kali, pada <i>t</i> = 1 dan <i>t</i> = 4.</li>
      </ul>
      <p>Bersama-sama: untuk ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}, kedua koordinat naik, sehingga partikel bergerak ke kanan dan atas. Untuk 1 &lt; <i>t</i> &lt; 2 ia bergerak ke kiri dan bawah. Berbaliknya satu koordinat bukan berhenti: pada <i>t</i> = ${M.TURN_X} partikel membalik arah kiri–kanannya sambil tetap bergerak turun.</p>`,
    cam: cam('motion', 23, { az: -6, dy: 0.3 }), lit: 'mPoint', look: {}, scene: 'motion',
    fig: "Sebuah partikel, dan kedua koordinatnya",
  },
  {
    kicker: '4.3', title: "Fungsi parametrik dan laju perubahan", sub: "Δx/Δt, Δy/Δt, dan rasionya",
    body: `
      <p class="lede">Pada selang waktu tertentu, setiap koordinat punya <b>laju perubahan rata-rata</b>-nya sendiri. Rasionya adalah laju perubahan rata-rata <i>y</i> terhadap <i>x</i>: gradien tali busur di antara kedua posisi.</p>
      <div class="eq">${tex(String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t} = \frac{y(b) - y(a)}{x(b) - x(a)}`)}</div>
      <p>Untuk partikel pada 4.2 pada ${tex.inline(String.raw`${M.R_A} \le t \le ${M.R_B}`)}: ia bergerak dari (${g(M.mx(M.R_A))}, ${g(M.my(M.R_A))}) ke (${g(M.mx(M.R_B))}, ${g(M.my(M.R_B))}), sehingga</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \frac{\Delta x}{\Delta t} = \frac{${n(M.mx(M.R_B))} - ${n(M.mx(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DXR)} \\ \frac{\Delta y}{\Delta t} = \frac{${n(M.my(M.R_B))} - ${n(M.my(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DYR)} \\ \frac{\Delta y}{\Delta x} = \frac{${n(DYR)}}{${n(DXR)}} = ${n(DYR / DXR)} \end{gathered}`)}</div>
      <p>Rata-rata partikel bergerak ${g(DXR)} satuan ke kanan dan ${g(DYR)} satuan ke atas per detik, dan ${g(DYR / DXR)} satuan ke atas untuk setiap satuan ke kanan. Pada ${tex.inline(String.raw`${M.R_A2} \le t \le ${M.R_B2}`)} lajunya ${g(DXR2)} dan ${g(DYR2)}: ke kiri dan atas, dan gradien tali busurnya ${tex.inline(String.raw`-\tfrac{4}{3}`)}.</p>
      <p>Tandanya memberi arah: Δ<i>x</i>/Δ<i>t</i> positif berarti ke kanan, Δ<i>y</i>/Δ<i>t</i> positif berarti ke atas. Bila Δ<i>x</i> = 0, rasionya tidak terdefinisi dan tali busur berdiri tegak, seperti pada [1, 3], tempat <i>x</i> mulai dan berakhir di ${g(M.mx(1))}.</p>
      <p>Gambar menggeser interval satu detik [<i>t</i>, <i>t</i> + 1] di sepanjang lintasan. Semakin pendek intervalnya, semakin dekat tali busurnya dengan arah yang dituju partikel pada saat itu.</p>`,
    cam: cam('rates', 14.5, { az: 8 }), lit: 'rChord', look: {}, scene: 'rates',
    fig: "Tali busur pada interval satu detik",
  },
  {
    kicker: '4.4', title: "Lingkaran dan garis yang didefinisikan secara parametrik", sub: "berputar, dan melaju lurus",
    body: `
      <p class="lede">Titik pada sudut <i>t</i> di lingkaran berjari-jari <i>r</i> dengan pusat (<i>h</i>, <i>k</i>) adalah ${tex.inline(String.raw`(h + r\cos t,\ k + r\sin t)`)}. Saat <i>t</i> berjalan dari 0 sampai 2π, titik mengelilingi satu kali, <b>berlawanan arah jarum jam</b>, mulai dari titik paling kanan.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.CIRC.h} + ${M.CIRC.r}\cos t \\ y(t) = ${M.CIRC.k} + ${M.CIRC.r}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>Ini adalah lingkaran ${tex.inline(String.raw`(x - ${M.CIRC.h})^2 + (y - ${M.CIRC.k})^2 = ${M.CIRC.r ** 2}`)}, karena ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}. Mengubah tanda suku sinus, ${tex.inline(String.raw`y(t) = ${M.CIRC.k} - ${M.CIRC.r}\sin t`)}, menggambar lingkaran yang sama <b>searah jarum jam</b>; menjalankan <i>t</i> pada [0, π] hanya menggambar separuhnya.</p>
      <p><b>Ruas garis</b> dari (<i>x</i>₁, <i>y</i>₁) ke (<i>x</i>₂, <i>y</i>₂) digambar dengan laju tetap saat <i>t</i> berjalan dari 0 sampai 1:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = x_1 + (x_2 - x_1)\,t \\ y(t) = y_1 + (y_2 - y_1)\,t \end{gathered}`)}</div>
      <p>Dari <i>A</i>(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])}) ke <i>B</i>(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])}): ${tex.inline(String.raw`x(t) = ${n(M.SEG.A[0])} + ${SEGD[0]}t`)}, ${tex.inline(String.raw`y(t) = ${n(M.SEG.A[1])} + ${SEGD[1]}t`)}. Pada <i>t</i> = ½ titiknya adalah titik tengah (${g(M.sx(0.5))}, ${g(M.sy(0.5))}). Untuk interval waktu [<i>t</i>₁, <i>t</i>₂], ganti <i>t</i> dengan ${tex.inline(String.raw`\frac{t - t_1}{t_2 - t_1}`)}.</p>
      <p>Membiarkan <i>t</i> mengambil setiap nilai real memperluas ruas garis menjadi seluruh <b>garis</b>. Gradiennya adalah rasio kedua laju, ${SEGD[1]}/${SEGD[0]} = ${g(SEGD[1] / SEGD[0])}, sama di setiap <i>t</i>: itulah yang menjadikannya garis.</p>`,
    cam: cam('circ', 14.5, { az: -8 }), lit: 'cTurn', look: {}, scene: 'circ',
    fig: "Sebuah lingkaran dan ruas garis, diparametrikan",
  },
  {
    kicker: '4.5', title: "Fungsi yang didefinisikan secara implisit", sub: "persamaan dalam x dan y, tidak diselesaikan untuk salah satunya",
    body: `
      <p class="lede">Persamaan dalam <i>x</i> dan <i>y</i> mendefinisikan kurva secara <b>implisit</b>: kurva adalah setiap titik yang koordinatnya membuat persamaan itu benar. Tidak ada variabel yang harus ditulis sebagai fungsi dari yang lain.</p>
      <div class="eq">${tex(String.raw`x^2 - xy + y^2 = ${M.IMP_C}`)}</div>
      <p>Untuk menguji sebuah titik, substitusikan: (1, 2) memberi 1 − 2 + 4 = 3, jadi titik itu berada pada kurva; (1, 1) memberi 1, jadi tidak. Kurva melalui enam titik berkoordinat bilangan bulat, yang ditandai pada gambar.</p>
      <p>Untuk mencari titik di atas <i>x</i> tertentu, selesaikan untuk <i>y</i>. Sebagai kuadrat dalam <i>y</i>, ${tex.inline(String.raw`y^2 - xy + (x^2 - 3) = 0`)}, sehingga</p>
      <div class="eq">${tex(String.raw`y = \frac{x \pm \sqrt{12 - 3x^2}}{2}`)}</div>
      <p>Pada <i>x</i> = 1 itu adalah ${tex.inline(String.raw`(1 \pm 3)/2`)}: <i>y</i> = ${g(M.yUp(1))} atau ${g(M.yDn(1))}. Garis vertikal <i>x</i> = <i>a</i> pada gambar memotong kurva dua kali untuk −${M.IMP_X} &lt; <i>a</i> &lt; ${M.IMP_X}, sehingga <i>y</i> bukan fungsi dari <i>x</i>; separuh atas dan separuh bawah masing-masing adalah fungsi. Keduanya bertemu di tempat akar kuadrat bernilai 0, di <i>x</i> = ±${M.IMP_X}: titik paling kanan adalah (${M.IMP_X}, ${g(M.yUp(M.IMP_X))}) dan paling kiri (−${M.IMP_X}, ${g(M.yUp(-M.IMP_X))}). Di luar keduanya ${tex.inline(String.raw`12 - 3x^2 < 0`)} dan tidak ada titik sama sekali.</p>
      <p>Menukar <i>x</i> dan <i>y</i> tidak mengubah persamaan, sehingga kurva simetris terhadap garis <i>y</i> = <i>x</i>: titik teratasnya (1, 2), cermin dari (2, 1). Kurva ini adalah elips yang miring 45°.</p>`,
    cam: cam('impl', 14.5, { az: 8 }), lit: 'iLine', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3, dipotong oleh x = a",
  },
  {
    kicker: '4.6', title: "Irisan kerucut", sub: "parabola, elips, hiperbola",
    body: `
      <p class="lede">Iris kerucut ganda dengan sebuah bidang dan tepi irisannya adalah <b>irisan kerucut</b>: elips (lingkaran bila bidangnya datar), parabola bila bidang sejajar sisi kerucut, hiperbola bila bidang memotong kedua bagian. Masing-masing memiliki persamaan derajat dua dalam <i>x</i> dan <i>y</i>.</p>
      <p>Dalam bentuk baku, dengan titik puncak atau pusat di (<i>h</i>, <i>k</i>), parabola, elips, dan hiperbola adalah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (x - h)^2 = 4p(y - k) \\ \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1 \\ \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \end{gathered}`)}</div>
      ${rows(['', 'here', 'features'], [
        ['parabola', tex.inline(String.raw`x^2 = 4y`), `titik puncak (0, 0), fokus (0, ${M.PARA.p}), direktriks <i>y</i> = −${M.PARA.p}`],
        ['ellipse', tex.inline(String.raw`\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1`), `pusat (0, 0), sumbu ${2 * M.ELL.a} dan ${2 * M.ELL.b}, fokus (±√5, 0)`],
        ['hyperbola', tex.inline(String.raw`\tfrac{x^2}{4} - y^2 = 1`), `titik puncak (±${M.HYP.a}, 0), asimtot <i>y</i> = ±½<i>x</i>`]])}
      <p>Setiap irisan kerucut juga merupakan himpunan titik dengan sifat jarak, yang diukur gambar saat <i>P</i> bergerak. Pada parabola, <i>P</i> sama jauhnya dari fokus dan dari direktriks. Pada elips, jarak ke kedua fokus berjumlah ${2 * M.ELL.a}, sumbu panjang. Pada hiperbola, selisihnya ${2 * M.HYP.a}. Untuk keduanya, fokus berada pada jarak <i>c</i> dari pusat, dengan ${tex.inline(String.raw`c^2 = a^2 - b^2`)} untuk elips dan ${tex.inline(String.raw`c^2 = a^2 + b^2`)} untuk hiperbola.</p>
      <p>Cabang-cabang hiperbola mendekati garis ${tex.inline(String.raw`y - k = \pm\frac{b}{a}(x - h)`)} jauh dari pusat. Persamaan yang tidak dalam bentuk baku dibawa ke sana dengan <b>melengkapkan kuadrat</b>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + 4y^2 - 2x - 8y + 1 = 0 \\ \Leftrightarrow\; (x - 1)^2 + 4(y - 1)^2 = 4 \\ \Leftrightarrow\; \frac{(x - 1)^2}{4} + (y - 1)^2 = 1 \end{gathered}`)}</div>
      <p>elips berpusat di (1, 1). Suku kuadrat pada kedua variabel dengan tanda sama memberi elips, dengan tanda berlawanan memberi hiperbola; kuadrat pada satu variabel saja memberi parabola.</p>`,
    cam: cam('conic', 22.5, { az: -6, dy: -0.1 }), lit: 'kEll', look: {}, scene: 'conic',
    fig: "Tiga irisan kerucut, dan jarak yang mendefinisikannya",
  },
  {
    kicker: '4.7', title: "Parametrisasi fungsi yang didefinisikan secara implisit", sub: "parameter untuk kurva yang tidak memilikinya",
    body: `
      <p class="lede">Kurva yang diberikan oleh persamaan sering kali dapat digambar juga oleh fungsi parametrik, yang menambahkan arah dan titik awal. Triknya adalah identitas yang sudah terkandung dalam persamaan.</p>
      <p>Untuk elips ${tex.inline(String.raw`\frac{x^2}{9} + \frac{y^2}{4} = 1`)}, tetapkan ${tex.inline(String.raw`\frac{x}{3} = \cos t`)} dan ${tex.inline(String.raw`\frac{y}{2} = \sin t`)}; maka persamaannya berbunyi ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}, benar untuk setiap <i>t</i>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.ELL.a}\cos t \\ y(t) = ${M.ELL.b}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>Gambar membangun setiap titik dari dua lingkaran: sinar pada sudut <i>t</i> bertemu lingkaran berjari-jari ${M.ELL.a}, yang memberi <i>x</i>, dan lingkaran berjari-jari ${M.ELL.b}, yang memberi <i>y</i>. Titik mulai di (${M.ELL.a}, 0) dan bergerak berlawanan arah jarum jam.</p>
      ${rows(['curve', 'parametrization'], [
        ["<i>y</i> = <i>f</i>(<i>x</i>)", tex.inline(String.raw`x = t,\ y = f(t)`)],
        ["<i>x</i> = <i>g</i>(<i>y</i>)", tex.inline(String.raw`x = g(t),\ y = t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\cos t,\ y = k + b\sin t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\sec t,\ y = k + b\tan t`)]])}
      <p>Hiperbola memakai ${tex.inline(String.raw`\sec^2 t - \tan^2 t = 1`)}. Parametrisasi tidak pernah tunggal: ${tex.inline(String.raw`x = \tfrac{t^2}{4} - 1,\ y = t`)} untuk ${tex.inline(String.raw`-4 \le t \le 4`)} menggambar kurva yang sama dengan ${tex.inline(String.raw`x = t^2 - 1,\ y = 2t`)} pada 4.1, naik dengan laju setengahnya. Bahkan elips miring pada 4.5 memilikinya, ${tex.inline(String.raw`x = \sqrt{3}\cos t - \sin t,\ y = \sqrt{3}\cos t + \sin t`)}: substitusi memberi ${tex.inline(String.raw`3\cos^2 t + 3\sin^2 t = 3`)}.</p>`,
    cam: cam('eparam', 15, { az: -8 }), lit: 'ePoint', look: {}, scene: 'eparam',
    fig: "Elips, dari dua lingkaran",
  },
  {
    kicker: '4.8', title: "Vektor", sub: "panjang dan arah",
    body: `
      <p class="lede"><b>Vektor</b> memiliki besar dan arah, tidak lebih: di mana ia digambar tidak penting. Pada bidang, vektor ditulis dengan komponen-komponennya, ${tex.inline(String.raw`\mathbf{v} = \langle a, b \rangle = a\mathbf{i} + b\mathbf{j}`)}, perubahan ke samping dan perubahan ke atas.</p>
      <p>Vektor dari <i>P</i>(${g(M.P_FROM[0])}, ${g(M.P_FROM[1])}) ke <i>Q</i>(${g(M.P_TO[0])}, ${g(M.P_TO[1])}) adalah ${vec(PQ)}, ujung dikurangi pangkal. <b>Besar</b>-nya ${tex.inline(String.raw`\sqrt{${PQ[0]}^2 + (${PQ[1]})^2} = ${M.len(PQ)}`)}, dan membaginya dengan besar itu memberi <b>vektor satuan</b> pada arahnya, ${vec(M.scale(1 / M.len(PQ), PQ))}. Vektor besar <i>r</i> dengan sudut arah θ adalah ${tex.inline(String.raw`\langle r\cos\theta, r\sin\theta \rangle`)}.</p>
      <p>Dengan <b>u</b> = ${vec(M.VU)} dan <b>v</b> = ${vec(M.VV)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{u} + \mathbf{v} = \langle ${UV[0]}, ${UV[1]} \rangle \\ \mathbf{u} - \mathbf{v} = \langle ${UMV[0]}, ${n(UMV[1])} \rangle \\ ${M.VK}\mathbf{u} = \langle ${M.VK * M.VU[0]}, ${M.VK * M.VU[1]} \rangle \qquad |\mathbf{u} + \mathbf{v}| = ${M.len(UV)} \end{gathered}`)}</div>
      <p>Menjumlahkan berarti menyusunnya <b>ujung ke pangkal</b>: geser <b>v</b> agar mulai di tempat <b>u</b> berakhir, dan jumlahnya berjalan dari pangkal yang satu ke ujung yang lain. Mengalikan dengan <i>k</i> mengalikan panjang dengan |<i>k</i>| dan membalik arah jika <i>k</i> &lt; 0.</p>
      <p><b>Hasil kali titik</b> mengalikan komponen yang bersesuaian lalu menjumlahkan: ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = ${M.VU[0]}(${M.VV[0]}) + ${M.VU[1]}(${M.VV[1]}) = ${M.VDOT}`)}. Hasil kali ini memberi sudut antara dua vektor:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{|\mathbf{u}|\,|\mathbf{v}|} = \frac{${M.VDOT}}{\sqrt{10}\,\sqrt{5}} = \frac{1}{\sqrt{2}} \\ \theta = ${Math.round(M.VANG)}^\circ \end{gathered}`)}</div>
      <p>Hasil kali titik 0 berarti kedua vektor saling tegak lurus: ⟨1, −3⟩ · <b>u</b> = 3 − 3 = 0.</p>`,
    cam: cam('vec', 14.5, { az: 8 }), lit: 'aSum', look: {}, scene: 'vec',
    fig: "u + v, ujung ke pangkal",
  },
  {
    kicker: '4.9', title: "Fungsi bernilai vektor", sub: "vektor posisi yang bergerak",
    body: `
      <p class="lede"><b>Fungsi bernilai vektor</b> ${tex.inline(String.raw`\mathbf{p}(t) = \langle x(t), y(t) \rangle`)} adalah fungsi parametrik yang ditulis sebagai vektor: anak panah dari titik asal ke partikel pada waktu <i>t</i>.</p>
      <p>Di sini ${tex.inline(String.raw`\mathbf{p}(t) = \langle 2t,\ 4t - t^2 \rangle`)} untuk ${tex.inline(String.raw`${M.VT0} \le t \le ${M.VT1}`)}. Komponen-<i>x</i>-nya selalu naik, sehingga partikel selalu bergerak ke kanan; komponen-<i>y</i>-nya naik sampai ${g(M.vy(2))} pada <i>t</i> = 2, lalu turun. Pada <i>t</i> = 2 partikel berjarak ${tex.inline(String.raw`|\mathbf{p}(2)| = \sqrt{4^2 + 4^2} = 4\sqrt{2}`)} dari titik asal.</p>
      <p>Perubahan posisi di antara dua waktu juga sebuah vektor, yaitu <b>perpindahan</b>: ${tex.inline(String.raw`\mathbf{p}(b) - \mathbf{p}(a)`)}. Dari <i>t</i> = ${M.V_A} sampai <i>t</i> = ${M.V_B}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{p}(${M.V_B}) - \mathbf{p}(${M.V_A}) = \langle ${PB[0]}, ${PB[1]} \rangle - \langle ${PA[0]}, ${PA[1]} \rangle \\ = \langle ${DP[0]}, ${DP[1]} \rangle \end{gathered}`)}</div>
      <p>Dibagi ${M.V_B - M.V_A} detik yang diperlukan, itulah <b>laju perubahan rata-rata</b> <b>p</b>, ${vec(AVV)} per detik: rata-rata ${g(AVV[0])} satuan ke kanan dan tidak ada perubahan bersih pada tinggi, meskipun partikel naik dan turun di antaranya.</p>
      <p>Anak panah merah pada gambar adalah perpindahan selama satu detik berikutnya, ${tex.inline(String.raw`\mathbf{p}(t + 1) - \mathbf{p}(t)`)}. Komponen-<i>x</i>-nya selalu 2; komponen-<i>y</i>-nya, ${tex.inline(String.raw`3 - 2t`)}, mengecil dan menjadi negatif saat lintasan mencapai puncak.</p>`,
    cam: cam('vfun', 14.5, { az: -8 }), lit: 'fDisp', look: {}, scene: 'vfun',
    fig: "p(t), dan perubahannya selama satu detik",
  },
  {
    kicker: '4.10', title: "Matriks", sub: "baris kali kolom",
    body: `
      <p class="lede"><b>Matriks</b> adalah susunan bilangan berbentuk persegi panjang; matriks <i>m</i> × <i>n</i> memiliki <i>m</i> baris dan <i>n</i> kolom. Dua matriks dapat dikalikan bila banyak kolom matriks pertama sama dengan banyak baris matriks kedua: (<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) adalah <i>m</i> × <i>p</i>.</p>
      <p>Setiap entri hasil kali adalah hasil kali titik: baris ke-<i>i</i> matriks pertama dengan kolom ke-<i>j</i> matriks kedua. Dengan</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A = ${mt(M.MA)}, \quad B = ${mt(M.MB)} \\ AB = ${mt(M.MAB)}, \quad BA = ${mt(M.MBA)} \end{gathered}`)}</div>
      <p>entri kiri atas <i>AB</i> adalah ${tex.inline(String.raw`${M.MA[0][0]}(${M.MB[0][0]}) + ${M.MA[0][1]}(${M.MB[1][0]}) = ${M.MAB[0][0]}`)}. Urutan penting: <i>AB</i> ≠ <i>BA</i>.</p>
      <p><b>Determinan</b> matriks 2 × 2 adalah satu bilangan:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc \\ \det A = ${M.MA[0][0]}(${M.MA[1][1]}) - ${M.MA[0][1]}(${M.MA[1][0]}) = ${DA} \end{gathered}`)}</div>
      <p>Nilai mutlaknya adalah <b>luas jajar genjang</b> yang direntang kedua kolomnya, di sini ⟨${M.MA[0][0]}, ${M.MA[1][0]}⟩ dan ⟨${M.MA[0][1]}, ${M.MA[1][1]}⟩: ${DA} satuan luas, yang dikonfirmasi oleh kotak-kotak grid di bawah gambar. Menggeser kolom kedua di sepanjang kolom pertama mengubah bentuk tetapi tidak alas dan tingginya, sehingga luasnya tetap ${DA}, begitu pula ad − bc. Determinan saling dikalikan: ${tex.inline(String.raw`\det(AB) = \det A \cdot \det B = ${DA}(${M.det(M.MB)}) = ${M.det(M.MAB)}`)}.</p>`,
    cam: cam('mat', 14.5, { az: 8 }), lit: 'dArea', look: {}, scene: 'mat',
    fig: "Determinan sebagai luas",
  },
  {
    kicker: '4.11', title: "Invers dan determinan matriks", sub: "membatalkan matriks, bila bisa dibatalkan",
    body: `
      <p class="lede"><b>Identitas</b> ${tex.inline(String.raw`I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}`)} tidak mengubah apa pun yang dikalikannya. <b>Invers</b> dari <i>A</i> adalah matriks ${tex.inline(String.raw`A^{-1}`)} dengan ${tex.inline(String.raw`AA^{-1} = A^{-1}A = I`)}. Untuk matriks 2 × 2, tukar diagonalnya, negatifkan dua entri lainnya, lalu bagi dengan determinan:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\ ${mt(M.MA)}^{-1} = \frac{1}{${DA}}${mt(ADJ)} \\ = ${mt(M.MAI)} \end{gathered}`)}</div>
      <p>Invers ada tepat ketika <b>det <i>A</i> ≠ 0</b>. Pada gambar, <i>A</i> membawa persegi satuan ke jajar genjang seluas ${DA}, dan ${tex.inline(String.raw`A^{-1}`)} membawanya pulang, mengecilkan luas dengan faktor yang sama: ${tex.inline(String.raw`\det(A^{-1}) = 1/${DA}`)}. Matriks ${tex.inline(mt(M.MS))} berdeterminan ${M.det(M.MS)}: kolom-kolomnya menunjuk ke arah yang sama, ia meratakan persegi menjadi garis, dan tidak ada matriks yang bisa meratakannya kembali.</p>
      <p>Invers menyelesaikan sistem. ${tex.inline(String.raw`3x + y = ${M.SYS_B[0]}`)} dan ${tex.inline(String.raw`x + 2y = ${M.SYS_B[1]}`)} adalah <i>A</i>⟨<i>x</i>, <i>y</i>⟩ = ⟨${M.SYS_B[0]}, ${M.SYS_B[1]}⟩, sehingga</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1}${cv(M.SYS_B)} \\ = \frac{1}{${DA}}\begin{bmatrix} ${ADJ[0][0]}(${M.SYS_B[0]}) ${ADJ[0][1] < 0 ? '-' : '+'} ${Math.abs(ADJ[0][1])}(${M.SYS_B[1]}) \\ ${n(ADJ[1][0])}(${M.SYS_B[0]}) + ${ADJ[1][1]}(${M.SYS_B[1]}) \end{bmatrix} = ${cv(M.SYS_X)} \end{gathered}`)}</div>
      <p>Periksa: 3(${g(M.SYS_X[0])}) + ${g(M.SYS_X[1])} = ${M.SYS_B[0]} dan ${g(M.SYS_X[0])} + 2(${g(M.SYS_X[1])}) = ${M.SYS_B[1]}. Bila det = 0, sistem tidak punya penyelesaian atau punya tak terhingga, tidak pernah tepat satu.</p>`,
    cam: cam('inv', 21, { dx: 0.5, az: -6 }), lit: 'nSquare', look: {}, scene: 'inv',
    fig: "A, lalu A⁻¹; dan matriks tanpa invers",
  },
  {
    kicker: '4.12', title: "Transformasi linear dan matriks", sub: "kolom-kolomnya adalah tujuan i dan j",
    body: `
      <p class="lede"><b>Transformasi linear</b> pada bidang mengirim setiap vektor ⟨<i>x</i>, <i>y</i>⟩ ke ⟨<i>ax</i> + <i>by</i>, <i>cx</i> + <i>dy</i>⟩. Itu adalah perkalian dengan matriks ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, dan ditentukan oleh apa yang dilakukannya pada dua vektor: kolom pertamanya adalah tujuan ${tex.inline(String.raw`\mathbf{i} = \langle 1, 0 \rangle`)}, kolom keduanya tujuan ${tex.inline(String.raw`\mathbf{j} = \langle 0, 1 \rangle`)}.</p>
      <p>Transformasi linear mempertahankan titik asal, garis tetap lurus dan garis sejajar tetap sejajar, serta menghormati penjumlahan dan kelipatan: ${tex.inline(String.raw`L(\mathbf{u} + \mathbf{v}) = L(\mathbf{u}) + L(\mathbf{v})`)}, ${tex.inline(String.raw`L(k\mathbf{u}) = kL(\mathbf{u})`)}.</p>
      <p>Memutar bidang berlawanan arah jarum jam sebesar θ mengirim <b>i</b> ke ⟨cos θ, sin θ⟩ dan <b>j</b> ke ⟨−sin θ, cos θ⟩, sehingga</p>
      <div class="eq">${tex(String.raw`\begin{gathered} R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\ R_{${M.ROT}^\circ}${cv(M.LP)} = ${mt(M.R90)}${cv(M.LP)} = ${cv(M.app(M.R90, M.LP))} \end{gathered}`)}</div>
      ${rows(['transformation', 'matrix', 'det'], [
        [`rotasi sebesar ${M.ROT}°`, tex.inline(mt(M.R90)), String(M.det(M.R90))],
        ["refleksi terhadap sumbu-<i>x</i>", tex.inline(mt(M.REFL_X)), g(M.det(M.REFL_X))],
        [`dilatasi dengan faktor ${M.DIL}`, tex.inline(mt([[M.DIL, 0], [0, M.DIL]])), String(M.DIL ** 2)],
        ["regangan horizontal dengan faktor 2", tex.inline(mt([[2, 0], [0, 1]])), '2']])}
      <p>Determinan adalah faktor yang menskalakan setiap luas oleh transformasi. Rotasi dan refleksi mempertahankan luas (|det| = 1); dilatasi dengan faktor ${M.DIL} mengalikannya dengan ${M.DIL ** 2}. Determinan negatif berarti bidang telah dibalik: <b>i</b> dan <b>j</b> bertukar urutan di sekitar titik asal.</p>`,
    cam: cam('lin', 14.5, { az: -8 }), lit: 'lCols', look: {}, scene: 'lin',
    fig: "Rotasi, menurut kolom-kolomnya",
  },
  {
    kicker: '4.13', title: "Matriks sebagai fungsi", sub: "komposisi adalah perkalian",
    body: `
      <p class="lede">Matriks adalah fungsi: vektor masuk, vektor keluar. Melakukan satu transformasi setelah yang lain adalah <b>komposisi</b>, dan matriksnya adalah hasil kali, dengan transformasi yang diterapkan pertama ditulis di sebelah <b>kanan</b>.</p>
      <p>Misalkan <i>A</i> memutar bidang 90° dan <i>B</i> meregangkannya secara horizontal dengan faktor 2. Menerapkan <i>A</i> lebih dulu, lalu <i>B</i>, adalah ${tex.inline(String.raw`B(A\mathbf{x}) = (BA)\mathbf{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} BA = ${mt(M.CB)}${mt(M.CA)} = ${mt(M.CBA)} \\ AB = ${mt(M.CAB)} \end{gathered}`)}</div>
      <p>Ikuti ⟨${M.CP[0]}, ${M.CP[1]}⟩: <i>A</i> memutarnya menjadi ${vec(M.app(M.CA, M.CP))}, lalu <i>B</i> meregangkannya menjadi ${vec(M.app(M.CBA, M.CP))}, sama dengan ${tex.inline(String.raw`BA${cv(M.CP)}`)}. Dalam urutan lain, <i>AB</i> mengirimnya ke ${vec(M.app(M.CAB, M.CP))}: meregangkan dulu lalu memutar adalah fungsi yang berbeda.</p>
      <p>Matriks <b>invers</b> adalah fungsi invers: ia membatalkan transformasi, dan hanya ada bila det ≠ 0. Komposisi dibatalkan dalam urutan terbalik, ${tex.inline(String.raw`(BA)^{-1} = A^{-1}B^{-1} = ${mt(M.CBAI)}`)}: batalkan regangan, lalu batalkan putaran. Menerapkan transformasi yang sama <i>n</i> kali adalah pangkat ${tex.inline(String.raw`A^n`)}; empat seperempat putaran membentuk satu putaran penuh, sehingga ${tex.inline(String.raw`A^4 = I`)}.</p>
      <p>Matriks juga bekerja pada hal yang bukan posisi. Vektor dapat memuat jumlah pada setiap keadaan dari beberapa keadaan, dan matriks dapat memindahkannya antarkeadaan, langkah demi langkah. Itulah halaman berikutnya.</p>`,
    cam: cam('comp', 14.5, { az: 8 }), lit: 'cmSquare', look: {}, scene: 'comp',
    fig: "Putar, lalu regangkan: BA",
  },
  {
    kicker: '4.14', title: "Konteks pemodelan matriks", sub: "matriks transisi, langkah demi langkah",
    body: `
      <p class="lede"><b>Matriks transisi</b> memindahkan jumlah antarkeadaan. Setiap kolom menyatakan ke mana isi satu keadaan pergi dalam satu langkah, sehingga setiap kolom berjumlah 1. Mengalikan <b>vektor keadaan</b> dengan matriks memberi keadaan berikutnya.</p>
      <p>Sebuah layanan sepeda bersama memiliki dua stasiun (angka hipotetis). Setiap malam ${g(M.TM[0][0] * 100)}% sepeda di <i>A</i> tetap dan ${g(M.TM[1][0] * 100)}% dikayuh ke <i>B</i>; ${g(M.TM[1][1] * 100)}% di <i>B</i> tetap dan ${g(M.TM[0][1] * 100)}% pergi ke <i>A</i>. Dengan ${M.S0[0]} sepeda di masing-masing:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} T = ${mt(M.TM)} \\ T${cv(M.S0)} = ${cv(S1)} \\ T^2${cv(M.S0)} = ${cv(S2)} \end{gathered}`)}</div>
      <p>Malam ketiga memberi ${vec(S3)}. Setelah <i>n</i> malam, keadaannya ${tex.inline(String.raw`T^n\mathbf{s}_0`)}. Totalnya tetap ${M.TOTAL}, karena setiap kolom berjumlah 1. Untuk mundur satu malam, kalikan dengan invers: ${tex.inline(String.raw`T^{-1} = ${mt(M.TMI)}`)}, dan ${tex.inline(String.raw`T^{-1}${cv(S1)} = ${cv(M.S0)}`)}.</p>
      <p>Batang pada gambar menetap menuju <b>keadaan mantap</b>, keadaan yang tidak diubah oleh <i>T</i>: ${tex.inline(String.raw`T\mathbf{s} = \mathbf{s}`)}. Untuknya, sepeda yang meninggalkan <i>A</i> setiap malam harus sama dengan yang tiba: ${tex.inline(String.raw`0.2a = 0.3b`)}, dengan ${tex.inline(String.raw`a + b = ${M.TOTAL}`)}, sehingga ${vec(M.STEADY)}. Di sini selisih ke keadaan itu menjadi setengah setiap malam: ${M.STEADY[0]} − <i>a</i> berjalan ${[M.S0, S1, S2, S3].map(s => g(M.STEADY[0] - s[0])).join(', ')}.</p>`,
    cam: cam('markov', 14.5, { az: -8 }), lit: 'mkA', look: {}, scene: 'markov',
    fig: "Sepeda di dua stasiun, malam demi malam",
  },
];

// ---------- the breakdowns: one per assembly ----------
const P = (scene, s) => M.phase(scene, s);
const at = (fx, fy, t) => `(${g(fx(t), 2)}, ${g(fy(t), 2)})`;
const mtxt = A => `[[${g(A[0][0], 2)}, ${g(A[0][1], 2)}], [${g(A[1][0], 2)}, ${g(A[1][1], 2)}]]`;
const tOpen = s => 2 * Math.PI * P('open', s), tParam = s => M.PT0 + (M.PT1 - M.PT0) * M.head(P('param', s)), tMotion = s => 4 * M.head(P('motion', s));
const tRates = s => M.slide3(P('rates', s)), tCirc = s => 2 * Math.PI * P('circ', s), tEll = s => 2 * Math.PI * P('eparam', s);
export const PLATES = {
  // opener
  oPath: { text: "Setiap titik (3 sin t, 2 sin 2t) untuk 0 ≤ t ≤ 2π. Kurva melewati titik asal dua kali, pada t = 0 dan t = π, menuju arah berbeda setiap kali; kerucut menunjukkan arah perjalanan.", facts: () => [["rentang x", `−${M.OPEN.a} sampai ${M.OPEN.a}`], ["rentang y", `−${M.OPEN.b} sampai ${M.OPEN.b}`]] },
  oPoint: { text: "Titik pada waktu t. Nilai x-nya bolak-balik sekali per putaran sedangkan y-nya bolak-balik dua kali, yang melipat lintasan menjadi angka delapan.", facts: s => [['t', g(tOpen(s), 2)], ["(x, y)", at(M.ox, M.oy, tOpen(s))]] },
  oDir: { text: `Arah yang dituju titik: perubahan posisinya selama ${M.OPEN.dt} s berikutnya, dibagi ${M.OPEN.dt}. Interval yang lebih pendek memberi anak panah yang hampir sama.`, facts: s => { const [a, b] = M.odir(tOpen(s)); return [['Δx/Δt', g(a, 2)], ['Δy/Δt', g(b, 2)]]; } },
  // 4.1
  pPath: { text: "Kurva x = t² − 1, y = 2t untuk −2 ≤ t ≤ 2. Mengeliminasi t memberi x = y²/4 − 1, parabola yang terbuka ke kanan.", facts: () => [['start', at(M.px, M.py, M.PT0)], ['end', at(M.px, M.py, M.PT1)]] },
  pTable: { text: "Kelima baris tabel, t = −2 sampai 2. Bila dihubungkan menurut urutan t, baris-baris itu membentuk sketsa kurva dan arahnya.", facts: () => M.P_T.map(t => [`t = ${g(t)}`, at(M.px, M.py, t)]) },
  pPoint: { text: "Titik (x(t), y(t)) saat t bertambah. Titik terus bergerak ke atas, karena y = 2t naik; ia bergerak ke kiri sampai t = 0 dan ke kanan sesudahnya.", facts: s => [['t', g(tParam(s), 2)], ["(x, y)", at(M.px, M.py, tParam(s))]] },
  // 4.2
  mPath: { text: "Lintasan partikel pada 0 ≤ t ≤ 4, dengan posisinya pada setiap detik bulat.", facts: () => M.M_T.map(t => [`t = ${t}`, at(M.mx, M.my, t)]) },
  mPoint: { text: "Partikel. Baca gerak kiri–kanannya dari x(t) dan gerak atas–bawahnya dari y(t), secara terpisah.", facts: s => { const t = tMotion(s); return [['t', g(t, 2)], ["(x, y)", at(M.mx, M.my, t)], ['moving', `${M.goesX(t)}, ${M.goesY(t)}`]]; } },
  mX: { text: "x(t) = t² − 4t + 5 terhadap t. Turun sampai t = 2, naik sesudahnya: partikel bergerak ke kiri, lalu ke kanan. Minimumnya, x = 1, adalah titik paling kiri.", facts: s => [['x(t)', g(M.mx(tMotion(s)), 2)]] },
  mY: { text: "y(t) = t³ − 6t² + 9t terhadap t. Naik sampai t = 1, turun sampai t = 3, naik lagi: naik, turun, naik.", facts: s => [['y(t)', g(M.my(tMotion(s)), 2)]] },
  // 4.3
  rPath: { text: "Partikel pada 4.2, x = t² − 4t + 5, y = t³ − 6t² + 9t.", facts: () => [['p(2)', at(M.mx, M.my, 2)], ['p(4)', at(M.mx, M.my, 4)]] },
  rWorked: { text: `Tali busur dari t = ${M.R_A} ke t = ${M.R_B}. Δx/Δt = ${g(DXR)}, Δy/Δt = ${g(DYR)}, sehingga gradiennya ${g(DYR / DXR)}.`, facts: () => [['Δx/Δt', g(DXR)], ['Δy/Δt', g(DYR)], ['Δy/Δx', g(DYR / DXR)]] },
  rChord: { text: "Tali busur dari p(t) ke p(t + 1). Gradiennya adalah laju perubahan rata-rata y terhadap x selama satu detik itu: (Δy/Δt)/(Δx/Δt).", facts: s => { const a = tRates(s), b = a + 1, dx = M.mx(b) - M.mx(a), dy = M.my(b) - M.my(a); return [['interval', `[${g(a, 2)}, ${g(b, 2)}]`], ['Δy/Δx', Math.abs(dx) < 1e-6 ? "tidak terdefinisi (vertikal)" : g(dy / dx, 2)]]; } },
  rLegs: { text: "Perubahan ke samping, Δx, dan perubahan ke atas, Δy, selama satu detik. Selama satu detik keduanya juga merupakan laju rata-rata Δx/Δt dan Δy/Δt.", facts: s => { const a = tRates(s); return [["Δx", g(M.mx(a + 1) - M.mx(a), 2)], ["Δy", g(M.my(a + 1) - M.my(a), 2)]]; } },
  // 4.4
  cCircle: { text: `Lingkaran berjari-jari ${M.CIRC.r} dengan pusat (${M.CIRC.h}, ${M.CIRC.k}): (x − ${M.CIRC.h})² + (y − ${M.CIRC.k})² = ${M.CIRC.r ** 2}. Kerucut menunjukkan arah berlawanan jarum jam.`, facts: () => [['centre', `(${M.CIRC.h}, ${M.CIRC.k})`], ['radius', `${M.CIRC.r}`]] },
  cTurn: { text: "Titik (h + r cos t, k + r sin t) dan jari-jarinya. Sudut t diukur berlawanan arah jarum jam dari arah ke kanan.", facts: s => [['t', g(tCirc(s), 2)], ["(x, y)", at(M.cx, M.cy, tCirc(s))]] },
  cSeg: { text: `Ruas garis dari A ke B: x = −3 + 8t, y = −2 + 4t untuk 0 ≤ t ≤ 1. Gradiennya ${SEGD[1]}/${SEGD[0]}.`, facts: () => [['A', `(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})`], ['B', `(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})`]] },
  cMove: { text: "Titik A + t(B − A), bergerak dengan laju tetap dari A (t = 0) ke B (t = 1).", facts: s => { const t = M.smooth(0.04, 0.92, P('circ', s)); return [['t', g(t, 2)], ["(x, y)", at(M.sx, M.sy, t)]]; } },
  // 4.5
  iCurve: { text: "Semua titik dengan x² − xy + y² = 3: elips yang miring 45°, simetris terhadap y = x.", facts: () => [["x dari", `−${M.IMP_X} sampai ${M.IMP_X}`], ['rightmost', `(${M.IMP_X}, ${g(M.yUp(M.IMP_X))})`]] },
  iPts: { text: "Keenam titik berkoordinat bilangan bulat. Masing-masing memenuhi persamaan secara tepat.", facts: () => M.IMP_PTS.map(([x, y]) => [`(${g(x)}, ${g(y)})`, `${g(M.imp(x, y))}`]) },
  iLine: { text: "Garis x = a memotong kurva di y = (a ± √(12 − 3a²))/2: dua nilai y untuk satu x, yang atas (merah) dan yang bawah (biru).", facts: s => { const a = M.impA(P('impl', s)); return [['a', g(a, 2)], ["y atas", g(M.yUp(a), 2)], ["y bawah", g(M.yDn(a), 2)]]; } },
  // 4.6
  kPara: { text: "y = x²/4, atau x² = 4y. Setiap titik P sama jauhnya dari fokus (0, 1) dan dari direktriks y = −1.", facts: s => { const x = 3 * Math.sin(2 * Math.PI * P('conic', s)), y = M.para(x); return [["ke fokus", g(M.dist([x, y], [0, M.PARA.p]), 2)], ["ke direktriks", g(y + M.PARA.p, 2)]]; } },
  kEll: { text: `x²/9 + y²/4 = 1. Dari titik P mana pun, jarak ke fokus (±√5, 0) berjumlah ${2 * M.ELL.a}, panjang sumbu panjang.`, facts: s => { const t = 2 * Math.PI * P('conic', s), p = [M.ex(t), M.ey(t)], a = M.dist(p, [-M.ELL_C, 0]), b = M.dist(p, [M.ELL_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ + d₂", g(a + b, 2)]]; } },
  kHyp: { text: `x²/4 − y² = 1, dua cabang di antara asimtot y = ±x/2. Dari titik P mana pun, jarak ke fokus (±√5, 0) berselisih ${2 * M.HYP.a}.`, facts: s => { const y = 1.8 * Math.sin(2 * Math.PI * P('conic', s)), p = [M.hypX(y), y], a = M.dist(p, [-M.HYP_C, 0]), b = M.dist(p, [M.HYP_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ − d₂", g(a - b, 2)]]; } },
  // 4.7
  eCurve: { text: "Elips x²/9 + y²/4 = 1, digambar berlawanan arah jarum jam dari (3, 0) oleh x = 3 cos t, y = 2 sin t.", facts: () => M.E_T.map((t, i) => [["t = 0", "t = π/2", "t = π", "t = 3π/2"][i], at(M.ex, M.ey, t)]) },
  eCircles: { text: "Lingkaran berjari-jari 3 dan 2 dan sinar pada sudut t. Lingkaran besar memberi x titik, lingkaran kecil memberi y-nya.", facts: s => [['t', g(tEll(s), 2)]] },
  ePoint: { text: "Titik (3 cos t, 2 sin t): tepat di bawah atau di atas tempat sinar bertemu lingkaran besar, dan sejajar dengan tempat sinar bertemu lingkaran kecil.", facts: s => [['t', g(tEll(s), 2)], ["(x, y)", at(M.ex, M.ey, tEll(s))]] },
  // 4.8
  aU: { text: "u = ⟨3, 1⟩: 3 ke samping, 1 ke atas. Sudut arahnya sekitar 18.4°.", facts: () => [['|u|', `√10 ≈ ${M.len(M.VU).toFixed(3)}`]] },
  aV: { text: "v = ⟨1, 2⟩. Memindahkannya tidak mengubahnya: panjang dan arah yang sama di mana pun ia digambar.", facts: () => [['|v|', `√5 ≈ ${M.len(M.VV).toFixed(3)}`]] },
  aSum: { text: "u + v = ⟨3 + 1, 1 + 2⟩ = ⟨4, 3⟩, dari pangkal u ke ujung v setelah v dimulai di tempat u berakhir.", facts: () => [["u + v", vec(UV)], ["|u + v|", `${M.len(UV)}`]] },
  aAngle: { text: "Sudut antara u dan v, dari hasil kali titik: cos θ = 5/(√10 · √5) = 1/√2.", facts: () => [["u · v", `${M.VDOT}`], ['θ', `${Math.round(M.VANG)}°`]] },
  // 4.9
  fPath: { text: "Lintasan partikel, p(t) = ⟨2t, 4t − t²⟩, dengan posisinya pada setiap detik bulat.", facts: () => [0, 1, 2, 3, 4].map(t => [`p(${t})`, vec(M.vp(t))]) },
  fPos: { text: "Vektor posisi p(t): komponen-komponennya adalah koordinat partikel.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t)', vec(M.vp(t).map(v => +v.toFixed(2)))], ['|p(t)|', g(M.len(M.vp(t)), 2)]]; } },
  fDisp: { text: "Perpindahan selama detik berikutnya, p(t + 1) − p(t) = ⟨2, 3 − 2t⟩: selalu 2 ke kanan; naik selama 3 − 2t > 0, turun sesudahnya.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t + 1) − p(t)', `⟨2, ${g(3 - 2 * t, 2)}⟩`]]; } },
  // 4.10
  dArea: { text: `Jajar genjang pada kolom-kolom matriks. Luasnya |ad − bc|: ${DA} pada setiap saat, karena menggeser satu sisi di sepanjang sisi lain mempertahankan alas dan tingginya.`, facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['matrix', mtxt(A)], ["ad − bc", g(M.det(A), 2)]]; } },
  dCols: { text: "Kedua kolom matriks, digambar sebagai vektor dari titik asal. Yang merah tetap ⟨3, 1⟩; yang biru bergeser di sepanjangnya.", facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [["kolom 1", vec([A[0][0], A[1][0]])], ["kolom 2", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  // 4.11
  nSquare: { text: `Persegi satuan dan kertas di dalamnya, dibawa dari I ke A dan kembali. A mengalikan setiap luas dengan ${DA}; A⁻¹ membaginya dengan ${DA}.`, facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['matrix', mtxt(A)], ['area', g(M.det(A), 2)]]; } },
  nCols: { text: "Tempat i dan j mendarat: kolom-kolom matriks yang membawanya.", facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  nSing: { text: "Matriks [[2, 1], [4, 2]]: kolom-kolomnya ⟨2, 4⟩ dan ⟨1, 2⟩ terletak pada satu garis, sehingga persegi diratakan menjadi ruas garis seluas 0. Banyak titik mendarat di titik yang sama, sehingga tidak ada yang bisa mengembalikannya.", facts: () => [['det', `${M.det(M.MS)}`], ['inverse', 'none']] },
  // 4.12
  lSquare: { text: "Persegi satuan dan grid di sekelilingnya, diputar bersama bidang. Panjang, sudut, dan luas dipertahankan.", facts: s => [['θ', `${g(M.rotDeg(P('lin', s)), 1)}°`], ['det', '1']] },
  lCols: { text: "Bayangan i dan j. Keduanya adalah kolom-kolom matriks: ⟨cos θ, sin θ⟩ dan ⟨−sin θ, cos θ⟩.", facts: s => { const A = M.rot(M.rotDeg(P('lin', s))); return [['L(i)', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['L(j)', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  lPoint: { text: `⟨3, 1⟩ = 3i + j, sehingga bayangannya 3L(i) + L(j). Pada ${M.ROT}° itu adalah 3⟨0, 1⟩ + ⟨−1, 0⟩ = ⟨−1, 3⟩.`, facts: s => { const p = M.app(M.rot(M.rotDeg(P('lin', s))), M.LP); return [['image', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.13
  cmSquare: { text: "Persegi satuan melalui A (seperempat putaran), lalu B (gandakan setiap x). Hasilnya adalah persegi di bawah satu matriks BA.", facts: s => { const u = P('comp', s); return [['stage', M.compStage(u)], ['matrix', mtxt(M.compM(u))]]; } },
  cmCols: { text: "Bayangan i dan j: kolom-kolom matriks sejauh ini. Di bawah BA keduanya ⟨0, 1⟩ dan ⟨−2, 0⟩.", facts: s => { const A = M.compM(P('comp', s)); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  cmPoint: { text: "⟨1, 2⟩ diputar oleh A menjadi ⟨−2, 1⟩, lalu diregangkan oleh B menjadi ⟨−4, 1⟩. Dalam urutan lain, AB, ia akan mendarat di ⟨−2, 2⟩.", facts: s => { const p = M.app(M.compM(P('comp', s)), M.CP); return [['now', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.14
  mkA: { text: `Sepeda di A setiap pagi. Dari sepeda A, ${g(M.TM[0][0] * 100)}% tetap; ${g(M.TM[0][1] * 100)}% sepeda B tiba.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["di A", g(M.stateN(d)[0], 2)]]; } },
  mkB: { text: `Sepeda di B setiap pagi. Dari sepeda B, ${g(M.TM[1][1] * 100)}% tetap; ${g(M.TM[1][0] * 100)}% sepeda A tiba.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["di B", g(M.stateN(d)[1], 2)]]; } },
  mkSteady: { text: `Keadaan mantap ⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩: ${g(M.TM[1][0] * 100)}% dari ${M.STEADY[0]} meninggalkan A, dan ${g(M.TM[0][1] * 100)}% dari ${M.STEADY[1]} tiba, ${g(M.TM[1][0] * M.STEADY[0])} di setiap arah.`, facts: () => [["T s", vec(M.app(M.TM, M.STEADY))]] },
};
