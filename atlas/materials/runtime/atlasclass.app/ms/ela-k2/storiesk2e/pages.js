// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The story and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const story = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.TITLE}</b></p><p>${M.STORY.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Membaca cerita", sub: "siapa, di mana, apa yang berlaku, dan mengapa ia penting",
    body: `
      <p class="lede">Sebuah cerita ada orang atau haiwan di dalamnya. Pelbagai perkara berlaku kepada mereka.</p>
      ${story}
      <p>Bab ini membaca cerita yang sama ini dalam lima cara.</p>`,
    cam: cam('open', 28, { dy: 0.2, el: 8 }), lit: 'pip0', look: {}, scene: 'open',
    fig: "Peta cerita",
  },
  {
    kicker: "4.1 · Tadika", title: "Siapa dan di mana", sub: "watak dan latar",
    body: `
      <p class="lede"><b>Watak</b> ialah siapa yang diceritakan dalam cerita itu.</p>
      <p>Dalam ${M.TITLE}, wataknya ialah ${M.CHARACTERS.map(([n, w]) => `${n}, ${w}`).join(', and ')}.</p>
      <p><b>Latar</b> ialah tempat dan masa cerita itu berlaku. Di sini ia ialah ${M.SETTING.where}, pada ${M.SETTING.when}.</p>`,
    cam: cam('who', 25, { dy: 0.8 }), lit: 'pip1', look: {}, scene: 'who',
    fig: "Cerita itu, dilakonkan",
  },
  {
    kicker: "4.2 · Tadika dan Tahun 1", title: "Permulaan, pertengahan, pengakhiran", sub: "menceritakan semula cerita itu",
    body: `
      <p class="lede">Untuk <b>menceritakan semula</b> sebuah cerita, ceritakan apa yang berlaku mengikut urutan.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name[0].toUpperCase() + p.name.slice(1)}:</b> ${p.says}</li>`).join('')}</ul>
      <p>Gunakan peristiwa-peristiwa besar. Tinggalkan yang kecil.</p>`,
    cam: cam('bme', 29, { dy: 0.2 }), lit: 'now2', look: {}, scene: 'bme',
    fig: "Tiga kad cerita",
  },
  {
    kicker: "4.3 · Tahun 1 dan 2", title: "Perasaan watak", sub: "perasaan berubah apabila sesuatu berlaku",
    body: `
      <p class="lede">Watak ada perasaan, sama seperti anda.</p>
      <p>Pip gembira apabila layang-layangnya terbang. Dia sedih apabila layang-layang itu tersangkut. Cerita itu berkata, “She felt sad.”</p>
      <p>Apabila Bo membantu, keadaan menjadi lebih baik. Pada akhirnya, Pip gembira semula.</p>`,
    cam: cam('feel', 29, { dy: -0.2 }), lit: 'now3', look: {}, scene: 'feel',
    fig: "Perasaan Pip",
  },
  {
    kicker: "4.4 · Tahun 2", title: "Masalah dan penyelesaian", sub: "gunung cerita",
    body: `
      <p class="lede">Banyak cerita ada <b>masalah</b>. Cerita itu mendaki menuju masalah itu.</p>
      <p><b>Masalah:</b> ${M.PROBLEM}</p>
      <p><b>Penyelesaian:</b> ${M.SOLUTION}</p>
      <p>Permulaan memulakan cerita. Pengakhiran menamatkannya.</p>`,
    cam: cam('mountain', 26, { dy: 0.3 }), lit: 'stops4', look: {}, scene: 'mountain',
    fig: "Gunung cerita",
  },
  {
    kicker: "4.5 · Tahun 2", title: "Pengajaran", sub: "apa yang cerita itu ajarkan",
    body: `
      <p class="lede">Banyak cerita mengajar satu <b>pengajaran</b>.</p>
      <p>Lihat apa yang dilakukan oleh watak-watak itu. Pip memerlukan bantuan. Bo membantunya. Pip mengucapkan terima kasih.</p>
      <p>Jadi pengajarannya ialah: <b>${M.LESSON}</b></p>
      <p><b>Fabel</b> ialah cerita pendek yang mengajar satu pengajaran. Wataknya selalunya haiwan yang boleh bercakap.</p>`,
    cam: cam('lesson', 28, { dy: 0.2 }), lit: 'lesson5', look: {}, scene: 'lesson',
    fig: "Peristiwa dan pengajaran",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  map0: { text: "Setiap cerita ada permulaan, pertengahan dan pengakhiran.", facts: () => [['parts', `${M.PARTS.length}`]] },
  pip0: { text: "Pip, watak utama.", facts: () => [['character', "Pip si tikus"]] },
  setting1: { text: "Tempat dan masa cerita itu berlaku.", facts: () => [['where', M.SETTING.where], ['when', M.SETTING.when]] },
  pip1: { text: "Pip ialah watak utama.", facts: () => [['who', "seekor tikus"]] },
  bo1: { text: "Bo ialah kawan Pip.", facts: () => [['who', "seekor burung"]] },
  kite1: { text: "Layang-layang ialah perkara yang diceritakan dalam cerita itu.", facts: s => [['now', M.PARTS[M.part1(s.c)].says]] },
  begin2: { text: M.PARTS[0].says, facts: () => [['part', 'beginning']] },
  middle2: { text: M.PARTS[1].says, facts: () => [['part', 'middle']] },
  end2: { text: M.PARTS[2].says, facts: () => [['part', 'end']] },
  links2: { text: "Bahagian-bahagiannya, mengikut urutan.", facts: () => [['order', M.PARTS.map(p => p.name).join(', ')]] },
  now2: { text: "Bahagian yang sedang kita ceritakan semula.", facts: s => [['part', M.PARTS[Math.max(M.p2(s.c), 1) - 1].name]] },
  scale3: { text: "Ke atas bermaksud gembira. Ke bawah bermaksud sedih.", facts: () => [['top', 'happy'], ['bottom', 'sad']] },
  line3: { text: "Perasaan Pip dari awal hingga akhir.", facts: () => M.FEEL3.map(([e, v]) => [e, M.word3(v)]) },
  now3: { text: "Perasaan Pip sekarang.", facts: s => { const [e, v] = M.FEEL3[Math.max(M.e3(s.c), 1) - 1]; return [['when', e], ['feels', M.word3(v)]]; } },
  mountain4: { text: "Masalah ada di puncak.", facts: () => [['top', "masalahnya"]] },
  stops4: { text: "Empat perhentian di gunung itu.", facts: s => { const [n, t] = M.CLIMB4[Math.max(M.c4(s.c), 1) - 1]; return [[n, t]]; } },
  pip4: { text: "Pip, melalui cerita itu.", facts: s => [['at', M.CLIMB4[Math.max(M.c4(s.c), 1) - 1][0]]] },
  events5: { text: "Apa yang berlaku dalam cerita itu.", facts: () => M.EVENTS5.map((e, i) => [`${i + 1}`, e]) },
  lesson5: { text: "Apa yang cerita itu ajarkan.", facts: () => [['lesson', M.LESSON]] },
  arrows5: { text: "Peristiwa-peristiwa itu menunjukkan pengajarannya.", facts: () => [['events', `${M.EVENTS5.length}`]] },
};
