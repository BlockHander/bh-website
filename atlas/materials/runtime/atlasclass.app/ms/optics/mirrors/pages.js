// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CV = M.CONCAVE, CX = M.CONVEX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>imej</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Cermin dan pantulan", sub: "cermin satah, sfera dan sudut",
    body: `
      <p class="lede">Cermin menghantar setiap sinar kembali mengikut hukum pantulan, θ<sub>i</sub> = θ<sub>r</sub>. Lengkungkan cermin, dan sinar daripada satu titik objek boleh dibuat bertemu semula pada satu titik: imej.</p>
      <p>Dalam rajah, anak panah merah bergerak sepanjang paksi cermin cekung. Tiga sinar daripada hujungnya dipantulkan dan bersilang pada hujung imej biru, yang membesar, mengecil, menjadi tegak dan bergerak ke belakang cermin apabila objek melepasi titik fokus.</p>
      <p>Bab ini bermula dengan cermin rata, kemudian mencari tempat cermin melengkung menumpu dan tempat peraturan itu gagal, menerbitkan persamaan cermin untuk setiap kes, dan berakhir dengan cermin yang menghantar cahaya terus kembali ke tempat asalnya.</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "Cermin cekung membentuk imej",
  },
  {
    kicker: '2.1', title: "Cermin satah", sub: "setinggi mana cermin mesti",
    body: `
      <p class="lede">Sinar daripada setiap titik objek dipantulkan daripada cermin rata dan merebak. Apabila dijejak ke belakang, ia bertemu pada satu titik di belakang cermin, sejauh di belakang seperti objek di hadapan: <b>imej maya</b>, tegak dan sama saiz.</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad M = 1`)}</div>
      <p>Imej disongsangkan depan ke belakang, bukan kiri ke kanan: tangan yang menunjuk ke arah cermin mempunyai imej yang menunjuk kembali keluar daripadanya. Itulah sebabnya tulisan kelihatan terbalik dalam cermin.</p>
      <p><b>Setinggi mana cermin yang anda perlukan untuk melihat seluruh diri anda?</b> Dalam rajah, seseorang setinggi ${M.PERSON.h} cm, matanya pada ${M.PERSON.eye} cm, berdiri di hadapan cermin dinding. Sinar daripada puncak kepala sampai ke mata dengan dipantulkan di tengah-tengah antara kedua-dua ketinggian, pada ${M.TOP_HIT} cm; sinar daripada kaki dipantulkan di tengah-tengah antara lantai dan mata, pada ${M.FOOT_HIT} cm. Cermin hanya memerlukan jalur di antara keduanya:</p>
      <div class="eq">${tex(String.raw`${M.TOP_HIT} - ${M.FOOT_HIT} = ${M.MIRROR_NEED}\ \text{cm} = \tfrac{1}{2}\,(${M.PERSON.h}\ \text{cm})`)}</div>
      <p>Separuh ketinggian anda, dan jarak tidak penting: apabila orang itu berjalan daripada ${M.PL.lo} ke ${M.PL.hi} cm jauhnya, kedua-dua titik pantulan kekal di tempatnya.</p>
      <p>Dua fakta lagi menyusul daripada θ<sub>i</sub> = θ<sub>r</sub>. Memutar cermin melalui sudut φ memutar sinar pantulan melalui 2φ, begitulah pengimbas laser dan galvanometer lama membesarkan putaran kecil. Dan dua cermin pada sudut α membentuk 360°/α − 1 imej apabila itu ialah nombor bulat: ${M.imagesOf(90)} pada 90°, ${M.imagesOf(60)} pada 60°.</p>
    `,
    cam: { target: [ST.plane, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'need', look: {}, scene: 'plane',
    fig: "Cermin setinggi separuh ketinggian anda",
  },
  {
    kicker: '2.2', title: "Cermin sfera dan penghampiran paraksial", sub: "tempat sinar selari bertemu, hampir",
    body: `
      <p class="lede">Cermin sfera cekung berjejari <i>R</i> mempunyai pusat kelengkungan <i>C</i> pada jarak <i>R</i> di hadapannya. Setiap normal kepada cermin melalui <i>C</i>, maka hukum pantulan boleh digunakan di mana-mana padanya.</p>
      <p>Sinar selari dengan paksi pada ketinggian <i>h</i> bertemu cermin di tempat normalnya membuat sudut θ dengan paksi, sin θ = <i>h</i>/<i>R</i>. Ia dipantulkan pada θ di sisi lain normal dan bersilang dengan paksi pada jarak <i>R</i>/(2 cos θ) daripada <i>C</i>, maka, diukur daripada cermin,</p>
      <div class="eq">${tex(String.raw`x = R - \frac{R}{2\cos\theta}`)}</div>
      <p>Untuk sinar yang dekat dengan paksi (sinar <b>paraksial</b>), cos θ ≈ 1 dan semuanya bersilang pada <b>titik fokus</b> <i>F</i>:</p>
      <div class="eq">${tex(String.raw`f = \frac{R}{2} = \frac{${M.R}\ \text{cm}}{2} = ${M.F}\ \text{cm}`)}</div>
      <p>Lebih jauh ke luar, ia bersilang sebelum <i>F</i>. Sinar pada <i>h</i> = ${M.CA.ex} cm pada cermin ${M.R} cm ini bersilang pada ${M.crossAt(M.CA.ex).toFixed(2)} cm, ${M.LSA(M.CA.ex).toFixed(2)} cm lebih dekat dengan cermin. Kekaburan ini ialah <b>aberasi sfera</b>; sampul terang yang dijejaki oleh sinar yang bersilang ialah <b>kaustik</b>, lengkung cahaya di dasar cawan kopi. Dalam rajah, bukaan melebar daripada ${M.CA.lo} kepada ${M.CA.hi} cm dan sinar tepi (merah) bergeser menjauhi <i>F</i>.</p>
      <p>Cermin <b>parabola</b>, dengan kedalaman <i>h</i>²/(4<i>f</i>) pada ketinggian <i>h</i>, menghantar setiap sinar yang selari dengan paksinya melalui satu titik. Berhampiran paksi, parabola dan sfera berjejari 2<i>f</i> adalah sepadan, itulah sebabnya peraturan paraksial di bawah benar untuk kedua-duanya. Cermin teleskop besar berbentuk parabola (atau bentuk yang lebih kompleks); lampu hadapan kereta menggunakan bentuk yang sama secara songsang, dengan mentol pada <i>F</i>.</p>
    `,
    cam: { target: [ST.caustic - 4.4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'edge', look: {}, scene: 'caustic',
    fig: "Aberasi sfera",
  },
  {
    kicker: '2.3', title: "Cermin cekung dan persamaan cermin", sub: "satu persamaan untuk setiap kes",
    body: `
      <p class="lede">Tiga <b>sinar utama</b> daripada hujung objek menentukan kedudukan imejnya: satu selari dengan paksi dipantulkan melalui <i>F</i>; satu melalui <i>F</i> dipantulkan selari; satu ke bucu dipantulkan secara simetri tentang paksi.</p>
      <p>Segi tiga serupa dalam gambar rajah itu memberikan, untuk sinar paraksial, <b>persamaan cermin</b> dan <b>pembesaran</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f} = \frac{2}{R}, \qquad M = \frac{h_i}{h_o} = -\frac{s_i}{s_o}`)}</div>
      <p>Tanda: <i>s</i><sub>i</sub> > 0 ialah imej nyata di hadapan cermin, <i>s</i><sub>i</sub> < 0 imej maya di belakangnya; <i>M</i> < 0 bermakna songsang. Dengan <i>f</i> = +${M.F} cm dan objek pada ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Melepasi <i>C</i>, imej nyata, songsang dan dikecilkan; pada <i>C</i> ia sama saiz; antara <i>C</i> dan <i>F</i> ia diperbesar; pada <i>F</i> sinar keluar selari dan tiada imej; di dalam <i>F</i>, imej maya, tegak dan diperbesar. Kes yang terakhir itu ialah cermin bercukur atau solek.</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvRay1', look: {}, scene: 'concave',
    fig: "Cermin cekung",
  },
  {
    kicker: '2.4', title: "Cermin cembung", sub: "pandangan yang lebih luas, imej yang lebih kecil",
    body: `
      <p class="lede">Cermin <b>cembung</b> menonjol ke arah objek. Sinar selari dipantulkan seolah-olah datang daripada titik fokus di belakangnya, maka panjang fokusnya negatif: <i>f</i> = −<i>R</i>/2 = ${f(CX.f, 0)} cm di sini.</p>
      <p>Persamaan cermin yang sama berlaku. Untuk objek sejauh ${g(CX.ex)} cm:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>Bagi mana-mana objek nyata, 1/<i>s</i><sub>i</sub> = 1/<i>f</i> − 1/<i>s</i><sub>o</sub> ialah negatif, maka cermin cembung sentiasa membentuk imej <b>maya, tegak, dikecilkan</b> di antara cermin dan <i>F</i>. Sebagai balasan, ia menunjukkan medan pandangan yang luas: cermin keselamatan kedai dan cermin sisi penumpang kereta.</p>
      <p>Cermin penumpang biasa mempunyai <i>R</i> ≈ ${g(M.CAR.R / 100)} m, maka <i>f</i> = ${f(M.CAR_F / 100, 1)} m. Kereta sejauh ${g(M.CAR.so / 100)} m di belakang kelihatan pada <i>s</i><sub>i</sub> = ${f(M.CAR_SI / 100, 2)} m dengan <i>M</i> = ${M.CAR_M.toFixed(4)}: imej 1/${(1 / M.CAR_M).toFixed(0)} saiz kereta, lebih kecil daripada yang ditunjukkan oleh cermin rata. Otak menilai jarak melalui saiz, maka ia meletakkan kereta itu lebih jauh ke belakang daripada hakikatnya; sebab itulah amaran yang diukir pada kaca, objek dalam cermin lebih dekat daripada yang kelihatan.</p>
    `,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "Cermin cembung",
  },
  {
    kicker: '2.5', title: "Cermin sudut dan retroreflektor", sub: "menghantar cahaya terus kembali",
    body: `
      <p class="lede">Setiap pantulan membalikkan komponen sinar di sepanjang normal cermin. Dua pantulan berturutan, daripada cermin yang bertemu pada sudut α, memesongkan sinar melalui sudut tetap tidak kira dari arah mana ia datang:</p>
      <div class="eq">${tex(String.raw`\delta = 360^\circ - 2\alpha`)}</div>
      <p>Dalam rajah, sudut antara cermin bergerak daripada ${M.CO.lo}° kepada ${M.CO.hi}°, dan sinar biru yang keluar berayun dua kali ganda lebih banyak. Pada α = 90° sisihan ialah ${M.deviationOf(90)}°: sinar keluar betul-betul antiselari dengan arah ia datang, apa-apa pun sudutnya, selagi ia mengenai kedua-dua cermin.</p>
      <p>Tiga cermin yang bertemu pada sudut tegak, <b>kubus sudut</b>, melakukan perkara yang sama dalam tiga dimensi: setiap pantulan membalikkan satu komponen arah, maka (<i>x</i>, <i>y</i>, <i>z</i>) menjadi (−<i>x</i>, −<i>y</i>, −<i>z</i>). Pemantul basikal dan papan tanda jalan menggunakan tatasusunan kubus sudut yang kecil, dan tatasusunan kubus sudut yang ditinggalkan di Bulan oleh Apollo 11, 14 dan 15 masih memantulkan denyutan laser yang dipancarkan dari Bumi. Mengukur masa perjalanan pergi balik mengukur jarak Bumi–Bulan dalam lingkungan milimeter, dan menunjukkan Bulan menjauh kira-kira 3.8 cm setahun.</p>
    `,
    cam: { target: [ST.corner + 2.2, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'cornerRay', look: {}, scene: 'corner',
    fig: "Dua cermin pada sudut",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${x.toFixed(1)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['R', cm(M.R)]] },
    [`${p}Object`]: { text: `Objek: anak panah merah setinggi ${O.h} cm pada paksi. Ia bergerak masuk dan keluar, berhenti pada ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "Imej hujung anak panah ialah tempat sinar daripada hujung itu bertemu (nyata, pepejal) atau kelihatan datang apabila dikesan ke belakang (maya, pucat).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  wall: { text: "Dinding tempat cermin digantung. Hanya bahagian di antara dua titik pantulan perlu menjadi cermin.", facts: () => [] },
  need: { text: `Cermin yang anda perlukan: daripada ${M.FOOT_HIT} cm (separuh jalan ke mata anda) hingga ${M.TOP_HIT} cm (separuh jalan antara mata dan puncak kepala anda). Ia separuh ketinggian anda dan tidak bergantung pada sejauh mana anda berdiri.`, facts: () => [["tepi bawah", `${M.FOOT_HIT} cm`], ["tepi atas", `${M.TOP_HIT} cm`], ['length', `${M.MIRROR_NEED} cm`]] },
  person: { text: `Seseorang setinggi ${M.PERSON.h} cm dengan mata pada ${M.PERSON.eye} cm, berjalan menghampiri dan menjauhi cermin.`, facts: s => fx(s, 'plane', c => [['distance', cm(M.planeD(c))]]) },
  mirrorImage: { text: "Imej: maya, tegak, sama saiz, sejauh di belakang cermin seperti orang itu di hadapannya.", facts: s => fx(s, 'plane', c => [["<i>s</i><sub>i</sub>", cm(-M.planeD(c))], ['M', '1']]) },
  sightRays: { text: "Sinar daripada puncak kepala dan daripada kaki yang sampai ke mata. Masing-masing dipantulkan di tempat garis daripada mata ke titik imej itu bersilang dengan cermin.", facts: () => [["sinar atas dipantulkan pada", `${M.TOP_HIT} cm`], ["sinar kaki dipantulkan pada", `${M.FOOT_HIT} cm`]] },
  sphere: { text: `Cermin sfera cekung, jejari ${M.R} cm. Normalnya semua melalui pusat kelengkungan C.`, facts: () => [['R', cm(M.R)], ["f = R/2", cm(M.F)]] },
  focus: { text: "Titik fokus paraksial F, separuh jalan daripada cermin ke C, dan C itu sendiri. Sinar yang dekat dengan paksi bersilang dengan paksi pada F.", facts: () => [['F', `${M.F} cm daripada cermin`], ['C', `${M.R} cm`]] },
  parallel: { text: "Sinar tiba selari dengan paksi pada ketinggian yang tersebar di seluruh bukaan cermin. Setiap satu mematuhi θ_i = θ_r tentang normalnya sendiri.", facts: s => fx(s, 'caustic', c => [['half-opening', cm(M.capOf(c))]]) },
  edge: { text: "Sinar tepi, yang paling jauh daripada paksi. Ia bersilang dengan paksi sebelum F: aberasi sfera.", facts: s => fx(s, 'caustic', c => { const h = M.capOf(c); return [['height', cm(h)], ["bersilang pada", `${M.crossAt(h).toFixed(2)} cm`], ["sebelum F sejauh", `${M.LSA(h).toFixed(2)} cm`]]; }) },
  ...imagePlates('cv', 'concave', CV, `Cermin cekung, jejari ${M.R} cm. Sinar paraksial selari dengan paksi dipantulkan melalui F, ${M.F} cm di hadapan.`,
    ["Tiba selari dengan paksi dan memantul melalui F (atau, apabila objek di dalam F, menjauh seolah-olah daripada satu titik di belakang).", "Melalui F (atau, apabila objek di dalam F, datang dari arah F) dan memantul selari dengan paksi.", "Mengenai bucu, tempat normal ialah paksi, maka ia dipantulkan pada sudut yang sama di sisi lain."]),
  ...imagePlates('cx', 'convex', CX, `Cermin cembung, jejari ${M.R} cm, titik fokusnya ${M.F} cm di belakangnya: f = ${f(CX.f, 0)} cm.`,
    ["Tiba selari dengan paksi dan memantul seolah-olah datang daripada F di belakang cermin.", "Menuju ke F di belakang cermin dan memantul selari dengan paksi.", "Menghentam puncak dan memantul pada sudut yang sama di sebelah lagi paksi."]),
  mirrorA: { text: "Cermin A, di sepanjang bahagian bawah papan. Sinar bertemu dengannya dahulu.", facts: () => [] },
  mirrorB: { text: "Cermin B, berengsel pada A di bucu. Sudut di antara keduanya berayun ke depan dan ke belakang.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))]]) },
  cornerRay: { text: "Sinar: masuk (merah), daripada A, daripada B, dan keluar (biru). Dua pantulan memesongkannya melalui 360° − 2α, apa-apa pun arah permulaannya.", facts: s => fx(s, 'corner', c => { const a = M.cornerAngle(c); return [['α', deg(a)], ['reflections', `${M.cornerPath(a).hits}`], ["dipesong melalui", deg(M.turned(a))]]; }) },
  cornerAngle: { text: "Sudut α antara cermin. Pada 90°, sinar kembali lurus.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))], ["360° − 2α", deg(M.deviationOf(M.cornerAngle(c)))]]) },
};
