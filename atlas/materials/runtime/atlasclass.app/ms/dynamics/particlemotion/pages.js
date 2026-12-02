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
    kicker: "Bab 1", title: "Kinematik zarah", sub: "di mana, seberapa laju, ke arah mana",
    body: `
      <p class="lede">Dinamik ialah bahagian mekanik tentang jasad yang memecut. Ia mempunyai dua bahagian: <b>kinematik</b>, geometri gerakan (kedudukan, halaju, pecutan, tanpa persoalan apa yang menyebabkannya), dan <b>kinetik</b>, yang mengaitkan gerakan itu dengan daya yang menyebabkannya. Bab ini ialah kinematik, bagi <b>zarah</b>: jasad yang saiz dan putarannya tidak penting bagi soalan yang ditanya.</p>
      <p>Kedudukan zarah ialah vektor kedudukannya <b>r</b>(<i>t</i>). Halajunya ialah seberapa cepat ia berubah, dan pecutannya ialah seberapa cepat halaju berubah:</p>
      <div class="eq">${tex(String.raw`\mathbf v = \frac{d\mathbf r}{dt} \qquad \mathbf a = \frac{d\mathbf v}{dt} = \frac{d^2\mathbf r}{dt^2}`)}</div>
      <p>Zarah dalam rajah bergerak mengelilingi bentuk bujur. Halajunya (biru) sentiasa sepanjang lintasan. Pecutannya (merah) tidak: di sini ia menghala ke tengah bentuk bujur sepanjang jalan, jadi ia memecutkan zarah pada dua suku pusingan dan memperlahankannya pada dua suku yang lain, sambil turut membelokkannya.</p>
      <p>Bab ini memerihalkan gerakan itu dalam koordinat yang sesuai dengan masalah: sepanjang garis, dalam <i>x</i> dan <i>y</i>, sepanjang dan melintangi lintasan, atau keluar dari pusat yang berputar. Kemudian ia menghubungkan zarah dengan tali dan membandingkan dua pemerhati yang bergerak.</p>
`,
    cam: cam('open', 16.5, { az: -8, el: 6 }), lit: 'oAcc', look: {}, scene: 'open',
    fig: "Halaju sepanjang lintasan, pecutan tidak",
  },
  {
    kicker: '1.1', title: "Gerakan lurus", sub: "kedudukan, halaju dan pecutan pada satu garis",
    body: `
      <p class="lede">Pada garis lurus, kedudukan ialah satu nombor <i>s</i>, diukur dari asalan tetap O, begitu juga halaju dan pecutan. Tandanya memberikan arahnya.</p>
      <div class="eq">${tex(String.raw`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} \qquad a\,ds = v\,dv`)}</div>
      <p>Hubungan ketiga datang daripada menghapuskan <i>dt</i> antara dua yang pertama; ia yang digunakan apabila <i>a</i> diketahui sebagai fungsi kedudukan.</p>
      <p>Zarah di sini bergerak dengan ${tex.inline(String.raw`s = t^3 - 9t^2 + 15t`)} (m, dengan <i>t</i> dalam s) selama ${tex.inline(String.raw`0 \le t \le ${M.T1}`)}. Membezakan,</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 18t + 15 = 3(t-1)(t-5) \qquad a = 6t - 18`)}</div>
      ${rows(["<i>t</i> (s)", '0', '1', '3', '5', '6'], [["<i>s</i> (m)", ...[0, 1, 3, 5, 6].map(t => g(M.s1(t)))], ["<i>v</i> (m/s)", ...[0, 1, 3, 5, 6].map(t => g(M.v1(t)))], ["<i>a</i> (m/s²)", ...[0, 1, 3, 5, 6].map(t => g(M.a1(t)))]])}
      <p>Halaju ialah sifar pada <i>t</i> = ${M.STOPS1[0]} s dan ${M.STOPS1[1]} s: zarah berhenti dan berpatah balik. Jadi <b>sesaran</b> sepanjang 6 s, ${tex.inline(String.raw`s(6) - s(0) = ${n(M.DISP1)}\text{ m}`)}, bukan <b>jarak yang dilalui</b>, yang menjumlahkan setiap bahagian tanpa tandanya:</p>
      <div class="eq">${tex(String.raw`|${n(M.s1(1))} - 0| + |${n(M.s1(5))} - ${n(M.s1(1))}| + |${n(M.s1(6))} - (${n(M.s1(5))})| = ${n(M.DIST1)}\text{ m}`)}</div>
      <p>Laju dan pecutan tidak semestinya sama tanda. Bagi 1 &lt; <i>t</i> &lt; 3 s, <i>v</i> &lt; 0 dan <i>a</i> &lt; 0: zarah bergerak dalam arah −<i>s</i> dan bertambah laju. Bagi 3 &lt; <i>t</i> &lt; 5 s, <i>a</i> &gt; 0 manakala <i>v</i> &lt; 0, jadi ia menjadi perlahan.</p>
`,
    cam: cam('rect', 22, { az: -4, dy: 0.6 }), lit: 'rV', look: {}, scene: 'rect',
    fig: "s, v dan a bagi satu zarah",
  },
  {
    kicker: '1.2', title: "Pecutan malar", sub: "tiga persamaan, satu jarak berhenti",
    body: `
      <p class="lede">Apabila <i>a</i> ialah pemalar <i>a</i><sub>c</sub>, ketiga-tiga hubungan itu mengamir dalam bentuk tertutup, daripada <i>s</i> = <i>s</i>₀ dan <i>v</i> = <i>v</i>₀ pada <i>t</i> = 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = v_0 + a_c t \\ s = s_0 + v_0 t + \tfrac12 a_c t^2 \\ v^2 = v_0^2 + 2a_c(s - s_0) \end{gathered}`)}</div>
      <p>Yang ketiga datang daripada ${tex.inline(String.raw`v\,dv = a_c\,ds`)} dan tidak memerlukan masa langsung. Ia hanya benar selagi <i>a</i> malar: graviti berhampiran tanah, brek yang tetap. Ia salah bagi spring, daya seretan atau roket.</p>
      <p>Kereta pada ${M.BRAKE.v0} m/s membrek pada ${-M.BRAKE.a} m/s² yang tetap. Menetapkan <i>v</i> = 0,</p>
      <div class="eq">${tex(String.raw`t = \frac{v_0}{|a_c|} = \frac{${M.BRAKE.v0}}{${-M.BRAKE.a}} = ${n(M.T_STOP)}\text{ s} \qquad s - s_0 = \frac{v_0^2}{2|a_c|} = \frac{${M.BRAKE.v0 ** 2}}{${-2 * M.BRAKE.a}} = ${n(M.S_STOP)}\text{ m}`)}</div>
      <p>Graf <i>v</i> melawan <i>s</i> ialah parabola yang mengiring. Kereta hanya kehilangan separuh lajunya selepas ${g(M.S_HALF, 1)} m, tiga perempat perjalanan: tenaga kinetik bergantung pada <i>v</i>², jadi separuh pertama laju mengambil tiga perempat jarak berhenti. Gandakan laju dan jarak berhenti menjadi empat kali ganda.</p>
`,
    cam: cam('brake', 21.5, { az: 6 }), lit: 'bCurve', look: {}, scene: 'brake',
    fig: "Brek: v melawan s",
  },
  {
    kicker: '1.3', title: "Gerakan daripada graf", sub: "kecerunan dan luas",
    body: `
      <p class="lede">Apabila gerakan berubah secara berperingkat (bertambah laju, laju tetap, membrek), tiada satu formula pun yang memerihalkannya. Graf yang boleh. Dua fakta membacanya:</p>
      <ul>
        <li><b>kecerunan</b> graf <i>s</i>–<i>t</i> ialah <i>v</i>, dan kecerunan graf <i>v</i>–<i>t</i> ialah <i>a</i>;</li>
        <li><b>luas</b> di bawah graf <i>a</i>–<i>t</i> ialah perubahan <i>v</i>, dan luas di bawah graf <i>v</i>–<i>t</i> ialah perubahan <i>s</i>.</li>
      </ul>
      <p>Kereta api di sini mencapai 20 m/s dalam 10 s, mengekalkannya selama 20 s, kemudian berhenti dalam 5 s. Pecutannya ialah tiga kecerunan, 2, 0 dan −4 m/s². Jaraknya ialah luas di bawah <i>v</i>, segi tiga, segi empat tepat dan segi tiga:</p>
      <div class="eq">${tex(String.raw`\Delta s = \tfrac12(10)(20) + (20)(20) + \tfrac12(5)(20) = 100 + 400 + 50 = ${n(M.S_ER)}\text{ m}`)}</div>
      <p>Di bawah, luas dilukis semasa ia terbina menjadi <i>s</i>(<i>t</i>). Apabila <i>v</i> meningkat, <i>s</i> melengkung ke atas (parabola); apabila <i>v</i> malar, <i>s</i> ialah garis lurus; semasa membrek ia melengkung dan mendatar pada ${g(M.S_ER)} m, apabila kecerunan, iaitu laju, mencapai sifar.</p>
      <p>Pembacaan yang sama berfungsi dengan cara sebaliknya. Graf <i>a</i>–<i>s</i> memberikan <i>v</i> melalui ${tex.inline(String.raw`\tfrac12(v_2^2 - v_1^2) = \int a\,ds`)}: luas di bawahnya ialah separuh daripada perubahan <i>v</i>².</p>
`,
    cam: cam('erratic', 20, { az: 0, dy: 0 }), lit: 'eArea', look: {}, scene: 'erratic',
    fig: "Luas di bawah v ialah s",
  },
  {
    kicker: '1.4', title: "Gerakan lengkung: x dan y", sub: "dua masalah garis lurus serentak",
    body: `
      <p class="lede">Dalam satah, ${tex.inline(String.raw`\mathbf r = x\,\mathbf i + y\,\mathbf j`)}, dan oleh sebab <b>i</b> dan <b>j</b> tidak pernah berubah, setiap komponen dibezakan sendiri: ${tex.inline(String.raw`v_x = \dot x,\ a_x = \ddot x`)} dan sama untuk <i>y</i>. Gerakan melengkung menjadi dua gerakan lurus yang berkongsi satu jam.</p>
      <p>Projektil ialah kes klasik. Mengabaikan udara, ${tex.inline(String.raw`a_x = 0`)} dan ${tex.inline(String.raw`a_y = -g`)}. Sebiji bola meninggalkan tanah rata pada ${M.PROJ.v0} m/s, ${M.PROJ.deg}° di atas ufuk:</p>
      <div class="eq">${tex(String.raw`v_{x} = ${M.PROJ.v0}\cos ${M.PROJ.deg}^\circ = ${n(M.VX0, 2)}\text{ m/s} \qquad v_{y0} = ${M.PROJ.v0}\sin ${M.PROJ.deg}^\circ = ${n(M.VY0, 2)}\text{ m/s}`)}</div>
      <p>Secara menegak ia ialah masalah pecutan malar. Ia berada di udara sehingga <i>y</i> = 0 sekali lagi, ${tex.inline(String.raw`t = 2v_{y0}/g = ${n(M.T_FLIGHT, 3)}\text{ s}`)}, dan naik ke ${tex.inline(String.raw`h = v_{y0}^2/2g = ${n(M.H_MAX, 2)}\text{ m}`)}. Secara mengufuk ia berhalaju malar, jadi ia mendarat</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${n(M.VX0, 2)}(${n(M.T_FLIGHT, 3)}) = ${n(M.RANGE, 1)}\text{ m}`)}</div>
      <p>jauhnya. Menghapuskan <i>t</i> memberikan lintasan, ${tex.inline(String.raw`y = x\tan\theta_0 - \dfrac{g x^2}{2 v_0^2\cos^2\theta_0}`)}: parabola. Di puncak <i>v<sub>y</sub></i> = 0 tetapi lajunya tidak: ia ialah <i>v<sub>x</sub></i>, ${g(M.VX0, 2)} m/s, dan pecutannya masih <i>g</i> lurus ke bawah.</p>
`,
    cam: cam('proj', 21, { az: 5 }), lit: 'pVel', look: {}, scene: 'proj',
    fig: "Projektil dalam x dan y",
  },
  {
    kicker: '1.5', title: "Komponen normal dan tangen", sub: "sepanjang lintasan dan ke arah pusatnya",
    body: `
      <p class="lede">Apabila lintasan diketahui (jalan, landasan), selalunya paling mudah untuk mengukur sepanjangnya. Biar <b>u</b><sub>t</sub> menghala ke arah zarah bergerak dan <b>u</b><sub>n</sub> ke arah pusat kelengkungan. Maka</p>
      <div class="eq">${tex(String.raw`\mathbf v = v\,\mathbf u_t \qquad \mathbf a = \dot v\,\mathbf u_t + \frac{v^2}{\rho}\,\mathbf u_n`)}</div>
      <p>dengan ρ ialah <b>jejari kelengkungan</b> lintasan pada titik itu. Kedua-dua bahagian melakukan tugas berbeza: <i>a<sub>t</sub></i> = <i>dv</i>/<i>dt</i> mengubah laju, <i>a<sub>n</sub></i> = <i>v</i>²/ρ mengubah arah. Pada jalan lurus ρ ialah tak terhingga dan <i>a<sub>n</sub></i> = 0; pada laju malar <i>a<sub>t</sub></i> = 0, tetapi zarah yang melengkung masih memecut.</p>
      <p>Kereta pada lengkung berjejari ${M.NT.rho} m bergerak pada ${M.NT.v} m/s dan bertambah laju pada ${M.NT.at} m/s²:</p>
      <div class="eq">${tex(String.raw`a_n = \frac{v^2}{\rho} = \frac{${M.NT.v}^2}{${M.NT.rho}} = ${n(M.AN)}\text{ m/s}^2 \qquad a = \sqrt{${M.NT.at}^2 + ${n(M.AN)}^2} = ${n(M.A_NT, 2)}\text{ m/s}^2`)}</div>
      <p>Bagi lintasan yang diberikan sebagai <i>y</i>(<i>x</i>), jejari kelengkungan ialah</p>
      <div class="eq">${tex(String.raw`\rho = \frac{\left[1 + (dy/dx)^2\right]^{3/2}}{\left|d^2y/dx^2\right|}`)}</div>
      <p>Dalam rajah, kereta bertambah laju selama separuh setiap pusingan dan memperlahan pada separuh yang lain. Perhatikan <i>a<sub>t</sub></i> bertukar arah manakala <i>a<sub>n</sub></i> sentiasa menghala ke dalam, paling panjang di mana kereta paling laju.</p>
`,
    cam: cam('nt', 16.5, { az: -6 }), lit: 'nA', look: {}, scene: 'nt',
    fig: "aₜ mengubah laju; aₙ mengubah arah",
  },
  {
    kicker: '1.6', title: "Koordinat kutub", sub: "keluar dari pusat, dan mengelilinginya",
    body: `
      <p class="lede">Apabila zarah ditentukan kedudukannya oleh jaraknya <i>r</i> dari satu titik dan sudut θ (radar, lengan berputar, planet), gunakan <b>u</b><sub>r</sub> yang menghala ke luar dan <b>u</b><sub>θ</sub> pada sudut tegak dengannya, dalam arah θ bertambah. Kedua-duanya berputar apabila θ berputar, dan putaran itu menambah sebutan:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v = \dot r\,\mathbf u_r + r\dot\theta\,\mathbf u_\theta \\ \mathbf a = (\ddot r - r\dot\theta^2)\,\mathbf u_r + (r\ddot\theta + 2\dot r\dot\theta)\,\mathbf u_\theta \end{gathered}`)}</div>
      <p>${tex.inline(String.raw`-r\dot\theta^2`)} ialah bahagian memusat, menghala ke dalam. ${tex.inline(String.raw`2\dot r\dot\theta`)} ialah bahagian <b>Coriolis</b>: kolar yang menggelongsor keluar sepanjang lengan berputar mesti ditolak ke sisi, kerana lebih jauh ke luar lengan bergerak lebih laju.</p>
      <p>Pada satu ketika kolar berada pada <i>r</i> = ${M.PO.r} m, menggelongsor keluar pada ${M.PO.rd} m/s dan bertambah laju pada ${M.PO.rdd} m/s², manakala lengan berputar pada ${M.PO.thd} rad/s yang tetap:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_r = ${n(M.VR)},\ v_\theta = (${M.PO.r})(${M.PO.thd}) = ${n(M.VTH)} \text{ m/s} \\ a_r = ${M.PO.rdd} - (${M.PO.r})(${M.PO.thd})^2 = ${n(M.AR)}\text{ m/s}^2 \\ a_\theta = 0 + 2(${M.PO.rd})(${M.PO.thd}) = ${n(M.ATH)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>Maka kolar bergerak pada ${g(M.V_PO, 2)} m/s dan memecut pada ${g(M.A_PO, 2)} m/s², kebanyakannya ke dalam, walaupun ia bertambah laju ke luar sepanjang lengan.</p>
`,
    cam: cam('polar', 15.5, { az: 5 }), lit: 'cAcc', look: {}, scene: 'polar',
    fig: "Kolar pada lengan berputar",
  },
  {
    kicker: '1.7', title: "Gerakan bersandar", sub: "satu tali, dua bongkah",
    body: `
      <p class="lede">Zarah yang disambung oleh tali tak boleh regang tidak boleh bergerak bebas: panjang tali menetapkan bagaimana kedudukannya berkaitan. Ukur setiap kedudukan dari datum tetap, jumlahkan segmen tali, dan tetapkan jumlahnya sama dengan pemalar.</p>
      <p>Di sini tali diikat pada siling, turun dan mengelilingi takal yang membawa bongkah B, naik melalui takal tetap, dan turun ke bongkah A. Dengan mengukur <i>s<sub>A</sub></i> dan <i>s<sub>B</sub></i> ke bawah dari siling, dua untai tali tergantung ke B dan satu ke A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} 2s_B + s_A = L \\ 2v_B + v_A = 0 \qquad 2a_B + a_A = 0 \end{gathered}`)}</div>
      <p>Panjang tali yang membalut takal ialah malar, jadi ia lenyap apabila dibezakan. Jika A ditarik ke bawah pada ${M.PU.vA} m/s, ${tex.inline(String.raw`v_B = -v_A/2 = ${n(M.VB)}\text{ m/s}`)}: B naik pada ${g(-M.VB)} m/s. Ia bergerak separuh jauh kerana setiap meter ia naik mengambil tali daripada kedua-dua untai.</p>
      <p>Kaedah ini berfungsi bagi sebarang susunan: satu persamaan bagi setiap tali, seberapa banyak tali yang diperlukan. Bongkah yang tergantung pada takal dengan <i>n</i> untai bergerak 1/<i>n</i> sepantas hujung bebas, sebab itulah kerekan menukar jarak dengan daya.</p>
`,
    cam: cam('pulley', 15, { az: -5 }), lit: 'dCord', look: {}, scene: 'pulley',
    fig: "2s_B + s_A = L",
  },
  {
    kicker: '1.8', title: "Gerakan relatif", sub: "apa yang dilihat oleh pemerhati bergerak",
    body: `
      <p class="lede">Kedudukan B seperti dilihat dari A ialah ${tex.inline(String.raw`\mathbf r_{B/A} = \mathbf r_B - \mathbf r_A`)}. Membezakan, bagi pemerhati yang bergerak tanpa berputar,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_B = \mathbf v_A + \mathbf v_{B/A} \\ \mathbf a_B = \mathbf a_A + \mathbf a_{B/A} \end{gathered}`)}</div>
      <p>Kereta A memandu ke timur pada ${M.REL.vA[0]} m/s dan kereta B ke utara pada ${M.REL.vB[1]} m/s. Bagi penumpang dalam A, halaju B ialah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_{B/A} = \mathbf v_B - \mathbf v_A = \langle ${M.VBA[0]}, ${M.VBA[1]} \rangle\text{ m/s} \\ |\mathbf v_{B/A}| = \sqrt{${-M.VBA[0]}^2 + ${M.VBA[1]}^2} = ${n(M.VBA_MAG)}\text{ m/s} \end{gathered}`)}</div>
      <p>menghala ${tex.inline(String.raw`\tan^{-1}(${M.VBA[1]}/${-M.VBA[0]}) = ${n(M.VBA_DEG, 1)}^\circ`)} ke utara daripada barat. Penumpang melihat B bergerak ke belakang dan ke sisi pada ${g(M.VBA_MAG)} m/s, walaupun tiada kereta yang bergerak sepantas itu.</p>
      <p>Segi tiga vektor di sebelah kanan ialah persamaan yang dilukis: <b>v</b><sub>A</sub> hujung ke pangkal dengan <b>v</b><sub>B/A</sub> memberikan <b>v</b><sub>B</sub>. Hujan pada tingkap kereta yang bergerak, kapal terbang yang terbang dalam angin dan bot yang menyeberangi arus ialah segi tiga yang sama. Apabila pemerhati juga <i>berputar</i> (pelantar berputar), sebutan tambahan muncul; Bab 5 membincangkannya bagi jasad tegar.</p>
`,
    cam: cam('rel', 22, { az: 4, dx: 0.9 }), lit: 'lTri', look: {}, scene: 'rel',
    fig: "v_B = v_A + v_B/A",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  oPath: { text: "Bujur, x = 4 cos θ, y = 2.2 sin θ, dengan θ bertambah pada kadar yang tetap.", facts: () => [['half-widths', `${M.OPEN.a} and ${M.OPEN.b}`]] },
  oParticle: { text: "Zarah. Vektor kedudukannya bermula dari pusat hingga ke zarah.", facts: s => { const [x, y] = M.opos(2 * Math.PI * P('open', s)); return [['x', g(x, 2)], ['y', g(y, 2)]]; } },
  oVel: { text: "Halaju ialah tangen kepada lintasan pada setiap titik: zarah pergi ke mana ia menuju.", facts: s => { const v = M.ovel(2 * Math.PI * P('open', s)); return [["laju (per unit θ̇)", g(Math.hypot(...v), 2)]]; } },
  oAcc: { text: "Pecutan menghala ke pusat. Bahagiannya sepanjang halaju mengubah laju; bahagiannya melintangi halaju membelokkan zarah.", facts: s => { const th = 2 * Math.PI * P('open', s), v = M.ovel(th), a = M.oacc(th), along = (v[0] * a[0] + v[1] * a[1]) / Math.hypot(...v); return [["sepanjang lintasan", g(along, 2)], [along > 1e-3 ? "memecut" : along < -1e-3 ? "menyahpecut" : 'steady', '']]; } },
  rParticle: { text: "Zarah pada garisnya. Anak panah biru ialah halajunya; ia berbalik pada t = 1 s dan 5 s.", facts: s => { const t = M.t1(P('rect', s)); return [['t', `${g(t, 2)} s`], ['s', `${g(M.s1(t), 2)} m`], ['v', `${g(M.v1(t), 2)} m/s`]]; } },
  rS: { text: "s(t) = t³ − 9t² + 15t. Titik tertingginya pada t = 1 s, terendahnya pada t = 5 s.", facts: () => [['s(1)', `${g(M.s1(1))} m`], ['s(5)', `${g(M.s1(5))} m`], ['s(6)', `${g(M.s1(6))} m`]] },
  rV: { text: "v(t) = 3t² − 18t + 15, kecerunan s. Puncanya ialah tempat zarah berpatah balik.", facts: s => { const t = M.t1(P('rect', s)); return [['v', `${g(M.v1(t), 2)} m/s`], ["jarak, 0 hingga 6 s", `${M.DIST1} m`]]; } },
  rA: { text: "a(t) = 6t − 18, kecerunan v. Negatif sebelum t = 3 s, positif selepasnya.", facts: s => { const t = M.t1(P('rect', s)); return [['a', `${g(M.a1(t), 2)} m/s²`]]; } },
  bCar: { text: `Kereta, membrek pada ${-M.BRAKE.a} m/s² yang tetap daripada ${M.BRAKE.v0} m/s.`, facts: s => { const t = M.tb(P('brake', s)); return [['t', `${g(Math.min(t, M.T_STOP), 2)} s`], ['v', `${g(M.bv(t), 2)} m/s`], ['s', `${g(M.bs(t), 1)} m`]]; } },
  bCurve: { text: "Laju melawan jarak: v = √(v₀² + 2as). Curam pada penghujung: meter terakhir kehilangan laju paling banyak.", facts: () => [["v pada s = 31.25 m", `${g(M.vOfS(M.S_STOP / 2), 2)} m/s`], ["v menjadi separuh pada", `${g(M.S_HALF, 2)} m`]] },
  bStop: { text: "Tempat kereta berhenti: v₀²/(2|a|).", facts: () => [['distance', `${M.S_STOP} m`], ['time', `${M.T_STOP} s`]] },
  eV: { text: "Halaju dalam tiga bahagian lurus. Setiap kecerunan ialah pecutan.", facts: () => [["0–10 s", "2 m/s²"], ["10–30 s", '0'], ["30–35 s", "−4 m/s²"]] },
  eArea: { text: "Luas di bawah v dari 0 hingga t ialah jarak yang telah dilalui kereta api.", facts: s => { const t = M.te(P('erratic', s)); return [['t', `${g(t, 1)} s`], ['area', `${g(M.se(t), 1)} m`]]; } },
  eS: { text: "s(t), dibina daripada luas. Kecerunannya pada setiap ketika ialah v.", facts: () => [['total', `${M.S_ER} m`]] },
  pPath: { text: "Parabola yang dilalui bola, tanpa rintangan udara.", facts: () => [["masa penerbangan", `${g(M.T_FLIGHT, 3)} s`], ['range', `${g(M.RANGE, 2)} m`], ['top', `${g(M.H_MAX, 3)} m`]] },
  pBall: { text: `Bola, dari tanah rata pada ${M.PROJ.v0} m/s dan ${M.PROJ.deg}°.`, facts: s => { const t = M.tp(P('proj', s)); return [['t', `${g(t, 2)} s`], ['x', `${g(M.px(t), 2)} m`], ['y', `${g(M.py(t), 2)} m`]]; } },
  pVel: { text: "Halaju dan komponennya. vₓ kekal sama; v_y mengecil kepada sifar di puncak dan bertambah ke bawah selepas itu.", facts: s => { const t = M.tp(P('proj', s)); return [['vₓ', `${g(M.VX0, 2)} m/s`], ['v_y', `${g(M.pvy(t), 2)} m/s`]]; } },
  pAcc: { text: "Graviti: satu-satunya pecutan, sama pada setiap titik penerbangan.", facts: () => [['g', `${M.G} m/s²`]] },
  nPath: { text: "Jalan membulat: jejari kelengkungannya sama di mana-mana.", facts: () => [['ρ', `${M.NT_R} m`]] },
  nCar: { text: `Kereta, mengelilingi sekali setiap ${M.NT_LAP} s secara purata, lebih laju di satu sisi pusingan berbanding sisi yang lain.`, facts: s => { const u = P('nt', s); return [['speed', `${g(M.ntV(u), 2)} m/s`]]; } },
  nVel: { text: "Halaju sepanjang uₜ, arah gerakan.", facts: s => [['v', `${g(M.ntV(P('nt', s)), 2)} m/s`]] },
  nAt: { text: "aₜ = dv/dt, sepanjang lintasan: ke hadapan semasa kereta bertambah laju, ke belakang semasa ia memperlahan.", facts: s => [['aₜ', `${g(M.ntAt(P('nt', s)), 2)} m/s²`]] },
  nAn: { text: "aₙ = v²/ρ, ke arah pusat. Ia tidak pernah lenyap pada lengkung, walaupun pada laju malar.", facts: s => [['aₙ', `${g(M.ntAn(P('nt', s)), 2)} m/s²`]] },
  nA: { text: "Pecutan jumlah: kedua-dua bahagian dijumlahkan. Ia menghala ke dalam lengkung, di hadapan atau di belakang jejari.", facts: s => { const u = P('nt', s); return [['a', `${g(Math.hypot(M.ntAt(u), M.ntAn(u)), 2)} m/s²`]]; } },
  cArm: { text: `Lengan berputar pada O dengan kadar yang tetap, sekali setiap ${M.PO_RUN} s.`, facts: s => [['θ̇', `${g(M.poRates(P('polar', s)).thd, 3)} rad/s`]] },
  cCollar: { text: "Kolar menggelongsor masuk dan keluar sepanjang lengan semasa ia berputar.", facts: s => { const q = M.poRates(P('polar', s)); return [['r', `${g(q.r, 2)} m`], ['ṙ', `${g(q.rd, 2)} m/s`]]; } },
  cVel: { text: "Bahagian jejari ṙ (sepanjang lengan) dan bahagian melintang rθ̇ (melintanginya).", facts: s => { const q = M.poRates(P('polar', s)); return [['v_r', `${g(q.vr, 2)} m/s`], ['v_θ', `${g(q.vth, 2)} m/s`]]; } },
  cAcc: { text: "a_r = r̈ − rθ̇² dan a_θ = rθ̈ + 2ṙθ̇. Sebutan 2ṙθ̇ ialah pecutan Coriolis.", facts: s => { const q = M.poRates(P('polar', s)); return [['a_r', `${g(q.ar, 2)} m/s²`], ['a_θ', `${g(q.ath, 2)} m/s²`]]; } },
  dFixed: { text: "Takal tetap hanya membelokkan tali di selekoh.", facts: () => [] },
  dCord: { text: "Tali. Panjangnya tetap, jadi kedudukan A dan B terikat: 2s_B + s_A = L.", facts: () => [['v_B', "−v_A / 2"]] },
  dB: { text: "Bongkah B tergantung pada dua untai. Ia bergerak separuh sepantas A, ke arah sebaliknya.", facts: () => [["apabila v_A = 2 m/s ke bawah", `B naik ${g(-M.VB)} m/s`]] },
  dA: { text: "Bongkah A pada hujung bebas tali.", facts: s => [["A bergerak", `${g(M.puA(P('pulley', s)), 2)} m ke bawah`], ["B bergerak", `${g(-M.puB(P('pulley', s)), 2)} m ke bawah`]] },
  lRoads: { text: "Dua jalan pada sudut tegak. Kedua-dua kereta melalui persimpangan pada ketika yang sama.", facts: () => [] },
  lA: { text: "Kereta A, memandu ke timur.", facts: () => [['v_A', `${M.REL.vA[0]} m/s ke timur`]] },
  lB: { text: "Kereta B, memandu ke utara.", facts: () => [['v_B', `${M.REL.vB[1]} m/s ke utara`]] },
  lTri: { text: "Persamaan v_B = v_A + v_B/A, dilukis hujung ke pangkal.", facts: () => [['v_B/A', `⟨${g(M.VBA[0])}, ${g(M.VBA[1])}⟩ m/s`]] },
  lSeen: { text: "Halaju B seperti dilihat oleh penumpang dalam A: ke belakang (barat) dan utara.", facts: () => [['speed', `${M.VBA_MAG} m/s`], ['direction', `${g(M.VBA_DEG, 1)}° ke utara daripada barat`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particlemotion.mjs
