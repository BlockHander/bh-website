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
    kicker: "Bab 4", title: "Sayap terhingga", sub: "apa yang berlaku di hujung sayap",
    body: `
      <p class="lede">Aerofoil dalam Bab 2 ialah hirisan sayap yang tiada hujung. Sayap sebenar berhenti, dan di hujungnya, tekanan yang lebih tinggi di bawah sayap tumpah mengelilingi ke bahagian atas yang bertekanan lebih rendah.</p>
      <p>Tumpahan itu, dibawa ke hilir, menggulung menjadi sepasang <b>pusaran hujung sayap</b>: udara berpusar ke atas di luar setiap hujung dan ke bawah di dalam. Ia mengekori di belakang setiap kapal terbang sejauh beberapa kilometer, cukup kuat sehingga kawalan trafik udara mengatur jarak kapal terbang di belakang yang lebih berat untuk membiarkannya reda.</p>
      <p>Edaran yang memberi keratan sayap daya angkatnya tidak boleh berakhir begitu sahaja di hujung: garis pusaran tidak boleh berhenti di udara (teorem Helmholtz). Teori garis angkat menggambarkan sayap sebagai <b>pusaran terikat</b> di sepanjang rentang yang membengkok ke belakang di setiap hujung menjadi pusaran mengekor, berbentuk ladam kuda.</p>
      <p class="hintline">Titik biru menunggang dua pusaran ke hilir. Klik sayap untuk melihat nilainya.</p>`,
    cam: { target: at('vortex', 2.4, 1.0, 0), az: -38, el: 22, dist: 23 }, lit: 'vortex', scene: 'vortex', look: {},
    fig: "Sayap yang mengekori pusaran hujung sayapnya",
  },
  {
    kicker: '4.1', title: "Aliran ke bawah dan seretan aruhan", sub: "harga daya angkat pada sayap terhingga",
    body: `
      <p class="lede">Pusaran mengekor menolak udara di sayap ke bawah: <b>aliran ke bawah</b> <i>w</i>. Setiap keratan kemudian bertemu <b>angin relatif setempat</b> yang condong ke bawah sebanyak <b>sudut aruhan</b> α<sub><i>i</i></sub> ≈ <i>w</i>/<i>V</i><sub>∞</sub>, dan ia melihat sudut serangan berkesan yang lebih kecil:</p>
      <div class="eq">${tex(String.raw`\alpha_\text{eff} = \alpha - \alpha_i`)}</div>
      <p>Daya angkatnya serenjang dengan angin setempat itu, jadi ia condong ke belakang sebanyak α<sub><i>i</i></sub>. Apabila diukur terhadap aliran bebas, ia mempunyai bahagian ke belakang: <b>seretan aruhan</b>, daya seret yang wujud hanya kerana sayap menghasilkan daya angkat dengan rentang yang terhingga.</p>
      <div class="eq">${tex(String.raw`D_i \approx L\,\alpha_i, \qquad C_{D,i} = \frac{C_L^2}{\pi e\, AR}`)}</div>
      <p>Kapal terbang ${f(F.W / 1000, 0)} kN dengan sayap ${M.RECT.b} m kali ${M.RECT.c} m pada ${F.V} m/s (aras laut) terbang pada <i>C<sub>L</sub></i> = ${f(F.CL, 3)}. Sudut aruhan kira-kira ${f(F.ai / M.DEG, 2)}°, aliran ke bawah hampir ${f(F.w, 1)} m/s, dan seretan aruhan ${f(F.Di, 0)} N.</p>
      <p class="hintline">Pandangan sisi satu keratan. Sudut dilukis lima kali lebih besar daripada sebenar.</p>`,
    cam: { target: at('downwash', -1.0, 1.9), az: 0, el: 4, dist: 14 }, lit: 'downwash', scene: 'downwash', look: {},
    fig: "Daya angkat dicondongkan ke belakang oleh aliran ke bawah",
  },
  {
    kicker: '4.2', title: "Daya angkat di sepanjang rentang", sub: "unggul elips",
    body: `
      <p class="lede">Daya angkat jatuh ke sifar di setiap hujung dan memuncak di tengah. Cara ia dikongsi di sepanjang rentang menetapkan aliran ke bawah, dan aliran ke bawah menetapkan seretan aruhan.</p>
      <p>Prandtl menunjukkan bahawa bagi rentang dan daya angkat tertentu, seretan aruhan paling kecil apabila daya angkat disebarkan secara <b>elips</b>. Maka aliran ke bawah sama di sepanjang rentang, dan</p>
      <div class="eq">${tex(String.raw`\alpha_i = \frac{C_L}{\pi AR}, \qquad C_{D,i} = \frac{C_L^2}{\pi AR}\quad (e = 1)`)}</div>
      <p>Sayap yang tidak dipulas dengan bentuk pelan elips melakukan ini. Sebarang bentuk lain mempunyai <b>kecekapan rentang</b> <i>e</i> &lt; 1. Teori garis angkat, diselesaikan bagi dua sayap ini yang rentang dan luasnya sama, memberi:</p>
      <table class="data">
        <tr><th>bentuk pelan</th><th><i>e</i></th><th><i>C<sub>L</sub></i> pada α − α<sub>L0</sub> = ${f(M.ALPHA / M.DEG, 0)}°</th></tr>
        <tr><td>elips</td><td>${f(M.ell.e, 3)}</td><td>${f(M.ell.CL, 3)}</td></tr>
        <tr><td>segi empat tepat, <i>AR</i> ${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(M.rect.CL, 3)}</td></tr>
      </table>
      <p>Segi empat tepat hanya kehilangan sedikit. Meruncingkan sayap mendapat hampir semua faedah elips dan jauh lebih mudah dibina.</p>
      <p class="hintline">Palang merah: daya angkat seunit rentang. Anak panah biru: aliran ke bawah, sama rata di bawah elips, paling kuat di hujung segi empat tepat.</p>`,
    cam: { target: at('distribution', 0, 1.9), az: -10, el: 24, dist: 18 }, lit: 'distribution', scene: 'distribution', look: {},
    fig: "Sayap elips dan segi empat tepat",
  },
  {
    kicker: '4.3', title: "Nisbah aspek", sub: "sayap panjang dan langsing",
    body: `
      <p class="lede"><b>Nisbah aspek</b> mengukur betapa panjang dan langsingnya sayap: rentang kuasa dua dibahagi luas.</p>
      <div class="eq">${tex(String.raw`AR = \frac{b^2}{S}`)}</div>
      <p>Seretan aruhan berubah mengikut 1/<i>AR</i>: menyebarkan daya angkat yang sama pada rentang yang lebih panjang menolak lebih banyak udara ke bawah dengan lebih lembut. Dua sayap segi empat tepat dengan luas ${f(M.rect.S, 0)} m² yang sama:</p>
      <table class="data">
        <tr><th></th><th><i>AR</i></th><th><i>e</i></th><th><i>D<sub>i</sub></i> pada ${F.V} m/s, ${f(F.W / 1000, 0)} kN</th></tr>
        <tr><td>${M.RECT.b} m × ${M.RECT.c} m</td><td>${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(F.Di, 0)} N</td></tr>
        <tr><td>${M.GLIDER.b} m × ${M.GLIDER.c} m</td><td>${f(M.glider.AR, 0)}</td><td>${f(M.glider.e, 3)}</td><td>${f(F.DiG, 0)} N</td></tr>
      </table>
      <p>Itulah sebabnya peluncur berprestasi tinggi mempunyai nisbah aspek 20 dan lebih, dan sebabnya seretan aruhan paling penting pada laju rendah, apabila <i>C<sub>L</sub></i> tinggi. Winglet memulihkan sebahagian faedah yang sama tanpa rentang tambahan.</p>`,
    cam: { target: at('aspect', 0.5, 2.3), az: -4, el: 5, dist: 22 }, lit: 'aspect', scene: 'aspect', look: {},
    fig: "Luas sama, nisbah aspek berbeza",
  },
  {
    kicker: '4.4', title: "Kecerunan daya angkat sayap terhingga", sub: "sayap mengangkat kurang daripada aerofoilnya",
    body: `
      <p class="lede">Kerana aliran ke bawah memakan sebahagian sudut serangan, sayap terhingga memerlukan sudut yang lebih besar daripada aerofoilnya untuk daya angkat yang sama. Kecerunan daya angkatnya <i>a</i> lebih kecil daripada <i>a</i><sub>0</sub> aerofoil:</p>
      <div class="eq">${tex(String.raw`a = \frac{a_0}{1 + \dfrac{a_0}{\pi e\, AR}}`)}</div>
      <p>Bagi sayap elips dengan <i>AR</i> ${f(M.RECT.b / M.RECT.c, 2)}, itu ialah ${f(M.slopeFormula(6.25), 2)} setiap radian berbanding 2π = ${f(M.A0, 2)}. Teori garis angkat bagi sayap segi empat tepat memberi:</p>
      <table class="data">
        <tr><th><i>AR</i></th><th><i>a</i> (setiap radian)</th><th>setiap darjah</th></tr>
        ${M.SLOPES.map(s => `<tr><td>${s.AR}</td><td>${f(s.ll, 2)}</td><td>${f(s.ll * M.DEG, 4)}</td></tr>`).join('')}
        <tr><td>∞ (aerofoil)</td><td>${f(M.A0, 2)}</td><td>${f(M.A0 * M.DEG, 4)}</td></tr>
      </table>
      <p>Sayap nisbah aspek rendah (pesawat pejuang, sayap terbang) memerlukan sudut tinggi untuk mengangkat; pesawat penumpang dan peluncur berada hampir dengan kecerunan aerofoilnya.</p>`,
    cam: { target: at('slope', 0.35, 2.3), az: -4, el: 4, dist: 14.5 }, lit: 'slope', scene: 'slope', look: {},
    fig: "Kecerunan daya angkat sayap terhingga",
  },
];

export const PLATES = {
  vortex: { text: `Di bawah sayap, tekanan lebih tinggi daripada di atas. Di setiap hujung, udara tumpah mengelilingi dari bawah ke atas; di belakang sayap, tumpahan itu menggulung menjadi dua pusaran berputar berlawanan yang tenggelam perlahan-lahan ketika ia mengekori pergi.`,
    facts: () => [["putaran, dilihat dari belakang", "ke atas di luar setiap hujung, ke bawah di dalam"], ["apa yang dibawanya", "edaran sayap, ke dalam legaran"], ["apa kosnya", "seretan aruhan"]] },
  downwash: { text: `Aliran bebas ditambah aliran ke bawah ialah angin yang sebenarnya ditemui oleh setiap keratan. Daya angkat serenjang dengannya, jadi ia condong ke belakang; bahagian ke belakangnya ialah seretan aruhan.`,
    facts: () => [['C_L', f(F.CL, 3)], ["α_i ≈ C_L/(π AR)", `${f(F.ai / M.DEG, 2)}°`], ["aliran ke bawah w", `${f(F.w, 2)} m/s`], ['C_D,i', f(F.CDi, 5)], ['D_i', `${f(F.Di, 0)} N`]] },
  distribution: { text: `Teori garis angkat menggantikan sayap dengan pusaran yang kekuatannya Γ berubah di sepanjang rentang; setiap perubahan Γ menumpahkan pusaran mengekor, dan bersama-sama ia menghasilkan aliran ke bawah. Γ elips memberi aliran ke bawah yang sama di mana-mana.`,
    facts: () => [["elips: e", f(M.ell.e, 4)], ["segi empat tepat: e", f(M.rect.e, 4)], ["segi empat tepat: aliran ke bawah di hujung / tengah", f(M.rect.w(M.RECT.b / 2 * 0.98) / M.rect.w(0), 2)], ["rentang sama, luas sama", `${M.RECT.b} m, ${f(M.rect.S, 0)} m²`]] },
  aspect: { text: `Kedua-dua lengkung ialah parabola, C_L²/(π e AR); lengkung sayap panjang kira-kira suku sahaja curamnya. Kapal terbang ringan terbang pada C_L ≈ ${f(F.CL, 2)}; perlahankan atau membelok dan C_L, bersama seretan aruhan, naik dengan cepat.`,
    facts: s => { const CL = M.arCL(s.c); return [['C_L', f(CL, 3)], [`C_D,i, AR ${f(M.rect.AR, 2)}`, f(M.cdi(CL, M.rect.e, M.rect.AR), 5)], [`C_D,i, AR ${f(M.glider.AR, 0)}`, f(M.cdi(CL, M.glider.e, M.glider.AR), 5)]]; } },
  slope: { text: `Setiap garis ialah C_L sayap segi empat tepat melawan sudutnya, daripada teori garis angkat. Titik merah menunggang garis AR 6.25; garis kelabu ialah aerofoil itu sendiri.`,
    facts: s => { const a = M.slopeA(s.c), ll = M.SLOPES.find(x => x.AR === 6.25).ll; return [["α − α_L0", `${f(a / M.DEG, 1)}°`], ["C_L sayap (AR 6.25)", f(ll * a, 3)], ["c_l aerofoil", f(M.A0 * a, 3)]]; } },
};
