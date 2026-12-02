// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const C = M.SC60;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kinematik satah jasad tegar", sub: "bagaimana setiap titik pada jasad bergerak",
    body: `
      <p class="lede">Zarah mempunyai satu halaju. Jasad tegar mempunyai halaju berbeza pada setiap titik, dan tugas bab ini ialah mencari kesemuanya daripada beberapa nombor: gerakan satu titik dan seberapa laju jasad itu berputar.</p>
      <p>Jasad yang bergerak dalam satah melakukan salah satu daripada tiga perkara:</p>
      <ul>
        <li><b>Translasi</b>: setiap garis di dalamnya mengekalkan arahnya, jadi setiap titik mempunyai halaju dan pecutan yang sama. Ia mungkin bergerak sepanjang garis lurus atau lengkung (gondola pada roda Ferris).</li>
        <li><b>Putaran pada paksi tetap</b>: setiap titik bergerak pada bulatan mengelilingi paksi (roda tenaga, pintu).</li>
        <li><b>Gerakan satah am</b>: kedua-duanya serentak (roda bergolek, rod penyambung).</li>
      </ul>
      <p>Roda berjejari ${M.WH.r} m bergolek tanpa gelinciran pada ${M.WH.v} m/s, jadi ia berputar pada ${tex.inline(String.raw`\omega = v/r = ${M.W_WH}\text{ rad/s}`)}. Titik sentuhannya berada dalam keadaan rehat pada ketika itu. Setiap titik lain bergerak seolah-olah roda berputar pada titik sentuhan: pusat pada ${M.WH.v} m/s, bahagian atas pada ${g(M.V_TOP)} m/s, dua kali laju roda, dan titik sama aras dengan gandar pada ${g(M.V_SIDE, 2)} m/s, pada 45° ke bawah atau ke atas. Satu titik pada bibir melakar sikloid, berhenti seketika setiap kali ia menyentuh jalan.</p>
`,
    cam: cam('open', 20, { az: -3, el: 4 }), lit: 'wVel', look: {}, scene: 'open',
    fig: "Bahagian atas bergerak dua kali lebih laju",
  },
  {
    kicker: '5.1', title: "Putaran pada paksi tetap", sub: "θ, ω dan α, serta titik yang dibawanya",
    body: `
      <p class="lede">Jasad yang berputar pada paksi tetap diperihalkan oleh satu sudut θ, sebagaimana zarah pada garis diperihalkan oleh satu kedudukan. <b>Halaju sudut</b> dan <b>pecutan sudut</b>nya ialah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} \\ \alpha\,d\theta = \omega\,d\omega \end{gathered}`)}</div>
      <p>dan dengan α malar, formula Bab 1 berlaku juga: ${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}, ${tex.inline(String.raw`\theta = \omega_0 t + \tfrac12\alpha t^2`)}, ${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`)}.</p>
      <p>Titik berjejari <i>r</i> bergerak pada bulatan, jadi bahagian normal dan tangen daripada Bab 1 memberikan gerakannya:</p>
      <div class="eq">${tex(String.raw`v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r`)}</div>
      <p>Roda tenaga berjejari ${M.FW.r} m bermula dari keadaan rehat dengan α = ${M.FW.al} rad/s². Selepas ${M.FW.T} s, ${tex.inline(String.raw`\omega = ${M.W_FW}\text{ rad/s}`)} dan ia telah berputar ${tex.inline(String.raw`\theta = \tfrac12(${M.FW.al})(${M.FW.T})^2 = ${M.TH_FW}\text{ rad}`)}, hampir satu pusingan. Titik pada bibirnya kemudian bergerak pada ${g(M.VR_FW, 2)} m/s dengan</p>
      <div class="eq">${tex(String.raw`\begin{gathered} a_t = ${n(M.AT_FW, 2)}, \quad a_n = ${M.W_FW}^2(${M.FW.r}) = ${n(M.AN_FW, 2)} \\ a = \sqrt{a_t^2 + a_n^2} = ${n(M.A_FW, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>hampir semuanya ke arah gandar. Rajah itu kemudian membiarkannya mengelongsor dan membawanya ke keadaan rehat; pada graf ω melawan <i>t</i>, kecerunan ialah α dan luas ialah sudut yang diputar.</p>
`,
    cam: cam('spin', 23, { az: 2, el: 4, dx: 0.4 }), lit: 'fAcc', look: {}, scene: 'spin',
    fig: "Kecerunan α, luas θ",
  },
  {
    kicker: '5.2', title: "Gear dan tali sawat", sub: "satu laju di tempat ia bersentuhan",
    body: `
      <p class="lede">Dua gear yang bergigi, atau dua takal yang disambung dengan tali sawat yang tidak tergelincir, berkongsi satu laju: gigi (atau tali sawat) pada titik sentuhan bergerak bersama. Satu fakta itu menghubungkan putaran kedua-duanya.</p>
      <div class="eq">${tex(String.raw`v = \omega_A r_A = \omega_B r_B \qquad \frac{\omega_B}{\omega_A} = \frac{r_A}{r_B}`)}</div>
      <p>Gear A, berjejari ${M.GR.rA} m, berputar pada ${M.GR.wA} rad/s dan memacu gear B, berjejari ${M.GR.rB} m. Di tempat gigi bertemu, kedua-dua bibir bergerak pada ${tex.inline(String.raw`${M.GR.wA}(${M.GR.rA}) = ${g(M.V_PITCH)}\text{ m/s}`)}, jadi</p>
      <div class="eq">${tex(String.raw`\omega_B = \frac{${g(M.V_PITCH)}}{${M.GR.rB}} = ${g(M.W_B)}\text{ rad/s}`)}</div>
      <p>dalam arah bertentangan. Gear yang lebih besar berputar ${M.GR.rB / M.GR.rA} kali lebih perlahan; bilangan gigi dalam nisbah yang sama (8 kepada 20 di sini), kerana gigi dijarakkan sama rata pada kedua-dua bibir. Tali sawat mengekalkan arah dan bukan membalikkannya, kecuali jika ia disilangkan.</p>
`,
    cam: cam('gears', 18, { az: 2, el: 6 }), lit: 'gV', look: {}, scene: 'gears',
    fig: "Laju bibir sama, putaran berbeza",
  },
  {
    kicker: '5.3', title: "Halaju relatif", sub: "halaju B daripada halaju A",
    body: `
      <p class="lede">Dilihat dari titik A pada jasad, mana-mana titik B yang lain hanya boleh bergerak pada bulatan mengelilingi A, kerana jaraknya tetap. Jadi halaju B ialah halaju A tambah putaran mengelilingi A:</p>
      <div class="eq">${tex(String.raw`\mathbf v_B = \mathbf v_A + \boldsymbol\omega\times\mathbf r_{B/A}`)}</div>
      <p>Dalam satah, ${tex.inline(String.raw`\omega\,\mathbf k\times(x\,\mathbf i + y\,\mathbf j) = \omega(-y\,\mathbf i + x\,\mathbf j)`)}: bahagian relatif ialah ω darab jarak, melintangi garis AB.</p>
      <p>Engkol-gelangsar: engkol OA, ${M.SC.r} m, berputar pada ${M.SC.w} rad/s yang tetap lawan arah jam; rod AB, ${M.SC.l} m, memacu gelangsar B sepanjang garis melalui O. Pada θ = ${M.SC.deg}°, A bergerak pada ${tex.inline(String.raw`\omega r = ${g(Math.hypot(...C.vA))}\text{ m/s}`)} melintangi engkol, ${tex.inline(String.raw`\mathbf v_A = (${n(C.vA[0], 3)},\ ${n(C.vA[1], 3)})`)}, dan ${tex.inline(String.raw`\mathbf r_{B/A} = (${n(C.rBA[0], 4)},\ ${n(C.rBA[1], 4)})`)} m. B hanya bergerak sepanjang <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf j: \quad 0 &= ${n(C.vA[1], 3)} + ${n(C.rBA[0], 4)}\,\omega_{AB} \\ \mathbf i: \quad v_B &= ${n(C.vA[0], 3)} + ${n(-C.rBA[1], 4)}\,\omega_{AB} \end{aligned}`)}</div>
      <p>jadi ${tex.inline(String.raw`\omega_{AB} = ${n(C.wAB, 2)}\text{ rad/s}`)} (ikut arah jam) dan ${tex.inline(String.raw`v_B = ${n(C.vB, 2)}\text{ m/s}`)}: gelangsar bergerak ke arah O pada ${g(-C.vB, 2)} m/s. Anak panah nipis pada B menjumlahkan kedua-dua bahagian. Graf menunjukkan v<sub>B</sub> sepanjang satu pusingan: sifar pada dua pusat mati, apabila engkol dan rod segaris.</p>
`,
    cam: cam('crank', 19, { az: -2 }), lit: 'cRel', look: {}, scene: 'crank',
    fig: "Dua bahagian membentuk halaju B",
  },
  {
    kicker: '5.4', title: "Pusat serta-merta", sub: "titik yang dijadikan pusat putaran jasad, buat seketika",
    body: `
      <p class="lede">Pada sebarang ketika, jasad dalam gerakan satah (yang tidak bertranslasi) mempunyai satu titik, mungkin di luar jasad, yang halajunya sifar: <b>pusat sifar halaju serta-merta</b>nya, IC. Pada ketika itu setiap titik bergerak seolah-olah jasad berputar pada IC:</p>
      <div class="eq">${tex(String.raw`v = \omega\,r_{/IC}`)}</div>
      <p>pada sudut tegak dengan garis dari IC. Untuk mencarinya, lukis garis yang melintangi halaju dua titik; garis itu bersilang pada IC. IC bagi roda yang bergolek ialah titik sentuhannya, seperti yang ditunjukkan pada pembukaan.</p>
      <p>Tangga ${M.LD.L} m menggelongsor dengan hujung atas A pada dinding dan kakinya B pada lantai; B ditarik keluar pada ${M.LD.vB} m/s. Apabila tangga membuat sudut ${M.LD.deg}° dengan lantai, garis yang melintangi v<sub>B</sub> ialah menegak melalui B dan garis yang melintangi v<sub>A</sub> mengufuk melalui A, jadi IC berada ${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)} m di atas B dan ${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 2)} m dari A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{${M.LD.vB}}{${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)}} = ${n(M.W_LD, 2)}\text{ rad/s} \\ v_A = ${n(M.W_LD, 2)}\,(${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 3)}) = ${n(M.VA_LD, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>ke bawah. Bahagian tengah, G, sentiasa ${M.LD.L / 2} m dari IC (separuh pepenjuru segi empat tepat yang dibentuknya dengan sudut dinding), jadi ${tex.inline(String.raw`v_G = ${n(M.W_LD, 2)}(${M.LD.L / 2}) = ${n(M.VG_LD, 2)}\text{ m/s}`)}, dan G bergerak pada bulatan mengelilingi sudut itu. IC bergerak apabila tangga menggelongsor: ia pusat bagi halaju sahaja, bukan bagi pecutan.</p>
`,
    cam: cam('ladder', 17, { az: 2, el: 4 }), lit: 'lIC', look: {}, scene: 'ladder',
    fig: "Berputar pada titik yang bergerak",
  },
  {
    kicker: '5.5', title: "Pecutan relatif", sub: "pecutan B daripada pecutan A",
    body: `
      <p class="lede">Membezakan peraturan halaju memberikan peraturan pecutan. Dilihat dari A, titik B bergerak pada bulatan mengelilingi A, jadi pecutan relatifnya mempunyai bahagian tangen dan bahagian normal:</p>
      <div class="eq">${tex(String.raw`\mathbf a_B = \mathbf a_A + \boldsymbol\alpha\times\mathbf r_{B/A} - \omega^2\,\mathbf r_{B/A}`)}</div>
      <p>Cari ω daripada halaju dahulu; ia masuk sebagai kuasa dua. IC tidak membantu di sini: pecutannya sendiri bukan sifar.</p>
      <p>Engkol-gelangsar yang sama pada θ = ${M.SC.deg}°. Engkol berputar dengan laju tetap, jadi pecutan A semuanya ke arah O, ${tex.inline(String.raw`\omega^2 r = ${g(Math.hypot(...C.aA))}\text{ m/s}^2`)}: ${tex.inline(String.raw`\mathbf a_A = (${n(C.aA[0], 2)},\ ${n(C.aA[1], 2)})`)}. Dengan ${tex.inline(String.raw`\omega_{AB}^2 = ${n(C.wAB ** 2, 3)}`)} daripada halaman 5.3, bahagian normal ialah ${tex.inline(String.raw`-\omega_{AB}^2\,\mathbf r_{B/A} = (${n(-(C.wAB ** 2) * C.rBA[0], 3)},\ ${n(-(C.wAB ** 2) * C.rBA[1], 3)})`)}. Pecutan B hanya sepanjang <i>x</i>, jadi:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} 0 &= ${n(C.aA[1], 2)} + ${n(C.rBA[0], 4)}\,\alpha_{AB} + ${n(-(C.wAB ** 2) * C.rBA[1], 3)} \\ a_B &= ${n(C.aA[0], 2)} + ${n(-C.rBA[1], 4)}\,\alpha_{AB} ${n(-(C.wAB ** 2) * C.rBA[0], 3)} \end{aligned}`)}</div>
      <p>jadi ${tex.inline(String.raw`\alpha_{AB} = ${n(C.aAB, 2)}\text{ rad/s}^2`)} (lawan arah jam) dan ${tex.inline(String.raw`a_B = ${n(C.aB, 2)}\text{ m/s}^2`)}. Graf menunjukkan a<sub>B</sub> sepanjang satu pusingan: terbesar pada pusat mati luar, ${tex.inline(String.raw`r\omega^2(1 + r/l)`)} = ${g(-M.crank(0).aB, 2)} m/s² ke arah O, dan lebih kecil pada pusat mati dalam, ${g(M.crank(Math.PI).aB, 2)} m/s². Enjin omboh digoncangkan oleh ketidakseragaman inilah.</p>
`,
    cam: cam('crankacc', 19, { az: 2 }), lit: 'xRel', look: {}, scene: 'crankacc',
    fig: "Tiga bahagian membentuk pecutan B",
  },
  {
    kicker: '5.6', title: "Bergolek tanpa gelinciran", sub: "pusat dan putaran, saling terikat",
    body: `
      <p class="lede">Roda yang bergolek tanpa gelinciran berputar sekali bagi setiap lilitan yang dilaluinya, jadi pusat dan putarannya terikat bersama:</p>
      <div class="eq">${tex(String.raw`v_G = \omega r, \qquad a_G = \alpha r`)}</div>
      <p>Titik sentuhan mempunyai halaju sifar, tetapi pecutannya bukan sifar. Gunakan peraturan pecutan relatif dari G ke titik sentuhan C, yang berjarak <i>r</i> lurus di bawah: bahagian α ialah ${tex.inline(String.raw`\alpha r`)} ke belakang, yang membatalkan ${tex.inline(String.raw`a_G`)} dengan tepat, dan yang tinggal ialah</p>
      <div class="eq">${tex(String.raw`a_C = \omega^2 r \quad\text{straight up}`)}</div>
      <p>Cakera berjejari ${M.RL.r} m bergolek pada ${M.RL.v} m/s dan bertambah laju pada ${M.RL.a} m/s², jadi ω = ${M.W_RL} rad/s dan α = ${M.AL_RL} rad/s². Titik sentuhannya memecut ke atas pada ${tex.inline(String.raw`${M.W_RL}^2(${M.RL.r}) = ${g(M.A_CONTACT[1])}\text{ m/s}^2`)}: ia terangkat dari tanah apabila titik seterusnya turun. Titik atas mempunyai ${tex.inline(String.raw`a_G + \alpha r = ${g(M.A_TOP[0])}`)} m/s² ke hadapan dan ${g(-M.A_TOP[1])} m/s² ke bawah, ${g(Math.hypot(...M.A_TOP), 2)} m/s² kesemuanya. Apabila rajah bertambah laju, bahagian ω² membesar mengikut kuasa dua laju manakala a<sub>G</sub> kekal sama.</p>
`,
    cam: cam('roll', 20, { az: -2, el: 4 }), lit: 'rContact', look: {}, scene: 'roll',
    fig: "Pegun, tetapi memecut",
  },
];

const P = (scene, s) => M.phase(scene, s);
const deg = r => ((r * 180 / Math.PI) % 360 + 360) % 360;
const ck = (k, s) => M.crank(M.scTh(P(k, s)));
const lad = s => { const u = P('ladder', s), th = M.ldTh(u), vb = M.ldVB(u); return { th, vb, w: vb / (M.LD.L * Math.sin(th)) }; };

export const PLATES = {
  wWheel: { text: `Roda berjejari ${M.WH.r} m bergolek pada ${M.WH.v} m/s tanpa gelinciran.`, facts: () => [['ω', `${M.W_WH} rad/s`]] },
  wVel: { text: "Halaju titik pada garis menegak dan sama aras dengan gandar. Setiap satu ialah ω darab jaraknya dari titik sentuhan tanah, melintangi garis itu.", facts: () => [['top', `${g(M.V_TOP)} m/s`], ['center', `${M.WH.v} m/s`], ["sama aras dengan gandar", `${g(M.V_SIDE, 2)} m/s`]] },
  wIC: { text: "Titik sentuhan: dalam keadaan rehat pada ketika ini. Garis putus-putus melalui hujung anak panah bertemu dengannya.", facts: () => [['v', '0']] },
  wCyc: { text: "Satu titik pada bibir. Lintasannya ialah sikloid, dengan satu cusp setiap kali ia mencecah tanah.", facts: s => [['rolled', `${g(M.whX(P('open', s)), 2)} m`]] },
  fWheel: { text: `Roda tenaga berjejari ${M.FW.r} m pada gandar tetap.`, facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['ω', `${g(f.w, 2)} rad/s`], ['α', `${g(f.al)} rad/s²`], ['θ', `${g(f.th, 2)} rad`]]; } },
  fPoint: { text: "Titik pada bibir. Halajunya ialah ωr, sepanjang bibir.", facts: s => [['v', `${g(M.fw(M.fwT(P('spin', s))).w * M.FW.r, 2)} m/s`]] },
  fAcc: { text: "Pecutan titik bibir: αr sepanjang bibir dan ω²r ke arah gandar.", facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['aₜ', `${g(f.al * M.FW.r, 2)} m/s²`], ['aₙ', `${g(f.w * f.w * M.FW.r, 2)} m/s²`]]; } },
  fGraph: { text: "ω melawan t: naik pada 3 rad/s², tetap, kemudian turun pada 3 rad/s². Kawasan berlorek ialah sudut yang diputar.", facts: () => [["keseluruhan larian", `${g(6 * Math.PI, 2)} rad (3 pusingan)`]] },
  gA: { text: `Gear A, jejari ${M.GR.rA} m, 8 gigi.`, facts: () => [['ω', `${M.GR.wA} rad/s`]] },
  gB: { text: `Gear B, jejari ${M.GR.rB} m, 20 gigi.`, facts: () => [['ω', `${g(M.W_B)} rad/s, ke arah sebaliknya`]] },
  gV: { text: "Di tempat gigi bertemu, kedua-dua bibir bergerak bersama.", facts: () => [['v', `${g(M.V_PITCH)} m/s`]] },
  cCrank: { text: `Engkol, ${M.SC.r} m, berputar pada ${M.SC.w} rad/s yang tetap pada O.`, facts: s => [['θ', `${g(deg(M.scTh(P('crank', s))), 0)}°`]] },
  cMain: { text: "Halaju A, melintangi engkol, dan halaju B, sepanjang pemandu.", facts: s => { const c = ck('crank', s); return [['v_A', `${g(Math.hypot(...c.vA), 2)} m/s`], ['v_B', `${g(c.vB, 2)} m/s`]]; } },
  cRel: { text: "Pada B: salinan v_A, kemudian ω_AB × r_B/A dari hujungnya. Kedua-duanya menjumlah kepada v_B.", facts: s => { const c = ck('crank', s); return [['ω_AB', `${g(c.wAB, 2)} rad/s`]]; } },
  cGraph: { text: "Halaju gelangsar bagi setiap sudut engkol. Ia sifar pada dua pusat mati.", facts: () => [["pada 60°", `${g(C.vB, 2)} m/s`]] },
  lLadder: { text: `Tangga ${M.LD.L} m, kakinya ditarik keluar kemudian ditolak balik pada ${M.LD.vB} m/s.`, facts: s => [['angle', `${g(lad(s).th * 180 / Math.PI, 1)}°`]] },
  lIC: { text: "Pusat serta-merta: melintangi halaju A dan B. Ia bergerak apabila tangga menggelongsor.", facts: s => [['ω', `${g(lad(s).w, 2)} rad/s`]] },
  lVel: { text: "Halaju kedua-dua hujung, masing-masing ω darab jaraknya dari IC.", facts: s => { const { th, vb, w } = lad(s); return [['v_B', `${g(vb, 2)} m/s`], ['v_A', `${g(Math.abs(w) * M.LD.L * Math.cos(th), 2)} m/s`]]; } },
  lG: { text: "Bahagian tengah tangga: sentiasa L/2 dari sudut, jadi ia bergerak pada bulatan.", facts: s => [['v_G', `${g(Math.abs(lad(s).w) * M.LD.L / 2, 2)} m/s`]] },
  xCrank: { text: "Engkol-gelangsar pada halaman 5.3.", facts: s => [['θ', `${g(deg(M.scTh(P('crankacc', s))), 0)}°`]] },
  xMain: { text: "Pecutan A (ke arah O) dan B (sepanjang pemandu).", facts: s => { const c = ck('crankacc', s); return [['a_A', `${g(Math.hypot(...c.aA), 1)} m/s²`], ['a_B', `${g(c.aB, 2)} m/s²`]]; } },
  xRel: { text: "Pada B: salinan a_A, kemudian α_AB × r_B/A, kemudian −ω_AB² r_B/A. Kesemuanya menjumlah kepada a_B.", facts: s => { const c = ck('crankacc', s); return [['α_AB', `${g(c.aAB, 2)} rad/s²`], ['ω_AB²', `${g(c.wAB ** 2, 2)} rad²/s²`]]; } },
  xGraph: { text: "Pecutan gelangsar bagi setiap sudut engkol.", facts: () => [["pada 60°", `${g(C.aB, 2)} m/s²`], ["pada 0°", `${g(M.crank(0).aB, 2)} m/s²`]] },
  rDisk: { text: `Cakera berjejari ${M.RL.r} m, bergolek dan bertambah laju pada ${M.RL.a} m/s².`, facts: s => [['v_G', `${g(M.rlV(M.rlT(P('roll', s))), 2)} m/s`], ['α', `${M.AL_RL} rad/s²`]] },
  rAG: { text: "Pecutan pusat, sepanjang lantai, dan halajunya.", facts: () => [['a_G', `${M.RL.a} m/s²`]] },
  rContact: { text: "Titik sentuhan: dalam keadaan rehat seketika, tetapi memecut lurus ke atas pada ω²r.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['a', `${g(v * v / M.RL.r, 2)} m/s²`]]; } },
  rRim: { text: "Titik atas dan dua titik sama aras dengan pusat, masing-masing a_G + α × r − ω² r.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['top', `${g(Math.hypot(...M.rollA(Math.PI / 2, v)), 2)} m/s²`]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidkinematics.mjs
