// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { canal: 0, ts: 0 };

export const PAGES = [
  {
    kicker: 'Chapter 10', title: 'Medieval China and the Mongols', sub: 'from the Sui to the Ming',
    body: `
      <p class="lede">After the Han empire fell in 220 CE, China was split for more than 350 years. Then, in ${M.REUNIFY}, it was united again, and for most of the next thousand years it was the richest and most inventive land on Earth.</p>
      <p>This chapter follows the dynasties of that time: the <b>Sui</b>, the <b>Tang</b>, the <b>Song</b>, the Mongol <b>Yuan</b> and the <b>Ming</b>. The figure shows the land each one ruled, in ${red('red')}, as the years pass from ${D.sui.a} to ${D.ming.b} CE.</p>
      ${rows(['dynasty', 'ruled'], M.DYN.map(d => [d.name, `${d.a}–${d.b}`]))}`,
    cam: { target: camAt('map', 104, 34), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: L0, scene: 'map',
    fig: 'The dynasties of medieval China',
  },
  {
    kicker: '10.1', title: 'China united again', sub: 'the Sui and the Grand Canal',
    body: `
      <p class="lede">The <b>Sui</b> dynasty lasted less than 40 years (${D.sui.a}–${D.sui.b}), but it put China back together. Its armies reunited north and south in ${M.REUNIFY}.</p>
      <ul class="rules">
        <li>The Sui’s greatest work was the ${blue('Grand Canal')}. Millions of forced laborers dug canals that joined the Yellow River in the north to the Yangtze in the south. They were finished by ${M.CANAL.done}.</li>
        <li>Rice and other grain from the rich, wet south could now float north on boats to feed the capital and the armies. The canal tied the two halves of China together.</li>
        <li>The work was brutal, and the Sui also fought costly wars in Korea. Heavy taxes and forced labor led to revolts, and the dynasty fell in ${D.sui.b}.</li>
      </ul>
      <p>Later dynasties repaired and extended the canal. Parts of it are still used today, and it is one of the longest canals ever built.</p>`,
    cam: { target: camAt('map', 114, 35), az: 0, el: 62, dist: 46 }, lit: 'canal', look: { ...L0, canal: 1 }, scene: 'canal',
    fig: 'The Grand Canal',
  },
  {
    kicker: '10.2', title: 'The Tang and the Song', sub: 'two golden ages',
    body: `
      <p class="lede">The ${blue('Tang')} (${D.tang.a}–${D.tang.b}) built a large empire that reached far into Central Asia along the Silk Road. Its capital, Chang’an, may have had a million people, perhaps the largest city in the world.</p>
      <ul class="rules">
        <li><b>Wu Zetian</b> ruled from ${M.WU[0]} to ${M.WU[1]}, the only woman ever to rule China as emperor in her own name.</li>
        <li><b>Buddhism</b>, which had come from India, spread widely. Poets such as Li Bai and Du Fu wrote poems still learned by heart.</li>
      </ul>
      <p>After the Tang fell, China split again until the ${red('Song')} (${D.song.a}–${D.song.b}). The Song ruled less land, and in ${M.SONG_SOUTH} lost the north to invaders and moved the capital south to Hangzhou. But it grew richer than any land before it.</p>
      <ul class="rules">
        <li>A fast-ripening rice from Champa (in Vietnam), brought in about ${M.CHAMPA}, let farmers grow two crops a year. China’s population rose to perhaps ${M.SONG_PEOPLE} million.</li>
        <li>Trade boomed in crowded cities, along the canal and by sea, and new inventions spread.</li>
      </ul>`,
    cam: { target: camAt('map', 103, 33), az: 0, el: 62, dist: 66 }, lit: 'song', look: { ...L0, ts: 1 }, scene: 'ts',
    fig: 'The Tang about 750, the Song about 1100',
  },
  {
    kicker: '10.3', title: 'The exams and Neo-Confucianism', sub: 'government by the educated',
    body: `
      <p class="lede">To run their huge empire, China’s emperors needed thousands of skilled officials. They chose many by <b>civil service exams</b>, hard written tests on the Confucian classics.</p>
      <ul class="rules">
        <li>The exams began under the Sui, grew under the Tang and became the main road into government under the Song. They lasted until ${M.EXAM.end}.</li>
        <li>There were three levels, shown in the figure. Only a small share of candidates passed each one.</li>
        <li>In principle any man could rise by talent, not birth. In practice, years of study cost a lot, so most who passed came from wealthy families. Women could not take the exams.</li>
      </ul>
      <p>Song thinkers blended Confucian teaching with ideas from Buddhism and Daoism: <b>Neo-Confucianism</b>. Its great teacher, <b>Zhu Xi</b> (${M.EXAM.zhuxi[0]}–${M.EXAM.zhuxi[1]}), taught study, self-improvement and duty to family and ruler. From ${M.EXAM.texts}, his writings were the official exam texts.</p>`,
    cam: { target: [ST.exam, 1.2, 0], az: 0, el: 24, dist: 30 }, lit: 'passers', look: L0, scene: 'exam',
    fig: 'Three levels of exams',
  },
  {
    kicker: '10.4', title: 'Inventions that changed the world', sub: 'printing, the compass, gunpowder and paper money',
    body: `
      <p class="lede">Medieval China gave the world some of its most important inventions, centuries before Europe had them.</p>
      <ul class="rules">
        <li><b>Printing</b>: printers carved a whole page into a wooden block, inked it and pressed paper on it. The oldest printed book with a date, a Buddhist text called the Diamond Sutra, was made in ${M.DIAMOND}. In the ${M.BISHENG}s, a printer named Bi Sheng made movable type from clay.</li>
        <li>The <b>compass</b>, a magnetized needle that points north and south, let sailors find their way when clouds hid the sun and stars. Chinese ships used it by about ${M.COMPASS}.</li>
        <li><b>Gunpowder</b> was probably discovered by people searching for medicines. Its first written formulas date from ${M.POWDER}; it was soon used in fireworks, fire arrows, bombs and rockets.</li>
        <li><b>Paper money</b>, printed by the government from about ${M.MONEY}, was much lighter to carry than strings of heavy bronze coins.</li>
      </ul>
      <p>Many of these ideas later reached Europe along the trade routes, and helped change it.</p>`,
    cam: { target: [ST.inv - 0.3, 1.0, 0], az: 0, el: 26, dist: 37 }, lit: 'print', look: L0, scene: 'inv',
    fig: 'Four inventions',
  },
  {
    kicker: '10.5', title: 'The Mongol Empire', sub: 'Genghis Khan and Kublai Khan',
    body: `
      <p class="lede">North of China, on the grasslands of the steppe, lived the <b>Mongols</b>, nomadic herders and superb horse riders. In ${M.MONGOL.genghis[0]} a leader named Temüjin united them and took the title <b>Genghis Khan</b>, “universal ruler.”</p>
      <ul class="rules">
        <li>His fast, disciplined armies of mounted archers conquered northern China, Central Asia and Persia, often destroying cities that resisted. After his death in ${M.MONGOL.genghis[1]}, his sons and grandsons pushed on into Russia and took Baghdad in ${M.MONGOL.baghdad}.</li>
        <li>The ${red('Mongol Empire')} became the largest land empire the world had seen. The Mongols kept its trade roads safe, so goods and ideas moved between China and Europe.</li>
        <li>Genghis Khan’s grandson <b>Kublai Khan</b> named his dynasty the <b>Yuan</b> in ${M.MONGOL.yuan} and finished conquering the Song in ${M.MONGOL.songEnd}. For the first time, foreigners ruled all of China, from a new capital, Dadu (today’s Beijing).</li>
        <li>The Venetian <b>Marco Polo</b> said he served Kublai Khan for years. His book amazed Europeans.</li>
      </ul>
      <p>The Yuan lasted less than a century. Rebels drove the Mongols out in ${M.MONGOL.yuanEnd}.</p>`,
    cam: { target: camAt('mongol', 76, 40), az: 0, el: 62, dist: 84 }, lit: 'empire', look: L0, scene: 'mongol',
    fig: 'The Mongol Empire spreads',
  },
  {
    kicker: '10.6', title: 'The Ming and Zheng He', sub: 'great voyages, then a turn inward',
    body: `
      <p class="lede">The rebel leader who drove out the Mongols founded the <b>Ming</b> dynasty (${D.ming.a}–${D.ming.b}). The Ming rebuilt the Great Wall in stone and brick, and built the <b>Forbidden City</b>, the emperor’s palace in Beijing (${M.ZHENG.city[0]}–${M.ZHENG.city[1]}).</p>
      <ul class="rules">
        <li>From ${M.ZHENG.from} to ${M.ZHENG.to}, the admiral <b>Zheng He</b> led ${M.ZHENG.voyages} great voyages across the Indian Ocean, to Southeast Asia, India, Arabia and East Africa.</li>
        <li>His first fleet had ${M.ZHENG.ships} huge “treasure ships,” more than ${M.ZHENG.small} smaller ships and about ${k(M.ZHENG.men)} men. Historians still argue about how big the largest ships were, but they were far bigger than Columbus’s ships decades later.</li>
        <li>The fleets carried silk and porcelain, and came home with gifts, envoys and even a giraffe from Africa, to show the power of the Ming emperor.</li>
      </ul>
      <p>Then the voyages stopped. Officials said they cost too much, and the empire needed to defend its northern border. The Ming limited trade with foreigners and turned inward, just as European sailors began to explore the world.</p>`,
    cam: { target: camAt('sea', 78, 10), az: 0, el: 62, dist: 80 }, lit: 'voyage', look: L0, scene: 'sea',
    fig: 'Zheng He’s voyages',
  },
];

export const PLATES = {
  land: { text: 'East Asia: China between the steppe to the north, the mountains to the west and the sea to the east.', facts: () => [] },
  dyn: { text: 'The land the ruling dynasty held. Outlines are simplified.', facts: s => { const y = M.yearOf(s.c); return [['year', `${Math.round(y)} CE`], ['ruling', M.dynName(y)]]; } },
  tang: { text: 'The Tang at its height, about 750, reaching into Central Asia.', facts: () => [['ruled', `${D.tang.a}–${D.tang.b}`], ['capital', 'Chang’an']] },
  song: { text: 'The Song about 1100: a smaller empire, but rich, crowded and inventive.', facts: () => [['ruled', `${D.song.a}–${D.song.b}`], ['capital', `Kaifeng; Hangzhou from ${M.SONG_SOUTH}`]] },
  rivers: { text: 'The Huang He (Yellow River) and the Yangtze (Chang Jiang).', facts: () => [] },
  canal: { text: 'The Grand Canal, joining the Yellow River and the Yangtze, so grain from the south could reach the north.', facts: () => [['finished', `by ${M.CANAL.done}`], ['built by', 'the Sui, with forced labor']] },
  cities: { text: 'Capitals of the dynasties, and cities on the canal.', facts: () => Object.values(M.CITY).map(([n]) => [n, '']) },
  levels: { text: 'The exams had three levels, each harder than the last.', facts: () => M.LEVELS },
  candidates: { text: 'Candidates studied the Confucian classics for years. The figure’s numbers are a model, not real counts.', facts: () => [['in the figure', `${M.TAKERS.join(' → ')}`]] },
  passers: { text: 'The few who passed won posts in the government, and great honor for their families.', facts: s => [['now', M.onLevel(2, s.c) > 0.5 ? 'at the palace exam' : M.onLevel(1, s.c) > 0.5 ? 'at the capital exam' : 'at the local exam']] },
  cells: { text: 'At the exam halls, candidates sat for days in rows of tiny cells, writing their essays.', facts: () => [] },
  print: { text: 'Woodblock printing: a whole page carved into one block, inked and pressed onto paper.', facts: () => [['Diamond Sutra', `${M.DIAMOND}`], ['movable type', `the ${M.BISHENG}s, Bi Sheng`]] },
  compass: { text: 'A magnetized needle turns to point north and south.', facts: () => [['used at sea', `by about ${M.COMPASS}`]] },
  powder: { text: 'Gunpowder: a mix of saltpeter, sulfur and charcoal that burns very fast.', facts: () => [['first formulas written', `${M.POWDER}`]] },
  money: { text: 'Paper money: printed notes the government promised to honor, instead of heavy strings of coins.', facts: s => [['government notes', `from about ${M.MONEY}`], ['shown', M.notes(s.c) > 0.5 ? 'one paper note' : 'a string of coins']] },
  steppe: { text: 'The steppe: grasslands stretching across Asia, home of the nomadic Mongols.', facts: () => [] },
  empire: { text: 'The Mongol Empire. The spread is simplified: in fact it grew in many campaigns.', facts: s => { const y = M.mYear(s.c), e = M.mEvent(y); return [['year', `${Math.round(y)}`], ...(e ? [[`${e[0]}`, e[1]]] : [])]; } },
  mplaces: { text: 'Karakorum, the Mongol capital, and cities the Mongols took.', facts: () => M.M_EVENTS.map(([y, t]) => [`${y}`, t]) },
  ocean: { text: 'The Indian Ocean, crossed by trade routes long before Zheng He.', facts: () => [] },
  voyage: { text: 'The voyage under way.', facts: s => { const i = M.voyI(s.c); return [['voyage', `${i + 1} of ${M.ZHENG.voyages}`], ['set out', `${M.VOY[i][0]}`], ['farthest', M.REACH[M.VOY[i][1]]]]; } },
  reached: { text: 'Routes reached on earlier voyages.', facts: () => [] },
  fleet: { text: 'The treasure fleet.', facts: () => [['treasure ships (first voyage)', `${M.ZHENG.ships}`], ['men', `about ${k(M.ZHENG.men)}`]] },
  ports: { text: 'Some of the ports the fleets visited.', facts: () => [] },
};
