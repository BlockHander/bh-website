// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Gaya dan magnet", sub: "dorongan, tarikan, keseimbangan, dan magnet",
    body: `
      <p class="lede"><b>Gaya</b> adalah dorongan atau tarikan. Gaya bisa membuat benda mulai bergerak, berhenti, bergerak lebih cepat, bergerak lebih lambat, dan berbelok.</p>
      <p>Pada gambar, dua regu menarik sebuah tali. Selama tarikannya sama besar, tali tetap diam. Ketika anak kelima bergabung di satu sisi, tali bergerak ke arah sisi itu.</p>`,
    cam: { target: [ST.tug, 1.4, 0], az: -14, el: 12, dist: 34 }, lit: 'rope1', look: {}, scene: 'tug',
    fig: "Tarik tambang",
  },
  {
    kicker: "1.1 · Kelas 3", title: "Dorongan dan tarikan", sub: "setiap gaya punya kekuatan dan arah",
    body: `
      <p class="lede">Setiap gaya punya <b>kekuatan</b> dan <b>arah</b>. Kita menggambarnya sebagai anak panah: anak panah menunjuk arah gaya, dan anak panah yang lebih panjang berarti gaya yang lebih kuat.</p>
      <p>Bola menggelinding lurus. Tidak ada yang membelokkannya sampai ada dorongan dari samping. Dorongan itu mengubah <b>arah</b>-nya, dan bola menggelinding pergi sekitar ${M.TURN}°.</p>
      <p>Dorongan searah dengan gerak bola akan membuatnya lebih cepat. Dorongan yang berlawanan dengan geraknya akan memperlambat atau menghentikannya.</p>`,
    cam: { target: [ST.push, 0.6, -1], az: -18, el: 42, dist: 30 }, lit: 'push2', look: {}, scene: 'push',
    fig: "Dorongan membelokkan bola yang menggelinding",
  },
  {
    kicker: "1.2 · Kelas 3", title: "Gaya seimbang dan gaya tidak seimbang", sub: "tarikan yang sama saling meniadakan; tarikan yang tidak sama menggerakkan benda",
    body: `
      <p class="lede">Ketika gaya-gaya pada sebuah benda sama besar dan berlawanan arah, gaya-gaya itu <b>seimbang</b>. Benda itu tidak mulai bergerak.</p>
      <p>Di sini setiap anak menarik sama kuat. ${M.LEFT} menarik ke kiri dan ${M.RIGHT} menarik ke kanan: seimbang, dan bendera tetap berada di atas garis tengah.</p>
      <p>Lalu anak kelima bergabung dengan regu kanan. Sekarang ${M.RIGHT2} menarik ke kanan dan hanya ${M.LEFT} menarik ke kiri. Gaya-gaya itu <b>tidak seimbang</b>, sehingga tali bergerak ke kanan.</p>
      <p>Buku di atas meja juga mengalami gaya yang seimbang: gravitasi menariknya ke bawah, dan meja mendorongnya ke atas sama kuat.</p>`,
    cam: { target: [ST.tug, 1.6, 0], az: 0, el: 8, dist: 32 }, lit: 'forces1', look: {}, scene: 'tug',
    fig: "Empat lawan empat, lalu empat lawan lima",
  },
  {
    kicker: '1.3 · Grade 3', title: "Gerak yang berpola", sub: "ketika gerak berulang, kamu bisa meramalkannya",
    body: `
      <p class="lede">Beberapa gerak berulang dalam sebuah <b>pola</b>. Jika kamu bisa melihat polanya, kamu bisa meramalkan apa yang terjadi berikutnya.</p>
      <p>Ayunan dengan rantai sepanjang sekitar ${M.LEN} meter bergerak pergi dan kembali kira-kira sekali setiap ${M.PERIOD} detik. Ayunan itu melambat di setiap ujung, berhenti sebentar, lalu kembali.</p>
      <p>Jadi kamu bisa meramalkan: ${M.PREDICT_N} ayunan memakan waktu sekitar ${M.PREDICT_T} detik. Pola lain yang bisa kamu ramalkan: bola yang menggelinding menuruni papan miring, jungkat-jungkit yang naik turun, gasing yang berputar.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 10, el: 6, dist: 26 }, lit: 'bob3', look: {}, scene: 'swing',
    fig: "Ayunan yang menjaga iramanya",
  },
  {
    kicker: '1.4 · Grade 3', title: "Magnet dan listrik statis", sub: "gaya yang bekerja tanpa bersentuhan",
    body: `
      <p class="lede"><b>Magnet</b> menarik besi dan baja tanpa menyentuhnya. Magnet tidak menarik kayu, plastik, kertas, kaca, atau aluminium.</p>
      <p>Setiap magnet punya <b>kutub utara</b> dan <b>kutub selatan</b>. Kutub yang berlawanan <b>tarik-menarik</b> (menarik satu sama lain). Kutub yang sama <b>tolak-menolak</b> (saling mendorong). Pada gambar, magnet yang bebas meluncur masuk, dibalik, lalu terdorong menjauh.</p>
      <p>Gayanya lebih kuat ketika magnet-magnet lebih dekat. Sebuah kelas menguji satu magnet melalui tumpukan kertas (hasil rekaan):</p>
      ${rows(['gap', "klip kertas yang tertahan"], M.CLIPS.map(([cm, n]) => [`${cm} cm`, String(n)]))}
      <p><b>Listrik statis</b> juga bekerja tanpa bersentuhan. Gosokkan balon pada rambutmu, dan balon itu menarik rambutmu ke arahnya.</p>`,
    cam: { target: [ST.magnets + 1.6, 1, 0], az: -8, el: 18, dist: 28 }, lit: 'magB4', look: {}, scene: 'magnets',
    fig: "Dua magnet batang",
  },
  {
    kicker: "1.5 · Kelas 3", title: "Memecahkan masalah dengan magnet", sub: "kriteria, batasan, dan pengujian",
    body: `
      <p class="lede">Insinyur memecahkan masalah. Pertama-tama mereka mendaftar <b>kriteria</b> (hal yang harus dilakukan rancangan itu) dan <b>batasan</b> (keterbatasannya, seperti biaya atau bahan).</p>
      <p>Masalah: pintu lemari terus terbuka sendiri. Sebuah kelas merencanakan pengait magnet (angka rekaan).</p>
      <ul class="rules">
        <li>Kriteria: cukup kuat untuk menjaga pintu tetap tertutup (menahan paling sedikit ${M.NEED.min} klip kertas), tetapi mudah dibuka oleh anak (menahan tidak lebih dari ${M.NEED.max}).</li>
        <li>Batasan: harganya tidak lebih dari $${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'magnet', "klip yang tertahan", 'cost'], M.DESIGNS.map(([n, m, k, c]) => [n, m, String(k), `$${c}`]))}
      <p>Mereka menguji setiap rancangan dengan cara yang sama. Hanya rancangan ${M.BEST} yang memenuhi semua kriteria dan batasan itu.</p>`,
    cam: { target: [ST.latch + 0.6, 1.5, 0.8], az: 28, el: 18, dist: 24 }, lit: 'magnet5', look: {}, scene: 'latch',
    fig: "Sebuah pengait magnet",
  },
];

export const PLATES = {
  floor1: { text: "Tanah, dengan garis yang menandai bagian tengah.", facts: () => [] },
  rope1: { text: "Tali. Bendera merahnya menunjukkan ke arah mana tali bergerak.", facts: s => [['moved', `${M.shift(s.c).toFixed(1)} m ke kanan`]] },
  left1: { text: `${M.LEFT} anak menarik ke kiri, masing-masing sama kuat.`, facts: () => [['pullers', String(M.LEFT)]] },
  right1: { text: "Regu kanan. Anak berbaju merah bergabung di tengah permainan.", facts: s => [['pullers', String(M.pullsAt(s.c)[1])]] },
  forces1: { text: "Kedua tarikan sebagai anak panah. Anak panah yang sama panjang berarti seimbang. Anak panah merah muncul ketika satu sisi lebih kuat.", facts: s => { const [l, r] = M.pullsAt(s.c); return [['left', String(l)], ['right', String(r)], ['forces', l === r ? 'balanced' : 'unbalanced']]; } },
  floor2: { text: "Lantai datar. Tidak ada apa pun di atasnya yang membelokkan bola.", facts: () => [] },
  ball2: { text: "Bola terus menggelinding lurus sampai ada gaya yang mengubah geraknya.", facts: () => [["dibelokkan oleh dorongan", `${M.TURN}°`]] },
  path2: { text: "Lintasannya: garis lurus, berbelok di tempat dorongan datang, lalu garis lurus yang baru.", facts: () => [] },
  push2: { text: "Dorongan dari samping. Arahnya menentukan ke mana bola berbelok.", facts: () => [] },
  motion2: { text: "Anak panah biru menunjukkan ke arah mana bola bergerak.", facts: () => [] },
  frame3: { text: "Rangka ayunan menahan ujung atas rantai agar tetap diam.", facts: () => [] },
  bob3: { text: `Sebuah ayunan dengan rantai ${M.LEN} m. Ayunan itu menjaga irama yang sama setiap kali.`, facts: s => [["satu ayunan", `sekitar ${M.PERIOD} s`], ["ayunan sejauh ini", String(M.swingsDone(s.c))]] },
  ends3: { text: "Kedua ujung ayunan. Ayunan berhenti sebentar di setiap ujung.", facts: () => [["keluar dari posisi lurus ke bawah", `${M.AMP}°`]] },
  table4: { text: "Meja yang licin, sehingga magnet bisa meluncur.", facts: () => [] },
  magA4: { text: "Sebuah magnet batang yang ditahan diam. Kutub utaranya (merah) menghadap ke kanan.", facts: () => [] },
  magB4: { text: "Sebuah magnet yang bebas meluncur. Kutub selatan menghadap utara: magnet tertarik masuk. Setelah dibalik, kutub utara menghadap utara: magnet terdorong menjauh.", facts: s => [["kutub yang berhadapan", M.attracts(s.c) ? "S dan N" : "N dan N"], ['force', M.attracts(s.c) ? 'attract' : 'repel']] },
  force4: { text: "Gaya magnet pada magnet yang bebas. Gayanya lebih kuat ketika magnet-magnet lebih dekat.", facts: () => M.CLIPS.map(([cm, n]) => [`jarak ${cm} cm`, `${n} clips`]) },
  cabinet5: { text: "Sebuah lemari yang pintunya tidak mau tetap tertutup.", facts: () => [] },
  magnet5: { text: `Magnet pengait, rancangan ${M.BEST}: cukup kuat menahan pintu, mudah dibuka.`, facts: () => { const d = M.DESIGNS.find(x => x[0] === M.BEST); return [["klip yang tertahan", String(d[2])], ['cost', `$${d[3]}`]]; } },
  door5: { text: "Pintu. Sebuah pelat baja di tepinya tertarik ke magnet.", facts: s => [['door', M.doorOpen(s.c) < 0.02 ? 'shut' : 'open']] },
};
