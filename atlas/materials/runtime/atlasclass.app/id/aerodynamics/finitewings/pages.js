// Chapter 4, page by page: finite wings. Tip vortices, downwash and induced drag, the spanwise lift, aspect ratio and
// the finite-wing lift slope. Every number from model.js (Prandtl's lifting-line theory, solved there).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const F = M.FLIGHT;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sayap berhingga", sub: "apa yang terjadi di ujung sayap",
    body: `
      <p class="lede">Airfoil pada Bab 2 adalah irisan sayap tanpa ujung. Sayap nyata berhenti, dan di ujungnya tekanan yang lebih tinggi di bawah sayap tumpah ke sisi atas yang bertekanan lebih rendah.</p>
      <p>Tumpahan itu, yang terbawa ke hilir, menggulung menjadi sepasang <b>pusaran ujung</b>: udara berpusar naik di luar setiap ujung dan turun di dalamnya. Pusaran ini mengikuti di belakang setiap pesawat sejauh berkilo-kilometer, cukup kuat sehingga pengatur lalu lintas udara memberi jarak pada pesawat di belakang pesawat yang lebih berat agar pusarannya meluruh.</p>
      <p>Sirkulasi yang memberi gaya angkat pada penampang sayap tidak bisa begitu saja berakhir di ujung: garis pusaran tidak bisa berhenti di udara (teorema Helmholtz). Teori garis angkat menggambarkan sayap sebagai <b>pusaran terikat</b> sepanjang bentang yang membelok ke belakang di setiap ujung menjadi pusaran jejak, berbentuk tapal kuda.</p>
      <p class="hintline">Titik biru menumpang kedua pusaran ke hilir. Klik sayap untuk melihat angkanya.</p>`,
    cam: { target: at('vortex', 2.4, 1.0, 0), az: -38, el: 22, dist: 23 }, lit: 'vortex', scene: 'vortex', look: {},
    fig: "Sayap dengan pusaran ujung di belakangnya",
  },
  {
    kicker: '4.1', title: "Aliran turun dan hambatan induksi", sub: "harga gaya angkat pada sayap berhingga",
    body: `
      <p class="lede">Pusaran jejak mendorong udara di sayap ke bawah: <b>aliran turun</b> <i>w</i>. Setiap penampang lalu bertemu <b>angin relatif lokal</b> yang miring ke bawah sebesar <b>sudut induksi</b> α<sub><i>i</i></sub> ≈ <i>w</i>/<i>V</i><sub>∞</sub>, dan melihat sudut serang efektif yang lebih kecil:</p>
      <div class="eq">${tex(String.raw`\alpha_\text{eff} = \alpha - \alpha_i`)}</div>
      <p>Gaya angkatnya tegak lurus angin lokal itu, sehingga condong ke belakang sebesar α<sub><i>i</i></sub>. Diukur terhadap aliran bebas, gaya itu memiliki komponen ke belakang: <b>hambatan induksi</b>, gaya hambat yang ada hanya karena sayap menghasilkan gaya angkat dengan bentang berhingga.</p>
      <div class="eq">${tex(String.raw`D_i \approx L\,\alpha_i, \qquad C_{D,i} = \frac{C_L^2}{\pi e\, AR}`)}</div>
      <p>Pesawat ${f(F.W / 1000, 0)} kN dengan sayap ${M.RECT.b} m kali ${M.RECT.c} m pada ${F.V} m/s (permukaan laut) terbang pada <i>C<sub>L</sub></i> = ${f(F.CL, 3)}. Sudut induksinya sekitar ${f(F.ai / M.DEG, 2)}°, aliran turunnya mendekati ${f(F.w, 1)} m/s, dan hambatan induksinya ${f(F.Di, 0)} N.</p>
      <p class="hintline">Tampak samping satu penampang. Sudut-sudutnya digambar lima kali lebih besar dari sebenarnya.</p>`,
    cam: { target: at('downwash', -1.0, 1.9), az: 0, el: 4, dist: 14 }, lit: 'downwash', scene: 'downwash', look: {},
    fig: "Gaya angkat yang dimiringkan ke belakang oleh aliran turun",
  },
  {
    kicker: '4.2', title: "Gaya angkat sepanjang bentang", sub: "idealnya elips",
    body: `
      <p class="lede">Gaya angkat turun ke nol di setiap ujung dan memuncak di tengah. Cara pembagiannya sepanjang bentang menentukan aliran turun, dan aliran turun menentukan hambatan induksi.</p>
      <p>Prandtl menunjukkan bahwa untuk bentang dan gaya angkat tertentu, hambatan induksi paling kecil jika gaya angkat tersebar secara <b>elips</b>. Maka aliran turun sama di sepanjang bentang, dan</p>
      <div class="eq">${tex(String.raw`\alpha_i = \frac{C_L}{\pi AR}, \qquad C_{D,i} = \frac{C_L^2}{\pi AR}\quad (e = 1)`)}</div>
      <p>Sayap tanpa puntiran dengan bentuk planform elips memenuhi hal ini. Bentuk lain memiliki <b>efisiensi bentang</b> <i>e</i> &lt; 1. Teori garis angkat, diselesaikan untuk dua sayap dengan bentang dan luas yang sama, memberi:</p>
      <table class="data">
        <tr><th>planform</th><th><i>e</i></th><th><i>C<sub>L</sub></i> pada α − α<sub>L0</sub> = ${f(M.ALPHA / M.DEG, 0)}°</th></tr>
        <tr><td>elips</td><td>${f(M.ell.e, 3)}</td><td>${f(M.ell.CL, 3)}</td></tr>
        <tr><td>persegi panjang, <i>AR</i> ${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(M.rect.CL, 3)}</td></tr>
      </table>
      <p>Persegi panjang hanya kehilangan sedikit. Sayap yang meruncing mendapat hampir seluruh manfaat elips dan jauh lebih mudah dibuat.</p>
      <p class="hintline">Batang merah: gaya angkat per satuan bentang. Panah biru: aliran turun, merata di bawah elips, paling kuat di ujung persegi panjang.</p>`,
    cam: { target: at('distribution', 0, 1.9), az: -10, el: 24, dist: 18 }, lit: 'distribution', scene: 'distribution', look: {},
    fig: "Sayap elips dan persegi panjang",
  },
  {
    kicker: '4.3', title: "Rasio aspek", sub: "sayap panjang dan ramping",
    body: `
      <p class="lede"><b>Rasio aspek</b> mengukur seberapa panjang dan ramping sayap: bentang kuadrat dibagi luas.</p>
      <div class="eq">${tex(String.raw`AR = \frac{b^2}{S}`)}</div>
      <p>Hambatan induksi sebanding dengan 1/<i>AR</i>: menyebar gaya angkat yang sama pada bentang yang lebih panjang mendorong lebih banyak udara ke bawah dengan lebih lembut. Dua sayap persegi panjang dengan luas yang sama, ${f(M.rect.S, 0)} m²:</p>
      <table class="data">
        <tr><th></th><th><i>AR</i></th><th><i>e</i></th><th><i>D<sub>i</sub></i> pada ${F.V} m/s, ${f(F.W / 1000, 0)} kN</th></tr>
        <tr><td>${M.RECT.b} m × ${M.RECT.c} m</td><td>${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(F.Di, 0)} N</td></tr>
        <tr><td>${M.GLIDER.b} m × ${M.GLIDER.c} m</td><td>${f(M.glider.AR, 0)}</td><td>${f(M.glider.e, 3)}</td><td>${f(F.DiG, 0)} N</td></tr>
      </table>
      <p>Itulah sebabnya pesawat layang berkinerja tinggi memiliki rasio aspek 20 atau lebih, dan mengapa hambatan induksi paling penting pada kecepatan rendah, ketika <i>C<sub>L</sub></i> tinggi. Winglet memulihkan sebagian manfaat yang sama tanpa bentang tambahan.</p>`,
    cam: { target: at('aspect', 0.5, 2.3), az: -4, el: 5, dist: 22 }, lit: 'aspect', scene: 'aspect', look: {},
    fig: "Luas sama, rasio aspek berbeda",
  },
  {
    kicker: '4.4', title: "Kemiringan gaya angkat sayap berhingga", sub: "sayap menghasilkan gaya angkat lebih kecil daripada airfoilnya",
    body: `
      <p class="lede">Karena aliran turun memakan sebagian sudut serang, sayap berhingga memerlukan sudut yang lebih besar daripada airfoilnya untuk gaya angkat yang sama. Kemiringan gaya angkatnya <i>a</i> lebih kecil daripada <i>a</i><sub>0</sub> milik airfoil:</p>
      <div class="eq">${tex(String.raw`a = \frac{a_0}{1 + \dfrac{a_0}{\pi e\, AR}}`)}</div>
      <p>Untuk sayap elips dengan <i>AR</i> ${f(M.RECT.b / M.RECT.c, 2)}, nilainya ${f(M.slopeFormula(6.25), 2)} per radian dibandingkan 2π = ${f(M.A0, 2)}. Teori garis angkat untuk sayap persegi panjang memberi:</p>
      <table class="data">
        <tr><th><i>AR</i></th><th><i>a</i> (per radian)</th><th>per derajat</th></tr>
        ${M.SLOPES.map(s => `<tr><td>${s.AR}</td><td>${f(s.ll, 2)}</td><td>${f(s.ll * M.DEG, 4)}</td></tr>`).join('')}
        <tr><td>∞ (airfoil)</td><td>${f(M.A0, 2)}</td><td>${f(M.A0 * M.DEG, 4)}</td></tr>
      </table>
      <p>Sayap dengan rasio aspek rendah (pesawat tempur, sayap terbang) memerlukan sudut tinggi untuk menghasilkan gaya angkat; pesawat penumpang dan pesawat layang berada dekat kemiringan airfoilnya.</p>`,
    cam: { target: at('slope', 0.35, 2.3), az: -4, el: 4, dist: 14.5 }, lit: 'slope', scene: 'slope', look: {},
    fig: "Kemiringan gaya angkat sayap berhingga",
  },
];

export const PLATES = {
  vortex: { text: `Di bawah sayap tekanan lebih tinggi daripada di atas. Di setiap ujung, udara tumpah dari bawah ke atas; di belakang sayap, tumpahan itu menggulung menjadi dua pusaran yang berputar berlawanan arah dan perlahan tenggelam saat menjauh.`,
    facts: () => [["putaran, dilihat dari belakang", "naik di luar setiap ujung, turun di dalam"], ["apa yang dibawanya", "sirkulasi sayap, masuk ke jejak"], ["apa harganya", "hambatan induksi"]] },
  downwash: { text: `Aliran bebas ditambah aliran turun adalah angin yang sebenarnya ditemui setiap penampang. Gaya angkat tegak lurus angin itu, sehingga condong ke belakang; komponen ke belakangnya adalah hambatan induksi.`,
    facts: () => [['C_L', f(F.CL, 3)], ["α_i ≈ C_L/(π AR)", `${f(F.ai / M.DEG, 2)}°`], ["aliran turun w", `${f(F.w, 2)} m/s`], ['C_D,i', f(F.CDi, 5)], ['D_i', `${f(F.Di, 0)} N`]] },
  distribution: { text: `Teori garis angkat mengganti sayap dengan pusaran yang kekuatannya Γ berubah sepanjang bentang; setiap perubahan Γ melepaskan pusaran jejak, dan bersama-sama pusaran itu membentuk aliran turun. Γ elips memberi aliran turun yang sama di mana-mana.`,
    facts: () => [["elips: e", f(M.ell.e, 4)], ["persegi panjang: e", f(M.rect.e, 4)], ["persegi panjang: aliran turun di ujung / di tengah", f(M.rect.w(M.RECT.b / 2 * 0.98) / M.rect.w(0), 2)], ["bentang sama, luas sama", `${M.RECT.b} m, ${f(M.rect.S, 0)} m²`]] },
  aspect: { text: `Kedua kurva adalah parabola, C_L²/(π e AR); kurva sayap panjang kira-kira seperempat landainya. Pesawat ringan terbang pada C_L ≈ ${f(F.CL, 2)}; jika melambat atau berbelok, C_L naik cepat, dan hambatan induksi ikut naik.`,
    facts: s => { const CL = M.arCL(s.c); return [['C_L', f(CL, 3)], [`C_D,i, AR ${f(M.rect.AR, 2)}`, f(M.cdi(CL, M.rect.e, M.rect.AR), 5)], [`C_D,i, AR ${f(M.glider.AR, 0)}`, f(M.cdi(CL, M.glider.e, M.glider.AR), 5)]]; } },
  slope: { text: `Setiap garis adalah C_L sayap persegi panjang terhadap sudutnya, dari teori garis angkat. Titik merah berjalan pada garis AR 6.25; garis abu-abu adalah airfoilnya sendiri.`,
    facts: s => { const a = M.slopeA(s.c), ll = M.SLOPES.find(x => x.AR === 6.25).ll; return [["α − α_L0", `${f(a / M.DEG, 1)}°`], ["C_L sayap (AR 6.25)", f(ll * a, 3)], ["c_l airfoil", f(M.A0 * a, 3)]]; } },
};
