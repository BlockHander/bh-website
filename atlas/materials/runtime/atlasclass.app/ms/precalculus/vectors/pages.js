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
    kicker: "Bab 4", title: "Parameter, vektor dan matriks", sub: "gerakan, arah dan penjelmaan",
    body: `
      <p class="lede">Setakat ini setiap fungsi menerima satu input dan memberi satu output. Bab ini menerangkan benda yang bergerak dan benda yang digerakkan: satu titik yang menempuh lintasan, anak panah dengan panjang dan arah, jadual nombor yang memutar atau meregangkan seluruh satah.</p>
      <p>Unit 4 sebahagian daripada kursus AP Precalculus, tetapi ia tidak dinilai dalam Peperiksaan AP.</p>
      <p>Titik dalam rajah menempuh angka lapan. Kedudukannya ialah sepasang fungsi masa, ${tex.inline(String.raw`x = 3\sin t`)} dan ${tex.inline(String.raw`y = 2\sin 2t`)}, dan anak panah biru menunjukkan ke arah mana ia menuju pada setiap saat. Graf <i>y</i> melawan <i>x</i> tidak akan dapat melukis lengkung ini: ia menyilang dirinya pada asalan.</p>
      <p>Tiga alat membawa bab ini: <b>fungsi parametrik</b> (koordinat satu titik, masing-masing fungsi bagi parameter <i>t</i>), <b>vektor</b> (kuantiti dengan saiz dan arah) dan <b>matriks</b> (tatasusunan nombor yang bertindak pada vektor). Sepanjang perjalanan, kita jumpa lengkung yang dilukis oleh persamaan dalam <i>x</i> dan <i>y</i> tanpa menyelesaikan untuk salah satunya: bulatan, elips, parabola dan hiperbola.</p>`,
    cam: cam('open', 14.5, { az: -10, el: 6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Satu lintasan, dan arah tujunya",
  },
  {
    kicker: '4.1', title: "Fungsi parametrik", sub: "satu titik bagi setiap nilai t",
    body: `
      <p class="lede"><b>Fungsi parametrik</b> memberi kedua-dua koordinat satu titik dalam sebutan pemboleh ubah ketiga, parameter <i>t</i>: ${tex.inline(String.raw`f(t) = (x(t), y(t))`)}. Apabila <i>t</i> melalui satu selang, titik itu melakar lengkung, dengan satu arah.</p>
      <p>Ambil ${tex.inline(String.raw`x(t) = t^2 - 1`)} dan ${tex.inline(String.raw`y(t) = 2t`)} untuk ${tex.inline(String.raw`${M.PT0} \le t \le ${M.PT1}`)}. Jadual nilai memberi titik-titik itu; apabila disambung mengikut susunan <i>t</i>, ia memberi lengkung:</p>
      ${rows(["<i>t</i>", ...M.P_T.map(t => g(t))], [["<i>x</i>(<i>t</i>)", ...M.P_T.map(t => g(M.px(t)))], ["<i>y</i>(<i>t</i>)", ...M.P_T.map(t => g(M.py(t)))]])}
      <p>Titik bermula pada (${g(M.px(M.PT0))}, ${g(M.py(M.PT0))}), bergerak ke kiri dan ke atas ke (${g(M.px(0))}, 0) pada <i>t</i> = 0, kemudian ke kanan dan ke atas ke (${g(M.px(M.PT1))}, ${g(M.py(M.PT1))}). Kon pada lengkung merekodkan arah itu, yang tidak ditunjukkan oleh lengkung sahaja.</p>
      <p>Lengkung ini bukan graf fungsi <i>x</i>: pada <i>x</i> = ${g(M.px(2))} terdapat dua titik, ${g(M.py(-2))} dan ${g(M.py(2))}. Lengkung parametrik bebas berbuat demikian. <b>Menghapuskan parameter</b> mendapatkan semula persamaan dalam <i>x</i> dan <i>y</i>: daripada ${tex.inline(String.raw`t = y/2`)},</p>
      <div class="eq">${tex(String.raw`x = \left(\frac{y}{2}\right)^2 - 1 = \frac{y^2}{4} - 1`)}</div>
      <p>Persamaan itu mengekalkan titik tetapi kehilangan masa: ia tidak lagi menyatakan di mana titik itu pada <i>t</i> = 1, atau ke arah mana ia menuju.</p>`,
    cam: cam('param', 14, { az: -8 }), lit: 'pPoint', look: {}, scene: 'param',
    fig: "x = t² − 1, y = 2t",
  },
  {
    kicker: '4.2', title: "Fungsi parametrik yang memodelkan gerakan satah", sub: "kiri dan kanan daripada x(t), atas dan bawah daripada y(t)",
    body: `
      <p class="lede">Apabila <i>t</i> ialah masa, fungsi parametrik ialah gerakan zarah pada satah. Setiap koordinat boleh dibaca sendiri: <i>x</i>(<i>t</i>) ialah kedudukan kiri–kanan, <i>y</i>(<i>t</i>) kedudukan atas–bawah.</p>
      <p>Zarah di sini mempunyai ${tex.inline(String.raw`x(t) = t^2 - 4t + 5`)} dan ${tex.inline(String.raw`y(t) = t^3 - 6t^2 + 9t`)} untuk ${tex.inline(String.raw`${M.MT0} \le t \le ${M.MT1}`)}:</p>
      ${rows(["<i>t</i>", ...M.M_T.map(String)], [["<i>x</i>(<i>t</i>)", ...M.M_T.map(t => g(M.mx(t)))], ["<i>y</i>(<i>t</i>)", ...M.M_T.map(t => g(M.my(t)))]])}
      <p>Dua graf di bawah lintasan itu membezakan gerakan tersebut:</p>
      <ul>
        <li><i>x</i>(<i>t</i>) menyusut untuk ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_X} dan menokok untuk ${M.TURN_X} &lt; <i>t</i> &lt; ${M.MT1}: zarah bergerak ke <b>kiri</b>, kemudian ke <b>kanan</b>. Titik paling kirinya ialah (${g(M.mx(M.TURN_X))}, ${g(M.my(M.TURN_X))}), pada minimum <i>x</i>(<i>t</i>).</li>
        <li><i>y</i>(<i>t</i>) menokok untuk ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_Y[0]}, menyusut untuk ${M.TURN_Y[0]} &lt; <i>t</i> &lt; ${M.TURN_Y[1]} dan menokok semula untuk ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}: <b>naik</b>, <b>turun</b>, <b>naik</b>. Ketinggian maksimumnya, ${g(M.my(1))}, dicapai dua kali, pada <i>t</i> = 1 dan <i>t</i> = 4.</li>
      </ul>
      <p>Bersama-sama: untuk ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}, kedua-dua koordinat menokok, jadi zarah bergerak ke kanan dan ke atas. Untuk 1 &lt; <i>t</i> &lt; 2 ia bergerak ke kiri dan ke bawah. Pusingan dalam satu koordinat bukan berhenti: pada <i>t</i> = ${M.TURN_X} zarah membalikkan arah kiri–kanannya sambil masih bergerak ke bawah.</p>`,
    cam: cam('motion', 23, { az: -6, dy: 0.3 }), lit: 'mPoint', look: {}, scene: 'motion',
    fig: "Satu zarah, dan kedua-dua koordinatnya",
  },
  {
    kicker: '4.3', title: "Fungsi parametrik dan kadar perubahan", sub: "Δx/Δt, Δy/Δt, dan nisbahnya",
    body: `
      <p class="lede">Pada satu selang masa, setiap koordinat mempunyai <b>kadar perubahan purata</b> tersendiri. Nisbahnya ialah kadar perubahan purata <i>y</i> terhadap <i>x</i>: kecerunan perentas antara dua kedudukan.</p>
      <div class="eq">${tex(String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t} = \frac{y(b) - y(a)}{x(b) - x(a)}`)}</div>
      <p>Bagi zarah dalam 4.2 pada ${tex.inline(String.raw`${M.R_A} \le t \le ${M.R_B}`)}: ia bergerak dari (${g(M.mx(M.R_A))}, ${g(M.my(M.R_A))}) ke (${g(M.mx(M.R_B))}, ${g(M.my(M.R_B))}), jadi</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \frac{\Delta x}{\Delta t} = \frac{${n(M.mx(M.R_B))} - ${n(M.mx(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DXR)} \\ \frac{\Delta y}{\Delta t} = \frac{${n(M.my(M.R_B))} - ${n(M.my(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DYR)} \\ \frac{\Delta y}{\Delta x} = \frac{${n(DYR)}}{${n(DXR)}} = ${n(DYR / DXR)} \end{gathered}`)}</div>
      <p>Secara purata zarah bergerak ${g(DXR)} unit ke kanan dan ${g(DYR)} unit ke atas setiap saat, dan ${g(DYR / DXR)} unit ke atas bagi setiap unit ke kanan. Pada ${tex.inline(String.raw`${M.R_A2} \le t \le ${M.R_B2}`)} kadarnya ialah ${g(DXR2)} dan ${g(DYR2)}: ke kiri dan ke atas, dan kecerunan perentas ialah ${tex.inline(String.raw`-\tfrac{4}{3}`)}.</p>
      <p>Tanda memberi arah: Δ<i>x</i>/Δ<i>t</i> positif bermaksud ke kanan, Δ<i>y</i>/Δ<i>t</i> positif bermaksud ke atas. Apabila Δ<i>x</i> = 0 nisbah itu tidak tertakrif dan perentas tegak, seperti pada [1, 3], tempat <i>x</i> bermula dan berakhir pada ${g(M.mx(1))}.</p>
      <p>Rajah menggelongsorkan selang satu saat [<i>t</i>, <i>t</i> + 1] di sepanjang lintasan. Semakin pendek selang itu, semakin hampir perentasnya kepada arah yang dituju zarah pada detik itu.</p>`,
    cam: cam('rates', 14.5, { az: 8 }), lit: 'rChord', look: {}, scene: 'rates',
    fig: "Perentas pada selang satu saat",
  },
  {
    kicker: '4.4', title: "Bulatan dan garis lurus yang ditakrifkan secara parametrik", sub: "berpusing, dan terus lurus",
    body: `
      <p class="lede">Satu titik pada sudut <i>t</i> pada bulatan berjejari <i>r</i> mengelilingi (<i>h</i>, <i>k</i>) ialah ${tex.inline(String.raw`(h + r\cos t,\ k + r\sin t)`)}. Apabila <i>t</i> bergerak dari 0 hingga 2π, ia mengelilingi sekali, <b>lawan arah jam</b>, bermula pada titik paling kanan.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.CIRC.h} + ${M.CIRC.r}\cos t \\ y(t) = ${M.CIRC.k} + ${M.CIRC.r}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>Ini ialah bulatan ${tex.inline(String.raw`(x - ${M.CIRC.h})^2 + (y - ${M.CIRC.k})^2 = ${M.CIRC.r ** 2}`)}, kerana ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}. Menukar tanda sebutan sinus, ${tex.inline(String.raw`y(t) = ${M.CIRC.k} - ${M.CIRC.r}\sin t`)}, melukis bulatan yang sama <b>ikut arah jam</b>; menjalankan <i>t</i> pada [0, π] hanya melukis separuhnya.</p>
      <p>Satu <b>tembereng</b> dari (<i>x</i>₁, <i>y</i>₁) ke (<i>x</i>₂, <i>y</i>₂) dilukis pada kadar yang tetap apabila <i>t</i> bergerak dari 0 hingga 1:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = x_1 + (x_2 - x_1)\,t \\ y(t) = y_1 + (y_2 - y_1)\,t \end{gathered}`)}</div>
      <p>Dari <i>A</i>(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])}) ke <i>B</i>(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])}): ${tex.inline(String.raw`x(t) = ${n(M.SEG.A[0])} + ${SEGD[0]}t`)}, ${tex.inline(String.raw`y(t) = ${n(M.SEG.A[1])} + ${SEGD[1]}t`)}. Pada <i>t</i> = ½ titik itu ialah titik tengah (${g(M.sx(0.5))}, ${g(M.sy(0.5))}). Pada selang masa [<i>t</i>₁, <i>t</i>₂], gantikan <i>t</i> dengan ${tex.inline(String.raw`\frac{t - t_1}{t_2 - t_1}`)}.</p>
      <p>Membiarkan <i>t</i> mengambil setiap nilai nyata memanjangkan tembereng itu menjadi seluruh <b>garis</b>. Kecerunannya ialah nisbah kadar, ${SEGD[1]}/${SEGD[0]} = ${g(SEGD[1] / SEGD[0])}, sama pada setiap <i>t</i>: itulah yang menjadikannya garis lurus.</p>`,
    cam: cam('circ', 14.5, { az: -8 }), lit: 'cTurn', look: {}, scene: 'circ',
    fig: "Bulatan dan tembereng, dibuat berparameter",
  },
  {
    kicker: '4.5', title: "Fungsi yang ditakrifkan secara tersirat", sub: "persamaan dalam x dan y, tidak diselesaikan untuk salah satunya",
    body: `
      <p class="lede">Persamaan dalam <i>x</i> dan <i>y</i> mentakrifkan lengkung secara <b>tersirat</b>: lengkung ialah setiap titik yang koordinatnya menjadikan persamaan itu benar. Tiada pemboleh ubah yang perlu ditulis sebagai fungsi yang lain.</p>
      <div class="eq">${tex(String.raw`x^2 - xy + y^2 = ${M.IMP_C}`)}</div>
      <p>Untuk menguji satu titik, gantikannya: (1, 2) memberi 1 − 2 + 4 = 3, jadi ia berada pada lengkung; (1, 1) memberi 1, jadi ia tidak. Lengkung melalui enam titik berkoordinat integer, ditandakan pada rajah.</p>
      <p>Untuk mencari titik di atas <i>x</i> yang diberi, selesaikan untuk <i>y</i>. Sebagai kuadratik dalam <i>y</i>, ${tex.inline(String.raw`y^2 - xy + (x^2 - 3) = 0`)}, jadi</p>
      <div class="eq">${tex(String.raw`y = \frac{x \pm \sqrt{12 - 3x^2}}{2}`)}</div>
      <p>Pada <i>x</i> = 1 itu ialah ${tex.inline(String.raw`(1 \pm 3)/2`)}: <i>y</i> = ${g(M.yUp(1))} atau ${g(M.yDn(1))}. Garis mencancang <i>x</i> = <i>a</i> dalam rajah bertemu lengkung dua kali untuk −${M.IMP_X} &lt; <i>a</i> &lt; ${M.IMP_X}, jadi <i>y</i> bukan fungsi <i>x</i>; separuh atas dan separuh bawah masing-masing ialah fungsi. Kedua-duanya bercantum di tempat punca kuasa dua ialah 0, pada <i>x</i> = ±${M.IMP_X}: titik paling kanan ialah (${M.IMP_X}, ${g(M.yUp(M.IMP_X))}) dan paling kiri (−${M.IMP_X}, ${g(M.yUp(-M.IMP_X))}). Di luar keduanya ${tex.inline(String.raw`12 - 3x^2 < 0`)} dan tiada titik langsung.</p>
      <p>Menukar <i>x</i> dan <i>y</i> tidak mengubah persamaan, jadi lengkung simetri merentasi garis <i>y</i> = <i>x</i>: titik teratasnya ialah (1, 2), cermin kepada (2, 1). Lengkung itu ialah elips, condong 45°.</p>`,
    cam: cam('impl', 14.5, { az: 8 }), lit: 'iLine', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3, dipotong oleh x = a",
  },
  {
    kicker: '4.6', title: "Keratan kon", sub: "parabola, elips, hiperbola",
    body: `
      <p class="lede">Hiriskan kon berganda dengan satah dan tepi potongan itu ialah <b>keratan kon</b>: elips (bulatan jika satah itu mendatar), parabola jika satah itu selari dengan sisi kon, hiperbola jika ia memotong kedua-dua separuh. Setiap satu mempunyai persamaan darjah kedua dalam <i>x</i> dan <i>y</i>.</p>
      <p>Dalam bentuk piawai, dengan bucu atau pusat pada (<i>h</i>, <i>k</i>), parabola, elips dan hiperbola ialah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (x - h)^2 = 4p(y - k) \\ \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1 \\ \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \end{gathered}`)}</div>
      ${rows(['', 'here', 'features'], [
        ['parabola', tex.inline(String.raw`x^2 = 4y`), `bucu (0, 0), fokus (0, ${M.PARA.p}), direktriks <i>y</i> = −${M.PARA.p}`],
        ['ellipse', tex.inline(String.raw`\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1`), `pusat (0, 0), paksi ${2 * M.ELL.a} dan ${2 * M.ELL.b}, fokus (±√5, 0)`],
        ['hyperbola', tex.inline(String.raw`\tfrac{x^2}{4} - y^2 = 1`), `bucu (±${M.HYP.a}, 0), asimptot <i>y</i> = ±½<i>x</i>`]])}
      <p>Setiap kon juga ialah set titik dengan sifat jarak, yang diukur oleh rajah apabila <i>P</i> bergerak. Pada parabola, <i>P</i> sama jauh dari fokus dan dari direktriks. Pada elips, jarak ke kedua-dua fokus berjumlah ${2 * M.ELL.a}, paksi panjang. Pada hiperbola, ia berbeza sebanyak ${2 * M.HYP.a}. Bagi kedua-duanya, fokus terletak pada jarak <i>c</i> dari pusat, dengan ${tex.inline(String.raw`c^2 = a^2 - b^2`)} untuk elips dan ${tex.inline(String.raw`c^2 = a^2 + b^2`)} untuk hiperbola.</p>
      <p>Cabang hiperbola menghampiri garis ${tex.inline(String.raw`y - k = \pm\frac{b}{a}(x - h)`)} jauh dari pusat. Persamaan yang bukan dalam bentuk piawai diubah ke bentuk itu dengan <b>penyempurnaan kuasa dua</b>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + 4y^2 - 2x - 8y + 1 = 0 \\ \Leftrightarrow\; (x - 1)^2 + 4(y - 1)^2 = 4 \\ \Leftrightarrow\; \frac{(x - 1)^2}{4} + (y - 1)^2 = 1 \end{gathered}`)}</div>
      <p>elips berpusat pada (1, 1). Sebutan kuasa dua dalam kedua-dua pemboleh ubah dengan tanda yang sama memberi elips, dengan tanda berlawanan hiperbola; kuasa dua dalam satu pemboleh ubah sahaja memberi parabola.</p>`,
    cam: cam('conic', 22.5, { az: -6, dy: -0.1 }), lit: 'kEll', look: {}, scene: 'conic',
    fig: "Tiga kon, dan jarak yang mentakrifkannya",
  },
  {
    kicker: '4.7', title: "Pemparameteran fungsi yang ditakrifkan secara tersirat", sub: "parameter untuk lengkung yang tiada parameter",
    body: `
      <p class="lede">Lengkung yang diberi oleh persamaan selalunya boleh dilukis juga oleh fungsi parametrik, yang menambah arah dan titik permulaan. Helahnya ialah identiti yang sudah terkandung dalam persamaan itu.</p>
      <p>Untuk elips ${tex.inline(String.raw`\frac{x^2}{9} + \frac{y^2}{4} = 1`)}, tetapkan ${tex.inline(String.raw`\frac{x}{3} = \cos t`)} dan ${tex.inline(String.raw`\frac{y}{2} = \sin t`)}; maka persamaan itu menjadi ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}, benar untuk setiap <i>t</i>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.ELL.a}\cos t \\ y(t) = ${M.ELL.b}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>Rajah membina setiap titik daripada dua bulatan: sinar pada sudut <i>t</i> bertemu bulatan berjejari ${M.ELL.a}, yang memberi <i>x</i>, dan bulatan berjejari ${M.ELL.b}, yang memberi <i>y</i>. Titik bermula pada (${M.ELL.a}, 0) dan bergerak lawan arah jam.</p>
      ${rows(['curve', 'parametrization'], [
        ["<i>y</i> = <i>f</i>(<i>x</i>)", tex.inline(String.raw`x = t,\ y = f(t)`)],
        ["<i>x</i> = <i>g</i>(<i>y</i>)", tex.inline(String.raw`x = g(t),\ y = t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\cos t,\ y = k + b\sin t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\sec t,\ y = k + b\tan t`)]])}
      <p>Hiperbola menggunakan ${tex.inline(String.raw`\sec^2 t - \tan^2 t = 1`)}. Pemparameteran tidak pernah unik: ${tex.inline(String.raw`x = \tfrac{t^2}{4} - 1,\ y = t`)} untuk ${tex.inline(String.raw`-4 \le t \le 4`)} melukis lengkung yang sama seperti ${tex.inline(String.raw`x = t^2 - 1,\ y = 2t`)} dalam 4.1, naik separuh sepantas. Malah elips condong dalam 4.5 mempunyainya, ${tex.inline(String.raw`x = \sqrt{3}\cos t - \sin t,\ y = \sqrt{3}\cos t + \sin t`)}: penggantian memberi ${tex.inline(String.raw`3\cos^2 t + 3\sin^2 t = 3`)}.</p>`,
    cam: cam('eparam', 15, { az: -8 }), lit: 'ePoint', look: {}, scene: 'eparam',
    fig: "Elips, daripada dua bulatan",
  },
  {
    kicker: '4.8', title: "Vektor", sub: "panjang dan arah",
    body: `
      <p class="lede">Satu <b>vektor</b> mempunyai magnitud dan arah, dan tiada yang lain: tempat ia dilukis tidak penting. Pada satah ia ditulis melalui komponennya, ${tex.inline(String.raw`\mathbf{v} = \langle a, b \rangle = a\mathbf{i} + b\mathbf{j}`)}, perubahan merentas dan perubahan ke atas.</p>
      <p>Vektor dari <i>P</i>(${g(M.P_FROM[0])}, ${g(M.P_FROM[1])}) ke <i>Q</i>(${g(M.P_TO[0])}, ${g(M.P_TO[1])}) ialah ${vec(PQ)}, hujung tolak pangkal. <b>Magnitud</b>nya ialah ${tex.inline(String.raw`\sqrt{${PQ[0]}^2 + (${PQ[1]})^2} = ${M.len(PQ)}`)}, dan membahagikan dengannya memberi <b>vektor unit</b> dalam arahnya, ${vec(M.scale(1 / M.len(PQ), PQ))}. Vektor bermagnitud <i>r</i> pada sudut arah θ ialah ${tex.inline(String.raw`\langle r\cos\theta, r\sin\theta \rangle`)}.</p>
      <p>Dengan <b>u</b> = ${vec(M.VU)} dan <b>v</b> = ${vec(M.VV)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{u} + \mathbf{v} = \langle ${UV[0]}, ${UV[1]} \rangle \\ \mathbf{u} - \mathbf{v} = \langle ${UMV[0]}, ${n(UMV[1])} \rangle \\ ${M.VK}\mathbf{u} = \langle ${M.VK * M.VU[0]}, ${M.VK * M.VU[1]} \rangle \qquad |\mathbf{u} + \mathbf{v}| = ${M.len(UV)} \end{gathered}`)}</div>
      <p>Penambahan ialah meletakkannya <b>hujung ke pangkal</b>: gelongsorkan <b>v</b> supaya bermula di tempat <b>u</b> berakhir, dan hasil tambah itu bermula dari pangkal yang satu hingga hujung yang lain. Menyekalakan dengan <i>k</i> mendarab panjang dengan |<i>k</i>| dan membalikkan arah jika <i>k</i> &lt; 0.</p>
      <p><b>Hasil darab skalar</b> mendarab komponen yang sepadan dan menambah: ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = ${M.VU[0]}(${M.VV[0]}) + ${M.VU[1]}(${M.VV[1]}) = ${M.VDOT}`)}. Ia memberi sudut antara dua vektor:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{|\mathbf{u}|\,|\mathbf{v}|} = \frac{${M.VDOT}}{\sqrt{10}\,\sqrt{5}} = \frac{1}{\sqrt{2}} \\ \theta = ${Math.round(M.VANG)}^\circ \end{gathered}`)}</div>
      <p>Hasil darab skalar 0 bermakna vektor itu berserenjang: ⟨1, −3⟩ · <b>u</b> = 3 − 3 = 0.</p>`,
    cam: cam('vec', 14.5, { az: 8 }), lit: 'aSum', look: {}, scene: 'vec',
    fig: "u + v, hujung ke pangkal",
  },
  {
    kicker: '4.9', title: "Fungsi bernilai vektor", sub: "vektor kedudukan yang bergerak",
    body: `
      <p class="lede"><b>Fungsi bernilai vektor</b> ${tex.inline(String.raw`\mathbf{p}(t) = \langle x(t), y(t) \rangle`)} ialah fungsi parametrik yang ditulis sebagai vektor: anak panah dari asalan ke zarah pada masa <i>t</i>.</p>
      <p>Di sini ${tex.inline(String.raw`\mathbf{p}(t) = \langle 2t,\ 4t - t^2 \rangle`)} untuk ${tex.inline(String.raw`${M.VT0} \le t \le ${M.VT1}`)}. Komponen-<i>x</i>nya sentiasa menokok, jadi zarah sentiasa bergerak ke kanan; komponen-<i>y</i>nya naik ke ${g(M.vy(2))} pada <i>t</i> = 2, kemudian turun. Pada <i>t</i> = 2 zarah berada ${tex.inline(String.raw`|\mathbf{p}(2)| = \sqrt{4^2 + 4^2} = 4\sqrt{2}`)} dari asalan.</p>
      <p>Perubahan kedudukan antara dua masa juga ialah vektor, iaitu <b>sesaran</b>: ${tex.inline(String.raw`\mathbf{p}(b) - \mathbf{p}(a)`)}. Dari <i>t</i> = ${M.V_A} hingga <i>t</i> = ${M.V_B}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{p}(${M.V_B}) - \mathbf{p}(${M.V_A}) = \langle ${PB[0]}, ${PB[1]} \rangle - \langle ${PA[0]}, ${PA[1]} \rangle \\ = \langle ${DP[0]}, ${DP[1]} \rangle \end{gathered}`)}</div>
      <p>Dibahagi dengan ${M.V_B - M.V_A} saat yang diambil, itu ialah <b>kadar perubahan purata</b> bagi <b>p</b>, ${vec(AVV)} sesaat: secara purata ${g(AVV[0])} unit ke kanan dan tiada perubahan bersih dalam ketinggian, walaupun zarah itu naik dan turun di antaranya.</p>
      <p>Anak panah merah dalam rajah ialah sesaran pada saat berikutnya, ${tex.inline(String.raw`\mathbf{p}(t + 1) - \mathbf{p}(t)`)}. Komponen-<i>x</i>nya sentiasa 2; komponen-<i>y</i>nya, ${tex.inline(String.raw`3 - 2t`)}, mengecil dan menjadi negatif apabila lintasan mencapai puncak.</p>`,
    cam: cam('vfun', 14.5, { az: -8 }), lit: 'fDisp', look: {}, scene: 'vfun',
    fig: "p(t), dan perubahannya dalam satu saat",
  },
  {
    kicker: '4.10', title: "Matriks", sub: "baris kali lajur",
    body: `
      <p class="lede">Satu <b>matriks</b> ialah tatasusunan nombor berbentuk segi empat tepat; matriks <i>m</i> × <i>n</i> mempunyai <i>m</i> baris dan <i>n</i> lajur. Dua matriks boleh didarab apabila yang pertama mempunyai lajur sebanyak baris yang kedua: (<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) ialah <i>m</i> × <i>p</i>.</p>
      <p>Setiap unsur hasil darab ialah hasil darab skalar: baris <i>i</i> yang pertama dengan lajur <i>j</i> yang kedua. Dengan</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A = ${mt(M.MA)}, \quad B = ${mt(M.MB)} \\ AB = ${mt(M.MAB)}, \quad BA = ${mt(M.MBA)} \end{gathered}`)}</div>
      <p>unsur kiri atas <i>AB</i> ialah ${tex.inline(String.raw`${M.MA[0][0]}(${M.MB[0][0]}) + ${M.MA[0][1]}(${M.MB[1][0]}) = ${M.MAB[0][0]}`)}. Susunan penting: <i>AB</i> ≠ <i>BA</i>.</p>
      <p><b>Penentu</b> matriks 2 × 2 ialah satu nombor:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc \\ \det A = ${M.MA[0][0]}(${M.MA[1][1]}) - ${M.MA[0][1]}(${M.MA[1][0]}) = ${DA} \end{gathered}`)}</div>
      <p>Nilai mutlaknya ialah <b>luas segi empat selari</b> yang direntangi oleh kedua-dua lajurnya, di sini ⟨${M.MA[0][0]}, ${M.MA[1][0]}⟩ dan ⟨${M.MA[0][1]}, ${M.MA[1][1]}⟩: ${DA} unit persegi, yang disahkan oleh petak grid di bawah rajah. Menggelongsorkan lajur kedua di sepanjang yang pertama mengubah bentuk tetapi bukan tapak atau tinggi, jadi luasnya kekal ${DA}, begitu juga ad − bc. Penentu bersifat darab: ${tex.inline(String.raw`\det(AB) = \det A \cdot \det B = ${DA}(${M.det(M.MB)}) = ${M.det(M.MAB)}`)}.</p>`,
    cam: cam('mat', 14.5, { az: 8 }), lit: 'dArea', look: {}, scene: 'mat',
    fig: "Penentu sebagai luas",
  },
  {
    kicker: '4.11', title: "Songsang dan penentu matriks", sub: "membuat asal matriks, apabila boleh dibuat asal",
    body: `
      <p class="lede"><b>Identiti</b> ${tex.inline(String.raw`I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}`)} tidak mengubah apa-apa yang didarabnya. <b>Songsang</b> <i>A</i> ialah matriks ${tex.inline(String.raw`A^{-1}`)} dengan ${tex.inline(String.raw`AA^{-1} = A^{-1}A = I`)}. Untuk matriks 2 × 2, tukar pepenjuru, negatifkan dua unsur yang lain dan bahagi dengan penentu:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\ ${mt(M.MA)}^{-1} = \frac{1}{${DA}}${mt(ADJ)} \\ = ${mt(M.MAI)} \end{gathered}`)}</div>
      <p>Songsang wujud tepat apabila <b>penentu <i>A</i> ≠ 0</b>. Dalam rajah, <i>A</i> membawa segi empat sama unit ke segi empat selari berluas ${DA}, dan ${tex.inline(String.raw`A^{-1}`)} membawanya pulang, mengecilkan luas dengan faktor yang sama: ${tex.inline(String.raw`\det(A^{-1}) = 1/${DA}`)}. Matriks ${tex.inline(mt(M.MS))} mempunyai penentu ${M.det(M.MS)}: lajurnya menuju arah yang sama, ia meratakan segi empat sama ke atas satu garis, dan tiada matriks yang dapat meratakannya semula.</p>
      <p>Songsang menyelesaikan satu sistem. ${tex.inline(String.raw`3x + y = ${M.SYS_B[0]}`)} dan ${tex.inline(String.raw`x + 2y = ${M.SYS_B[1]}`)} ialah <i>A</i>⟨<i>x</i>, <i>y</i>⟩ = ⟨${M.SYS_B[0]}, ${M.SYS_B[1]}⟩, jadi</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1}${cv(M.SYS_B)} \\ = \frac{1}{${DA}}\begin{bmatrix} ${ADJ[0][0]}(${M.SYS_B[0]}) ${ADJ[0][1] < 0 ? '-' : '+'} ${Math.abs(ADJ[0][1])}(${M.SYS_B[1]}) \\ ${n(ADJ[1][0])}(${M.SYS_B[0]}) + ${ADJ[1][1]}(${M.SYS_B[1]}) \end{bmatrix} = ${cv(M.SYS_X)} \end{gathered}`)}</div>
      <p>Semak: 3(${g(M.SYS_X[0])}) + ${g(M.SYS_X[1])} = ${M.SYS_B[0]} dan ${g(M.SYS_X[0])} + 2(${g(M.SYS_X[1])}) = ${M.SYS_B[1]}. Apabila penentu = 0, sistem itu tiada penyelesaian atau mempunyai penyelesaian tak terhingga, tidak pernah tepat satu.</p>`,
    cam: cam('inv', 21, { dx: 0.5, az: -6 }), lit: 'nSquare', look: {}, scene: 'inv',
    fig: "A, kemudian A⁻¹; dan matriks tanpa songsang",
  },
  {
    kicker: '4.12', title: "Penjelmaan linear dan matriks", sub: "lajur ialah tempat i dan j pergi",
    body: `
      <p class="lede"><b>Penjelmaan linear</b> pada satah menghantar setiap vektor ⟨<i>x</i>, <i>y</i>⟩ kepada ⟨<i>ax</i> + <i>by</i>, <i>cx</i> + <i>dy</i>⟩. Itu ialah pendaraban dengan matriks ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, dan ia ditentukan oleh apa yang dilakukannya pada dua vektor: lajur pertamanya ialah tempat ${tex.inline(String.raw`\mathbf{i} = \langle 1, 0 \rangle`)} pergi, lajur keduanya tempat ${tex.inline(String.raw`\mathbf{j} = \langle 0, 1 \rangle`)} pergi.</p>
      <p>Penjelmaan linear mengekalkan asalan, garis tetap lurus dan garis selari tetap selari, dan menghormati hasil tambah dan gandaan: ${tex.inline(String.raw`L(\mathbf{u} + \mathbf{v}) = L(\mathbf{u}) + L(\mathbf{v})`)}, ${tex.inline(String.raw`L(k\mathbf{u}) = kL(\mathbf{u})`)}.</p>
      <p>Memutarkan satah lawan arah jam sebanyak θ menghantar <b>i</b> kepada ⟨cos θ, sin θ⟩ dan <b>j</b> kepada ⟨−sin θ, cos θ⟩, jadi</p>
      <div class="eq">${tex(String.raw`\begin{gathered} R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\ R_{${M.ROT}^\circ}${cv(M.LP)} = ${mt(M.R90)}${cv(M.LP)} = ${cv(M.app(M.R90, M.LP))} \end{gathered}`)}</div>
      ${rows(['transformation', 'matrix', 'det'], [
        [`putaran sebanyak ${M.ROT}°`, tex.inline(mt(M.R90)), String(M.det(M.R90))],
        ["pantulan pada paksi-<i>x</i>", tex.inline(mt(M.REFL_X)), g(M.det(M.REFL_X))],
        [`pembesaran sebanyak ${M.DIL}`, tex.inline(mt([[M.DIL, 0], [0, M.DIL]])), String(M.DIL ** 2)],
        ["regangan mengufuk sebanyak 2", tex.inline(mt([[2, 0], [0, 1]])), '2']])}
      <p>Penentu ialah faktor yang menyekalakan setiap luas oleh penjelmaan itu. Putaran dan pantulan mengekalkan luas (|penentu| = 1); pembesaran sebanyak ${M.DIL} mendarabnya dengan ${M.DIL ** 2}. Penentu negatif bermakna satah telah dibalikkan: <b>i</b> dan <b>j</b> bertukar susunan mengelilingi asalan.</p>`,
    cam: cam('lin', 14.5, { az: -8 }), lit: 'lCols', look: {}, scene: 'lin',
    fig: "Satu putaran, melalui lajurnya",
  },
  {
    kicker: '4.13', title: "Matriks sebagai fungsi", sub: "gubahan ialah pendaraban",
    body: `
      <p class="lede">Matriks ialah fungsi: vektor masuk, vektor keluar. Melakukan satu penjelmaan selepas yang lain ialah <b>gubahan</b>, dan matriksnya ialah hasil darab, dengan yang digunakan dahulu ditulis di sebelah <b>kanan</b>.</p>
      <p>Biarkan <i>A</i> memutar satah 90° dan <i>B</i> meregangkannya secara mengufuk sebanyak 2. Menggunakan <i>A</i> dahulu, kemudian <i>B</i>, ialah ${tex.inline(String.raw`B(A\mathbf{x}) = (BA)\mathbf{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} BA = ${mt(M.CB)}${mt(M.CA)} = ${mt(M.CBA)} \\ AB = ${mt(M.CAB)} \end{gathered}`)}</div>
      <p>Ikuti ⟨${M.CP[0]}, ${M.CP[1]}⟩: <i>A</i> memutarnya menjadi ${vec(M.app(M.CA, M.CP))}, kemudian <i>B</i> meregangkannya menjadi ${vec(M.app(M.CBA, M.CP))}, sama seperti ${tex.inline(String.raw`BA${cv(M.CP)}`)}. Dalam susunan lain, <i>AB</i> menghantarnya kepada ${vec(M.app(M.CAB, M.CP))}: meregang dahulu dan memutar kemudian ialah fungsi yang berbeza.</p>
      <p>Matriks <b>songsang</b> ialah fungsi songsang: ia membuat asal penjelmaan, dan wujud hanya apabila penentu ≠ 0. Gubahan dibuat asal dalam susunan terbalik, ${tex.inline(String.raw`(BA)^{-1} = A^{-1}B^{-1} = ${mt(M.CBAI)}`)}: nyahregang, kemudian nyahputar. Menggunakan penjelmaan yang sama sebanyak <i>n</i> kali ialah kuasa ${tex.inline(String.raw`A^n`)}; empat suku pusingan membentuk satu pusingan penuh, jadi ${tex.inline(String.raw`A^4 = I`)}.</p>
      <p>Matriks juga bertindak pada benda yang bukan kedudukan. Vektor boleh menyimpan jumlah dalam setiap beberapa keadaan, dan matriks boleh memindahkannya antara keadaan, langkah demi langkah. Itulah halaman seterusnya.</p>`,
    cam: cam('comp', 14.5, { az: 8 }), lit: 'cmSquare', look: {}, scene: 'comp',
    fig: "Putar, kemudian regang: BA",
  },
  {
    kicker: '4.14', title: "Matriks yang memodelkan konteks", sub: "matriks peralihan, langkah demi langkah",
    body: `
      <p class="lede"><b>Matriks peralihan</b> memindahkan jumlah antara keadaan. Setiap lajur menyatakan ke mana kandungan satu keadaan pergi dalam satu langkah, jadi setiap lajur berjumlah 1. Mendarab <b>vektor keadaan</b> dengan matriks memberi keadaan seterusnya.</p>
      <p>Perkhidmatan kongsi basikal mempunyai dua stesen (nombor hipotesis). Setiap malam ${g(M.TM[0][0] * 100)}% basikal di <i>A</i> kekal dan ${g(M.TM[1][0] * 100)}% dikayuh ke <i>B</i>; ${g(M.TM[1][1] * 100)}% di <i>B</i> kekal dan ${g(M.TM[0][1] * 100)}% pergi ke <i>A</i>. Dengan ${M.S0[0]} basikal di setiap satu:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} T = ${mt(M.TM)} \\ T${cv(M.S0)} = ${cv(S1)} \\ T^2${cv(M.S0)} = ${cv(S2)} \end{gathered}`)}</div>
      <p>Malam ketiga memberi ${vec(S3)}. Selepas <i>n</i> malam, keadaannya ialah ${tex.inline(String.raw`T^n\mathbf{s}_0`)}. Jumlah kekal ${M.TOTAL}, kerana setiap lajur berjumlah 1. Untuk kembali satu malam, darab dengan songsang: ${tex.inline(String.raw`T^{-1} = ${mt(M.TMI)}`)}, dan ${tex.inline(String.raw`T^{-1}${cv(S1)} = ${cv(M.S0)}`)}.</p>
      <p>Palang dalam rajah menetap menuju <b>keadaan mantap</b>, keadaan yang tidak diubah oleh <i>T</i>: ${tex.inline(String.raw`T\mathbf{s} = \mathbf{s}`)}. Bagi keadaan itu, basikal yang meninggalkan <i>A</i> setiap malam mesti sama dengan yang tiba: ${tex.inline(String.raw`0.2a = 0.3b`)}, dengan ${tex.inline(String.raw`a + b = ${M.TOTAL}`)}, jadi ${vec(M.STEADY)}. Di sini jurang kepadanya menjadi separuh setiap malam: ${M.STEADY[0]} − <i>a</i> berjalan ${[M.S0, S1, S2, S3].map(s => g(M.STEADY[0] - s[0])).join(', ')}.</p>`,
    cam: cam('markov', 14.5, { az: -8 }), lit: 'mkA', look: {}, scene: 'markov',
    fig: "Basikal di dua stesen, malam demi malam",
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
  oPath: { text: "Setiap titik (3 sin t, 2 sin 2t) untuk 0 ≤ t ≤ 2π. Ia melalui asalan dua kali, pada t = 0 dan t = π, menuju arah yang berbeza setiap kali; kon menunjukkan arah perjalanan.", facts: () => [["julat x", `−${M.OPEN.a} hingga ${M.OPEN.a}`], ["julat y", `−${M.OPEN.b} hingga ${M.OPEN.b}`]] },
  oPoint: { text: "Titik pada masa t. x-nya berulang-alik sekali setiap pusingan manakala y-nya berulang-alik dua kali, dan itulah yang melipat lintasan menjadi angka lapan.", facts: s => [['t', g(tOpen(s), 2)], ["(x, y)", at(M.ox, M.oy, tOpen(s))]] },
  oDir: { text: `Arah yang dituju titik itu: perubahan kedudukannya dalam ${M.OPEN.dt} s berikutnya, dibahagi ${M.OPEN.dt}. Selang yang lebih pendek memberi anak panah yang hampir sama.`, facts: s => { const [a, b] = M.odir(tOpen(s)); return [['Δx/Δt', g(a, 2)], ['Δy/Δt', g(b, 2)]]; } },
  // 4.1
  pPath: { text: "Lengkung x = t² − 1, y = 2t untuk −2 ≤ t ≤ 2. Menghapuskan t memberi x = y²/4 − 1, parabola yang terbuka ke kanan.", facts: () => [['start', at(M.px, M.py, M.PT0)], ['end', at(M.px, M.py, M.PT1)]] },
  pTable: { text: "Lima baris jadual, t = −2 hingga 2. Apabila disambung mengikut susunan t, ia melakar lengkung dan arahnya.", facts: () => M.P_T.map(t => [`t = ${g(t)}`, at(M.px, M.py, t)]) },
  pPoint: { text: "Titik (x(t), y(t)) apabila t bertambah. Ia bergerak ke atas sepanjang masa, kerana y = 2t menokok; ia bergerak ke kiri sehingga t = 0 dan ke kanan selepas itu.", facts: s => [['t', g(tParam(s), 2)], ["(x, y)", at(M.px, M.py, tParam(s))]] },
  // 4.2
  mPath: { text: "Lintasan zarah pada 0 ≤ t ≤ 4, dengan kedudukannya pada setiap saat bulat.", facts: () => M.M_T.map(t => [`t = ${t}`, at(M.mx, M.my, t)]) },
  mPoint: { text: "Zarah. Baca gerakan kiri–kanannya daripada x(t) dan gerakan atas–bawahnya daripada y(t), secara berasingan.", facts: s => { const t = tMotion(s); return [['t', g(t, 2)], ["(x, y)", at(M.mx, M.my, t)], ['moving', `${M.goesX(t)}, ${M.goesY(t)}`]]; } },
  mX: { text: "x(t) = t² − 4t + 5 melawan t. Menyusut sehingga t = 2, menokok selepas itu: zarah bergerak ke kiri, kemudian ke kanan. Minimum, x = 1, ialah titik paling kiri.", facts: s => [['x(t)', g(M.mx(tMotion(s)), 2)]] },
  mY: { text: "y(t) = t³ − 6t² + 9t melawan t. Menokok sehingga t = 1, menyusut sehingga t = 3, menokok semula: naik, turun, naik.", facts: s => [['y(t)', g(M.my(tMotion(s)), 2)]] },
  // 4.3
  rPath: { text: "Zarah dalam 4.2, x = t² − 4t + 5, y = t³ − 6t² + 9t.", facts: () => [['p(2)', at(M.mx, M.my, 2)], ['p(4)', at(M.mx, M.my, 4)]] },
  rWorked: { text: `Perentas dari t = ${M.R_A} ke t = ${M.R_B}. Δx/Δt = ${g(DXR)}, Δy/Δt = ${g(DYR)}, jadi kecerunannya ialah ${g(DYR / DXR)}.`, facts: () => [['Δx/Δt', g(DXR)], ['Δy/Δt', g(DYR)], ['Δy/Δx', g(DYR / DXR)]] },
  rChord: { text: "Perentas dari p(t) ke p(t + 1). Kecerunannya ialah kadar perubahan purata y terhadap x pada saat itu: (Δy/Δt)/(Δx/Δt).", facts: s => { const a = tRates(s), b = a + 1, dx = M.mx(b) - M.mx(a), dy = M.my(b) - M.my(a); return [['interval', `[${g(a, 2)}, ${g(b, 2)}]`], ['Δy/Δx', Math.abs(dx) < 1e-6 ? "tidak tertakrif (menegak)" : g(dy / dx, 2)]]; } },
  rLegs: { text: "Perubahan merentas, Δx, dan perubahan ke atas, Δy, dalam satu saat. Dalam satu saat ia juga ialah kadar purata Δx/Δt dan Δy/Δt.", facts: s => { const a = tRates(s); return [["Δx", g(M.mx(a + 1) - M.mx(a), 2)], ["Δy", g(M.my(a + 1) - M.my(a), 2)]]; } },
  // 4.4
  cCircle: { text: `Bulatan berjejari ${M.CIRC.r} mengelilingi (${M.CIRC.h}, ${M.CIRC.k}): (x − ${M.CIRC.h})² + (y − ${M.CIRC.k})² = ${M.CIRC.r ** 2}. Kon menunjukkan arah lawan arah jam.`, facts: () => [['centre', `(${M.CIRC.h}, ${M.CIRC.k})`], ['radius', `${M.CIRC.r}`]] },
  cTurn: { text: "Titik (h + r cos t, k + r sin t) dan jejarinya. Sudut t diukur lawan arah jam dari arah ke kanan.", facts: s => [['t', g(tCirc(s), 2)], ["(x, y)", at(M.cx, M.cy, tCirc(s))]] },
  cSeg: { text: `Tembereng dari A ke B: x = −3 + 8t, y = −2 + 4t untuk 0 ≤ t ≤ 1. Kecerunannya ialah ${SEGD[1]}/${SEGD[0]}.`, facts: () => [['A', `(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})`], ['B', `(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})`]] },
  cMove: { text: "Titik A + t(B − A), bergerak pada kadar tetap dari A (t = 0) ke B (t = 1).", facts: s => { const t = M.smooth(0.04, 0.92, P('circ', s)); return [['t', g(t, 2)], ["(x, y)", at(M.sx, M.sy, t)]]; } },
  // 4.5
  iCurve: { text: "Semua titik dengan x² − xy + y² = 3: elips, condong 45°, simetri merentasi y = x.", facts: () => [["x dari", `−${M.IMP_X} hingga ${M.IMP_X}`], ['rightmost', `(${M.IMP_X}, ${g(M.yUp(M.IMP_X))})`]] },
  iPts: { text: "Enam titik berkoordinat integer. Setiap satu memuaskan persamaan dengan tepat.", facts: () => M.IMP_PTS.map(([x, y]) => [`(${g(x)}, ${g(y)})`, `${g(M.imp(x, y))}`]) },
  iLine: { text: "Garis x = a menyilang lengkung pada y = (a ± √(12 − 3a²))/2: dua nilai y bagi satu x, yang atas (merah) dan yang bawah (biru).", facts: s => { const a = M.impA(P('impl', s)); return [['a', g(a, 2)], ["y atas", g(M.yUp(a), 2)], ["y bawah", g(M.yDn(a), 2)]]; } },
  // 4.6
  kPara: { text: "y = x²/4, atau x² = 4y. Setiap titik P sama jauh dari fokus (0, 1) dan dari direktriks y = −1.", facts: s => { const x = 3 * Math.sin(2 * Math.PI * P('conic', s)), y = M.para(x); return [["ke fokus", g(M.dist([x, y], [0, M.PARA.p]), 2)], ["ke direktriks", g(y + M.PARA.p, 2)]]; } },
  kEll: { text: `x²/9 + y²/4 = 1. Dari mana-mana titik P, jarak ke fokus (±√5, 0) berjumlah ${2 * M.ELL.a}, panjang paksi panjang.`, facts: s => { const t = 2 * Math.PI * P('conic', s), p = [M.ex(t), M.ey(t)], a = M.dist(p, [-M.ELL_C, 0]), b = M.dist(p, [M.ELL_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ + d₂", g(a + b, 2)]]; } },
  kHyp: { text: `x²/4 − y² = 1, dua cabang antara asimptot y = ±x/2. Dari mana-mana titik P, jarak ke fokus (±√5, 0) berbeza sebanyak ${2 * M.HYP.a}.`, facts: s => { const y = 1.8 * Math.sin(2 * Math.PI * P('conic', s)), p = [M.hypX(y), y], a = M.dist(p, [-M.HYP_C, 0]), b = M.dist(p, [M.HYP_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ − d₂", g(a - b, 2)]]; } },
  // 4.7
  eCurve: { text: "Elips x²/9 + y²/4 = 1, dilukis lawan arah jam dari (3, 0) oleh x = 3 cos t, y = 2 sin t.", facts: () => M.E_T.map((t, i) => [["t = 0", "t = π/2", "t = π", "t = 3π/2"][i], at(M.ex, M.ey, t)]) },
  eCircles: { text: "Bulatan berjejari 3 dan 2 serta sinar pada sudut t. Bulatan besar memberi x titik itu, yang kecil memberi y-nya.", facts: s => [['t', g(tEll(s), 2)]] },
  ePoint: { text: "Titik (3 cos t, 2 sin t): tepat di bawah atau di atas tempat sinar bertemu bulatan besar, dan sejajar dengan tempat ia bertemu bulatan kecil.", facts: s => [['t', g(tEll(s), 2)], ["(x, y)", at(M.ex, M.ey, tEll(s))]] },
  // 4.8
  aU: { text: "u = ⟨3, 1⟩: 3 merentas, 1 ke atas. Sudut arahnya kira-kira 18.4°.", facts: () => [['|u|', `√10 ≈ ${M.len(M.VU).toFixed(3)}`]] },
  aV: { text: "v = ⟨1, 2⟩. Menggerakkannya tidak mengubahnya: panjang dan arah yang sama di mana sahaja ia dilukis.", facts: () => [['|v|', `√5 ≈ ${M.len(M.VV).toFixed(3)}`]] },
  aSum: { text: "u + v = ⟨3 + 1, 1 + 2⟩ = ⟨4, 3⟩, dari pangkal u ke hujung v apabila v bermula di tempat u berakhir.", facts: () => [["u + v", vec(UV)], ["|u + v|", `${M.len(UV)}`]] },
  aAngle: { text: "Sudut antara u dan v, daripada hasil darab skalar: cos θ = 5/(√10 · √5) = 1/√2.", facts: () => [["u · v", `${M.VDOT}`], ['θ', `${Math.round(M.VANG)}°`]] },
  // 4.9
  fPath: { text: "Lintasan zarah, p(t) = ⟨2t, 4t − t²⟩, dengan kedudukannya pada setiap saat bulat.", facts: () => [0, 1, 2, 3, 4].map(t => [`p(${t})`, vec(M.vp(t))]) },
  fPos: { text: "Vektor kedudukan p(t): komponennya ialah koordinat zarah.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t)', vec(M.vp(t).map(v => +v.toFixed(2)))], ['|p(t)|', g(M.len(M.vp(t)), 2)]]; } },
  fDisp: { text: "Sesaran pada saat berikutnya, p(t + 1) − p(t) = ⟨2, 3 − 2t⟩: sentiasa 2 ke kanan; ke atas selagi 3 − 2t > 0, ke bawah selepas itu.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t + 1) − p(t)', `⟨2, ${g(3 - 2 * t, 2)}⟩`]]; } },
  // 4.10
  dArea: { text: `Segi empat selari pada lajur matriks. Luasnya ialah |ad − bc|: ${DA} pada setiap saat, kerana menggelongsorkan satu sisi di sepanjang yang lain mengekalkan tapak dan tinggi.`, facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['matrix', mtxt(A)], ["ad − bc", g(M.det(A), 2)]]; } },
  dCols: { text: "Dua lajur matriks, dilukis sebagai vektor dari asalan. Yang merah kekal ⟨3, 1⟩; yang biru menggelongsor di sepanjangnya.", facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [["lajur 1", vec([A[0][0], A[1][0]])], ["lajur 2", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  // 4.11
  nSquare: { text: `Segi empat sama unit dan kertas di dalamnya, dibawa dari I ke A dan kembali. A mendarab setiap luas dengan ${DA}; A⁻¹ membahaginya dengan ${DA}.`, facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['matrix', mtxt(A)], ['area', g(M.det(A), 2)]]; } },
  nCols: { text: "Tempat i dan j mendarat: lajur matriks yang membawanya.", facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  nSing: { text: "Matriks [[2, 1], [4, 2]]: lajurnya ⟨2, 4⟩ dan ⟨1, 2⟩ terletak pada satu garis, jadi segi empat sama diratakan menjadi tembereng berluas 0. Banyak titik mendarat pada titik yang sama, jadi tiada apa yang dapat menghantarnya kembali.", facts: () => [['det', `${M.det(M.MS)}`], ['inverse', 'none']] },
  // 4.12
  lSquare: { text: "Segi empat sama unit dan grid di sekelilingnya, diputar bersama satah. Panjang, sudut dan luas dikekalkan.", facts: s => [['θ', `${g(M.rotDeg(P('lin', s)), 1)}°`], ['det', '1']] },
  lCols: { text: "Imej i dan j. Ia ialah lajur matriks: ⟨cos θ, sin θ⟩ dan ⟨−sin θ, cos θ⟩.", facts: s => { const A = M.rot(M.rotDeg(P('lin', s))); return [['L(i)', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['L(j)', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  lPoint: { text: `⟨3, 1⟩ = 3i + j, jadi imejnya ialah 3L(i) + L(j). Pada ${M.ROT}° itu ialah 3⟨0, 1⟩ + ⟨−1, 0⟩ = ⟨−1, 3⟩.`, facts: s => { const p = M.app(M.rot(M.rotDeg(P('lin', s))), M.LP); return [['image', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.13
  cmSquare: { text: "Segi empat sama unit melalui A (suku pusingan), kemudian B (gandakan setiap x). Hasilnya ialah segi empat sama di bawah matriks tunggal BA.", facts: s => { const u = P('comp', s); return [['stage', M.compStage(u)], ['matrix', mtxt(M.compM(u))]]; } },
  cmCols: { text: "Imej i dan j: lajur matriks setakat ini. Di bawah BA ia ialah ⟨0, 1⟩ dan ⟨−2, 0⟩.", facts: s => { const A = M.compM(P('comp', s)); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  cmPoint: { text: "⟨1, 2⟩ diputar oleh A kepada ⟨−2, 1⟩, kemudian diregangkan oleh B kepada ⟨−4, 1⟩. Dalam susunan lain, AB, ia akan mendarat di ⟨−2, 2⟩.", facts: s => { const p = M.app(M.compM(P('comp', s)), M.CP); return [['now', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.14
  mkA: { text: `Basikal di A setiap pagi. Daripada basikal A, ${g(M.TM[0][0] * 100)}% kekal; ${g(M.TM[0][1] * 100)}% daripada B tiba.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["di A", g(M.stateN(d)[0], 2)]]; } },
  mkB: { text: `Basikal di B setiap pagi. Daripada basikal B, ${g(M.TM[1][1] * 100)}% kekal; ${g(M.TM[1][0] * 100)}% daripada A tiba.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["di B", g(M.stateN(d)[1], 2)]]; } },
  mkSteady: { text: `Keadaan mantap ⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩: ${g(M.TM[1][0] * 100)}% daripada ${M.STEADY[0]} meninggalkan A, dan ${g(M.TM[0][1] * 100)}% daripada ${M.STEADY[1]} tiba, ${g(M.TM[1][0] * M.STEADY[0])} setiap hala.`, facts: () => [["T s", vec(M.app(M.TM, M.STEADY))]] },
};
