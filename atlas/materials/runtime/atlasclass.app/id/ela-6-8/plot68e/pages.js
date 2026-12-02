// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const ev = M.EVENTS;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Alur, konflik, dan tokoh", sub: "bagaimana sebuah cerita disusun, dan apa yang menggerakkannya",
    body: `
      <p class="lede">Sebuah cerita adalah rangkaian peristiwa. Sesuatu menekan seorang tokoh, tekanannya bertambah, dan sesuatu harus menyerah.</p>
      <p>Bab ini mengikuti satu cerita pendek, “The Kite.” Nadia, 12 tahun, membuat layang-layang dari rancangan mendiang kakeknya dan menerbangkannya di festival kota. Gambar ini menegakkan tiap peristiwa ceritanya di atas kertas grafik, setinggi ketegangan yang dibawanya.</p>`,
    cam: { target: [ST.arc, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "Alur “The Kite”",
  },
  {
    kicker: "1.1 · Kelas 6", title: "Alur cerita", sub: "pengenalan, konflik menaik, klimaks, konflik menurun, penyelesaian",
    body: `
      <p class="lede">Kebanyakan cerita melewati lima tahap. Bersama-sama, tahap-tahap itu membentuk <b>alur</b>.</p>
      <p><b>Pengenalan</b> memperkenalkan tokoh dan latar: ${ev[0].what}. Pada <b>konflik menaik</b>, komplikasi menambah ketegangan: ${ev[1].what}, lalu ${ev[2].what}, lalu ${ev[3].what}.</p>
      <p><b>Klimaks</b> adalah titik balik, saat ketegangan paling tinggi, ketika konflik utama diputuskan: ${ev[M.CLIMAX].what}. Pada <b>konflik menurun</b>, cerita menangani akibat klimaks: ${ev[5].what}. <b>Penyelesaian</b> merapikan akhir cerita: ${ev[6].what}.</p>
      <p>Tinggi balok pada gambar adalah penilaian, bukan pengukuran. Pembaca bisa berbeda pendapat tentang setegang apa sebuah momen, tetapi klimaks adalah tempat hasilnya ditentukan.</p>`,
    cam: { target: [ST.arc, 0, 0], az: -12, el: 8, dist: 44 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "Lima tahap, tujuh peristiwa",
  },
  {
    kicker: "1.2 · Kelas 6", title: "Konflik", sub: "pergulatan yang menggerakkan alur",
    body: `
      <p class="lede"><b>Konflik</b> adalah pergulatan antara dua kekuatan yang berlawanan. Tanpa konflik, tidak ada yang terjadi.</p>
      <p>Konflik <b>eksternal</b> mempertemukan tokoh dengan sesuatu di luar dirinya: orang lain (<b>tokoh lawan tokoh</b>), kekuatan alam (<b>tokoh lawan alam</b>), atau hukum, adat, atau kelompok (<b>tokoh lawan masyarakat</b>). Konflik <b>internal</b> adalah pergulatan di dalam pikiran tokoh sendiri (<b>tokoh lawan diri sendiri</b>).</p>
      <p>Nadia menghadapi keempatnya. ${M.CONFLICTS.map(c => `Dalam ${c.kind}, ${c.what}.`).join(' ')} Kebanyakan cerita punya satu konflik utama, yaitu konflik yang diselesaikan klimaks. Dalam “The Kite,” konflik itu adalah Nadia melawan angin, dan melawan keraguannya sendiri.</p>`,
    cam: { target: [ST.conflict, 0.5, -1], az: 18, el: 14, dist: 40 }, lit: 'nadia', look: {}, scene: 'conflict',
    fig: "Empat jenis konflik",
  },
  {
    kicker: "1.3 · Kelas 7", title: "Cara unsur cerita saling memengaruhi", sub: "latar, tokoh, dan alur saling membentuk",
    body: `
      <p class="lede">Bagian-bagian sebuah cerita tidak terpisah. Latar dapat menyebabkan peristiwa, peristiwa dapat mengubah tokoh, dan pilihan tokoh mengarahkan alur.</p>
      <p>Dalam “The Kite,” latarnya adalah ${M.ELEMENTS.setting}. ${M.LINKS.map(l => `${l.how[0].toUpperCase()}${l.how.slice(1)}.`).join(' ')}</p>
      <p>Untuk menjelaskan sebuah interaksi, sebutkan kedua unsur dan perubahannya: bukan sekadar “the story is set on a hill,” tetapi “the hill’s wind <i>causes</i> the dive that tests Nadia.” Kata-kata seperti <i>causes</i>, <i>forces</i>, <i>leads to</i>, dan <i>changes</i> (menyebabkan, memaksa, mengarah ke, dan mengubah) menunjukkan hubungannya.</p>`,
    cam: { target: [ST.interact, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'links', look: {}, scene: 'interact',
    fig: "Latar, tokoh, alur",
  },
  {
    kicker: "1.4 · Kelas 6", title: "Cara tokoh berubah", sub: "tokoh dinamis dan statis, serta motifnya",
    body: `
      <p class="lede">Tokoh <b>dinamis</b> berubah dengan cara yang penting selama cerita. Tokoh <b>statis</b> tetap sama.</p>
      <p>Di awal, Nadia meragukan dirinya dan layang-layang yang kuno itu. Di akhir, ia memercayai penilaiannya sendiri. Perubahan itu terjadi pada klimaks, saat ia bertindak sesuai nasihat kakeknya. Ia adalah tokoh dinamis.</p>
      <p>Mrs. Ortiz, juri festival yang ketat, sama ketatnya di akhir seperti di awal. Ia adalah tokoh statis. Tokoh statis bukan tokoh yang lebih lemah: standarnya yang tetap itulah yang membuat kemenangan Nadia bermakna.</p>
      <p>Untuk menelusuri perubahan, bandingkan apa yang dikatakan, dilakukan, dan dipikirkan tokoh di awal dengan hal yang sama di akhir, lalu cari peristiwa yang menyebabkan perbedaannya. Tanyakan juga apa yang diinginkan tokoh itu. <b>Motif</b> Nadia adalah menghormati kakeknya, itulah sebabnya ia berani menjalankan nasihatnya.</p>`,
    cam: { target: [ST.change - 1, -0.8, 0], az: -6, el: 10, dist: 44 }, lit: 'nadia2', look: {}, scene: 'change',
    fig: "Kepercayaan diri dan sikap ketat, dari awal sampai akhir",
  },
  {
    kicker: "1.5 · Kelas 8", title: "Dialog dan kejadian", sub: "baris yang menggerakkan cerita, mengungkap tokoh, atau memaksa sebuah pilihan",
    body: `
      <p class="lede">Dialog yang baik bekerja. Sebuah baris dapat <b>menggerakkan alur</b>, <b>mengungkap tokoh</b>, atau <b>memicu keputusan</b>.</p>
      ${M.PARAS.map(ix => q(ix.map(i => M.DIALOGUE[i]).join(' '))).join('')}
      <p>${M.ROLES.map(r => `Satu baris ${r.role}: ${r.why}.`).join(' ')}</p>
      <p>Saat menjelaskan apa yang dilakukan sebuah baris dialog, kutip baris itu, lalu katakan apa yang berubah karenanya: taruhannya, apa yang kita tahu tentang tokoh, atau apa yang dilakukan tokoh berikutnya.</p>`,
    cam: { target: [ST.dialogue, 0, 0], az: 0, el: 5, dist: 46 }, lit: 'roles', look: {}, scene: 'dialogue',
    fig: "Tiga tugas sebuah baris dialog",
  },
];

export const PLATES = {
  board: { text: "Kertas grafik untuk cerita: di mana tiap peristiwa jatuh, dan setegang apa (sebuah penilaian).", facts: () => [['stages', M.PARTS.join(', ')]] },
  events: { text: "Peristiwa-peristiwa dalam “The Kite,” masing-masing setinggi ketegangannya.", facts: () => [['events', `${ev.length}`]] },
  climax: { text: "Klimaks: titik balik, tempat konflik utama diputuskan.", facts: () => [['event', ev[M.CLIMAX].what]] },
  reader: { text: "Bagian cerita yang sudah dicapai pembaca.", facts: s => { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return [['stage', k < 0 ? "pembukaan" : ev[k].part]]; } },
  nadia: { text: "Nadia, tokoh utama: setiap konflik menekannya.", facts: s => [['now', M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))].kind]] },
  cc: { text: "Theo, saingannya: konflik dengan orang lain.", facts: () => [['type', 'external']] },
  cs: { text: "Keraguannya: konflik di dalam pikirannya sendiri.", facts: () => [['type', 'internal']] },
  cn: { text: "Angin: konflik dengan alam.", facts: () => [['type', 'external']] },
  cy: { text: "Aturan festival dan kerumunan di belakangnya: konflik dengan masyarakat.", facts: () => [['type', 'external']] },
  elements: { text: "Latar dan alur, dua dari unsur cerita.", facts: () => [['setting', M.ELEMENTS.setting], ['plot', M.ELEMENTS.plot]] },
  who: { text: "Tokoh, dibentuk oleh latar dan alur, dan pada gilirannya membentuk alur.", facts: () => [['character', M.ELEMENTS.character]] },
  links: { text: "Satu unsur mengubah unsur lain.", facts: s => { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return [['link', `${L.from} → ${L.to}`]]; } },
  timeline: { text: "Cerita dari awal sampai akhir, satu perhentian untuk tiap peristiwa.", facts: () => [['events', `${ev.length}`]] },
  nadia2: { text: "Kepercayaan diri Nadia (sebuah penilaian): rendah sampai klimaks, tinggi sesudahnya.", facts: s => [['now', M.level(M.NADIA, M.changeAt(M.U(s, 'change'))).toFixed(1)], ["awal → akhir", `${M.NADIA[0]} → ${M.NADIA.at(-1)}`]] },
  ortiz: { text: "Sikap ketat Mrs. Ortiz: sama di setiap perhentian.", facts: () => [["awal → akhir", `${M.ORTIZ[0]} → ${M.ORTIZ.at(-1)}`]] },
  passage: { text: "Tukikan dalam “The Kite,” hampir seluruhnya diceritakan lewat dialog.", facts: () => [['lines', `${M.DIALOGUE.length}`]] },
  roles: { text: "Tiga tugas yang bisa dilakukan sebuah baris dialog.", facts: s => { const r = M.ROLES[M.roleAt(M.U(s, 'dialogue'))]; return [["baris ini", r.role]]; } },
};
