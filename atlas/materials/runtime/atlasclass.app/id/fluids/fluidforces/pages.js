// Chapter 3, page by page: the forces still water puts on walls, gates and floating things, and water that moves
// as a solid. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 5 });
const kN = (F, n = 1) => `${f(F / 1000, n)} kN`;
const ph = (k, s) => M.phase(k, s);
const Q = M.GATE, R = M.ARC.R;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Gaya pada permukaan dan gaya apung ", sub: "menjumlahkan tekanan ",
    body: `
      <p class="lede">Bab 2 memberikan tekanan di setiap titik dalam air yang diam. Insinyur yang merancang bendungan, pintu air, atau lambung kapal membutuhkan totalnya: satu gaya, seberapa besar, dan di mana kerjanya.</p>
      <p>Pada dinding vertikal selebar ${M.WALL.b} m yang menahan air sedalam ${M.WALL.H} m, tekanan bertambah dari nol di permukaan sampai γ<i>H</i> = ${f(M.GAMMA * M.WALL.H / 1000, 1)} kPa di dasar. Jika digambar sebagai panah, bentuknya segitiga: <b>prisma tekanan</b>. Volumenya adalah gayanya, dan gaya itu bekerja melalui titik beratnya:</p>
      <div class="eq">${tex(String.raw`F_R = \tfrac12(\gamma H)(H)(b) = ${f(M.wallF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>Titik berat segitiga berada sepertiga dari sisi lebarnya, sehingga <i>F<sub>R</sub></i> bekerja ${f(M.WALL.H / 3, 0)} m di atas dasar, ${f(M.wallYR(M.WALL.H), 0)} m di bawah permukaan. Gaya bertambah dengan <i>kuadrat</i> kedalaman: air dua kali lipat, gaya empat kali lipat, itulah sebabnya bendungan paling tebal di dasarnya.</p>
      <p>Atmosfer diabaikan karena mendorong kedua sisi dinding dan saling meniadakan: semua tekanan dalam bab ini adalah tekanan terukur.</p> `,
    cam: cam('prism', 3.4, { dy: 1.4, dx: -0.6, az: -28, el: 12 }), lit: 'prismP', look: {}, scene: 'prism',
    fig: "Dinding dan prisma tekanannya ",
  },
  {
    kicker: '3.1', title: "Gaya pada permukaan datar ", sub: "F = γ h_c A ",
    body: `
      <p class="lede">Untuk permukaan datar mana pun, pada sudut berapa pun, jumlahkan <i>p dA</i> = γ<i>h dA</i> di seluruh permukaan. Integral <i>h dA</i> adalah luas dikali kedalaman titik beratnya, sehingga hasilnya sederhana:</p>
      <div class="eq">${tex(String.raw`F_R = \gamma\,h_c\,A`)}</div>
      <p>Besarnya adalah tekanan di titik berat dikali luas, apa pun bentuk atau kemiringannya. Arahnya tegak lurus permukaan.</p>
      <p>Pintu air berukuran ${Q.L} m kali ${Q.b} m pada dinding yang miring ${Q.theta}°, tepi atasnya ${Q.y1} m menyusuri kemiringan. Titik beratnya ${f(M.gateYc(), 2)} m menyusuri kemiringan, sehingga</p>
      <div class="eq">${tex(String.raw`h_c = ${f(M.gateYc(), 2)}\sin ${Q.theta}^\circ = ${f(M.gateHc(), 3)}\ \text{m}, \qquad F_R = ${big(M.GAMMA)}(${f(M.gateHc(), 3)})(${f(M.gateA(), 1)}) = ${f(M.gateF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>Saat permukaan air naik dan turun, <i>h<sub>c</sub></i> mengikutinya satu banding satu, begitu pula gayanya.</p> `,
    cam: cam('plane', 3.2, { dy: 1.7, dx: -1.2, az: -26, el: 12 }), lit: 'gate', look: {}, scene: 'plane',
    fig: "Pintu air miring ",
  },
  {
    kicker: '3.2', title: "Pusat tekanan ", sub: "tempat gaya bekerja ",
    body: `
      <p class="lede">Gaya tidak bekerja di titik berat. Tekanan bertambah dengan kedalaman, sehingga bagian bawah permukaan terdorong lebih kuat, dan resultannya bekerja lebih rendah, di <b>pusat tekanan</b>. Menyeimbangkan momen terhadap garis permukaan memberikan</p>
      <div class="eq">${tex(String.raw`y_R = y_c + \frac{I_{xc}}{y_c A}`)}</div>
      <p>dengan <i>y</i> diukur sepanjang bidang permukaan dari permukaan bebas dan <i>I<sub>xc</sub></i> adalah momen kedua luas terhadap sumbu horizontal melalui titik beratnya (<i>bh</i>³/12 untuk persegi panjang).</p>
      ${rows(["bagian atas pintu ", 'y_c', 'y_R', "y_R − y_c "], [0, 0.5, 1.5, 3].map(d => [`${f(d, 1)} m ke bawah`, `${f(M.copYc(d), 2)} m`, `${f(M.copYR(d), 3)} m`, `${f((M.copYR(d) - M.copYc(d)) * 100, 1)} cm`]))}
      <p>Pintu air ${M.COP.h} m di permukaan memiliki pusat tekanan dua pertiga ke bawah. Turunkan pintu itu, dan tekanan di seluruh permukaannya menjadi makin seragam: jaraknya menutup, sebagai 1/<i>y<sub>c</sub></i>. Untuk pintu miring pada 3.1, <i>y<sub>R</sub></i> = ${f(M.gateYR(), 3)} m menyusuri kemiringan, ${f((M.gateYR() - M.gateYc()) * 100, 1)} cm di bawah titik beratnya.</p> `,
    cam: cam('cop', 3.4, { dy: 2.4, dx: -0.4, az: -22, el: 6 }), lit: 'gate2', look: {}, scene: 'cop',
    fig: "Pintu yang makin dalam ",
  },
  {
    kicker: '3.3', title: "Permukaan lengkung ", sub: "bagi gaya menjadi dua bagian ",
    body: `
      <p class="lede">Pada permukaan lengkung, panah tekanan menunjuk ke segala arah, jadi jumlahkan bagian demi bagian. Gambarlah benda bebas dari air yang menyentuh permukaan itu dan seimbangkan:</p>
      <ul>
        <li><b>Bagian horizontal</b> <i>F<sub>H</sub></i> sama dengan gaya pada proyeksi vertikal permukaan: persegi panjang datar ${R} m × ${M.ARC.b} m, ${kN(M.arcFH(), 2)}.</li>
        <li><b>Bagian vertikal</b> <i>F<sub>V</sub></i> sama dengan berat air di atas permukaan, sampai permukaan bebas: seperempat lingkaran air, γ(π<i>R</i>²/4)<i>b</i> = ${kN(M.arcFV(), 2)}.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_R = \sqrt{F_H^2 + F_V^2} = ${f(M.arcF() / 1000, 1)}\ \text{kN}, \qquad \tan\theta = \frac{F_V}{F_H} \Rightarrow \theta = ${f(M.arcAngle() * 180 / Math.PI, 1)}^\circ`)}</div>
      <p>Untuk pintu berbentuk lingkaran ada jalan pintas menuju tempat kerjanya: setiap panah tekanan menunjuk sepanjang jari-jari, sehingga resultannya melalui pusat lingkaran. Itulah sebabnya pintu lengkung (Tainter) pada bangunan pelimpah berputar pada engsel di pusatnya: dorongan air tidak menghasilkan momen terhadapnya.</p> `,
    cam: cam('curved', 3.6, { dy: 1.4, dx: -0.4, az: -18, el: 8 }), lit: 'comps', look: {}, scene: 'curved',
    fig: "Pintu seperempat lingkaran ",
  },
  {
    kicker: '3.4', title: "Gaya apung", sub: "Prinsip Archimedes",
    body: `
      <p class="lede">Setiap permukaan benda yang tenggelam didorong oleh tekanan, dan bagian bawah lebih dalam daripada bagian atas, sehingga dorongan totalnya ke atas. Besarnya tepat sama dengan berat fluida yang dipindahkan benda itu:</p>
      <div class="eq">${tex(String.raw`F_B = \gamma V_\text{displaced}`)}</div>
      <p>dan gaya itu bekerja melalui titik berat volume yang dipindahkan, yaitu <b>pusat apung</b>. (Bayangkan benda itu digantikan air: air itu akan mengapung di tempatnya, sehingga tekanan di sekitarnya harus menahan tepat beratnya.)</p>
      <p>Bola beton itu berdiameter ${f(M.BALL.r * 200, 0)} cm: ${f(M.ballV(), 4)} m³, beratnya ${f(M.ballW(), 0)} N. Saat tenggelam sepenuhnya, bola memindahkan ${f(M.ballV() * M.RHO_W, 1)} kg air, sehingga <i>F<sub>B</sub></i> = ${f(M.buoyF(2 * M.BALL.r), 0)} N dan kabel hanya menanggung ${f(M.tension(2 * M.BALL.r), 0)} N, ${f(M.tension(2 * M.BALL.r) / M.ballW() * 100, 0)}% dari beratnya.</p>
      <p>Saat tenggelam sebagian, volume yang dipindahkan adalah tembereng bola, π<i>s</i>²(3<i>r</i> − <i>s</i>)/3 untuk kedalaman <i>s</i>, dan gaya apung bertambah pelan, lalu cepat, lalu pelan lagi. Setelah tenggelam sepenuhnya, gaya itu berhenti bertambah: kedalaman tidak berpengaruh.</p> `,
    cam: cam('buoy', 2.6, { dy: 1.0, el: 8 }), lit: 'sphere', look: {}, scene: 'buoy',
    fig: "Bola diturunkan ke dalam air ",
  },
  {
    kicker: '3.5', title: "Kestabilan ", sub: "mengapa sebagian benda mengapung tegak ",
    body: `
      <p class="lede">Benda terapung seimbang bila beratnya, melalui pusat gravitasi G, dan gaya apung, melalui pusat apung B, sama besar dan berada pada satu garis vertikal. Apakah benda itu <i>stabil</i> bergantung pada apa yang terjadi saat ia miring.</p>
      <p>Miringkan kotak itu dan air yang dipindahkannya berubah bentuk: lebih banyak di sisi rendah, lebih sedikit di sisi tinggi, sehingga B bergerak ke sisi rendah. Garis gaya apung kini memotong garis tengah di <b>metasentrum</b> M. Jika M di atas G, berat dan gaya apung membentuk kopel yang memutar kotak kembali tegak.</p>
      <div class="eq">${tex(String.raw`\overline{GM} = \overline{KB} + \frac{I}{V} - \overline{KG}`)}</div>
      <p>dengan <i>I</i> adalah momen kedua luas garis air terhadap sumbu guling dan <i>V</i> volume yang dipindahkan. Untuk kotak ini, lebar ${M.BARGE.B} m terapung sedalam ${f(M.draft(), 1)} m: <i>BM</i> = <i>B</i>²/(12<i>d</i>) = ${f(M.BM(), 3)} m, <i>KB</i> = ${f(M.KB(), 2)} m, <i>KG</i> = ${f(M.KG(), 2)} m, sehingga <i>GM</i> = ${f(M.GM(), 3)} m: stabil.</p>
      <p>Garis air yang lebar membuat <i>I</i> besar: itulah sebabnya rakit sulit terbalik dan batang kayu mudah berguling.</p> `,
    cam: cam('stability', 2.6, { dy: 1.3, el: 4, az: -6 }), lit: 'barge', look: {}, scene: 'stability',
    fig: "Kotak terapung yang berguling ",
  },
  {
    kicker: '3.6', title: "Gerak benda tegar: percepatan ", sub: "permukaan bebas yang miring ",
    body: `
      <p class="lede">Statika fluida juga mencakup fluida yang bergerak tanpa tergeser: setiap partikel memiliki percepatan yang sama, seolah-olah membeku menjadi padat. Maka hukum kedua Newton untuk elemen fluida menggantikan keseimbangan hidrostatis:</p>
      <div class="eq">${tex(String.raw`\frac{\partial p}{\partial x} = -\rho a_x, \qquad \frac{\partial p}{\partial z} = -\rho(g + a_z)`)}</div>
      <p>Garis-garis tekanan konstan, termasuk permukaan bebas, miring sehingga tegak lurus terhadap gravitasi efektif <b>g</b> − <b>a</b>:</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{a_x}{g + a_z}`)}</div>
      <p>Pada <i>a<sub>x</sub></i> = ${M.CART.a} m/s² permukaan miring ${f(M.surfDeg(M.CART.a), 1)}°, dan dalam tangki ${M.CART.w} m air naik ${f(M.rearRise(M.CART.a) * 100, 1)} cm di dinding belakang. Sebesar itulah ruang kosong yang dibutuhkan truk tangki agar dapat mengerem tanpa tumpah.</p> `,
    cam: cam('accel', 2.4, { dy: 0.8, el: 8 }), lit: 'cart', look: {}, scene: 'accel',
    fig: "Tangki di atas kereta yang dipercepat ",
  },
  {
    kicker: '3.7', title: "Gerak benda tegar: rotasi ", sub: "permukaan bebas berbentuk paraboloid ",
    body: `
      <p class="lede">Putar kaleng berisi air dengan tetap dan, setelah dinding menyeret semuanya sampai kelajuan itu, air berputar sebagai benda padat: setiap partikel pada lingkaran, dipercepat menuju sumbu sebesar <i>rω</i>². Tekanan harus naik ke luar untuk menyediakannya, ∂<i>p</i>/∂<i>r</i> = ρ<i>rω</i>², dan permukaan bebas menjadi paraboloid:</p>
      <div class="eq">${tex(String.raw`z = z_0 + \frac{\omega^2 r^2}{2g}`)}</div>
      <p>Pada ${M.SPIN.w} rad/s (${f(M.rpm(M.SPIN.w), 0)} rpm) dalam kaleng berjari-jari ${f(M.SPIN.R * 100, 0)} cm, air di dinding berdiri ${f(M.paraRise(M.SPIN.w) * 100, 1)} cm di atas air di pusat. Paraboloid memuat tepat setengah volume silinder di sekitarnya, sehingga pusat turun setengah dari itu, ${f(M.paraRise(M.SPIN.w) * 50, 1)} cm, dan dinding naik setengah lainnya.</p>
      <p>Putar bak berisi kaca cair atau raksa dan permukaannya menjadi cermin parabola yang sempurna: teleskop cermin cair dibuat dengan cara ini.</p> `,
    cam: cam('spin', 2.0, { dy: 0.55, el: 22 }), lit: 'spin', look: {}, scene: 'spin',
    fig: "Kaleng air yang berputar ",
  },
];

export const PLATES = {
  wall: { text: "Dinding menanggung seluruh prisma tekanan. Momen lenturnya di dasar adalah F_R kali H/3, yang bertambah dengan pangkat tiga kedalaman. ", facts: s => { const h = M.wallLevel(ph('prism', s)); return [['depth', `${f(h, 2)} m`], ["F_R = γh²b/2 ", kN(M.wallF(h))], ["momen di dasar ", `${f(M.wallF(h) * h / 3 / 1000, 1)} kN·m`]]; } },
  prismP: { text: "Prisma tekanan: γh pada setiap kedalaman, digambar sebagai panah. Volumenya adalah gayanya; titik beratnya, sepertiga ke atas, adalah tempat gaya bekerja. ", facts: s => { const h = M.wallLevel(ph('prism', s)); return [["tekanan di dasar γh ", `${f(M.GAMMA * h / 1000, 1)} kPa`], ['F_R', kN(M.wallF(h))], ["bekerja pada kedalaman ", `${f(M.wallYR(h), 2)} m`]]; } },
  gate: { text: "Pintu air: tekanan tegak lurus padanya di mana-mana, bertambah menuruni kemiringan. Totalnya adalah tekanan di titik beratnya dikali luasnya. ", facts: s => { const q = M.gateAt(ph('plane', s)); return [['h_c', `${f(M.gateHc(q), 3)} m`], ['A', `${f(M.gateA(q), 2)} m²`], ['F_R', kN(M.gateF(q), 2)], ['y_R', `${f(M.gateYR(q), 3)} m menuruni lereng`]]; } },
  gate2: { text: "Titik berat (hitam) dan pusat tekanan (merah). Jarak di antara keduanya adalah I/(y_c A), mengecil saat pintu makin dalam. ", facts: s => { const d = M.copTop(ph('cop', s)); return [["kedalaman tepi atas ", `${f(d, 2)} m`], ['F_R', kN(M.copF(d), 2)], ['y_c', `${f(M.copYc(d), 3)} m`], ['y_R', `${f(M.copYR(d), 3)} m`]]; } },
  arc: { text: "Tekanan pada pintu, setiap panah sepanjang jari-jari. Semuanya menjumlah menjadi satu gaya melalui pusat lingkaran. ", facts: () => [['radius', `${R} m`], ['width', `${M.ARC.b} m`], ["tekanan di dasar ", `${f(M.GAMMA * R / 1000, 1)} kPa`]] },
  comps: { text: "F_H adalah gaya pada proyeksi vertikal; F_V adalah berat seperempat lingkaran air di atas pintu. Resultannya melalui pusat. ", facts: () => [["F_H = γ(R/2)(Rb) ", kN(M.arcFH(), 2)], ["F_V = γ(πR²/4)b ", kN(M.arcFV(), 2)], ['F_R', kN(M.arcF(), 2)], ["sudut di bawah horizontal ", `${f(M.arcAngle() * 180 / Math.PI, 1)}°`]] },
  sphere: { text: "Gaya pada bola: berat ke bawah, tegangan dan gaya apung ke atas. Keduanya seimbang pada setiap kedalaman, sehingga tegangan kabel adalah berat dikurangi gaya apung. ", facts: s => { const sk = M.sunk(ph('buoy', s)); return [['sunk', `${f(Math.min(Math.max(sk, 0), 2 * M.BALL.r) * 100, 1)} cm dari ${f(M.BALL.r * 200, 0)} `], ["V yang dipindahkan ", `${f(M.capV(sk) * 1000, 1)} L`], ['F_B', `${f(M.buoyF(sk), 0)} N`], ["T = W − F_B ", `${f(M.tension(sk), 0)} N`]]; } },
  barge: { text: "G tetap di dalam kotak; B bergerak ke sisi rendah saat kotak miring; garis gaya apung memotong garis tengah di M, di atas G, sehingga kopel menegakkan kotak kembali. ", facts: s => { const t = M.rollDeg(ph('stability', s)) * Math.PI / 180; return [['heel', `${f(t * 180 / Math.PI, 1)}°`], ['GM', `${f(M.GM(), 3)} m`], ["B bergeser ke samping ", `${f(M.bShift(t).y * 100, 1)} cm`], ["lengan pengembali GZ ", `${f(M.rightingArm(Math.abs(t)) * 100, 1)} cm`]]; } },
  cart: { text: "Permukaan bebas tegak lurus terhadap g − a, gravitasi yang dirasakan air dalam tangki yang dipercepat. ", facts: s => { const a = M.accelAt(ph('accel', s)); return [['a_x', `${f(a, 2)} m/s²`], ["tan θ = a/g ", f(M.slope(a), 3)], ['θ', `${f(M.surfDeg(a), 1)}°`], ["naik di belakang ", `${f(M.rearRise(a) * 100, 1)} cm`]]; } },
  spin: { text: "Setiap partikel bergerak pada lingkaran; tekanan yang naik ke luar menyediakan percepatan sentripetalnya, dan permukaan bebas mengikuti tekanan itu. ", facts: s => { const w = M.omegaAt(ph('spin', s)); return [['ω', `${f(w, 2)} rad/s`], ["dinding di atas pusat ", `${f(M.paraRise(w) * 100, 1)} cm`], ["kedalaman pusat ", `${f(M.surfaceAt(0, w) * 100, 1)} cm`], ["kedalaman dinding ", `${f(M.surfaceAt(M.SPIN.R, w) * 100, 1)} cm`]]; } },
};
