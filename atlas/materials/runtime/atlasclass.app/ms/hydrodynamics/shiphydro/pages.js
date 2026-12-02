// Chapter 3, page by page: bodies moving through water (ship waves, resistance, model tests, cavitation). Every
// number comes from model.js; the boundary layer and drag themselves are Fluids' and are only used here.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const K = M.KELVIN, HL = M.HULL, SP = M.SHIP, MD = M.MODEL, PR = M.PROP;
const deg = r => f(r * 180 / Math.PI, 2);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Jasad di dalam air", sub: "kapal, model dan kipas",
    body: `
      <p class="lede">Jasad yang bergerak melalui air membayar dua kali. Seperti jasad di udara, ia menyeret lapisan sempadan di sepanjang kulitnya (Bendalir). Tetapi di permukaan ia juga menghasilkan <b>gelombang</b>, dan setiap gelombang yang ditinggalkannya membawa tenaga yang perlu dibekalkan enjin.</p>
      <p>Rajah ini memandang ke bawah pada sebuah bot yang bergerak pada ${K.V} m/s, dalam bingkai bot itu sendiri: air mengalir lalu, dan alurnya berdiri diam. Puncaknya berjarak ${f(K.L, 1)} m dan semuanya terletak di dalam baji yang separuh sudutnya ${deg(K.half)}°, walau apa pun laju bot itu.</p>
      <p>Bab ini menerangkan baji itu, mengapa lambung anjakan terhenti pada “laju lambung”, bagaimana model 40 cm dalam tangki dapat meramalkan rintangan kapal, dan mengapa kipas yang laju berbuih.</p>
`,
    cam: cam('wake', 25, { el: 40, dx: -0.6 }), lit: 'wedge', look: {}, scene: 'wake',
    fig: "Alur bot, dilihat dari atas",
  },
  {
    kicker: '3.1', title: "Alur Kelvin", sub: "satu sudut untuk setiap bot",
    body: `
      <p class="lede">Bot mengganggu air secara berterusan, melancarkan gelombang air dalam ke setiap arah. Hanya gelombang yang mengekalkan langkah dengannya terus wujud sebagai corak mantap: gelombang yang bergerak pada sudut θ kepada haluan mesti mempunyai laju fasa <i>V</i> cos θ.</p>
      <p>Tepat di belakang (θ = 0) itulah gelombang <b>melintang</b>, dengan <i>c</i> = <i>V</i>, jadi daripada Bab 2</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{2\pi V^2}{g} = ${f(K.L, 1)}\text{ m}`)}</div>
      <p>Gelombang yang bergerak pada θ yang lebih besar lebih pendek dan membentuk gelombang <b>menyebar</b> di sisi. Oleh sebab tenaga bergerak pada halaju kumpulan, separuh laju fasa dalam air dalam, corak itu memenuhi baji bersetengah sudut</p>
      <div class="eq">${tex(String.raw`\sin^{-1}\tfrac13 = ${deg(K.half)}^\circ`)}</div>
      <p>Lord Kelvin menemuinya pada 1887. Seekor itik dan sebuah kapal kargo membentuk sudut yang sama; hanya panjang gelombang yang berubah, mengikut <i>V</i>².</p>
`,
    cam: cam('wake', 21, { el: 55, dx: -1.2 }), lit: 'crests', look: {}, scene: 'wake',
    fig: "Puncak melintang dan menyebar di dalam baji",
  },
  {
    kicker: '3.2', title: "Laju lambung", sub: "terperangkap dalam gelombangnya sendiri",
    body: `
      <p class="lede">Lambung anjakan membuat puncak di haluannya dan gelombang melintang di belakangnya. Apabila ia memecut, gelombang memanjang, mengikut <i>V</i>². Apabila gelombang sepanjang lambung, buritan terletak pada puncak seterusnya dan lambung menunggang dalam lembangan di antaranya: laju itu ialah <b>laju lambung</b>,</p>
      <div class="eq">${tex(String.raw`V_h = \sqrt{\frac{gL}{2\pi}}, \qquad \mathrm{Fn} = \frac{V_h}{\sqrt{gL}} = \frac{1}{\sqrt{2\pi}} = ${f(HL.Fn, 3)}`)}</div>
      <p>Bagi garis air ${HL.L} m, <i>V</i><sub>h</sub> = ${f(HL.Vh)} m/s = ${f(HL.kn, 1)} knot (petua kelasi 1.34√<i>L</i><sub>ft</sub> memberikan ${f(HL.rule, 1)}). Bergerak lebih laju bermakna mendaki gelombang haluan: rintangan pembuatan gelombang meningkat dengan curam, itulah sebabnya bot sedemikian jarang melepasinya, dan sebabnya lambung peluncur terangkat keluar daripada air.</p>
      <p>Nisbah <i>V</i>/√(<i>gL</i>) ialah <b>nombor Froude</b> sekali lagi, kini dengan panjang lambung.</p>
`,
    cam: cam('hull', 23, { az: -6, el: 4 }), lit: 'ownwave', look: {}, scene: 'hull',
    fig: "Lambung dan gelombangnya sendiri",
  },
  {
    kicker: '3.3', title: "Rintangan", sub: "geseran dan pembuatan gelombang",
    body: `
      <p class="lede">Rintangan kapal dipecahkan, mengikut William Froude, kepada <b>geseran kulit</b>, yang bergantung pada nombor Reynolds, dan bahagian <b>baki</b> (kebanyakannya pembuatan gelombang), yang bergantung pada nombor Froude:</p>
      <div class="eq">${tex(String.raw`R = \tfrac12 \rho V^2 S\,(C_F + C_R)`)}</div>
      <p><i>S</i> ialah permukaan basah. Bagi <i>C</i><sub>F</sub>, arkitek kapal menggunakan garis korelasi ITTC 1957, hukum plat rata dengan sedikit margin:</p>
      <div class="eq">${tex(String.raw`C_F = \frac{0.075}{(\log_{10}\mathrm{Re} - 2)^2}`)}</div>
      <p>Bagi lambung ${SP.L} m ini pada ${SP.V} m/s dalam air laut, Re = ${sci(SP.Re)}, <i>C</i><sub>F</sub> = ${f(SP.CF, 5)} dan, dengan <i>S</i> = ${SP.S} m², geserannya ialah ${f(SP.RF, 0)} N, kira-kira ${f(SP.PF / 1000, 2)} kW kuasa tujah. Geseran meningkat sedikit lebih perlahan daripada <i>V</i>²; bahagian pembuatan gelombang, kecil pada laju rendah, memintasnya berhampiran laju lambung.</p>
`,
    cam: cam('resist', 24, { az: -6, el: 4 }), lit: 'friction', look: {}, scene: 'resist',
    fig: "Geseran kulit melawan laju",
  },
  {
    kicker: '3.4', title: "Ujian model", sub: "Penskalaan Froude dalam tangki tunda",
    body: `
      <p class="lede">Untuk meramalkan gelombang kapal, tunda model pada nombor Froude yang sama: gelombangnya kemudian mempunyai bentuk yang sama, cuma lebih kecil. Pada 1 : ${MD.scale}, kapal ${SP.L} m menjadi model ${f(MD.L * 100, 0)} cm, dan</p>
      <div class="eq">${tex(String.raw`V_m = \frac{V_s}{\sqrt{${MD.scale}}} = ${f(MD.V, 2)}\text{ m/s}`)}</div>
      <p>Gelombang kapal sepanjang ${f(MD.Lw, 2)} m, gelombang model ${f(MD.Lwm * 100, 1)} cm: tepat 1/${MD.scale}. Daya pembuatan gelombang berskala dengan anjakan, ${MD.scale}³ = ${MD.force.toLocaleString('en-US')} kali.</p>
      <p>Masalahnya: nombor Reynolds tidak dapat dipadankan pada masa yang sama. Nombor model ialah ${sci(MD.Re)}, kira-kira ${f(MD.reRatio, 0)} kali lebih kecil daripada kapal, jadi pekali geseran kulitnya lebih besar (${f(MD.CFm, 5)} berbanding ${f(SP.CF, 5)}). <b>Kaedah Froude</b> menanganinya: ukur jumlah rintangan model, tolak gesernya daripada garis ITTC, skalakan bakinya mengikut Froude, kemudian tambah semula geseran kapal itu sendiri.</p>
`,
    cam: cam('ship', 21, { az: -4, el: 4, dy: -1.3 }), lit: 'model', look: {}, scene: 'scale',
    fig: "Sebuah kapal dan modelnya 1 : 25, gelombang yang sama",
  },
  {
    kicker: '3.5', title: "Kavitasi", sub: "apabila air mendidih pada suhu sejuk",
    body: `
      <p class="lede">Di tempat air memecut melepasi bilah kipas, tekanannya menurun, seperti kata Bernoulli. Jika ia jatuh ke <b>tekanan wap</b> (${f(M.P_VAP / 1000, 2)} kPa pada 20 °C), air mendidih pada suhu laut: gelembung wap terbentuk, kemudian runtuh dengan ganas lebih jauh di sepanjang bilah, menyebabkan logam berlubang kecil dan menghasilkan bunyi menderu.</p>
      <p><b>Nombor kavitasi</b> membandingkan margin di atas tekanan wap dengan tekanan dinamik:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{p - p_v}{\tfrac12 \rho V^2}`)}</div>
      <p>Kavitasi bermula di tempat pekali tekanan pada bilah jatuh di bawah −σ. Bagi hujung bilah ${PR.depth} m ke bawah (<i>p</i> = ${f(PR.p / 1000, 1)} kPa) bertemu air pada ${PR.V} m/s, σ = ${f(PR.sigma, 3)}. Pada lengkung tekanan ilustrasi keratan ini, puncak sedutannya ialah ${f(M.CP_PEAK, 2)}, jadi ia berkavitasi di atas kira-kira ${f(PR.Vi, 1)} m/s.</p>
      <p>Air yang lebih dalam (<i>p</i> lebih tinggi) atau hujung yang lebih perlahan (<i>V</i> lebih rendah) menaikkan σ: kipas yang besar dan perlahan, serta kipas yang jauh di bawah permukaan, kekal senyap.</p>
`,
    cam: cam('cav', 21, { az: -6, el: 4 }), lit: 'sigma', look: {}, scene: 'cav',
    fig: "Puncak sedutan dan σ yang menurun",
  },
];

export const PLATES = {
  crests: { text: `Corak ini mantap dalam bingkai bot. Setiap garis puncak dilukis daripada penyelesaian Kelvin: lengkok melintang tepat di belakang, puncak menyebar meluas ke hujung runcing pada baji.`,
    facts: () => [['V', `${K.V} m/s`], ["melintang λ = 2πV²/g", `${f(K.L, 2)} m`], ["gelombang di sepanjang hujung runcing bergerak pada", `${deg(K.cusp)}° kepada haluan`]] },
  wedge: { text: `Separuh sudut baji datang daripada halaju kumpulan air dalam yang separuh halaju fasa. Ia sama pada setiap laju.`,
    facts: () => [['sin⁻¹(1/3)', `${deg(K.half)}°`], ["sudut alur penuh", `${deg(2 * K.half)}°`]] },
  boat: { text: `Bot dilukis dari atas. Dalam bingkainya, air mengalir lalu pada lajunya.`,
    facts: () => [['V', `${K.V} m/s`], ["k₀ = g/V²", `${f(K.k0, 4)} 1/m`]] },
  hull: { text: `Lambung anjakan ${HL.L} m. Haluannya menolak naik satu puncak; gelombang melintang mengekor di belakangnya.`,
    facts: () => [['L', `${HL.L} m`], ["laju lambung √(gL/2π)", `${f(HL.Vh, 2)} m/s`], ["dalam knot", f(HL.kn, 2)], ["Fn pada laju lambung", f(HL.Fn, 3)]] },
  ownwave: { text: `Rentang merah ialah satu panjang gelombang daripada gelombang lambung, 2πV²/g. Ia sepadan dengan lambung pada laju lambung.`,
    facts: () => [["λ pada 0.6 V_h", `${f(M.waveLen(0.6 * HL.Vh), 2)} m`], ["λ pada V_h", `${f(M.waveLen(HL.Vh), 2)} m`], ["λ pada 1.25 V_h", `${f(M.waveLen(1.25 * HL.Vh), 2)} m`]] },
  friction: { text: `Geseran kulit daripada garis ITTC. C_F menurun perlahan apabila Re meningkat, jadi R_F meningkat sedikit lebih perlahan daripada V².`,
    facts: () => [["pada 1 m/s", `${f(M.friction(1), 0)} N`], ["pada 3 m/s", `${f(M.friction(3), 0)} N`], ["pada 6 m/s", `${f(M.friction(6), 0)} N`], ["C_F pada 3 m/s", f(SP.CF, 5)]] },
  hullspeed: { text: `Laju lambung bagi lambung ${HL.L} m. Di bawahnya, geseran ialah kebanyakan rintangan; di atasnya, pembuatan gelombang mendominasi.`,
    facts: () => [['V_h', `${f(HL.Vh, 2)} m/s`], ["Fn", f(HL.Fn, 3)]] },
  ship: { text: `Kapal bersaiz penuh. Gelombangnya bergantung pada Fn; gesernya pada Re.`,
    facts: () => [["L, V", `${SP.L} m, ${SP.V} m/s`], ["Fn", f(MD.FnShip, 4)], ["Re", `${f(SP.Re / 1e7, 3)} × 10⁷`]] },
  model: { text: `Model pada nombor Froude yang sama. Corak gelombangnya ialah corak kapal, diskalakan turun 25 kali.`,
    facts: () => [["L, V", `${f(MD.L, 2)} m, ${f(MD.V, 2)} m/s`], ["Fn", f(MD.Fn, 4)], ["Re", `${f(MD.Re / 1e5, 3)} × 10⁵`], ["C_F (model, kapal)", `${f(MD.CFm, 5)}, ${f(SP.CF, 5)}`]] },
  foil: { text: `Keratan bilah (dilukis dua kali lebih tebal daripada sebenar). Air memecut di atas sisi sedutannya yang melengkung.`,
    facts: () => [["kedalaman hujung", `${PR.depth} m`], ["tekanan di situ", `${f(PR.p / 1000, 1)} kPa`], ["tekanan wap", `${f(M.P_VAP / 1000, 2)} kPa`]] },
  cp: { text: `Berapa jauh di bawah tekanan aliran bebas permukaan bilah itu jatuh, dalam unit ½ρV². Ilustrasi, memuncak berhampiran tepi hadapan seperti pada keratan sebenar.`,
    facts: () => [["puncak −C_p", f(M.CP_PEAK, 3)]] },
  sigma: { text: `σ ialah margin tekanan yang ada pada air sebelum mendidih, dalam unit ½ρV². Di tempat sedutan melebihinya, rongga terbentuk.`,
    facts: () => [["σ pada 25 m/s, 3 m", f(PR.sigma, 3)], ["laju permulaan", `${f(PR.Vi, 1)} m/s`]] },
};
