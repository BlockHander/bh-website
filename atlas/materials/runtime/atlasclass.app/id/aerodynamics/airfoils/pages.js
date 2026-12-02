// Chapter 2, page by page: airfoils and lift. What an airfoil is, the pressure round it, how it turns the air, where
// circulation comes from, the lift curve and the pitching moment. Every number from model.js (thin-airfoil theory and
// exact Joukowski flows).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';
import { chart, sample } from '../chart.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const d = a => a / M.DEG;
const cp = M.cpCurves();

export const PAGES = [
  {
    kicker: "Bab 2", title: "Airfoil dan gaya angkat", sub: "bentuk penampang sayap",
    body: `
      <p class="lede">Potong sayap dari depan ke belakang dan potongannya adalah <b>airfoil</b>: <b>tepi depan</b> yang membulat, <b>tepi belakang</b> yang tajam, dan bentuk di antaranya yang agak tebal dan agak melengkung.</p>
      <p><b>Garis chord</b> menghubungkan tepi depan dan tepi belakang; panjangnya adalah chord <i>c</i>. Tepat di tengah antara permukaan atas dan bawah terbentang <b>garis camber rata-rata</b>; seberapa jauh garis itu melengkung di atas chord disebut <b>camber</b>. <b>Sudut serang</b> α diukur dari angin relatif ke chord.</p>
      <p>NACA (pendahulu NASA) mengkatalogkan airfoil dengan angka. Pada seri empat angka, NACA ${M.NACA.name} berarti:</p>
      <table class="data">
        <tr><td>2</td><td>camber maksimum ${f(M.NACA.m * 100, 0)}% dari chord</td></tr>
        <tr><td>4</td><td>pada ${f(M.NACA.p * 100, 0)}% chord dari tepi depan</td></tr>
        <tr><td>12</td><td>ketebalan maksimum ${f(M.NACA.t * 100, 0)}% dari chord (di sini pada ${f(M.TMAX.x * 100, 0)}%)</td></tr>
      </table>
      <p>Penampang simetris (NACA 0012) tidak punya camber dan tidak menghasilkan gaya angkat pada α = 0. Camber membuat penampang dapat menghasilkan gaya angkat pada sudut nol: teori airfoil tipis menempatkan <b>sudut gaya angkat nol</b> airfoil 2412 pada α<sub>L0</sub> = ${f(d(M.AL0), 2)}°.</p>
      <p class="hintline">Penampang berada pada ${6}°. Klik untuk melihat angkanya.</p>`,
    cam: { target: at('naca', 0.0, 1.55), az: -4, el: 4, dist: 9.5 }, lit: 'naca', scene: 'naca', look: {},
    fig: "NACA 2412",
  },
  {
    kicker: '2.1', title: "Tekanan pada permukaan", sub: "dari mana gaya angkat berasal",
    body: `
      <p class="lede">Udara hanya dapat mendorong sayap dengan dua cara: dengan tekanan, tegak lurus permukaan, dan dengan gesekan, sepanjang permukaan. Untuk gaya angkat, tekanan hampir segalanya.</p>
      <p>Tekanan ditulis sebagai <b>koefisien tekanan</b>, perubahan dari tekanan aliran bebas dalam satuan tekanan dinamiknya:</p>
      <div class="eq">${tex(String.raw`C_p = \frac{p - p_\infty}{q_\infty} = 1 - \left(\frac{V}{V_\infty}\right)^2`)}</div>
      <p>(bentuk kedua adalah bentuk Bernoulli, untuk aliran kecepatan rendah). <i>C<sub>p</sub></i> = 1 di tempat udara berhenti; nilainya negatif di mana pun udara bergerak lebih cepat dari aliran bebas. Pada penampang ini di ${d(M.JOUK.alpha).toFixed(0)}°, udara berlari di sekitar hidung dan permukaan atas: <i>C<sub>p</sub></i> turun sampai ${f(M.CP_MIN, 2)}. Di bawah, udara diperlambat dan mendorong ke atas sedikit.</p>
      <p>Sebagian besar gaya angkat adalah <b>isapan</b> di atas. Jumlahkan <i>C<sub>p</sub></i> di sekeliling permukaan dan hasil bersihnya adalah koefisien gaya angkat ${f(M.liftFromPressure().cl, 3)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: -1, y1: 2.2, flipY: true, xlabel: 'x/c', ylabel: "−Cp (isapan ke atas)", label: "Koefisien tekanan sepanjang chord: puncak isapan besar di dekat hidung pada permukaan atas, tekanan positif kecil di bawah", h: 160, ylabels: ['2.2', '−1'],
        series: [{ pts: cp.up, tag: [0.35, -cp.up.find(p => p[0] > 0.35)[1] + 0.25, 'upper'] }, { pts: cp.lo, cls: 'trend', tag: [0.6, -cp.lo.find(p => p[0] > 0.6)[1] - 0.15, 'lower'] }] })}</div>
      <p class="hintline">Panah merah menarik ke luar (isapan); panah hitam mendorong ke dalam. Panjang panah adalah |<i>C<sub>p</sub></i>|.</p>`,
    cam: { target: at('pressure', -0.3, 1.8), az: -4, el: 6, dist: 13 }, lit: 'pressure', scene: 'pressure', look: {},
    fig: "Isapan di atas, tekanan di bawah",
  },
  {
    kicker: '2.2', title: "Membelokkan udara", sub: "aliran turun, dan sisi atas yang berlari lebih dulu",
    body: `
      <p class="lede">Perhatikan garis waktu merah: barisan gumpalan udara yang dilepas bersamaan jauh di depan sayap. Di sayap, barisan itu terpecah. Gumpalan di atas tidak hanya menyusul yang di bawah; mereka tiba di tepi belakang <b>lebih dulu</b>, dan tidak pernah bertemu lagi dengan tetangga lamanya.</p>
      <p>Jadi cerita populer bahwa udara di atas harus bertemu kembali dengan udara di bawah di tepi belakang dan karena itu harus lebih cepat, adalah keliru: tidak ada yang memaksa mereka bertemu. Udara lebih cepat di atas karena penampang membelokkan aliran, dan medan tekanan yang membelokkannya adalah medan yang sama yang mengangkat.</p>
      <p>Di belakang sayap, garis arus miring ke bawah: sayap memberi udara momentum ke bawah, yaitu <b>aliran turun</b> (downwash). Menurut hukum ketiga Newton, udara mendorong sayap ke atas. Gambaran tekanan dan gambaran momentum adalah gaya angkat yang sama, dihitung dengan dua cara.</p>`,
    cam: { target: at('turning', 0.3, 1.6), az: 0, el: 5, dist: 23 }, lit: 'turning', scene: 'turning', look: {},
    fig: "Garis waktu terpecah di sayap",
  },
  {
    kicker: '2.3', title: "Sirkulasi", sub: "teorema Kutta–Joukowski",
    body: `
      <p class="lede">Putar silinder dalam aliran dan ia menyeret udara bersamanya: aliran di satu sisi dipercepat, di sisi lain diperlambat. Selisih tekanan mendorongnya ke samping, yaitu <b>efek Magnus</b> yang membelokkan bola berputar.</p>
      <p>Besarnya pusaran adalah <b>sirkulasi</b> Γ, integral garis kecepatan di sekeliling lintasan tertutup mana pun yang mengelilingi benda. <b>Teorema Kutta–Joukowski</b> menyatakan gaya angkat per satuan bentang pada benda dua dimensi <i>mana pun</i> dalam aliran ideal hanya bergantung pada Γ:</p>
      <div class="eq">${tex(String.raw`L' = \rho_\infty V_\infty \Gamma, \qquad \Gamma = \oint \mathbf V \cdot d\mathbf s`)}</div>
      <p>Penampang sayap menghasilkan gaya angkat karena aliran di sekitarnya membawa sirkulasi. Contoh nyata: chord ${M.KJ.c} m pada ${M.KJ.V} m/s di permukaan laut dengan <i>c<sub>l</sub></i> = ${M.KJ.cl} menghasilkan <i>L</i>′ = <i>q</i><sub>∞</sub><i>c c<sub>l</sub></i> = ${f(M.KJ.L, 0)} N per meter bentang, sehingga Γ = ${f(M.KJ.gamma, 0)} m²/s.</p>
      <p>Teori ideal yang sama meramalkan <b>tidak ada gaya hambat</b> sama sekali (paradoks d’Alembert): gaya hambat memerlukan viskositas, Bab 3.</p>
      <p class="hintline">Kedua titik merah adalah tempat udara berhenti pada silinder; putaran menarik keduanya ke bawah.</p>`,
    cam: { target: at('cylinder', 0, 1.8), az: -4, el: 6, dist: 17 }, lit: 'cylinder', scene: 'cylinder', look: {},
    fig: "Silinder berputar dalam aliran",
  },
  {
    kicker: '2.4', title: "Kondisi Kutta", sub: "bagaimana sayap memilih sirkulasinya",
    body: `
      <p class="lede">Aliran ideal membolehkan penampang memiliki sirkulasi berapa pun. Tanpa sirkulasi (kiri), udara yang datang di sisi bawah melingkar di tepi belakang yang tajam ke titik stagnasi di atas. Belokan itu memerlukan kecepatan tak hingga, dan udara nyata, yang sedikit kental, tidak mampu melakukannya.</p>
      <p>Sebaliknya, aliran menyesuaikan diri sehingga meninggalkan tepi belakang yang tajam dengan mulus dari kedua permukaan. Itulah <b>kondisi Kutta</b>, dan kondisi ini menentukan Γ:</p>
      <div class="eq">${tex(String.raw`\text{flow leaves the trailing edge smoothly} \;\Rightarrow\; \Gamma \;\Rightarrow\; c_l`)}</div>
      <p>Untuk penampang ini pada ${d(M.JOUK.alpha).toFixed(0)}° nilainya <i>c<sub>l</sub></i> = ${f(M.J.cl, 3)}. Ketika sayap mulai bergerak, aliran sesaat memang melingkar di tepi itu, melepaskan <b>pusaran awal</b> yang terbawa ke hilir, dan meninggalkan sirkulasi yang sama besar dan berlawanan arah terikat pada sayap.</p>
      <p class="hintline">Kiri: Γ = 0, tanpa gaya angkat. Kanan: sirkulasi Kutta. Titik merah: titik stagnasi.</p>`,
    cam: { target: at('kutta', 0, 1.9), az: 0, el: 5, dist: 18 }, lit: 'kutta', scene: 'kutta', look: {},
    fig: "Tanpa dan dengan kondisi Kutta",
  },
  {
    kicker: '2.5', title: "Kurva gaya angkat", sub: "koefisien gaya angkat terhadap sudut serang",
    body: `
      <p class="lede">Gaya angkat per satuan bentang ditulis sebagai koefisien dikali tekanan dinamik dan chord:</p>
      <div class="eq">${tex(String.raw`L' = q_\infty\, c\, c_l, \qquad c_l = 2\pi(\alpha - \alpha_{L0})`)}</div>
      <p><b>Teori airfoil tipis</b> memberikan garis lurus itu: kemiringan 2π per radian, ${f(2 * Math.PI * M.DEG, 3)} per derajat, untuk setiap penampang tipis, dengan pergeseran yang ditentukan oleh cambernya. Untuk 2412, <i>c<sub>l</sub></i> = ${f(M.clThin(0), 3)} pada α = 0 dan ${f(M.clThin(5 * M.DEG), 3)} pada 5°.</p>
      <p>Penampang nyata mengikuti garis itu sampai, pada sudut tinggi, udara tidak lagi dapat mengikuti permukaan atas dan terlepas darinya: <b>stall</b>. Gaya angkat berhenti naik lalu turun, dan gaya hambat melonjak. Airfoil umum mengalami stall sekitar 12° sampai 18°, pada <i>c<sub>l</sub></i> sekitar 1.2 sampai 1.8, bergantung pada bentuk dan bilangan Reynolds.</p>
      <p class="hintline">Kurva tebal bersifat ilustrasi: garis teori sampai ${d(M.LIFT.a1).toFixed(0)}°, membulat ke <i>c</i><sub><i>l</i>,max</sub> = ${f(M.CL_MAX, 2)} pada ${d(M.LIFT.aS).toFixed(0)}°, lalu stall.</p>`,
    cam: { target: at('liftcurve', 0.8, 1.9), az: -4, el: 4, dist: 27 }, lit: 'liftcurve', scene: 'liftcurve', look: {},
    fig: "Gaya angkat terhadap sudut serang",
  },
  {
    kicker: '2.6', title: "Momen dan pusat tekanan", sub: "tempat gaya angkat bekerja",
    body: `
      <p class="lede">Tekanan juga memuntir penampang. Di mana panah gaya angkat harus digambar? Di mana saja, asal disertai momen; pilihan yang menyederhanakan adalah titik yang momennya tidak berubah terhadap α, yaitu <b>pusat aerodinamika</b>. Teori airfoil tipis menempatkannya di <b>seperempat chord</b>:</p>
      <div class="eq">${tex(String.raw`c_{m,c/4} = \frac{\pi}{4}(A_2 - A_1) = \text{const}`)}</div>
      <p>Untuk 2412, teori memberi ${f(M.CM4, 3)}: puntiran kecil yang menurunkan hidung, pada setiap sudut. (Penampang simetris tidak memilikinya.)</p>
      <p>Titik tempat gaya angkat saja memberi momen yang benar, yaitu <b>pusat tekanan</b>, justru bergerak:</p>
      <div class="eq">${tex(String.raw`\frac{x_{cp}}{c} = \frac14 - \frac{c_{m,c/4}}{c_l}`)}</div>
      <p>Pada 2° letaknya di ${f(M.xcp(2 * M.DEG), 3)}<i>c</i>; pada 8°, ${f(M.xcp(8 * M.DEG), 3)}<i>c</i>. Ia maju ketika gaya angkat bertambah dan jauh ke belakang ketika gaya angkat turun ke nol. Itulah sebabnya perancang memakai pusat aerodinamika.</p>`,
    cam: { target: at('moment', -0.6, 1.7), az: -4, el: 5, dist: 12 }, lit: 'moment', scene: 'moment', look: {},
    fig: "Gaya angkat di c/4, dan pusat tekanan yang bergerak",
  },
];

export const PLATES = {
  naca: { text: `Garis luar NACA 2412 dibangun dari garis cambernya dan bentuk ketebalan standar yang diletakkan tegak lurus padanya. Teori airfoil tipis hanya memerlukan garis camber untuk memberi sudut gaya angkat nol dan momennya.`,
    facts: () => [["camber maksimum", `${f(M.NACA.m * 100, 0)}% c pada ${f(M.NACA.p * 100, 0)}% c`], ["ketebalan maksimum", `${f(M.TMAX.t * 100, 1)}% c pada ${f(M.TMAX.x * 100, 0)}% c`], ["sudut gaya angkat nol α_L0", `${f(d(M.AL0), 2)}°`], ["c_m terhadap c/4", f(M.CM4, 3)]] },
  pressure: { text: `Setiap panah adalah koefisien tekanan di satu titik, tegak lurus permukaan. Penjumlahannya, diuraikan tegak lurus angin, memberi gaya angkat; searah angin, semuanya saling meniadakan dalam aliran ideal, sehingga tidak ada gaya hambat.`,
    facts: () => { const r = M.liftFromPressure(); return [["sudut serang", `${d(M.JOUK.alpha).toFixed(0)}°`], ["puncak isapan C_p", f(M.CP_MIN, 2)], ["c_l dari tekanan", f(r.cl, 4)], ["c_l dari 2Γ/(V∞c)", f(M.J.cl, 4)], ["c_d dari tekanan", f(Math.abs(r.cd), 4)]]; } },
  turning: { text: `Gumpalan merah dilepas dalam barisan vertikal. Di atas mereka berlari lebih dulu, di bawah tertinggal, dan di belakang penampang garis arus condong ke bawah: aliran turun yang membawa momentum yang diberikan sayap kepada udara.`,
    facts: () => [["sudut serang", `${d(M.JOUK.alpha).toFixed(0)}°`], ['c_l', f(M.J.cl, 3)], ["apakah gumpalan atas dan bawah bertemu lagi?", 'no']] },
  cylinder: { text: `Putaran membawa udara mengelilingi silinder: lebih cepat di atas, lebih lambat di bawah, sehingga tekanan di atas lebih rendah. Titik stagnasi bergeser turun di sepanjang silinder. Gaya angkatnya ρVΓ dan tegak lurus angin (90°), mengarah ke sisi tempat putaran searah aliran.`,
    facts: () => [["Γ / (V R)", f(M.CYL.gamma / M.CYL.R, 2)], ["titik stagnasi", `${f(Math.asin(M.CYL_SIN) / M.DEG, 1)}° di bawah sumbu`], ["koefisien gaya angkat pada diameter", f(M.CYL_CL, 2)]] },
  kutta: { text: `Di kiri, dengan Γ = 0, titik stagnasi berada di permukaan atas dekat tepi belakang, dan aliran dari bawah membelok mengitari tepi tajam untuk mencapainya. Di kanan, sirkulasi telah memindahkan titik itu ke tepi belakang itu sendiri.`,
    facts: () => [["kiri: Γ", "0, jadi c_l = 0"], ["kanan: Γ / (V∞ R)", f(M.J.gamma / M.J.R, 3)], ["kanan: c_l", f(M.J.cl, 3)]] },
  liftcurve: { text: `Garis teori putus-putus naik 2π per radian tanpa batas; kurva penampang nyata membulat lalu turun saat stall, ketika aliran terpisah dari permukaan atas.`,
    facts: s => { const a = M.liftA(s.c); return [['α', `${f(d(a), 1)}°`], ["c_l airfoil tipis", f(M.clThin(a), 3)], ["c_l ilustrasi", f(M.clModel(a), 3)], ['c_l,max', `${f(M.CL_MAX, 2)} pada ${d(M.LIFT.aS).toFixed(0)}°`]]; } },
  moment: { text: `Panah hitam adalah gaya angkat yang diletakkan di seperempat chord, dengan momen penurun hidungnya yang tetap; panah merah adalah gaya angkat yang sama diletakkan sendirian di pusat tekanan, yang memberi momen yang sama dengan sendirinya.`,
    facts: s => { const a = M.momA(s.c); return [['α', `${f(d(a), 1)}°`], ['c_l', f(M.clThin(a), 3)], ['c_m,c/4', f(M.CM4, 4)], ["x_cp / c", f(M.xcp(a), 3)]]; } },
};
