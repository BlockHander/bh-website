// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Struktur badan dan deria", sub: "bahagian yang membantu benda hidup terus hidup",
    body: `
      <p class="lede">Setiap benda hidup dibina daripada bahagian-bahagian. Setiap bahagian mempunyai tugas yang membantunya hidup, membesar dan menghasilkan lebih banyak jenisnya.</p>
      <p>Dalam rajah, air naik dari akar sebuah tumbuhan, melalui batangnya, ke daunnya. Halaman seterusnya melihat ke dalam badan haiwan, mengikuti cahaya masuk ke dalam mata, dan memerhatikan seorang kanak-kanak menangkap bola.</p>`,
    cam: { target: [ST.plant, 1.4, 0], az: -14, el: 10, dist: 26 }, lit: 'flower1', look: {}, scene: 'plant',
    fig: "Tumbuhan berbunga",
  },
  {
    kicker: "6.1 · Gred 4", title: "Bahagian tumbuhan dan tugasnya", sub: "akar, batang, daun, bunga dan duri",
    body: `
      <p class="lede">Bahagian-bahagian tumbuhan bekerjasama untuk memastikannya hidup. Setiap bahagian mempunyai tugasnya sendiri.</p>
      ${rows(['part', "tugasnya"], M.PLANT.map(([a, b]) => [cap(a), b]))}
      <p>Perhatikan air yang berwarna biru. Ia masuk melalui akar, naik ke batang dan keluar ke daun. Sesetengah bahagian ialah struktur <b>luar</b>, seperti duri dan bunga. Yang lain berada di <b>dalam</b>, seperti tiub kecil dalam batang yang membawa air.</p>`,
    cam: { target: [ST.plant, 0.8, 0], az: 12, el: 8, dist: 26 }, lit: 'stem1', look: {}, scene: 'plant',
    fig: "Air naik dalam tumbuhan",
  },
  {
    kicker: "6.2 · Gred 4", title: "Di dalam dan di luar haiwan", sub: "organ yang menjadikan badan berfungsi",
    body: `
      <p class="lede">Haiwan mempunyai bahagian di dalam dan di luar badannya. Setiap satu membantu haiwan itu terus hidup.</p>
      ${rows(['inside', "tugasnya"], M.ORGANS.map(([a, b]) => [cap(a), b]))}
      <p>Dalam rajah, jantung yang merah berdegup dan peparu yang biru dipenuhi udara. Jantung orang dewasa yang berehat berdegup kira-kira ${M.HEART.lo} hingga ${M.HEART.hi} kali seminit.</p>
      <p>Bahagian luar juga membantu: ${M.OUTSIDE.map(([a, b]) => `${a} ${b}`).join('; ')}.</p>`,
    cam: { target: [ST.body, 3.6, 0], az: -10, el: 6, dist: 28 }, lit: 'heart2', look: {}, scene: 'body',
    fig: "Organ di dalam badan",
  },
  {
    kicker: "6.3 · Gred 4", title: "Cara kita melihat", sub: "cahaya dipantulkan oleh benda dan masuk ke mata kita",
    body: `
      <p class="lede">Anda melihat sesuatu objek apabila cahaya dipantulkan oleh objek itu dan masuk ke mata anda.</p>
      <p>Lampu menghasilkan cahayanya sendiri. Epal tidak. Cahaya daripada lampu mengenai epal dan dipantulkan. Sebahagian cahaya itu bergerak masuk ke mata, jadi mata melihat epal itu.</p>
      <p>Kemudian lampu dipadamkan. Tiada cahaya dipantulkan oleh epal, jadi mata tidak melihat apa-apa. Itulah sebabnya anda tidak dapat melihat dalam bilik yang gelap.</p>
      <p>Cahaya sangat laju. Ia bergerak kira-kira ${k(M.LIGHT_KM_S)} kilometer setiap saat.</p>`,
    cam: { target: [ST.see + 0.3, 2.4, 0], az: 0, el: 10, dist: 32 }, lit: 'light3', look: {}, scene: 'see',
    fig: "Lampu, epal, mata",
  },
  {
    kicker: "6.4 · Gred 4", title: "Deria, otak dan tindak balas", sub: "rasa, fikir tentangnya, kemudian bertindak",
    body: `
      <p class="lede">Deria anda mengumpulkan maklumat. Otak anda memahaminya dan memutuskan apa yang hendak dilakukan.</p>
      <p>Lima deria ialah ${M.SENSES.map(([a, b]) => `${a} (${b})`).join(', ')}.</p>
      <p>Dalam rajah, mata melihat sebiji bola. Satu mesej bergerak ke otak. Otak menghantar mesej ke lengan, dan tangan menangkap bola. Semua ini mengambil masa kurang daripada satu saat.</p>
      <p>Otak juga <b>mengingat</b>. Dengan latihan, anda menangkap dengan lebih cepat. Dalam ujian kelas rekaan, sebatang pembaris yang dijatuhkan jatuh kurang jauh pada setiap percubaan sebelum ditangkap:</p>
      ${rows(['try', ...M.TRIES.map((_, i) => i + 1)], [["pembaris jatuh (cm)", ...M.TRIES]])}`,
    cam: { target: [ST.react + 0.5, 2.4, 0], az: -14, el: 8, dist: 24 }, lit: 'nerves4', look: {}, scene: 'react',
    fig: "Melihat bola dan menangkapnya",
  },
];

export const PLATES = {
  soil1: { text: "Tanah menyimpan air dan akar.", facts: () => [] },
  roots1: { text: `Akar: ${M.PLANT[0][1]}.`, facts: () => [] },
  stem1: { text: `Batang ${M.PLANT[1][1]}.`, facts: () => [] },
  thorns1: { text: `Duri ${M.PLANT[4][1]}.`, facts: () => [] },
  leaves1: { text: `Daun ${M.PLANT[2][1]}.`, facts: () => [] },
  flower1: { text: `Bunga ${M.PLANT[3][1]}.`, facts: () => [] },
  water1: { text: "Air daripada tanah, masuk melalui akar dan naik ke batang menuju daun.", facts: () => [] },
  skin2: { text: `Kulit: ${M.OUTSIDE[0][1]}.`, facts: () => [] },
  brain2: { text: `Otak ${M.ORGANS[0][1]}.`, facts: () => [] },
  lungs2: { text: `Peparu ${M.ORGANS[2][1]}.`, facts: () => [["nafas dalam rajah", `${M.perMinute(M.BREATH)} seminit`]] },
  heart2: { text: `Jantung ${M.ORGANS[1][1]}.`, facts: () => [["orang dewasa yang berehat", `${M.HEART.lo}–${M.HEART.hi} degupan seminit`], ["dalam rajah", `${M.perMinute(M.BEAT)} seminit`]] },
  stomach2: { text: `Perut ${M.ORGANS[3][1]}.`, facts: () => [] },
  table3: { text: "Sebuah meja tempat epal diletakkan.", facts: () => [] },
  lamp3: { text: "Lampu menghasilkan cahayanya sendiri.", facts: s => [['lamp', M.lampOn(s.c) ? 'on' : 'off']] },
  apple3: { text: "Epal tidak menghasilkan cahaya sendiri. Kita melihatnya melalui cahaya yang dipantulkan olehnya.", facts: () => [] },
  eye3: { text: "Mata melihat epal hanya apabila cahaya daripada epal masuk ke dalamnya.", facts: s => [["melihat epal", M.lampOn(s.c) ? 'yes' : 'no']] },
  light3: { text: "Cahaya daripada lampu, dipantulkan oleh epal dan masuk ke mata.", facts: () => [['speed', `kira-kira ${k(M.LIGHT_KM_S)} km setiap saat`]] },
  dark3: { text: "Apabila lampu dipadamkan, tiada cahaya dipantulkan oleh epal, jadi tiada apa-apa yang kelihatan.", facts: () => [] },
  kid4: { text: "Seorang kanak-kanak yang hendak menangkap bola.", facts: s => [['now', M.STEP(s.c)]] },
  eyes4: { text: "Mata mengesan bola yang datang.", facts: () => [] },
  arms4: { text: "Lengan dan tangan bergerak apabila otak menghantar mesej kepadanya.", facts: () => [] },
  ball4: { text: "Sebiji bola dibaling ke arah kanak-kanak itu.", facts: () => [] },
  nerves4: { text: "Mesej: dari mata ke otak, kemudian dari otak ke lengan.", facts: s => [['now', M.STEP(s.c)]] },
};
