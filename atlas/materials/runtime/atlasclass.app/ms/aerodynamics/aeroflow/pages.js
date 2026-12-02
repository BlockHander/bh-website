// Chapter 1, page by page: air in flight. Text on the left page; on the right, the camera, the lit scene and what is
// shown. Fluid basics (pressure, continuity, Bernoulli) are the Fluids book's; this chapter starts where air meets a
// wing. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 101 325
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A0 = M.isa(0), A11 = M.isa(11000);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Udara dalam penerbangan", sub: "angin relatif",
    body: `
      <p class="lede"><b>Aerodinamik</b> ialah kajian tentang daya yang dihasilkan oleh udara pada jasad yang bergerak melaluinya: daya angkat yang menahan kapal terbang di udara, daya seret yang menahannya ke belakang.</p>
      <p>Hanya gerakan <i>relatif</i> yang penting. Sayap yang terbang pada ${M.AIRSPEED} m/s melalui udara pegun merasai daya yang sama seperti sayap pegun dengan udara bertiup melaluinya pada ${M.AIRSPEED} m/s. Jadi ahli aerodinamik duduk di atas sayap dan melihat udara datang: udara yang menghampiri ialah <b>angin relatif</b>, atau <b>aliran bebas</b>, pada laju <i>V</i><sub>∞</sub>. Terowong angin ialah idea ini yang dibina daripada keluli.</p>
      <p>Alatnya ialah yang daripada <a href="/atlas/atlas/ms/physics/fluids/">Bendalir</a>: tekanan, keterusan dan persamaan Bernoulli di sepanjang garis arus. Buku ini menggunakannya pada sayap, dan menambah perkara yang udara lakukan tetapi air hampir tidak: ketumpatannya berubah dengan altitud, dan hampir dengan laju bunyi ia termampat.</p>
      <p>Keratan sayap dilukis dengan <b>garis kord</b>nya, dari hidung ke ekor; sudut antara kord dengan angin relatif ialah <b>sudut serangan</b> α, di sini ${f(M.WIND.alpha * 180 / Math.PI, 0)}°.</p>
      <p class="hintline">Setiap titik biru ialah seketul udara, bergerak di sepanjang garis arus yang tepat bagi aliran itu. Klik keratan itu untuk melihat apakah ia.</p>`,
    cam: { target: at('wind', 0, 1.6), az: 0, el: 6, dist: 21 }, lit: 'wing', scene: 'wind', look: {},
    fig: "Keratan sayap yang dipegang dalam angin",
  },
  {
    kicker: '1.1', title: "Atmosfera piawai", sub: "makin nipis dan sejuk dengan ketinggian",
    body: `
      <p class="lede">Daya pada kapal terbang berskala dengan ketumpatan udara tempat ia terbang, dan ketumpatan itu jatuh lebih separuh dalam perjalanan ke altitud jelajah. Jurutera mereka bentuk mengikut purata yang dipersetujui: <b>atmosfera piawai</b> (Atmosfera Piawai A.S., 1976).</p>
      <p>Udara ialah gas unggul, dan setiap lapisan menanggung berat udara di atasnya:</p>
      <div class="eq">${tex(String.raw`p = \rho R T, \qquad \frac{dp}{dh} = -\rho g`)}</div>
      <p>dengan <i>R</i> = ${f(M.R_AIR, 1)} J/(kg·K) bagi udara. Dalam <b>troposfera</b>, suhu jatuh ${f(M.LAPSE * 1000, 1)} K setiap km hingga tropopaus pada ${M.TROPO / 1000} km; di atasnya, hingga 20 km, suhu kekal pada ${f(M.T11, 2)} K.</p>
      <table class="data">
        <tr><th><i>h</i></th><th><i>T</i></th><th><i>p</i></th><th>ρ</th></tr>
        ${M.ALTS.map(h => { const a = M.isa(h); return `<tr><td>${h / 1000} km</td><td>${f(a.T, 2)} K</td><td>${g(a.p)} Pa</td><td>${f(a.rho, 4)} kg/m³</td></tr>`; }).join('')}
      </table>
      <p>Ketumpatan menjadi separuh pada kira-kira ${f(M.RHO_HALF / 1000, 1)} km. Pada 11 km, sayap pesawat penumpang bertemu udara yang ketumpatannya ${f(A11.rho / A0.rho * 100, 0)}% daripada ketumpatan di landasan, jadi ia mesti terbang lebih laju untuk daya angkat yang sama.</p>
      <p class="hintline">Kiri: suhu. Kanan: ketumpatan (biru) dan tekanan (kelabu), sebagai pecahan nilai aras laut.</p>`,
    cam: { target: at('isa', 0, 2.6), az: -8, el: 6, dist: 32 }, lit: 'isa', scene: 'isa', look: {},
    fig: "Atmosfera piawai hingga 20 km",
  },
  {
    kicker: '1.2', title: "Tekanan dinamik", sub: "apa yang diukur oleh tiub pitot",
    body: `
      <p class="lede">Hentikan udara dan tekanannya naik sebanyak ½ρ<i>V</i>². Kuantiti itu ada nama, <b>tekanan dinamik</b>, dan hampir setiap daya aerodinamik ditulis sebagai pekali darab kuantiti itu:</p>
      <div class="eq">${tex(String.raw`q_\infty = \tfrac12 \rho_\infty V_\infty^2, \qquad p_0 = p + q`)}</div>
      <p><b>Tiub pitot-statik</b> membacanya secara terus. Lubang pada hidungnya menghadap angin: udara di situ terhenti (<b>titik genangan</b>) dan lubang itu merasai <b>tekanan jumlah</b> <i>p</i><sub>0</sub>. Lubang pada sisinya merasai <b>tekanan statik</b> <i>p</i> yang tidak terganggu. Bezanya ialah <i>q</i>, jadi (pada laju rendah)</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_0 - p)}{\rho}}`)}</div>
      <p>Pada aras laut, ${M.PITOT.vMin} m/s memberi <i>q</i> = ${g(M.qAt(M.PITOT.vMin))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMin)) * 100, 1)} cm air); ${M.PITOT.vMax} m/s memberi ${g(M.qAt(M.PITOT.vMax))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMax)) * 100, 1)} cm). Laju empat kali ganda, tekanan enam belas kali ganda.</p>
      <p>Penunjuk laju udara menukar <i>q</i> kepada laju menggunakan ketumpatan aras laut. Di tempat tinggi, ia membaca rendah: ${M.EAS} m/s yang ditunjukkan pada 10 km ialah ${f(M.tasFor(M.EAS, 10000), 0)} m/s yang sebenar. Tetapi <i>q</i> yang dirasai oleh sayap, itulah sebabnya juruterbang terbang mengikutnya.</p>
      <p class="hintline">Kaki tekanan jumlah ditolak ke bawah, kaki statik naik. Klik tiub untuk melihat bacaan.</p>`,
    cam: { target: at('pitot', -0.3, 1.25), az: -10, el: 10, dist: 12.5 }, lit: 'pitot', scene: 'pitot', look: {},
    fig: "Tiub pitot-statik dan manometernya",
  },
  {
    kicker: '1.3', title: "Nombor Mach", sub: "laju berbanding laju bunyi",
    body: `
      <p class="lede">Udara boleh dimampatkan, dan sejauh mana aliran memampatkannya bergantung pada perbandingan lajunya dengan laju sampainya berita tekanan: <b>laju bunyi</b>,</p>
      <div class="eq">${tex(String.raw`a = \sqrt{\gamma R T}, \qquad M = \frac{V}{a}`)}</div>
      <p>dengan γ = ${M.GAMMA} bagi udara. Ia hanya bergantung pada suhu: ${f(A0.a, 1)} m/s pada aras laut, ${f(A11.a, 1)} m/s dalam udara sejuk di atas 11 km.</p>
      <p>Jadi laju yang sama ialah <b>nombor Mach</b> yang lebih tinggi di tempat tinggi. Jet yang mengekalkan ${M.MACH.V} m/s mendaki daripada <i>M</i> = ${f(M.machAt(M.MACH.V, 0), 3)} di landasan kepada <i>M</i> = ${f(M.machAt(M.MACH.V, 11000), 3)} di atas tropopaus.</p>
      <table class="data">
        <tr><th>rejim</th><th><i>M</i></th></tr>
        <tr><td>hampir tak boleh mampat</td><td>di bawah 0.3</td></tr>
        <tr><td>subsonik</td><td>0.3 hingga kira-kira 0.8</td></tr>
        <tr><td>transonik</td><td>kira-kira 0.8 hingga 1.2</td></tr>
        <tr><td>supersonik</td><td>1.2 hingga 5</td></tr>
        <tr><td>hipersonik</td><td>di atas kira-kira 5</td></tr>
      </table>
      <p>Bab 5 membincangkan apa yang berlaku melebihi <i>M</i> = 1.</p>`,
    cam: { target: at('mach', 0.9, 2.3), az: -6, el: 5, dist: 19 }, lit: 'mach', scene: 'mach', look: {},
    fig: "Laju bunyi berkurang dengan altitud",
  },
  {
    kicker: '1.4', title: "Nombor Reynolds", sub: "mengapa model bukan kapal terbang kecil",
    body: `
      <p class="lede">Udara juga agak melekit. Sejauh mana kelekitan itu penting diukur oleh <b>nombor Reynolds</b>, nisbah inersia udara kepada daya likatnya:</p>
      <div class="eq">${tex(String.raw`Re = \frac{\rho V L}{\mu}`)}</div>
      <p>Bagi sayap, <i>L</i> ialah kord. Pada aras laut kelikatan ialah μ = ${f(M.MU0 * 1e5, 3)} × 10⁻⁵ Pa·s, jadi kord ${M.RE.chord} m pada ${M.RE.V} m/s mempunyai <i>Re</i> = ${f(M.RE_FULL / 1e6, 2)} juta. Dua aliran dengan bentuk yang sama, <i>Re</i> yang sama dan <i>M</i> yang sama ialah aliran yang sama, yang diskalakan: itulah yang membolehkan terowong angin berfungsi.</p>
      <p>Masalahnya: model 1:10 pada laju yang sama mempunyai <i>Re</i> = ${f(M.RE_MODEL / 1e6, 3)} juta, sepuluh kali terlalu kecil, dan lapisan udara nipis pada permukaannya berkelakuan berbeza (Bab 3). Memadankan <i>Re</i> dengan laju bermakna ${M.V_MATCH} m/s, Mach ${f(M.M_MATCH, 2)}: Mach yang salah. Jalan keluarnya ialah udara yang lebih tumpat: pada ${M.P_MATCH} atmosfera (suhu yang sama) ρ menjadi ${M.P_MATCH} kali lebih besar dan <i>Re</i> sepadan. Terowong penyelidikan yang besar menekan udaranya atau menyejukkannya untuk menaikkan ketumpatan.</p>
      <p class="hintline">Udara model (kanan) mengalir sepuluh kali lebih laju mengelilingi jasad yang sepuluh kali lebih kecil: corak yang sama, tetapi bukan aliran likat yang sama.</p>`,
    cam: { target: at('re', 0.6, 1.5), az: -12, el: 8, dist: 18 }, lit: 're', scene: 're', look: {},
    fig: "Sayap dan model 1:10 nya",
  },
];

export const PLATES = {
  wing: { text: `Keratan itu ialah aerofoil Joukowski, bentuk yang aliran unggulnya boleh ditulis dengan tepat; udaranya dilukis daripada penyelesaian tepat itu. Jauh di hadapan, udara bergerak pada <i>V</i><sub>∞</sub> dalam garis lurus; berhampiran keratan, garis arus melengkung dan berhimpun. Daya datang daripada bagaimana tekanan berubah di tempat yang sama.`,
    facts: () => [["laju aliran bebas", `${M.AIRSPEED} m/s`], ["sudut serangan", `${f(M.WIND.alpha * 180 / Math.PI, 0)}°`], ['frame', "milik sayap: udara bergerak, sayap pegun"]] },
  isa: { text: `Suhu jatuh secara linear melalui troposfera dan kekal tetap di atas 11 km. Tekanan jatuh kerana setiap lapisan menanggung berat udara di atasnya; ketumpatan mengikut daripada <i>p</i> = ρ<i>RT</i>.`,
    facts: s => { const a = M.isa(M.climbH(s.c)); return [['altitude', `${f(a.h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ['p', `${g(a.p)} Pa`], ['ρ', `${f(a.rho, 4)} kg/m³ = ${f(a.rho / M.SL.rho * 100, 1)}% daripada aras laut`]]; } },
  pitot: { text: `Lubang hidung merasai udara yang dibawa ke keadaan rehat: tekanan jumlah. Lubang sisi merasai tekanan aliran itu sendiri. Manometer di antara keduanya memegang turus air yang beratnya mengimbangi bezanya, ½ρ<i>V</i>².`,
    facts: s => { const v = M.pitotV(s.c), qq = M.qAt(v); return [["laju udara V", `${f(v, 1)} m/s`], ["q = ½ρV²", `${g(qq)} Pa`], ["turus air Δh = q/(ρ_w g)", `${f(M.dhWater(qq) * 100, 2)} cm`], ["kembali kepada laju √(2q/ρ)", `${f(M.vFromQ(qq), 1)} m/s`]]; } },
  mach: { text: `Laju bunyi mengikut suhu: ia jatuh bersamanya melalui troposfera dan kekal di atasnya. Laju jet tetap, jadi nombor Machnya naik bersama altitud.`,
    facts: s => { const h = M.machH(s.c), a = M.isa(h); return [['altitude', `${f(h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ["a = √(γRT)", `${f(a.a, 1)} m/s`], ["M = V/a", f(M.MACH.V / a.a, 3)]]; } },
  re: { text: `Bentuk sama, udara sama, laju sama; hanya saiz berbeza, jadi <i>Re</i> berbeza sepuluh kali ganda. Untuk menjadikan aliran model benar-benar milik sayap, naikkan ρ (atau turunkan μ) sepuluh kali ganda, bukan laju, yang akan mengubah nombor Mach.`,
    facts: () => [["saiz penuh: ρVc/μ", `${f(M.RE_FULL / 1e6, 2)} × 10⁶`], ["model: ρVc/μ", `${f(M.RE_MODEL / 1e6, 3)} × 10⁶`], ["laju untuk memadankan", `${M.V_MATCH} m/s (M ${f(M.M_MATCH, 2)})`], ["ketumpatan untuk memadankan", `${M.P_MATCH} × aras laut`]] },
};
