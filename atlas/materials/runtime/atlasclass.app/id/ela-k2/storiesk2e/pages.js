// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The story and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const story = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.TITLE}</b></p><p>${M.STORY.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Membaca cerita", sub: "siapa, di mana, apa yang terjadi, dan mengapa itu penting",
    body: `
      <p class="lede">Sebuah cerita punya orang atau hewan di dalamnya. Ada hal-hal yang terjadi pada mereka.</p>
      ${story}
      <p>Bab ini membaca satu cerita yang sama dengan lima cara.</p>`,
    cam: cam('open', 28, { dy: 0.2, el: 8 }), lit: 'pip0', look: {}, scene: 'open',
    fig: "Peta cerita",
  },
  {
    kicker: "4.1 · Taman Kanak-kanak", title: "Siapa dan di mana", sub: "tokoh dan latar",
    body: `
      <p class="lede"><b>Tokoh</b> adalah siapa yang diceritakan dalam cerita.</p>
      <p>Dalam ${M.TITLE}, tokohnya adalah ${M.CHARACTERS.map(([n, w]) => `${n}, ${w}`).join(', and ')}.</p>
      <p><b>Latar</b> adalah tempat dan waktu cerita terjadi. Di sini latarnya ${M.SETTING.where}, pada ${M.SETTING.when}.</p>`,
    cam: cam('who', 25, { dy: 0.8 }), lit: 'pip1', look: {}, scene: 'who',
    fig: "Cerita, diperagakan",
  },
  {
    kicker: "4.2 · Taman Kanak-kanak dan kelas 1", title: "Awal, tengah, akhir", sub: "menceritakan kembali cerita",
    body: `
      <p class="lede">Untuk <b>menceritakan kembali</b> sebuah cerita, katakan apa yang terjadi secara berurutan.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name[0].toUpperCase() + p.name.slice(1)}:</b> ${p.says}</li>`).join('')}</ul>
      <p>Pakai peristiwa-peristiwa besar. Lewati yang kecil.</p>`,
    cam: cam('bme', 29, { dy: 0.2 }), lit: 'now2', look: {}, scene: 'bme',
    fig: "Tiga kartu cerita",
  },
  {
    kicker: "4.3 · Kelas 1 dan 2", title: "Bagaimana perasaan tokoh", sub: "perasaan berubah ketika sesuatu terjadi",
    body: `
      <p class="lede">Tokoh punya perasaan, sama seperti kamu.</p>
      <p>Pip senang ketika layang-layangnya terbang. Dia sedih ketika layang-layangnya tersangkut. Cerita itu berkata, “She felt sad.”</p>
      <p>Ketika Bo membantu, keadaan jadi lebih baik. Di akhir cerita, Pip senang lagi.</p>`,
    cam: cam('feel', 29, { dy: -0.2 }), lit: 'now3', look: {}, scene: 'feel',
    fig: "Perasaan Pip",
  },
  {
    kicker: "4.4 · Kelas 2", title: "Masalah dan pemecahannya", sub: "gunung cerita",
    body: `
      <p class="lede">Banyak cerita punya <b>masalah</b>. Cerita mendaki sampai ke masalah itu.</p>
      <p><b>Masalah:</b> ${M.PROBLEM}</p>
      <p><b>Pemecahan:</b> ${M.SOLUTION}</p>
      <p>Awal cerita memulai cerita. Akhir cerita menutupnya.</p>`,
    cam: cam('mountain', 26, { dy: 0.3 }), lit: 'stops4', look: {}, scene: 'mountain',
    fig: "Gunung cerita",
  },
  {
    kicker: "4.5 · Kelas 2", title: "Pelajarannya", sub: "apa yang diajarkan cerita",
    body: `
      <p class="lede">Banyak cerita mengajarkan sebuah <b>pelajaran</b>.</p>
      <p>Lihat apa yang dilakukan para tokoh. Pip butuh bantuan. Bo membantunya. Pip mengucapkan terima kasih.</p>
      <p>Jadi pelajarannya adalah: <b>${M.LESSON}</b></p>
      <p><b>Fabel</b> adalah cerita pendek yang mengajarkan sebuah pelajaran. Tokohnya sering kali hewan yang bisa bicara.</p>`,
    cam: cam('lesson', 28, { dy: 0.2 }), lit: 'lesson5', look: {}, scene: 'lesson',
    fig: "Peristiwa dan pelajaran",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  map0: { text: "Setiap cerita punya awal, tengah, dan akhir.", facts: () => [['parts', `${M.PARTS.length}`]] },
  pip0: { text: "Pip, tokoh utama.", facts: () => [['character', "Pip si tikus"]] },
  setting1: { text: "Di mana dan kapan cerita terjadi.", facts: () => [['where', M.SETTING.where], ['when', M.SETTING.when]] },
  pip1: { text: "Pip adalah tokoh utama.", facts: () => [['who', "seekor tikus"]] },
  bo1: { text: "Bo adalah teman Pip.", facts: () => [['who', "seekor burung"]] },
  kite1: { text: "Layang-layang adalah hal yang diceritakan dalam cerita.", facts: s => [['now', M.PARTS[M.part1(s.c)].says]] },
  begin2: { text: M.PARTS[0].says, facts: () => [['part', 'beginning']] },
  middle2: { text: M.PARTS[1].says, facts: () => [['part', 'middle']] },
  end2: { text: M.PARTS[2].says, facts: () => [['part', 'end']] },
  links2: { text: "Bagian-bagiannya, berurutan.", facts: () => [['order', M.PARTS.map(p => p.name).join(', ')]] },
  now2: { text: "Bagian yang sedang kita ceritakan kembali.", facts: s => [['part', M.PARTS[Math.max(M.p2(s.c), 1) - 1].name]] },
  scale3: { text: "Naik berarti senang. Turun berarti sedih.", facts: () => [['top', 'happy'], ['bottom', 'sad']] },
  line3: { text: "Perasaan Pip dari awal sampai akhir.", facts: () => M.FEEL3.map(([e, v]) => [e, M.word3(v)]) },
  now3: { text: "Perasaan Pip sekarang.", facts: s => { const [e, v] = M.FEEL3[Math.max(M.e3(s.c), 1) - 1]; return [['when', e], ['feels', M.word3(v)]]; } },
  mountain4: { text: "Masalahnya ada di puncak.", facts: () => [['top', "masalahnya"]] },
  stops4: { text: "Empat perhentian di gunung itu.", facts: s => { const [n, t] = M.CLIMB4[Math.max(M.c4(s.c), 1) - 1]; return [[n, t]]; } },
  pip4: { text: "Pip, menjalani cerita.", facts: s => [['at', M.CLIMB4[Math.max(M.c4(s.c), 1) - 1][0]]] },
  events5: { text: "Apa yang terjadi dalam cerita.", facts: () => M.EVENTS5.map((e, i) => [`${i + 1}`, e]) },
  lesson5: { text: "Apa yang diajarkan cerita.", facts: () => [['lesson', M.LESSON]] },
  arrows5: { text: "Peristiwa-peristiwa itu menunjukkan pelajarannya.", facts: () => [['events', `${M.EVENTS5.length}`]] },
};
