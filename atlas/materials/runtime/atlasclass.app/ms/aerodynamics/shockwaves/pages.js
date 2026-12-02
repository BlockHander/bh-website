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
    kicker: "Bab 5", title: "Lebih laju daripada bunyi", sub: "kon Mach",
    body: `
      <p class="lede">Setiap bahagian udara yang diganggu oleh kapal terbang menghantar gelombang tekanan pada laju bunyi <i>a</i>. Di bawah Mach 1, gelombang itu mendahului dan memberi amaran kepada udara di hadapan, yang mula bergerak ke tepi sebelum sayap tiba.</p>
      <p>Di atas Mach 1, kapal terbang mengatasi gelombangnya sendiri. Ia menghimpun pada kon yang mengekor ke belakang dari hidung, iaitu <b>kon Mach</b>, dan udara di hadapan langsung tidak mendapat amaran. Dalam masa kapal terbang terbang sejauh <i>V t</i>, gelombang merebak sejauh <i>a t</i>, jadi separuh sudut kon ialah <b>sudut Mach</b>:</p>
      <div class="eq">${tex(String.raw`\sin\mu = \frac{a}{V} = \frac{1}{M}`)}</div>
      <p>Pada Mach 2, μ = ${f(M.machAngle(2) / M.DEG, 0)}°. Bab 1 mengasingkan aliran mengikut <i>M</i>; bab ini ialah bahagian di atas kira-kira 0.3, apabila ketumpatan udara berubah ketika ia bergerak.</p>
      <p class="hintline">Gelang biru: gelombang, setiap satu dihantar setengah saat selepas yang terakhir. Kapal terbang memecut dari Mach ${f(M.CONE.lo, 1)} ke ${f(M.CONE.hi, 1)} dan kembali.</p>`,
    cam: { target: at('cone', -1.6, 1.6, 0), az: 0, el: 12, dist: 27 }, lit: 'cone', scene: 'cone', look: {},
    fig: "Gelombang daripada sumber yang bergerak",
  },
  {
    kicker: '5.1', title: "Genangan dan hubungan isentropik", sub: "sejauh mana udara termampat",
    body: `
      <p class="lede">Bawa udara yang bergerak ke keadaan rehat dengan licin dan tenaga kinetiknya menjadi haba. Suhu yang dicapainya ialah <b>suhu genangan</b> <i>T</i><sub>0</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}M^2`)}</div>
      <p>Jika tiada haba hilang dan tiada geseran (proses <b>isentropik</b>), tekanan dan ketumpatan mengikut kuasa nisbah itu, dengan γ = 1.4 bagi udara:</p>
      <div class="eq">${tex(String.raw`\frac{p_0}{p} = \left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)}, \qquad \frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{1/(\gamma-1)}`)}</div>
      <p>Pada <i>M</i> = 0.3, ketumpatan berada dalam lingkungan ${f((1 - 1 / M.r0r(0.3)) * 100, 0)}% daripada nilai genangannya, itulah sebabnya aliran yang lebih perlahan dianggap tak boleh mampat. Pada <i>M</i> = 1, <i>p</i>/<i>p</i><sub>0</sub> = ${f(1 / M.p0p(1), 3)}.</p>
      <p>Pada Mach 2 di 11 km, apabila udara bersuhu ${f(NS.T, 0)} K, udara yang dibawa ke keadaan rehat di hidung bersuhu ${f(NS.T0, 0)} K (${f(NS.T0 - 273.15, 0)} °C). Pemanasan itulah sebabnya hidung Concorde menjadi suam semasa jelajah.</p>`,
    cam: { target: at('isentropic', -0.2, 2.2), az: 0, el: 4, dist: 20 }, lit: 'isentropic', scene: 'isentropic', look: {},
    fig: "Statik berbanding genangan, melawan nombor Mach",
  },
  {
    kicker: '5.2', title: "Gelombang kejutan normal", sub: "supersonik kepada subsonik dalam satu langkah",
    body: `
      <p class="lede">Apabila udara supersonik mesti memperlahankan diri dan tidak mendapat amaran, ia melakukannya sekaligus, dalam <b>gelombang kejutan</b> setebal beberapa lintasan bebas min molekul (kurang daripada satu mikrometer di aras laut).</p>
      <p>Jisim, momentum dan tenaga terus merentasi <b>gelombang kejutan normal</b> (serenjang dengan aliran). Menyelesaikan tiga keseimbangan itu memberi segala-galanya di belakangnya daripada <i>M</i><sub>1</sub> sahaja:</p>
      <div class="eq">${tex(String.raw`M_2^2 = \frac{1 + \frac{\gamma-1}{2}M_1^2}{\gamma M_1^2 - \frac{\gamma-1}{2}}, \qquad \frac{p_2}{p_1} = 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right)`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub></th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th><th><i>T</i><sub>2</sub>/<i>T</i><sub>1</sub></th><th><i>p</i><sub>02</sub>/<i>p</i><sub>01</sub></th></tr>
        ${M.SHOCK_TABLE.map(m => { const s = M.shock(m); return `<tr><td>${m}</td><td>${f(s.M2, 3)}</td><td>${f(s.p, 2)}</td><td>${f(s.T, 3)}</td><td>${f(s.p0, 3)}</td></tr>`; }).join('')}
      </table>
      <p>Aliran di belakang sentiasa subsonik. Lajur terakhir ialah kosnya: tekanan genangan hilang, dan gelombang kejutan ialah punca <b>daya seret gelombang</b>. Gelombang kejutan lemah kehilangan sedikit; pada Mach 3, lebih daripada dua pertiga telah hilang.</p>
      <p class="hintline">Titik dilukis ${f(1 / N.k, 0)} kali lebih perlahan daripada udara: pada Mach 2 ia tiba pada ${f(N.u1, 0)} m/s dan pergi pada ${f(N.u2, 0)} m/s, dipadatkan ${f(N.s.r, 2)} kali lebih rapat.</p>`,
    cam: { target: at('normal', 0, 1.7), az: -12, el: 14, dist: 19 }, lit: 'normal', scene: 'normal', look: {},
    fig: "Gelombang kejutan normal pada Mach 2",
  },
  {
    kicker: '5.3', title: "Nozel menumpu–mencapah", sub: "bagaimana roket menjadi supersonik",
    body: `
      <p class="lede">Dalam aliran subsonik, saluran yang menyempit melajukan udara, seperti dalam <a href="/atlas/atlas/ms/physics/fluids/">Bendalir</a>. Dalam aliran supersonik, ia sebaliknya: udara kini mengembang begitu pantas sehingga saluran yang melebar melajukannya.</p>
      <div class="eq">${tex(String.raw`\frac{dA}{A} = \left(M^2 - 1\right)\frac{du}{u}`)}</div>
      <p>Jadi untuk menjadi supersonik, udara mesti melalui titik tersempit, <b>kerongkong</b> <i>A</i>*, tepat pada Mach 1, kemudian melebar. Nombor Mach di setiap tempat hanya bergantung pada luas di situ:</p>
      <div class="eq">${tex(String.raw`\frac{A}{A^*} = \frac{1}{M}\left[\frac{2}{\gamma+1}\left(1 + \frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}`)}</div>
      <p>Setiap nisbah luas mempunyai dua jawapan, satu subsonik dan satu supersonik. Nozel ini terbuka kepada ${f(Z.exit, 1)} <i>A</i>* di keluaran: udara dari takungan ${Z.T0} K keluar pada Mach ${f(Z.Me, 2)} dan ${f(Z.ue, 0)} m/s, disejukkan kepada ${f(Z.Te, 0)} K, pada ${f(Z.pe * 100, 1)}% daripada tekanan takungan. Enjin roket dan terowong angin supersonik berfungsi dengan cara ini.</p>
      <p class="hintline">Titik diperlahankan 400 kali. Biru: subsonik; merah: supersonik.</p>`,
    cam: { target: at('nozzle', 1.3, 2.0), az: 0, el: 8, dist: 25 }, lit: 'nozzle', scene: 'nozzle', look: {},
    fig: "Subsonik masuk, sonik di kerongkong, supersonik keluar",
  },
  {
    kicker: '5.4', title: "Gelombang kejutan serong", sub: "memesongkan aliran supersonik",
    body: `
      <p class="lede">Aliran supersonik yang bertemu baji dipesongkan melalui sudut baji θ pada gelombang kejutan yang condong ke belakang pada <b>sudut gelombang</b> β. Hanya bahagian aliran yang serenjang dengan gelombang kejutan, <i>M</i><sub>1</sub> sin β, melalui gelombang kejutan normal; bahagian di sepanjangnya terus melaluinya tanpa berubah.</p>
      <div class="eq">${tex(String.raw`\tan\theta = 2\cot\beta\,\frac{M_1^2\sin^2\beta - 1}{M_1^2\left(\gamma + \cos 2\beta\right) + 2}`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub>, θ = 10°</th><th>β</th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th></tr>
        ${[1.6, 2, 3].map(m => { const o = ob(m); return `<tr><td>${m}</td><td>${f(o.beta / M.DEG, 1)}°</td><td>${f(o.M2, 2)}</td><td>${f(o.p, 2)}</td></tr>`; }).join('')}
      </table>
      <p>Aliran di belakang kekal supersonik dan kehilangan jauh lebih sedikit daripada melalui gelombang kejutan normal. Aliran yang lebih laju memberi gelombang kejutan yang condong lebih dekat dengan sudut Mach. Pesongkan aliran terlalu jauh (lebih daripada ${f(14.65, 1)}° pada Mach 1.6) dan tiada gelombang kejutan melekat yang sesuai: ia berdiri jauh dari hidung sebagai <b>gelombang kejutan haluan</b> yang melengkung. Itulah sebabnya kapal terbang supersonik mempunyai hidung tajam dan sayap nipis.</p>`,
    cam: { target: at('oblique', 0.3, 1.6), az: 0, el: 10, dist: 21 }, lit: 'oblique', scene: 'oblique', look: {},
    fig: "Gelombang kejutan serong pada baji 10°",
  },
];

export const PLATES = {
  cone: { text: `Setiap gelang ialah gelombang tekanan, merebak pada laju bunyi dan dibawa ke belakang oleh udara yang mengalir melepasinya. Di bawah Mach 1, gelang bersarang di dalam satu sama lain; di atasnya ia bertindih di sepanjang dua garis, iaitu kon, dan di luarnya udara belum mendengar apa-apa.`,
    facts: s => { const Mn = M.coneM(s.c); return [["Nombor Mach", f(Mn, 2)], ["Sudut Mach μ = asin(1/M)", Mn > 1 ? `${f(M.machAngle(Mn) / M.DEG, 1)}°` : "tiada (subsonik)"], ["pada Mach 2", '30°']]; } },
  isentropic: { text: `Setiap lengkung ialah statik berbanding genangan: apa yang dimiliki udara yang bergerak, sebagai bahagian daripada apa yang akan dimilikinya jika dibawa ke keadaan rehat dengan licin. Suhu jatuh paling sedikit, ketumpatan lebih, tekanan paling banyak.`,
    facts: s => { const Mn = M.isenM(s.c); return [['M', f(Mn, 2)], ['T/T₀', f(1 / M.T0T(Mn), 3)], ['p/p₀', f(1 / M.p0p(Mn), 3)], ['ρ/ρ₀', f(1 / M.r0r(Mn), 3)]]; } },
  normal: { text: `Gelombang kejutan ialah lonjakan: udara dimampatkan, dipanaskan dan diperlahankan dalam lapisan yang jauh lebih nipis daripada yang dilukis. Jisim terus melaluinya, jadi ρu sama pada kedua-dua sisi dan titik berhimpun mengikut nisbah ketumpatan.`,
    facts: () => [["M₁ → M₂", `${N.M1} → ${f(N.s.M2, 3)}`], ['p₂/p₁', f(N.s.p, 2)], ["ρ₂/ρ₁ = u₁/u₂", f(N.s.r, 3)], ['T₂/T₁', f(N.s.T, 4)], ["tekanan genangan dikekalkan", `${f(N.s.p0 * 100, 1)}%`]] },
  nozzle: { text: `Luas sahaja menetapkan nombor Mach di setiap stesen, apabila kerongkong sonik. Papan menunjukkan kedua-dua cabang hubungan luas–Mach; nozel mengikut yang subsonik ketika masuk dan yang supersonik ketika keluar.`,
    facts: () => [['inlet', `3 A*, M ${f(Z.Mi, 3)}`], ['throat', "A*, M 1"], ['exit', `${f(Z.exit, 1)} A*, M ${f(Z.Me, 3)}`], ["laju keluar", `${f(Z.ue, 0)} m/s`], ["suhu keluar", `${f(Z.Te, 1)} K`]] },
  oblique: { text: `Di hulu gelombang kejutan, udara tidak tahu apa-apa tentang baji; pada gelombang kejutan ia dipesongkan melalui θ sekaligus dan mengalir selari dengan permukaan.`,
    facts: s => { const Mn = M.wedgeM(s.c), o = ob(Mn); return [['M₁', f(Mn, 2)], ['β', `${f(o.beta / M.DEG, 1)}°`], ["Sudut Mach", `${f(M.machAngle(Mn) / M.DEG, 1)}°`], ['M₂', f(o.M2, 2)], ['p₂/p₁', f(o.p, 2)]]; } },
};
