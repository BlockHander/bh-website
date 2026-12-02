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
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th>|<i>M</i>|</th><th>bayangan</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so))}</td><td>${mg(O, so).toFixed(2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
// the worked mirror / lens equation for object distance so
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so))}\ \text{cm} \\ |M| &= \left|\frac{s_i}{s_o}\right| = \frac{${f(Math.abs(si(O, so)))}}{${g(so)}} = ${mg(O, so).toFixed(2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Bab 17", title: "Optika geometri", sub: "cermin, pembiasan, dan lensa",
    body: `
      <p class="lede">Cahaya dari setiap titik pada benda menyebar dalam garis lurus. Cermin atau lensa membelokkan garis-garis itu sehingga cahaya dari tiap titik berkumpul kembali, atau tampak demikian: tempat pertemuan itu adalah bayangan.</p>
      <p>Pada gambar, anak panah merah bergeser di sepanjang sumbu lensa konvergen. Tiga sinar dari ujungnya melewati lensa dan bertemu di sisi seberang, tempat bayangan biru berdiri terbalik. Geser benda ke dalam melewati titik fokus dan sinar-sinar tidak lagi bertemu; jika ditelusuri ke belakang, sinar-sinar itu tampak berasal dari bayangan tegak di sisi benda itu sendiri.</p>
      <p>Bab ini memperlakukan cahaya sebagai sinar: bagaimana ia memantul, bagaimana ia membelok saat berpindah dari satu bahan ke bahan lain, dan bagaimana cermin dan lensa memakai keduanya untuk membentuk bayangan, yang dicari dengan diagram sinar dan dengan satu persamaan.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 48 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "Sebuah lensa membentuk bayangan",
  },
  {
    kicker: '17.1', title: "Pemantulan", sub: "sudut datang sama dengan sudut pantul",
    body: `
      <p class="lede">Cahaya merambat keluar dari sumber sebagai gelombang. <b>Sinar</b> adalah garis yang digambar searah rambatan gelombang, tegak lurus terhadap muka gelombangnya. Berkas laser mendekati satu sinar.</p>
      <p>Sinar menggambarkan cahaya dengan baik selama celah dan benda yang ditemuinya jauh lebih besar daripada panjang gelombangnya. Gambaran ini gagal ketika cahaya membelok di tepi atau saling tumpang tindih (difraksi dan interferensi); itu membutuhkan gambaran gelombang.</p>
      <p>Ketika cahaya dipantulkan dari suatu permukaan, sudut diukur dari <b>garis normal</b>, garis yang tegak lurus permukaan di tempat sinar mengenainya. <b>Hukum pemantulan</b>:</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>Sinar datang, garis normal, dan sinar pantul semuanya terletak pada satu bidang. Sinar yang mengenai permukaan ${f(M.REFL_EX, 0)}° dari garis normal meninggalkannya ${f(M.REFL_EX, 0)}° dari garis normal di sisi lain, sehingga sinar berbelok sebesar ${f(180 - 2 * M.REFL_EX, 0)}° antara masuk dan keluar.</p>
      <p>Permukaan yang halus, seperti cermin atau air yang tenang, memiliki garis normal yang sama di mana-mana, sehingga berkas sejajar tetap sejajar setelah memantul: <b>pemantulan teratur</b>, yang membentuk bayangan. Permukaan kasar, seperti kertas, memiliki garis normal yang berbeda di bawah tiap sinar. Setiap sinar tetap mengikuti θ<sub>i</sub> = θ<sub>r</sub>, tetapi mereka keluar ke segala arah: <b>pemantulan baur</b>, yang memungkinkan permukaan dilihat dari mana saja tetapi tidak membentuk bayangan.</p>`,
    cam: { target: [ST.refl + 0.6, 1.8, 0], az: 0, el: 8, dist: 50 }, lit: 'reflNormal', look: {}, scene: 'refl',
    fig: "Pemantulan teratur dan baur",
  },
  {
    kicker: '17.2', title: "Bayangan pada cermin datar", sub: "sejauh di belakang seperti di depan",
    body: `
      <p class="lede">Sinar-sinar meninggalkan ujung benda ke segala arah. Tiap sinar yang mengenai cermin datar dipantulkan dengan θ<sub>i</sub> = θ<sub>r</sub>, dan sinar pantul menyebar.</p>
      <p>Mata yang menangkapnya menelusurinya kembali dalam garis lurus, dan semuanya tampak berasal dari satu titik di belakang cermin. Titik itu adalah ujung <b>bayangan</b>. Tidak ada cahaya yang benar-benar sampai ke sana, sehingga ini adalah bayangan <b>maya</b>: tidak dapat ditangkap pada layar yang diletakkan di sana.</p>
      <p>Geometri sudut-sudut yang sama menempatkan bayangan tepat sejauh di belakang cermin seperti jarak benda di depannya, dan membuatnya sama besar dan tegak:</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad |M| = \left|\frac{h_i}{h_o}\right| = 1`)}</div>
      <p>Tanda minus adalah konvensi tanda untuk bayangan di belakang cermin: bayangan <b>maya</b> memiliki jarak bayangan negatif. Benda yang berjarak ${f(M.PLANE.ex, 0)} cm di depan cermin datar memiliki bayangan di <i>s</i><sub>i</sub> = ${f(-M.PLANE.ex, 0)} cm, ${f(M.PLANE.ex, 0)} cm di belakang kaca. Cermin datar adalah cermin bola dengan jari-jari tak hingga, sehingga jarak fokusnya juga tak hingga dan 1/<i>f</i> = 0.</p>`,
    cam: { target: [mid(ST.plane, M.PLANE.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'plImage', look: {}, scene: 'plane',
    fig: "Sebuah cermin datar",
  },
  {
    kicker: '17.3', title: "Cermin cekung", sub: "cermin konvergen, dan ke mana bayangannya pergi",
    body: `
      <p class="lede">Cermin <b>cekung</b> melengkung seperti bagian dalam sendok, bagian dari bola berjari-jari <i>R</i> dengan pusat <i>C</i> di depan cermin. Sinar yang tiba sejajar sumbu dipantulkan melalui satu titik, yaitu <b>titik fokus</b> <i>F</i>, di tengah-tengah menuju <i>C</i>:</p>
      <div class="eq">${tex(String.raw`f \approx \frac{R}{2} = \frac{${g(M.R_MIRROR)}\ \text{cm}}{2} = ${g(CV.f)}\ \text{cm}`)}</div>
      <p>Tiga <b>sinar utama</b> dari ujung benda menentukan letak bayangan: satu sejajar sumbu dipantulkan melalui <i>F</i>; satu melalui <i>F</i> dipantulkan sejajar; satu menuju pusat cermin dipantulkan dengan sudut yang sama di sisi lain sumbu. Tempat mereka berpotongan adalah bayangannya. Dua sudah cukup; yang ketiga untuk memeriksa.</p>
      <p><b>Persamaan cermin</b> memberikan jawaban yang sama lewat hitungan:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f} \\ |M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|\end{gathered}`)}</div>
      <p>Cermin cekung memiliki <i>f</i> > 0. <i>s</i><sub>i</sub> positif berarti bayangan <b>nyata</b> di depan cermin, tempat cahaya benar-benar bertemu, dan terbalik; <i>s</i><sub>i</sub> negatif berarti bayangan maya di belakangnya, tegak. <b>Contoh:</b> sebuah benda berjarak ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Jika jauh, bayangan kecil dan dekat <i>F</i>. Di <i>C</i> bayangan sama besar. Di antara <i>C</i> dan <i>F</i> bayangan diperbesar dan jauh; di <i>F</i> sinar keluar sejajar dan tidak ada bayangan. Di dalam <i>F</i> bayangan maya, tegak, dan diperbesar: cermin cukur.</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "Sebuah cermin cekung",
  },
  {
    kicker: '17.4', title: "Cermin cembung", sub: "cermin divergen: selalu kecil dan tegak",
    body: `
      <p class="lede">Cermin <b>cembung</b> menonjol ke arah benda, seperti bagian belakang sendok. Pusat dan titik fokusnya ada di belakangnya, sehingga jarak fokusnya negatif: di sini <i>f</i> = ${f(CX.f, 0)} cm.</p>
      <p>Sinar sejajar dipantulkan menyebar, seolah-olah dari <i>F</i> di belakang cermin. Sinar utama bekerja dengan cara yang sama dengan perubahan itu: sinar sejajar sumbu keluar seolah-olah dari <i>F</i>; sinar yang menuju <i>F</i> keluar sejajar; sinar menuju pusat keluar dengan sudut yang sama. Sinar pantul tidak pernah bertemu. Jika ditelusuri ke belakang (putus-putus), mereka bertemu di belakang cermin.</p>
      <p><b>Contoh:</b> sebuah benda berjarak ${g(CX.ex)} cm di depan cermin:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>Di mana pun bendanya, bayangan selalu <b>maya, tegak, dan diperkecil</b>, di antara cermin dan <i>F</i>. Itulah sebabnya cermin cembung dipakai pada mobil dan di toko: ia menunjukkan medan pandang yang lebar dalam gambar kecil.</p>
      <p>Cermin datar berada di antara kedua jenis ini: ketika <i>R</i> membesar tanpa batas, <i>f</i> pun demikian, dan persamaan cermin memberikan <i>s</i><sub>i</sub> = −<i>s</i><sub>o</sub>.</p>`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: -4, el: 7, dist: 46 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "Sebuah cermin cembung",
  },
  {
    kicker: '17.5', title: "Pembiasan", sub: "n = c/v dan hukum Snell",
    body: `
      <p class="lede">Cahaya lebih lambat dalam suatu bahan daripada dalam ruang hampa. <b>Indeks bias</b> membandingkan kedua laju itu:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>dengan <i>c</i> = ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. Udara memiliki <i>n</i> ≈ ${M.N_AIR.toFixed(2)}, air ${M.N_WATER.toFixed(2)}, kaca sekitar ${M.N_GLASS.toFixed(2)}. Dalam kaca ini cahaya merambat dengan laju ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> / ${M.N_GLASS.toFixed(2)} = ${(M.V_GLASS / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. Pada gambar, manik-manik cahaya tiba dengan laju tetap tetapi berdesakan dalam kaca, tempat mereka lebih lambat.</p>
      <p>Sinar yang masuk ke bahan baru dengan sudut tertentu berubah arah: <b>pembiasan</b>. Sudut-sudutnya, diukur dari garis normal, memenuhi <b>hukum Snell</b>:</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>Memasuki bahan dengan <i>n</i> lebih tinggi (lebih lambat), sinar membelok <b>mendekati</b> garis normal; memasuki <i>n</i> lebih rendah, <b>menjauhinya</b>. Sinar sepanjang garis normal lurus terus. Sebagian cahaya juga dipantulkan pada setiap batas.</p>
      <p><b>Contoh:</b> cahaya di udara mengenai kaca pada ${f(S.ex, 0)}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sin\theta_2 &= \frac{n_1\sin\theta_1}{n_2} = \frac{(${S.n1.toFixed(2)})\sin ${f(S.ex, 0)}^\circ}{${S.n2.toFixed(2)}} = ${(M.sind(S.ex) / S.n2).toFixed(3)} \\ \theta_2 &= ${M.SNELL_EX2.toFixed(1)}^\circ\end{aligned}`)}</div>`,
    cam: { target: [ST.snell, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'snOut', look: {}, scene: 'snell',
    fig: "Udara ke kaca",
  },
  {
    kicker: '17.6', title: "Pemantulan internal total", sub: "melewati sudut kritis, tidak ada cahaya yang keluar",
    body: `
      <p class="lede">Sekarang kirim cahaya ke arah sebaliknya, dari kaca (<i>n</i><sub>1</sub> = ${M.N_GLASS.toFixed(2)}) menuju udara (<i>n</i><sub>2</sub> = ${M.N_AIR.toFixed(2)}). Cahaya membelok menjauhi garis normal, sehingga sinar bias selalu lebih jauh dari garis normal daripada sinar di dalam.</p>
      <p>Saat θ<sub>1</sub> membesar, θ<sub>2</sub> mencapai 90°: sinar bias menyusuri permukaan. θ<sub>1</sub> itu adalah <b>sudut kritis</b>. Dengan θ<sub>2</sub> = 90° pada hukum Snell:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_1 \sin\theta_c &= n_2 \sin 90^\circ \\ \sin\theta_c &= \frac{n_2}{n_1} = \frac{${M.N_AIR.toFixed(2)}}{${M.N_GLASS.toFixed(2)}} \\ \theta_c &= ${M.CRIT.toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>Melewati sudut kritis, hukum Snell tidak punya penyelesaian (sin θ<sub>2</sub> akan melebihi 1). Tidak ada cahaya yang keluar: semuanya dipantulkan kembali ke dalam kaca. Itulah <b>pemantulan internal total</b>. Pada gambar, sinar pantul samar di bawah ${M.CRIT.toFixed(1)}° dan mengambil semua cahaya di atasnya.</p>
      <p>Hal ini hanya dapat terjadi ketika cahaya menuju bahan berindeks <b>lebih rendah</b>: dari udara ke kaca, sin θ<sub>2</sub> selalu kurang dari 1. Untuk air ke udara, θ<sub>c</sub> = ${M.CRIT_WATER.toFixed(1)}°. Serat optik menjebak cahaya dengan pemantulan internal total, memantulkannya sepanjang kaca sejauh berkilometer.</p>`,
    cam: { target: [ST.tir, 0, 0], az: -4, el: 8, dist: 36 }, lit: 'tirBack', look: {}, scene: 'tir',
    fig: "Kaca ke udara, melewati sudut kritis",
  },
  {
    kicker: '17.7', title: "Lensa konvergen", sub: "lensa tipis: bayangan nyata dan kaca pembesar",
    body: `
      <p class="lede">Lensa membiaskan cahaya dua kali, saat masuk dan saat keluar. Lensa <b>konvergen</b> lebih tebal di tengah: sinar yang tiba sejajar sumbu dibelokkan untuk bertemu di titik fokus <i>F</i> di sisi seberang. Lensa memiliki titik fokus di tiap sisi, dengan jarak <i>f</i> yang sama dari pusatnya. Untuk lensa <b>tipis</b>, kedua pembelokan digambar pada garis tengah lensa.</p>
      <p>Tiga sinar utama: sejajar sumbu, keluar melalui <i>F</i> yang jauh; melalui <i>F</i> yang dekat, keluar sejajar; melalui pusat, lurus terus. <b>Persamaan lensa tipis</b> adalah persamaan cermin lagi:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}, \qquad |M| = \left|\frac{s_i}{s_o}\right|`)}</div>
      <p>Lensa konvergen memiliki <i>f</i> > 0. <i>s</i><sub>i</sub> positif berarti bayangan nyata dan terbalik di sisi seberang; yang negatif berarti maya dan tegak, di sisi benda. <b>Contoh:</b> <i>f</i> = ${g(CL.f)} cm, benda pada ${g(CL.ex)} cm:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Proyektor dan kamera memakai bayangan nyata. Dengan benda di dalam <i>F</i> (${g(CL.ex2)} cm), <i>s</i><sub>i</sub> = ${f(si(CL, CL.ex2))} cm: lensa menjadi kaca pembesar, menunjukkan bayangan tegak setinggi ${mg(CL, CL.ex2).toFixed(0)} kali.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: -4, el: 7, dist: 51 }, lit: 'clRay2', look: {}, scene: 'conv',
    fig: "Sebuah lensa konvergen",
  },
  {
    kicker: '17.8', title: "Lensa divergen", sub: "lebih tipis di tengah: selalu maya",
    body: `
      <p class="lede">Lensa <b>divergen</b> lebih tipis di tengah. Sinar yang tiba sejajar sumbu menyebar seolah-olah berasal dari titik fokus di sisi dekat, sehingga jarak fokusnya negatif: di sini <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>Sinar utama: sejajar sumbu, keluar seolah-olah dari <i>F</i> yang dekat; mengarah ke <i>F</i> yang jauh, keluar sejajar; melalui pusat, lurus terus. Sinar yang keluar tidak pernah bertemu, tetapi jika ditelusuri ke belakang (putus-putus) mereka bertemu di sisi benda.</p>
      <p><b>Contoh:</b> sebuah benda berjarak ${g(DL.ex)} cm dari lensa:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>Seperti cermin cembung, lensa divergen sendirian selalu membentuk bayangan <b>maya, tegak, diperkecil</b>, di antara lensa dan <i>F</i>. Lensa untuk rabun jauh adalah lensa divergen.</p>
      <p>Persamaan dan aturan tanda yang sama berlaku untuk keempatnya: cermin cekung dan lensa konvergen memiliki <i>f</i> > 0; cermin cembung dan lensa divergen memiliki <i>f</i> < 0; dan bayangan maya selalu memiliki <i>s</i><sub>i</sub> < 0.</p>`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "Sebuah lensa divergen",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const imgFacts = (scene, O) => s => { const so = M.soOf(scene, s.c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['s_o', cm(so)], ['s_i', cm(i)], ['|M|', mg(O, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['s_o', cm(so)], ['image', M.kindOf(O.f, so)]]; };
const objFacts = (scene, O) => s => [['s_o', cm(M.soOf(scene, s.c))], ['h_o', cm(O.h)]];
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ...(scene === 'concave' || scene === 'convex' ? [['R', cm(M.R_MIRROR)]] : [])] },
    [`${p}Object`]: { text: `Benda: anak panah merah setinggi ${O.h} cm yang berdiri pada sumbu. Ia bergeser masuk dan keluar, berhenti di ${O.stops.map(g).join(', ')} cm.`, facts: objFacts(scene, O) },
    [`${p}Image`]: { text: "Bayangan ujung anak panah adalah tempat sinar-sinar dari ujung itu bertemu (nyata, garis tegas) atau tampak berasal darinya saat ditelusuri ke belakang (maya, pucat).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  smooth: { text: "Permukaan yang halus dan mengilap: garis normalnya mengarah sama di mana-mana, sehingga berkas sejajar dipantulkan sebagai berkas sejajar. Inilah pemantulan teratur, dan ia membentuk bayangan.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  rough: { text: "Permukaan kasar, digambar sebagai faset yang miring. Tiap sinar mengikuti θ_i = θ_r pada garis normal faset-nya sendiri, sehingga berkas sejajar menyebar. Inilah pemantulan baur.", facts: () => [] },
  specRays: { text: "Empat sinar sejajar pada cermin. Semuanya mengenai permukaan dengan sudut yang sama dan keluar dengan sudut yang sama, tetap sejajar.", facts: s => [["θ_i = θ_r", deg(M.reflTheta(s.c))]] },
  diffRays: { text: "Keempat sinar sejajar yang sama pada permukaan kasar. Hukum pemantulan berlaku untuk setiap sinar; hanya garis normalnya yang berbeda.", facts: () => [] },
  reflNormal: { text: "Garis normal: tegak lurus permukaan di titik sinar mengenainya. Sudut datang (merah) dan sudut pantul (biru) sama-sama diukur dari garis ini, bukan dari permukaan.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  plMirror: { text: "Cermin datar. Jarak fokusnya tak hingga (1/f = 0), sehingga persamaan cermin memberikan s_i = −s_o.", facts: () => [['f', '∞']] },
  plObject: { text: `Benda: anak panah merah setinggi ${M.PLANE.h} cm, bergeser di antara ${M.PLANE.lo} dan ${M.PLANE.hi} cm dari cermin.`, facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  plImage: { text: "Bayangan: maya (tidak ada cahaya yang sampai ke sana), tegak, sama besar, sejauh di belakang cermin seperti benda di depannya.", facts: s => [['s_i', cm(-M.planeSo(s.c))], ['|M|', '1.00']] },
  plRays: { text: "Tiga sinar dari ujung anak panah. Masing-masing dipantulkan dengan θ_r = θ_i, dan mereka menyebar. Jika ditelusuri ke belakang (putus-putus), ketiganya bertemu di ujung bayangan.", facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  ...imagePlates('cv', 'concave', CV, `Cermin cekung, bagian dari bola berjari-jari ${g(M.R_MIRROR)} cm. Sinar sejajar sumbu dipantulkan melalui F, ${g(CV.f)} cm di depan.`,
    ["Tiba sejajar sumbu dan dipantulkan melalui F (atau, dengan benda di dalam F, menjauh seolah-olah dari titik di belakang).", "Melalui F (atau, dengan benda di dalam F, datang dari arah F) dan dipantulkan sejajar sumbu.", "Mengenai titik puncak, pusat cermin, tempat garis normalnya adalah sumbu, sehingga dipantulkan dengan sudut yang sama di sisi lain."]),
  ...imagePlates('cx', 'convex', CX, `Cermin cembung, jari-jari ${g(M.R_MIRROR)} cm, titik fokusnya ${g(-CX.f)} cm di belakangnya: f = ${f(CX.f, 0)} cm.`,
    ["Tiba sejajar sumbu dan dipantulkan seolah-olah datang dari F di belakang cermin.", "Menuju F di belakang cermin dan dipantulkan sejajar sumbu.", "Mengenai titik puncak dan dipantulkan dengan sudut yang sama di sisi lain sumbu."]),
  ...imagePlates('cl', 'conv', CL, `Lensa konvergen tipis, f = +${g(CL.f)} cm: sebuah titik fokus ${g(CL.f)} cm di tiap sisi.`,
    ["Tiba sejajar sumbu dan keluar melalui titik fokus yang jauh (atau seolah-olah darinya, untuk benda di dalam F).", "Melalui titik fokus yang dekat (atau datang dari arahnya) dan keluar sejajar sumbu.", "Melalui pusat lensa, tempat kedua permukaannya sejajar, dan lurus terus."]),
  ...imagePlates('dl', 'div', DL, `Lensa divergen tipis, f = ${f(DL.f, 0)} cm.`,
    ["Tiba sejajar sumbu dan keluar seolah-olah datang dari titik fokus yang dekat.", "Menuju titik fokus yang jauh dan keluar sejajar sumbu.", "Melalui pusat lensa dan lurus terus."]),
  glass: { text: `Kaca, n = ${M.N_GLASS.toFixed(2)}: cahaya bergerak di dalamnya dengan laju c/n = ${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s. Manik-manik cahaya terus tiba dengan laju yang sama, sehingga mereka berdesakan di tempat yang lebih lambat.`, facts: () => [['n', M.N_GLASS.toFixed(2)], ['v', `${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s`]] },
  snNormal: { text: "Garis normal di titik sinar melintas. Kedua sudut diukur darinya.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ['θ₂', deg(M.snellOut(S.n1, S.n2, a))]]; } },
  snIn: { text: "Sinar di udara, mengenai kaca dengan sudut θ₁ dari garis normal.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ["n₁ sin θ₁", (S.n1 * M.sind(a)).toFixed(3)]]; } },
  snOut: { text: "Sinar bias, di dalam kaca. Ia membelok mendekati garis normal, karena kaca memiliki indeks lebih tinggi, dan n₂ sin θ₂ sama dengan n₁ sin θ₁.", facts: s => { const a = M.snellTheta(s.c), b = M.snellOut(S.n1, S.n2, a); return [['θ₂', deg(b)], ["n₂ sin θ₂", (S.n2 * M.sind(b)).toFixed(3)]]; } },
  snBack: { text: "Sebagian cahaya dipantulkan dari permukaan, dengan sudut yang sama seperti saat datang.", facts: s => [['θ_r', deg(M.snellTheta(s.c))]] },
  block: { text: "Setengah silinder kaca. Cahaya yang diarahkan ke pusat permukaan datar memasuki sisi lengkung sepanjang jari-jari, sepanjang garis normal di sana, sehingga tidak dibelokkan saat masuk.", facts: () => [['n', M.N_GLASS.toFixed(2)]] },
  tirNormal: { text: "Garis normal permukaan datar, di titik sinar mencapainya.", facts: s => [['θ₁', deg(M.tirTheta(s.c))]] },
  critical: { text: "Sudut kritis: sudut datang tempat sinar bias akan keluar pada 90°, sepanjang permukaan.", facts: () => [["sin θc = n₂/n₁", (M.N_AIR / M.N_GLASS).toFixed(3)], ['θc', deg(M.CRIT)]] },
  tirIn: { text: "Sinar di dalam kaca, menuju permukaan datar.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['θc', deg(M.CRIT)]] },
  tirOut: { text: "Sinar yang lolos ke udara, dibelokkan menjauhi garis normal. Ia makin redup saat θ₁ mendekati sudut kritis dan hilang setelahnya.", facts: s => { const b = M.snellOut(M.N_GLASS, M.N_AIR, M.tirTheta(s.c)); return [['θ₂', Number.isFinite(b) ? deg(b) : 'none']]; } },
  tirBack: { text: "Sinar pantul. Di bawah sudut kritis ia hanya membawa sebagian cahaya; di atasnya, semuanya: pemantulan internal total.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['now', M.tirTheta(s.c) >= M.CRIT ? "dipantulkan seluruhnya" : "dipantulkan sebagian"]] },
};
