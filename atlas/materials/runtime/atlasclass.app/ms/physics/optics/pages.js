// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const g = x => +x.toFixed(2) + '';                                                  // 22.5, 10, 6.67
const CV = M.CONCAVE, CX = M.CONVEX, CL = M.CONV, DL = M.DIV, S = M.SNELL;
const si = (O, so) => M.imageAt(O.f, so), mg = (O, so) => Math.abs(si(O, so) / so);
// where a board's middle sits, for the camera
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
// the cases as the object slides: s_o, s_i, |M| and what kind of image
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th>|<i>M</i>|</th><th>imej</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so))}</td><td>${mg(O, so).toFixed(2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
// the worked mirror / lens equation for object distance so
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so))}\ \text{cm} \\ |M| &= \left|\frac{s_i}{s_o}\right| = \frac{${f(Math.abs(si(O, so)))}}{${g(so)}} = ${mg(O, so).toFixed(2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Bab 17", title: "Optik geometri", sub: "cermin, pembiasan dan kanta",
    body: `
      <p class="lede">Cahaya daripada setiap titik pada objek merebak dalam garis lurus. Cermin atau kanta membengkokkan garis itu supaya cahaya daripada setiap titik bertemu semula, atau kelihatan begitu: tempat pertemuan itu ialah imej.</p>
      <p>Dalam rajah, anak panah merah menggelongsor di sepanjang paksi kanta menumpu. Tiga sinar daripada hujungnya merentasi kanta dan bertemu di sebelah jauh, tempat imej biru berdiri terbalik. Gerakkan objek masuk melepasi titik fokus dan sinar tidak lagi bertemu; apabila dikesan ke belakang, ia kelihatan datang daripada imej tegak di sebelah objek itu sendiri.</p>
      <p>Bab ini menganggap cahaya sebagai sinar: bagaimana ia memantul, bagaimana ia membengkok apabila merentasi dari satu bahan ke bahan lain, dan bagaimana cermin dan kanta menggunakan kedua-duanya untuk membentuk imej, yang dicari dengan gambar rajah sinar dan satu persamaan.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 48 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "Kanta membentuk imej",
  },
  {
    kicker: '17.1', title: "Pantulan", sub: "sudut masuk sama dengan sudut keluar",
    body: `
      <p class="lede">Cahaya bergerak keluar daripada sumber sebagai gelombang. <b>Sinar</b> ialah garis yang dilukis mengikut arah gelombang bergerak, berserenjang dengan muka gelombangnya. Alur laser hampir menyamai satu sinar.</p>
      <p>Sinar menerangkan cahaya dengan baik apabila bukaan dan objek yang ditemuinya jauh lebih besar daripada panjang gelombangnya. Ia gagal apabila cahaya membelok di sekeliling tepi atau bertindih dengan dirinya (pembelauan dan interferens); itu memerlukan gambaran gelombang.</p>
      <p>Apabila cahaya memantul daripada permukaan, sudut diukur daripada <b>garis normal</b>, garis yang berserenjang dengan permukaan di tempat sinar menghentam. <b>Hukum pantulan</b>:</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>Sinar tuju, garis normal dan sinar pantulan semuanya terletak pada satu satah. Sinar yang menghentam ${f(M.REFL_EX, 0)}° daripada garis normal meninggalkannya ${f(M.REFL_EX, 0)}° daripada garis itu di sebelah lagi, jadi sinar itu berpusing melalui ${f(180 - 2 * M.REFL_EX, 0)}° antara masuk dan keluar.</p>
      <p>Permukaan licin, seperti cermin atau air tenang, mempunyai garis normal yang sama di mana-mana, jadi alur selari keluar masih selari: <b>pantulan spekular</b>, yang membentuk imej. Permukaan kasar, seperti kertas, mempunyai garis normal yang berbeza di bawah setiap sinar. Setiap sinar masih mematuhi θ<sub>i</sub> = θ<sub>r</sub>, tetapi ia keluar ke semua arah: <b>pantulan resap</b>, yang membolehkan permukaan itu dilihat dari mana-mana tetapi tidak membentuk imej.</p>`,
    cam: { target: [ST.refl + 0.6, 1.8, 0], az: 0, el: 8, dist: 50 }, lit: 'reflNormal', look: {}, scene: 'refl',
    fig: "Pantulan spekular dan resap",
  },
  {
    kicker: '17.2', title: "Imej dalam cermin satah", sub: "sejauh di belakang seperti di hadapan",
    body: `
      <p class="lede">Sinar meninggalkan hujung objek ke semua arah. Setiap sinar yang menghentam cermin rata memantul dengan θ<sub>i</sub> = θ<sub>r</sub>, dan sinar pantulan merebak berjauhan.</p>
      <p>Mata yang menangkapnya mengesannya ke belakang dalam garis lurus, dan semuanya kelihatan datang daripada satu titik di belakang cermin. Titik itu ialah hujung <b>imej</b>. Tiada cahaya yang sebenarnya sampai ke situ, jadi ia imej <b>maya</b>: ia tidak dapat ditangkap pada skrin yang diletakkan di situ.</p>
      <p>Geometri sudut sama meletakkan imej tepat sejauh di belakang cermin seperti objek di hadapannya, dan menjadikannya sama saiz dan tegak:</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad |M| = \left|\frac{h_i}{h_o}\right| = 1`)}</div>
      <p>Tanda tolak ialah sifat sebutan bagi imej di belakang cermin: imej <b>maya</b> mempunyai jarak imej negatif. Objek ${f(M.PLANE.ex, 0)} cm di hadapan cermin satah mempunyai imejnya pada <i>s</i><sub>i</sub> = ${f(-M.PLANE.ex, 0)} cm, ${f(M.PLANE.ex, 0)} cm di belakang kaca. Cermin satah ialah cermin sfera berjejari tak terhingga, jadi jarak fokusnya juga tak terhingga dan 1/<i>f</i> = 0.</p>`,
    cam: { target: [mid(ST.plane, M.PLANE.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'plImage', look: {}, scene: 'plane',
    fig: "Cermin satah",
  },
  {
    kicker: '17.3', title: "Cermin cekung", sub: "cermin menumpu, dan ke mana imejnya pergi",
    body: `
      <p class="lede">Cermin <b>cekung</b> melengkung seperti bahagian dalam sudu, sebahagian sfera berjejari <i>R</i> dengan pusatnya <i>C</i> di hadapan cermin. Sinar yang tiba selari dengan paksi memantul melalui satu titik, <b>titik fokus</b> <i>F</i>, di pertengahan jalan ke <i>C</i>:</p>
      <div class="eq">${tex(String.raw`f \approx \frac{R}{2} = \frac{${g(M.R_MIRROR)}\ \text{cm}}{2} = ${g(CV.f)}\ \text{cm}`)}</div>
      <p>Tiga <b>sinar utama</b> daripada hujung objek menentukan kedudukan imej: satu selari dengan paksi memantul melalui <i>F</i>; satu melalui <i>F</i> memantul selari; satu ke pusat cermin memantul pada sudut yang sama di sebelah lagi paksi. Tempat ia bersilang ialah imej. Dua sudah cukup; yang ketiga menyemak.</p>
      <p><b>Persamaan cermin</b> memberi jawapan yang sama dengan aritmetik:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f} \\ |M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|\end{gathered}`)}</div>
      <p>Cermin cekung mempunyai <i>f</i> > 0. <i>s</i><sub>i</sub> positif ialah imej <b>nyata</b> di hadapan cermin, tempat cahaya benar-benar bertemu, dan ia songsang; <i>s</i><sub>i</sub> negatif ialah imej maya di belakangnya, tegak. <b>Contoh:</b> objek berjarak ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Jauh, imej kecil dan hampir <i>F</i>. Pada <i>C</i> ia sama saiz. Antara <i>C</i> dan <i>F</i> ia dibesarkan dan jauh; pada <i>F</i> sinar keluar selari dan tiada imej. Di dalam <i>F</i> imej itu maya, tegak dan dibesarkan: cermin pencukur.</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "Cermin cekung",
  },
  {
    kicker: '17.4', title: "Cermin cembung", sub: "cermin mencapah: sentiasa kecil dan tegak",
    body: `
      <p class="lede">Cermin <b>cembung</b> membonjol ke arah objek, seperti belakang sudu. Pusat dan titik fokusnya di belakangnya, jadi jarak fokusnya negatif: di sini <i>f</i> = ${f(CX.f, 0)} cm.</p>
      <p>Sinar selari memantul merebak berjauhan, seolah-olah daripada <i>F</i> di belakang cermin. Sinar utama berfungsi dengan cara yang sama dengan perubahan itu: sinar selari dengan paksi keluar seolah-olah daripada <i>F</i>; sinar yang menuju ke <i>F</i> keluar selari; sinar ke pusat keluar pada sudut yang sama. Sinar pantulan tidak pernah bertemu. Apabila dikesan ke belakang (putus-putus), ia bertemu di belakang cermin.</p>
      <p><b>Contoh:</b> objek ${g(CX.ex)} cm di hadapan cermin:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>Di mana-mana objek berada, imej itu <b>maya, tegak dan diperkecilkan</b>, antara cermin dan <i>F</i>. Itulah sebabnya cermin cembung digunakan pada kereta dan di kedai: ia menunjukkan medan pandangan yang luas dalam gambar yang kecil.</p>
      <p>Cermin satah terletak antara kedua-dua jenis: apabila <i>R</i> bertambah tanpa had, <i>f</i> juga, dan persamaan cermin memberi <i>s</i><sub>i</sub> = −<i>s</i><sub>o</sub>.</p>`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: -4, el: 7, dist: 46 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "Cermin cembung",
  },
  {
    kicker: '17.5', title: "Pembiasan", sub: "n = c/v dan hukum Snell",
    body: `
      <p class="lede">Cahaya lebih perlahan dalam bahan berbanding dalam vakum. <b>Indeks biasan</b> membandingkan kedua-dua laju itu:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>dengan <i>c</i> = ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. Udara mempunyai <i>n</i> ≈ ${M.N_AIR.toFixed(2)}, air ${M.N_WATER.toFixed(2)}, kaca kira-kira ${M.N_GLASS.toFixed(2)}. Dalam kaca ini cahaya bergerak pada ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> / ${M.N_GLASS.toFixed(2)} = ${(M.V_GLASS / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. Dalam rajah, manik cahaya tiba pada kadar yang tetap tetapi berhimpit dalam kaca, tempat ia lebih perlahan.</p>
      <p>Sinar yang merentasi bahan baharu pada suatu sudut berubah arah: <b>pembiasan</b>. Sudut, yang diukur daripada garis normal, mematuhi <b>hukum Snell</b>:</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>Apabila masuk ke bahan yang <i>n</i>nya lebih tinggi (lebih perlahan), sinar membengkok <b>ke arah</b> garis normal; masuk ke <i>n</i> yang lebih rendah, <b>menjauhi</b>nya. Sinar di sepanjang garis normal menembusi terus. Sebahagian cahaya juga memantul pada setiap sempadan.</p>
      <p><b>Contoh:</b> cahaya dalam udara menghentam kaca pada ${f(S.ex, 0)}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sin\theta_2 &= \frac{n_1\sin\theta_1}{n_2} = \frac{(${S.n1.toFixed(2)})\sin ${f(S.ex, 0)}^\circ}{${S.n2.toFixed(2)}} = ${(M.sind(S.ex) / S.n2).toFixed(3)} \\ \theta_2 &= ${M.SNELL_EX2.toFixed(1)}^\circ\end{aligned}`)}</div>`,
    cam: { target: [ST.snell, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'snOut', look: {}, scene: 'snell',
    fig: "Udara ke dalam kaca",
  },
  {
    kicker: '17.6', title: "Pantulan dalam penuh", sub: "melepasi sudut genting, tiada cahaya keluar",
    body: `
      <p class="lede">Kini hantar cahaya ke arah sebaliknya, daripada kaca (<i>n</i><sub>1</sub> = ${M.N_GLASS.toFixed(2)}) ke udara (<i>n</i><sub>2</sub> = ${M.N_AIR.toFixed(2)}). Ia membengkok menjauhi garis normal, jadi sinar terbias sentiasa lebih jauh daripada garis normal berbanding sinar di dalam.</p>
      <p>Apabila θ<sub>1</sub> bertambah, θ<sub>2</sub> mencapai 90°: sinar terbias menyusur di sepanjang permukaan. θ<sub>1</sub> itu ialah <b>sudut genting</b>. Menetapkan θ<sub>2</sub> = 90° dalam hukum Snell:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_1 \sin\theta_c &= n_2 \sin 90^\circ \\ \sin\theta_c &= \frac{n_2}{n_1} = \frac{${M.N_AIR.toFixed(2)}}{${M.N_GLASS.toFixed(2)}} \\ \theta_c &= ${M.CRIT.toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>Melepasi sudut genting, hukum Snell tiada penyelesaian (sin θ<sub>2</sub> akan melebihi 1). Tiada cahaya yang keluar: semuanya memantul balik ke dalam kaca. Itulah <b>pantulan dalam penuh</b>. Dalam rajah, sinar pantulan samar di bawah ${M.CRIT.toFixed(1)}° dan mengambil semua cahaya selepas itu.</p>
      <p>Ia hanya boleh berlaku apabila cahaya menuju ke bahan berindeks <b>lebih rendah</b>: daripada udara ke dalam kaca, sin θ<sub>2</sub> sentiasa kurang daripada 1. Bagi air ke udara, θ<sub>c</sub> = ${M.CRIT_WATER.toFixed(1)}°. Gentian optik memerangkap cahaya dengan pantulan dalam penuh, memantulkannya di sepanjang kaca sejauh berkilometer.</p>`,
    cam: { target: [ST.tir, 0, 0], az: -4, el: 8, dist: 36 }, lit: 'tirBack', look: {}, scene: 'tir',
    fig: "Kaca ke udara, melepasi sudut genting",
  },
  {
    kicker: '17.7', title: "Kanta menumpu", sub: "kanta nipis: imej nyata dan kanta pembesar",
    body: `
      <p class="lede">Kanta membiaskan cahaya dua kali, semasa masuk dan semasa keluar. Kanta <b>menumpu</b> lebih tebal di tengah: sinar yang tiba selari dengan paksi dibengkokkan supaya bertemu pada titik fokus <i>F</i> di sebelah jauh. Kanta mempunyai titik fokus di setiap sisi, pada jarak <i>f</i> yang sama daripada pusatnya. Bagi kanta <b>nipis</b>, kedua-dua pembengkokan dilukis pada garis tengah kanta.</p>
      <p>Tiga sinar utama: selari dengan paksi, keluar melalui <i>F</i> yang jauh; melalui <i>F</i> yang dekat, keluar selari; melalui pusat, terus lurus. <b>Persamaan kanta nipis</b> ialah persamaan cermin sekali lagi:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}, \qquad |M| = \left|\frac{s_i}{s_o}\right|`)}</div>
      <p>Kanta menumpu mempunyai <i>f</i> > 0. <i>s</i><sub>i</sub> positif ialah imej nyata dan songsang di sebelah jauh; yang negatif ialah maya dan tegak, di sebelah objek. <b>Contoh:</b> <i>f</i> = ${g(CL.f)} cm, objek pada ${g(CL.ex)} cm:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Projektor dan kamera menggunakan imej nyata. Dengan objek di dalam <i>F</i> (${g(CL.ex2)} cm), <i>s</i><sub>i</sub> = ${f(si(CL, CL.ex2))} cm: kanta ialah kanta pembesar, menunjukkan imej tegak setinggi ${mg(CL, CL.ex2).toFixed(0)} kali ganda.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: -4, el: 7, dist: 51 }, lit: 'clRay2', look: {}, scene: 'conv',
    fig: "Kanta menumpu",
  },
  {
    kicker: '17.8', title: "Kanta mencapah", sub: "lebih nipis di tengah: sentiasa maya",
    body: `
      <p class="lede">Kanta <b>mencapah</b> lebih nipis di tengah. Sinar yang tiba selari dengan paksi merebak seolah-olah daripada titik fokus di sebelah dekat, jadi jarak fokusnya negatif: di sini <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>Sinar utama: selari dengan paksi, keluar seolah-olah daripada <i>F</i> yang dekat; ditujukan ke <i>F</i> yang jauh, keluar selari; melalui pusat, terus lurus. Sinar yang keluar tidak pernah bertemu, tetapi apabila dikesan ke belakang (putus-putus) ia bertemu di sebelah objek.</p>
      <p><b>Contoh:</b> objek ${g(DL.ex)} cm daripada kanta:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>Seperti cermin cembung, kanta mencapah sahaja sentiasa membentuk imej <b>maya, tegak dan diperkecilkan</b>, antara kanta dan <i>F</i>. Kanta untuk rabun jauh ialah kanta mencapah.</p>
      <p>Persamaan yang sama dan peraturan tanda yang sama digunakan untuk keempat-empatnya: cermin cekung dan kanta menumpu mempunyai <i>f</i> > 0; cermin cembung dan kanta mencapah mempunyai <i>f</i> < 0; dan imej maya sentiasa mempunyai <i>s</i><sub>i</sub> < 0.</p>`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "Kanta mencapah",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const imgFacts = (scene, O) => s => { const so = M.soOf(scene, s.c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['s_o', cm(so)], ['s_i', cm(i)], ['|M|', mg(O, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['s_o', cm(so)], ['image', M.kindOf(O.f, so)]]; };
const objFacts = (scene, O) => s => [['s_o', cm(M.soOf(scene, s.c))], ['h_o', cm(O.h)]];
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ...(scene === 'concave' || scene === 'convex' ? [['R', cm(M.R_MIRROR)]] : [])] },
    [`${p}Object`]: { text: `Objek: anak panah merah setinggi ${O.h} cm yang berdiri pada paksi. Ia menggelongsor masuk dan keluar, berhenti pada ${O.stops.map(g).join(', ')} cm.`, facts: objFacts(scene, O) },
    [`${p}Image`]: { text: "Imej hujung anak panah ialah tempat sinar daripada hujung itu bertemu (nyata, pepejal) atau kelihatan datang apabila dikesan ke belakang (maya, pucat).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  smooth: { text: "Permukaan licin dan digilap: garis normalnya menghala ke arah yang sama di mana-mana, jadi alur selari memantul sebagai alur selari. Ini pantulan spekular, dan ia membentuk imej.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  rough: { text: "Permukaan kasar, dilukis sebagai sisi condong. Setiap sinar mematuhi θ_i = θ_r pada garis normal sisinya sendiri, jadi alur selari bertabur. Ini pantulan resap.", facts: () => [] },
  specRays: { text: "Empat sinar selari pada cermin. Semuanya menemui permukaan pada sudut yang sama dan keluar pada sudut yang sama, masih selari.", facts: s => [["θ_i = θ_r", deg(M.reflTheta(s.c))]] },
  diffRays: { text: "Empat sinar selari yang sama pada permukaan kasar. Hukum pantulan berlaku bagi setiap sinar; hanya garis normal yang berbeza.", facts: () => [] },
  reflNormal: { text: "Garis normal: berserenjang dengan permukaan di titik sinar menghentam. Sudut tuju (merah) dan sudut pantulan (biru) kedua-duanya diukur daripadanya, bukan daripada permukaan.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  plMirror: { text: "Cermin satah. Jarak fokusnya tak terhingga (1/f = 0), jadi persamaan cermin memberi s_i = −s_o.", facts: () => [['f', '∞']] },
  plObject: { text: `Objek: anak panah merah setinggi ${M.PLANE.h} cm, menggelongsor antara ${M.PLANE.lo} dan ${M.PLANE.hi} cm daripada cermin.`, facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  plImage: { text: "Imej: maya (tiada cahaya sampai ke situ), tegak, sama saiz, sejauh di belakang cermin seperti objek di hadapannya.", facts: s => [['s_i', cm(-M.planeSo(s.c))], ['|M|', '1.00']] },
  plRays: { text: "Tiga sinar daripada hujung anak panah. Setiap satu memantul dengan θ_r = θ_i, dan ia merebak berjauhan. Apabila dikesan ke belakang (putus-putus), ketiga-tiganya bertemu pada hujung imej.", facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  ...imagePlates('cv', 'concave', CV, `Cermin cekung, sebahagian sfera berjejari ${g(M.R_MIRROR)} cm. Sinar selari dengan paksi memantul melalui F, ${g(CV.f)} cm di hadapan.`,
    ["Tiba selari dengan paksi dan memantul melalui F (atau, apabila objek di dalam F, menjauh seolah-olah daripada satu titik di belakang).", "Melalui F (atau, apabila objek di dalam F, datang dari arah F) dan memantul selari dengan paksi.", "Menghentam puncak, pusat cermin, tempat garis normal ialah paksi, jadi ia memantul pada sudut yang sama di sebelah lagi."]),
  ...imagePlates('cx', 'convex', CX, `Cermin cembung, jejari ${g(M.R_MIRROR)} cm, titik fokusnya ${g(-CX.f)} cm di belakangnya: f = ${f(CX.f, 0)} cm.`,
    ["Tiba selari dengan paksi dan memantul seolah-olah datang daripada F di belakang cermin.", "Menuju ke F di belakang cermin dan memantul selari dengan paksi.", "Menghentam puncak dan memantul pada sudut yang sama di sebelah lagi paksi."]),
  ...imagePlates('cl', 'conv', CL, `Kanta menumpu nipis, f = +${g(CL.f)} cm: titik fokus ${g(CL.f)} cm di setiap sisi.`,
    ["Tiba selari dengan paksi dan keluar melalui titik fokus yang jauh (atau seolah-olah daripadanya, bagi objek di dalam F).", "Melalui titik fokus yang dekat (atau datang dari arahnya) dan keluar selari dengan paksi.", "Melalui pusat kanta, tempat mukanya selari, dan terus lurus."]),
  ...imagePlates('dl', 'div', DL, `Kanta mencapah nipis, f = ${f(DL.f, 0)} cm.`,
    ["Tiba selari dengan paksi dan keluar seolah-olah datang daripada titik fokus yang dekat.", "Menuju ke titik fokus yang jauh dan keluar selari dengan paksi.", "Melalui pusat kanta dan terus lurus."]),
  glass: { text: `Kaca, n = ${M.N_GLASS.toFixed(2)}: cahaya bergerak melaluinya pada c/n = ${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s. Manik cahaya terus tiba pada kadar yang sama, jadi ia berhimpit lebih rapat di tempat ia lebih perlahan.`, facts: () => [['n', M.N_GLASS.toFixed(2)], ['v', `${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s`]] },
  snNormal: { text: "Garis normal pada titik sinar merentas. Kedua-dua sudut diukur daripadanya.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ['θ₂', deg(M.snellOut(S.n1, S.n2, a))]]; } },
  snIn: { text: "Sinar dalam udara, menghentam kaca pada θ₁ daripada garis normal.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ["n₁ sin θ₁", (S.n1 * M.sind(a)).toFixed(3)]]; } },
  snOut: { text: "Sinar terbias, dalam kaca. Ia membengkok ke arah garis normal, kerana kaca mempunyai indeks lebih tinggi, dan n₂ sin θ₂ sama dengan n₁ sin θ₁.", facts: s => { const a = M.snellTheta(s.c), b = M.snellOut(S.n1, S.n2, a); return [['θ₂', deg(b)], ["n₂ sin θ₂", (S.n2 * M.sind(b)).toFixed(3)]]; } },
  snBack: { text: "Sebahagian cahaya memantul daripada permukaan, pada sudut yang sama seperti ketika masuk.", facts: s => [['θ_r', deg(M.snellTheta(s.c))]] },
  block: { text: "Separuh silinder kaca. Cahaya yang ditujukan ke pusat muka rata memasuki sisi melengkung di sepanjang jejari, di sepanjang garis normal di situ, jadi ia tidak dibengkokkan semasa masuk.", facts: () => [['n', M.N_GLASS.toFixed(2)]] },
  tirNormal: { text: "Garis normal pada muka rata, di titik sinar sampai kepadanya.", facts: s => [['θ₁', deg(M.tirTheta(s.c))]] },
  critical: { text: "Sudut genting: sudut tuju yang menyebabkan sinar terbias keluar pada 90°, di sepanjang permukaan.", facts: () => [["sin θc = n₂/n₁", (M.N_AIR / M.N_GLASS).toFixed(3)], ['θc', deg(M.CRIT)]] },
  tirIn: { text: "Sinar di dalam kaca, menuju ke muka rata.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['θc', deg(M.CRIT)]] },
  tirOut: { text: "Sinar yang terlepas ke udara, dibengkokkan menjauhi garis normal. Ia semakin malap apabila θ₁ menghampiri sudut genting dan hilang selepasnya.", facts: s => { const b = M.snellOut(M.N_GLASS, M.N_AIR, M.tirTheta(s.c)); return [['θ₂', Number.isFinite(b) ? deg(b) : 'none']]; } },
  tirBack: { text: "Sinar pantulan. Di bawah sudut genting ia hanya membawa sebahagian cahaya; selepasnya, semuanya: pantulan dalam penuh.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['now', M.tirTheta(s.c) >= M.CRIT ? "dipantulkan sepenuhnya" : "dipantulkan sebahagian"]] },
};
