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
    kicker: "Bab 5", title: "Kinematika bidang benda tegar", sub: "bagaimana setiap titik pada benda bergerak",
    body: `
      <p class="lede">Sebuah partikel memiliki satu kecepatan. Benda tegar memiliki kecepatan yang berbeda di setiap titik, dan tugas bab ini adalah menemukan semuanya dari beberapa bilangan: gerak satu titik dan seberapa cepat benda berputar.</p>
      <p>Benda yang bergerak pada bidang melakukan salah satu dari tiga hal:</p>
      <ul>
        <li><b>Translasi</b>: setiap garis di dalamnya mempertahankan arahnya, sehingga setiap titik memiliki kecepatan dan percepatan yang sama. Benda dapat bergerak sepanjang garis lurus atau lengkung (gondola pada kincir ria).</li>
        <li><b>Rotasi terhadap sumbu tetap</b>: setiap titik bergerak pada lingkaran terhadap sumbu (roda gila, pintu).</li>
        <li><b>Gerak bidang umum</b>: keduanya sekaligus (roda yang menggelinding, batang penghubung).</li>
      </ul>
      <p>Roda berjari-jari ${M.WH.r} m menggelinding tanpa selip dengan ${M.WH.v} m/s, sehingga berputar pada ${tex.inline(String.raw`\omega = v/r = ${M.W_WH}\text{ rad/s}`)}. Titik kontaknya diam pada saat itu. Setiap titik lain bergerak seolah-olah roda berputar terhadap titik kontak: pusatnya pada ${M.WH.v} m/s, puncaknya pada ${g(M.V_TOP)} m/s, dua kali laju roda, dan titik-titik yang sejajar dengan poros pada ${g(M.V_SIDE, 2)} m/s, pada 45° ke bawah atau ke atas. Satu titik di tepi menelusuri sikloid, dan diam setiap kali menyentuh jalan.</p>`,
    cam: cam('open', 20, { az: -3, el: 4 }), lit: 'wVel', look: {}, scene: 'open',
    fig: "Titik puncak bergerak dua kali lebih cepat",
  },
  {
    kicker: '5.1', title: "Rotasi terhadap sumbu tetap", sub: "θ, ω dan α, dan titik-titik yang dibawanya",
    body: `
      <p class="lede">Benda yang berputar terhadap sumbu tetap dijelaskan oleh satu sudut θ, seperti partikel pada garis dijelaskan oleh satu posisi. <b>Kecepatan sudut</b> dan <b>percepatan sudut</b>nya adalah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} \\ \alpha\,d\theta = \omega\,d\omega \end{gathered}`)}</div>
      <p>dan dengan α konstan, rumus-rumus Bab 1 dapat dipakai: ${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}, ${tex.inline(String.raw`\theta = \omega_0 t + \tfrac12\alpha t^2`)}, ${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`)}.</p>
      <p>Titik pada jari-jari <i>r</i> bergerak pada lingkaran, sehingga bagian normal dan tangensial dari Bab 1 menjelaskan geraknya:</p>
      <div class="eq">${tex(String.raw`v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r`)}</div>
      <p>Sebuah roda gila berjari-jari ${M.FW.r} m mulai dari keadaan diam dengan α = ${M.FW.al} rad/s². Setelah ${M.FW.T} s, ${tex.inline(String.raw`\omega = ${M.W_FW}\text{ rad/s}`)} dan roda telah berputar ${tex.inline(String.raw`\theta = \tfrac12(${M.FW.al})(${M.FW.T})^2 = ${M.TH_FW}\text{ rad}`)}, sedikit kurang dari satu putaran. Sebuah titik di tepinya kemudian bergerak dengan ${g(M.VR_FW, 2)} m/s dengan</p>
      <div class="eq">${tex(String.raw`\begin{gathered} a_t = ${n(M.AT_FW, 2)}, \quad a_n = ${M.W_FW}^2(${M.FW.r}) = ${n(M.AN_FW, 2)} \\ a = \sqrt{a_t^2 + a_n^2} = ${n(M.A_FW, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>hampir semuanya menuju sumbu. Gambar kemudian membiarkannya meluncur bebas dan membawanya ke keadaan diam; pada grafik ω terhadap <i>t</i>, kemiringannya adalah α dan luasnya adalah sudut yang ditempuh.</p>`,
    cam: cam('spin', 23, { az: 2, el: 4, dx: 0.4 }), lit: 'fAcc', look: {}, scene: 'spin',
    fig: "Kemiringan α, luas θ",
  },
  {
    kicker: '5.2', title: "Roda gigi dan sabuk", sub: "satu laju di tempat keduanya bersentuhan",
    body: `
      <p class="lede">Dua roda gigi yang saling bertaut, atau dua katrol yang dihubungkan sabuk yang tidak selip, memiliki satu laju yang sama: gigi (atau sabuk) di titik kontak bergerak bersama. Satu fakta itu menghubungkan rotasi keduanya.</p>
      <div class="eq">${tex(String.raw`v = \omega_A r_A = \omega_B r_B \qquad \frac{\omega_B}{\omega_A} = \frac{r_A}{r_B}`)}</div>
      <p>Roda gigi A, jari-jari ${M.GR.rA} m, berputar pada ${M.GR.wA} rad/s dan menggerakkan roda gigi B, jari-jari ${M.GR.rB} m. Di tempat gigi-gigi bertemu, kedua tepi bergerak pada ${tex.inline(String.raw`${M.GR.wA}(${M.GR.rA}) = ${g(M.V_PITCH)}\text{ m/s}`)}, sehingga</p>
      <div class="eq">${tex(String.raw`\omega_B = \frac{${g(M.V_PITCH)}}{${M.GR.rB}} = ${g(M.W_B)}\text{ rad/s}`)}</div>
      <p>dengan arah berlawanan. Roda gigi yang lebih besar berputar ${M.GR.rB / M.GR.rA} kali lebih lambat; jumlah giginya berada pada perbandingan yang sama (8 banding 20 di sini), karena gigi berjarak sama pada kedua tepi. Sabuk mempertahankan arah, tidak membaliknya, kecuali jika disilangkan.</p>`,
    cam: cam('gears', 18, { az: 2, el: 6 }), lit: 'gV', look: {}, scene: 'gears',
    fig: "Laju tepi sama, putaran berbeda",
  },
  {
    kicker: '5.3', title: "Kecepatan relatif", sub: "kecepatan B dari kecepatan A",
    body: `
      <p class="lede">Jika diamati dari sebuah titik A pada benda, titik lain B hanya dapat bergerak pada lingkaran terhadap A, karena jarak keduanya tetap. Jadi kecepatan B adalah kecepatan A ditambah putaran terhadap A:</p>
      <div class="eq">${tex(String.raw`\mathbf v_B = \mathbf v_A + \boldsymbol\omega\times\mathbf r_{B/A}`)}</div>
      <p>Pada bidang, ${tex.inline(String.raw`\omega\,\mathbf k\times(x\,\mathbf i + y\,\mathbf j) = \omega(-y\,\mathbf i + x\,\mathbf j)`)}: bagian relatif adalah ω dikali jarak, tegak lurus garis AB.</p>
      <p>Sebuah mekanisme engkol-peluncur: engkol OA, ${M.SC.r} m, berputar dengan laju tetap ${M.SC.w} rad/s berlawanan arah jarum jam; batang AB, ${M.SC.l} m, menggerakkan peluncur B sepanjang garis melalui O. Pada θ = ${M.SC.deg}°, A bergerak pada ${tex.inline(String.raw`\omega r = ${g(Math.hypot(...C.vA))}\text{ m/s}`)} tegak lurus engkol, ${tex.inline(String.raw`\mathbf v_A = (${n(C.vA[0], 3)},\ ${n(C.vA[1], 3)})`)}, dan ${tex.inline(String.raw`\mathbf r_{B/A} = (${n(C.rBA[0], 4)},\ ${n(C.rBA[1], 4)})`)} m. B hanya bergerak sepanjang <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf j: \quad 0 &= ${n(C.vA[1], 3)} + ${n(C.rBA[0], 4)}\,\omega_{AB} \\ \mathbf i: \quad v_B &= ${n(C.vA[0], 3)} + ${n(-C.rBA[1], 4)}\,\omega_{AB} \end{aligned}`)}</div>
      <p>sehingga ${tex.inline(String.raw`\omega_{AB} = ${n(C.wAB, 2)}\text{ rad/s}`)} (searah jarum jam) dan ${tex.inline(String.raw`v_B = ${n(C.vB, 2)}\text{ m/s}`)}: peluncur bergerak menuju O dengan ${g(-C.vB, 2)} m/s. Panah-panah tipis di B menjumlahkan kedua bagian. Grafik menunjukkan v<sub>B</sub> sepanjang satu putaran penuh: nol pada kedua titik mati, ketika engkol dan batang sejajar.</p>`,
    cam: cam('crank', 19, { az: -2 }), lit: 'cRel', look: {}, scene: 'crank',
    fig: "Dua bagian membentuk kecepatan B",
  },
  {
    kicker: '5.4', title: "Pusat sesaat", sub: "titik tempat benda berputar, untuk saat ini",
    body: `
      <p class="lede">Pada setiap saat, benda yang bergerak pada bidang (tidak bertranslasi) memiliki satu titik, mungkin di luar benda, yang kecepatannya nol: <b>pusat sesaat kecepatan nol</b>, IC. Pada saat itu setiap titik bergerak seolah-olah benda berputar terhadap IC:</p>
      <div class="eq">${tex(String.raw`v = \omega\,r_{/IC}`)}</div>
      <p>tegak lurus terhadap garis dari IC. Untuk menemukannya, tarik garis tegak lurus kecepatan dua titik; keduanya berpotongan di IC. IC roda yang menggelinding adalah titik kontaknya, seperti yang ditunjukkan pada pembuka.</p>
      <p>Sebuah tangga ${M.LD.L} m meluncur dengan ujung atas A pada dinding dan kaki B pada lantai; B ditarik keluar dengan ${M.LD.vB} m/s. Ketika tangga membentuk sudut ${M.LD.deg}° dengan lantai, garis tegak lurus v<sub>B</sub> adalah garis vertikal melalui B dan garis tegak lurus v<sub>A</sub> adalah garis horizontal melalui A, sehingga IC berada ${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)} m di atas B dan ${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 2)} m dari A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{${M.LD.vB}}{${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)}} = ${n(M.W_LD, 2)}\text{ rad/s} \\ v_A = ${n(M.W_LD, 2)}\,(${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 3)}) = ${n(M.VA_LD, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>ke bawah. Titik tengah, G, selalu berjarak ${M.LD.L / 2} m dari IC (setengah diagonal persegi panjang yang dibentuknya dengan sudut dinding), sehingga ${tex.inline(String.raw`v_G = ${n(M.W_LD, 2)}(${M.LD.L / 2}) = ${n(M.VG_LD, 2)}\text{ m/s}`)}, dan G bergerak pada lingkaran terhadap sudut itu. IC berpindah saat tangga meluncur: IC hanyalah pusat untuk kecepatan, bukan untuk percepatan.</p>`,
    cam: cam('ladder', 17, { az: 2, el: 4 }), lit: 'lIC', look: {}, scene: 'ladder',
    fig: "Berputar terhadap titik yang bergerak",
  },
  {
    kicker: '5.5', title: "Percepatan relatif", sub: "percepatan B dari percepatan A",
    body: `
      <p class="lede">Mendiferensialkan aturan kecepatan menghasilkan aturan percepatan. Dilihat dari A, titik B bergerak pada lingkaran terhadap A, sehingga percepatan relatifnya memiliki bagian tangensial dan bagian normal:</p>
      <div class="eq">${tex(String.raw`\mathbf a_B = \mathbf a_A + \boldsymbol\alpha\times\mathbf r_{B/A} - \omega^2\,\mathbf r_{B/A}`)}</div>
      <p>Cari ω dari kecepatan terlebih dahulu; ω muncul dalam bentuk kuadrat. IC tidak membantu di sini: percepatannya sendiri tidak nol.</p>
      <p>Mekanisme engkol-peluncur yang sama pada θ = ${M.SC.deg}°. Engkol berputar stabil, sehingga percepatan A seluruhnya menuju O, ${tex.inline(String.raw`\omega^2 r = ${g(Math.hypot(...C.aA))}\text{ m/s}^2`)}: ${tex.inline(String.raw`\mathbf a_A = (${n(C.aA[0], 2)},\ ${n(C.aA[1], 2)})`)}. Dengan ${tex.inline(String.raw`\omega_{AB}^2 = ${n(C.wAB ** 2, 3)}`)} dari halaman 5.3, bagian normalnya adalah ${tex.inline(String.raw`-\omega_{AB}^2\,\mathbf r_{B/A} = (${n(-(C.wAB ** 2) * C.rBA[0], 3)},\ ${n(-(C.wAB ** 2) * C.rBA[1], 3)})`)}. Percepatan B hanya sepanjang <i>x</i>, sehingga:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} 0 &= ${n(C.aA[1], 2)} + ${n(C.rBA[0], 4)}\,\alpha_{AB} + ${n(-(C.wAB ** 2) * C.rBA[1], 3)} \\ a_B &= ${n(C.aA[0], 2)} + ${n(-C.rBA[1], 4)}\,\alpha_{AB} ${n(-(C.wAB ** 2) * C.rBA[0], 3)} \end{aligned}`)}</div>
      <p>jadi ${tex.inline(String.raw`\alpha_{AB} = ${n(C.aAB, 2)}\text{ rad/s}^2`)} (berlawanan arah jarum jam) dan ${tex.inline(String.raw`a_B = ${n(C.aB, 2)}\text{ m/s}^2`)}. Grafik menunjukkan a<sub>B</sub> sepanjang satu putaran: terbesar pada titik mati luar, ${tex.inline(String.raw`r\omega^2(1 + r/l)`)} = ${g(-M.crank(0).aB, 2)} m/s² menuju O, dan lebih kecil pada titik mati dalam, ${g(M.crank(Math.PI).aB, 2)} m/s². Mesin torak bergetar justru karena ketidakmerataan ini.</p>`,
    cam: cam('crankacc', 19, { az: 2 }), lit: 'xRel', look: {}, scene: 'crankacc',
    fig: "Tiga bagian membentuk percepatan B",
  },
  {
    kicker: '5.6', title: "Menggelinding tanpa selip", sub: "pusat dan putaran, saling terikat",
    body: `
      <p class="lede">Roda yang menggelinding tanpa selip berputar satu kali untuk setiap keliling yang ditempuhnya, sehingga pusat dan putarannya saling terikat:</p>
      <div class="eq">${tex(String.raw`v_G = \omega r, \qquad a_G = \alpha r`)}</div>
      <p>Titik kontak memiliki kecepatan nol, tetapi percepatannya tidak nol. Terapkan aturan percepatan relatif dari G ke titik kontak C, yang berjarak <i>r</i> tepat di bawahnya: bagian α adalah ${tex.inline(String.raw`\alpha r`)} ke belakang, yang persis meniadakan ${tex.inline(String.raw`a_G`)}, dan yang tersisa adalah</p>
      <div class="eq">${tex(String.raw`a_C = \omega^2 r \quad\text{straight up}`)}</div>
      <p>Sebuah cakram berjari-jari ${M.RL.r} m menggelinding pada ${M.RL.v} m/s dan dipercepat ${M.RL.a} m/s², sehingga ω = ${M.W_RL} rad/s dan α = ${M.AL_RL} rad/s². Titik kontaknya dipercepat ke atas sebesar ${tex.inline(String.raw`${M.W_RL}^2(${M.RL.r}) = ${g(M.A_CONTACT[1])}\text{ m/s}^2`)}: titik itu terangkat dari tanah saat titik berikutnya turun. Titik puncak memiliki ${tex.inline(String.raw`a_G + \alpha r = ${g(M.A_TOP[0])}`)} m/s² ke depan dan ${g(-M.A_TOP[1])} m/s² ke bawah, ${g(Math.hypot(...M.A_TOP), 2)} m/s² seluruhnya. Saat gambar bertambah cepat, bagian ω² tumbuh dengan kuadrat laju sementara a<sub>G</sub> tetap sama.</p>`,
    cam: cam('roll', 20, { az: -2, el: 4 }), lit: 'rContact', look: {}, scene: 'roll',
    fig: "Diam, tetapi dipercepat",
  },
];

const P = (scene, s) => M.phase(scene, s);
const deg = r => ((r * 180 / Math.PI) % 360 + 360) % 360;
const ck = (k, s) => M.crank(M.scTh(P(k, s)));
const lad = s => { const u = P('ladder', s), th = M.ldTh(u), vb = M.ldVB(u); return { th, vb, w: vb / (M.LD.L * Math.sin(th)) }; };

export const PLATES = {
  wWheel: { text: `Roda berjari-jari ${M.WH.r} m menggelinding pada ${M.WH.v} m/s tanpa selip.`, facts: () => [['ω', `${M.W_WH} rad/s`]] },
  wVel: { text: "Kecepatan titik-titik pada garis vertikal dan yang sejajar dengan poros. Masing-masing adalah ω dikali jaraknya dari kontak dengan tanah, tegak lurus garis itu.", facts: () => [['top', `${g(M.V_TOP)} m/s`], ['center', `${M.WH.v} m/s`], ["setinggi poros roda", `${g(M.V_SIDE, 2)} m/s`]] },
  wIC: { text: "Titik kontak: diam pada saat ini. Garis putus-putus melalui ujung-ujung panah bertemu di sana.", facts: () => [['v', '0']] },
  wCyc: { text: "Satu titik di tepi. Lintasannya adalah sikloid, dengan ujung runcing setiap kali menyentuh tanah.", facts: s => [['rolled', `${g(M.whX(P('open', s)), 2)} m`]] },
  fWheel: { text: `Roda gila berjari-jari ${M.FW.r} m pada poros tetap.`, facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['ω', `${g(f.w, 2)} rad/s`], ['α', `${g(f.al)} rad/s²`], ['θ', `${g(f.th, 2)} rad`]]; } },
  fPoint: { text: "Sebuah titik di tepi. Kecepatannya ωr, sepanjang tepi.", facts: s => [['v', `${g(M.fw(M.fwT(P('spin', s))).w * M.FW.r, 2)} m/s`]] },
  fAcc: { text: "Percepatan titik tepi: αr sepanjang tepi dan ω²r menuju poros.", facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['aₜ', `${g(f.al * M.FW.r, 2)} m/s²`], ['aₙ', `${g(f.w * f.w * M.FW.r, 2)} m/s²`]]; } },
  fGraph: { text: "ω terhadap t: naik pada 3 rad/s², tetap, lalu turun pada 3 rad/s². Luas yang diarsir adalah sudut yang ditempuh.", facts: () => [["seluruh lintasan", `${g(6 * Math.PI, 2)} rad (3 putaran)`]] },
  gA: { text: `Roda gigi A, jari-jari ${M.GR.rA} m, 8 gigi.`, facts: () => [['ω', `${M.GR.wA} rad/s`]] },
  gB: { text: `Roda gigi B, jari-jari ${M.GR.rB} m, 20 gigi.`, facts: () => [['ω', `${g(M.W_B)} rad/s, arah sebaliknya`]] },
  gV: { text: "Di tempat gigi-gigi bertemu, kedua tepi bergerak bersama.", facts: () => [['v', `${g(M.V_PITCH)} m/s`]] },
  cCrank: { text: `Engkol, ${M.SC.r} m, berputar pada ${M.SC.w} rad/s yang tetap terhadap O.`, facts: s => [['θ', `${g(deg(M.scTh(P('crank', s))), 0)}°`]] },
  cMain: { text: "Kecepatan A, tegak lurus engkol, dan kecepatan B, sepanjang pemandu.", facts: s => { const c = ck('crank', s); return [['v_A', `${g(Math.hypot(...c.vA), 2)} m/s`], ['v_B', `${g(c.vB, 2)} m/s`]]; } },
  cRel: { text: "Di B: salinan v_A, lalu ω_AB × r_B/A dari ujungnya. Keduanya berjumlah v_B.", facts: s => { const c = ck('crank', s); return [['ω_AB', `${g(c.wAB, 2)} rad/s`]]; } },
  cGraph: { text: "Kecepatan peluncur untuk setiap sudut engkol. Nol pada kedua titik mati.", facts: () => [["pada 60°", `${g(C.vB, 2)} m/s`]] },
  lLadder: { text: `Tangga ${M.LD.L} m, kakinya ditarik keluar lalu didorong kembali pada ${M.LD.vB} m/s.`, facts: s => [['angle', `${g(lad(s).th * 180 / Math.PI, 1)}°`]] },
  lIC: { text: "Pusat sesaat: tegak lurus kecepatan A dan B. Berpindah saat tangga meluncur.", facts: s => [['ω', `${g(lad(s).w, 2)} rad/s`]] },
  lVel: { text: "Kecepatan kedua ujung, masing-masing ω dikali jaraknya dari IC.", facts: s => { const { th, vb, w } = lad(s); return [['v_B', `${g(vb, 2)} m/s`], ['v_A', `${g(Math.abs(w) * M.LD.L * Math.cos(th), 2)} m/s`]]; } },
  lG: { text: "Titik tengah tangga: selalu L/2 dari sudut, sehingga bergerak pada lingkaran.", facts: s => [['v_G', `${g(Math.abs(lad(s).w) * M.LD.L / 2, 2)} m/s`]] },
  xCrank: { text: "Mekanisme engkol-peluncur pada halaman 5.3.", facts: s => [['θ', `${g(deg(M.scTh(P('crankacc', s))), 0)}°`]] },
  xMain: { text: "Percepatan A (menuju O) dan B (sepanjang pemandu).", facts: s => { const c = ck('crankacc', s); return [['a_A', `${g(Math.hypot(...c.aA), 1)} m/s²`], ['a_B', `${g(c.aB, 2)} m/s²`]]; } },
  xRel: { text: "Di B: salinan a_A, lalu α_AB × r_B/A, lalu −ω_AB² r_B/A. Ketiganya berjumlah a_B.", facts: s => { const c = ck('crankacc', s); return [['α_AB', `${g(c.aAB, 2)} rad/s²`], ['ω_AB²', `${g(c.wAB ** 2, 2)} rad²/s²`]]; } },
  xGraph: { text: "Percepatan peluncur untuk setiap sudut engkol.", facts: () => [["pada 60°", `${g(C.aB, 2)} m/s²`], ["pada 0°", `${g(M.crank(0).aB, 2)} m/s²`]] },
  rDisk: { text: `Cakram berjari-jari ${M.RL.r} m, menggelinding dan dipercepat ${M.RL.a} m/s².`, facts: s => [['v_G', `${g(M.rlV(M.rlT(P('roll', s))), 2)} m/s`], ['α', `${M.AL_RL} rad/s²`]] },
  rAG: { text: "Percepatan pusat, sepanjang lantai, dan kecepatannya.", facts: () => [['a_G', `${M.RL.a} m/s²`]] },
  rContact: { text: "Titik kontak: diam sesaat, tetapi dipercepat lurus ke atas sebesar ω²r.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['a', `${g(v * v / M.RL.r, 2)} m/s²`]]; } },
  rRim: { text: "Titik puncak dan kedua titik yang sejajar dengan pusat, masing-masing a_G + α × r − ω² r.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['top', `${g(Math.hypot(...M.rollA(Math.PI / 2, v)), 2)} m/s²`]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidkinematics.mjs
