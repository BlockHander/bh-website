// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const ev = (es, y) => { let e = null; for (const x of es) if (x[0] <= y) e = x; return e; };

export const PAGES = [
  {
    kicker: 'Chapter 9', title: 'Islam, Africa and the Americas', sub: 'c. 600–1500 CE',
    body: `
      <p class="lede">While Rome’s western empire lay in pieces, great civilizations rose elsewhere: a new faith and empire in Southwest Asia, trading empires in West Africa, and cities of stone in the Americas.</p>
      <p>In ${M.MUHAMMAD.hijra} CE, a merchant named Muhammad left Mecca for Medina with his followers. Within about a century, lands from Spain to India were under Muslim rule, and the religion he taught, <b>Islam</b>, was spreading through them. In West Africa, the kings of <b>Ghana</b> and <b>Mali</b> grew rich on gold carried across the Sahara. In the Americas, the <b>Maya</b>, the <b>Aztec</b> and the <b>Inca</b> built cities, roads and calendars with no contact at all with Africa, Asia or Europe.</p>
      <p>The figure shows the lands under Muslim rule as the years pass, in ${red('red')}, from Arabia in ${M.MUHAMMAD.died} to Spain and Central Asia by ${M.SPREAD[2].y}.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'rule', look: { mali: 0 }, scene: 'islam',
    fig: 'Muslim rule spreads from Arabia',
  },
  {
    kicker: '9.1', title: 'The rise of Islam', sub: 'Muhammad and the Five Pillars',
    body: `
      <p class="lede">Muhammad was born in Mecca, a trading town in Arabia, about ${M.MUHAMMAD.born} CE. Muslims believe that from about ${M.MUHAMMAD.first}, God sent him messages through the angel Gabriel. These messages were later written down as the <b>Quran</b>, the holy book of Islam.</p>
      <p>Muhammad taught that there is one God (Allah, the Arabic word for God). Many of Mecca’s leaders, who earned money from pilgrims to the city’s many gods, turned against him. In ${M.MUHAMMAD.hijra} he and his followers moved to Medina. This journey, the <b>Hijra</b>, marks year 1 of the Islamic calendar. By ${M.MUHAMMAD.mecca} Muhammad had returned to Mecca, and when he died in ${M.MUHAMMAD.died}, most of Arabia was Muslim.</p>
      <p>Islam shares many prophets with Judaism and Christianity, among them Abraham, Moses and Jesus. Its practices are summed up in the <b>Five Pillars</b>:</p>
      <table class="data">
        ${M.PILLARS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: camAt('islam', 40, 23), az: 0, el: 64, dist: 26 }, lit: 'hijra', look: { mali: 0 }, scene: 'islam',
    fig: 'Mecca to Medina, 622',
  },
  {
    kicker: '9.2', title: 'The caliphates', sub: 'an empire of many peoples',
    body: `
      <p class="lede">After Muhammad died, his followers chose leaders called <b>caliphs</b> (“successors”). Arab armies quickly took Syria, Iraq, Egypt and Persia from the weakened Byzantine and Persian empires.</p>
      <ul class="rules">
        <li>A disagreement over who should lead split Muslims into <b>Sunni</b> and <b>Shia</b>, the two main branches of Islam today.</li>
        <li>The <b>Umayyad</b> caliphs ruled from Damascus. By ${M.SPREAD[2].y}, their empire reached from Spain to the Indus River.</li>
        <li>In ${M.ABBASID.from} the <b>Abbasids</b> took power and built a new capital, <b>Baghdad</b>, in ${M.ABBASID.baghdad}. Its scholars, in places like the House of Wisdom, translated Greek, Persian and Indian books and added to them.</li>
        <li>The mathematician ${M.KHWARIZMI} wrote the book that gave us the word <b>algebra</b>, and Muslim scholars spread the Indian numerals we call Arabic numerals.</li>
      </ul>
      <p>Most conquered people were allowed to keep their religions. Christians and Jews, as “people of the Book,” paid a special tax instead of serving in the army. Over time, many converted, and Arabic became the language of learning.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'wisdom', look: { mali: 0 }, scene: 'islam',
    fig: 'From Spain to the Indus',
  },
  {
    kicker: '9.3', title: 'Gold and salt', sub: 'trade across the Sahara',
    body: `
      <p class="lede">The Sahara is the world’s largest hot desert. Camel caravans crossed it to trade between North Africa and West Africa.</p>
      <p>West Africa had ${red('gold')}, but little salt. The Sahara had ${blue('salt')}, which people in the hot south needed to stay healthy and to keep food from spoiling. Traders met in the middle, and gold went north as salt went south, as in the figure.</p>
      <p>The kingdom of <b>Ghana</b> (not the modern country) grew rich by taxing this trade. Its kings controlled the gold trade and charged a tax on every load of salt that entered. Arab writers called it the “land of gold.”</p>
      <p>Traders also carried ideas. Muslim merchants brought Islam to West Africa’s trading towns, and many rulers and townspeople became Muslim.</p>`,
    cam: { target: camAt('sahara', -2, 22), az: 0, el: 62, dist: 52 }, lit: 'caravan', look: { mali: 0 }, scene: 'sahara',
    fig: 'Gold north, salt south',
  },
  {
    kicker: '9.4', title: 'The empire of Mali', sub: 'Sundiata and Mansa Musa',
    body: `
      <p class="lede">As Ghana declined, a new empire rose along the Niger River. About ${M.MALI.from}, a leader named <b>Sundiata</b> founded the empire of <b>Mali</b>. It controlled the gold fields and the trade towns, and grew larger than Ghana.</p>
      <p>Mali’s most famous ruler, <b>Mansa Musa</b>, was a Muslim. In ${M.MUSA.hajj} he made the pilgrimage to Mecca with thousands of people and camels carrying gold. He gave away so much gold in Cairo that its value there fell for years. Mapmakers in Europe began drawing Mali on their maps.</p>
      <p>Mansa Musa brought back scholars and architects. In <b>Timbuktu</b> he had a great mosque built, finished about ${M.MUSA.mosque}, and the city became a center of Islamic learning, with libraries of handwritten books.</p>
      <p>In the figure, ${red('red')} Mali spreads out from its heartland, and then Mansa Musa sets out for Mecca.</p>`,
    cam: { target: camAt('sahara', 10, 21), az: 0, el: 62, dist: 70 }, lit: 'musa', look: { mali: 1 }, scene: 'mali',
    fig: 'Mali, and the road to Mecca',
  },
  {
    kicker: '9.5', title: 'The Maya', sub: 'city-states of the rain forest',
    body: `
      <p class="lede">The Maya lived in what is now southern Mexico and Guatemala. Their cities were at their height in the <b>Classic period</b>, about ${M.MAYA.from} to ${M.MAYA.classicEnd} CE.</p>
      <ul class="rules">
        <li>The Maya were never one empire. Each city-state, such as Tikal, had its own king, and cities often fought each other.</li>
        <li>They built stone <b>pyramids</b> topped with temples, and ball courts and palaces.</li>
        <li>They farmed maize, beans and squash, cleared fields in the forest, and built raised fields and terraces.</li>
        <li>Their priests studied the sky. They made accurate <b>calendars</b> and used a symbol for <b>zero</b>.</li>
        <li>They had a full writing system of <b>glyphs</b>, carved on stone monuments and painted in books.</li>
      </ul>
      <p>After about ${M.MAYA.classicEnd}, people left the great southern cities, perhaps because of drought, war and too little farmland. Maya cities in the north went on, and millions of Maya people live in the region today.</p>`,
    cam: { target: camAt('am', -92, 17), az: 0, el: 62, dist: 34 }, lit: 'maya', look: { mali: 0 }, scene: 'am',
    fig: 'The Maya',
  },
  {
    kicker: '9.6', title: 'The Aztec', sub: 'a city in a lake',
    body: `
      <p class="lede">The Mexica, later called the Aztec, came to the Valley of Mexico as poor wanderers. About ${M.AZTEC.founded} they founded <b>Tenochtitlan</b> on an island in Lake Texcoco.</p>
      <p>They made more land by building <b>chinampas</b>: plots of mud from the lake bed, held in place by fences and trees, as in the figure. These fields were very rich and could be harvested several times a year. Causeways linked the island to the shore.</p>
      <p>In ${M.AZTEC.alliance} the Mexica formed the Triple Alliance with two other cities and began to conquer their neighbors. Conquered peoples had to send <b>tribute</b>: food, cloth, feathers, gold and captives for sacrifice to the gods. By ${M.AZTEC.height}, Tenochtitlan was one of the largest cities in the world.</p>
      <p>That year, the Spanish under Hernán Cortés arrived. With the help of peoples who hated Aztec rule, and of diseases like smallpox, they took Tenochtitlan in ${M.AZTEC.fall}.</p>`,
    cam: { target: [ST.city, 0, 0.6], az: 0, el: 44, dist: 30 }, lit: 'chinampas', look: { mali: 0 }, scene: 'city',
    fig: 'Tenochtitlan and its chinampas',
  },
  {
    kicker: '9.7', title: 'The Inca', sub: 'an empire in the Andes',
    body: `
      <p class="lede">The Inca began as a small kingdom around <b>Cuzco</b>, high in the Andes Mountains. From ${M.INCA.pachacuti}, the ruler <b>Pachacuti</b>, his son and his grandson conquered an empire that stretched about 4,000 km along western South America.</p>
      <ul class="rules">
        <li>A network of ${red('roads')}, about ${M.INCA.roadKm.toLocaleString('en-US')} km in all, crossed mountains and deserts, with rope bridges, storehouses and relay runners who carried messages.</li>
        <li>The Inca had no writing. Officials kept records on <b>quipu</b>, knotted strings whose knots stood mostly for numbers.</li>
        <li>Farmers cut <b>terraces</b> into steep mountainsides to grow potatoes and maize.</li>
        <li>Instead of taxes in money, people owed the state work, called <b>mit’a</b>: building roads, farming the state’s land or serving in the army.</li>
      </ul>
      <p>In ${M.INCA.fall - 1}, the Spanish under Francisco Pizarro arrived during a civil war between two brothers who both claimed the throne. By ${M.INCA.fall} they had captured and killed the Inca ruler and taken Cuzco.</p>`,
    cam: { target: camAt('am', -86, 0), az: 0, el: 62, dist: 82 }, lit: 'road', look: { mali: 0 }, scene: 'am',
    fig: 'Three civilizations of the Americas',
  },
];

export const PLATES = {
  islamland: { text: 'Southwest Asia, North Africa and southern Europe, where the first caliphates ruled.', facts: () => [] },
  rule: { text: 'The lands under Muslim rule by the year shown.', facts: s => { const e = M.islEvent(s.c); return [['year', `${Math.round(M.islYear(s.c))} CE`], ['latest', e ? e[1] : 'before Muhammad’s first revelation']]; } },
  hijra: { text: 'The Hijra: Muhammad and his followers move from Mecca to Medina. It begins the Islamic calendar.', facts: () => [['year', `${M.MUHAMMAD.hijra} CE`]] },
  cities: { text: 'Mecca and Medina, Islam’s holy cities; Damascus and Baghdad, the capitals of the caliphs; Córdoba in Muslim Spain.', facts: () => [['Baghdad founded', `${M.ABBASID.baghdad} CE`]] },
  wisdom: { text: 'Books in Baghdad: scholars translated works of Greek, Persian and Indian science and wrote new ones.', facts: () => [['Abbasids from', `${M.ABBASID.from} CE`]] },
  saharaland: { text: 'North and West Africa, with the Sahara between them.', facts: () => [] },
  ghana: { text: 'Ghana: an empire that grew rich by taxing the trade in gold and salt.', facts: () => [['capital', 'probably Koumbi Saleh']] },
  mali: { text: 'Mali: founded by Sundiata, it ruled the gold fields and the trading towns of the Niger.', facts: s => [['year', `${Math.round(M.maliYear(s.c))} CE`]] },
  caravan: { text: 'The caravan road across the Sahara, from Sijilmasa to Taghaza’s salt mines to Timbuktu.', facts: () => [] },
  gold: { text: 'Gold from West African mines, carried north to North Africa and on to Europe.', facts: () => [] },
  salt: { text: 'Salt from Taghaza, carried south, where it was scarce and needed.', facts: () => [] },
  places: { text: 'The towns at the ends of the caravan routes.', facts: () => [] },
  musa: { text: 'Mansa Musa’s pilgrimage to Mecca, by way of Cairo.', facts: () => [['year', `${M.MUSA.hajj}`], ['reign', `c. ${M.MUSA.reign[0]}–${M.MUSA.reign[1]}`]] },
  amland: { text: 'Mesoamerica and South America.', facts: () => [] },
  maya: { text: 'The Maya city-states.', facts: () => [['Classic period', `c. ${M.MAYA.from}–${M.MAYA.classicEnd} CE`]] },
  aztec: { text: 'The Aztec Empire, ruled from Tenochtitlan.', facts: () => [['Triple Alliance', `${M.AZTEC.alliance}`], ['fell', `${M.AZTEC.fall}`]] },
  inca: { text: 'The Inca Empire, ruled from Cuzco.', facts: () => [['conquests begin', `${M.INCA.pachacuti}`], ['fell', `${M.INCA.fall}`]] },
  road: { text: 'The Inca road along the Andes, the spine of a much larger network.', facts: () => [['roads in all', `about ${M.INCA.roadKm.toLocaleString('en-US')} km`]] },
  amcities: { text: 'Three capitals: Tikal, Tenochtitlan and Cuzco.', facts: s => { const e = ev(M.AM_EVENTS, M.amYear(s.c)); return [['year', `${Math.round(M.amYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
  lake: { text: 'Lake Texcoco, the shallow lake around Tenochtitlan.', facts: () => [] },
  island: { text: 'Tenochtitlan, joined to the shore by causeways.', facts: () => [['founded', `about ${M.AZTEC.founded}`]] },
  templo: { text: 'The Great Temple at the city’s center: a pyramid with two shrines on top.', facts: () => [] },
  chinampas: { text: 'Chinampas: plots of rich mud built out into the lake, farmed for maize, beans and squash.', facts: s => [['now', M.cityStep(s.c)]] },
};
