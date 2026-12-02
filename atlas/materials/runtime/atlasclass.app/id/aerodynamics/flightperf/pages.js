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
    kicker: "Bab 6", title: "Kinerja pesawat", sub: "empat gaya",
    body: `
      <p class="lede">Semua yang telah dibahas bersatu dalam empat gaya pada seluruh pesawat: <b>gaya angkat</b>, <b>berat</b>, <b>gaya dorong</b>, dan <b>gaya hambat</b>. Dalam penerbangan mendatar yang tunak, keempatnya seimbang berpasangan:</p>
      <div class="eq">${tex(String.raw`L = W, \qquad T = D`)}</div>
      <p>Bab ini mengikuti satu pesawat empat tempat duduk rekaan: ${f(A.W / 1000, 0)} kN, dengan sayap ${A.b} m kali ${f(A.S / A.b, 1)} m dari Bab 4 (<i>S</i> = ${A.S} m², <i>AR</i> = ${f(A.AR, 2)}). Terbang jelajah pada ${A.Vcr} m/s di permukaan laut, pesawat ini hanya memerlukan gaya dorong ${f(A.Dcr, 0)} N untuk menahan ${f(A.W / 1000, 0)} kN: rasio gaya angkat terhadap gaya hambat ${f(A.W / A.Dcr, 1)}.</p>
      <p>Kinerja mempertanyakan apa yang dihasilkan keseimbangan itu: sepelan apa pesawat dapat terbang, sejauh apa meluncur, dan secepat apa berbelok.</p>
      <p class="hintline">Gaya dorong dan gaya hambat digambar 5 kali lebih besar daripada gaya angkat dan berat.</p>`,
    cam: { target: at('forces', 0, 2.2, 0), az: -24, el: 14, dist: 23 }, lit: 'forces', scene: 'forces', look: {},
    fig: "Jelajah mendatar pada 50 m/s",
  },
  {
    kicker: '6.1', title: "Polar hambatan", sub: "rasio gaya angkat terhadap gaya hambat terbaik",
    body: `
      <p class="lede">Koefisien hambatan seluruh pesawat terdiri dari bagian yang tidak bergantung pada gaya angkat (gesekan kulit dan hambatan tekanan, Bab 3) ditambah hambatan induksi dari Bab 4:</p>
      <div class="eq">${tex(String.raw`C_D = C_{D,0} + K C_L^2, \qquad K = \frac{1}{\pi e\, AR}`)}</div>
      <p>Untuk seluruh pesawat, efisiensi <i>e</i> lebih rendah daripada sayap saja, karena badan pesawat dan ekor merusak distribusi gaya angkat. Di sini <i>C<sub>D</sub></i><sub>,0</sub> = ${A.CD0} dan <i>e</i> = ${A.e}, nilai khas pesawat latih roda tetap, sehingga <i>K</i> = ${f(A.K, 4)}.</p>
      <p>Garis dari titik asal ke suatu titik pada polar memiliki kemiringan <i>C<sub>L</sub></i>/<i>C<sub>D</sub></i> = <i>L</i>/<i>D</i>. Garis yang paling curam hanya menyinggung kurva, di tempat kedua bagian hambatan sama besar:</p>
      <div class="eq">${tex(String.raw`C_{L} = \sqrt{\frac{C_{D,0}}{K}}, \qquad \left(\frac{L}{D}\right)_\text{max} = \frac{1}{2\sqrt{K\,C_{D,0}}}`)}</div>
      <p>Untuk pesawat ini, nilainya <i>C<sub>L</sub></i> = ${f(A.CLmd, 3)} dan (<i>L</i>/<i>D</i>)<sub>max</sub> = ${f(A.LDmax, 1)}. Pesawat penumpang mencapai 17 sampai 20, dan pesawat layang terbaik 50 atau lebih.</p>`,
    cam: { target: at('polar', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'polar', scene: 'polar', look: {},
    fig: "Polar hambatan dan garis singgungnya",
  },
  {
    kicker: '6.2', title: "Hambatan terhadap kecepatan", sub: "kecepatan hambatan minimum",
    body: `
      <p class="lede">Dalam penerbangan mendatar, gaya angkat harus sama dengan berat pada setiap kecepatan. Terbang lebih lambat dan sayap memerlukan <i>C<sub>L</sub></i> yang lebih tinggi, sehingga hambatan induksi naik; terbang lebih cepat dan hambatan parasit naik bersama tekanan dinamik:</p>
      <div class="eq">${tex(String.raw`D = \tfrac12 \rho V^2 S\, C_{D,0} + \frac{K W^2}{\tfrac12 \rho V^2 S}`)}</div>
      <p>Bagian pertama bertambah sebagai <i>V</i>², bagian kedua berkurang sebagai 1/<i>V</i>². Jumlahnya paling kecil di tempat keduanya sama, pada <i>L</i>/<i>D</i> terbaik:</p>
      <div class="eq">${tex(String.raw`V_\text{md} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D,0}}\right)^{1/4}`)}</div>
      <p>Untuk pesawat ini di permukaan laut, <i>V</i><sub>md</sub> = ${f(A.Vmd, 1)} m/s dan hambatan di sana ${f(A.Dmin, 0)} N, yaitu berat dibagi ${f(A.LDmax, 1)}. Di bawah kecepatan itu, terbang lebih lambat memerlukan gaya dorong <i>lebih besar</i>: <b>daerah komando terbalik</b>, yang dijumpai pilot saat pendekatan akhir yang lambat.</p>
      <p class="hintline">Pesawat stall pada ${f(A.Vs, 1)} m/s, tepi kiri kurva (6.4).</p>`,
    cam: { target: at('drag', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'drag', scene: 'drag', look: {},
    fig: "Hambatan parasit, induksi, dan total",
  },
  {
    kicker: '6.3', title: "Meluncur", sub: "sejauh apa, dengan mesin mati",
    body: `
      <p class="lede">Dengan mesin mati, pesawat menukar ketinggian dengan kecepatan. Tarikan gravitasi sepanjang lintasan mengimbangi gaya hambat, dan sisa berat ditahan oleh gaya angkat:</p>
      <div class="eq">${tex(String.raw`D = W\sin\gamma, \quad L = W\cos\gamma \quad\Rightarrow\quad \tan\gamma = \frac{1}{L/D}`)}</div>
      <p>Sudut luncur hanya bergantung pada <i>L</i>/<i>D</i>, bukan pada berat. Luncuran paling landai terjadi pada (<i>L</i>/<i>D</i>)<sub>max</sub>: γ = ${f(A.gamma / M.DEG, 1)}°, sehingga dari ketinggian ${f(G.h / 1000, 0)} km pesawat ini dapat meluncur ${f(G.dist / 1000, 1)} km, pada kecepatan sekitar ${f(A.Vmd, 0)} m/s dan turun ${f(A.sink, 1)} m/s.</p>
      <p>Pesawat yang lebih berat meluncur pada sudut yang sama, hanya lebih cepat. Pada 2001, sebuah Airbus A330 yang kehabisan bahan bakar di atas Atlantik (Air Transat 236) meluncur sekitar 120 km sampai mendarat di Azores.</p>
      <p class="hintline">Digambar pada sudut sebenarnya. Gaya hambat digambar 5 kali lebih besar.</p>`,
    cam: { target: at('glide', 0, 1.2), az: -8, el: 14, dist: 30 }, lit: 'glide', scene: 'glide', look: {},
    fig: "Luncuran pada rasio gaya angkat terhadap gaya hambat terbaik",
  },
  {
    kicker: '6.4', title: "Kecepatan stall dan belokan", sub: "mengapa belokan curam lebih cepat stall",
    body: `
      <p class="lede">Kecepatan terendah yang dapat ditempuh pesawat adalah saat sayap mencapai <i>C<sub>L,</sub></i><sub>max</sub> (Bab 2). Dengan <i>C<sub>L,</sub></i><sub>max</sub> = ${A.CLmax} pada konfigurasi bersih:</p>
      <div class="eq">${tex(String.raw`V_s = \sqrt{\frac{2W}{\rho S\, C_{L,\max}}}`)}</div>
      <p>yaitu ${f(A.Vs, 1)} m/s (${f(kt(A.Vs), 0)} knot) di permukaan laut. Flap menaikkan <i>C<sub>L,</sub></i><sub>max</sub> agar bisa mendarat lebih lambat.</p>
      <p>Untuk berbelok, pesawat miring sebesar φ. Gaya angkat condong ke dalam; komponen vertikalnya tetap harus menahan berat, sehingga gaya angkat bertambah menjadi <i>n</i> kali berat, yaitu <b>faktor beban</b>, dan kecepatan stall ikut bertambah:</p>
      <div class="eq">${tex(String.raw`n = \frac{L}{W} = \frac{1}{\cos\phi}, \qquad V_{s,\text{turn}} = V_s\sqrt{n}, \qquad R = \frac{V^2}{g\tan\phi}`)}</div>
      <table class="data">
        <tr><th>kemiringan φ</th><th><i>n</i></th><th>kecepatan stall</th><th>jari-jari pada ${M.TURN.V} m/s</th></tr>
        ${M.TURN_TABLE.map(r => `<tr><td>${r.d}°</td><td>${f(r.n, 2)}</td><td>${f(r.Vs, 1)} m/s</td><td>${r.d ? `${f(r.R, 0)} m` : 'straight'}</td></tr>`).join('')}
      </table>
      <p>Pada 60°, sayap menanggung dua kali berat dan stall ${f((Math.SQRT2 - 1) * 100, 0)}% lebih cepat, itulah sebabnya belokan curam pada kecepatan rendah berbahaya.</p>`,
    cam: { target: at('turn', 0, 2.0), az: -14, el: 28, dist: 19 }, lit: 'turn', scene: 'turn', look: {},
    fig: "Belokan miring",
  },
];

export const PLATES = {
  forces: { text: `Gaya angkat dan berat kira-kira ${f(A.W / A.Dcr, 0)} kali lebih besar daripada gaya dorong dan gaya hambat. Rasio itu, L/D, adalah poros sisa bab ini.`,
    facts: () => [["berat = gaya angkat", `${f(A.W, 0)} N`], ["gaya dorong = gaya hambat pada 50 m/s", `${f(A.Dcr, 0)} N`], ["C_L saat jelajah", f(M.CLat(A.Vcr), 3)], ["L/D saat jelajah", f(A.W / A.Dcr, 1)]] },
  polar: { text: `Setiap titik pada kurva adalah pesawat pada satu koefisien gaya angkat, jadi pada satu kecepatan. Garis merah berjalan dari titik asal ke titik itu; kemiringannya adalah L/D. Garis biru adalah yang paling curam yang masih menyentuh kurva.`,
    facts: s => { const CL = M.polarCL(s.c); return [['C_L', f(CL, 3)], ['C_D', f(M.CD(CL), 4)], ['L/D', f(CL / M.CD(CL), 2)], ["L/D terbaik", `${f(A.LDmax, 2)} pada C_L ${f(A.CLmd, 3)}`]]; } },
  drag: { text: `Hambatan parasit naik sebagai V²; hambatan induksi turun sebagai 1/V². Total merah mencapai minimum di tempat keduanya berpotongan.`,
    facts: s => { const v = M.dragV(s.c); return [['V', `${f(v, 1)} m/s`], ['C_L', f(M.CLat(v), 3)], ['parasite', `${f(M.Dpar(v), 0)} N`], ['induced', `${f(M.Dind(v), 0)} N`], ['total', `${f(M.Dtot(v), 0)} N`]]; } },
  glide: { text: `Tanpa gaya dorong, berat yang condong sepanjang lintasan itulah yang menarik pesawat maju melawan gaya hambatnya.`,
    facts: () => [["L/D terbaik", f(A.LDmax, 2)], ["sudut luncur γ", `${f(A.gamma / M.DEG, 2)}°`], ["kecepatan luncur terbaik", `${f(A.Vmd, 1)} m/s`], ["laju turun", `${f(A.sink, 2)} m/s`], [`dari ${f(G.h, 0)} m`, `${f(G.dist / 1000, 2)} km`]] },
  turn: { text: `Gaya angkat merah miring bersama sayap. Komponen vertikalnya mengimbangi berat yang hitam; komponen ke dalamnya, berwarna biru, adalah gaya yang membelokkan pesawat.`,
    facts: s => { const phi = M.bankAt(s.c), n = M.nOf(phi); return [["kemiringan φ", `${f(phi / M.DEG, 1)}°`], ["faktor beban n", f(n, 3)], ["kecepatan stall", `${f(A.Vs * Math.sqrt(n), 1)} m/s`], ["jari-jari pada 50 m/s", `${f(M.radius(M.TURN.V, phi), 0)} m`]]; } },
};
