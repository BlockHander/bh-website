// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The report and the story come from model.js. Kickers name the Common Core standards.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sample = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Penulisan maklumat dan naratif", sub: "fakta dalam kumpulan, dan cerita mengikut turutan",
    body: `
      <p class="lede">Penulisan maklumat mengajar pembaca tentang sesuatu topik. Penulisan naratif menceritakan sebuah cerita. Kedua-duanya memerlukan perancangan.</p>
      <p>Sebelum menulis laporan tentang ${M.TOPIC.toLowerCase()}, asingkan fakta anda. Dalam rajah, setiap fakta jatuh ke dalam kotak untuk subtopiknya: ${M.GROUPS.join(', ')}.</p>
      <p>Setiap kotak menjadi satu perenggan. Satu langkah itu mengubah timbunan nota menjadi sebuah laporan.</p>`,
    cam: cam('sortbox', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'gbFacts', look: {}, scene: 'sortbox',
    fig: "Fakta diasingkan kepada subtopik",
  },
  {
    kicker: "6.1 · Gred 3–5", title: "Memperkenalkan dan mengumpulkan", sub: "bentuk sebuah laporan",
    body: `
      <p class="lede">Penulisan maklumat bermula dengan <b>memperkenalkan topik</b>, kemudian <b>mengumpulkan maklumat yang berkaitan</b> bersama-sama.</p>
      ${rows(['subtopic', 'facts'], M.GROUPS.map((g, i) => [g, M.FACTS.filter(f => f[1] === i).map(f => f[0]).join('; ')]))}
      <p>Setiap kumpulan mendapat perenggannya sendiri, dan selalunya <b>tajuk</b> tersendiri. Gambar, gambar rajah dan carta juga boleh membantu menerangkan.</p>
      ${sample("Octopuses are some of the strangest animals in the sea. They have amazing bodies, clever ways to catch food, and even cleverer ways to hide.")}
      <p>Pengenalan ini menamakan topik dan memberi gambaran awal tentang tiga kumpulan itu.</p>`,
    cam: cam('sortbox', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'gbBoxes', look: {}, scene: 'sortbox',
    fig: "Tiga subtopik, tiga perenggan",
  },
  {
    kicker: "6.2 · Gred 4–5", title: "Mengembangkan topik", sub: "fakta, definisi, contoh dan petikan",
    body: `
      <p class="lede">Sesebuah perenggan menjadi kukuh apabila anda <b>mengembangkan</b> idenya dengan pelbagai jenis maklumat.</p>
      ${rows(['kind', 'example'], M.KINDS)}
      <p>Campurkan jenis-jenis itu. Definisi membantu pembaca dengan perkataan baharu; contoh menjadikan fakta mudah dibayangkan; petikan daripada seorang pakar menambah bobot.</p>
      <p>Akhiri dengan <b>pernyataan penutup</b> yang merumuskan topik itu: “Octopuses survive by being clever.”</p>`,
    cam: cam('develop', 9.5, { az: -6, el: 6, dx: -0.6, dy: 0.6 }), lit: 'dvPieces', look: {}, scene: 'develop',
    fig: "Satu topik, dibina",
  },
  {
    kicker: "6.3 · Gred 4–5", title: "Perkataan yang tepat", sub: "perkataan yang tepat, bukan yang hampir betul",
    body: `
      <p class="lede">Perkataan yang <b>tepat</b> menyatakan dengan tepat apa yang anda maksudkan. Ia membantu pembaca melihat, mendengar dan memahami.</p>
      ${rows(['vague', 'precise'], M.PRECISE)}
      <p>Penulisan maklumat juga menggunakan <b>kosa kata khusus bidang</b>, iaitu perkataan bagi sesuatu mata pelajaran: ${M.DOMAIN.map(w => `<i>${w}</i>`).join(', ')}. Terangkan setiap satu apabila anda menggunakannya buat kali pertama.</p>
      <p>Dalam cerita, kata kerja yang kuat dan perkataan deria melakukan tugas yang sama: bukan “the dog went,” tetapi “the dog bolted.”</p>`,
    cam: cam('precise', 9.5, { az: 6, el: 4, dx: -1.2, dy: 0 }), lit: 'prPrecise', look: {}, scene: 'precise',
    fig: "Perkataan kabur, ditukar",
  },
  {
    kicker: "6.4 · Gred 3–5", title: "Menulis sebuah cerita", sub: "seorang pencerita, watak dan peristiwa mengikut turutan",
    body: `
      <p class="lede"><b>Naratif</b> menceritakan peristiwa yang benar atau rekaan. Mulakan dengan menetapkan <b>situasi</b>: siapa, di mana, dan apa yang sedang berlaku.</p>
      ${rows(['part', 'event'], M.STORY)}
      <p>Perkenalkan pencerita dan watak-watak lebih awal. Kemudian biarkan peristiwa berlaku mengikut turutan yang masuk akal, supaya setiap satu membawa kepada yang berikutnya.</p>
      <p>Cerita yang terbaik berpusat pada satu <b>masalah</b>. Di sini ialah ketakutan Maya terhadap papan lompat tinggi.</p>`,
    cam: cam('timeline', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'tlMaya', look: {}, scene: 'timeline',
    fig: "Sebuah cerita, peristiwa demi peristiwa",
  },
  {
    kicker: "6.5 · Gred 3–5", title: "Tunjukkan, jangan beritahu", sub: "dialog dan pemerian",
    body: `
      <p class="lede">Daripada memberitahu pembaca bagaimana perasaan seorang watak, <b>tunjukkannya</b> dengan perbuatan, dialog dan butiran.</p>
      ${sample(M.TELL)}
      <p>Itu memberitahu. Yang ini menunjukkan:</p>
      ${sample("Maya’s knees shook on the ladder. She counted the steps out loud. At the top, her toes curled over the edge. “Is it always this high?” she whispered.")}
      <p>Pembaca dapat membuat kesimpulan bahawa Maya gementar, dan merasainya bersamanya. <b>Dialog</b> (apa yang dikatakan oleh watak) dan <b>pemerian</b> (apa yang mereka lakukan dan apa yang boleh anda lihat, dengar atau rasa) melakukan penunjukan itu.</p>`,
    cam: cam('show', 10, { az: 6, el: 4, dy: 0.4 }), lit: 'swShow', look: {}, scene: 'show',
    fig: "Butiran yang menunjukkan di sekeliling seorang watak",
  },
  {
    kicker: "6.6 · Gred 3–5", title: "Peralihan dan pengakhiran", sub: "bergerak merentasi masa, dan menamatkan dengan baik",
    body: `
      <p class="lede"><b>Peralihan</b> memberitahu pembaca bila sesuatu berlaku, dan membantu cerita berpindah antara tempat dan orang.</p>
      ${rows(["untuk ditunjukkan", 'transitions'], M.TRANSITIONS)}
      <p>Dalam rajah, cerita Maya berjalan pada satu garisan dan cerita ayahnya pada garisan yang lain. <i>Meanwhile</i> dan <i>at the same moment</i> melompat antara kedua-duanya.</p>
      <p>Akhiri dengan <b>kesimpulan</b> yang berpunca daripada peristiwa itu dan memberi rasa penutup:</p>
      ${sample(M.ENDING)}`,
    cam: cam('tracks', 11, { az: -6, el: 6 }), lit: 'trToken', look: {}, scene: 'tracks',
    fig: "Dua garisan peristiwa, disambung oleh peralihan",
  },
];

export const PLATES = {
  gbBoxes: { text: "Satu kotak untuk setiap subtopik: setiap satu menjadi sebuah perenggan.", facts: () => M.GROUPS.map((g, i) => [g, `${M.FACTS.filter(f => f[1] === i).length} facts`]) },
  gbFacts: { text: "Fakta-fakta itu, masing-masing diasingkan kepada subtopiknya.", facts: () => M.FACTS.map(([t, g]) => [M.GROUPS[g], t]) },
  dvTopic: { text: "Topik yang dikembangkan oleh perenggan itu.", facts: () => [['topic', "bagaimana sotong kurita bersembunyi"]] },
  dvPieces: { text: "Setiap jenis maklumat menambah kepada topik itu.", facts: () => M.KINDS.map(([k]) => [k, 'added']) },
  prVague: { text: "Perkataan kabur: hampir betul.", facts: () => M.PRECISE.map(p => [p[0], '→ ' + p[1]]) },
  prPrecise: { text: "Perkataan tepat: betul-betul tepat.", facts: () => M.PRECISE.map(p => [p[1], "bukannya " + p[0]]) },
  tlEvents: { text: "Peristiwa itu, mengikut turutan.", facts: () => M.STORY.map(([p, t]) => [p, t]) },
  tlMaya: { text: "Maya bergerak melalui cerita itu.", facts: s => [['now', M.STORY[Math.round(M.walk4(s.c))][1]]] },
  swTell: { text: "Satu ayat yang memberitahu.", facts: () => [['telling', M.TELL]] },
  swMaya: { text: "Maya, di puncak tangga.", facts: () => [['feeling', "gementar (ditunjukkan, bukan diberitahu)"]] },
  swShow: { text: "Butiran yang menunjukkan perasaannya.", facts: () => M.SHOW.map((t, i) => [`detail ${i + 1}`, t]) },
  trTracks: { text: "Dua garisan peristiwa yang berlaku serentak.", facts: () => M.TRACKS.map((t, r) => [r ? "Dad" : "Maya", t.join(' → ')]) },
  trToken: { text: "Di mana cerita itu sekarang, dan peralihan yang membawanya ke sana.", facts: s => [['transition', M.HOPS[M.hop6(s.c)][0]]] },
};
