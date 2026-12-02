// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const pct = x => `${Math.round(x * 100)}%`;

export const PAGES = [
  {
    kicker: 'Chapter 11', title: 'Medieval Europe and Japan', sub: 'c. 500–1350 CE',
    body: `
      <p class="lede">After the Western Roman Empire fell in 476, Europe broke into many small kingdoms. The next thousand years are called the <b>Middle Ages</b>, or the medieval period: the time between ancient Rome and the modern world.</p>
      <p>With no strong central government, Europeans built a new order on land and loyalty, called <b>feudalism</b>, and the Christian Church became the one institution that reached everywhere. On the other side of Eurasia, Japan borrowed ideas from China and Korea and then built its own society of emperors, shoguns and samurai, strikingly like Europe’s lords and knights.</p>
      <p>The figure shows Europe as the Frankish king <b>Charlemagne</b> builds an empire in ${red('red')} from his capital at Aachen, and as it splits apart after his death.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'empire', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: 'Charlemagne’s empire',
  },
  {
    kicker: '11.1', title: 'Europe after Rome', sub: 'Charlemagne’s empire',
    body: `
      <p class="lede">Germanic peoples set up kingdoms in the old Roman lands. The strongest were the <b>Franks</b>, in what is now France and Germany.</p>
      <p><b>Charlemagne</b> became king of the Franks in ${M.CHARLES.king}. He conquered much of western Europe and spread Christianity as he went. On Christmas Day ${M.CHARLES.crowned}, Pope Leo III crowned him emperor in Rome: for the first time since Rome fell, western Europe had an emperor, and a pope had crowned him.</p>
      <ul class="rules">
        <li>He sent officials to check on the nobles who governed his lands for him.</li>
        <li>He started schools and had monks copy old books, so much ancient learning survived.</li>
      </ul>
      <p>After he died in ${M.CHARLES.died}, his empire did not last. By the Treaty of Verdun in ${M.CHARLES.verdun}, his three grandsons split it: ${M.VERDUN.map(([n, , p]) => p === 'red' ? red(n) : p === 'blue' ? blue(n) : `${n} (gray)`).join(', ')}. West and East Francia grew, in time, into France and Germany. Meanwhile Viking raiders from Scandinavia attacked coasts and rivers, and people turned to local lords for protection.</p>`,
    cam: { target: camAt('eu', 7, 47), az: 0, el: 62, dist: 44 }, lit: 'verdun', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: 'Verdun splits the empire',
  },
  {
    kicker: '11.2', title: 'Feudalism', sub: 'land for loyalty',
    body: `
      <p class="lede"><b>Feudalism</b> was a system of exchange: land for loyalty and military service.</p>
      <table class="data">
        <tr><th>rank</th><th>role</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.euWhat}</td></tr>`).join('')}
      </table>
      <p>A lord who granted land was a <b>lord</b>; the person who received it was his <b>vassal</b>, and the land was a <b>fief</b>. The vassal swore an oath of loyalty and promised to fight for his lord. In the figure, ${red('fiefs')} pass down the pyramid and ${blue('service')} goes back up.</p>
      <p>Knights trained from boyhood to fight on horseback, and were expected to follow a code of honor called <b>chivalry</b>: to be brave and loyal, and to protect the Church and the weak.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'fiefs', look: { plague: 0, jp: 0 }, scene: 'feudal',
    fig: 'Fiefs down, service up',
  },
  {
    kicker: '11.3', title: 'The manor and the Church', sub: 'daily life in the Middle Ages',
    body: `
      <p class="lede">Most people in medieval Europe were peasants who lived on a <b>manor</b>: a lord’s estate, with his house, a village, fields, a mill and a church.</p>
      <ul class="rules">
        <li>Many peasants were <b>serfs</b>. They were not slaves, but they could not leave the manor without the lord’s permission, and they worked his fields as well as their own.</li>
        <li>Under the <b>three-field system</b>, one field was sown in autumn, one in spring, and one was left fallow to rest. The fields took turns each year, as in the figure, so the soil stayed fertile.</li>
        <li>The manor made almost everything it needed. There was little trade and little money.</li>
      </ul>
      <p>The <b>Roman Catholic Church</b> was at the center of life. The pope in Rome led it, and priests baptized, married and buried people. Everyone owed the Church a <b>tithe</b>, a tenth (${pct(M.TITHE)}) of what they produced. Monks and nuns in monasteries prayed, cared for the sick and copied books by hand.</p>`,
    cam: { target: [ST.manor - 0.5, 0, 0], az: 0, el: 42, dist: 34 }, lit: 'church', look: { plague: 0, jp: 0 }, scene: 'manor',
    fig: 'A manor and its three fields',
  },
  {
    kicker: '11.4', title: 'The Crusades', sub: 'war for the Holy Land',
    body: `
      <p class="lede">Jerusalem is a holy city to Jews, Christians and Muslims. In the 1000s, the Seljuk Turks, who were Muslim, took much of Southwest Asia and threatened the Byzantine Empire.</p>
      <p>The Byzantine emperor asked the pope for help. In ${M.CRUSADE.called}, at Clermont in France, Pope Urban II called on Christians to win back the Holy Land. Thousands answered. This <b>First Crusade</b> marched to Constantinople, through Anatolia and Antioch, and took Jerusalem in ${M.CRUSADE.jerusalem}, killing many of its people.</p>
      <p>The crusaders set up small ${red('Crusader states')} along the coast. Later crusades mostly failed: the Muslim leader Saladin retook Jerusalem in ${M.CRUSADE.saladin}.</p>
      <p>The Crusades left lasting distrust between Christians and Muslims, and attacks on Jewish communities in Europe. They also increased trade: Europeans came home wanting spices, sugar and silk from the East, and Italian port cities grew rich carrying them.</p>`,
    cam: { target: camAt('cru', 20, 39), az: 0, el: 62, dist: 62 }, lit: 'crusade', look: { plague: 0, jp: 0 }, scene: 'cru',
    fig: 'Clermont to Jerusalem, 1095–1099',
  },
  {
    kicker: '11.5', title: 'Magna Carta and the Black Death', sub: 'limits on kings; a plague that changed Europe',
    body: `
      <p class="lede">In ${M.MAGNA}, English nobles forced King John to accept <b>Magna Carta</b> (“Great Charter”). It said the king had to obey the law too: he could not take property or raise certain taxes without the council’s consent, and free men could not be jailed without a lawful trial.</p>
      <p>Later in the 1200s, English kings began calling nobles and town leaders to meetings that became <b>Parliament</b>. These were early steps toward limited government.</p>
      <p>Then disaster struck. The <b>Black Death</b>, a plague spread by fleas on rats and from person to person, reached Sicily in 1347 on ships from the Black Sea. By 1351 it had swept across Europe, as in the figure, killing perhaps a third to a half of all Europeans.</p>
      <p>With so many dead, there were too few workers. Surviving peasants could demand better pay or leave for the towns, and serfdom weakened. Many people lost faith in a Church that could not stop the plague.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'plague', look: { plague: 1, jp: 0 }, scene: 'plague',
    fig: 'The Black Death, 1347–1351',
  },
  {
    kicker: '11.6', title: 'Early Japan', sub: 'islands that borrowed and adapted',
    body: `
      <p class="lede">Japan is a chain of islands off the coast of Korea and China. About ${pct(M.JAPAN.mountains)} of it is mountains, so people lived on narrow plains and along the coasts, and the sea both protected them and fed them.</p>
      <ul class="rules">
        <li>Japan’s oldest religion, <b>Shinto</b>, honors <b>kami</b>, spirits in nature, such as mountains, trees and rivers, and in ancestors.</li>
        <li>In the mid-500s, <b>Buddhism</b> arrived from Korea. Many Japanese practiced it alongside Shinto.</li>
        <li><b>Prince Shotoku</b> (${M.JAPAN.shotoku[0]}–${M.JAPAN.shotoku[1]}) sent scholars to China. By tradition he wrote the Seventeen-Article Constitution in ${M.JAPAN.constitution}, rules for officials built on Buddhist and Confucian ideas.</li>
        <li>Japan adopted Chinese writing and built its capitals on the plan of China’s.</li>
      </ul>
      <p>From ${M.JAPAN.heian}, in the <b>Heian period</b>, the emperor’s court at Heian-kyo (now Kyoto) prized poetry, fine clothes and manners. A lady of the court, <b>Murasaki Shikibu</b>, wrote <i>The Tale of Genji</i> in the early 1000s, often called the world’s first novel.</p>`,
    cam: { target: camAt('japan', 134, 37.5), az: 0, el: 62, dist: 44 }, lit: 'buddhism', look: { plague: 0, jp: 0 }, scene: 'japan',
    fig: 'Japan and the road from Korea',
  },
  {
    kicker: '11.7', title: 'Shoguns and samurai', sub: 'feudal Japan, and how it compares',
    body: `
      <p class="lede">While the court enjoyed its poetry, nobles in the countryside built private armies. In ${M.JAPAN.kamakura}, after a civil war, <b>Minamoto Yoritomo</b> set up a military government at Kamakura. In ${M.JAPAN.shogun} the emperor named him <b>shogun</b>, the top general. The emperor still reigned, but for most of the next seven centuries shoguns ruled.</p>
      <p>Japan’s warriors were the <b>samurai</b>. They served a lord and lived by a code later called <b>bushido</b>, “the way of the warrior”: loyalty to one’s lord, courage, and honor above life. In ${M.JAPAN.mongols[0]} and ${M.JAPAN.mongols[1]}, samurai and great storms turned back Mongol invasions.</p>
      <table class="data">
        <tr><th>Europe</th><th>Japan</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.jp}</td></tr>`).join('')}
      </table>
      <p>Both systems traded land for loyalty and service, and both had a warrior class with a code of honor. But Japan’s emperor was seen as sacred even without power, and Japan’s Buddhism and Shinto had no single leader like the pope.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'knights', look: { plague: 0, jp: 1 }, scene: 'feudal',
    fig: 'Feudal Japan',
  },
];

export const PLATES = {
  euland: { text: 'Europe, from Ireland to the Russian plains.', facts: () => [] },
  empire: { text: 'Charlemagne’s empire, spreading out from his capital at Aachen.', facts: s => { const e = M.empEvent(s.c); return [['year', `${Math.round(M.empYear(s.c))} CE`], ['latest', e ? e[1] : 'the Franks before Charlemagne']]; } },
  verdun: { text: 'The Treaty of Verdun split the empire among Charlemagne’s three grandsons.', facts: () => M.VERDUN.map(([n, who]) => [n, who]) },
  plague: { text: 'The Black Death, reaching each place in turn. The dates are schematic.', facts: s => [['year', `${Math.floor(M.plagueYear(s.c))}`], ['deaths', 'perhaps a third to a half of Europe']] },
  magna: { text: 'England, where King John accepted Magna Carta at Runnymede.', facts: () => [['sealed', `${M.MAGNA}`]] },
  king: { text: 'At the top: the king in Europe; in Japan, the emperor reigned and the shogun ruled.', facts: () => [['Europe', M.RANKS[0].euWhat], ['Japan', M.RANKS[0].jpWhat]] },
  lords: { text: 'Lords in Europe, daimyo in Japan: the great landholders.', facts: () => [['Europe', M.RANKS[1].euWhat], ['Japan', M.RANKS[1].jpWhat]] },
  knights: { text: 'Knights in Europe, samurai in Japan: warriors sworn to a lord.', facts: () => [['Europe', M.RANKS[2].euWhat], ['Japan', M.RANKS[2].jpWhat]] },
  peasants: { text: 'Most people: the peasants who farmed the land.', facts: () => [['Europe', M.RANKS[3].euWhat], ['Japan', M.RANKS[3].jpWhat]] },
  fiefs: { text: 'Fiefs: land granted by a lord to a vassal.', facts: s => [['now', M.feudStep(s.c)]] },
  service: { text: 'What vassals owed back: loyalty, soldiers, work and crops.', facts: s => [['now', M.feudStep(s.c)]] },
  crops: { text: 'The three fields: autumn crop, spring crop and fallow, turning each year.', facts: s => [0, 1, 2].map(f => [`field ${f + 1}`, M.FIELDS[M.fieldRole(f, M.manorYear(s.c))]]) },
  lordhouse: { text: 'The manor house, the lord’s home.', facts: () => [] },
  village: { text: 'The serfs’ cottages.', facts: () => [] },
  church: { text: 'The parish church, which every family owed a tithe.', facts: () => [['tithe', `a tenth (${pct(M.TITHE)}) of the harvest`]] },
  mill: { text: 'The lord’s mill. Serfs paid him, in grain, to grind their grain.', facts: () => [] },
  serfs: { text: 'Serfs: bound to the manor, working the lord’s fields and their own.', facts: () => [] },
  cruland: { text: 'Europe and Southwest Asia, from France to the Holy Land.', facts: () => [] },
  crusade: { text: 'The road of the First Crusade.', facts: s => [['year', `${Math.floor(M.crusYear(s.c))}`]] },
  states: { text: 'The Crusader states along the eastern Mediterranean coast.', facts: () => [['Jerusalem taken', `${M.CRUSADE.jerusalem}`], ['retaken by Saladin', `${M.CRUSADE.saladin}`]] },
  byzantium: { text: 'The Byzantine Empire, the eastern Roman Empire, ruled from Constantinople.', facts: () => [] },
  crucities: { text: 'The places on the crusaders’ road.', facts: () => [] },
  jpland: { text: 'Japan, Korea and the edge of China.', facts: () => [] },
  japan: { text: 'Japan: four main islands and thousands of small ones.', facts: () => [['mountains', `about ${pct(M.JAPAN.mountains)} of the land`]] },
  korea: { text: 'Korea, the bridge between China and Japan.', facts: () => [] },
  buddhism: { text: 'Buddhism’s crossing from the Korean kingdom of Paekche.', facts: () => [['arrived', 'mid-500s']] },
  capitals: { text: 'Japan’s capitals: Nara, then Heian-kyo (Kyoto), then the shoguns’ Kamakura.', facts: s => { const e = M.jpEvent(s.c); return [['year', `${Math.round(M.jpYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
};
