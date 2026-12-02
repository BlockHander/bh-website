// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Struktur tubuh dan indra", sub: "bagian-bagian yang membantu makhluk hidup bertahan hidup",
    body: `
      <p class="lede">Setiap makhluk hidup tersusun dari bagian-bagian. Setiap bagian punya tugas yang membantunya hidup, tumbuh, dan menghasilkan lebih banyak sejenisnya.</p>
      <p>Pada gambar, air naik dari akar sebuah tumbuhan, melewati batangnya, sampai ke daunnya. Halaman-halaman berikutnya melihat bagian dalam tubuh hewan, mengikuti cahaya masuk ke mata, dan memperhatikan seorang anak menangkap bola.</p>`,
    cam: { target: [ST.plant, 1.4, 0], az: -14, el: 10, dist: 26 }, lit: 'flower1', look: {}, scene: 'plant',
    fig: "Tumbuhan berbunga",
  },
  {
    kicker: "6.1 · Kelas 4", title: "Bagian tumbuhan dan tugasnya", sub: "akar, batang, daun, bunga, dan duri",
    body: `
      <p class="lede">Bagian-bagian tumbuhan bekerja sama agar tumbuhan tetap hidup. Setiap bagian punya tugasnya sendiri.</p>
      ${rows(['part', "tugasnya"], M.PLANT.map(([a, b]) => [cap(a), b]))}
      <p>Perhatikan air yang berwarna biru. Air masuk lewat akar, naik ke batang, lalu keluar ke daun. Sebagian bagian adalah struktur <b>luar</b>, seperti duri dan bunga. Yang lain berada di <b>dalam</b>, seperti saluran kecil di batang yang membawa air.</p>`,
    cam: { target: [ST.plant, 0.8, 0], az: 12, el: 8, dist: 26 }, lit: 'stem1', look: {}, scene: 'plant',
    fig: "Air yang naik dalam tumbuhan",
  },
  {
    kicker: "6.2 · Kelas 4", title: "Bagian dalam dan luar hewan", sub: "organ yang menjaga tubuh tetap bekerja",
    body: `
      <p class="lede">Hewan memiliki bagian di dalam dan di luar tubuhnya. Masing-masing membantu hewan itu bertahan hidup.</p>
      ${rows(['inside', "tugasnya"], M.ORGANS.map(([a, b]) => [cap(a), b]))}
      <p>Pada gambar, jantung yang berwarna merah berdetak dan paru-paru yang berwarna biru terisi udara. Jantung orang dewasa yang sedang beristirahat berdetak sekitar ${M.HEART.lo} sampai ${M.HEART.hi} kali per menit.</p>
      <p>Bagian luar juga membantu: ${M.OUTSIDE.map(([a, b]) => `${a} ${b}`).join('; ')}.</p>`,
    cam: { target: [ST.body, 3.6, 0], az: -10, el: 6, dist: 28 }, lit: 'heart2', look: {}, scene: 'body',
    fig: "Organ di dalam tubuh",
  },
  {
    kicker: "6.3 · Kelas 4", title: "Bagaimana kita melihat", sub: "cahaya memantul dari benda dan masuk ke mata kita",
    body: `
      <p class="lede">Kamu melihat sebuah benda ketika cahaya memantul dari benda itu dan masuk ke matamu.</p>
      <p>Lampu menghasilkan cahayanya sendiri. Apel tidak. Cahaya dari lampu mengenai apel lalu memantul. Sebagian cahaya itu merambat masuk ke mata, sehingga mata melihat apel.</p>
      <p>Lalu lampu dimatikan. Tidak ada cahaya yang memantul dari apel, sehingga mata tidak melihat apa-apa. Itulah sebabnya kamu tidak bisa melihat di ruangan yang gelap.</p>
      <p>Cahaya sangat cepat. Cahaya merambat sekitar ${k(M.LIGHT_KM_S)} kilometer setiap detik.</p>`,
    cam: { target: [ST.see + 0.3, 2.4, 0], az: 0, el: 10, dist: 32 }, lit: 'light3', look: {}, scene: 'see',
    fig: "Lampu, apel, mata",
  },
  {
    kicker: "6.4 · Kelas 4", title: "Indra, otak, dan tanggapan", sub: "merasakannya, memikirkannya, lalu bertindak",
    body: `
      <p class="lede">Indramu mengumpulkan informasi. Otakmu memahaminya dan memutuskan apa yang harus dilakukan.</p>
      <p>Kelima indra itu adalah ${M.SENSES.map(([a, b]) => `${a} (${b})`).join(', ')}.</p>
      <p>Pada gambar, mata melihat sebuah bola. Sebuah pesan merambat ke otak. Otak mengirim pesan ke lengan, dan tangan menangkap bola. Semua ini berlangsung kurang dari satu detik.</p>
      <p>Otak juga <b>mengingat</b>. Dengan latihan, kamu menangkap lebih cepat. Dalam sebuah uji coba kelas rekaan, penggaris yang dijatuhkan jatuh makin pendek setiap kali percobaan sebelum tertangkap:</p>
      ${rows(['try', ...M.TRIES.map((_, i) => i + 1)], [["penggaris jatuh (cm)", ...M.TRIES]])}`,
    cam: { target: [ST.react + 0.5, 2.4, 0], az: -14, el: 8, dist: 24 }, lit: 'nerves4', look: {}, scene: 'react',
    fig: "Melihat bola dan menangkapnya",
  },
];

export const PLATES = {
  soil1: { text: "Tanah menahan air dan akar.", facts: () => [] },
  roots1: { text: `Akar: ${M.PLANT[0][1]}.`, facts: () => [] },
  stem1: { text: `Batang ${M.PLANT[1][1]}.`, facts: () => [] },
  thorns1: { text: `Duri ${M.PLANT[4][1]}.`, facts: () => [] },
  leaves1: { text: `Daun ${M.PLANT[2][1]}.`, facts: () => [] },
  flower1: { text: `Bunga ${M.PLANT[3][1]}.`, facts: () => [] },
  water1: { text: "Air dari tanah, masuk lewat akar dan naik melalui batang ke daun.", facts: () => [] },
  skin2: { text: `Kulit: ${M.OUTSIDE[0][1]}.`, facts: () => [] },
  brain2: { text: `Otak ${M.ORGANS[0][1]}.`, facts: () => [] },
  lungs2: { text: `Paru-paru ${M.ORGANS[2][1]}.`, facts: () => [["napas pada gambar", `${M.perMinute(M.BREATH)} per menit`]] },
  heart2: { text: `Jantung ${M.ORGANS[1][1]}.`, facts: () => [["orang dewasa yang beristirahat", `${M.HEART.lo}–${M.HEART.hi} detak per menit`], ["pada gambar", `${M.perMinute(M.BEAT)} per menit`]] },
  stomach2: { text: `Lambung ${M.ORGANS[3][1]}.`, facts: () => [] },
  table3: { text: "Sebuah meja tempat apel diletakkan.", facts: () => [] },
  lamp3: { text: "Lampu menghasilkan cahayanya sendiri.", facts: s => [['lamp', M.lampOn(s.c) ? 'on' : 'off']] },
  apple3: { text: "Apel tidak menghasilkan cahaya sendiri. Kita melihatnya karena cahaya yang memantul darinya.", facts: () => [] },
  eye3: { text: "Mata melihat apel hanya ketika cahaya dari apel masuk ke dalamnya.", facts: s => [["melihat apel", M.lampOn(s.c) ? 'yes' : 'no']] },
  light3: { text: "Cahaya dari lampu, memantul dari apel dan masuk ke mata.", facts: () => [['speed', `sekitar ${k(M.LIGHT_KM_S)} km setiap detik`]] },
  dark3: { text: "Saat lampu mati, tidak ada cahaya yang memantul dari apel, sehingga tidak ada yang terlihat.", facts: () => [] },
  kid4: { text: "Seorang anak yang hendak menangkap bola.", facts: s => [['now', M.STEP(s.c)]] },
  eyes4: { text: "Mata merasakan bola yang datang.", facts: () => [] },
  arms4: { text: "Lengan dan tangan bergerak ketika otak mengirim pesan kepada mereka.", facts: () => [] },
  ball4: { text: "Sebuah bola yang dilempar ke arah anak itu.", facts: () => [] },
  nerves4: { text: "Pesan: dari mata ke otak, lalu dari otak ke lengan.", facts: s => [['now', M.STEP(s.c)]] },
};
