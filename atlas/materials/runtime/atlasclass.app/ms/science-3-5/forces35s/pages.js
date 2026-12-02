// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Daya dan magnet", sub: "tolakan, tarikan, keseimbangan dan magnet",
    body: `
      <p class="lede"><b>Daya</b> ialah tolakan atau tarikan. Daya membuat benda mula bergerak, berhenti, bertambah laju, bertambah perlahan dan membelok.</p>
      <p>Dalam rajah, dua pasukan menarik sebatang tali. Selagi tarikan sama, tali kekal diam. Apabila seorang kanak-kanak kelima menyertai satu pihak, tali bergerak ke arah itu.</p>`,
    cam: { target: [ST.tug, 1.4, 0], az: -14, el: 12, dist: 34 }, lit: 'rope1', look: {}, scene: 'tug',
    fig: "Tarik tali",
  },
  {
    kicker: "1.1 · Gred 3", title: "Tolakan dan tarikan", sub: "setiap daya mempunyai kekuatan dan arah",
    body: `
      <p class="lede">Setiap daya mempunyai <b>kekuatan</b> dan <b>arah</b>. Kita melukisnya sebagai anak panah: anak panah menunjuk arah daya, dan anak panah yang lebih panjang bermaksud daya yang lebih kuat.</p>
      <p>Bola bergolek dalam garis lurus. Tiada apa yang membeloknya sehingga tolakan datang dari sisi. Tolakan itu mengubah <b>arah</b>nya, dan ia bergolek pergi pada kira-kira ${M.TURN}°.</p>
      <p>Tolakan pada arah yang sama dengan gerakan bola akan menambah lajunya. Tolakan yang berlawanan dengan gerakannya akan memperlahankan atau menghentikannya.</p>`,
    cam: { target: [ST.push, 0.6, -1], az: -18, el: 42, dist: 30 }, lit: 'push2', look: {}, scene: 'push',
    fig: "Tolakan membelokkan bola yang bergolek",
  },
  {
    kicker: "1.2 · Gred 3", title: "Daya seimbang dan tidak seimbang", sub: "tarikan yang sama saling membatalkan; tarikan yang tidak sama menggerakkan benda",
    body: `
      <p class="lede">Apabila daya pada sesuatu benda sama dan berlawanan, daya itu <b>seimbang</b>. Benda itu tidak mula bergerak.</p>
      <p>Di sini setiap kanak-kanak menarik sama kuat. ${M.LEFT} menarik ke kiri dan ${M.RIGHT} menarik ke kanan: seimbang, dan bendera kekal di atas garisan tengah.</p>
      <p>Kemudian seorang kanak-kanak kelima menyertai pasukan kanan. Kini ${M.RIGHT2} menarik ke kanan dan hanya ${M.LEFT} menarik ke kiri. Daya itu <b>tidak seimbang</b>, jadi tali bergerak ke kanan.</p>
      <p>Buku di atas meja juga mempunyai daya seimbang: graviti menariknya ke bawah, dan meja menolaknya ke atas sama kuat.</p>`,
    cam: { target: [ST.tug, 1.6, 0], az: 0, el: 8, dist: 32 }, lit: 'forces1', look: {}, scene: 'tug',
    fig: "Empat lawan empat, kemudian empat lawan lima",
  },
  {
    kicker: '1.3 · Grade 3', title: "Gerakan berpola", sub: "apabila gerakan berulang, anda boleh meramalkannya",
    body: `
      <p class="lede">Sesetengah gerakan berulang dalam satu <b>pola</b>. Jika anda dapat melihat polanya, anda boleh meramalkan apa yang seterusnya.</p>
      <p>Buaian pada rantai sepanjang kira-kira ${M.LEN} meter berayun keluar dan balik kira-kira sekali setiap ${M.PERIOD} saat. Ia perlahan di setiap hujung, berhenti seketika dan kembali.</p>
      <p>Jadi anda boleh meramal: ${M.PREDICT_N} ayunan mengambil masa kira-kira ${M.PREDICT_T} saat. Pola lain yang boleh anda ramal: bola yang bergolek menuruni lereng, jongkang-jongket yang naik dan turun, gasing yang berpusing.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 10, el: 6, dist: 26 }, lit: 'bob3', look: {}, scene: 'swing',
    fig: "Buaian yang menjaga rentaknya",
  },
  {
    kicker: '1.4 · Grade 3', title: "Magnet dan elektrik statik", sub: "daya yang bertindak tanpa bersentuhan",
    body: `
      <p class="lede"><b>Magnet</b> menarik besi dan keluli tanpa menyentuhnya. Ia tidak menarik kayu, plastik, kertas, kaca atau aluminium.</p>
      <p>Setiap magnet mempunyai <b>kutub utara</b> dan <b>kutub selatan</b>. Kutub yang berlawanan <b>menarik</b> (tertarik bersama). Kutub yang sama <b>menolak</b> (tertolak berpisah). Dalam rajah, magnet bebas itu menggelongsor masuk, dipusingkan, dan ditolak pergi.</p>
      <p>Daya itu lebih kuat apabila magnet lebih dekat. Sebuah kelas menguji satu magnet melalui timbunan kertas (keputusan rekaan):</p>
      ${rows(['gap', "klip kertas yang dipegang"], M.CLIPS.map(([cm, n]) => [`${cm} cm`, String(n)]))}
      <p><b>Elektrik statik</b> juga bertindak tanpa bersentuhan. Gosok belon pada rambut anda, dan belon itu menarik rambut anda ke arahnya.</p>`,
    cam: { target: [ST.magnets + 1.6, 1, 0], az: -8, el: 18, dist: 28 }, lit: 'magB4', look: {}, scene: 'magnets',
    fig: "Dua magnet bar",
  },
  {
    kicker: "1.5 · Tahun 3", title: "Menyelesaikan masalah dengan magnet", sub: "kriteria, kekangan dan ujian",
    body: `
      <p class="lede">Jurutera menyelesaikan masalah. Mula-mula mereka menyenaraikan <b>kriteria</b> (apa yang mesti dilakukan oleh reka bentuk) dan <b>kekangan</b> (had, seperti kos atau bahan).</p>
      <p>Masalah: pintu kabinet sentiasa terbuka. Sebuah kelas merancang selak magnet (nombor rekaan).</p>
      <ul class="rules">
        <li>Kriteria: cukup kuat untuk memastikan pintu tertutup (memegang sekurang-kurangnya ${M.NEED.min} klip kertas), tetapi mudah dibuka oleh kanak-kanak (memegang tidak lebih daripada ${M.NEED.max}).</li>
        <li>Kekangan: berharga tidak lebih daripada $${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'magnet', "klip yang dipegang", 'cost'], M.DESIGNS.map(([n, m, k, c]) => [n, m, String(k), `$${c}`]))}
      <p>Mereka menguji setiap reka bentuk dengan cara yang sama. Hanya reka bentuk ${M.BEST} yang memenuhi setiap kriteria dan kekangan itu.</p>`,
    cam: { target: [ST.latch + 0.6, 1.5, 0.8], az: 28, el: 18, dist: 24 }, lit: 'magnet5', look: {}, scene: 'latch',
    fig: "Selak magnet",
  },
];

export const PLATES = {
  floor1: { text: "Tanah, dengan garisan yang menandakan bahagian tengah.", facts: () => [] },
  rope1: { text: "Tali. Bendera merahnya menunjukkan arah ia bergerak.", facts: s => [['moved', `${M.shift(s.c).toFixed(1)} m ke kanan`]] },
  left1: { text: `${M.LEFT} kanak-kanak menarik ke kiri, masing-masing sama kuat.`, facts: () => [['pullers', String(M.LEFT)]] },
  right1: { text: "Pasukan kanan. Kanak-kanak berpakaian merah menyertai separuh jalan.", facts: s => [['pullers', String(M.pullsAt(s.c)[1])]] },
  forces1: { text: "Dua tarikan sebagai anak panah. Anak panah yang sama panjang seimbang. Anak panah merah muncul apabila satu pihak lebih kuat.", facts: s => { const [l, r] = M.pullsAt(s.c); return [['left', String(l)], ['right', String(r)], ['forces', l === r ? 'balanced' : 'unbalanced']]; } },
  floor2: { text: "Lantai yang rata. Tiada apa-apa di atasnya yang membelokkan bola.", facts: () => [] },
  ball2: { text: "Bola terus bergolek lurus sehingga daya mengubah gerakannya.", facts: () => [["dibelokkan oleh tolakan", `${M.TURN}°`]] },
  path2: { text: "Lintasannya: garis lurus, belokan di tempat tolakan datang, kemudian garis lurus yang baharu.", facts: () => [] },
  push2: { text: "Tolakan, dari sisi. Arahnya menentukan ke mana bola membelok.", facts: () => [] },
  motion2: { text: "Anak panah biru menunjukkan arah bola bergerak.", facts: () => [] },
  frame3: { text: "Rangka set buaian menahan bahagian atas rantai supaya diam.", facts: () => [] },
  bob3: { text: `Buaian pada rantai ${M.LEN} m. Ia mengekalkan rentak yang sama setiap kali.`, facts: s => [["satu ayunan", `kira-kira ${M.PERIOD} s`], ["ayunan setakat ini", String(M.swingsDone(s.c))]] },
  ends3: { text: "Dua hujung ayunan. Ia berhenti seketika di setiap satunya.", facts: () => [["keluar dari kedudukan tegak ke bawah", `${M.AMP}°`]] },
  table4: { text: "Meja yang licin, supaya magnet dapat menggelongsor.", facts: () => [] },
  magA4: { text: "Magnet bar yang dipegang diam. Kutub utaranya (merah) menghadap ke kanan.", facts: () => [] },
  magB4: { text: "Magnet yang bebas menggelongsor. Selatan menghadap utara: ia ditarik masuk. Dipusingkan, utara menghadap utara: ia ditolak pergi.", facts: s => [["kutub yang berhadapan", M.attracts(s.c) ? "S dan N" : "N dan N"], ['force', M.attracts(s.c) ? 'attract' : 'repel']] },
  force4: { text: "Daya magnet pada magnet bebas. Ia lebih kuat apabila magnet lebih dekat.", facts: () => M.CLIPS.map(([cm, n]) => [`jurang ${cm} cm`, `${n} clips`]) },
  cabinet5: { text: "Sebuah kabinet yang pintunya tidak kekal tertutup.", facts: () => [] },
  magnet5: { text: `Magnet selak, reka bentuk ${M.BEST}: cukup kuat untuk memegang pintu, mudah dibuka.`, facts: () => { const d = M.DESIGNS.find(x => x[0] === M.BEST); return [["klip yang dipegang", String(d[2])], ['cost', `$${d[3]}`]]; } },
  door5: { text: "Pintu. Plat keluli di tepinya ditarik ke magnet.", facts: s => [['door', M.doorOpen(s.c) < 0.02 ? 'shut' : 'open']] },
};
