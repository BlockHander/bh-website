// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const B = M.BASIN, C = M.CARPET, K = M.KAABA, J = M.JOWO, G = M.GAYU, P = M.PETRA, BA = M.BAMIYAN, D = M.DOME, F = M.FOLIO, S = M.STAGES;
const mil = n => `${Math.round(n / 1e6)} million`;

export const PAGES = [
  {
    kicker: 'Unit 7', title: 'West and Central Asia', sub: '500 BCE–1980 CE',
    body: `
      <p class="lede">The lands from the Arabian Peninsula and the Levant through Anatolia and Iran to Afghanistan and Tibet were the heart of the Silk Road, the routes that joined the Greco-Roman world to India and China. The eleven required works of this unit carry ideas and forms along those routes: Hellenistic architecture cut into a cliff in Jordan, Buddhist sculpture in an Afghan valley, Chinese landscape in a Persian book.</p>
      <p>Most of them were made for a religion, a patron or a place of pilgrimage. Two traditions unite the region’s religious art: <b>Buddhism</b>, which began in South Asia in the 6th century BCE, and <b>Islam</b>, which began in West Asia in the 7th century CE. Islamic religious art uses calligraphy, geometric and vegetal ornament and no figures; Islamic courts made figural art in plenty, in books, metalwork and textiles. Buddhist art is figural at its core.</p>
      <p>The figure runs the clock from ${M.fmtYear(M.MAP.from)} to ${M.fmtYear(M.MAP.to)}: each work rises, ${red('red')}, at its site when the clock reaches its date.</p>
      <table class="data">
        <tr><th>topic</th><th></th><th>works</th></tr>
        <tr><td>7.1</td><td>Materials, processes and techniques</td><td>188, 189, 191</td></tr>
        <tr><td>7.2</td><td>Purpose and audience</td><td>183, 184, 186, 190</td></tr>
        <tr><td>7.3</td><td>Interactions within and across cultures</td><td>181, 182, 185, 187</td></tr>
      </table>
      <p>The art forms the CED singles out are ceramics, metalwork, textiles, painting and calligraphy. Unit 7 is about ${M.UNIT.share} of the multiple-choice section.</p>`,
    cam: { target: [ST.map + 0.8, 0, 0.5], az: 0, el: 62, dist: 86 }, lit: 'w183', look: {}, scene: 'map',
    fig: 'Eleven works on the Silk Road',
  },
  {
    kicker: '7.1', title: 'The Baptistère de St. Louis', sub: 'a Mamluk basin that baptized French kings',
    body: `
      ${plate(188)}
      <p class="lede">A wide basin of hammered brass, about ${B.h} cm high and ${B.d} cm across, made in Mamluk Egypt or Syria about 1320–1340 and covered inside and out with figures inlaid in silver and gold.</p>
      <p><b>Inlay</b> is the technique: the smith raised the basin from a single sheet of brass, cut the design into its surface, hammered silver and gold into the cuts, engraved the details on the precious metal, and filled the background with a black paste so the figures stand out. Outside, a <b>frieze</b> of ${B.onFoot} figures on foot (hunters, servants, dignitaries of the Mamluk court) is broken by ${B.roundels} <b>roundels</b>, each with a horseman; bands of running animals run above and below, and fish and water creatures fill the bottom inside. The maker, <b>Muhammad ibn al-Zain</b>, signed it ${B.signed} times, unusual pride for a metalworker.</p>
      <p>No inscription names its patron, and scholars still disagree about who the figures are and whom it was made for: a Mamluk emir, a sultan, or a European buyer. By about 1440 it was in the treasury of the Sainte-Chapelle at Vincennes, near Paris. It was used to baptize the future <b>Louis XIII</b> in ${B.louis13}, and for the last time in ${B.last}. Its name is a later legend: Louis IX, Saint Louis, died in ${B.saintDied}, decades before it was made.</p>
      <p>On the exam: Islamic metalwork, widely regarded as one of the finest decorative arts of the medieval world; figural imagery in a secular object; and a work whose function changed as it moved from one culture to another.</p>
      <p>The figure turns the basin: ${red('red')} the frieze of figures, ${blue('blue')} the roundels; beside it, a strip of silver is hammered into a cut in the brass.</p>`,
    cam: { target: [ST.basin + 1.3, 0.8, 0], az: 0, el: 24, dist: 16 }, lit: 'frieze', look: {}, scene: 'basin',
    fig: 'Silver hammered into brass',
  },
  {
    kicker: '7.1', title: 'Bahram Gur Fights the Karg', sub: 'a folio from the Great Il-Khanid Shahnama',
    body: `
      ${plate(189)}
      <p class="lede">The <i>Shahnama</i> (Book of Kings), Firdawsi’s epic of Iran’s kings before Islam, was finished in ${G.poem}. Some three centuries later the Mongol rulers of Iran, the <b>Il-Khanids</b>, had it copied and painted on a grand scale at their court in Tabriz in the 1330s; ${M.BAHRAM.survive} of its paintings survive, scattered since the manuscript was broken up in the early 20th century.</p>
      <p>Bahram Gur was a real Sasanian king (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}), remembered as a hunter. In the poem the king of India asks him to rid the land of the <b>karg</b>, a monster: Bahram weakens it with arrows and cuts off its head with his sword. Here the karg is a horned wolf.</p>
      <p>The painting fills the width of the page, with the verses in six columns above and below. The hero is too big for his frame: its top edge cuts him off. The karg’s head, dripping blood, sits close to us at the centre, and its long body pulls the eye left; but a circuit brings the eye back to the hero, up the karg’s horn, along the arching branch of a tree, to Bahram, and down through his gaze and his horse. The gnarled trees, overlapping forms and quick brushwork come from <b>Chinese</b> landscape painting, known in Tabriz through imported scrolls and ceramics: the Mongol empire joined Iran and China.</p>
      <p>Its meaning for a Mongol court: a just king defeating chaos, a model for the foreign dynasty that now ruled Iran and claimed its heroes. Ink, opaque watercolour, gold and silver on paper: a luxury object for a private, courtly audience, where figural painting was at home.</p>
      <p>The figure: ${red('red')} the circuit the eye travels round the hero, ${blue('blue')} the karg.</p>`,
    cam: { target: [ST.bahram, 2.1, 0], az: 0, el: 4, dist: 13 }, lit: 'circuit', look: {}, scene: 'bahram',
    fig: 'A circuit round the hero',
  },
  {
    kicker: '7.1', title: 'The Ardabil Carpet', sub: 'a Safavid carpet for a dynasty’s shrine',
    body: `
      ${plate(191)}
      <p class="lede">One of a pair of carpets woven for the shrine of Shaykh Safi al-Din at Ardabil, in northwestern Iran, the burial place of the ancestor of the <b>Safavid</b> shahs. Shah Tahmasp commissioned them as he enlarged the shrine; a panel at one end gives the date, AH ${C.ah} (1539–40), and the name of the man in charge of the work, <b>Maqsud of Kashan</b>.</p>
      <p>It is about ${(C.l / 100).toFixed(1)} m long and ${(C.w / 100).toFixed(1)} m wide. Its foundation (warp and weft) is white silk; its pile is wool in ${C.colours} colours, tied in <b>asymmetrical knots</b>, an average of ${C.perIn2} to the square inch, roughly ${mil(M.knotsTotal)} in all. That density is what makes its fine detail possible.</p>
      <p>The design: a golden central <b>medallion</b>, a sunburst ringed by ${C.pendants} oval pendants, on a dark blue field of two layers of spiraling plant scrolls; quarter medallions in the corners; and on the long axis two <b>hanging lamps</b>, one larger than the other. Lamps are an image of divine light (and of the Safavids’ claim to descend from the Prophet). Why two sizes? One reading: seen from the end with the smaller lamp, the two look the same size. Others doubt that such perspective was intended. The inscription is a couplet of the poet Hafiz: “Except for thy threshold, there is no refuge for me in all the world. Except for this door, there is no resting-place for my head” (the V&A’s translation).</p>
      <p>The shrine sold the carpets in 1888; the Victoria and Albert Museum bought this one in ${C.bought}, made up in part from the other, which is now in Los Angeles. On the exam: textiles as the region’s great traded art, court workshops, and a carpet made for a sacred place.</p>
      <p>The figure weaves it row by row: ${red('red')} the medallion and its pendants, ${blue('blue')} the two lamps and the lines of sight to them from the near end.</p>`,
    cam: { target: [ST.ardabil, 0, 0.8], az: 0, el: 52, dist: 15 }, lit: 'medallion', look: {}, scene: 'ardabil',
    fig: 'Knotted row by row',
  },
  {
    kicker: '7.2', title: 'The Kaaba', sub: 'the most sacred site in Islam',
    body: `
      ${plate(183)}
      <p class="lede">At the centre of the Great Mosque of Mecca stands the Kaaba (“the cube”): a building of granite masonry, roughly ${K.h[0]}–${K.h[1]} m high (published figures vary), with sides of about ${K.w} and ${K.d} m. Muslims everywhere pray facing it: its direction is the <b>qibla</b>.</p>
      <p>It is older than Islam. Islamic tradition holds that Abraham (Ibrahim) and his son Ishmael built it; before Islam it was a shrine of many gods, with idols in and around it. When Muhammad took Mecca in ${K.conquest} he removed the idols and rededicated it to the one God; the CED dates the rededication to 631–632. It has been repaired and rebuilt many times since: after a flood brought its walls down in 1626 it was rebuilt in granite. The <b>Black Stone</b> is set in its eastern corner.</p>
      <p>It is covered by the <b>kiswa</b>, a cloth of black silk renewed every year, with a band (the <b>hizam</b>) of Qur’anic verses embroidered in gold-wrapped thread about two-thirds of the way up. There are no images: only the form, the cloth and the words.</p>
      <p>The Kaaba is the goal of the <b>hajj</b>, the pilgrimage to Mecca every Muslim who is able should make once in a lifetime. At its heart is the <b>tawaf</b>: pilgrims walk ${K.circuits} times around the Kaaba, counterclockwise, beginning at the corner of the Black Stone. On the exam: pilgrimage as a purpose of architecture, the qibla, and a monument whose function and meaning changed while its form stayed.</p>
      <p>The figure: ${red('red')} the hizam and the Black Stone’s corner; ${blue('blue')} the pilgrims of the tawaf, walking the ${K.circuits} circuits.</p>`,
    cam: { target: [ST.kaaba, 0.9, 0], az: 100, el: 30, dist: 19 }, lit: 'hizam', look: {}, scene: 'kaaba',
    fig: 'Seven circuits, counterclockwise',
  },
  {
    kicker: '7.2', title: 'Jowo Rinpoche', sub: 'the most sacred image in Tibet',
    body: `
      ${plate(184)}
      <p class="lede">The Jowo Rinpoche (“precious lord”) is a statue of the Buddha Shakyamuni seated, gilded and jeweled, in the Jokhang Temple in Lhasa. Tradition says the Tang princess Wencheng brought it from China as part of her dowry when she married the Tibetan king Songtsen Gampo; the CED dates its arrival to ${J.brought}.</p>
      <p>It is believed to show the Buddha at about twelve years old, and tradition holds that it was made in his lifetime, at his own request, as a likeness of him: that is why it is so revered. Songtsen Gampo’s temple was begun about ${J.temple}, with Nepalese craftsmen; the image was moved into it from another Lhasa temple, the Ramoche, after the king’s death. Its look has changed with devotion: in ${J.crowned} the reformer <b>Tsongkhapa</b> offered it a crown, and pilgrims have added jewels, robes and offerings ever since. It is the subject of the CED’s note that Buddhist art is an <b>iconic culture</b>: images are invoked and venerated, present in the shrine.</p>
      <p>Pilgrims come from all of Tibet. They walk round the image <b>clockwise</b>, on three circuits: the <b>Nangkhor</b> inside the temple, the <b>Barkhor</b> round the temple (about ${J.barkhorKm} km, also Lhasa’s market street) and the <b>Lingkhor</b> round the old city, some of them prostrating themselves at every step.</p>
      <p>On the exam: pilgrimage in Buddhism as in Islam, a work whose patrons and audience are generations of the faithful, and one whose meaning comes from its story and its use as much as its form.</p>
      <p>The figure: ${red('red')} the Jowo in its chapel; ${blue('blue')} the pilgrims on the three circuits, clockwise (the circles are schematic, not to scale).</p>`,
    cam: { target: [ST.jowo, 0.9, 0.3], az: 0, el: 36, dist: 18 }, lit: 'jowo', look: {}, scene: 'jowo',
    fig: 'Three circuits, clockwise',
  },
  {
    kicker: '7.2', title: 'The Great Mosque of Isfahan', sub: 'a congregational mosque built over a thousand years',
    body: `
      ${plate(186)}
      <p class="lede">The Masjid-e Jameh, the Friday (congregational) mosque of Isfahan, was begun about ${M.MOSQUE.first} and changed by almost every dynasty that ruled Iran after. Its plan is a record of those changes.</p>
      <ul>
        <li><b>${S[0].when}</b>: a <b>hypostyle</b> mosque, a courtyard surrounded by halls of brick piers, ${M.BAYS.qibla} bays deep on the side of the qibla (the side facing Mecca), ${M.BAYS.back} opposite it, ${M.BAYS.side} on the sides.</li>
        <li><b>${S[1].when}</b>: under the <b>Seljuks</b>, who made Isfahan their capital, the vizier Nizam al-Mulk replaced the piers before the <b>mihrab</b> with a great brick dome, the largest masonry dome of the Islamic world at the time; in ${S[2].when} his rival Taj al-Mulk built a second dome on the north.</li>
        <li><b>Early 12th century</b>, after a fire in ${M.MOSQUE.fire}: four <b>iwans</b>, vaulted halls open to the court, one in the middle of each side, the largest leading to the mihrab dome. This <b>four-iwan plan</b> became the standard mosque plan of Iran and beyond.</li>
        <li><b>${M.MOSQUE.mihrab}</b>: a carved stucco mihrab for the Il-Khanid ruler Uljaytu; from the 15th century, the glazed tile that now covers the court’s facades; in the 17th, the <b>Safavid</b> minarets beside the south iwan.</li>
      </ul>
      <p>The iwans and domes are lined with <b>muqarnas</b>, tiers of small niches; the surfaces carry calligraphy, geometric and vegetal ornament, and no figures. Every mosque has a <b>qibla wall</b> with its mihrab, the niche marking the direction of prayer; a congregational mosque adds a <b>minbar</b> (the pulpit), minarets and a court for the community gathered on Fridays. On the exam: Persian tile and brick, the four-iwan plan, and continuity and change in one building.</p>
      <p>The figure builds the plan in stages: ${blue('blue')} the hypostyle’s piers, ${red('red')} the four iwans that replace some of them.</p>`,
    cam: { target: [ST.isfahan, 0.5, -0.3], az: 18, el: 46, dist: 26 }, lit: 'iwans', look: {}, scene: 'isfahan',
    fig: 'A plan built over centuries',
  },
  {
    kicker: '7.2', title: 'The Court of Gayumars', sub: 'Sultan Muhammad, from Shah Tahmasp’s Shahnama',
    body: `
      ${plate(190)}
      <p class="lede">A painting from the most lavish copy of the <i>Shahnama</i> ever made, begun in Tabriz in the 1520s under the first Safavid shah, Ismail I, and finished for his young son <b>Shah Tahmasp</b>, with ${G.paintings} paintings by the court’s best artists. This one, attributed to <b>Sultan Muhammad</b>, is arguably the most magnificent of them.</p>
      <p>Gayumars is the first king in the poem. He rules from the mountains for ${G.reign} years over a world where people wear leopard skins and wild animals are tame. Here he sits on a rocky throne at the top of the page, his court around him; he looks toward his son Siyamak, and across from Siyamak stands the angel <b>Surush</b>, who has come to warn him that the evil Ahriman plots against his son. The three make a triangle, and in it lies the story’s grief.</p>
      <p>The style joins two schools: the restrained elegance of <b>Herat</b>, the Timurid capital, and the bolder, fantastic painting of <b>Tabriz</b>. Everything is detail: fur, splashing water, rocks turning from blue to green, scores of human and animal faces hidden in the rocks. The figures live in the <b>tipped, shallow space</b> the CED describes, rising up the page, and the landscape and gold sky spill past the ruled frame into the margins on three sides.</p>
      <p>Its readings have changed: older scholarship called the standing figure Hushang, Gayumars’s grandson; the Aga Khan Museum, which owns the page, reads him as Surush. The manuscript was given to the Ottoman sultan Selim II in ${G.gift}, a diplomatic gift; it was broken up in the 20th century. On the exam: royal patronage, a book for a king that taught kingship, and Persianate painting, which shaped Ottoman and Mughal art.</p>
      <p>The figure: ${red('red')} the triangle of the three figures; ${blue('blue')} the painting breaking out of its frame.</p>`,
    cam: { target: [ST.gayumars, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'triangle', look: {}, scene: 'gayumars',
    fig: 'A triangle, and a frame broken',
  },
  {
    kicker: '7.3', title: 'Petra: the Treasury and the Great Temple', sub: 'Hellenistic architecture cut into a cliff',
    body: `
      ${plate(181)}
      <p class="lede">Petra, in southern Jordan, was the capital of the <b>Nabataeans</b>, an Arab people who grew rich on the caravan trade in incense and spices. Its monuments are not built but <b>cut from the rock</b>: the sandstone cliffs themselves.</p>
      <p>The <b>Treasury</b> (al-Khazneh), early 1st century CE, is a facade about ${P.w} m wide and close to ${Math.round(P.h / 10) * 10} m high at the end of the narrow gorge (the Siq) that leads into the city. Its two storeys are a catalogue of <b>Hellenistic</b> forms, recalling the architecture of Alexandria: a portico of Corinthian columns with a pediment, and above, a round <b>tholos</b> between the two halves of a <b>broken pediment</b>, with figures of gods and Amazons in relief. Behind it is only a plain chamber: it was probably a royal tomb, perhaps of King Aretas IV. Its name comes from a later legend that treasure was hidden in the urn on top, which is solid stone.</p>
      <p>The <b>Great Temple</b>, of the same period, was built, not cut: a precinct of terraces and colonnades whose capitals have elephants’ heads, and a theatre-like hall inside. Whether it was a temple or a council hall is still debated. Rome annexed Nabataea in ${P.rome} CE, and the city went on under Roman rule.</p>
      <p>On the exam: the cultural transfer the unit is about, Greek and Roman forms taken up by an Arab people at a crossroads of trade, and adapted to their own tombs and gods.</p>
      <p>The figure frees the facade from the rock: ${red('red')} its Hellenistic forms, ${blue('blue')} the urn.</p>`,
    cam: { target: [ST.petra, 3.0, 0.3], az: 12, el: 8, dist: 19 }, lit: 'facade', look: {}, scene: 'petra',
    fig: 'A facade cut from the cliff',
  },
  {
    kicker: '7.3', title: 'The Buddhas of Bamiyan', sub: 'two giants on the Silk Road, destroyed in 2001',
    body: `
      ${plate(182)}
      <p class="lede">In a valley of the Hindu Kush, on the Silk Road between China and the West, monks carved two standing Buddhas into a cliff: the western one ${BA.west} m tall, the eastern ${BA.east} m, each in its own niche, among numerous caves where monks lived and prayed.</p>
      <p>Their cores were cut from the rock, and the surfaces finished in <b>plaster</b> and painted (the CED’s “cut rock with plaster and polychrome paint”); the niches were painted too. Radiocarbon dates from the rubble put the eastern Buddha at ${BA.eastC14[0]}–${BA.eastC14[1]} and the western at ${BA.westC14[0]}–${BA.westC14[1]} CE. The Chinese pilgrim <b>Xuanzang</b>, who passed in ${BA.xuanzang}, saw them decorated with gold and jewels. Their style descends from <b>Gandharan</b> art, the blend of Indian Buddhist and Greco-Roman forms of the region, with Gupta Indian and Sasanian elements in the paintings.</p>
      <p>They were made for monks and for the pilgrims and merchants of the route, images of the Buddha at a scale beyond the human. In March ${BA.destroyed} the Taliban destroyed both, declaring them idols, in the face of protests from around the world, including Muslim countries. The empty niches remain; how or whether to rebuild them is debated.</p>
      <p>On the exam: Buddhist figural art spreading from India across Central Asia, and the destruction of a work as part of its history and reception.</p>
      <p>The figure: ${red('red')} the western Buddha, ${blue('blue')} the eastern, with a person for scale; then the niches empty, since ${BA.destroyed}.</p>`,
    cam: { target: [ST.bamiyan, 2.3, 0.5], az: 0, el: 6, dist: 21 }, lit: 'west', look: {}, scene: 'bamiyan',
    fig: 'Two Buddhas, and their niches',
  },
  {
    kicker: '7.3', title: 'The Dome of the Rock', sub: 'the earliest great monument of Islam',
    body: `
      ${plate(185)}
      <p class="lede">Built by the Umayyad caliph <b>Abd al-Malik</b> in 691–692 over a great outcrop of rock on the Temple Mount (the Haram al-Sharif) in Jerusalem, it is the oldest surviving major work of Islamic architecture. It is not a mosque but a <b>shrine</b>.</p>
      <p>Its form is borrowed from the Christian architecture of the region: a <b>centrally planned</b> octagon like a Byzantine martyrium. Its wooden dome, about ${D.d} m across, is almost exactly the size of the dome of the Church of the Holy Sepulchre nearby (${D.sepulchre} m). It stands on a drum carried by ${D.drum} supports (${D.drumPiers} piers and ${D.drum - D.drumPiers} columns), inside an octagonal arcade of ${D.arcade}; between them run two <b>ambulatories</b>, walkways that circle the Rock. The plan’s geometry can be drawn from two squares turned 45° in a circle.</p>
      <p>Inside, <b>mosaics</b> in a Byzantine and Sasanian manner, of stylized plants and trees (some growing from vases), geometric patterns and jewels, with no human figures, and a band of Kufic inscriptions, the earliest that proclaim Islam and the prophet Muhammad, which also address Christians directly: Jesus was a prophet, God has no son. Outside, the mosaics were replaced in the 16th century by the Ottoman sultan <b>Suleiman</b> with glazed tiles; the dome was covered in gilded aluminium-bronze in ${D.alloy} and re-gilded in ${D.gold}.</p>
      <p>The Rock is sacred to three faiths: in Jewish tradition the site of the Temple and of Abraham’s near sacrifice of his son, and in Islamic tradition the place from which Muhammad ascended to heaven on his Night Journey. Why Abd al-Malik built it is debated: as a monument of Islam’s victory in a city of Jews and Christians, to rival its fine churches, or, as hostile sources claimed, to draw pilgrims from Mecca, then held by a rival caliph. On the exam: a monument that takes over the forms of an older culture to say something new.</p>
      <p>The figure draws the plan, raises it and lowers the dome onto it: ${red('red')} the geometry and the dome, ${blue('blue')} the two ambulatories.</p>`,
    cam: { target: [ST.dome, 1.2, 0], az: 0, el: 38, dist: 19 }, lit: 'dome', look: {}, scene: 'dome',
    fig: 'Two squares, an octagon, a dome',
  },
  {
    kicker: '7.3', title: 'Folio from a Qur’an', sub: 'Kufic script on parchment, Abbasid',
    body: `
      ${plate(187)}
      <p class="lede">The Qur’an (“recitation”) is the holy book of Islam, revealed to Muhammad in Arabic. Its early copies, of the 8th to 10th centuries, were written in <b>Kufic</b>, the first great Arabic script, on parchment: luxury books for mosques and wealthy patrons.</p>
      <p>Kufic favours strokes of even weight, short uprights and long <b>horizontals</b> on a straight <b>baseline</b>, and reads right to left. Scribes could stretch letters along the line (<i>mashq</i>) to balance a page. The pages are <b>horizontal</b>, wider than tall, with only a few lines each: in Smarthistory’s example, a bifolium now in the Morgan Library given to the Great Mosque of Damascus in ${F.gift}, ${F.lines} lines, in a text block ${F.block[0]} high to ${F.block[1]} wide whose width matches the page’s height, every letter sized from a module set by the pen. Vowels are marked by red dots; sura (chapter) titles are written in gold in a frame, with a <b>palmette</b> reaching into the margin.</p>
      <p>The spacing is even, not by word, so the text is hard to read for anyone who does not already know it by heart: the book served recitation from memory, and its beauty honoured the word of God. As the CED says, a manuscript of sacred text may carry calligraphy, illumination and geometric and vegetal ornament, but no figures.</p>
      <p>On the exam: calligraphy as the most honoured art of Islam, and the contrast with the figural <i>Shahnama</i> paintings of this unit, sacred and secular. Kufic letters also run round the Dome of the Rock.</p>
      <p>The figure writes the page right to left, line by line: ${red('red')} the long horizontal strokes, ${blue('blue')} the sura title in its frame.</p>`,
    cam: { target: [ST.quran, 1.6, 0], az: 0, el: 4, dist: 9.5 }, lit: 'kufic', look: {}, scene: 'quran',
    fig: 'Right to left, on a baseline',
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, { ...workPlate(+n), ...(n === '187' ? { text: `${workPlate(187).text} Its place is unknown; the pin is at Baghdad, the Abbasid capital.` } : n === '188' ? { text: `${workPlate(188).text} Made in Mamluk Egypt or Syria; the pin is at Damascus.` } : {}) }])),
  basin: { text: `The basin: one sheet of brass, hammered into shape, about ${B.h} cm high and ${B.d} cm across. Louvre, Paris.`, facts: () => [['height', `about ${B.h} cm`], ['diameter', `${B.d} cm`]] },
  frieze: { text: `The outer frieze: ${B.onFoot} figures on foot, each different in dress and pose, on a ground of foliage; silver and gold inlay with engraved details.`, facts: () => [['figures', `${B.onFoot}`], ['signed', `${B.signed} times`]] },
  animals: { text: 'Friezes of running animals, above and below the main frieze, broken by small medallions with coats of arms.', facts: () => [['on', 'both sides of the frieze']] },
  roundels: { text: `The ${B.roundels} roundels: a horseman in each, a hunter with a spear, a polo player, an archer, a rider spearing a dragon.`, facts: () => [['roundels', `${B.roundels}`]] },
  inlay: { text: 'Inlay: the design is cut into the brass, silver and gold are hammered into the cuts and engraved, and a black paste fills the ground for contrast.', facts: () => [['metals', 'brass, silver, gold']] },
  text: { text: 'The text: Firdawsi’s verses, written in six columns above and below the painting.', facts: () => [['folio', `${M.BAHRAM.h} × ${M.BAHRAM.w} cm`]] },
  karg: { text: 'The karg, here a horned wolf: its head close to us at the centre, its body stretching left.', facts: () => [['in the poem', 'shot with arrows, beheaded with a sword']] },
  hero: { text: `Bahram Gur on horseback, crowned and armed, too large for the frame: a Sasanian king (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}) as a model of just rule.`, facts: () => [['reigned', `${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}`]] },
  tree: { text: 'A gnarled tree whose branch arches over the scene: one of the motifs taken from Chinese landscape painting.', facts: () => [['source', 'Chinese scrolls and ceramics']] },
  circuit: { text: 'The circuit: up the karg’s horn, along the branch to Bahram Gur, then down his gaze and his horse back to the karg.', facts: s => [['the eye has gone', `${Math.round(100 * Math.min(Math.max((M.U(s, 'bahram') - 0.05) / 0.75, 0), 1))}% of the way round`]] },
  medallion: { text: `The central medallion, a sunburst (shamsa), with ${C.pendants} oval pendants; quarter medallions repeat it in the corners.`, facts: () => [['pendants', `${C.pendants}`]] },
  border: { text: 'The main border: cartouches separated by large rosettes, between two narrow borders of meanders.', facts: () => [['borders', '3']] },
  field: { text: 'The field: deep blue, covered by two layers of spiraling plant scrolls, one finer than the other, with flowers at their turns.', facts: () => [['colours in the pile', `${C.colours}`]] },
  inscription: { text: `The inscription panel at one end: Hafiz’s couplet, then “work of the slave of the threshold Maqsud of Kashan in the year ${C.ah}” (the V&A’s translation).`, facts: () => [['date', `AH ${C.ah} (1539–40)`]] },
  lamps: { text: 'Two hanging lamps, one larger than the other: an image of divine light. From the end with the smaller lamp, the two may appear the same size.', facts: () => [['lamps', '2, of different sizes']] },
  sight: { text: 'Seen from the end: the nearer lamp is the smaller, so its lines of sight open about as wide as the farther, larger one’s (a schematic).', facts: () => [['reading', 'debated']] },
  kaaba: { text: `The Kaaba: granite masonry, about ${K.w} × ${K.d} m in plan and ${K.h[0]}–${K.h[1]} m high, in its kiswa of black silk.`, facts: () => [['kiswa', 'renewed every year']] },
  hizam: { text: 'The hizam: a band of Qur’anic verses embroidered in gold-wrapped thread, about two-thirds of the way up the kiswa.', facts: () => [['height', 'about two-thirds up']] },
  stone: { text: 'The Black Stone, set in the eastern corner in a silver frame. Each circuit of the tawaf begins and ends here.', facts: () => [['corner', 'eastern']] },
  tawaf: { text: `The tawaf: ${K.circuits} circuits round the Kaaba, counterclockwise, starting at the Black Stone.`, facts: s => [['circuit', `${M.circuitOf(M.U(s, 'kaaba'))} of ${K.circuits}`], ['direction', 'counterclockwise']] },
  jowo: { text: `The Jowo Rinpoche: Shakyamuni Buddha seated, gilded and jeweled; brought to Tibet, tradition says, in ${J.brought}; crowned by Tsongkhapa in ${J.crowned}.`, facts: () => [['arrived', `${J.brought}`], ['crowned', `${J.crowned}`]] },
  chapel: { text: 'The Jowo chapel, at the heart of the Jokhang, where pilgrims file past the image to make offerings.', facts: () => [['in', 'the Jokhang, Lhasa']] },
  temple: { text: `The Jokhang, begun about ${J.temple} by Songtsen Gampo with Nepalese craftsmen: the most sacred temple in Tibet.`, facts: () => [['begun', `about ${J.temple}`]] },
  ring0: { text: 'The Nangkhor: the circuit inside the temple, past its chapels and prayer wheels.', facts: () => [['direction', 'clockwise']] },
  ring1: { text: `The Barkhor: the circuit round the temple, about ${J.barkhorKm} km, also Lhasa’s market street.`, facts: () => [['length', `about ${J.barkhorKm} km`], ['direction', 'clockwise']] },
  ring2: { text: 'The Lingkhor: the outer circuit round the old city of Lhasa.', facts: () => [['direction', 'clockwise']] },
  hypostyle: { text: `The hypostyle of ${S[0].when}: halls of brick piers round the court, ${M.BAYS.qibla} bays deep on the qibla side, ${M.BAYS.back} opposite, ${M.BAYS.side} on the sides.`, facts: () => [['built', `${S[0].when}`]] },
  domes: { text: `The Seljuk domes: Nizam al-Mulk’s over the mihrab (${S[1].when}), then the largest masonry dome in the Islamic world, and Taj al-Mulk’s on the north (${S[2].when}).`, facts: () => [['south dome', S[1].when], ['north dome', S[2].when]] },
  iwans: { text: 'Four iwans, vaulted halls open to the court, one on each side; the largest, on the qibla side, leads to the mihrab dome. Lined with muqarnas.', facts: s => [['stage', S[Math.max(M.stageOf(M.U(s, 'isfahan')), 0)].name]] },
  minarets: { text: 'The Safavid minarets flanking the south iwan, 17th century; glazed tile had covered the court’s facades since the 15th.', facts: () => [['dynasty', 'Safavid']] },
  qibla: { text: 'The qibla: the direction of Mecca. The qibla wall holds the mihrab, an empty niche marking the direction of prayer.', facts: () => [['faces', 'Mecca']] },
  frame: { text: 'The ruled frame of the painting, and the margins of the page around it.', facts: () => [['page', `${G.h} × ${G.w} cm`]] },
  margin: { text: 'The landscape and the gold sky run past the frame into the margins on three sides.', facts: () => [['sides', '3']] },
  triangle: { text: 'Gayumars on his rocky throne, his son Siyamak, and the angel Surush, who warns of Ahriman’s plot: a triangle of three figures.', facts: () => [['reign', `${G.reign} years`]] },
  court: { text: 'The court: Gayumars’s people, dressed in leopard skins, ranged round the mountain on its ledges, with tame animals among them.', facts: () => [['reign', `${G.reign} years`]] },
  rocks: { text: 'Faces in the rocks: scores of human and animal faces hidden in the stone, a Tabriz fancy.', facts: () => [['faces', 'scores']] },
  facade: { text: `The Treasury’s facade, cut from the cliff: a portico of Corinthian columns and a pediment below, a tholos in a broken pediment above. About ${P.w} m wide.`, facts: s => [['rock cut away', `${Math.round(100 * M.cutU(M.U(s, 'petra')))}%`]] },
  urn: { text: 'The urn crowning the tholos: solid sandstone. A legend that it held a pharaoh’s treasure gave the building its name.', facts: () => [['inside', 'nothing: solid stone']] },
  west: { text: `The western Buddha, ${BA.west} m tall in a niche ${BA.nicheW} m high: radiocarbon dated ${BA.westC14[0]}–${BA.westC14[1]} CE.`, facts: () => [['height', `${BA.west} m`], ['destroyed', `${BA.destroyed}`]] },
  east: { text: `The eastern Buddha, ${BA.east} m tall: radiocarbon dated ${BA.eastC14[0]}–${BA.eastC14[1]} CE, the older of the two.`, facts: () => [['height', `${BA.east} m`], ['destroyed', `${BA.destroyed}`]] },
  person: { text: `A person, about ${BA.person} m tall, for scale.`, facts: () => [['ratio', `the western Buddha is about ${Math.round(BA.west / BA.person)} times taller`]] },
  plan: { text: 'The plan’s geometry: two squares turned 45° in a circle give the octagon of the outer walls.', facts: () => [['squares', '2'], ['sides', '8']] },
  octagon: { text: `The octagonal outer walls and, inside, the arcade of ${D.arcade} supports (${D.arcadePiers} piers, ${D.arcade - D.arcadePiers} columns).`, facts: () => [['arcade', `${D.arcade}`]] },
  rock: { text: 'The Rock: the bare stone the building encloses, sacred in Jewish and Islamic tradition.', facts: () => [['under', 'the dome']] },
  dome: { text: `The dome, of wood, about ${D.d} m across on a drum with ${D.drum} supports. Rebuilt after it collapsed in ${D.collapse}; covered in gilded aluminium-bronze in ${D.alloy}.`, facts: () => [['diameter', `about ${D.d} m`], ['Holy Sepulchre', `${D.sepulchre} m`]] },
  ambulatories: { text: 'Two ambulatories: rings of walkway, one inside the arcade, one outside it, circling the Rock.', facts: () => [['rings', '2']] },
  block: { text: `The text block, ${F.block[0]} high to ${F.block[1]} wide, its width the page’s height: the page laid out before a word was written.`, facts: () => [['lines', `${F.lines} (Smarthistory’s example)`]] },
  sura: { text: 'A sura title, written in gold in a frame of gold vine, with a palmette reaching into the margin so a reader can find it.', facts: () => [['ink', 'gold']] },
  kufic: { text: 'Kufic script: strokes of even weight, long horizontals on a straight baseline, short uprights, read right to left; some letters stretched (mashq).', facts: s => [['line', `${Math.min(Math.floor(M.penU(M.U(s, 'quran')) * F.lines) + 1, F.lines)} of ${F.lines}`]] },
};
