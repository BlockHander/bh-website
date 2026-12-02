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
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>imej</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Pembiasan dan kanta", sub: "permukaan melengkung, kanta nipis dan pasangan kanta",
    body: `
      <p class="lede">Kanta ialah dua permukaan kaca yang melengkung. Setiap satu membengkokkan cahaya mengikut hukum Snell, dan kelengkungannya dipilih supaya semua sinar daripada satu titik objek membengkok ke arah satu titik imej.</p>
      <p>Dalam rajah, anak panah merah bergerak sepanjang paksi kanta menumpu. Tiga sinar daripada hujungnya melalui kanta dan bertemu pada imej biru, nyata dan songsang apabila anak panah berada di luar titik fokus, maya dan tegak apabila ia bergerak ke dalam.</p>
      <p>Bab ini membina kanta daripada satu permukaan melengkung, mencari panjang fokusnya daripada bentuknya (persamaan pembuat kanta), menyelesaikan persamaan kanta nipis untuk kanta menumpu dan mencapah, kemudian meletakkan dua kanta bersama, permulaan bagi setiap alat optik.</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "Kanta membentuk imej",
  },
  {
    kicker: '3.1', title: "Pembiasan pada permukaan melengkung", sub: "satu permukaan sudah membentuk imej",
    body: `
      <p class="lede">Cahaya daripada satu titik di udara mengenai hujung bulat rod kaca. Setiap sinar bertemu permukaan pada sudutnya sendiri dengan normal, yang menuju ke pusat kelengkungan, dan membengkok mengikut hukum Snell. Berhampiran paksi, semuanya membengkok ke arah satu titik di dalam kaca.</p>
      <p>Bagi sinar paraksial, sin θ ≈ θ, dan geometri memberikan satu persamaan bagi satu permukaan sfera di antara indeks <i>n</i><sub>1</sub> dan <i>n</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}`)}</div>
      <p><i>R</i> positif di sini kerana pusat kelengkungan berada dalam kaca, di belakang permukaan. Dengan <i>R</i> = +${S.R} cm, <i>n</i><sub>2</sub> = ${S.n2.toFixed(2)} dan sumber sejauh ${S.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{${S.n2.toFixed(2)}}{s_i} = \frac{${(S.n2 - S.n1).toFixed(2)}}{${S.R}} - \frac{${S.n1.toFixed(2)}}{${S.ex}} \quad\Rightarrow\quad s_i = ${M.SURF_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>Cahaya dari jauh sekali (<i>s</i><sub>o</sub> → ∞) tertumpu pada <i>n</i><sub>2</sub><i>R</i>/(<i>n</i><sub>2</sub> − <i>n</i><sub>1</sub>) = ${M.SURF_F2.toFixed(0)} cm di dalam. Kornea mata berfungsi dengan cara ini: kebanyakan penumpuan mata dilakukan oleh satu permukaan melengkung ini.</p>
      <p>Permukaan rata ialah kes <i>R</i> → ∞, memberikan <i>s</i><sub>i</sub> = −(<i>n</i><sub>2</sub>/<i>n</i><sub>1</sub>)<i>s</i><sub>o</sub>: <b>kedalaman ketara</b>. Apabila memandang ke bawah ke dalam air, seekor ikan sedalam ${M.FISH.depth} cm kelihatan hanya sedalam ${M.FISH_SEEN.toFixed(0)} cm (${M.FISH.depth} × ${M.N_AIR.toFixed(2)}/${M.N_WATER}), itulah sebabnya kolam kelihatan lebih cetek daripada hakikatnya.</p>
    `,
    cam: { target: [ST.surface + 1.3, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'surfRays', look: {}, scene: 'surface',
    fig: "Permukaan kaca melengkung",
  },
  {
    kicker: '3.2', title: "Persamaan pembuat kanta", sub: "panjang fokus daripada bentuk",
    body: `
      <p class="lede">Kanta nipis ialah dua permukaan yang berdekatan. Yang pertama membentuk imej di dalam kaca; imej itu ialah objek bagi yang kedua. Menggunakan persamaan satu permukaan dua kali, dengan ketebalan diabaikan, memberikan <b>persamaan pembuat kanta</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`)}</div>
      <p>Setiap <i>R</i> positif apabila pusat kelengkungannya berada di luar kanta (pada sisi yang dituju oleh cahaya apabila keluar). Kanta bikonveks simetri mempunyai <i>R</i><sub>1</sub> = +<i>R</i>, <i>R</i><sub>2</sub> = −<i>R</i>. Dengan <i>n</i> = ${M.LM.n.toFixed(2)} dan <i>R</i> = ${M.LM.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = ${(M.LM.n - 1).toFixed(2)}\left(\frac{1}{${M.LM.ex}} + \frac{1}{${M.LM.ex}}\right) \quad\Rightarrow\quad f = ${M.LM_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>Ratakan satu sisi (<i>R</i><sub>2</sub> → ∞) dan <i>f</i> menjadi dua kali ganda kepada ${M.PCX.toFixed(0)} cm. Dalam rajah, <i>R</i> bergerak daripada ${M.LM.hi} cm hingga ${M.LM.lo} cm dan kembali; semakin tajam kelengkungan kanta, semakin dekat fokusnya.</p>
      <p>Faktor <i>n</i> − 1 sebenarnya <i>n</i><sub>kanta</sub>/<i>n</i><sub>sekeliling</sub> − 1. Letakkan kanta yang sama di dalam air dan faktor itu jatuh daripada ${(M.LM.n - 1).toFixed(2)} kepada ${(M.LM.n / M.N_WATER - 1).toFixed(3)}: panjang fokusnya bertambah kepada ${M.LM_WATER.toFixed(0)} cm. Itulah sebabnya mata anda, yang bergantung pada perbezaan udara-ke-tisu kornea, melihat kabur di dalam air tanpa goggle.</p>
      <p>Ahli optik menyebut <b>kuasa</b> dan bukan panjang fokus: <i>P</i> = 1/<i>f</i> dalam dioptri (D) apabila <i>f</i> dalam meter. Kanta ${M.LM_EX.toFixed(0)} cm ialah +${M.power(M.LM_EX).toFixed(0)} D.</p>
    `,
    cam: { target: [ST.lensmaker + 3, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'lmFocus', look: {}, scene: 'lensmaker',
    fig: "Panjang fokus kanta daripada kelengkungannya",
  },
  {
    kicker: '3.3', title: "Kanta menumpu", sub: "persamaan kanta nipis",
    body: `
      <p class="lede">Kanta nipis mematuhi persamaan yang sama seperti cermin, dengan imej kini berada di sisi jauh apabila ia nyata:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f}, \qquad M = -\frac{s_i}{s_o}`)}</div>
      <p>Tiga sinar utama menentukan kedudukan imej: selari dengan paksi, keluar melalui titik fokus yang jauh; melalui titik fokus yang dekat, keluar selari; melalui pusat, terus lurus (permukaannya selari di situ, dan kanta nipis). Untuk <i>f</i> = +${CL.f} cm dan objek sejauh ${g(CL.ex)} cm:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Di luar 2<i>f</i>: nyata, songsang, dikecilkan, seperti dalam kamera atau mata. Antara <i>f</i> dan 2<i>f</i>: nyata, songsang, diperbesar, seperti dalam projektor. Di dalam <i>f</i>: maya, tegak, diperbesar, kanta pembesar.</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clRay1', look: {}, scene: 'conv',
    fig: "Kanta menumpu",
  },
  {
    kicker: '3.4', title: "Kanta mencapah", sub: "lebih nipis di tengah, sentiasa maya",
    body: `
      <p class="lede">Kanta <b>mencapah</b> lebih nipis di tengah. Mengikut persamaan pembuat kanta, panjang fokusnya negatif: sinar selari merebak seolah-olah datang daripada titik fokus pada sisi yang dekat. Di sini <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>Sinar utama: selari masuk, keluar seolah-olah daripada <i>F</i> yang dekat; ditujukan ke <i>F</i> yang jauh, keluar selari; melalui pusat, terus lurus. Sinar yang keluar tidak pernah bertemu; apabila dijejak ke belakang (putus-putus) ia bertemu di sisi objek. Untuk objek sejauh ${g(DL.ex)} cm:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>Bagi mana-mana objek nyata, imej ialah <b>maya, tegak dan dikecilkan</b>, di antara kanta dan <i>F</i>. Cermin mata untuk rabun jauh ialah kanta mencapah: kanta ini ialah ${f(M.power(DL.f), 0)} D (Bab 4).</p>
    `,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 54 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "Kanta mencapah",
  },
  {
    kicker: '3.5', title: "Sistem dua kanta", sub: "imej satu kanta ialah objek bagi kanta seterusnya",
    body: `
      <p class="lede">Dengan dua kanta, cari imej bagi yang pertama dan anggap ia sebagai objek bagi yang kedua. Pembesaran didarabkan.</p>
      <p>Dalam rajah, kanta 1 (<i>f</i><sub>1</sub> = +${P.f1} cm) mempunyai objek sejauh ${P.so1} cm di hadapannya, maka imejnya berada pada ${f(PX.si1, 0)} cm, songsang, <i>M</i><sub>1</sub> = ${f(PX.m1, 0)}. Kanta 2 (<i>f</i><sub>2</sub> = +${P.f2} cm) terletak ${P.ex} cm di belakang kanta 1, maka imej itu berada ${f(PX.so2, 0)} cm di hadapannya:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_{i2}} = \frac{1}{${P.f2}} - \frac{1}{${f(PX.so2, 0)}} \;\Rightarrow\; s_{i2} = ${f(PX.si2, 0)}\ \text{cm}, \qquad M = M_1 M_2 = (${t(PX.m1, 0)})(${t(PX.m2, 0)}) = ${t(PX.m, 0)}`)}</div>
      <p>Imej akhir ialah nyata, tegak dan dua kali ganda ketinggian objek, ${f(PX.x2, 0)} cm daripada kanta 1. Apabila kanta 2 bergerak antara ${P.lo} dan ${P.hi} cm, imej pertama kekal di tempatnya dan imej akhir bergeser serta berubah saiz.</p>
      <p>Kanta nipis yang bersentuhan hanya menambah kuasanya, <i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub>: kanta +${M.power(M.TOUCH.f1).toFixed(0)} D yang bersentuhan dengan kanta ${f(M.power(M.TOUCH.f2), 0)} D bertindak sebagai satu kanta +${M.power(M.TOUCH_F).toFixed(0)} D, <i>f</i> = ${M.TOUCH_F.toFixed(1)} cm. Apabila dipisahkan sejauh <i>d</i>, panjang fokus pasangan itu ialah</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}`)}</div>
    `,
    cam: { target: [ST.pair + 5, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'image2', look: {}, scene: 'pair',
    fig: "Dua kanta berturutan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['P', `${f(M.power(O.f), 0)} D`]] },
    [`${p}Object`]: { text: `Objek: anak panah merah setinggi ${O.h} cm pada paksi. Ia bergerak masuk dan keluar, berhenti pada ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "Imej hujung anak panah ialah tempat sinar daripada hujung itu bertemu (nyata, pepejal) atau kelihatan datang apabila dikesan ke belakang (maya, pucat).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  rod: { text: `Rod kaca, indeks ${S.n2.toFixed(2)}, dengan hujung bulat berjejari ${S.R} cm yang pusatnya terletak dalam kaca.`, facts: () => [['n₂', S.n2.toFixed(2)], ['R', cm(S.R)], ['F′', cm(M.SURF_F2)]] },
  surfObject: { text: "Sumber titik pada paksi, di udara. Sinarnya merebak ke arah kaca.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>o</sub>", cm(M.surfSo(c))]]) },
  surfImage: { text: "Imej: titik dalam kaca tempat sinar terbias bertemu.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>i</sub>", cm(M.surfImage(M.surfSo(c)))]]) },
  surfRays: { text: "Sinar daripada sumber. Setiap satu membengkok mengikut hukum Snell pada normalnya sendiri, yang menuju ke pusat kelengkungan; berhampiran paksi, semuanya bertemu pada imej.", facts: s => fx(s, 'surface', c => { const so = M.surfSo(c); return [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(M.surfImage(so))]]; }) },
  lmLens: { text: `Kanta bikonveks simetri, indeks ${M.LM.n.toFixed(2)}. Permukaannya melengkung lebih tajam, dan ia menjadi lebih tebal, apabila R mengecil.`, facts: s => fx(s, 'lensmaker', c => [["R₁ = −R₂", cm(M.lmR(c))]]) },
  lmFocus: { text: "Titik fokus: tempat sinar selari dengan paksi bersilang selepas kanta.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c), fl = M.lensmaker(M.LM.n, R, -R); return [['f', cm(fl)], ['P', `${M.power(fl).toFixed(1)} D`]]; }) },
  lmRays: { text: "Sinar selari dengan paksi, masing-masing dibengkokkan pada kanta ke arah titik fokus.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c); return [['f', cm(M.lensmaker(M.LM.n, R, -R))]]; }) },
  ...imagePlates('cl', 'conv', CL, `Kanta menumpu nipis, f = +${g(CL.f)} cm: titik fokus ${g(CL.f)} cm di setiap sisi.`,
    ["Tiba selari dengan paksi dan keluar melalui titik fokus yang jauh (atau seolah-olah daripada yang dekat, untuk objek di dalam F).", "Melalui titik fokus yang dekat (atau datang dari arahnya) dan keluar selari dengan paksi.", "Melalui pusat kanta, tempat permukaannya selari, dan terus lurus."]),
  ...imagePlates('dl', 'div', DL, `Kanta mencapah nipis, f = ${f(DL.f, 0)} cm.`,
    ["Tiba selari dengan paksi dan keluar seolah-olah datang daripada titik fokus yang dekat.", "Menuju ke titik fokus yang jauh dan keluar selari dengan paksi.", "Melalui pusat kanta dan terus lurus."]),
  lens1: { text: `Kanta 1, menumpu, f₁ = +${P.f1} cm.`, facts: () => [['f₁', cm(P.f1)], ["<i>s</i><sub>o1</sub>", cm(P.so1)], ["<i>s</i><sub>i1</sub>", cm(PX.si1)]] },
  lens2: { text: `Kanta 2, menumpu, f₂ = +${P.f2} cm. Ia bergerak antara ${P.lo} dan ${P.hi} cm daripada kanta 1.`, facts: s => fx(s, 'pair', c => { const d = M.pairD(c), r = M.pairImage(d); return [['d', cm(d)], ["<i>s</i><sub>o2</sub>", cm(r.so2)], ["<i>s</i><sub>i2</sub>", cm(r.si2)]]; }) },
  pairObject: { text: `Objek, setinggi ${P.h} cm, ${P.so1} cm di hadapan kanta 1.`, facts: () => [['h', cm(P.h)]] },
  image1: { text: "Imej yang dibentuk oleh kanta 1: nyata, songsang, sama saiz. Kanta 2 melihatnya sebagai objeknya.", facts: () => [['at', cm(PX.si1)], ['M₁', f(PX.m1, 2)]] },
  image2: { text: "Imej akhir, dibentuk oleh kanta 2 daripada imej pertama. Disongsangkan dua kali, ia tegak.", facts: s => fx(s, 'pair', c => { const r = M.pairImage(M.pairD(c)); return [["daripada kanta 1", cm(r.x2)], ['M', f(r.m, 2)]]; }) },
  pairRays: { text: "Tiga sinar daripada hujung objek, dijejak melalui kedua-dua kanta. Ia bersilang pada imej pertama, kemudian sekali lagi pada imej akhir.", facts: () => [] },
};
