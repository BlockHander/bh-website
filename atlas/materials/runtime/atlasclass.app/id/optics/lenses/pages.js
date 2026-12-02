// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CL = M.CONV, DL = M.DIV, S = M.SURF, P = M.PAIR, PX = M.PAIR_EX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>bayangan</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Pembiasan dan lensa", sub: "permukaan lengkung, lensa tipis, dan pasangan lensa",
    body: `
      <p class="lede">Lensa adalah dua permukaan kaca yang melengkung. Masing-masing membiaskan cahaya menurut hukum Snell, dan kelengkungannya dipilih agar semua sinar dari satu titik benda membelok menuju satu titik bayangan.</p>
      <p>Pada gambar, panah merah bergeser sepanjang sumbu lensa konvergen. Tiga sinar dari ujungnya melewati lensa dan bertemu di bayangan biru, nyata dan terbalik selama panah berada di luar titik fokus, maya dan tegak begitu panah masuk ke dalamnya.</p>
      <p>Bab ini membangun lensa dari satu permukaan lengkung, mencari jarak fokusnya dari bentuknya (persamaan pembuat lensa), menggunakan persamaan lensa tipis untuk lensa konvergen dan divergen, lalu menggabungkan dua lensa, awal dari setiap alat optik.</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "Sebuah lensa membentuk bayangan",
  },
  {
    kicker: '3.1', title: "Pembiasan pada permukaan lengkung", sub: "satu permukaan saja sudah membentuk bayangan",
    body: `
      <p class="lede">Cahaya dari sebuah titik di udara mengenai ujung membulat sebuah batang kaca. Setiap sinar mengenai permukaan pada sudutnya sendiri terhadap garis normal, yang mengarah ke pusat kelengkungan, dan dibiaskan menurut hukum Snell. Di dekat sumbu, semuanya membelok menuju satu titik di dalam kaca.</p>
      <p>Untuk sinar paraksial, sin θ ≈ θ, dan geometri memberikan satu persamaan untuk satu permukaan bola di antara indeks <i>n</i><sub>1</sub> dan <i>n</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}`)}</div>
      <p><i>R</i> di sini positif karena pusat kelengkungan berada di dalam kaca, di belakang permukaan. Dengan <i>R</i> = +${S.R} cm, <i>n</i><sub>2</sub> = ${S.n2.toFixed(2)}, dan sumber sejauh ${S.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{${S.n2.toFixed(2)}}{s_i} = \frac{${(S.n2 - S.n1).toFixed(2)}}{${S.R}} - \frac{${S.n1.toFixed(2)}}{${S.ex}} \quad\Rightarrow\quad s_i = ${M.SURF_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>Cahaya dari tempat yang sangat jauh (<i>s</i><sub>o</sub> → ∞) terfokus pada <i>n</i><sub>2</sub><i>R</i>/(<i>n</i><sub>2</sub> − <i>n</i><sub>1</sub>) = ${M.SURF_F2.toFixed(0)} cm di dalam. Kornea mata bekerja dengan cara ini: sebagian besar pemfokusan mata dilakukan oleh satu permukaan lengkung ini.</p>
      <p>Permukaan datar adalah kasus <i>R</i> → ∞, yang memberikan <i>s</i><sub>i</sub> = −(<i>n</i><sub>2</sub>/<i>n</i><sub>1</sub>)<i>s</i><sub>o</sub>: <b>kedalaman semu</b>. Saat memandang ke bawah ke dalam air, seekor ikan pada kedalaman ${M.FISH.depth} cm tampak hanya ${M.FISH_SEEN.toFixed(0)} cm dalamnya (${M.FISH.depth} × ${M.N_AIR.toFixed(2)}/${M.N_WATER}), itulah sebabnya kolam tampak lebih dangkal daripada sebenarnya.</p>
    `,
    cam: { target: [ST.surface + 1.3, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'surfRays', look: {}, scene: 'surface',
    fig: "Permukaan kaca lengkung",
  },
  {
    kicker: '3.2', title: "Persamaan pembuat lensa", sub: "jarak fokus dari bentuk",
    body: `
      <p class="lede">Lensa tipis adalah dua permukaan yang berdekatan. Yang pertama membentuk bayangan di dalam kaca; bayangan itu menjadi benda bagi yang kedua. Menerapkan persamaan satu permukaan dua kali, dengan ketebalan diabaikan, menghasilkan <b>persamaan pembuat lensa</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`)}</div>
      <p>Setiap <i>R</i> positif jika pusat kelengkungannya berada di seberang lensa (di sisi tempat cahaya keluar). Lensa cembung ganda yang simetris memiliki <i>R</i><sub>1</sub> = +<i>R</i>, <i>R</i><sub>2</sub> = −<i>R</i>. Dengan <i>n</i> = ${M.LM.n.toFixed(2)} dan <i>R</i> = ${M.LM.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = ${(M.LM.n - 1).toFixed(2)}\left(\frac{1}{${M.LM.ex}} + \frac{1}{${M.LM.ex}}\right) \quad\Rightarrow\quad f = ${M.LM_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>Ratakan satu sisi (<i>R</i><sub>2</sub> → ∞) dan <i>f</i> menjadi dua kali lipat, ${M.PCX.toFixed(0)} cm. Pada gambar, <i>R</i> bergerak dari ${M.LM.hi} cm turun ke ${M.LM.lo} cm lalu kembali; makin tajam lengkung lensa, makin dekat fokusnya.</p>
      <p>Faktor <i>n</i> − 1 sebenarnya adalah <i>n</i><sub>lensa</sub>/<i>n</i><sub>sekitar</sub> − 1. Letakkan lensa yang sama di dalam air dan faktor itu turun dari ${(M.LM.n - 1).toFixed(2)} menjadi ${(M.LM.n / M.N_WATER - 1).toFixed(3)}: jarak fokusnya bertambah menjadi ${M.LM_WATER.toFixed(0)} cm. Itulah sebabnya mata kita, yang mengandalkan lompatan indeks dari udara ke jaringan pada kornea, melihat kabur di dalam air tanpa kacamata renang.</p>
      <p>Ahli optik menyebut <b>daya</b> sebagai ganti jarak fokus: <i>P</i> = 1/<i>f</i> dalam dioptri (D) bila <i>f</i> dalam meter. Lensa ${M.LM_EX.toFixed(0)} cm itu adalah +${M.power(M.LM_EX).toFixed(0)} D.</p>
    `,
    cam: { target: [ST.lensmaker + 3, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'lmFocus', look: {}, scene: 'lensmaker',
    fig: "Jarak fokus lensa dari kelengkungannya",
  },
  {
    kicker: '3.3', title: "Lensa konvergen", sub: "persamaan lensa tipis",
    body: `
      <p class="lede">Lensa tipis mematuhi persamaan yang sama dengan cermin, dengan bayangan kini berada di sisi seberang bila nyata:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f}, \qquad M = -\frac{s_i}{s_o}`)}</div>
      <p>Tiga sinar utama menentukan letak bayangan: sejajar sumbu, keluar melalui titik fokus yang jauh; melalui titik fokus yang dekat, keluar sejajar; melalui pusat, lurus terus (kedua mukanya sejajar di sana, dan lensanya tipis). Untuk <i>f</i> = +${CL.f} cm dan benda sejauh ${g(CL.ex)} cm:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Di luar 2<i>f</i>: nyata, terbalik, diperkecil, seperti pada kamera atau mata. Antara <i>f</i> dan 2<i>f</i>: nyata, terbalik, diperbesar, seperti pada proyektor. Di dalam <i>f</i>: maya, tegak, diperbesar, yaitu kaca pembesar.</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clRay1', look: {}, scene: 'conv',
    fig: "Sebuah lensa konvergen",
  },
  {
    kicker: '3.4', title: "Lensa divergen", sub: "lebih tipis di tengah, selalu maya",
    body: `
      <p class="lede">Lensa <b>divergen</b> lebih tipis di tengah. Menurut persamaan pembuat lensa, jarak fokusnya negatif: sinar-sinar sejajar menyebar seolah-olah berasal dari titik fokus di sisi dekat. Di sini <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>Sinar-sinar utamanya: sejajar masuk, keluar seolah-olah dari <i>F</i> yang dekat; diarahkan ke <i>F</i> yang jauh, keluar sejajar; melalui pusat, lurus terus. Sinar yang keluar tidak pernah bertemu; jika ditelusuri mundur (garis putus-putus), mereka bertemu di sisi benda. Untuk benda sejauh ${g(DL.ex)} cm:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>Untuk setiap benda nyata, bayangannya <b>maya, tegak, dan diperkecil</b>, di antara lensa dan <i>F</i>. Kacamata untuk rabun jauh (miopi) berupa lensa divergen: lensa ini ${f(M.power(DL.f), 0)} D (Bab 4).</p>
    `,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 54 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "Sebuah lensa divergen",
  },
  {
    kicker: '3.5', title: "Sistem dua lensa", sub: "bayangan satu lensa menjadi benda bagi lensa berikutnya",
    body: `
      <p class="lede">Dengan dua lensa, cari bayangan lensa pertama dan perlakukan sebagai benda bagi lensa kedua. Pembesarannya dikalikan.</p>
      <p>Pada gambar, lensa 1 (<i>f</i><sub>1</sub> = +${P.f1} cm) memiliki benda sejauh ${P.so1} cm di depannya, sehingga bayangannya berada pada ${f(PX.si1, 0)} cm, terbalik, <i>M</i><sub>1</sub> = ${f(PX.m1, 0)}. Lensa 2 (<i>f</i><sub>2</sub> = +${P.f2} cm) berada ${P.ex} cm di belakang lensa 1, sehingga bayangan itu berada ${f(PX.so2, 0)} cm di depannya:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_{i2}} = \frac{1}{${P.f2}} - \frac{1}{${f(PX.so2, 0)}} \;\Rightarrow\; s_{i2} = ${f(PX.si2, 0)}\ \text{cm}, \qquad M = M_1 M_2 = (${t(PX.m1, 0)})(${t(PX.m2, 0)}) = ${t(PX.m, 0)}`)}</div>
      <p>Bayangan akhir nyata, tegak, dan setinggi dua kali benda, ${f(PX.x2, 0)} cm dari lensa 1. Saat lensa 2 bergerak antara ${P.lo} dan ${P.hi} cm, bayangan pertama tetap di tempatnya dan bayangan akhir bergeser serta berubah ukuran.</p>
      <p>Lensa tipis yang bersentuhan cukup menjumlahkan dayanya, <i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub>: lensa +${M.power(M.TOUCH.f1).toFixed(0)} D yang dirapatkan dengan lensa ${f(M.power(M.TOUCH.f2), 0)} D bekerja sebagai satu lensa +${M.power(M.TOUCH_F).toFixed(0)} D, <i>f</i> = ${M.TOUCH_F.toFixed(1)} cm. Jika dipisahkan sejauh <i>d</i>, jarak fokus pasangan itu adalah</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}`)}</div>
    `,
    cam: { target: [ST.pair + 5, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'image2', look: {}, scene: 'pair',
    fig: "Dua lensa berderet",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['P', `${f(M.power(O.f), 0)} D`]] },
    [`${p}Object`]: { text: `Benda: panah merah setinggi ${O.h} cm pada sumbu. Ia bergeser masuk dan keluar, berhenti pada ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "Bayangan ujung anak panah adalah tempat sinar-sinar dari ujung itu bertemu (nyata, garis tegas) atau tampak berasal darinya saat ditelusuri ke belakang (maya, pucat).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  rod: { text: `Batang kaca berindeks ${S.n2.toFixed(2)}, dengan ujung membulat berjari-jari ${S.R} cm yang pusatnya berada di dalam kaca.`, facts: () => [['n₂', S.n2.toFixed(2)], ['R', cm(S.R)], ['F′', cm(M.SURF_F2)]] },
  surfObject: { text: "Sumber titik pada sumbu, di udara. Sinar-sinarnya menyebar menuju kaca.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>o</sub>", cm(M.surfSo(c))]]) },
  surfImage: { text: "Bayangan: titik di dalam kaca tempat sinar-sinar bias bertemu.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>i</sub>", cm(M.surfImage(M.surfSo(c)))]]) },
  surfRays: { text: "Sinar-sinar dari sumber. Masing-masing dibiaskan menurut hukum Snell pada normalnya sendiri, yang mengarah ke pusat kelengkungan; di dekat sumbu semuanya bertemu di bayangan.", facts: s => fx(s, 'surface', c => { const so = M.surfSo(c); return [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(M.surfImage(so))]]; }) },
  lmLens: { text: `Lensa cembung ganda simetris, berindeks ${M.LM.n.toFixed(2)}. Mukanya makin tajam melengkung, dan lensa makin tebal, ketika R mengecil.`, facts: s => fx(s, 'lensmaker', c => [["R₁ = −R₂", cm(M.lmR(c))]]) },
  lmFocus: { text: "Titik fokus: tempat sinar-sinar sejajar sumbu berpotongan setelah melewati lensa.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c), fl = M.lensmaker(M.LM.n, R, -R); return [['f', cm(fl)], ['P', `${M.power(fl).toFixed(1)} D`]]; }) },
  lmRays: { text: "Sinar-sinar sejajar sumbu, masing-masing dibelokkan di lensa menuju titik fokus.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c); return [['f', cm(M.lensmaker(M.LM.n, R, -R))]]; }) },
  ...imagePlates('cl', 'conv', CL, `Lensa konvergen tipis, f = +${g(CL.f)} cm: sebuah titik fokus ${g(CL.f)} cm di tiap sisi.`,
    ["Tiba sejajar sumbu dan keluar melalui titik fokus yang jauh (atau seolah-olah dari yang dekat, untuk benda di dalam F).", "Melalui titik fokus yang dekat (atau datang dari arahnya) dan keluar sejajar sumbu.", "Melewati pusat lensa, tempat kedua mukanya sejajar, dan lurus terus."]),
  ...imagePlates('dl', 'div', DL, `Lensa divergen tipis, f = ${f(DL.f, 0)} cm.`,
    ["Tiba sejajar sumbu dan keluar seolah-olah datang dari titik fokus yang dekat.", "Menuju titik fokus yang jauh dan keluar sejajar sumbu.", "Melewati pusat lensa dan lurus terus."]),
  lens1: { text: `Lensa 1, konvergen, f₁ = +${P.f1} cm.`, facts: () => [['f₁', cm(P.f1)], ["<i>s</i><sub>o1</sub>", cm(P.so1)], ["<i>s</i><sub>i1</sub>", cm(PX.si1)]] },
  lens2: { text: `Lensa 2, konvergen, f₂ = +${P.f2} cm. Ia bergeser antara ${P.lo} dan ${P.hi} cm dari lensa 1.`, facts: s => fx(s, 'pair', c => { const d = M.pairD(c), r = M.pairImage(d); return [['d', cm(d)], ["<i>s</i><sub>o2</sub>", cm(r.so2)], ["<i>s</i><sub>i2</sub>", cm(r.si2)]]; }) },
  pairObject: { text: `Benda setinggi ${P.h} cm, ${P.so1} cm di depan lensa 1.`, facts: () => [['h', cm(P.h)]] },
  image1: { text: "Bayangan yang dibentuk lensa 1: nyata, terbalik, berukuran sama. Lensa 2 menganggapnya sebagai bendanya.", facts: () => [['at', cm(PX.si1)], ['M₁', f(PX.m1, 2)]] },
  image2: { text: "Bayangan akhir, dibentuk oleh lensa 2 dari bayangan pertama. Terbalik dua kali, ia tegak.", facts: s => fx(s, 'pair', c => { const r = M.pairImage(M.pairD(c)); return [["dari lensa 1", cm(r.x2)], ['M', f(r.m, 2)]]; }) },
  pairRays: { text: "Tiga sinar dari ujung benda, ditelusuri melalui kedua lensa. Mereka berpotongan di bayangan pertama, lalu lagi di bayangan akhir.", facts: () => [] },
};
