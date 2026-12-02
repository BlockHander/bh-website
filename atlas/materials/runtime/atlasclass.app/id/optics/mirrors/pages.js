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
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>bayangan</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Cermin dan pemantulan", sub: "cermin datar, cermin bola, dan cermin sudut",
    body: `
      <p class="lede">Cermin mengirim setiap sinar kembali menurut hukum pemantulan, θ<sub>i</sub> = θ<sub>r</sub>. Lengkungkan cermin itu, dan sinar-sinar dari satu titik benda dapat dibuat bertemu lagi di satu titik: sebuah bayangan.</p>
      <p>Pada gambar, panah merah bergeser sepanjang sumbu cermin cekung. Tiga sinar dari ujungnya dipantulkan dan berpotongan di ujung bayangan biru, yang membesar, mengecil, menjadi tegak, dan pindah ke belakang cermin saat benda melewati titik fokus.</p>
      <p>Bab ini dimulai dari cermin datar, lalu mencari di mana cermin lengkung memfokuskan dan di mana aturan itu tidak berlaku, menurunkan persamaan cermin untuk setiap kasus, dan diakhiri dengan cermin yang mengirim cahaya lurus kembali ke asalnya.</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "Cermin cekung membentuk bayangan",
  },
  {
    kicker: '2.1', title: "Cermin datar", sub: "seberapa tinggi cermin harus dibuat",
    body: `
      <p class="lede">Sinar dari setiap titik benda dipantulkan oleh cermin datar dan menyebar. Jika ditelusuri mundur, mereka bertemu di satu titik di belakang cermin, sejauh di belakang seperti benda di depannya: <b>bayangan maya</b>, tegak dan berukuran sama.</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad M = 1`)}</div>
      <p>Bayangan terbalik dari depan ke belakang, bukan dari kiri ke kanan: tangan yang menunjuk ke cermin memiliki bayangan yang menunjuk keluar dari cermin. Itulah sebabnya tulisan terbaca terbalik di cermin.</p>
      <p><b>Seberapa tinggi cermin yang kamu perlukan untuk melihat seluruh dirimu?</b> Pada gambar, seseorang setinggi ${M.PERSON.h} cm, matanya pada ${M.PERSON.eye} cm, berdiri di depan cermin dinding. Sinar dari puncak kepala mencapai mata dengan dipantulkan di tengah-tengah antara kedua ketinggian itu, pada ${M.TOP_HIT} cm; sinar dari kaki dipantulkan di tengah-tengah antara lantai dan mata, pada ${M.FOOT_HIT} cm. Cermin hanya memerlukan potongan di antaranya:</p>
      <div class="eq">${tex(String.raw`${M.TOP_HIT} - ${M.FOOT_HIT} = ${M.MIRROR_NEED}\ \text{cm} = \tfrac{1}{2}\,(${M.PERSON.h}\ \text{cm})`)}</div>
      <p>Setengah tinggi badanmu, dan jaraknya tidak berpengaruh: saat orang itu berjalan dari ${M.PL.lo} sampai ${M.PL.hi} cm jauhnya, kedua titik pantul tetap di tempatnya.</p>
      <p>Dua fakta lagi mengikuti dari θ<sub>i</sub> = θ<sub>r</sub>. Memutar cermin sebesar sudut φ memutar sinar pantul sebesar 2φ, itulah cara pemindai laser dan galvanometer lama memperbesar putaran kecil. Dan dua cermin yang membentuk sudut α menghasilkan 360°/α − 1 bayangan bila hasilnya bilangan bulat: ${M.imagesOf(90)} pada 90°, ${M.imagesOf(60)} pada 60°.</p>
    `,
    cam: { target: [ST.plane, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'need', look: {}, scene: 'plane',
    fig: "Cermin setengah tinggi badanmu",
  },
  {
    kicker: '2.2', title: "Cermin bola dan hampiran paraksial", sub: "tempat sinar-sinar sejajar bertemu, hampir",
    body: `
      <p class="lede">Cermin bola cekung berjari-jari <i>R</i> memiliki pusat kelengkungan <i>C</i> sejauh <i>R</i> di depannya. Setiap garis normal pada cermin melalui <i>C</i>, sehingga hukum pemantulan dapat diterapkan di mana pun pada cermin itu.</p>
      <p>Sinar sejajar sumbu pada ketinggian <i>h</i> mengenai cermin di tempat garis normalnya membuat sudut θ dengan sumbu, sin θ = <i>h</i>/<i>R</i>. Ia dipantulkan pada θ di sisi lain garis normal dan memotong sumbu sejauh <i>R</i>/(2 cos θ) dari <i>C</i>, sehingga, diukur dari cermin,</p>
      <div class="eq">${tex(String.raw`x = R - \frac{R}{2\cos\theta}`)}</div>
      <p>Untuk sinar yang dekat dengan sumbu (sinar <b>paraksial</b>), cos θ ≈ 1 dan semuanya berpotongan di <b>titik fokus</b> <i>F</i>:</p>
      <div class="eq">${tex(String.raw`f = \frac{R}{2} = \frac{${M.R}\ \text{cm}}{2} = ${M.F}\ \text{cm}`)}</div>
      <p>Lebih jauh ke luar, mereka berpotongan sebelum <i>F</i>. Sinar pada <i>h</i> = ${M.CA.ex} cm pada cermin ${M.R} cm ini berpotongan pada ${M.crossAt(M.CA.ex).toFixed(2)} cm, ${M.LSA(M.CA.ex).toFixed(2)} cm lebih dekat ke cermin. Keburaman ini adalah <b>aberasi bola</b>; selubung terang yang digambar oleh sinar-sinar yang berpotongan adalah <b>kaustik</b>, lengkung cahaya di dasar cangkir kopi. Pada gambar, bukaan melebar dari ${M.CA.lo} ke ${M.CA.hi} cm dan sinar tepi (merah) bergeser menjauhi <i>F</i>.</p>
      <p>Cermin <b>parabola</b>, dengan kedalaman <i>h</i>²/(4<i>f</i>) pada ketinggian <i>h</i>, mengirim setiap sinar yang sejajar sumbunya melalui satu titik. Di dekat sumbu, parabola dan bola berjari-jari 2<i>f</i> sesuai, itulah sebabnya aturan paraksial di bawah berlaku untuk keduanya. Cermin teleskop besar berbentuk parabola (atau bentuk yang lebih rumit); lampu depan mobil memakai bentuk yang sama secara terbalik, dengan bohlam di <i>F</i>.</p>
    `,
    cam: { target: [ST.caustic - 4.4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'edge', look: {}, scene: 'caustic',
    fig: "Aberasi bola",
  },
  {
    kicker: '2.3', title: "Cermin cekung dan persamaan cermin", sub: "satu persamaan untuk setiap kasus",
    body: `
      <p class="lede">Tiga <b>sinar utama</b> dari ujung benda menentukan letak bayangannya: satu sejajar sumbu dipantulkan melalui <i>F</i>; satu melalui <i>F</i> dipantulkan sejajar; satu ke titik puncak dipantulkan simetris terhadap sumbu.</p>
      <p>Segitiga-segitiga sebangun pada diagram itu memberikan, untuk sinar paraksial, <b>persamaan cermin</b> dan <b>pembesaran</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f} = \frac{2}{R}, \qquad M = \frac{h_i}{h_o} = -\frac{s_i}{s_o}`)}</div>
      <p>Tanda: <i>s</i><sub>i</sub> > 0 adalah bayangan nyata di depan cermin, <i>s</i><sub>i</sub> < 0 bayangan maya di belakangnya; <i>M</i> < 0 berarti terbalik. Dengan <i>f</i> = +${M.F} cm dan benda pada ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Di luar <i>C</i>, bayangan nyata, terbalik, dan diperkecil; di <i>C</i> berukuran sama; di antara <i>C</i> dan <i>F</i> diperbesar; di <i>F</i> sinar keluar sejajar dan tidak ada bayangan; di dalam <i>F</i> bayangan maya, tegak, dan diperbesar. Kasus terakhir itu adalah cermin cukur atau cermin rias.</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvRay1', look: {}, scene: 'concave',
    fig: "Sebuah cermin cekung",
  },
  {
    kicker: '2.4', title: "Cermin cembung", sub: "pandangan lebih luas, bayangan lebih kecil",
    body: `
      <p class="lede">Cermin <b>cembung</b> menonjol ke arah benda. Sinar-sinar sejajar dipantulkan seolah-olah berasal dari titik fokus di belakangnya, sehingga jarak fokusnya negatif: <i>f</i> = −<i>R</i>/2 = ${f(CX.f, 0)} cm di sini.</p>
      <p>Persamaan cermin yang sama berlaku. Untuk benda sejauh ${g(CX.ex)} cm:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>Untuk setiap benda nyata, 1/<i>s</i><sub>i</sub> = 1/<i>f</i> − 1/<i>s</i><sub>o</sub> negatif, sehingga cermin cembung selalu membentuk bayangan <b>maya, tegak, dan diperkecil</b> di antara cermin dan <i>F</i>. Sebagai gantinya, ia menunjukkan bidang pandang yang luas: cermin pengaman toko dan kaca spion samping mobil.</p>
      <p>Kaca spion samping yang umum memiliki <i>R</i> ≈ ${g(M.CAR.R / 100)} m, sehingga <i>f</i> = ${f(M.CAR_F / 100, 1)} m. Mobil yang berada ${g(M.CAR.so / 100)} m di belakang tampak pada <i>s</i><sub>i</sub> = ${f(M.CAR_SI / 100, 2)} m dengan <i>M</i> = ${M.CAR_M.toFixed(4)}: bayangan 1/${(1 / M.CAR_M).toFixed(0)} ukuran mobil, lebih kecil daripada yang akan ditunjukkan cermin datar. Otak menilai jarak dari ukuran, sehingga ia menempatkan mobil lebih jauh daripada sebenarnya; karena itu ada peringatan yang tercetak pada kaca: objek di cermin lebih dekat daripada yang tampak.</p>
    `,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "Sebuah cermin cembung",
  },
  {
    kicker: '2.5', title: "Cermin sudut dan retroreflektor", sub: "mengirim cahaya lurus kembali",
    body: `
      <p class="lede">Setiap pemantulan membalik komponen sinar sepanjang garis normal cermin. Dua pemantulan berturut-turut, dari cermin-cermin yang bertemu pada sudut α, membelokkan sinar dengan sudut tetap dari arah mana pun ia datang:</p>
      <div class="eq">${tex(String.raw`\delta = 360^\circ - 2\alpha`)}</div>
      <p>Pada gambar, sudut antara kedua cermin bergerak dari ${M.CO.lo}° ke ${M.CO.hi}°, dan sinar biru yang keluar berayun dua kali lebih besar. Pada α = 90°, deviasinya ${M.deviationOf(90)}°: sinar keluar tepat antisejajar dengan arah datangnya, berapa pun sudutnya, selama ia mengenai kedua cermin.</p>
      <p>Tiga cermin yang bertemu siku-siku, <b>kubus sudut</b>, melakukan hal yang sama dalam tiga dimensi: setiap pemantulan membalik satu komponen arah, sehingga (<i>x</i>, <i>y</i>, <i>z</i>) menjadi (−<i>x</i>, −<i>y</i>, −<i>z</i>). Reflektor sepeda dan rambu jalan memakai susunan kubus sudut kecil, dan susunan kubus sudut yang ditinggalkan di Bulan oleh Apollo 11, 14, dan 15 masih memantulkan kembali pulsa laser yang ditembakkan dari Bumi. Mengukur waktu pergi-pulang mengukur jarak Bumi–Bulan hingga ketelitian milimeter, dan menunjukkan Bulan menjauh sekitar 3.8 cm per tahun.</p>
    `,
    cam: { target: [ST.corner + 2.2, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'cornerRay', look: {}, scene: 'corner',
    fig: "Dua cermin dengan sudut",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${x.toFixed(1)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['R', cm(M.R)]] },
    [`${p}Object`]: { text: `Benda: panah merah setinggi ${O.h} cm pada sumbu. Ia bergeser masuk dan keluar, berhenti pada ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "Bayangan ujung anak panah adalah tempat sinar-sinar dari ujung itu bertemu (nyata, garis tegas) atau tampak berasal darinya saat ditelusuri ke belakang (maya, pucat).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  wall: { text: "Dinding tempat cermin digantung. Hanya bagian di antara kedua titik pantul yang perlu berupa cermin.", facts: () => [] },
  need: { text: `Cermin yang kamu perlukan: dari ${M.FOOT_HIT} cm (setengah jalan ke matamu) sampai ${M.TOP_HIT} cm (setengah jalan antara matamu dan puncak kepalamu). Tingginya setengah tinggi badanmu dan tidak bergantung pada seberapa jauh kamu berdiri.`, facts: () => [["tepi bawah", `${M.FOOT_HIT} cm`], ["tepi atas", `${M.TOP_HIT} cm`], ['length', `${M.MIRROR_NEED} cm`]] },
  person: { text: `Seseorang setinggi ${M.PERSON.h} cm dengan mata pada ${M.PERSON.eye} cm, berjalan mendekati dan menjauhi cermin.`, facts: s => fx(s, 'plane', c => [['distance', cm(M.planeD(c))]]) },
  mirrorImage: { text: "Bayangan: maya, tegak, berukuran sama, sejauh di belakang cermin seperti orang itu di depannya.", facts: s => fx(s, 'plane', c => [["<i>s</i><sub>i</sub>", cm(-M.planeD(c))], ['M', '1']]) },
  sightRays: { text: "Sinar dari puncak kepala dan dari kaki yang mencapai mata. Masing-masing dipantulkan di tempat garis dari mata ke titik bayangan itu memotong cermin.", facts: () => [["sinar atas dipantulkan pada", `${M.TOP_HIT} cm`], ["sinar kaki dipantulkan pada", `${M.FOOT_HIT} cm`]] },
  sphere: { text: `Cermin bola cekung, jari-jari ${M.R} cm. Semua garis normalnya melalui pusat kelengkungan C.`, facts: () => [['R', cm(M.R)], ["f = R/2", cm(M.F)]] },
  focus: { text: "Titik fokus paraksial F, setengah jalan dari cermin ke C, dan C sendiri. Sinar yang dekat dengan sumbu memotong sumbu di F.", facts: () => [['F', `${M.F} cm dari cermin`], ['C', `${M.R} cm`]] },
  parallel: { text: "Sinar-sinar yang tiba sejajar sumbu pada ketinggian yang tersebar di seluruh bukaan cermin. Masing-masing mematuhi θ_i = θ_r terhadap garis normalnya sendiri.", facts: s => fx(s, 'caustic', c => [['half-opening', cm(M.capOf(c))]]) },
  edge: { text: "Sinar tepi, yang terjauh dari sumbu. Mereka memotongnya sebelum F: aberasi bola.", facts: s => fx(s, 'caustic', c => { const h = M.capOf(c); return [['height', cm(h)], ["memotong pada", `${M.crossAt(h).toFixed(2)} cm`], ["kurang dari F sebesar", `${M.LSA(h).toFixed(2)} cm`]]; }) },
  ...imagePlates('cv', 'concave', CV, `Cermin cekung, jari-jari ${M.R} cm. Sinar paraksial yang sejajar sumbu dipantulkan melalui F, ${M.F} cm di depan.`,
    ["Tiba sejajar sumbu dan dipantulkan melalui F (atau, dengan benda di dalam F, menjauh seolah-olah dari titik di belakang).", "Melalui F (atau, dengan benda di dalam F, datang dari arah F) dan dipantulkan sejajar sumbu.", "Mengenai titik puncak, tempat garis normalnya adalah sumbu, sehingga dipantulkan pada sudut yang sama di sisi lain."]),
  ...imagePlates('cx', 'convex', CX, `Cermin cembung, jari-jari ${M.R} cm, titik fokusnya ${M.F} cm di belakangnya: f = ${f(CX.f, 0)} cm.`,
    ["Tiba sejajar sumbu dan dipantulkan seolah-olah datang dari F di belakang cermin.", "Menuju F di belakang cermin dan dipantulkan sejajar sumbu.", "Mengenai titik puncak dan dipantulkan dengan sudut yang sama di sisi lain sumbu."]),
  mirrorA: { text: "Cermin A, di sepanjang dasar papan. Sinar mengenainya lebih dahulu.", facts: () => [] },
  mirrorB: { text: "Cermin B, berengsel pada A di titik puncak. Sudut di antara keduanya bergerak maju mundur.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))]]) },
  cornerRay: { text: "Sinar: masuk (merah), dari A, dari B, dan keluar (biru). Dua pemantulan membelokkannya sebesar 360° − 2α, berapa pun arah awalnya.", facts: s => fx(s, 'corner', c => { const a = M.cornerAngle(c); return [['α', deg(a)], ['reflections', `${M.cornerPath(a).hits}`], ["dibelokkan sebesar", deg(M.turned(a))]]; }) },
  cornerAngle: { text: "Sudut α di antara kedua cermin. Pada 90°, sinar kembali lurus.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))], ["360° − 2α", deg(M.deviationOf(M.cornerAngle(c)))]]) },
};
