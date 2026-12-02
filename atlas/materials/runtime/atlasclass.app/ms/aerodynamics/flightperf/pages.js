// Chapter 6, page by page: airplane performance. The four forces, the drag polar and the best lift-to-drag ratio,
// drag against speed, gliding, and turns and the stall. Every number from model.js (a hypothetical light airplane).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A = M.AC, G = M.GLIDE;
const kt = v => v * 3600 / 1852;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Prestasi kapal terbang", sub: "empat daya",
    body: `
      <p class="lede">Segala-galanya setakat ini bersatu dalam empat daya pada seluruh kapal terbang: <b>daya angkat</b>, <b>berat</b>, <b>tujah</b> dan <b>daya seret</b>. Dalam penerbangan mantap dan mendatar, ia seimbang berpasangan:</p>
      <div class="eq">${tex(String.raw`L = W, \qquad T = D`)}</div>
      <p>Bab ini mengikuti satu kapal terbang hipotesis empat tempat duduk: ${f(A.W / 1000, 0)} kN, dengan sayap ${A.b} m kali ${f(A.S / A.b, 1)} m daripada Bab 4 (<i>S</i> = ${A.S} m², <i>AR</i> = ${f(A.AR, 2)}). Berjelajah pada ${A.Vcr} m/s di aras laut, ia hanya memerlukan ${f(A.Dcr, 0)} N tujah untuk menahan ${f(A.W / 1000, 0)} kN: nisbah daya angkat kepada daya seret ${f(A.W / A.Dcr, 1)}.</p>
      <p>Prestasi bertanya apa yang terhasil daripada keseimbangan itu: betapa perlahan ia boleh terbang, sejauh mana ia meluncur, sekecil mana ia boleh membelok.</p>
      <p class="hintline">Tujah dan daya seret dilukis 5 kali lebih besar daripada daya angkat dan berat.</p>`,
    cam: { target: at('forces', 0, 2.2, 0), az: -24, el: 14, dist: 23 }, lit: 'forces', scene: 'forces', look: {},
    fig: "Jelajah mendatar pada 50 m/s",
  },
  {
    kicker: '6.1', title: "Kutub seret", sub: "nisbah daya angkat kepada daya seret terbaik",
    body: `
      <p class="lede">Pekali daya seret seluruh kapal terbang ialah satu bahagian yang tidak bergantung pada daya angkat (geseran kulit dan daya seret tekanan, Bab 3) ditambah seretan aruhan Bab 4:</p>
      <div class="eq">${tex(String.raw`C_D = C_{D,0} + K C_L^2, \qquad K = \frac{1}{\pi e\, AR}`)}</div>
      <p>Bagi seluruh kapal terbang, kecekapan <i>e</i> lebih rendah daripada kecekapan sayap sahaja, kerana fiuslaj dan ekor merosakkan taburan daya angkat. Di sini <i>C<sub>D</sub></i><sub>,0</sub> = ${A.CD0} dan <i>e</i> = ${A.e}, nilai lazim bagi pesawat latihan beroda tetap, jadi <i>K</i> = ${f(A.K, 4)}.</p>
      <p>Garis dari asalan ke satu titik pada kutub mempunyai kecerunan <i>C<sub>L</sub></i>/<i>C<sub>D</sub></i> = <i>L</i>/<i>D</i>. Yang paling curam hanya menyentuh lengkung, di tempat kedua-dua bahagian daya seret sama:</p>
      <div class="eq">${tex(String.raw`C_{L} = \sqrt{\frac{C_{D,0}}{K}}, \qquad \left(\frac{L}{D}\right)_\text{max} = \frac{1}{2\sqrt{K\,C_{D,0}}}`)}</div>
      <p>Bagi kapal terbang ini, itu ialah <i>C<sub>L</sub></i> = ${f(A.CLmd, 3)} dan (<i>L</i>/<i>D</i>)<sub>max</sub> = ${f(A.LDmax, 1)}. Pesawat penumpang mencapai 17 hingga 20, dan peluncur terbaik 50 atau lebih.</p>`,
    cam: { target: at('polar', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'polar', scene: 'polar', look: {},
    fig: "Kutub seret dan tangennya",
  },
  {
    kicker: '6.2', title: "Daya seret melawan laju", sub: "laju daya seret minimum",
    body: `
      <p class="lede">Dalam penerbangan mendatar, daya angkat mesti sama dengan berat pada setiap laju. Terbang lebih perlahan dan sayap memerlukan <i>C<sub>L</sub></i> yang lebih tinggi, jadi seretan aruhan naik; terbang lebih laju dan daya seret parasit naik bersama tekanan dinamik:</p>
      <div class="eq">${tex(String.raw`D = \tfrac12 \rho V^2 S\, C_{D,0} + \frac{K W^2}{\tfrac12 \rho V^2 S}`)}</div>
      <p>Bahagian pertama bertambah mengikut <i>V</i>², bahagian kedua berkurang mengikut 1/<i>V</i>². Jumlahnya paling kecil di tempat kedua-duanya sama, pada <i>L</i>/<i>D</i> terbaik:</p>
      <div class="eq">${tex(String.raw`V_\text{md} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D,0}}\right)^{1/4}`)}</div>
      <p>Bagi kapal terbang ini di aras laut, <i>V</i><sub>md</sub> = ${f(A.Vmd, 1)} m/s dan daya seret di situ ialah ${f(A.Dmin, 0)} N, iaitu berat dibahagi ${f(A.LDmax, 1)}. Di bawah laju itu, terbang lebih perlahan memerlukan <i>lebih</i> tujah: <b>kawasan perintah songsang</b>, yang ditemui juruterbang semasa pendekatan akhir yang perlahan.</p>
      <p class="hintline">Kapal terbang mengalami stall pada ${f(A.Vs, 1)} m/s, pinggir kiri lengkung (6.4).</p>`,
    cam: { target: at('drag', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'drag', scene: 'drag', look: {},
    fig: "Daya seret parasit, aruhan dan jumlah",
  },
  {
    kicker: '6.3', title: "Meluncur", sub: "sejauh mana, enjin mati",
    body: `
      <p class="lede">Dengan enjin mati, kapal terbang menukar ketinggian dengan laju. Tarikan graviti di sepanjang lintasan mengimbangi daya seret, dan baki berat ditahan oleh daya angkat:</p>
      <div class="eq">${tex(String.raw`D = W\sin\gamma, \quad L = W\cos\gamma \quad\Rightarrow\quad \tan\gamma = \frac{1}{L/D}`)}</div>
      <p>Sudut luncur hanya bergantung pada <i>L</i>/<i>D</i>, bukan pada berat. Luncuran paling mendatar ialah pada (<i>L</i>/<i>D</i>)<sub>max</sub>: γ = ${f(A.gamma / M.DEG, 1)}°, jadi dari ${f(G.h / 1000, 0)} km ke atas, kapal terbang ini boleh meluncur ${f(G.dist / 1000, 1)} km, diterbangkan pada kira-kira ${f(A.Vmd, 0)} m/s dan menurun ${f(A.sink, 1)} m/s.</p>
      <p>Kapal terbang yang lebih berat meluncur pada sudut yang sama, cuma lebih laju. Pada 2001, sebuah Airbus A330 yang kehabisan bahan api di atas Atlantik (Air Transat 236) meluncur kira-kira 120 km untuk mendarat di Azores.</p>
      <p class="hintline">Dilukis pada sudut sebenar. Daya seret dilukis 5 kali lebih besar.</p>`,
    cam: { target: at('glide', 0, 1.2), az: -8, el: 14, dist: 30 }, lit: 'glide', scene: 'glide', look: {},
    fig: "Luncuran pada nisbah daya angkat kepada daya seret terbaik",
  },
  {
    kicker: '6.4', title: "Laju stall dan pusingan", sub: "mengapa pusingan curam mengalami stall lebih awal",
    body: `
      <p class="lede">Laju paling perlahan yang boleh dicapai kapal terbang ialah apabila sayap mencapai <i>C<sub>L,</sub></i><sub>max</sub> (Bab 2). Dengan <i>C<sub>L,</sub></i><sub>max</sub> = ${A.CLmax} bersih:</p>
      <div class="eq">${tex(String.raw`V_s = \sqrt{\frac{2W}{\rho S\, C_{L,\max}}}`)}</div>
      <p>iaitu ${f(A.Vs, 1)} m/s (${f(kt(A.Vs), 0)} knot) di aras laut. Kepak menaikkan <i>C<sub>L,</sub></i><sub>max</sub> supaya mendarat lebih perlahan.</p>
      <p>Untuk membelok, kapal terbang condong sebanyak φ. Daya angkat condong ke dalam; bahagian tegaknya mesti tetap menahan berat, jadi daya angkat bertambah menjadi <i>n</i> kali berat, iaitu <b>faktor beban</b>, dan laju stall bertambah bersamanya:</p>
      <div class="eq">${tex(String.raw`n = \frac{L}{W} = \frac{1}{\cos\phi}, \qquad V_{s,\text{turn}} = V_s\sqrt{n}, \qquad R = \frac{V^2}{g\tan\phi}`)}</div>
      <table class="data">
        <tr><th>condong φ</th><th><i>n</i></th><th>laju stall</th><th>jejari pada ${M.TURN.V} m/s</th></tr>
        ${M.TURN_TABLE.map(r => `<tr><td>${r.d}°</td><td>${f(r.n, 2)}</td><td>${f(r.Vs, 1)} m/s</td><td>${r.d ? `${f(r.R, 0)} m` : 'straight'}</td></tr>`).join('')}
      </table>
      <p>Pada 60°, sayap menanggung dua kali berat dan mengalami stall ${f((Math.SQRT2 - 1) * 100, 0)}% lebih laju, itulah sebabnya pusingan curam pada laju rendah berbahaya.</p>`,
    cam: { target: at('turn', 0, 2.0), az: -14, el: 28, dist: 19 }, lit: 'turn', scene: 'turn', look: {},
    fig: "Pusingan condong",
  },
];

export const PLATES = {
  forces: { text: `Daya angkat dan berat kira-kira ${f(A.W / A.Dcr, 0)} kali lebih besar daripada tujah dan daya seret. Nisbah itu, L/D, ialah asas bagi baki bab ini.`,
    facts: () => [["berat = daya angkat", `${f(A.W, 0)} N`], ["tujah = daya seret pada 50 m/s", `${f(A.Dcr, 0)} N`], ["C_L semasa jelajah", f(M.CLat(A.Vcr), 3)], ["L/D semasa jelajah", f(A.W / A.Dcr, 1)]] },
  polar: { text: `Setiap titik pada lengkung ialah kapal terbang pada satu pekali daya angkat, jadi pada satu laju. Garis merah dari asalan ke titik itu; kecerunannya ialah L/D. Garis biru ialah yang paling curam yang masih menyentuh lengkung.`,
    facts: s => { const CL = M.polarCL(s.c); return [['C_L', f(CL, 3)], ['C_D', f(M.CD(CL), 4)], ['L/D', f(CL / M.CD(CL), 2)], ["L/D terbaik", `${f(A.LDmax, 2)} pada C_L ${f(A.CLmd, 3)}`]]; } },
  drag: { text: `Daya seret parasit naik mengikut V²; seretan aruhan turun mengikut 1/V². Jumlah merah mempunyai minimum di tempat ia bersilang.`,
    facts: s => { const v = M.dragV(s.c); return [['V', `${f(v, 1)} m/s`], ['C_L', f(M.CLat(v), 3)], ['parasite', `${f(M.Dpar(v), 0)} N`], ['induced', `${f(M.Dind(v), 0)} N`], ['total', `${f(M.Dtot(v), 0)} N`]]; } },
  glide: { text: `Tanpa tujah, berat yang condong di sepanjang lintasan ialah yang menarik kapal terbang ke hadapan melawan daya seretnya.`,
    facts: () => [["L/D terbaik", f(A.LDmax, 2)], ["sudut luncur γ", `${f(A.gamma / M.DEG, 2)}°`], ["laju luncur terbaik", `${f(A.Vmd, 1)} m/s`], ["kadar jatuh", `${f(A.sink, 2)} m/s`], [`dari ${f(G.h, 0)} m`, `${f(G.dist / 1000, 2)} km`]] },
  turn: { text: `Daya angkat merah condong bersama sayap. Bahagian tegaknya mengimbangi berat dakwat; bahagian ke dalamnya, berwarna biru, ialah daya yang memusingkan kapal terbang.`,
    facts: s => { const phi = M.bankAt(s.c), n = M.nOf(phi); return [["condong φ", `${f(phi / M.DEG, 1)}°`], ["faktor beban n", f(n, 3)], ["laju stall", `${f(A.Vs * Math.sqrt(n), 1)} m/s`], ["jejari pada 50 m/s", `${f(M.radius(M.TURN.V, phi), 0)} m`]]; } },
};
