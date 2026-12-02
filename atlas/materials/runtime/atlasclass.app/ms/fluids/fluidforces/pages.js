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
    kicker: "Bab 3", title: "Daya pada permukaan dan keapungan", sub: "menjumlahkan tekanan",
    body: `
      <p class="lede">Bab 2 memberikan tekanan pada setiap titik dalam air yang tenang. Jurutera yang mereka bentuk empangan, pintu air atau badan kapal memerlukan jumlahnya: satu daya, berapa besar, dan di mana ia bertindak.</p>
      <p>Pada dinding menegak selebar ${M.WALL.b} m yang menahan air sedalam ${M.WALL.H} m, tekanan bertambah daripada sifar pada permukaan kepada γ<i>H</i> = ${f(M.GAMMA * M.WALL.H / 1000, 1)} kPa di dasar. Apabila dilukis sebagai anak panah, ia membentuk segi tiga: <b>prisma tekanan</b>. Isi padunya ialah daya itu, dan daya itu bertindak melalui sentroidnya:</p>
      <div class="eq">${tex(String.raw`F_R = \tfrac12(\gamma H)(H)(b) = ${f(M.wallF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>Sentroid segi tiga berada satu pertiga ke atas dari hujungnya yang lebar, jadi <i>F<sub>R</sub></i> bertindak ${f(M.WALL.H / 3, 0)} m di atas dasar, ${f(M.wallYR(M.WALL.H), 0)} m di bawah permukaan. Daya bertambah dengan <i>kuasa dua</i> kedalaman: air digandakan, daya empat kali ganda, itulah sebabnya empangan paling tebal di bahagian dasar.</p>
      <p>Atmosfera ditinggalkan kerana ia menolak kedua-dua sisi dinding dan saling membatalkan: semua tekanan dalam bab ini ialah tekanan tolok.</p>`,
    cam: cam('prism', 3.4, { dy: 1.4, dx: -0.6, az: -28, el: 12 }), lit: 'prismP', look: {}, scene: 'prism',
    fig: "Dinding dan prisma tekanannya",
  },
  {
    kicker: '3.1', title: "Daya pada permukaan satah", sub: "F = γ h_c A",
    body: `
      <p class="lede">Untuk sebarang permukaan rata, pada sebarang sudut, jumlahkan <i>p dA</i> = γ<i>h dA</i> merentasinya. Kamiran <i>h dA</i> ialah luas darab kedalaman sentroidnya, jadi jawapannya mudah:</p>
      <div class="eq">${tex(String.raw`F_R = \gamma\,h_c\,A`)}</div>
      <p>Magnitudnya ialah tekanan pada sentroid darab luas, apa pun bentuk atau condongnya. Arahnya normal kepada permukaan.</p>
      <p>Pintu air itu ${Q.L} m kali ${Q.b} m dalam dinding yang condong pada ${Q.theta}°, tepi atasnya ${Q.y1} m ke bawah cerun. Sentroidnya ${f(M.gateYc(), 2)} m ke bawah cerun, jadi</p>
      <div class="eq">${tex(String.raw`h_c = ${f(M.gateYc(), 2)}\sin ${Q.theta}^\circ = ${f(M.gateHc(), 3)}\ \text{m}, \qquad F_R = ${big(M.GAMMA)}(${f(M.gateHc(), 3)})(${f(M.gateA(), 1)}) = ${f(M.gateF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>Apabila paras air naik dan turun, <i>h<sub>c</sub></i> mengikutinya satu demi satu, begitu juga daya itu.</p>`,
    cam: cam('plane', 3.2, { dy: 1.7, dx: -1.2, az: -26, el: 12 }), lit: 'gate', look: {}, scene: 'plane',
    fig: "Pintu air condong",
  },
  {
    kicker: '3.2', title: "Pusat tekanan", sub: "di mana daya bertindak",
    body: `
      <p class="lede">Daya itu tidak berada pada sentroid. Tekanan bertambah dengan kedalaman, jadi bahagian bawah permukaan ditolak lebih kuat, dan paduan bertindak lebih rendah, pada <b>pusat tekanan</b>. Mengimbangi momen tentang garis permukaan memberikan</p>
      <div class="eq">${tex(String.raw`y_R = y_c + \frac{I_{xc}}{y_c A}`)}</div>
      <p>dengan <i>y</i> diukur sepanjang satah permukaan dari permukaan bebas dan <i>I<sub>xc</sub></i> ialah momen kedua luas itu tentang paksi mengufuk melalui sentroidnya (<i>bh</i>³/12 bagi segi empat tepat).</p>
      ${rows(["atas pintu air", 'y_c', 'y_R', "y_R − y_c"], [0, 0.5, 1.5, 3].map(d => [`${f(d, 1)} m ke bawah`, `${f(M.copYc(d), 2)} m`, `${f(M.copYR(d), 3)} m`, `${f((M.copYR(d) - M.copYc(d)) * 100, 1)} cm`]))}
      <p>Pintu air ${M.COP.h} m pada permukaan mempunyai pusat tekanan dua pertiga ke bawah. Rendahkannya, dan tekanan merentasinya menjadi lebih seragam: jurang itu menutup, sebagai 1/<i>y<sub>c</sub></i>. Bagi pintu air condong dalam 3.1, <i>y<sub>R</sub></i> = ${f(M.gateYR(), 3)} m ke bawah cerun, ${f((M.gateYR() - M.gateYc()) * 100, 1)} cm di bawah sentroidnya.</p>`,
    cam: cam('cop', 3.4, { dy: 2.4, dx: -0.4, az: -22, el: 6 }), lit: 'gate2', look: {}, scene: 'cop',
    fig: "Pintu air yang semakin dalam",
  },
  {
    kicker: '3.3', title: "Permukaan melengkung", sub: "pecahkan daya kepada dua bahagian",
    body: `
      <p class="lede">Pada permukaan melengkung anak panah tekanan menuju ke segala arah, jadi jumlahkannya mengikut bahagian. Lukis jasad bebas bagi air yang menyentuh permukaan dan imbangkannya:</p>
      <ul>
        <li><b>Bahagian mengufuk</b> <i>F<sub>H</sub></i> sama dengan daya pada unjuran menegak permukaan: segi empat tepat rata ${R} m × ${M.ARC.b} m, ${kN(M.arcFH(), 2)}.</li>
        <li><b>Bahagian menegak</b> <i>F<sub>V</sub></i> sama dengan berat air di atas permukaan, hingga permukaan bebas: suku bulatan air, γ(π<i>R</i>²/4)<i>b</i> = ${kN(M.arcFV(), 2)}.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_R = \sqrt{F_H^2 + F_V^2} = ${f(M.arcF() / 1000, 1)}\ \text{kN}, \qquad \tan\theta = \frac{F_V}{F_H} \Rightarrow \theta = ${f(M.arcAngle() * 180 / Math.PI, 1)}^\circ`)}</div>
      <p>Bagi pintu air bulat ada jalan pintas untuk mencari tempat ia bertindak: setiap anak panah tekanan menuju sepanjang jejari, jadi paduannya melalui pusat bulatan. Itulah sebabnya pintu air melengkung (Tainter) pada limpahan berputar pada pin di pusatnya: tolakan air tidak menghasilkan momen tentangnya.</p>`,
    cam: cam('curved', 3.6, { dy: 1.4, dx: -0.4, az: -18, el: 8 }), lit: 'comps', look: {}, scene: 'curved',
    fig: "Pintu air suku bulatan",
  },
  {
    kicker: '3.4', title: "Keapungan", sub: "Prinsip Archimedes",
    body: `
      <p class="lede">Setiap permukaan jasad yang tenggelam ditolak oleh tekanan, dan dasarnya lebih dalam daripada bahagian atas, jadi jumlah tolakan menuju ke atas. Saiznya tepat sama dengan berat bendalir yang disesarkan oleh jasad itu:</p>
      <div class="eq">${tex(String.raw`F_B = \gamma V_\text{displaced}`)}</div>
      <p>dan ia bertindak melalui sentroid isi padu yang disesarkan, iaitu <b>pusat keapungan</b>. (Bayangkan jasad itu digantikan dengan air: air itu akan terapung di tempatnya, jadi tekanan sekeliling mesti menahan beratnya dengan tepat.)</p>
      <p>Bola konkrit itu ${f(M.BALL.r * 200, 0)} cm lebar: ${f(M.ballV(), 4)} m³, beratnya ${f(M.ballW(), 0)} N. Apabila tenggelam sepenuhnya, ia menyesarkan ${f(M.ballV() * M.RHO_W, 1)} kg air, jadi <i>F<sub>B</sub></i> = ${f(M.buoyF(2 * M.BALL.r), 0)} N dan kabel hanya menanggung ${f(M.tension(2 * M.BALL.r), 0)} N, ${f(M.tension(2 * M.BALL.r) / M.ballW() * 100, 0)}% daripada beratnya.</p>
      <p>Apabila sebahagian tenggelam, isi padu yang disesarkan ialah tembereng sfera, π<i>s</i>²(3<i>r</i> − <i>s</i>)/3 untuk kedalaman <i>s</i>, dan daya apungan bertambah perlahan, kemudian cepat, kemudian perlahan semula. Setelah tenggelam sepenuhnya, ia berhenti bertambah: kedalaman tidak penting.</p>`,
    cam: cam('buoy', 2.6, { dy: 1.0, el: 8 }), lit: 'sphere', look: {}, scene: 'buoy',
    fig: "Bola diturunkan ke dalam air",
  },
  {
    kicker: '3.5', title: "Kestabilan", sub: "mengapa sesetengah benda terapung tegak",
    body: `
      <p class="lede">Jasad terapung berada dalam keseimbangan apabila beratnya, melalui pusat graviti G, dan daya apungan, melalui pusat keapungan B, sama besar dan dalam satu garis menegak. Sama ada ia <i>stabil</i> bergantung pada apa yang berlaku apabila ia condong.</p>
      <p>Condongkan kotak itu dan air yang disesarkannya berubah bentuk: lebih banyak di sisi rendah, kurang di sisi tinggi, jadi B bergerak ke arah sisi rendah. Garis daya apungan kini merentasi garis tengah pada <b>metasentrum</b> M. Jika M berada di atas G, berat dan apungan membentuk gandingan yang menggolekkan kotak itu kembali tegak.</p>
      <div class="eq">${tex(String.raw`\overline{GM} = \overline{KB} + \frac{I}{V} - \overline{KG}`)}</div>
      <p>dengan <i>I</i> ialah momen kedua luas garis air tentang paksi golek dan <i>V</i> isi padu yang disesarkan. Bagi kotak ini, selebar ${M.BARGE.B} m dan terapung sedalam ${f(M.draft(), 1)} m: <i>BM</i> = <i>B</i>²/(12<i>d</i>) = ${f(M.BM(), 3)} m, <i>KB</i> = ${f(M.KB(), 2)} m, <i>KG</i> = ${f(M.KG(), 2)} m, jadi <i>GM</i> = ${f(M.GM(), 3)} m: stabil.</p>
      <p>Garis air yang lebar menjadikan <i>I</i> besar: itulah sebabnya rakit sukar terbalik dan kayu balak mudah bergolek.</p>`,
    cam: cam('stability', 2.6, { dy: 1.3, el: 4, az: -6 }), lit: 'barge', look: {}, scene: 'stability',
    fig: "Kotak terapung, bergolek",
  },
  {
    kicker: '3.6', title: "Gerakan jasad tegar: pecutan", sub: "permukaan bebas yang condong",
    body: `
      <p class="lede">Statik bendalir juga merangkumi bendalir yang bergerak tanpa ricihan: setiap zarah dengan pecutan yang sama, seolah-olah beku menjadi pepejal. Maka hukum kedua Newton untuk unsur bendalir menggantikan imbangan hidrostatik:</p>
      <div class="eq">${tex(String.raw`\frac{\partial p}{\partial x} = -\rho a_x, \qquad \frac{\partial p}{\partial z} = -\rho(g + a_z)`)}</div>
      <p>Garis tekanan malar, termasuk permukaan bebas, condong sehingga serenjang dengan graviti berkesan <b>g</b> − <b>a</b>:</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{a_x}{g + a_z}`)}</div>
      <p>Pada <i>a<sub>x</sub></i> = ${M.CART.a} m/s² permukaan condong ${f(M.surfDeg(M.CART.a), 1)}°, dan dalam tangki ${M.CART.w} m air naik ${f(M.rearRise(M.CART.a) * 100, 1)} cm pada dinding belakang. Itulah ruang bebas yang diperlukan oleh lori tangki untuk membrek tanpa tumpah.</p>`,
    cam: cam('accel', 2.4, { dy: 0.8, el: 8 }), lit: 'cart', look: {}, scene: 'accel',
    fig: "Tangki pada troli yang memecut",
  },
  {
    kicker: '3.7', title: "Gerakan jasad tegar: putaran", sub: "permukaan bebas paraboloid",
    body: `
      <p class="lede">Putarkan tin air dengan stabil dan, setelah dinding menyeret semuanya mencapai laju yang sama, ia berputar sebagai pepejal: setiap zarah pada bulatan, memecut ke arah paksi pada <i>rω</i>². Tekanan mesti bertambah ke luar untuk membekalkannya, ∂<i>p</i>/∂<i>r</i> = ρ<i>rω</i>², dan permukaan bebas menjadi paraboloid:</p>
      <div class="eq">${tex(String.raw`z = z_0 + \frac{\omega^2 r^2}{2g}`)}</div>
      <p>Pada ${M.SPIN.w} rad/s (${f(M.rpm(M.SPIN.w), 0)} rpm) dalam tin berjejari ${f(M.SPIN.R * 100, 0)} cm, air di dinding berdiri ${f(M.paraRise(M.SPIN.w) * 100, 1)} cm di atas air di tengah. Paraboloid memuatkan tepat separuh isi padu silinder di sekelilingnya, jadi bahagian tengah turun separuh daripada itu, ${f(M.paraRise(M.SPIN.w) * 50, 1)} cm, dan dinding naik separuh yang lain.</p>
      <p>Putarkan tab kaca cair atau merkuri dan permukaannya ialah cermin parabola yang sempurna: teleskop cermin cecair dibuat dengan cara ini.</p>`,
    cam: cam('spin', 2.0, { dy: 0.55, el: 22 }), lit: 'spin', look: {}, scene: 'spin',
    fig: "Tin air yang berputar",
  },
];

export const PLATES = {
  wall: { text: "Dinding menanggung seluruh prisma tekanan. Momen lenturnya di dasar ialah F_R darab H/3, yang bertambah dengan kuasa tiga kedalaman.", facts: s => { const h = M.wallLevel(ph('prism', s)); return [['depth', `${f(h, 2)} m`], ["F_R = γh²b/2", kN(M.wallF(h))], ["momen di dasar", `${f(M.wallF(h) * h / 3 / 1000, 1)} kN·m`]]; } },
  prismP: { text: "Prisma tekanan: γh pada setiap kedalaman, dilukis sebagai anak panah. Isi padunya ialah daya; sentroidnya, satu pertiga ke atas, ialah tempat ia bertindak.", facts: s => { const h = M.wallLevel(ph('prism', s)); return [["tekanan dasar γh", `${f(M.GAMMA * h / 1000, 1)} kPa`], ['F_R', kN(M.wallF(h))], ["bertindak pada kedalaman", `${f(M.wallYR(h), 2)} m`]]; } },
  gate: { text: "Pintu air: tekanan normal kepadanya di mana-mana, bertambah ke bawah cerun. Jumlahnya ialah tekanan pada sentroidnya darab luasnya.", facts: s => { const q = M.gateAt(ph('plane', s)); return [['h_c', `${f(M.gateHc(q), 3)} m`], ['A', `${f(M.gateA(q), 2)} m²`], ['F_R', kN(M.gateF(q), 2)], ['y_R', `${f(M.gateYR(q), 3)} m menuruni cerun`]]; } },
  gate2: { text: "Sentroid (dakwat) dan pusat tekanan (merah). Jurang di antara keduanya ialah I/(y_c A), mengecil apabila pintu air semakin dalam.", facts: s => { const d = M.copTop(ph('cop', s)); return [["kedalaman tepi atas", `${f(d, 2)} m`], ['F_R', kN(M.copF(d), 2)], ['y_c', `${f(M.copYc(d), 3)} m`], ['y_R', `${f(M.copYR(d), 3)} m`]]; } },
  arc: { text: "Tekanan pada pintu air, setiap anak panah sepanjang jejari. Ia bergabung menjadi satu daya melalui pusat bulatan.", facts: () => [['radius', `${R} m`], ['width', `${M.ARC.b} m`], ["tekanan di dasar", `${f(M.GAMMA * R / 1000, 1)} kPa`]] },
  comps: { text: "F_H ialah daya pada unjuran menegak; F_V ialah berat suku bulatan air di atas pintu air. Paduannya melalui pusat.", facts: () => [["F_H = γ(R/2)(Rb)", kN(M.arcFH(), 2)], ["F_V = γ(πR²/4)b", kN(M.arcFV(), 2)], ['F_R', kN(M.arcF(), 2)], ["sudut di bawah garis mengufuk", `${f(M.arcAngle() * 180 / Math.PI, 1)}°`]] },
  sphere: { text: "Daya pada bola: berat ke bawah, tegangan dan apungan ke atas. Ia seimbang pada setiap kedalaman, jadi tegangan kabel ialah berat tolak daya apungan.", facts: s => { const sk = M.sunk(ph('buoy', s)); return [['sunk', `${f(Math.min(Math.max(sk, 0), 2 * M.BALL.r) * 100, 1)} cm daripada ${f(M.BALL.r * 200, 0)}`], ["V disesarkan", `${f(M.capV(sk) * 1000, 1)} L`], ['F_B', `${f(M.buoyF(sk), 0)} N`], ["T = W − F_B", `${f(M.tension(sk), 0)} N`]]; } },
  barge: { text: "G kekal di dalam kotak; B bergerak ke sisi rendah apabila ia condong; garis daya apungan merentasi garis tengah pada M, di atas G, jadi gandingan itu menegakkan kotak.", facts: s => { const t = M.rollDeg(ph('stability', s)) * Math.PI / 180; return [['heel', `${f(t * 180 / Math.PI, 1)}°`], ['GM', `${f(M.GM(), 3)} m`], ["B bergerak ke sisi", `${f(M.bShift(t).y * 100, 1)} cm`], ["lengan penegak GZ", `${f(M.rightingArm(Math.abs(t)) * 100, 1)} cm`]]; } },
  cart: { text: "Permukaan bebas serenjang dengan g − a, graviti yang dirasai air dalam tangki yang memecut.", facts: s => { const a = M.accelAt(ph('accel', s)); return [['a_x', `${f(a, 2)} m/s²`], ["tan θ = a/g", f(M.slope(a), 3)], ['θ', `${f(M.surfDeg(a), 1)}°`], ["naik di belakang", `${f(M.rearRise(a) * 100, 1)} cm`]]; } },
  spin: { text: "Setiap zarah bergerak pada bulatan; tekanan yang bertambah ke luar membekalkan pecutan memusatnya, dan permukaan bebas mengikut tekanan.", facts: s => { const w = M.omegaAt(ph('spin', s)); return [['ω', `${f(w, 2)} rad/s`], ["dinding di atas tengah", `${f(M.paraRise(w) * 100, 1)} cm`], ["kedalaman tengah", `${f(M.surfaceAt(0, w) * 100, 1)} cm`], ["kedalaman dinding", `${f(M.surfaceAt(M.SPIN.R, w) * 100, 1)} cm`]]; } },
};
