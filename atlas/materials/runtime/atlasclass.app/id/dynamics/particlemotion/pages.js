// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "Bab 1", title: "Kinematika partikel", sub: "di mana, seberapa cepat, ke arah mana",
    body: `
      <p class="lede">Dinamika adalah bagian mekanika tentang benda-benda yang dipercepat. Dinamika memiliki dua bagian: <b>kinematika</b>, geometri gerak (posisi, kecepatan, percepatan, tanpa mempersoalkan penyebabnya), dan <b>kinetika</b>, yang mengaitkan gerak itu dengan gaya-gaya penyebabnya. Bab ini membahas kinematika untuk sebuah <b>partikel</b>: benda yang ukuran dan putarannya tidak berpengaruh pada pertanyaan yang diajukan.</p>
      <p>Letak sebuah partikel adalah vektor posisinya <b>r</b>(<i>t</i>). Kecepatannya adalah seberapa cepat posisi itu berubah, dan percepatannya adalah seberapa cepat kecepatan itu berubah:</p>
      <div class="eq">${tex(String.raw`\mathbf v = \frac{d\mathbf r}{dt} \qquad \mathbf a = \frac{d\mathbf v}{dt} = \frac{d^2\mathbf r}{dt^2}`)}</div>
      <p>Partikel pada gambar mengitari sebuah oval. Kecepatannya (biru) selalu sepanjang lintasan. Percepatannya (merah) tidak: di sini ia mengarah ke tengah oval sepanjang putaran, sehingga mempercepat partikel pada dua perempat putaran dan memperlambatnya pada dua perempat lainnya, sambil juga membelokkannya.</p>
      <p>Bab ini menggambarkan gerak itu dalam koordinat apa pun yang cocok untuk soalnya: sepanjang garis, dalam <i>x</i> dan <i>y</i>, sepanjang dan tegak lurus lintasan, atau keluar dari pusat yang berputar. Kemudian bab ini menghubungkan partikel dengan tali dan membandingkan dua pengamat yang bergerak.</p>`,
    cam: cam('open', 16.5, { az: -8, el: 6 }), lit: 'oAcc', look: {}, scene: 'open',
    fig: "Kecepatan sepanjang lintasan, percepatan tidak",
  },
  {
    kicker: '1.1', title: "Gerak lurus", sub: "posisi, kecepatan, dan percepatan pada garis lurus",
    body: `
      <p class="lede">Pada garis lurus, posisi adalah satu bilangan <i>s</i>, diukur dari titik asal O yang tetap, begitu juga kecepatan dan percepatan. Tandanya menunjukkan arahnya.</p>
      <div class="eq">${tex(String.raw`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} \qquad a\,ds = v\,dv`)}</div>
      <p>Hubungan ketiga diperoleh dengan mengeliminasi <i>dt</i> di antara dua hubungan pertama; hubungan ini dipakai ketika <i>a</i> diketahui sebagai fungsi posisi.</p>
      <p>Partikel di sini bergerak dengan ${tex.inline(String.raw`s = t^3 - 9t^2 + 15t`)} (m, dengan <i>t</i> dalam s) selama ${tex.inline(String.raw`0 \le t \le ${M.T1}`)}. Dengan mendiferensialkan,</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 18t + 15 = 3(t-1)(t-5) \qquad a = 6t - 18`)}</div>
      ${rows(["<i>t</i> (s)", '0', '1', '3', '5', '6'], [["<i>s</i> (m)", ...[0, 1, 3, 5, 6].map(t => g(M.s1(t)))], ["<i>v</i> (m/s)", ...[0, 1, 3, 5, 6].map(t => g(M.v1(t)))], ["<i>a</i> (m/s²)", ...[0, 1, 3, 5, 6].map(t => g(M.a1(t)))]])}
      <p>Kecepatan bernilai nol pada <i>t</i> = ${M.STOPS1[0]} s dan ${M.STOPS1[1]} s: partikel berhenti dan berbalik. Jadi <b>perpindahan</b> selama 6 s, ${tex.inline(String.raw`s(6) - s(0) = ${n(M.DISP1)}\text{ m}`)}, bukanlah <b>jarak tempuh</b>, yang menjumlahkan setiap ruas tanpa tandanya:</p>
      <div class="eq">${tex(String.raw`|${n(M.s1(1))} - 0| + |${n(M.s1(5))} - ${n(M.s1(1))}| + |${n(M.s1(6))} - (${n(M.s1(5))})| = ${n(M.DIST1)}\text{ m}`)}</div>
      <p>Laju dan percepatan tidak harus bertanda sama. Untuk 1 &lt; <i>t</i> &lt; 3 s, <i>v</i> &lt; 0 dan <i>a</i> &lt; 0: partikel bergerak ke arah −<i>s</i> dan makin cepat. Untuk 3 &lt; <i>t</i> &lt; 5 s, <i>a</i> &gt; 0 sementara <i>v</i> &lt; 0, sehingga partikel melambat.</p>`,
    cam: cam('rect', 22, { az: -4, dy: 0.6 }), lit: 'rV', look: {}, scene: 'rect',
    fig: "s, v, dan a untuk satu partikel",
  },
  {
    kicker: '1.2', title: "Percepatan konstan", sub: "tiga persamaan, satu jarak berhenti",
    body: `
      <p class="lede">Ketika <i>a</i> adalah konstanta <i>a</i><sub>c</sub>, ketiga hubungan itu dapat diintegralkan dalam bentuk tertutup, dari <i>s</i> = <i>s</i>₀ dan <i>v</i> = <i>v</i>₀ pada <i>t</i> = 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = v_0 + a_c t \\ s = s_0 + v_0 t + \tfrac12 a_c t^2 \\ v^2 = v_0^2 + 2a_c(s - s_0) \end{gathered}`)}</div>
      <p>Yang ketiga berasal dari ${tex.inline(String.raw`v\,dv = a_c\,ds`)} dan sama sekali tidak memerlukan waktu. Persamaan ini hanya berlaku selama <i>a</i> konstan: gravitasi di dekat tanah, rem yang stabil. Persamaan ini salah untuk pegas, gaya hambat, atau roket.</p>
      <p>Sebuah mobil dengan laju ${M.BRAKE.v0} m/s mengerem dengan percepatan tetap ${-M.BRAKE.a} m/s². Dengan menetapkan <i>v</i> = 0,</p>
      <div class="eq">${tex(String.raw`t = \frac{v_0}{|a_c|} = \frac{${M.BRAKE.v0}}{${-M.BRAKE.a}} = ${n(M.T_STOP)}\text{ s} \qquad s - s_0 = \frac{v_0^2}{2|a_c|} = \frac{${M.BRAKE.v0 ** 2}}{${-2 * M.BRAKE.a}} = ${n(M.S_STOP)}\text{ m}`)}</div>
      <p>Grafik <i>v</i> terhadap <i>s</i> adalah parabola yang rebah. Mobil baru kehilangan setengah lajunya setelah ${g(M.S_HALF, 1)} m, tiga perempat jalan: energi kinetik berbanding <i>v</i>², jadi separuh pertama laju memakan tiga perempat jarak berhenti. Gandakan lajunya dan jarak berhenti menjadi empat kali lebih panjang.</p>`,
    cam: cam('brake', 21.5, { az: 6 }), lit: 'bCurve', look: {}, scene: 'brake',
    fig: "Pengereman: v terhadap s",
  },
  {
    kicker: '1.3', title: "Gerak dari grafik", sub: "gradien dan luas daerah",
    body: `
      <p class="lede">Ketika gerak berubah secara bertahap (mempercepat, melaju tetap, mengerem), tidak ada satu rumus tunggal yang menggambarkannya. Grafik dapat. Dua fakta membantu membacanya:</p>
      <ul>
        <li><b>kemiringan</b> grafik <i>s</i>–<i>t</i> adalah <i>v</i>, dan kemiringan grafik <i>v</i>–<i>t</i> adalah <i>a</i>;</li>
        <li><b>luas</b> di bawah grafik <i>a</i>–<i>t</i> adalah perubahan <i>v</i>, dan luas di bawah grafik <i>v</i>–<i>t</i> adalah perubahan <i>s</i>.</li>
      </ul>
      <p>Kereta di sini mencapai 20 m/s dalam 10 s, mempertahankannya selama 20 s, lalu berhenti dalam 5 s. Percepatannya adalah ketiga kemiringan itu, 2, 0, dan −4 m/s². Jaraknya adalah luas di bawah <i>v</i>, sebuah segitiga, sebuah persegi panjang, dan sebuah segitiga:</p>
      <div class="eq">${tex(String.raw`\Delta s = \tfrac12(10)(20) + (20)(20) + \tfrac12(5)(20) = 100 + 400 + 50 = ${n(M.S_ER)}\text{ m}`)}</div>
      <p>Di bawah, luas digambar saat terbentuk menjadi <i>s</i>(<i>t</i>). Di mana <i>v</i> naik, <i>s</i> melengkung ke atas (parabola); di mana <i>v</i> konstan, <i>s</i> berupa garis lurus; saat pengereman, kurvanya membengkok dan mendatar pada ${g(M.S_ER)} m, tempat kemiringan, yaitu laju, mencapai nol.</p>
      <p>Pembacaan yang sama berlaku sebaliknya. Grafik <i>a</i>–<i>s</i> memberikan <i>v</i> melalui ${tex.inline(String.raw`\tfrac12(v_2^2 - v_1^2) = \int a\,ds`)}: luas di bawahnya adalah setengah dari perubahan <i>v</i>².</p>`,
    cam: cam('erratic', 20, { az: 0, dy: 0 }), lit: 'eArea', look: {}, scene: 'erratic',
    fig: "Luas di bawah v adalah s",
  },
  {
    kicker: '1.4', title: "Gerak lengkung: x dan y", sub: "dua soal gerak lurus sekaligus",
    body: `
      <p class="lede">Pada bidang, ${tex.inline(String.raw`\mathbf r = x\,\mathbf i + y\,\mathbf j`)}, dan karena <b>i</b> dan <b>j</b> tidak pernah berubah, setiap komponen didiferensialkan sendiri-sendiri: ${tex.inline(String.raw`v_x = \dot x,\ a_x = \ddot x`)} dan hal yang sama untuk <i>y</i>. Gerak lengkung menjadi dua gerak lurus yang berbagi satu jam yang sama.</p>
      <p>Proyektil adalah kasus klasiknya. Dengan mengabaikan udara, ${tex.inline(String.raw`a_x = 0`)} dan ${tex.inline(String.raw`a_y = -g`)}. Sebuah bola meninggalkan tanah datar dengan ${M.PROJ.v0} m/s, ${M.PROJ.deg}° di atas horizontal:</p>
      <div class="eq">${tex(String.raw`v_{x} = ${M.PROJ.v0}\cos ${M.PROJ.deg}^\circ = ${n(M.VX0, 2)}\text{ m/s} \qquad v_{y0} = ${M.PROJ.v0}\sin ${M.PROJ.deg}^\circ = ${n(M.VY0, 2)}\text{ m/s}`)}</div>
      <p>Secara vertikal, ini adalah soal percepatan konstan. Bola berada di udara sampai <i>y</i> = 0 lagi, ${tex.inline(String.raw`t = 2v_{y0}/g = ${n(M.T_FLIGHT, 3)}\text{ s}`)}, dan naik hingga ${tex.inline(String.raw`h = v_{y0}^2/2g = ${n(M.H_MAX, 2)}\text{ m}`)}. Secara horizontal, kecepatannya konstan, sehingga bola mendarat sejauh</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${n(M.VX0, 2)}(${n(M.T_FLIGHT, 3)}) = ${n(M.RANGE, 1)}\text{ m}`)}</div>
      <p>darinya. Dengan mengeliminasi <i>t</i> diperoleh lintasannya, ${tex.inline(String.raw`y = x\tan\theta_0 - \dfrac{g x^2}{2 v_0^2\cos^2\theta_0}`)}: sebuah parabola. Di puncak <i>v<sub>y</sub></i> = 0 tetapi lajunya tidak: lajunya adalah <i>v<sub>x</sub></i>, ${g(M.VX0, 2)} m/s, dan percepatannya masih <i>g</i> lurus ke bawah.</p>`,
    cam: cam('proj', 21, { az: 5 }), lit: 'pVel', look: {}, scene: 'proj',
    fig: "Proyektil dalam x dan y",
  },
  {
    kicker: '1.5', title: "Komponen normal dan tangensial", sub: "sepanjang lintasan dan menuju pusatnya",
    body: `
      <p class="lede">Ketika lintasan diketahui (jalan, rel), sering kali paling sederhana mengukur sepanjang lintasan itu. Misalkan <b>u</b><sub>t</sub> menunjuk arah gerak partikel dan <b>u</b><sub>n</sub> menuju pusat kelengkungan. Maka</p>
      <div class="eq">${tex(String.raw`\mathbf v = v\,\mathbf u_t \qquad \mathbf a = \dot v\,\mathbf u_t + \frac{v^2}{\rho}\,\mathbf u_n`)}</div>
      <p>dengan ρ adalah <b>jari-jari kelengkungan</b> lintasan di titik itu. Kedua bagian ini punya tugas berbeda: <i>a<sub>t</sub></i> = <i>dv</i>/<i>dt</i> mengubah laju, <i>a<sub>n</sub></i> = <i>v</i>²/ρ mengubah arah. Pada jalan lurus ρ tak hingga dan <i>a<sub>n</sub></i> = 0; pada laju konstan <i>a<sub>t</sub></i> = 0, tetapi partikel yang melengkung tetap dipercepat.</p>
      <p>Sebuah mobil di tikungan berjari-jari ${M.NT.rho} m melaju ${M.NT.v} m/s dan lajunya bertambah ${M.NT.at} m/s²:</p>
      <div class="eq">${tex(String.raw`a_n = \frac{v^2}{\rho} = \frac{${M.NT.v}^2}{${M.NT.rho}} = ${n(M.AN)}\text{ m/s}^2 \qquad a = \sqrt{${M.NT.at}^2 + ${n(M.AN)}^2} = ${n(M.A_NT, 2)}\text{ m/s}^2`)}</div>
      <p>Untuk lintasan yang diberikan sebagai <i>y</i>(<i>x</i>), jari-jari kelengkungannya adalah</p>
      <div class="eq">${tex(String.raw`\rho = \frac{\left[1 + (dy/dx)^2\right]^{3/2}}{\left|d^2y/dx^2\right|}`)}</div>
      <p>Pada gambar, mobil bertambah cepat pada separuh setiap putaran dan melambat pada separuh lainnya. Perhatikan <i>a<sub>t</sub></i> berbalik arah sementara <i>a<sub>n</sub></i> selalu mengarah ke dalam, paling besar di tempat mobil paling cepat.</p>`,
    cam: cam('nt', 16.5, { az: -6 }), lit: 'nA', look: {}, scene: 'nt',
    fig: "aₜ mengubah laju; aₙ mengubah arah",
  },
  {
    kicker: '1.6', title: "Koordinat polar", sub: "menjauhi sebuah pusat, dan mengelilinginya",
    body: `
      <p class="lede">Ketika letak partikel ditentukan oleh jaraknya <i>r</i> dari sebuah titik dan sebuah sudut θ (radar, lengan yang berputar, planet), gunakan <b>u</b><sub>r</sub> yang menunjuk ke luar dan <b>u</b><sub>θ</sub> yang tegak lurus terhadapnya, searah θ yang bertambah. Keduanya ikut berputar saat θ berubah, dan perputaran itu menambahkan suku-suku:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v = \dot r\,\mathbf u_r + r\dot\theta\,\mathbf u_\theta \\ \mathbf a = (\ddot r - r\dot\theta^2)\,\mathbf u_r + (r\ddot\theta + 2\dot r\dot\theta)\,\mathbf u_\theta \end{gathered}`)}</div>
      <p>${tex.inline(String.raw`-r\dot\theta^2`)} adalah bagian sentripetal, mengarah ke dalam. ${tex.inline(String.raw`2\dot r\dot\theta`)} adalah bagian <b>Coriolis</b>: kolar yang meluncur keluar sepanjang lengan yang berputar harus didorong ke samping, karena makin jauh ke luar, lengan bergerak makin cepat.</p>
      <p>Pada satu saat, kolar berada pada <i>r</i> = ${M.PO.r} m, meluncur keluar dengan ${M.PO.rd} m/s dan dipercepat ${M.PO.rdd} m/s², sementara lengan berputar dengan laju tetap ${M.PO.thd} rad/s:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_r = ${n(M.VR)},\ v_\theta = (${M.PO.r})(${M.PO.thd}) = ${n(M.VTH)} \text{ m/s} \\ a_r = ${M.PO.rdd} - (${M.PO.r})(${M.PO.thd})^2 = ${n(M.AR)}\text{ m/s}^2 \\ a_\theta = 0 + 2(${M.PO.rd})(${M.PO.thd}) = ${n(M.ATH)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>Jadi kolar bergerak dengan ${g(M.V_PO, 2)} m/s dan dipercepat ${g(M.A_PO, 2)} m/s², sebagian besar ke arah dalam, meskipun ia mempercepat diri ke luar sepanjang lengan.</p>`,
    cam: cam('polar', 15.5, { az: 5 }), lit: 'cAcc', look: {}, scene: 'polar',
    fig: "Kolar pada lengan yang berputar",
  },
  {
    kicker: '1.7', title: "Gerak bergantung", sub: "satu tali, dua balok",
    body: `
      <p class="lede">Partikel-partikel yang dihubungkan oleh tali tak dapat mulur tidak dapat bergerak bebas: panjang tali menetapkan hubungan posisi keduanya. Ukur setiap posisi dari sebuah datum tetap, jumlahkan ruas-ruas tali, dan samakan totalnya dengan konstanta.</p>
      <p>Di sini tali diikat pada langit-langit, turun dan melingkari katrol yang membawa balok B, naik melewati katrol tetap, lalu turun ke balok A. Dengan mengukur <i>s<sub>A</sub></i> dan <i>s<sub>B</sub></i> ke bawah dari langit-langit, dua untai tali menggantung ke B dan satu ke A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} 2s_B + s_A = L \\ 2v_B + v_A = 0 \qquad 2a_B + a_A = 0 \end{gathered}`)}</div>
      <p>Panjang tali yang melilit katrol konstan, sehingga hilang ketika didiferensialkan. Jika A ditarik turun dengan ${M.PU.vA} m/s, ${tex.inline(String.raw`v_B = -v_A/2 = ${n(M.VB)}\text{ m/s}`)}: B naik dengan ${g(-M.VB)} m/s. B bergerak setengah jauhnya karena setiap meter ia naik mengambil tali dari kedua untai.</p>
      <p>Metode ini berlaku untuk susunan apa pun: satu persamaan untuk setiap tali, sebanyak tali yang ada. Balok yang menggantung pada katrol dengan <i>n</i> untai bergerak 1/<i>n</i> kali secepat ujung bebas, itulah sebabnya takel menukar jarak dengan gaya.</p>`,
    cam: cam('pulley', 15, { az: -5 }), lit: 'dCord', look: {}, scene: 'pulley',
    fig: "2s_B + s_A = L",
  },
  {
    kicker: '1.8', title: "Gerak relatif", sub: "apa yang dilihat pengamat yang bergerak",
    body: `
      <p class="lede">Posisi B seperti yang dilihat dari A adalah ${tex.inline(String.raw`\mathbf r_{B/A} = \mathbf r_B - \mathbf r_A`)}. Dengan mendiferensialkan, untuk pengamat yang bergerak tanpa berputar,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_B = \mathbf v_A + \mathbf v_{B/A} \\ \mathbf a_B = \mathbf a_A + \mathbf a_{B/A} \end{gathered}`)}</div>
      <p>Mobil A melaju ke timur dengan ${M.REL.vA[0]} m/s dan mobil B ke utara dengan ${M.REL.vB[1]} m/s. Bagi penumpang di A, kecepatan B adalah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_{B/A} = \mathbf v_B - \mathbf v_A = \langle ${M.VBA[0]}, ${M.VBA[1]} \rangle\text{ m/s} \\ |\mathbf v_{B/A}| = \sqrt{${-M.VBA[0]}^2 + ${M.VBA[1]}^2} = ${n(M.VBA_MAG)}\text{ m/s} \end{gathered}`)}</div>
      <p>berarah ${tex.inline(String.raw`\tan^{-1}(${M.VBA[1]}/${-M.VBA[0]}) = ${n(M.VBA_DEG, 1)}^\circ`)} ke utara dari barat. Penumpang melihat B bergeser ke belakang dan ke samping dengan ${g(M.VBA_MAG)} m/s, padahal tak satu pun mobil melaju secepat itu.</p>
      <p>Segitiga vektor di sebelah kanan adalah persamaan itu yang digambar: <b>v</b><sub>A</sub> ujung ke pangkal dengan <b>v</b><sub>B/A</sub> memberikan <b>v</b><sub>B</sub>. Hujan di jendela mobil yang bergerak, pesawat yang terbang dalam angin, dan perahu yang menyeberangi arus adalah segitiga yang sama. Ketika pengamat juga <i>berputar</i> (landasan yang berputar), muncul suku tambahan; Bab 5 membahasnya untuk benda tegar.</p>`,
    cam: cam('rel', 22, { az: 4, dx: 0.9 }), lit: 'lTri', look: {}, scene: 'rel',
    fig: "v_B = v_A + v_B/A",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  oPath: { text: "Sebuah oval, x = 4 cos θ, y = 2.2 sin θ, dengan θ bertambah pada laju tetap.", facts: () => [['half-widths', `${M.OPEN.a} and ${M.OPEN.b}`]] },
  oParticle: { text: "Partikel. Vektor posisinya berjalan dari pusat ke partikel.", facts: s => { const [x, y] = M.opos(2 * Math.PI * P('open', s)); return [['x', g(x, 2)], ['y', g(y, 2)]]; } },
  oVel: { text: "Kecepatan menyinggung lintasan di setiap titik: partikel pergi ke arah yang dituju.", facts: s => { const v = M.ovel(2 * Math.PI * P('open', s)); return [["laju (per satuan θ̇)", g(Math.hypot(...v), 2)]]; } },
  oAcc: { text: "Percepatan menuju pusat. Bagiannya sepanjang kecepatan mengubah laju; bagiannya yang tegak lurus kecepatan membelokkan partikel.", facts: s => { const th = 2 * Math.PI * P('open', s), v = M.ovel(th), a = M.oacc(th), along = (v[0] * a[0] + v[1] * a[1]) / Math.hypot(...v); return [["sepanjang lintasan", g(along, 2)], [along > 1e-3 ? "bertambah cepat" : along < -1e-3 ? "melambat" : 'steady', '']]; } },
  rParticle: { text: "Partikel pada garisnya. Panah biru adalah kecepatannya; ia berbalik pada t = 1 s dan 5 s.", facts: s => { const t = M.t1(P('rect', s)); return [['t', `${g(t, 2)} s`], ['s', `${g(M.s1(t), 2)} m`], ['v', `${g(M.v1(t), 2)} m/s`]]; } },
  rS: { text: "s(t) = t³ − 9t² + 15t. Titik tertingginya pada t = 1 s, titik terendahnya pada t = 5 s.", facts: () => [['s(1)', `${g(M.s1(1))} m`], ['s(5)', `${g(M.s1(5))} m`], ['s(6)', `${g(M.s1(6))} m`]] },
  rV: { text: "v(t) = 3t² − 18t + 15, kemiringan s. Nol-nolnya adalah tempat partikel berbalik.", facts: s => { const t = M.t1(P('rect', s)); return [['v', `${g(M.v1(t), 2)} m/s`], ["jarak, 0 sampai 6 s", `${M.DIST1} m`]]; } },
  rA: { text: "a(t) = 6t − 18, kemiringan v. Negatif sebelum t = 3 s, positif sesudahnya.", facts: s => { const t = M.t1(P('rect', s)); return [['a', `${g(M.a1(t), 2)} m/s²`]]; } },
  bCar: { text: `Mobil, mengerem dengan percepatan tetap ${-M.BRAKE.a} m/s² dari ${M.BRAKE.v0} m/s.`, facts: s => { const t = M.tb(P('brake', s)); return [['t', `${g(Math.min(t, M.T_STOP), 2)} s`], ['v', `${g(M.bv(t), 2)} m/s`], ['s', `${g(M.bs(t), 1)} m`]]; } },
  bCurve: { text: "Laju terhadap jarak: v = √(v₀² + 2as). Curam di ujung: beberapa meter terakhir kehilangan laju paling banyak.", facts: () => [["v pada s = 31.25 m", `${g(M.vOfS(M.S_STOP / 2), 2)} m/s`], ["v menjadi setengah pada", `${g(M.S_HALF, 2)} m`]] },
  bStop: { text: "Tempat mobil berhenti: v₀²/(2|a|).", facts: () => [['distance', `${M.S_STOP} m`], ['time', `${M.T_STOP} s`]] },
  eV: { text: "Kecepatan dalam tiga ruas lurus. Setiap kemiringan adalah sebuah percepatan.", facts: () => [["0–10 s", "2 m/s²"], ["10–30 s", '0'], ["30–35 s", "−4 m/s²"]] },
  eArea: { text: "Luas di bawah v dari 0 sampai t adalah jarak yang telah ditempuh kereta.", facts: s => { const t = M.te(P('erratic', s)); return [['t', `${g(t, 1)} s`], ['area', `${g(M.se(t), 1)} m`]]; } },
  eS: { text: "s(t), dibentuk dari luas. Kemiringannya pada setiap saat adalah v.", facts: () => [['total', `${M.S_ER} m`]] },
  pPath: { text: "Parabola yang dilalui bola, tanpa hambatan udara.", facts: () => [["waktu terbang", `${g(M.T_FLIGHT, 3)} s`], ['range', `${g(M.RANGE, 2)} m`], ['top', `${g(M.H_MAX, 3)} m`]] },
  pBall: { text: `Bola, dari tanah datar dengan ${M.PROJ.v0} m/s dan ${M.PROJ.deg}°.`, facts: s => { const t = M.tp(P('proj', s)); return [['t', `${g(t, 2)} s`], ['x', `${g(M.px(t), 2)} m`], ['y', `${g(M.py(t), 2)} m`]]; } },
  pVel: { text: "Kecepatan dan komponennya. vₓ tetap sama; v_y mengecil sampai nol di puncak dan bertambah ke bawah sesudahnya.", facts: s => { const t = M.tp(P('proj', s)); return [['vₓ', `${g(M.VX0, 2)} m/s`], ['v_y', `${g(M.pvy(t), 2)} m/s`]]; } },
  pAcc: { text: "Gravitasi: satu-satunya percepatan, sama di setiap titik sepanjang penerbangan.", facts: () => [['g', `${M.G} m/s²`]] },
  nPath: { text: "Jalan melingkar: jari-jari kelengkungannya sama di mana-mana.", facts: () => [['ρ', `${M.NT_R} m`]] },
  nCar: { text: `Mobil, mengitari sekali setiap ${M.NT_LAP} s rata-rata, lebih cepat di satu sisi putaran daripada sisi lainnya.`, facts: s => { const u = P('nt', s); return [['speed', `${g(M.ntV(u), 2)} m/s`]]; } },
  nVel: { text: "Kecepatan sepanjang uₜ, arah gerak.", facts: s => [['v', `${g(M.ntV(P('nt', s)), 2)} m/s`]] },
  nAt: { text: "aₜ = dv/dt, sepanjang lintasan: ke depan saat mobil bertambah cepat, ke belakang saat melambat.", facts: s => [['aₜ', `${g(M.ntAt(P('nt', s)), 2)} m/s²`]] },
  nAn: { text: "aₙ = v²/ρ, menuju pusat. Tidak pernah hilang pada lengkungan, bahkan pada laju konstan.", facts: s => [['aₙ', `${g(M.ntAn(P('nt', s)), 2)} m/s²`]] },
  nA: { text: "Percepatan total: kedua bagian dijumlahkan. Mengarah ke dalam lengkungan, di depan atau di belakang jari-jari.", facts: s => { const u = P('nt', s); return [['a', `${g(Math.hypot(M.ntAt(u), M.ntAn(u)), 2)} m/s²`]]; } },
  cArm: { text: `Lengan berputar terhadap O dengan laju tetap, sekali setiap ${M.PO_RUN} s.`, facts: s => [['θ̇', `${g(M.poRates(P('polar', s)).thd, 3)} rad/s`]] },
  cCollar: { text: "Kolar meluncur masuk dan keluar sepanjang lengan sementara lengan berputar.", facts: s => { const q = M.poRates(P('polar', s)); return [['r', `${g(q.r, 2)} m`], ['ṙ', `${g(q.rd, 2)} m/s`]]; } },
  cVel: { text: "Bagian radial ṙ (sepanjang lengan) dan bagian transversal rθ̇ (tegak lurus lengan).", facts: s => { const q = M.poRates(P('polar', s)); return [['v_r', `${g(q.vr, 2)} m/s`], ['v_θ', `${g(q.vth, 2)} m/s`]]; } },
  cAcc: { text: "a_r = r̈ − rθ̇² dan a_θ = rθ̈ + 2ṙθ̇. Suku 2ṙθ̇ adalah percepatan Coriolis.", facts: s => { const q = M.poRates(P('polar', s)); return [['a_r', `${g(q.ar, 2)} m/s²`], ['a_θ', `${g(q.ath, 2)} m/s²`]]; } },
  dFixed: { text: "Katrol tetap hanya membelokkan tali di sebuah sudut.", facts: () => [] },
  dCord: { text: "Tali. Panjangnya tetap, jadi posisi A dan B saling terkait: 2s_B + s_A = L.", facts: () => [['v_B', "−v_A / 2"]] },
  dB: { text: "Balok B menggantung pada dua untai tali. Ia bergerak setengah secepat A, ke arah sebaliknya.", facts: () => [["saat v_A = 2 m/s ke bawah", `B naik ${g(-M.VB)} m/s`]] },
  dA: { text: "Balok A pada ujung bebas tali.", facts: s => [["A bergerak", `${g(M.puA(P('pulley', s)), 2)} m ke bawah`], ["B bergerak", `${g(-M.puB(P('pulley', s)), 2)} m ke bawah`]] },
  lRoads: { text: "Dua jalan yang saling tegak lurus. Kedua mobil melewati persimpangan pada saat yang sama.", facts: () => [] },
  lA: { text: "Mobil A, melaju ke timur.", facts: () => [['v_A', `${M.REL.vA[0]} m/s ke timur`]] },
  lB: { text: "Mobil B, melaju ke utara.", facts: () => [['v_B', `${M.REL.vB[1]} m/s ke utara`]] },
  lTri: { text: "Persamaan v_B = v_A + v_B/A, digambar ujung ke pangkal.", facts: () => [['v_B/A', `⟨${g(M.VBA[0])}, ${g(M.VBA[1])}⟩ m/s`]] },
  lSeen: { text: "Kecepatan B seperti yang dilihat penumpang di A: ke belakang (barat) dan ke utara.", facts: () => [['speed', `${M.VBA_MAG} m/s`], ['direction', `${g(M.VBA_DEG, 1)}° ke utara dari barat`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particlemotion.mjs
