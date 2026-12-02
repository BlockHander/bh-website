// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const n = x => x.toLocaleString('en-US');
const Z = M.ZHENG, MF = M.MON_FACTS;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: 'Unit 2', title: 'Networks of exchange', sub: 'c. 1200–1450',
    body: `
      <p class="lede">Between about ${M.PERIOD.from} and ${M.PERIOD.to} three great networks carried more goods, people and ideas farther than ever before: the overland <b>Silk Roads</b> across Central Asia, the sea lanes of the <b>Indian Ocean</b>, and the caravan routes across the <b>Sahara</b>. For a century the Mongol Empire joined much of Eurasia under one rule.</p>
      <p>The unit has three big ideas. First, <b>improved transportation technologies and commercial practices</b> (caravanserais, credit and paper money, the compass and bigger ships, the camel saddle) increased the volume of trade and widened its reach, and the <b>expansion of empires</b>, the Mongols above all, made it safer. Second, trade had <b>consequences</b>: states grew rich on it, merchants settled in foreign ports, and religions, technologies, crops and diseases traveled with the goods. Third, the networks can be <b>compared</b>: what they carried, how, and who gained.</p>
      <p>Most of what moved was <b>luxury goods</b>, light and valuable enough to repay a long journey: silk and cotton cloth, porcelain, spices, precious metals and gems, and enslaved people. Few merchants traveled a whole route; goods passed from hand to hand, market to market.</p>
      <p>The figure is Afro-Eurasia with the three networks on it: ${red('red')} the Silk Roads, ${blue('blue')} the Indian Ocean, gray the trans-Saharan routes. Caravans and ships go out and back along each; a camel’s red load is heading west or north (silk, gold), its blue load east or south (silver, salt).</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>2.1</td><td>The Silk Roads</td></tr>
        <tr><td>2.2</td><td>The Mongol Empire and the making of the modern world</td></tr>
        <tr><td>2.3</td><td>Exchange in the Indian Ocean</td></tr>
        <tr><td>2.4</td><td>Trans-Saharan trade routes</td></tr>
        <tr><td>2.5</td><td>Cultural consequences of connectivity</td></tr>
        <tr><td>2.6</td><td>Environmental consequences of connectivity</td></tr>
        <tr><td>2.7</td><td>Comparison of economic exchange</td></tr>
      </table>
      <p>Unit 2 is about 8–10% of the AP exam.</p>`,
    cam: { target: camAt('net', 65, 13), az: 0, el: 64, dist: 86 }, lit: 'ocean', look: { silk: 0, trav: 0 }, scene: 'net',
    fig: 'Three networks, c. 1200–1450',
  },
  {
    kicker: '2.1', title: 'The Silk Roads', sub: 'caravans across Central Asia',
    body: `
      <p class="lede">The Silk Roads were not one road but a web of caravan routes linking China, Central Asia, Persia and the Mediterranean. After 1200 they carried more than ever, because <b>commercial practices and transportation technologies improved</b> and because <b>demand for luxury goods</b> grew across Afro-Eurasia.</p>
      <p><b>Technologies and practices.</b> <b>Caravanserais</b>, walled inns about a day’s travel (${M.SERAI.km} km) apart, gave caravans water, food, shelter and a market. Bactrian camels, which carry roughly ${M.MONEY.camelKg} kg (estimates vary), crossed the deserts and passes. Merchants trusted <b>forms of credit</b>: China’s “flying cash,” deposit certificates from ${M.MONEY.flying}; the <b>bills of exchange</b> and cheques (sakk) of Muslim merchants, paid in another city; and Italian <b>banking houses</b>. A <b>money economy</b> spread: Song China issued the first government <b>paper money</b> (from ${M.MONEY.jiaozi}), and the Mongol Yuan made paper notes its currency from ${M.MONEY.yuanChao}.</p>
      <p><b>Goods.</b> Demand for luxuries set the trade. <b>Chinese, Persian and Indian artisans and merchants expanded their production of textiles and porcelain for export</b>, and Song China’s output of <b>iron and steel</b> grew. Light, valuable goods paid for the journey; bulky ones did not.</p>
      <table class="data">
        <tr><th>westward</th><th>eastward</th></tr>
        <tr><td>${M.SILK_GOODS.west.join(', ')}</td><td>${M.SILK_GOODS.east.join(', ')}</td></tr>
      </table>
      <p><b>Effects.</b> Trade made <b>trading cities</b> rich: oases such as <b>Kashgar</b>, where routes round the Taklamakan desert met, and <b>Samarkand</b> and Bukhara in Central Asia. When the Mongols ruled the whole route, from the 1250s to the 1350s, merchants crossed it in more safety than before or after, and the Silk Roads reached their height. The route drawn from Chang’an to Constantinople is about ${n(M.SILK_KM)} km; few merchants went the whole way. Italian merchants from Venice and Genoa met the caravans at the Black Sea and the Levant.</p>
      <p>The figure follows the caravans: ${red('red')} loads westward, ${blue('blue')} eastward, past caravanserais and the trading cities.</p>`,
    cam: { target: camAt('net', 64, 24), az: 0, el: 66, dist: 52 }, lit: 'silk', look: { silk: 1, trav: 0 }, scene: 'silk',
    fig: 'The Silk Roads',
  },
  {
    kicker: '2.2', title: 'The Mongol Empire and the making of the modern world', sub: 'conquest, then connection',
    body: `
      <p class="lede">In ${MF.chinggis} a Mongol chief, Temüjin, was proclaimed <b>Chinggis (Genghis) Khan</b>. In about seventy years his armies and his heirs’ had built the largest contiguous land empire in history, about ${MF.area}, and joined China, Central Asia, Persia and the Rus’ under one family’s rule.</p>
      <p><b>How they conquered.</b> Mounted archers, each with several horses, moved faster than any rival. Armies were organized in units of 10, 100, 1,000 and 10,000, promoted by merit, and fed by intelligence on their enemies. Engineers from China and Persia built siege engines. Cities that surrendered were usually spared; cities that resisted, such as Merv, Nishapur and Baghdad, were destroyed as a warning.</p>
      <table class="data">
        <tr><th>years</th><th>conquest</th></tr>
        <tr><td>1209–1227</td><td>the Tangut kingdom of Xi Xia</td></tr>
        <tr><td>1211–1234</td><td>the Jin of north China (Zhongdu, Beijing, fell 1215)</td></tr>
        <tr><td>1219–1221</td><td>Khwarazm in Central Asia (Bukhara and Samarkand, ${ev('Samarkand')})</td></tr>
        <tr><td>1236–1241</td><td>the steppe and the Rus’ (Kyiv, ${ev('Kyiv')}); raids into Poland and Hungary (${MF.legnica})</td></tr>
        <tr><td>${ev('Baghdad')}</td><td>Baghdad sacked by Hülegü: the Abbasid caliphate ends</td></tr>
        <tr><td>1268–${MF.song}</td><td>the Southern Song, by Kublai Khan</td></tr>
      </table>
      <p><b>Limits.</b> The Mamluks of Egypt beat the Mongols at <b>Ain Jalut</b> (${ev('Ain Jalut')}); invasions of Japan (1274 and 1281) were wrecked by storms and resistance; Đại Việt and the Delhi Sultanate held them off. After ${M.MON.split} a succession war split the empire into four <b>khanates</b>:</p>
      <table class="data">
        <tr><th>khanate</th><th>ruled</th><th>end</th></tr>
        ${M.KHANATES.map(k => `<tr><td>${k.name}</td><td>${k.ruled}</td><td>${k.end}</td></tr>`).join('')}
      </table>
      <p><b>The making of the modern world.</b> Mongol rule (the <b>Pax Mongolica</b>) protected merchants, lent them capital, and ran the <b>yam</b>, relay stations with fresh horses for messengers; a metal pass, the <b>paiza</b>, gave safe conduct. The Mongols moved artisans, scholars and officials from one end of the empire to the other, and <b>technological and cultural transfers</b> followed: the Mongols wrote their language in the <b>Uyghur script</b>; Hülegü founded an observatory at Maragha (${MF.maragha}) where Persian and Chinese astronomers worked; Greek and Islamic medical knowledge reached western Europe; numbering systems, Hindu–Arabic numerals with zero, spread to Europe. Rulers adopted local faiths: the Ilkhans became Muslim (Ghazan, ${MF.ghazan}), the Yuan favored Tibetan Buddhism.</p>
      <p><b>The cost</b> was enormous: millions killed, irrigation works in Persia and Iraq wrecked. And the routes that carried silk also carried plague (2.6). The Ilkhanate broke up after 1335, and the Ming drove the Yuan out of China in ${MF.ming}.</p>
      <p>The figure runs from ${M.MON.y0} to ${M.MON.y1}: Mongol rule (${red('red')}) spreads campaign by campaign, then stands at four heights, one per khanate; ${blue('blue')} the states that held the Mongols off.</p>`,
    cam: { target: camAt('mon', 80, 36), az: 0, el: 62, dist: 74 }, lit: 'mongols', look: { plague: 0 }, scene: 'mon',
    fig: 'The Mongol Empire, 1206–1294',
  },
  {
    kicker: '2.3', title: 'Exchange in the Indian Ocean', sub: 'riding the monsoons',
    body: `
      <p class="lede">The Indian Ocean was the largest network of all. Its sailors knew the <b>monsoon</b>: from about June to September the wind blows from the southwest, from about December to March from the northeast. A ship could sail to India or China on one monsoon and home on the next.</p>
      <p><b>Technologies.</b> The <b>magnetic compass</b>, used for navigation in Song China by the early 1100s; the <b>astrolabe</b>, refined by Muslim scholars, for finding latitude; Arab <b>dhows</b> with lateen sails and sewn planks; and Chinese <b>junks</b>, large ships with several masts, stern-post rudders and watertight compartments, which could carry bulk cargo as well as luxuries.</p>
      <table class="data">
        <tr><th>from</th><th>goods</th></tr>
        <tr><td>East Africa</td><td>gold (from Great Zimbabwe), ivory, enslaved people, timber</td></tr>
        <tr><td>Arabia, Persia</td><td>horses, frankincense, pearls</td></tr>
        <tr><td>India</td><td>cotton textiles (Gujarat), pepper (Malabar), gems</td></tr>
        <tr><td>Southeast Asia</td><td>cloves, nutmeg and other spices; tin</td></tr>
        <tr><td>China</td><td>porcelain, silk, iron goods</td></tr>
      </table>
      <p><b>Diasporic communities.</b> Because merchants waited months for the wind to turn, many settled abroad and married locally: <b>Arab and Persian merchants in East African ports</b>, <b>Chinese merchants in Southeast Asia</b>, Muslim merchants in Quanzhou and Calicut, Gujaratis in Malacca, Jewish merchants from Cairo to India. They carried their faiths and customs with them; Islam spread along the coasts this way.</p>
      <p><b>States that grew with the trade.</b> The <b>Swahili city-states</b> of the East African coast, Kilwa, Mombasa, Malindi and Mogadishu, grew rich exporting gold and ivory; their language, Swahili, is Bantu with many Arabic words, and their rulers were Muslim. Inland, <b>Great Zimbabwe</b> (${M.STATES.zimbabwe}), a city of stone walls of perhaps ${M.STATES.zimPop} people, sent its gold to the coast. <b>Gujarat</b> sold cotton cloth across the ocean. The <b>Sultanate of Malacca</b>, founded about ${M.STATES.malacca}, controlled the strait between the Indian Ocean and the South China Sea and grew rich taxing the ships that passed.</p>
      <p><b>Zheng He.</b> The Ming emperor Yongle sent the admiral Zheng He, a Muslim eunuch, on ${Z.voyages} voyages (${Z.y0}–${Z.y1}) to Southeast Asia, India, the Persian Gulf and East Africa. The first fleet had, by the official history, ${Z.ships} great “treasure ships” and about ${n(Z.men)} men. The voyages displayed Ming power and enrolled states in China’s <b>tributary system</b>; they founded no colonies. After ${Z.y1} the Ming, facing the Mongols on their northern frontier and the cost, stopped them.</p>
      <p>The figure runs through a year: the monsoon arrows swing round, merchant ships (${red('red')}) sail north-east on the summer monsoon and back on the winter one; ${blue('blue')} Zheng He’s fleet; gray the states that grew with the trade.</p>`,
    cam: { target: camAt('ind', 76, 4), az: 0, el: 62, dist: 64 }, lit: 'lanes', look: {}, scene: 'ind',
    fig: 'The Indian Ocean through a year',
  },
  {
    kicker: '2.4', title: 'Trans-Saharan trade routes', sub: 'gold north, salt south',
    body: `
      <p class="lede">Camel caravans crossed the Sahara between the towns of North Africa and the Sahel, the grassland on its southern edge. The trade made West African kingdoms rich, above all the <b>Mali Empire</b>.</p>
      <p><b>Technologies.</b> The <b>camel</b>, which can go days without water, and the <b>camel saddle</b>, which let a rider carry heavy loads and fight from its back, made the crossing possible. Merchants traveled in <b>caravans</b>, often of hundreds of camels, guided by Berber nomads from oasis to oasis.</p>
      <table class="data">
        <tr><th>north across the Sahara</th><th>south across the Sahara</th></tr>
        <tr><td>${M.TRADE.north.join(', ')}</td><td>${M.TRADE.south.join(', ')}</td></tr>
      </table>
      <p>West Africa had gold, from the fields of Bambuk and Bure, but little salt, which people need in a hot climate; the desert had salt, mined in slabs at <b>Taghaza</b>. North Africa and Europe wanted gold for coins.</p>
      <p><b>The growth of Mali.</b> <b>Sundiata Keita</b> defeated the Sosso at Kirina (c. ${M.MALI.kirina}) and founded Mali. Its rulers (mansas) controlled the goldfields and the Niger trade towns, Timbuktu, Djenné and, from about 1325, Gao, and taxed the gold, salt and copper that passed through. The mansas were Muslim, which tied them to North African merchants and scholars; most of their subjects kept older beliefs.</p>
      <p><b>Mansa Musa</b> (reigned ${M.MUSA.reign}; dates vary) made the <b>hajj</b> to Mecca in ${M.MUSA.hajj}–${M.MUSA.back} with a huge caravan. In Cairo he gave away and spent so much gold that, the Arab scholar al-Umari wrote some twelve years later, its value there had not recovered. He came home with scholars and an architect; Timbuktu’s Djinguereber Mosque dates from ${M.MUSA.mosque}, and the city became a center of Islamic learning. A European map, the Catalan Atlas (1375), shows him holding a nugget of gold. Ibn Battuta visited Mali in ${M.IBN_MALI.y}–${M.IBN_MALI.back}. In the 1400s Mali weakened, and Songhai, centered on Gao, took its place.</p>
      <p>The figure runs from ${M.SAH.y0}: Mali (${red('red')}) spreads from Niani; caravans carry gold north (${red('red')} loads) and salt south (${blue('blue')}); Mansa Musa’s route to Mecca draws as the year reaches ${M.MUSA.hajj} (the exact route is not known).</p>`,
    cam: { target: camAt('sah', 10, 21), az: 0, el: 64, dist: 52 }, lit: 'caravans', look: {}, scene: 'sah',
    fig: 'Across the Sahara',
  },
  {
    kicker: '2.5', title: 'Cultural consequences of connectivity', sub: 'faiths, ideas and travelers',
    body: `
      <p class="lede">Goods were not all that moved. Merchants, pilgrims, missionaries and scholars carried <b>religions, technologies, literary and artistic traditions</b> along the same routes, and some <b>cities</b> grew rich and large as meeting points.</p>
      <p><b>Religions.</b> <b>Buddhism</b> continued to shape East Asia: Zen (Chan) took root in Japan from the 1190s. <b>Hinduism and Buddhism</b> shaped Southeast Asia, where Angkor Wat was built as a Hindu temple in the 1100s and later became Buddhist. <b>Islam</b> spread into sub-Saharan Africa (Mali, the Swahili coast) and Southeast Asia (Sumatra by the 1290s, Malacca in the 1400s), carried by merchants and Sufi teachers more than by conquest.</p>
      <p><b>Science and technology.</b> Muslim scholars built on <b>Greek and Indian mathematics</b>, including the Indian numerals and zero. <b>Greek science and philosophy returned to western Europe</b> through Muslim al-Andalus (Spain), where texts were translated into Latin, as at Toledo. <b>Paper, printing and gunpowder</b> spread from East Asia into the Islamic world and Europe: a gunpowder recipe appears in Europe by 1267 and a picture of a cannon by 1326.</p>
      <p><b>Art.</b> Under the Mongols, Persian painters took up Chinese styles; Chinese potters at Jingdezhen painted porcelain with cobalt blue from Persia, the blue-and-white that was then shipped back to the Islamic world.</p>
      <table class="data">
        <tr><th>traveler</th><th>journeys</th><th>left us</th></tr>
        ${M.TRAV.map(t => `<tr><td>${t.who}, from ${t.from}</td><td>${t.years}</td><td>${t.book}</td></tr>`).join('')}
      </table>
      <p><b>Travelers</b> show how connected the world was. <b>Ibn Battuta</b>, a Muslim judge from Tangier, traveled ${M.TRAV[0].km} through the Dar al-Islam, from Mali to China, working as a judge in Delhi and the Maldives: everywhere he found Muslim communities, Islamic law and Arabic. <b>Marco Polo</b>, a Venetian, served Kublai Khan for some seventeen years; his book made Europeans curious about Asia’s wealth (some historians doubt parts of it). <b>Margery Kempe</b>, an English Christian mystic, made pilgrimages to Jerusalem, Rome and Santiago de Compostela; her book is often called the first autobiography in English.</p>
      <p>The figure draws the three journeys in turn: ${red('red')} Ibn Battuta, ${blue('blue')} Marco Polo, gray Margery Kempe.</p>`,
    cam: { target: camAt('net', 64, 15), az: 0, el: 64, dist: 86 }, lit: 'ibn', look: { silk: 0, trav: 1 }, scene: 'trav',
    fig: 'Three travelers',
  },
  {
    kicker: '2.6', title: 'Environmental consequences of connectivity', sub: 'crops and the Black Death',
    body: `
      <p class="lede">Along the trade routes moved <b>crops</b>, which let farmers feed more people, and <b>pathogens</b>, which killed them. Both changed the size of whole populations.</p>
      <p><b>Crops.</b> <b>Champa rice</b>, from Champa in present-day Vietnam, ripened fast and stood up to drought; the Song emperor ${M.CHAMPA.emperor} had its seed spread through the Yangtze valley in ${M.CHAMPA.y}. With two harvests a year in the south, China’s population passed ${M.CHAMPA.chinaPop} (estimates vary). <b>Bananas</b>, from Southeast Asia, had crossed the Indian Ocean to East Africa and spread inland, where they fed growing farming populations. <b>Citrus</b>, sour oranges, lemons and limes, was carried west by Muslim farmers and traders to Sicily and al-Andalus, part of a wider spread of crops and irrigation in the Islamic world.</p>
      <p><b>The Black Death.</b> Bubonic plague is caused by a bacterium carried by fleas on rodents; in the lungs it spreads from person to person. DNA from graves near Lake Issyk-Kul, in present-day Kyrgyzstan, dated 1338–1339, points to an origin in Central Asia. It traveled west along Mongol trade routes to the Golden Horde, and in ${M.PLAGUE.caffa} reached Caffa, a Genoese port in Crimea. Genoese ships carried it to Constantinople, Sicily and Egypt in ${M.PLAGUE.messina}; by 1353 it had crossed Europe to Moscow.</p>
      <table class="data">
        <tr><th>region</th><th>reached</th></tr>
        ${M.SPREAD.filter((_, i) => [0, 2, 3, 4, 5, 10, 13, 14].includes(i)).map(s => `<tr><td>${s.name}</td><td>${Math.floor(s.d0)}</td></tr>`).join('')}
      </table>
      <p><b>The toll.</b> Europe lost ${M.PLAGUE.europe} of its people between 1347 and 1351; Egypt and Syria perhaps ${M.PLAGUE.egypt} (estimates vary). Plague returned every few decades. <b>Effects:</b> with fewer workers, wages rose and peasants demanded more, as in the French Jacquerie (1358) and the English Peasants’ Revolt (1381); serfdom weakened in western Europe; Jews were blamed and massacred in many towns; trade fell, and the weakened Mongol khanates broke apart.</p>
      <p>The figure runs from ${M.PLAGUE.y0} to ${M.PLAGUE.y1}: the plague (${red('red')}) spreads region by region, dated where it arrived; ${blue('blue')} the routes by which Champa rice, bananas and citrus spread.</p>`,
    cam: { target: camAt('mon', 62, 26), az: 0, el: 64, dist: 80 }, lit: 'plague', look: { plague: 1 }, scene: 'plague',
    fig: 'The Black Death, 1338–1353',
  },
  {
    kicker: '2.7', title: 'Comparison of economic exchange', sub: 'three networks side by side',
    body: `
      <p class="lede">Comparing means naming similarities and differences and explaining them. The three networks of 1200–1450 were alike in what drove them and different in how they worked.</p>
      <table class="data">
        <tr><th></th><th>Silk Roads</th><th>Indian Ocean</th><th>trans-Saharan</th></tr>
        ${M.COMPARE.map(r => `<tr><td>${r.row}</td><td>${r.silk}</td><td>${r.ocean}</td><td>${r.sahara}</td></tr>`).join('')}
      </table>
      <p><b>Similarities.</b> All three grew because of <b>new technologies adapted to their environments</b> (the camel saddle, the caravanserai, the compass and the monsoon) and <b>new commercial practices</b> such as credit. All carried mostly <b>luxury goods</b> for elites. Merchants, not governments, did most of the trading, but <b>states grew rich by protecting and taxing it</b>: the Mongols, Mali, Malacca, the Swahili cities. All spread <b>Islam</b>, which gave merchants a shared law, language and trust from West Africa to Southeast Asia, and all carried crops and disease.</p>
      <p><b>Differences.</b> <b>Volume:</b> a ship carried far more than a caravan, so the Indian Ocean also moved bulk goods (cloth, timber, rice) and was the largest network. <b>Dependence on empire:</b> the Silk Roads flourished under one power, the Mongols, and declined when the khanates broke up and plague struck; no single empire controlled the Indian Ocean (Zheng He’s voyages were a brief exception); the trans-Saharan trade was bound up with one state, Mali, whose rulers taxed its gold and salt. <b>Environment:</b> steppe and desert by camel, open sea by the wind.</p>
      <p><b>Continuity and change.</b> Over the period the volume of trade and the range of the networks grew, carried by older routes and new practices. After 1450 the Ottomans sat across the land routes, and in 1498 a Portuguese fleet reached India round Africa: Unit 4 begins there.</p>
      <p>The figure is the period on one strip: events appear as the year reaches them, the Mongols’ and the Silk Roads’ (${red('red')}) above it, the Indian Ocean’s (${blue('blue')}), the Sahara’s (gray) and those of travel, plague and ideas (black) below; the bars are the Pax Mongolica, Mali, the Black Death and Zheng He’s voyages.</p>`,
    cam: { target: [ST.time - 1.6, 1.2, 0], az: 0, el: 12, dist: 68 }, lit: 'timeline', look: {}, scene: 'time',
    fig: 'The period on one strip',
  },
];

const cap = s => s[0].toUpperCase() + s.slice(1);
const mon = s => { const y = M.monYear(s.c), r = M.monNow(y); return [['year', `${Math.round(y)}`], ['latest', r ? r.name : '—']]; };
const trav = t => s => { const i = M.TRAV.indexOf(t), st = M.stopAt(t, M.travU(s.c, i)); return [['years', t.years], ['now', `${st[3]}, ${st[2]}`], ['distance', t.km || '—']]; };

export const PLATES = {
  silk: { text: `The Silk Roads: caravan routes from Chang’an through Central Asia to Persia, Constantinople and the Black Sea, with Venice and Genoa at the far end. About ${n(M.SILK_KM)} km from Chang’an to Constantinople on the route drawn.`, facts: s => [['westward', M.SILK_GOODS.west.join(', ')], ['eastward', M.SILK_GOODS.east.join(', ')], ['caravan out', `${Math.round(M.tripU(s.c, 0) * 100)}% of the way`]] },
  ocean: { text: 'The Indian Ocean: sea lanes from East Africa and Arabia to India, Malacca and China, sailed on the monsoon winds. The largest of the three networks.', facts: () => [['ships', 'dhows and junks'], ['winds', 'the monsoons'], ['ports', 'Kilwa, Aden, Hormuz, Calicut, Malacca, Quanzhou']] },
  sahara: { text: 'The trans-Saharan routes: camel caravans between North Africa and the Sahel, gold north and salt south.', facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')]] },
  serai: { text: `Caravanserais: walled inns with a courtyard for the animals and rooms round it, about a day’s travel (${M.SERAI.km} km) apart, often built by rulers to draw trade.`, facts: () => [['gave', 'water, food, shelter, a market'], ['spacing', `about ${M.SERAI.km} km`]] },
  cities: { text: 'Trading cities of the Silk Roads: oases and capitals where caravans rested, traded and changed hands.', facts: () => M.CITIES.slice(0, 6).map(c => [c.name, c.what]) },
  ...Object.fromEntries(M.TRAV.map(t => [t.key, { text: `${t.who}, ${t.years}, from ${t.from}. Left us ${t.book}. The route drawn is simplified.`, facts: trav(t) }])),
  mongols: { text: `The Mongol Empire, conquered region by region from ${MF.chinggis}; after ${M.MON.split} split into four khanates, drawn at four heights. Regions and dates are approximate: a schematic of control, not a survey.`, facts: s => [...mon(s), ['area at its height', MF.area]] },
  armies: { text: 'The Mongol armies: mounted archers in units of 10, 100, 1,000 and 10,000, with Chinese and Persian siege engineers. Each army stands where a campaign was fought, while it was fought.', facts: s => { const y = M.monYear(s.c), a = M.MONGOL.filter(r => r.d0 <= y && y <= r.d1 + 1).map(r => r.name); return [['year', `${Math.round(y)}`], ['campaigns', a.length ? a.join('; ') : '—']]; } },
  resist: { text: 'States that held the Mongols off: the Mamluks at Ain Jalut, Japan, Đại Việt and the Delhi Sultanate.', facts: () => M.RESIST.map(r => [cap(r.name.replace(/^the /, '')), r.what]) },
  mplaces: { text: 'Turning points of the conquests, each rising in its year: Mongol victories red, Mongol defeats blue.', facts: s => { const y = M.monYear(s.c), p = M.MPLACES.filter(q => q.y <= y).pop(); return [['year', `${Math.round(y)}`], ['latest', p ? `${p.name}: ${p.text}` : '—']]; } },
  plague: { text: `The Black Death, region by region from Central Asia (${M.SPREAD[0].d0}) to the Rus’ (1353). Dates are when it arrived; the spread within each region is schematic.`, facts: s => { const y = M.plagueYear(s.c), r = M.spreadNow(y); return [['year', `${Math.round(y)}`], ['reached', r ? r.name : '—'], ['Europe lost', M.PLAGUE.europe]]; } },
  ...Object.fromEntries(M.CROPS.map(c => [c.key, { text: `${cap(c.name)}: ${c.what}.`, facts: () => c.y ? [['spread in China', `from ${c.y}`]] : [] }])),
  lanes: { text: 'Merchant ships, sailing north-east on the southwest monsoon and home on the northeast one: dhows west of India, junks east of it. Each lane is one leg of a longer trade.', facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.windText(s.c)]] },
  monsoon: { text: 'The monsoon winds: from the southwest about June to September, from the northeast about December to March. Sailors timed their voyages by them.', facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.wind(s.c) > 0.35 ? 'from the southwest' : M.wind(s.c) < -0.35 ? 'from the northeast' : 'turning']] },
  zheng: { text: `Zheng He’s ${Z.voyages} voyages, ${Z.y0}–${Z.y1}: Ming fleets to Southeast Asia, India, Hormuz and East Africa, to show Ming power and gather tribute. Routes simplified.`, facts: () => [['first fleet', `${Z.ships} treasure ships, about ${n(Z.men)} men (Ming history)`], ['ended', `${Z.y1}`]] },
  ports: { text: 'Port cities of the Indian Ocean, each with its foreign merchant quarters.', facts: () => M.PORTS.slice(0, 6).map(p => [p.name, p.what]) },
  swahili: { text: 'The Swahili city-states: independent Muslim trading towns on the East African coast, speaking Swahili, a Bantu language with Arabic loanwords.', facts: () => [['exports', 'gold, ivory, timber, enslaved people'], ['towns', 'Kilwa, Mombasa, Malindi, Mogadishu']] },
  gujarat: { text: 'Gujarat, on India’s west coast: its weavers’ cotton cloth was sold all round the ocean, and its merchants settled in Malacca and East Africa.', facts: () => [['port', 'Cambay'], ['sultanate from', `${M.STATES.gujarat}`]] },
  malacca: { text: 'The Sultanate of Malacca, on the strait between the Indian Ocean and the South China Sea: it grew rich by taxing the ships that passed, and its rulers became Muslim.', facts: () => [['founded', `about ${M.STATES.malacca}`], ['taken by Portugal', '1511']] },
  mali: { text: `The Mali Empire: founded by Sundiata Keita after Kirina (c. ${M.MALI.kirina}); at its height about 1350 it reached from the Atlantic to beyond the Niger bend. Extent approximate.`, facts: s => [['year', `${Math.round(M.sahYear(s.c))}`], ['capital', 'Niani (location debated)'], ['wealth', 'gold, and taxes on trade']] },
  caravans: { text: 'Camel caravans on the main trans-Saharan routes: gold going north (red loads), salt going south (blue).', facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')], ['made possible by', 'the camel and the camel saddle']] },
  musa: { text: `Mansa Musa’s hajj, ${M.MUSA.hajj}–${M.MUSA.back}: from Mali through Cairo to Mecca. His gold spending lowered its value in Cairo for years. The route is approximate.`, facts: () => [['reigned', M.MUSA.reign], ['Djinguereber Mosque', `${M.MUSA.mosque}`]] },
  gold: { text: 'The goldfields of Bambuk and Bure, on the upper Senegal and Niger rivers: the source of the gold that crossed the Sahara.', facts: () => [['went', 'north, to North Africa and Europe']] },
  salt: { text: 'The salt mines of Taghaza, in the desert: salt was cut in slabs and carried south, where it was scarce.', facts: () => [['went', 'south, to the Sahel']] },
  stowns: { text: 'Towns at the ends of the crossings, where caravans loaded and unloaded.', facts: () => M.STOWNS.slice(0, 5).map(t => [t.name, t.what]) },
  timeline: { text: 'The period on one strip, 1200–1450. Pins: the Mongols and the Silk Roads red, the Indian Ocean blue, the Sahara gray, travel, plague and ideas black.', facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
