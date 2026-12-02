// Chapter 5, page by page: faster than sound. The Mach cone, the isentropic relations, the normal shock, the
// converging–diverging nozzle and the oblique shock. Every number from model.js (γ = 1.4; checked against NACA 1135).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const N = M.NORMAL, Z = M.NOZ, NS = M.NOSE;
const ob = m => M.oblique(m, M.WEDGE.theta);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Lebih cepat dari bunyi", sub: "kerucut Mach",
    body: `
      <p class="lede">Setiap bagian udara yang diganggu pesawat mengirim gelombang tekanan dengan kecepatan bunyi <i>a</i>. Di bawah Mach 1, gelombang berlari mendahului dan memberi peringatan kepada udara di depan, yang mulai menyingkir sebelum sayap tiba.</p>
      <p>Di atas Mach 1, pesawat mengalahkan gelombangnya sendiri. Gelombang menumpuk pada kerucut yang menjulur ke belakang dari hidung, yaitu <b>kerucut Mach</b>, dan udara di depan tidak mendapat peringatan sama sekali. Dalam waktu pesawat terbang sejauh <i>V t</i>, gelombang menyebar sejauh <i>a t</i>, sehingga setengah sudut kerucut adalah <b>sudut Mach</b>:</p>
      <div class="eq">${tex(String.raw`\sin\mu = \frac{a}{V} = \frac{1}{M}`)}</div>
      <p>Pada Mach 2, μ = ${f(M.machAngle(2) / M.DEG, 0)}°. Bab 1 mengelompokkan aliran menurut <i>M</i>; bab ini membahas bagian di atas sekitar 0.3, ketika massa jenis udara berubah saat bergerak.</p>
      <p class="hintline">Cincin biru: gelombang, masing-masing dikirim setengah detik setelah yang sebelumnya. Pesawat mempercepat dari Mach ${f(M.CONE.lo, 1)} sampai ${f(M.CONE.hi, 1)} lalu kembali.</p>`,
    cam: { target: at('cone', -1.6, 1.6, 0), az: 0, el: 12, dist: 27 }, lit: 'cone', scene: 'cone', look: {},
    fig: "Gelombang dari sumber yang bergerak",
  },
  {
    kicker: '5.1', title: "Stagnasi dan hubungan isentropik", sub: "seberapa besar udara termampatkan",
    body: `
      <p class="lede">Hentikan udara yang bergerak dengan mulus dan energi kinetiknya menjadi panas. Suhu yang dicapainya adalah <b>suhu stagnasi</b> <i>T</i><sub>0</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}M^2`)}</div>
      <p>Jika tidak ada panas yang hilang dan tidak ada gesekan (proses <b>isentropik</b>), tekanan dan massa jenis mengikuti pangkat dari perbandingan itu, dengan γ = 1.4 untuk udara:</p>
      <div class="eq">${tex(String.raw`\frac{p_0}{p} = \left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)}, \qquad \frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{1/(\gamma-1)}`)}</div>
      <p>Pada <i>M</i> = 0.3, massa jenis berada dalam ${f((1 - 1 / M.r0r(0.3)) * 100, 0)}% dari nilai stagnasinya, itulah sebabnya aliran yang lebih lambat dianggap tak termampatkan. Pada <i>M</i> = 1, <i>p</i>/<i>p</i><sub>0</sub> = ${f(1 / M.p0p(1), 3)}.</p>
      <p>Pada Mach 2 di ketinggian 11 km, ketika udara bersuhu ${f(NS.T, 0)} K, udara yang dihentikan di hidung bersuhu ${f(NS.T0, 0)} K (${f(NS.T0 - 273.15, 0)} °C). Pemanasan itu membuat hidung Concorde menghangat saat jelajah.</p>`,
    cam: { target: at('isentropic', -0.2, 2.2), az: 0, el: 4, dist: 20 }, lit: 'isentropic', scene: 'isentropic', look: {},
    fig: "Statik terhadap stagnasi, menurut bilangan Mach",
  },
  {
    kicker: '5.2', title: "Gelombang kejut normal", sub: "supersonik menjadi subsonik dalam satu langkah",
    body: `
      <p class="lede">Ketika udara supersonik harus melambat dan tidak mendapat peringatan, ia melakukannya sekaligus, dalam <b>gelombang kejut</b> setebal beberapa lintasan bebas rata-rata molekul (kurang dari satu mikrometer di permukaan laut).</p>
      <p>Massa, momentum, dan energi terus berlanjut melewati <b>gelombang kejut normal</b> (tegak lurus aliran). Menyelesaikan ketiga keseimbangan itu memberi semua besaran di belakangnya dari <i>M</i><sub>1</sub> saja:</p>
      <div class="eq">${tex(String.raw`M_2^2 = \frac{1 + \frac{\gamma-1}{2}M_1^2}{\gamma M_1^2 - \frac{\gamma-1}{2}}, \qquad \frac{p_2}{p_1} = 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right)`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub></th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th><th><i>T</i><sub>2</sub>/<i>T</i><sub>1</sub></th><th><i>p</i><sub>02</sub>/<i>p</i><sub>01</sub></th></tr>
        ${M.SHOCK_TABLE.map(m => { const s = M.shock(m); return `<tr><td>${m}</td><td>${f(s.M2, 3)}</td><td>${f(s.p, 2)}</td><td>${f(s.T, 3)}</td><td>${f(s.p0, 3)}</td></tr>`; }).join('')}
      </table>
      <p>Aliran di belakangnya selalu subsonik. Kolom terakhir adalah harganya: tekanan stagnasi hilang, dan gelombang kejut menjadi sumber <b>hambatan gelombang</b>. Gelombang kejut lemah kehilangan sedikit; pada Mach 3 lebih dari dua pertiga hilang.</p>
      <p class="hintline">Titik digambar ${f(1 / N.k, 0)} kali lebih lambat daripada udara: pada Mach 2 titik tiba dengan ${f(N.u1, 0)} m/s dan pergi dengan ${f(N.u2, 0)} m/s, terkemas ${f(N.s.r, 2)} kali lebih rapat.</p>`,
    cam: { target: at('normal', 0, 1.7), az: -12, el: 14, dist: 19 }, lit: 'normal', scene: 'normal', look: {},
    fig: "Gelombang kejut normal pada Mach 2",
  },
  {
    kicker: '5.3', title: "Nosel konvergen–divergen", sub: "bagaimana roket menjadi supersonik",
    body: `
      <p class="lede">Dalam aliran subsonik, saluran yang menyempit mempercepat udara, seperti di <a href="/atlas/atlas/id/physics/fluids/">Fluida</a>. Dalam aliran supersonik, sebaliknya: udara kini mengembang begitu cepat sehingga saluran yang melebar mempercepatnya.</p>
      <div class="eq">${tex(String.raw`\frac{dA}{A} = \left(M^2 - 1\right)\frac{du}{u}`)}</div>
      <p>Jadi untuk menjadi supersonik, udara harus melewati titik tersempit, yaitu <b>leher</b> <i>A</i>*, tepat pada Mach 1, lalu melebar. Bilangan Mach di setiap tempat hanya bergantung pada luas di sana:</p>
      <div class="eq">${tex(String.raw`\frac{A}{A^*} = \frac{1}{M}\left[\frac{2}{\gamma+1}\left(1 + \frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}`)}</div>
      <p>Setiap rasio luas memiliki dua jawaban, satu subsonik dan satu supersonik. Nosel ini terbuka sampai ${f(Z.exit, 1)} <i>A</i>* di keluaran: udara dari reservoir ${Z.T0} K keluar pada Mach ${f(Z.Me, 2)} dan ${f(Z.ue, 0)} m/s, mendingin sampai ${f(Z.Te, 0)} K, pada ${f(Z.pe * 100, 1)}% tekanan reservoir. Mesin roket dan terowongan angin supersonik bekerja dengan cara ini.</p>
      <p class="hintline">Titik diperlambat 400 kali. Biru: subsonik; merah: supersonik.</p>`,
    cam: { target: at('nozzle', 1.3, 2.0), az: 0, el: 8, dist: 25 }, lit: 'nozzle', scene: 'nozzle', look: {},
    fig: "Masuk subsonik, sonik di leher, keluar supersonik",
  },
  {
    kicker: '5.4', title: "Gelombang kejut miring", sub: "membelokkan aliran supersonik",
    body: `
      <p class="lede">Aliran supersonik yang bertemu baji berbelok sebesar sudut baji θ pada gelombang kejut yang condong ke belakang dengan <b>sudut gelombang</b> β. Hanya bagian aliran yang tegak lurus gelombang kejut, <i>M</i><sub>1</sub> sin β, yang melewati gelombang kejut normal; bagian sepanjangnya terus tanpa berubah.</p>
      <div class="eq">${tex(String.raw`\tan\theta = 2\cot\beta\,\frac{M_1^2\sin^2\beta - 1}{M_1^2\left(\gamma + \cos 2\beta\right) + 2}`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub>, θ = 10°</th><th>β</th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th></tr>
        ${[1.6, 2, 3].map(m => { const o = ob(m); return `<tr><td>${m}</td><td>${f(o.beta / M.DEG, 1)}°</td><td>${f(o.M2, 2)}</td><td>${f(o.p, 2)}</td></tr>`; }).join('')}
      </table>
      <p>Aliran di belakangnya tetap supersonik dan kehilangan jauh lebih sedikit daripada melalui gelombang kejut normal. Aliran yang lebih cepat memberi gelombang kejut yang lebih dekat ke sudut Mach. Belokkan aliran terlalu jauh (lebih dari ${f(14.65, 1)}° pada Mach 1.6) dan tidak ada gelombang kejut menempel yang cocok: gelombang itu berdiri di depan hidung sebagai <b>gelombang kejut busur</b> yang melengkung. Itulah sebabnya pesawat supersonik berhidung runcing dan bersayap tipis.</p>`,
    cam: { target: at('oblique', 0.3, 1.6), az: 0, el: 10, dist: 21 }, lit: 'oblique', scene: 'oblique', look: {},
    fig: "Gelombang kejut miring pada baji 10°",
  },
];

export const PLATES = {
  cone: { text: `Setiap cincin adalah gelombang tekanan, menyebar dengan kecepatan bunyi dan terbawa ke belakang oleh udara yang mengalir lewat. Di bawah Mach 1, cincin-cincin bersarang satu di dalam yang lain; di atasnya, cincin tumpang tindih di sepanjang dua garis, yaitu kerucut, dan di luarnya udara belum mendengar apa-apa.`,
    facts: s => { const Mn = M.coneM(s.c); return [["Bilangan Mach", f(Mn, 2)], ["Sudut Mach μ = asin(1/M)", Mn > 1 ? `${f(M.machAngle(Mn) / M.DEG, 1)}°` : "tidak ada (subsonik)"], ["pada Mach 2", '30°']]; } },
  isentropic: { text: `Setiap kurva adalah statik terhadap stagnasi: apa yang dimiliki udara yang bergerak, sebagai bagian dari apa yang akan dimilikinya jika dihentikan dengan mulus. Suhu turun paling sedikit, massa jenis lebih banyak, tekanan paling banyak.`,
    facts: s => { const Mn = M.isenM(s.c); return [['M', f(Mn, 2)], ['T/T₀', f(1 / M.T0T(Mn), 3)], ['p/p₀', f(1 / M.p0p(Mn), 3)], ['ρ/ρ₀', f(1 / M.r0r(Mn), 3)]]; } },
  normal: { text: `Gelombang kejut adalah lompatan: udara dimampatkan, dipanaskan, dan diperlambat dalam lapisan yang jauh lebih tipis daripada gambar. Massa terus berlanjut, sehingga ρu sama di kedua sisi dan titik-titik merapat sebesar rasio massa jenis.`,
    facts: () => [["M₁ → M₂", `${N.M1} → ${f(N.s.M2, 3)}`], ['p₂/p₁', f(N.s.p, 2)], ["ρ₂/ρ₁ = u₁/u₂", f(N.s.r, 3)], ['T₂/T₁', f(N.s.T, 4)], ["tekanan stagnasi dipertahankan", `${f(N.s.p0 * 100, 1)}%`]] },
  nozzle: { text: `Luas saja menentukan bilangan Mach di setiap titik, begitu leher mencapai kecepatan sonik. Papan menunjukkan kedua cabang hubungan luas–Mach; nosel mengikuti cabang subsonik saat masuk dan cabang supersonik saat keluar.`,
    facts: () => [['inlet', `3 A*, M ${f(Z.Mi, 3)}`], ['throat', "A*, M 1"], ['exit', `${f(Z.exit, 1)} A*, M ${f(Z.Me, 3)}`], ["kecepatan keluaran", `${f(Z.ue, 0)} m/s`], ["suhu keluaran", `${f(Z.Te, 1)} K`]] },
  oblique: { text: `Di hulu gelombang kejut, udara tidak tahu apa-apa tentang baji; di gelombang kejut ia berbelok sebesar θ sekaligus dan mengalir sejajar permukaan.`,
    facts: s => { const Mn = M.wedgeM(s.c), o = ob(Mn); return [['M₁', f(Mn, 2)], ['β', `${f(o.beta / M.DEG, 1)}°`], ["Sudut Mach", `${f(M.machAngle(Mn) / M.DEG, 1)}°`], ['M₂', f(o.M2, 2)], ['p₂/p₁', f(o.p, 2)]]; } },
};
