// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = M.ev, n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const yr = s => { const y = M.yearOf(s.c); return `${Math.round(y)}`; };
const latest = (r, y) => { const e = M.eventIn(r, y); return e ? `${e.c ? 'c. ' : ''}${e.y}: ${e.text}` : '—'; };

export const PAGES = [
  {
    kicker: 'Unit 1', title: 'The global tapestry', sub: 'c. 1200–1450',
    body: `
      <p class="lede">In ${M.PERIOD.from} no one power led the world. Song China was its most commercial economy; Muslim rulers governed a belt of lands from Spain to India; Christian kings ruled a divided Europe; in Africa and the Americas, states grew on gold, tribute and farming. Over the next two and a half centuries the Mongols conquered much of Eurasia, Islam spread with soldiers, merchants and mystics, and new states formed on every inhabited continent.</p>
      <p>The unit has three big ideas. First, <b>states</b> formed, grew and fell, and their rulers held power with a common set of tools: religion to legitimize them, bureaucracies, armies, tribute and taxes. Second, <b>belief systems</b>, Buddhism, Confucianism, Hinduism, Islam, Christianity and Judaism, shaped how societies were ordered, and spread and changed as they traveled. Third, <b>economies</b> grew: more productive farming fed more people, and commerce, cities and skilled crafts grew with them, while most people still worked the land.</p>
      <p>The period’s states are best learned region by region, then compared: what was new, what continued from earlier states, and how the same problems were solved in different ways.</p>
      <p>The figure is Afro-Eurasia as the years pass, colored by the faith of its rulers: ${red('red')} Muslim, ${blue('blue')} Buddhist, Hindu or Confucian, gray Christian, paper the rest (including the Mongols before they turned Muslim). Watch Muslim rule reach northern India, Anatolia and the Balkans, the Mongol conquest open a hole in it and close again as the khans convert, and Christian kings take back most of Spain.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>1.1</td><td>Developments in East Asia from c. 1200 to c. 1450</td></tr>
        <tr><td>1.2</td><td>Developments in Dar al-Islam</td></tr>
        <tr><td>1.3</td><td>Developments in South and Southeast Asia</td></tr>
        <tr><td>1.4</td><td>State building in the Americas</td></tr>
        <tr><td>1.5</td><td>State building in Africa</td></tr>
        <tr><td>1.6</td><td>Developments in Europe</td></tr>
        <tr><td>1.7</td><td>Comparison in the period from c. 1200 to c. 1450</td></tr>
      </table>
      <p>Unit 1 is about ${M.EXAM} of the AP exam.</p>`,
    cam: { target: [ST.faith, 0, 0.6], az: 0, el: 64, dist: 94 }, lit: 'islam', look: {}, scene: 'faith',
    fig: 'Afro-Eurasia by the faith of its rulers, 1200–1450',
  },
  {
    kicker: '1.1', title: 'Developments in East Asia from c. 1200 to c. 1450', sub: 'Song, Yuan and Ming China and their neighbors',
    body: `
      <p class="lede">In 1200 China was divided: the Southern Song ruled the south from Hangzhou, the Jurchen Jin the north. The Song justified and ran their state with Confucian ideas and a bureaucracy chosen by examination, and their economy was the most commercialized in the world. The Mongols conquered both, but Chinese traditions outlasted them and shaped Korea, Japan and Vietnam.</p>
      <p><b>The Song state.</b> The Song (960–1279) governed through an <b>imperial bureaucracy</b> of scholar-officials chosen by the <b>civil service examinations</b>, which tested mastery of the Confucian classics. Hundreds of thousands of men sat the exams in the 1200s; only a small fraction passed. After the Jin took the capital, Kaifeng, in 1127, the court moved south to Hangzhou (Lin’an), a city of perhaps a million people or more (estimates vary).</p>
      <p><b>Confucianism and Neo-Confucianism.</b> Confucian teaching put order in relationships: ruler and subject, father and son, husband and wife, elder and younger. <b>Filial piety</b>, duty to parents and ancestors, was its root. <b>Neo-Confucianism</b>, as Zhu Xi (1130–1200) taught it, joined these ethics to Buddhist and Daoist ideas about the universe and the self; his commentaries became the official reading of the classics for the exams the Yuan restored in ${M.EXAMS.yuan}. It also reinforced patriarchy: elite women’s lives were narrowed, and foot binding spread among wealthy families.</p>
      <p><b>Buddhism</b>, from India, changed as it spread: Mahayana schools in East Asia (Chan, called Zen in Japan; Pure Land), Theravada in Sri Lanka and mainland Southeast Asia, and Tibetan Buddhism, which the Yuan court patronized. In China it blended with Confucian and Daoist ideas.</p>
      <p><b>A commercial economy.</b> Fast-ripening, drought-resistant <b>Champa rice</b> from Vietnam, distributed by imperial order in ${M.CHAMPA}, allowed two harvests a year in the south, and the population grew. The <b>Grand Canal</b>, first built around 600, carried southern rice north; the Yuan cut it through to their capital, Dadu (Beijing), by ${M.CANAL.cut[1]}. Iron output reached perhaps ${n(M.IRON.tons)} tons a year by ${M.IRON.y} (Robert Hartwell’s estimate). Workshops turned out <b>porcelain, silk and other textiles</b> for markets at home and overseas; paper money, printing and the compass spread. Yet the economy still rested on free peasants and artisans.</p>
      <p><b>The Mongols.</b> Temüjin, proclaimed <b>Chinggis Khan</b> in ${ev('Chinggis Khan')}, united the Mongols; his armies destroyed Xi Xia (${ev('Xi Xia')}) and the Jin (${ev('Jin falls')}). His grandson <b>Kublai</b> proclaimed the <b>Yuan dynasty</b> in ${ev('Yuan')} and finished the Song in ${ev('Song falls')}: for the first time all of China was ruled by foreign conquerors. The Yuan ranked their subjects, Mongols and Central Asians above northern and then southern Chinese, and suspended the exams until ${M.EXAMS.yuan}. Their invasions of Japan (${ev('Japan, 1274')}, ${ev('Japan, 1281')}) and of Đại Việt failed. Revolts, floods and epidemics brought them down: Zhu Yuanzhang, a peasant rebel, founded the <b>Ming</b> in ${ev('Ming')} and restored Confucian rule and the exams; his son, the Yongle emperor, moved the capital to Beijing (${ev('Beijing')}) and sent Zheng He’s fleets across the Indian Ocean (1405–1433).</p>
      <table class="data">
        <tr><th>dynasty</th><th>rulers</th><th>dates</th><th>capital</th></tr>
        ${M.DYN.map(d => `<tr><td>${d.name}</td><td>${d.who}</td><td>${d.a}–${d.b}</td><td>${d.cap}</td></tr>`).join('')}
      </table>
      <p><b>China’s neighbors</b> took what they wanted of its culture. Korea, Vietnam and Japan adopted Chinese characters, Confucian ideas and Buddhism; Korea and Vietnam held examinations of their own. Goryeo Korea carved the whole Buddhist canon on ${n(M.TRIPITAKA.blocks)} woodblocks (${M.TRIPITAKA.from}–${M.TRIPITAKA.to}), the Tripitaka Koreana; the Joseon dynasty (${ev('Joseon')}) made Neo-Confucianism its creed, and King Sejong’s scholars created a Korean alphabet, hangul, in ${ev('Hangul')}. Japan was ruled in fact by military <b>shoguns</b> and their samurai, and took up Zen. Đại Việt beat back the Mongols (Bạch Đằng, ${ev('Bạch Đằng')}) and, by 1428, a Ming occupation.</p>
      <table class="data">
        <tr><th></th><th>c. 1200</th><th>by 1450</th></tr>
        ${M.NEIGHBORS.map(r => `<tr><td>${r.place}</td><td>${r.a} (${r.da})</td><td>${r.b} (${r.db})</td></tr>`).join('')}
      </table>
      <p>The figure runs from ${M.PERIOD.from} to ${M.PERIOD.to}: ${red('red')} the Chinese dynasties (Southern Song, then Ming), ${blue('blue')} the Mongols, gray the Jin and Xi Xia. The black line is the Grand Canal, cut north to Dadu as the Yuan dig it.</p>`,
    cam: { target: [ST.china, 0, 0.6], az: 0, el: 60, dist: 76 }, lit: 'chinese', look: {}, scene: 'china',
    fig: 'China and its neighbors, 1200–1450',
  },
  {
    kicker: '1.2', title: 'Developments in Dar al-Islam', sub: 'new Muslim states, the Mongols, and learning',
    body: `
      <p class="lede">Dar al-Islam, “the house of Islam,” was the lands under Muslim rule. By 1200 the Abbasid caliphs in Baghdad had lost real power to new states, most of them led by Turkic peoples; in ${ev('Baghdad')} the Mongols ended the caliphate itself. Muslim rule kept spreading all the same, and Muslim scholars kept working.</p>
      <p><b>Turkic states.</b> The <b>Seljuk</b> Turks, nomads from Central Asia who had converted to Islam, took Baghdad in 1055 and ruled as sultans in the caliph’s name, with Persian officials running the government; a branch, the Seljuks of Rum, held Anatolia. In Egypt, Saladin’s Ayyubid dynasty fought the crusaders until, in ${ev('Mamluks')}, its <b>Mamluks</b>, slave soldiers mostly of Turkic origin, seized power. The Mamluks stopped the Mongols at Ain Jalut (${ev('Ain Jalut')}), took Acre from the last crusaders (${ev('Acre')}) and kept a line of Abbasid caliphs in Cairo to lend them legitimacy. In India, Turkic generals founded the <b>Delhi Sultanate</b> (${ev('Delhi Sultanate')}).</p>
      <p><b>The Mongols, conquerors converted.</b> The Mongols overran Central Asia from 1219 and Iran soon after. In ${ev('Baghdad')} Hülegü, Chinggis Khan’s grandson, sacked Baghdad and had the last Abbasid caliph killed. But the conquerors were themselves converted: the Ilkhan Ghazan became a Muslim in ${ev('Ghazan')}, and Özbeg, khan of the Golden Horde from ${ev('Özbeg')}, made Islam its faith. Timur, a Turko-Mongol Muslim, built a short-lived empire from Samarkand after ${ev('Timur')}. In Anatolia a small frontier state founded by <b>Osman</b> about 1299 grew into the <b>Ottoman Empire</b>: it crossed into Europe at Gallipoli in ${ev('Gallipoli')} and would take Constantinople in 1453.</p>
      <table class="data">
        <tr><th>state</th><th>dates</th><th>where</th><th></th></tr>
        ${M.STATES_DI.map(s => `<tr><td>${s.name}</td><td>${s.a}–${s.b}</td><td>${s.where}</td><td>${s.note}</td></tr>`).join('')}
      </table>
      <p><b>How Islam spread.</b> <b>Military expansion</b> brought Muslim rule to northern India and the Balkans. <b>Merchants</b> carried the faith along the trade routes of the Indian Ocean and across the Sahara, to the Swahili coast, West Africa and Southeast Asia. <b>Sufis</b>, mystics who sought a personal closeness to God, won converts by preaching, poetry and example, and often blended Islam with local practice. Muslim rulers generally tolerated Jews and Christians as <b>dhimmi</b>, protected peoples who paid a tax, the jizya. In Iberia the frontier ran the other way: Christian kingdoms took Córdoba (${ev('Córdoba')}) and Seville (${ev('Seville')}), leaving only Granada.</p>
      <p><b>Learning.</b> Muslim rulers paid for libraries, schools (madrasas), hospitals and observatories. In Baghdad’s House of Wisdom, and in Córdoba and Toledo, Greek works of philosophy, medicine and science had been translated into Arabic, preserved and commented on; from Spain many passed into Latin and to Europe’s universities. Mathematicians built on Indian numerals and on algebra; <b>Nasir al-Din al-Tusi</b> advanced trigonometry and astronomy at the observatory Hülegü built for him at Maragheh (1259).</p>
      <table class="data">
        <tr><th>scholar</th><th>lived</th><th>known for</th></tr>
        ${M.SCHOLARS.map(s => `<tr><td>${s.name}</td><td>${s.life}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>The figure runs from ${M.PERIOD.from} to ${M.PERIOD.to}: ${red('red')} Muslim rulers, ${blue('blue')} the Mongols until they converted, gray Christian states. Hülegü’s army marches on Baghdad in 1256–1258.</p>`,
    cam: { target: [ST.islam, 0, 0.4], az: 0, el: 62, dist: 94 }, lit: 'muslim', look: {}, scene: 'islam',
    fig: 'Dar al-Islam, 1200–1450',
  },
  {
    kicker: '1.3', title: 'Developments in South and Southeast Asia', sub: 'Hinduism, Buddhism, Islam and new states',
    body: `
      <p class="lede">In South and Southeast Asia three faiths, Hinduism, Buddhism and Islam, shaped how people lived and how kings ruled. Muslim sultans conquered northern India; Hindu and Buddhist kingdoms rose and fell in the south and across the mainland and islands of Southeast Asia.</p>
      <p><b>Beliefs.</b> Hinduism, the faith of most South Asians, bound society into castes, each with its dharma, the duty of its station, and was lived through temples, rituals and devotion. The <b>bhakti movement</b>, which began in south India centuries earlier and spread north, taught intense personal devotion to a single god, Shiva, Vishnu or Krishna, open to anyone, whatever their caste or sex. Buddhism, born in India, was by now fading there but flourished elsewhere: Theravada in Sri Lanka, Burma, Siam and Cambodia, Mahayana in East Asia. Islam came with conquerors, merchants and <b>Sufis</b>; Sufi saints such as Nizamuddin Auliya (1238–1325) in Delhi drew Hindus as well as Muslims, and bhakti and Sufism influenced each other.</p>
      <p><b>The Delhi Sultanate</b> (${ev('Delhi Sultanate')}–1526) was founded by Turkic Muslim generals and ruled a mostly Hindu population. Its sultans paid officers with the revenue of land (iqta), taxed non-Muslims with the jizya, and beat back Mongol invasions in the late 1200s and early 1300s. Alauddin Khalji (r. 1296–1316) and Muhammad bin Tughluq (r. 1325–1351) pushed its power south to Madurai, but it could not hold the south: revolts produced the Hindu <b>Vijayanagara</b> empire (${ev('Vijayanagara')}), founded by the brothers Harihara and Bukka, and the Muslim Bahmani Sultanate in the Deccan (${ev('Bahmani')}). The <b>Rajput</b> kingdoms of Rajasthan, Hindu warrior clans, held out in their forts. In ${ev('Timur in Delhi')} Timur sacked Delhi.</p>
      <p><b>Southeast Asia.</b> States grew rich on rice and on the sea trade between India and China. <b>Srivijaya</b>, a Buddhist kingdom on Sumatra, controlled the Strait of Malacca and taxed the ships that passed until it faded in the 1200s. On Java, <b>Majapahit</b> (${ev('Majapahit')}), Hindu-Buddhist, claimed tribute across much of the archipelago under its minister Gajah Mada. The <b>Khmer Empire</b> ruled the mainland from <b>Angkor</b>, its rice fields watered by great reservoirs; its kings, god-kings in the Hindu manner, built <b>Angkor Wat</b> for ${M.ANGKOR.god} (${M.ANGKOR.built}), the largest religious monument in the world (its site about ${M.ANGKOR.ha} hectares), and Jayavarman VII (r. ${M.ANGKOR.jvii}) made Mahayana Buddhism the court’s faith; Theravada later took its place. The Thai kingdom of Ayutthaya sacked Angkor in ${M.ANGKOR.sacked}. Islam arrived by trade: Samudera Pasai in northern Sumatra had a Muslim ruler by the 1290s, and Malacca’s ruler became Muslim early in the 1400s.</p>
      <table class="data">
        <tr><th>state</th><th>faith of its rulers</th><th>dates</th><th>how it held power</th></tr>
        ${M.STATES_SA.map(s => `<tr><td>${s.name}</td><td>${s.faith}</td><td>${s.dates}</td><td>${s.how}</td></tr>`).join('')}
      </table>
      <p>The figure runs from ${M.PERIOD.from} to ${M.PERIOD.to}: ${red('red')} Muslim rulers, ${blue('blue')} Hindu and Buddhist kingdoms. Delhi’s rule spreads east and south, then breaks up in the south; a merchant ship carries Islam across the Bay of Bengal to Sumatra and Malacca. Angkor Wat stands out at sea, a line to its place.</p>`,
    cam: { target: [ST.south, 0, 0.4], az: 0, el: 60, dist: 72 }, lit: 'kingdoms', look: {}, scene: 'south',
    fig: 'South and Southeast Asia, 1200–1450',
  },
  {
    kicker: '1.4', title: 'State building in the Americas', sub: 'the Maya, the Mexica and the Inca',
    body: `
      <p class="lede">In the Americas, states grew larger and more centralized, most of all in Mesoamerica and the Andes, where the Mexica and the Inca built the largest empires the hemisphere had seen.</p>
      <p><b>The Maya.</b> In Yucatán the Maya lived in rival <b>city-states</b>, each ruled by its own king and nobles; Mayapán led a league of them from about 1220 until it was destroyed around 1441.</p>
      <p><b>The Mexica (Aztecs)</b> came to the Valley of Mexico as newcomers and founded <b>Tenochtitlan</b> on an island in Lake Texcoco, by tradition in ${M.MEXICA.founded}, feeding it from <b>chinampas</b>, fields built up from the lake bed. In ${M.MEXICA.alliance} Tenochtitlan joined Texcoco and Tlacopan in the <b>Triple Alliance</b>, which conquered most of central and southern Mexico. It did not govern its conquests directly: it left local rulers in place and took <b>tribute</b> (maize, cotton cloth, cacao, feathers, gold and captives) from the ${M.MEXICA.provinces} provinces listed in the Codex Mendoza. Its religion demanded <b>human sacrifice</b> to the sun and war god Huitzilopochtli at the Templo Mayor, and wars, including the ritual “flower wars” with Tlaxcala, supplied captives. By 1519 Tenochtitlan held perhaps ${M.MEXICA.city} people (estimates vary).</p>
      <p><b>The Inca</b> of Cuzco began their conquests under Pachacuti (r. ${M.INCA_FACTS.pachacuti}, traditional dates). Under his son Topa Inca and grandson Huayna Capac the empire, Tawantinsuyu, “the four parts together,” stretched more than 4,000 km from Ecuador to central Chile. Unlike the Mexica, the Inca ruled directly: they moved whole communities, spread their language, Quechua, and governed through officials who kept records on <b>quipu</b>, knotted cords. Instead of tribute in goods they required the <b>mit’a</b>, a labor tax: communities sent workers in turn to build roads, terraces and forts, farm state fields and serve in the army. Some ${n(M.INCA_FACTS.roads)} km of <b>roads</b>, with relay runners and way stations, and storehouses of food held the empire together. The ruler claimed descent from the sun god, Inti.</p>
      <table class="data">
        <tr><th></th><th>Mexica</th><th>Inca</th></tr>
        <tr><td>capital</td><td>Tenochtitlan (${M.MEXICA.founded})</td><td>Cuzco</td></tr>
        <tr><td>expansion</td><td>Triple Alliance, from ${M.MEXICA.alliance}</td><td>from Pachacuti, ${M.INCA_FACTS.pachacuti.slice(0, 4)}</td></tr>
        <tr><td>rule</td><td>indirect: local rulers kept, tribute paid</td><td>direct: officials, resettlement, Quechua</td></tr>
        <tr><td>what subjects owed</td><td>tribute in goods and captives</td><td>labor (the mit’a)</td></tr>
        <tr><td>holding it together</td><td>fear of the army; trade and markets</td><td>roads, storehouses, quipu records</td></tr>
        <tr><td>religion and rule</td><td>sacrifice to Huitzilopochtli</td><td>the ruler, son of the sun (Inti)</td></tr>
      </table>
      <p><b>North of Mexico</b>, the great centers of earlier centuries declined. <b>Cahokia</b>, the Mississippian city of earthen mounds near the Mississippi, was largely abandoned by about 1350; Ancestral Puebloans left the cliff dwellings of <b>Mesa Verde</b> around 1300, in a long drought, and formed new communities to the south and east.</p>
      <p>The figure runs on past ${M.PERIOD.to} to ${M.AM.to} to show how far the two empires grew: ${red('red')} the Mexica and the Triple Alliance, ${blue('blue')} the Inca, gray the other states. The Inca roads reach out with the conquests; Tenochtitlan and the Andean terraces stand out at sea.</p>`,
    cam: { target: [ST.am, 0, 0.4], az: 0, el: 60, dist: 56 }, lit: 'inca', look: {}, scene: 'am',
    fig: 'The Americas, 1200–1525',
  },
  {
    kicker: '1.5', title: 'State building in Africa', sub: 'Mali, the Hausa, Great Zimbabwe, Ethiopia, the Swahili coast',
    body: `
      <p class="lede">African states took many forms: empires and kingdoms, walled city-states, and societies organized by kinship without kings. Trade, in gold above all, made several of them rich, and Islam and Christianity shaped how some of their rulers held power.</p>
      <p><b>Mali</b>, in the West African Sahel, was founded about ${M.MALI.founded} by Sundiata (Sunjata) Keita, who defeated the king of Sosso; his story is still told by griots, the oral historians. Mali controlled the gold fields of the upper Niger and Senegal and the trade across the Sahara, and its rulers were Muslim. <b>Mansa Musa</b> (r. ${M.MALI.musa}) made the pilgrimage to Mecca in ${M.MALI.hajj}–1325 with so much gold that, as the Cairo official al-Umari reported, gold lost value in Cairo for years afterward. He brought back scholars and an architect, and the mosques and schools of <b>Timbuktu</b> made it a center of Islamic learning. Ibn Battuta visited Mali in ${M.MALI.battuta}–1353.</p>
      <p><b>The Hausa kingdoms</b> of what is now northern Nigeria, Kano, Katsina, Zaria and others, were walled city-states, each with its own ruler, linked by trade but never united into one empire. Their rulers took up Islam in the 1300s, Kano’s under Yaji (r. 1349–1385 by the Kano Chronicle), through merchants from Mali.</p>
      <p><b>The Swahili city-states</b> of the East African coast, Kilwa, Mombasa, Malindi, Mogadishu and others, traded gold, ivory and slaves from the interior for cloth, beads and porcelain from across the Indian Ocean. Their people spoke Swahili, a Bantu language with many Arabic words, and their rulers and merchants were Muslim.</p>
      <p><b>Great Zimbabwe</b>, inland, was the capital of a Shona state from ${M.ZIMBABWE.from} to ${M.ZIMBABWE.to}. Its rulers’ wealth came from cattle and from gold and ivory sent to the coast at Sofala and Kilwa; Chinese porcelain and Persian pottery have been dug up there. Its Great Enclosure is a wall of fitted granite blocks laid without mortar, about ${M.ZIMBABWE.wall} m round and up to ${M.ZIMBABWE.height} m high, with a conical tower about ${M.ZIMBABWE.tower} m high inside. Perhaps ${M.ZIMBABWE.people} people lived there at its height (estimates vary).</p>
      <p><b>Ethiopia’s</b> rulers had been Christian since the 300s, in the kingdom of Aksum. King Lalibela of the Zagwe dynasty (r. ${M.LALIBELA.reign}) had ${M.LALIBELA.churches} churches carved down into the solid rock at his capital. In ${M.LALIBELA.solomonic} Yekuno Amlak founded the <b>Solomonic dynasty</b>, claiming descent from King Solomon and the Queen of Sheba, a claim that legitimized its rule until 1974; Amda Seyon (r. 1314–1344) expanded the kingdom against neighboring Muslim sultanates. The Coptic church of Egypt appointed Ethiopia’s bishop.</p>
      <p>Elsewhere, the kingdom of <b>Kongo</b> formed near the mouth of the Congo River in the late 1300s, and in the forests of West Africa the Yoruba city of Ife and the kingdom of Benin were known for sculpture cast in copper alloys.</p>
      <table class="data">
        <tr><th>state</th><th>where</th><th>dates</th><th>rulers’ faith</th><th>wealth from</th></tr>
        <tr><td>Mali</td><td>West African Sahel</td><td>c. ${M.MALI.founded}–c. 1600</td><td>Islam</td><td>gold, the Saharan trade</td></tr>
        <tr><td>Hausa kingdoms</td><td>northern Nigeria</td><td>c. 1000s–1800s</td><td>local, then Islam (1300s)</td><td>crafts, trade, farming</td></tr>
        <tr><td>Swahili city-states</td><td>East African coast</td><td>c. 1000s–1500s</td><td>Islam</td><td>Indian Ocean trade</td></tr>
        <tr><td>Great Zimbabwe</td><td>southeast Africa</td><td>${M.ZIMBABWE.from}–${M.ZIMBABWE.to}</td><td>local</td><td>cattle, gold and ivory to the coast</td></tr>
        <tr><td>Ethiopia</td><td>the Horn of Africa</td><td>Solomonic, ${M.LALIBELA.solomonic}–1974</td><td>Christianity</td><td>farming, Red Sea trade</td></tr>
      </table>
      <p>The figure runs from ${M.PERIOD.from} to ${M.PERIOD.to}: ${red('red')} states whose rulers were Muslim, ${blue('blue')} states of local faiths, gray Christian Ethiopia and Nubia. Mali grows from Niani; the Hausa cities turn Muslim; Mansa Musa’s caravan crosses to Mecca from ${M.MALI.hajj}; Great Zimbabwe fades about ${M.ZIMBABWE.to.slice(3)} as Mutapa rises to its north.</p>`,
    cam: { target: [ST.af, 0, 0.4], az: 0, el: 60, dist: 62 }, lit: 'muslimafrica', look: {}, scene: 'af',
    fig: 'Africa, 1200–1450',
  },
  {
    kicker: '1.6', title: 'Developments in Europe', sub: 'feudalism, the manor and the Church',
    body: `
      <p class="lede">Europe from 1200 to 1450 was politically fragmented: kings shared power with nobles, the Church and towns. Most people were peasants, many of them serfs, working the land of a manor, and the Catholic Church gave the whole order its meaning and its rulers their legitimacy.</p>
      <p><b>Feudalism</b> tied the powerful to one another: a king granted land, a <b>fief</b>, to a lord in return for loyalty and military service, and great lords did the same for lesser lords and knights. Monarchies were <b>decentralized</b>: kings depended on their vassals. In England, barons forced King John to accept <b>Magna Carta</b> (${ev('Magna Carta')}), which placed the king under the law, and Parliament grew; the kings of France slowly gathered their lands; the Holy Roman Empire stayed a patchwork of hundreds of princes, bishops and cities under an elected emperor. England and France fought the Hundred Years’ War (${ev('Hundred Years’ War')}–1453).</p>
      <table class="data">
        <tr><th>rank</th><th>owed</th><th>received</th></tr>
        ${M.FEUDAL.slice().reverse().map(r => `<tr><td>${r.name}</td><td>${r.owes}</td><td>${r.gets}</td></tr>`).join('')}
      </table>
      <p><b>The manor</b> was the economic base: a lord’s estate with its village, fields, mill and church. Europe was overwhelmingly <b>agricultural</b>, worked by free and coerced labor. <b>Serfs</b> were not slaves: they could not be sold apart from the land, and they farmed strips of their own; but they were bound to the manor, owed labor on the lord’s own fields (the demesne), rents and fees, and paid the Church a tithe, a tenth of their produce. The heavy plow and the <b>three-field system</b>, which left a third of the arable fallow each year instead of half, raised harvests; Europe’s population grew until the early 1300s.</p>
      <table class="data">
        <tr><th>year</th>${M.FIELDS.map(f => `<th>${f}</th>`).join('')}</tr>
        ${[0, 1, 2].map(k => `<tr><td>${k + 1}</td>${M.FIELDS.map((_, i) => `<td>${M.ROLES[M.roleOf(i, k)].key}</td>`).join('')}</tr>`).join('')}
      </table>
      <p><b>The Catholic Church</b>, headed by the pope in Rome, was the greatest landowner in western Europe. It crowned and anointed kings, ran schools and the new universities, and could excommunicate rulers. Thomas Aquinas (c. 1225–1274) joined the philosophy of Aristotle, recovered in part through translations from Arabic, to Christian theology. The Orthodox Church of Byzantium and Russia had split from Rome in 1054; the Fourth Crusade’s sack of Constantinople (${ev('Fourth Crusade')}) deepened the break. <b>Jewish</b> communities lived in many cities, restricted and often persecuted: England expelled its Jews in ${ev('Expulsion')}, France in 1306 and again in 1394. In Iberia, Muslim al-Andalus shrank to Granada.</p>
      <p><b>Crisis.</b> The <b>Black Death</b> (${M.PLAGUE.from}–${M.PLAGUE.to}) killed perhaps ${M.PLAGUE.share} of Europe’s people (estimates vary). With fewer workers, survivors could demand higher wages and freer terms; revolts such as England’s Peasants’ Revolt (${ev('Peasants’ Revolt')}) followed, and serfdom faded in western Europe.</p>
      <p>The figure is a manor over three years: ${red('red')} the serfs, ${blue('blue')} the lord, gray the Church. Each field moves a step each year, winter grain to spring crops to fallow, while the sheep follow the fallow and the plow team works the fields; at the front, the feudal ladder.</p>`,
    cam: { target: [ST.manor, 0.2, 0.6], az: 0, el: 40, dist: 31 }, lit: 'fields', look: {}, scene: 'manor',
    fig: 'A manor and its three fields',
  },
  {
    kicker: '1.7', title: 'Comparison in the period from c. 1200 to c. 1450', sub: 'how states formed and held power',
    body: `
      <p class="lede">States everywhere faced the same problems, holding land, raising revenue, keeping people loyal, and solved them with a small set of tools. Comparing means naming similarities and differences and explaining why they arose.</p>
      <table class="data">
        <tr><th>tool</th><th>examples</th></tr>
        <tr><td>religion legitimizes the ruler</td><td>Chinese emperors and the Mandate of Heaven; sultans as protectors of Islam (the Mamluks’ caliphs in Cairo); Ethiopia’s Solomonic descent; the Inca ruler as son of the sun; Khmer god-kings; European kings anointed by the Church; Mexica sacrifice</td></tr>
        <tr><td>bureaucracy and records</td><td>Song and Ming officials chosen by examination; Inca officials and quipu; the Delhi Sultanate’s iqta holders</td></tr>
        <tr><td>tribute and taxes</td><td>Mexica tribute from ${M.MEXICA.provinces} provinces; the jizya in Muslim states; the tithe in Europe</td></tr>
        <tr><td>labor</td><td>the Inca mit’a; serfdom on European manors; free peasants in Song China</td></tr>
        <tr><td>military power</td><td>Mongol cavalry; Mamluk slave soldiers; Delhi’s Turkic horsemen; European knights and Japanese samurai</td></tr>
        <tr><td>trade</td><td>Srivijaya’s tolls on the straits; Mali’s gold; the Swahili cities; Great Zimbabwe</td></tr>
      </table>
      <p><b>Similarities.</b> Nearly every state tied its ruler to the sacred and drew its wealth from farmers, by taxes, tribute, labor or rent. Most built on what came before them: the Ming restored Song-style exams; the Inca adapted older Andean labor and road systems; Turkic sultans kept Persian administrators and the caliph’s name.</p>
      <p><b>Differences.</b> Some states were <b>centralized</b> (Song and Ming China, the Inca), governing directly through officials; others were <b>decentralized</b> (feudal Europe and Japan, the Hausa and Maya city-states), where power lay with local lords or cities. Empires ruled conquered peoples <b>indirectly</b> (the Mexica took tribute and left local rulers) or <b>directly</b> (the Inca moved peoples and imposed officials). <b>Conquerors adapted</b> to the conquered: the Yuan used Chinese forms of government, and the Ilkhans and the Golden Horde became Muslim.</p>
      <p><b>Feudal Europe and Japan</b> are a classic pair: both had military elites (knights, samurai) bound by codes of honor and paid in land, and both had weak central rulers. But Japan’s emperor reigned while the shogun ruled, and Japan had no Church to stand beside its rulers.</p>
      <p>The figure is the period on one strip: each region’s states, ${red('red')} where the rulers were Muslim, ${blue('blue')} Buddhist, Hindu or Confucian, gray Christian, paper Mongol or of local faiths. The bars grow as the year moves along.</p>`,
    cam: { target: [ST.time - 1.8, 0, 1.0], az: 0, el: 58, dist: 51 }, lit: 'timeline', look: {}, scene: 'time',
    fig: 'States of the world, 1200–1450',
  },
];

const amY = s => M.yearOf(s.c, M.AM.from, M.AM.to);
const pinFacts = (list, y) => { const up = list.filter(p => !p.y || p.y <= y); return [['places', up.map(p => p.name).join(', ')]]; };

export const PLATES = {
  // the cover
  islam: { text: 'Lands under Muslim rulers: the caliphs’ old lands from Spain to Central Asia, and the new: northern India from 1206, Anatolia and the Balkans, the Sahel, Sumatra and Malacca. The Mongols opened a hole in it until the khans converted.', facts: s => [['year', yr(s)], ['latest', latest(['di', 'sa'], M.yearOf(s.c))]] },
  dharma: { text: 'Lands under Buddhist, Hindu or Confucian rulers: China, Korea and Japan; the Hindu and Buddhist kingdoms of South and Southeast Asia.', facts: s => [['year', yr(s)], ['China', M.dynNow(M.yearOf(s.c))]] },
  christ: { text: 'Lands under Christian rulers: Latin Europe, Orthodox Byzantium and Russia, Georgia, Nubia and Ethiopia. Christian Iberia grows south; Byzantium shrinks to its capital.', facts: s => [['year', yr(s)], ['latest', latest(['eu'], M.yearOf(s.c))]] },
  cities: { text: 'Cities of the period: capitals, ports and centers of learning. Malacca rises about 1400; Great Zimbabwe is abandoned about 1450.', facts: s => pinFacts(M.CITIES, M.yearOf(s.c)) },
  // 1.1
  chinese: { text: 'Chinese dynasties: the Southern Song (1127–1279), ruling from Hangzhou through exam-chosen officials, then the Ming (1368–1644), founded by the rebel Zhu Yuanzhang.', facts: s => [['year', yr(s)], ['China', M.dynNow(M.yearOf(s.c))]] },
  mongols: { text: 'The Mongols: united under Chinggis Khan (1206), they took Xi Xia, the Jin and, under Kublai, the Song. The Yuan (1271–1368) ruled all of China until the Ming drove them back to Mongolia.', facts: s => [['year', yr(s)], ['latest', latest(['ea'], M.yearOf(s.c))]] },
  jin: { text: 'The Jin of the Jurchen, who took north China from the Song in 1127, and Xi Xia of the Tangut, in the northwest: both destroyed by the Mongols.', facts: () => M.DYN.filter(d => d.key === 'jin' || d.key === 'xia').map(d => [d.name, `${d.a}–${d.b}`]) },
  canal: { text: `The Grand Canal: southern rice carried north by barge. The Yuan cut a new northern course to Dadu (Beijing), ${M.CANAL.cut[0]}–${M.CANAL.cut[1]}.`, facts: s => [['northern cut dug', `${Math.round(100 * M.smooth(M.CANAL.cut[0], M.CANAL.cut[1], M.yearOf(s.c)))}%`]] },
  capitals: { text: 'Capitals: Hangzhou (Southern Song), Kaifeng (Jin, from 1214), Zhongdu, Dadu and Beijing on one site, Karakorum (the Mongols), Nanjing (the first Ming capital), and the neighbors’ seats.', facts: s => [['Beijing', M.capital(M.yearOf(s.c))]] },
  // 1.2
  muslim: { text: 'Muslim rulers: Turkic sultans (Seljuks, Mamluks, Delhi, Ottomans), the last Abbasids, Berber and Arab dynasties in North Africa and Granada, and from the 1290s the converted Mongol khans.', facts: s => [['year', yr(s)], ['latest', latest(['di'], M.yearOf(s.c))]] },
  ilkhans: { text: 'The Mongols in western Asia: Central Asia from 1219, Iran, Baghdad in 1258, the steppe north of the Black Sea and Caspian. The Ilkhans turned Muslim in 1295; Özbeg made Islam the Golden Horde’s faith from 1313.', facts: () => [['Baghdad sacked', `${ev('Baghdad')}`], ['Ghazan converts', `${ev('Ghazan')}`], ['Özbeg khan', `${ev('Özbeg')}`]] },
  christian: { text: 'Christian states: Byzantium (shrinking to Constantinople), the crusader coast (to 1291), Armenian Cilicia, the Christian kingdoms of Iberia, Nubia and Ethiopia.', facts: () => [['Acre falls', `${ev('Acre')}`], ['Seville taken', `${ev('Seville')}`]] },
  hulegu: { text: 'Hülegü’s march from Samarkand to Baghdad, 1256–1258. He destroyed the Ismaili fortresses of Iran on the way, then sacked Baghdad and had the caliph al-Musta‘sim killed.', facts: () => [['crossed the Oxus', `${M.HULEGU.from}`], ['Baghdad', `${ev('Baghdad')}`]] },
  centers: { text: 'Capitals and centers of learning: Baghdad, Cairo, Konya (Rumi’s city), Maragheh (al-Tusi’s observatory), Bursa, Granada, Delhi, Samarkand, and Mecca, the goal of the hajj.', facts: () => M.DI_PLACES.map(p => [p.name, p.sub]) },
  // 1.3
  sultanates: { text: 'Muslim sultanates: Delhi (from 1206), Bengal, the Bahmanis (from 1347); in Southeast Asia, Samudera Pasai (1290s) and Malacca (early 1400s).', facts: s => [['year', yr(s)], ['latest', latest(['sa'], M.yearOf(s.c))]] },
  kingdoms: { text: 'Hindu and Buddhist kingdoms: Vijayanagara and the Rajputs in India, Sri Lanka, Pagan and Ayutthaya, the Khmer, Đại Việt, Srivijaya and Majapahit.', facts: () => M.STATES_SA.filter(s => s.faith !== 'Muslim').slice(0, 5).map(s => [s.name, s.faith]) },
  angkor: { text: `Angkor Wat, built ${M.ANGKOR.built} under ${M.ANGKOR.king} for ${M.ANGKOR.god}: a moat, galleried tiers and five towers for the five peaks of Mount Meru, the center of the Hindu universe.`, facts: () => [['built', M.ANGKOR.built], ['site', `about ${M.ANGKOR.ha} hectares`], ['Angkor sacked', `${M.ANGKOR.sacked} (traditional)`]] },
  trader: { text: 'A merchant ship from Gujarat to Malacca on the monsoon winds. Muslim merchants and Sufis carried Islam along the route; port rulers converted first.', facts: () => [['route', 'Gujarat – Malabar – Sri Lanka – Pasai – Malacca']] },
  sacities: { text: 'Capitals and ports: Delhi; Vijayanagara (Hampi); Pagan; Palembang (Srivijaya); Trowulan (Majapahit); Pasai and Malacca.', facts: s => pinFacts(M.SA_PLACES, M.yearOf(s.c)) },
  // 1.4
  aztec: { text: `The Mexica and the Triple Alliance: Tenochtitlan from ${M.MEXICA.founded}, conquests from ${M.MEXICA.alliance}. Tribute from ${M.MEXICA.provinces} provinces; Tlaxcala and the Tarascans were never conquered.`, facts: s => [['year', `${Math.round(amY(s))}`], ['latest', latest(['am'], amY(s))]] },
  inca: { text: 'The Inca: the kingdom of Cuzco, then from Pachacuti (1438) an empire from Ecuador to central Chile, ruled directly through officials, the mit’a and the roads.', facts: () => [['Pachacuti', M.INCA_FACTS.pachacuti], ['Topa Inca', M.INCA_FACTS.topa], ['Huayna Capac', M.INCA_FACTS.huayna]] },
  others: { text: 'Other states: the Maya city-states of Yucatán (Mayapán, c. 1220–c. 1441), the Tarascans of Michoacán, Tlaxcala, and the Chimú of the Peruvian coast (conquered by the Inca c. 1470).', facts: () => [['Mayapán', 'c. 1220–c. 1441'], ['Chimú', 'to c. 1470']] },
  tenochtitlan: { text: 'Tenochtitlan: the Templo Mayor with its twin shrines to Huitzilopochtli and Tlaloc, on an island in Lake Texcoco ringed by chinampas.', facts: () => [['founded', `${M.MEXICA.founded} (traditional)`], ['people, 1519', `${M.MEXICA.city} (estimates vary)`]] },
  terraces: { text: 'Andean terraces turned mountainsides into fields; storehouses (qollqa) held food and cloth for the army and for hard years.', facts: () => [['labor', 'the mit’a'], ['records', 'quipu']] },
  roads: { text: `The Inca roads: some ${n(M.INCA_FACTS.roads)} km, with relay runners (chasqui) and way stations, the highland road from Quito through Cuzco to Chile.`, facts: s => [['year', `${Math.round(amY(s))}`]] },
  amplaces: { text: 'Other capitals: Mayapán (Maya), Tzintzuntzan (Tarascans), Chan Chan (Chimú), Quito (the Inca north).', facts: s => pinFacts(M.AM_PLACES, amY(s)) },
  // 1.5
  muslimafrica: { text: 'States with Muslim rulers: Mali (from c. 1235), Kanem, the Hausa cities (from the 1300s), the Swahili coast, Adal, and Egypt and North Africa.', facts: s => [['year', yr(s)], ['latest', latest(['af'], M.yearOf(s.c))]] },
  localstates: { text: 'States whose rulers kept local faiths: Great Zimbabwe (c. 1200–c. 1450), then Mutapa; Kongo (late 1300s); Benin and Ife; the Hausa cities before Islam.', facts: () => [['Great Zimbabwe', `${M.ZIMBABWE.from}–${M.ZIMBABWE.to}`], ['Kongo', 'late 1300s']] },
  ethiopia: { text: 'Christian Ethiopia (the Zagwe, then from 1270 the Solomonic dynasty) and the Nubian kingdoms of the Nile, the northern one under Muslim kings from about 1320.', facts: () => [['Solomonic dynasty', `${M.LALIBELA.solomonic}`], ['Lalibela', M.LALIBELA.reign]] },
  mosque: { text: `The Djinguereber mosque in Timbuktu, built of mud brick from ${M.MALI.mosque} for Mansa Musa, its towers bristling with timber beams.`, facts: () => [['built from', `${M.MALI.mosque}`], ['for', 'Mansa Musa']] },
  zimbabwe: { text: `The Great Enclosure at Great Zimbabwe: a granite wall without mortar about ${M.ZIMBABWE.wall} m round and up to ${M.ZIMBABWE.height} m high, a narrow passage, and a solid conical tower.`, facts: () => [['wall', `about ${M.ZIMBABWE.wall} m round`], ['tower', `about ${M.ZIMBABWE.tower} m high`], ['people', `${M.ZIMBABWE.people} (estimates vary)`]] },
  lalibela: { text: `Bete Giyorgis, the church of St George at Lalibela: cut down into the rock in the shape of a cross, one of ${M.LALIBELA.churches} rock-hewn churches.`, facts: () => [['king', `Lalibela, r. ${M.LALIBELA.reign}`]] },
  hajj: { text: `Mansa Musa’s pilgrimage, ${M.MALI.hajj}–1325: across the Sahara to Cairo and on to Mecca, with thousands of followers and a fortune in gold. The route is schematic.`, facts: () => [['reached Cairo', `${M.MALI.hajj}`], ['reign', M.MALI.musa]] },
  afplaces: { text: 'Capitals and ports: Niani (Mali), Kano, Kilwa, Mombasa, Mogadishu, Mbanza Kongo, Benin, Cairo and Mecca.', facts: s => pinFacts(M.AF_PLACES, M.yearOf(s.c)) },
  // 1.6
  fields: { text: 'The three fields: each year one grows winter grain, one spring crops, and one lies fallow; next year each moves a step. Two-thirds of the land bears crops each year, against half under two fields.', facts: s => { const m = M.manorNow(s.c); return [['year', `${m.k + 1} of 3`], ...M.FIELDS.map((f, i) => [f, M.ROLES[m.roles[i]].name])]; } },
  manorhouse: { text: 'The lord’s manor house. The lord kept part of the land, the demesne, for himself; the serfs worked it as part of what they owed.', facts: () => [['holds', 'the manor, as a fief']] },
  church: { text: 'The parish church: the priest, baptisms, marriages and burials, and the tithe, a tenth of every harvest.', facts: () => [['tithe', 'a tenth']] },
  cottages: { text: 'The serfs’ cottages. Serfs were bound to the manor: they could not leave without the lord’s leave, and owed him labor and dues.', facts: () => [['bound to', 'the land']] },
  village: { text: 'The manor’s lands: open fields in strips, the village, common pasture and woods.', facts: () => [] },
  mill: { text: 'The lord’s mill: serfs had to grind their grain here and pay for it.', facts: () => [] },
  sheep: { text: 'Sheep on the fallow field: they graze it and manure it, so it can bear grain again next year.', facts: s => { const m = M.manorNow(s.c); return [['grazing', M.FIELDS[m.roles.indexOf(2)]]]; } },
  serfs: { text: 'Serfs at work: hoeing and weeding the spring crops, reaping the grain at harvest, ploughing with the oxen.', facts: s => { const m = M.manorNow(s.c); return [['year', `${m.k + 1} of 3`], ['season', m.w < 0.25 ? 'autumn sowing' : m.w < 0.5 ? 'winter and spring sowing' : m.w < 0.75 ? 'summer' : 'harvest']]; } },
  feudal: { text: 'The feudal ladder: land granted down in return for loyalty and service; labor and dues paid up from the peasants who fed everyone.', facts: () => M.FEUDAL.slice().reverse().map(r => [r.name, `owes ${r.owes}`]) },
  // 1.7
  timeline: { text: 'The period on one strip: each region’s main states, colored by the faith of their rulers. Bars start at 1200 for states already standing.', facts: s => { const y = M.yearOf(s.c, M.TIME.from, M.TIME.to); return [['year', `${Math.round(y)}`], ['states standing', `${M.BARS.filter(b => b.a <= y && b.b > y).length} of ${M.BARS.length}`]]; } },
};
