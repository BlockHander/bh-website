// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Ancient India', sub: 'from the Indus cities to the Maurya Empire',
    body: `
      <p class="lede">India’s first civilization grew up along ${blue('the Indus River')}, in what is now Pakistan and northwest India. Its ${red('planned cities')} flourished from about ${bce(M.INDUS_AGE.from)} to ${bce(M.INDUS_AGE.to)}, at the same time as Sumer and Old Kingdom Egypt.</p>
      <p>Later, along the Ganges River, came the beliefs and ways of life that grew into <b>Hinduism</b>, the teachings of the <b>Buddha</b>, and the first empire to rule most of the subcontinent: the <b>Maurya Empire</b>. Ideas from ancient India, including two of the world’s major religions and the numbers you write every day, spread across Asia and beyond.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'indusland', look: { emp: 0, mon: 0 }, scene: 'map',
    fig: 'The Indian subcontinent',
  },
  {
    kicker: '5.1', title: 'A land of mountains, rivers and monsoons', sub: 'the geography of the subcontinent',
    body: `
      <p class="lede">India is a <b>subcontinent</b>: a large landmass, part of Asia, set apart by mountains and sea.</p>
      <ul class="rules">
        <li>To the north rise the <b>Himalaya</b>, the highest mountains on Earth (Mount Everest is ${k(M.EVEREST)} meters tall). With the Hindu Kush to the northwest, they shut India off from much of Asia, though passes let traders and invaders through.</li>
        <li>Snow and rain from the mountains feed two great rivers, the <b>Indus</b> and the <b>Ganges</b>. Like the Tigris, Euphrates and Nile, they flood and leave fertile silt.</li>
        <li>India’s year is shaped by the <b>monsoon</b>, a wind that changes direction with the seasons. In summer, ${blue('wet winds from the ocean')} bring heavy rain from June to September. In winter, dry winds blow from the land.</li>
      </ul>
      <p>Farmers depended on the summer monsoon. If it came late or brought too little rain, crops failed; if it brought too much, rivers flooded.</p>`,
    cam: { target: camAt(78, 21), az: 0, el: 62, dist: 58 }, lit: 'monsoon', look: { emp: 0, mon: 1 }, scene: 'map',
    fig: 'The monsoon winds',
  },
  {
    kicker: '5.2', title: 'Cities of the Indus', sub: 'Harappa and Mohenjo-daro',
    body: `
      <p class="lede">Archaeologists have found more than a thousand Indus Valley settlements, from villages to cities. Two of the largest, Harappa and Mohenjo-daro, were first excavated by archaeologists in the 1920s.</p>
      <ul class="rules">
        <li>The cities were carefully <b>planned</b>. Wide main streets crossed in a grid, and houses of baked brick of a standard size lined them.</li>
        <li>Many houses had a bathroom and a well. ${red('Covered drains')} under the streets carried waste water away, a system better than many cities had thousands of years later.</li>
        <li>A raised <b>citadel</b> held large public buildings, such as the ${blue('Great Bath')}, a watertight brick pool.</li>
        <li>Merchants used standard weights and stamped clay seals, and traded as far as Mesopotamia.</li>
      </ul>
      <p>Mohenjo-daro may have held ${k(M.MOHENJO_POP)} people. The Indus people wrote with about ${M.SCRIPT_SIGNS} signs, but no one has yet learned to read their script, so much about them is still a mystery, including why their cities were abandoned after about ${bce(M.INDUS_AGE.to)}. Changing rivers and long droughts may have played a part.</p>`,
    cam: { target: [ST.city + 1.8, 0, 0], az: -12, el: 44, dist: 40 }, lit: 'drains', look: { emp: 0, mon: 0 }, scene: 'city',
    fig: 'A planned city',
  },
  {
    kicker: '5.3', title: 'The Vedic age and Hinduism', sub: 'the Vedas, varna and the cycle of rebirth',
    body: `
      <p class="lede">Historians think that from about ${bce(M.VEDIC)}, people who called themselves Aryans settled in northern India. Their sacred hymns, the <b>Vedas</b>, were passed down by memory for centuries before being written in <b>Sanskrit</b>. The oldest is the Rig Veda.</p>
      <p>Vedic society was divided into four groups called <b>varnas</b>:</p>
      ${rows(['varna', 'traditional work'], M.VARNAS)}
      <p>Over time, people were also born into many smaller groups called <i>jati</i>, which set their work and whom they could marry. Europeans later called this the <b>caste system</b>. Some people were placed outside the varnas entirely and treated as “untouchable.” India’s constitution outlawed untouchability in ${M.UNTOUCH_BAN}.</p>
      <p>Vedic beliefs grew into <b>Hinduism</b>, today the religion of more than a billion people:</p>
      ${rows(['idea', 'meaning'], M.BELIEFS)}`,
    cam: { target: [ST.ideas - 6, 0.4, 0], az: 0, el: 40, dist: 17 }, lit: 'soul', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: 'The cycle of rebirth',
  },
  {
    kicker: '5.4', title: 'The Buddha and his teachings', sub: 'the Four Noble Truths and the Eightfold Path',
    body: `
      <p class="lede">According to tradition, Siddhartha Gautama was born a prince in the foothills of the Himalaya, in the 500s or 400s BCE (historians debate the dates). Troubled by the suffering he saw, he left his palace to seek its cause.</p>
      <p>After years of searching, he meditated under a tree at Bodh Gaya and reached <b>enlightenment</b>: a deep understanding of life. From then on he was called the <b>Buddha</b>, “the enlightened one.” He taught the <b>Four Noble Truths</b>:</p>
      <ol>${M.TRUTHS.map(t => `<li>${t}</li>`).join('')}</ol>
      <p>The ${red('Eightfold Path')} is ${M.PATH8.join(', ')}. Following this “middle way,” between luxury and harsh self-denial, leads to <b>nirvana</b>: the end of suffering, and freedom from the cycle of rebirth.</p>
      <p>The Buddha taught that anyone, of any varna, could reach enlightenment. Buddhism spread across India, then to Sri Lanka, Southeast Asia, China, Korea and Japan.</p>`,
    cam: { target: [ST.ideas + 3, 2.0, 0.5], az: 0, el: 14, dist: 22 }, lit: 'spoke', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: 'The wheel of the teaching',
  },
  {
    kicker: '5.5', title: 'The Maurya Empire', sub: 'Chandragupta and Ashoka',
    body: `
      <p class="lede">About ${bce(M.MAURYA.from)}, <b>Chandragupta Maurya</b> took the kingdom of Magadha, on the Ganges, and began to conquer northern India. The ${red('Maurya Empire')} became the first to rule most of the subcontinent, from its capital at Pataliputra.</p>
      <p>His grandson <b>Ashoka</b> (ruled about ${bce(M.ASHOKA.from)}–${bce(M.ASHOKA.to)}) at first expanded the empire by war. After conquering Kalinga, about ${bce(M.ASHOKA.kalinga)}, he wrote that ${k(M.ASHOKA.killed)} people had been killed. Filled with regret, he turned to Buddhism.</p>
      <ul class="rules">
        <li>He had his ideas carved as ${blue('edicts')} on rocks and pillars across the empire, urging kindness, honesty, respect for all religions and care for animals.</li>
        <li>He built roads with wells and rest houses, and provided medical care for people and animals.</li>
        <li>He sent Buddhist teachers abroad, including, tradition says, his son to Sri Lanka.</li>
      </ul>
      <p>The lions from the top of one of his pillars are India’s national emblem today. The empire broke apart about 50 years after his death, by about ${bce(M.MAURYA.to)}.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'maurya', look: { emp: 1, mon: 0 }, scene: 'map',
    fig: 'The Maurya Empire grows',
  },
  {
    kicker: '5.6', title: 'The Gupta golden age', sub: 'numbers, science and art',
    body: `
      <p class="lede">After centuries of division, the <b>Gupta Empire</b> united northern India again, from about ${M.GUPTA.from} to ${M.GUPTA.to} CE. Its peace and trade brought a <b>golden age</b> of learning and art.</p>
      <ul class="rules">
        <li>Indian mathematicians used <b>place value</b>: nine digits and a sign for ${red('zero')}, where a digit’s value depends on its place. The zero holds an empty place, so 205 is not read as 25. Brahmagupta set out rules for calculating with zero in ${M.BRAHMAGUPTA} CE.</li>
        <li>These numerals spread to the Islamic world and then to Europe. We call them <b>Hindu-Arabic numerals</b>, and they are the ones you use.</li>
        <li>The astronomer <b>Aryabhata</b> (born ${M.ARYABHATA.born} CE) wrote that the Earth turns on its axis, explained eclipses, and gave the value of pi as about 3.1416.</li>
        <li>Writers such as Kalidasa wrote plays and poems in Sanskrit.</li>
      </ul>`,
    cam: { target: [ST.ideas + 12.5, 0.9, 0.4], az: 0, el: 26, dist: 14 }, lit: 'zero', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: 'A zero holds the place',
  },
];

export const PLATES = {
  land: { text: 'South Asia: the Indian subcontinent, between the Arabian Sea and the Bay of Bengal.', facts: () => [] },
  himalaya: { text: 'The Himalaya: the highest mountains on Earth, a wall along India’s north.', facts: () => [['highest peak', `Mount Everest, ${k(M.EVEREST)} m`]] },
  rivers: { text: 'The Indus flows to the Arabian Sea, the Ganges to the Bay of Bengal. Both carry snowmelt and silt from the Himalaya.', facts: () => [] },
  indusland: { text: 'The lands of the Indus civilization (outline simplified).', facts: () => [['mature cities', `about ${bce(M.INDUS_AGE.from)}–${bce(M.INDUS_AGE.to)}`]] },
  places: { text: 'Some places of ancient India.', facts: () => M.PLACES.map(p => [p.name, p.what]) },
  monsoon: { text: 'The monsoon: in summer, wet winds from the ocean; in winter, dry winds from the land.', facts: s => [['now', M.monStep(s.c)]] },
  maurya: { text: 'The Maurya Empire, spreading out from Magadha on the Ganges (outline simplified).', facts: s => [['year', bce(Math.round(M.mauryaYear(s.c)))], ['ruler', M.rulerAt(M.mauryaYear(s.c))]] },
  edicts: { text: 'Some of the places where Ashoka’s edicts were carved, on rocks and pillars.', facts: () => M.EDICTS.map(([, , nm]) => [nm, '']) },
  houses: { text: 'Houses of baked brick of a standard size, many with a bathroom and a well.', facts: () => [] },
  drains: { text: 'Covered drains: brick channels under the streets carried waste water out of the city.', facts: () => [] },
  citadel: { text: 'The citadel: a high brick platform holding large public buildings.', facts: () => [] },
  bath: { text: 'The Great Bath at Mohenjo-daro: a brick pool sealed with tar, perhaps used for religious washing.', facts: () => [] },
  people: { text: 'Townspeople walking the straight streets of a planned city.', facts: () => [['Mohenjo-daro’s people', `perhaps ${k(M.MOHENJO_POP)}`]] },
  samsara: { text: 'Samsara: the cycle of birth, death and rebirth.', facts: s => [['now', M.ringStep(s.c)]] },
  soul: { text: 'The soul, or atman. Hindus believe that karma, the effect of one’s actions, shapes each new life, until the soul is freed (moksha).', facts: s => [['now', M.ringStep(s.c)]] },
  wheel: { text: 'The dharma wheel, a symbol of the Buddha’s teaching: its eight spokes are the Eightfold Path.', facts: () => M.PATH8.map((p, i) => [`${i + 1}`, p]) },
  spoke: { text: 'One step of the Eightfold Path.', facts: s => [['step', M.PATH8[M.spoke(s.c)]]] },
  stupa: { text: 'A stupa: a domed Buddhist shrine holding relics. Ashoka built many, as at Sanchi.', facts: () => [] },
  placevalue: { text: 'Place value: each column is worth ten times the one to its right.', facts: s => { const n = M.numNow(s.c), d = M.digits(n); return [['number', `${n}`], ['thousands, hundreds, tens, ones', d.join(', ')]]; } },
  zero: { text: 'Zero: a sign that a place is empty.', facts: s => [['number', `${M.numNow(s.c)}`]] },
};
