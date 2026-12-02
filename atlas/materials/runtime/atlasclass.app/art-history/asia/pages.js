// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = M.n0;
const T = M.TODAI, A = M.ARMY, F = M.FORB, B = M.BORO, G = M.ANGKOR, L = M.LONG;

export const PAGES = [
  {
    kicker: 'Unit 8', title: 'South, East, and Southeast Asia', sub: '300 BCE–1980 CE',
    body: `
      <p class="lede">Asian art was and is global. The ${M.UNIT.works} required works of this unit run from a Buddhist stupa in central India, begun in the third century BCE, to a Chinese poster printed in the hundreds of millions in the 1960s, and they come from India, China, Korea, Japan, Cambodia and Java.</p>
      <p>Two forces run through them. Religion: Buddhism, Hinduism, Daoism, Confucianism and Shinto each needed new forms (the stupa, the Hindu temple, the icon, the Zen garden), and much of the unit was made to support belief and practice. And exchange: the Silk Road overland and the monsoon sea routes carried Buddhism from India to China, Korea and Japan, carried Chinese porcelain west, and later brought Islam to India and European prints to Mughal painters.</p>
      <p>The figure runs the clock from ${M.fmtYear(M.MAP.from)} to ${M.fmtYear(M.MAP.to)}: each work rises, ${red('red')}, at its site when the clock reaches its date. Works that travel (a banner, a vase, a print) stand where they were found or made.</p>
      <table class="data">
        <tr><th>topic</th><th></th><th>works</th></tr>
        <tr><td>8.1</td><td>Materials, processes and techniques</td><td>196, 204, 205, 210, 211</td></tr>
        <tr><td>8.2</td><td>Purpose and audience</td><td>192, 193, 194, 197, 200, 201, 202, 203, 206, 212</td></tr>
        <tr><td>8.3</td><td>Interactions within and across cultures</td><td>195, 198, 199, 208, 209</td></tr>
        <tr><td>8.4</td><td>Theories and interpretations</td><td>207</td></tr>
      </table>
      <p>The CED’s distinctive forms of the region: the Buddhist reliquary <b>stupa</b>, monochrome <b>ink painting</b> on silk and paper, the <b>pagoda</b>, rock gardens and tea houses, and Japanese <b>woodblock printing</b>. Painting favours contour line over modelling, and in China <b>calligraphy</b> ranked above painting. Unit 8 is about ${M.UNIT.share} of the multiple-choice section, twice the weight of Units 1, 7 and 9.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 64, dist: 104 }, lit: 'w192', look: {}, scene: 'map',
    fig: 'Twenty-one works, from Sanchi to Edo',
  },
  // ---------------- 8.1 Materials, processes and techniques ----------------
  {
    kicker: '8.1', title: 'Gold and jade crown', sub: 'Silla, Korea: a crown of trees and antlers',
    body: `
      ${plate(196)}
      <p class="lede">A crown of thin sheet gold, ${M.CROWN.cm} cm high, found in the north mound of the double tomb Hwangnam Daechong in Gyeongju, the capital of the Silla kingdom.</p>
      <p>A headband carries ${M.CROWN.trees} uprights shaped like stylized <b>trees</b>, their branches in tiers, and at the back ${M.CROWN.antlers} uprights shaped like <b>antlers</b>. Hundreds of small gold spangles and comma-shaped jades (<b>gogok</b>) hang from wire all over it, so that it would tremble and glitter with every movement; long pendants hang at the sides.</p>
      <p>The gold was cut, punched and joined with wire: <b>metalwork</b>, the medium the CED names. The trees and antlers are usually read through Korean <b>shamanism</b>: the tree linking earth and sky, the deer a sacred animal, a crown worn by a ruler who was also a ritual intermediary. A belt in the same mound was inscribed for a lady, so this north mound is thought to be a queen’s; the king’s crown in the south mound is gilt bronze. So thin and so loosely hung, it was probably made for ceremony and burial rather than daily wear.</p>
      <p>On the exam: attribute it by its form (trees, antlers, gogok) to Silla, and link materials to status and belief. The figure turns it: ${red('red')} the tree-shaped uprights, ${blue('blue')} the antlers.</p>`,
    cam: { target: [ST.crown, 2.9, 0], az: 16, el: 14, dist: 15 }, lit: 'trees', look: {}, scene: 'crown',
    fig: 'Trees at the front, antlers at the back',
  },
  {
    kicker: '8.1', title: 'The David Vases', sub: 'the earliest dated blue-and-white porcelain',
    body: `
      ${plate(204)}
      <p class="lede">A pair of temple vases, each about ${M.VASES.cm} cm high, of white <b>porcelain</b> painted in cobalt blue <b>under the glaze</b>, made in the Yuan (Mongol) dynasty and dated by their inscriptions to ${M.VASES.year}.</p>
      <p>Each is painted in bands: a four-clawed <b>dragon</b> among clouds winds round the body, phoenixes fly on the neck, and bands of flowers and leaves fill the rest; the handles are shaped as elephants’ heads. The cobalt is painted on the unfired clay, the vase is glazed and fired once at high heat, and the blue fuses under a clear, glassy skin.</p>
      <p>The inscription on each neck names the donor, Zhang Wenjin, and records that he gave the pair, with an incense burner, to a Daoist temple of General Hu Jingyi in Jiangxi, to pray for his family’s protection and prosperity. The vases are named for Sir Percival David, who bought one in the 1920s and reunited the pair in 1935. Because they carry a date, they anchor the history of Chinese blue-and-white: when David found them, they were the earliest dated pieces known.</p>
      <p>On the exam: high-fired porcelain and cobalt underglaze as a Chinese technical achievement, and blue-and-white as a trade good imitated from Iran to Europe. The figure: ${red('red')} the dated inscriptions, ${blue('blue')} the cobalt dragons.</p>`,
    cam: { target: [ST.vases, 1.8, 0], az: 0, el: 8, dist: 15 }, lit: 'inscription', look: {}, scene: 'vases',
    fig: 'A pair, each dated on its neck',
  },
  {
    kicker: '8.1', title: 'Portrait of Sin Sukju', sub: 'a Joseon official, seated, in his robes of rank',
    body: `
      ${plate(205)}
      <p class="lede">Sin Sukju (${M.SUKJU.born}–${M.SUKJU.died}) was a scholar-official of Joseon Korea who served several kings, rose to the highest offices and worked on the creation of the Korean alphabet, Hangul. This portrait was painted by the court’s <b>Imperial Bureau of Painting</b>, probably in 1455, when he was about 38 and had been named a meritorious subject.</p>
      <p>He sits full length on a chair in official dress: a black gauze hat with side wings, a long robe, and on his chest a <b>rank badge</b>, a square embroidered with a pair of birds among clouds that told any viewer his place in the civil hierarchy. The body forms a broad, stable triangle; the face is drawn in fine line with little shading, the robe in flat colour with crisp folds.</p>
      <p>Its technique is the CED’s point: <b>ink and colour on silk</b>, fine line for the face, flat colour for the robe, painted by trained court painters rather than scholar-amateurs. Its purpose is <b>Confucian</b>: a portrait of a meritorious subject honoured loyal service, and was kept and venerated by his descendants (the Goryeong Sin clan still owns it) in rites for the ancestors. Likeness mattered, because the portrait stood in for the man.</p>
      <p>The figure: the scroll’s composition, ${blue('blue')} the triangle of the seated body, ${red('red')} the rank badge at its centre.</p>`,
    cam: { target: [ST.sukju, 2.2, 0], az: 0, el: 4, dist: 15 }, lit: 'badge', look: {}, scene: 'sukju',
    fig: 'A triangle, and a badge of rank',
  },
  {
    kicker: '8.1', title: 'White and Red Plum Blossoms', sub: 'Ogata Korin’s pair of gold screens',
    body: `
      ${plate(210)}
      <p class="lede">A pair of two-panel <b>folding screens</b> (byobu), each ${M.KORIN.h} × ${M.KORIN.w} cm, by Ogata Korin, in the Edo period: an old white plum on the left screen, a young red plum on the right, and between them a stream that swells as it comes toward us.</p>
      <p>The ground is <b>gold leaf</b>. The stream was laid in <b>silver leaf</b> patterned with swirling bands; the silver has blackened with time, which is why it now reads dark (a 2011 study by the MOA Museum confirmed it was silver). The tree trunks use <b>tarashikomi</b>, ink or colour dropped onto a still-wet layer so it pools and blurs into a mottled bark. Flat, decorative water against naturalistic trees: two ways of seeing on one surface.</p>
      <p>Korin is the namesake of the <b>Rinpa</b> school (“Rin” from Korin), a decorative style he took up from the earlier painters Tawaraya Sotatsu and Hon’ami Koetsu. Screens like these divided and decorated rooms for wealthy merchants and samurai; folded, the composition breaks into zigzags and the stream turns with them.</p>
      <p>The CED pairs this work with the <i>Great Wave</i> for comparison. The figure folds and opens the screens: ${red('red')} the red plum, ${blue('blue')} the stream.</p>`,
    cam: { target: [ST.korin, 1.5, 0.4], az: 0, el: 14, dist: 17 }, lit: 'redplum', look: {}, scene: 'korin',
    fig: 'Two screens, folding and opening',
  },
  {
    kicker: '8.1', title: 'Under the Wave off Kanagawa', sub: 'Hokusai’s Great Wave, a woodblock print',
    body: `
      ${plate(211)}
      <p class="lede">A <b>polychrome woodblock print</b>, ${M.WAVE.h} × ${M.WAVE.w} cm in the Metropolitan Museum’s impression, by Katsushika Hokusai, from his series <i>Thirty-six Views of Mount Fuji</i> (${M.WAVE.series} prints, later ${M.WAVE.series + M.WAVE.added}).</p>
      <p>A huge wave curls over three boats of rowers, its crest breaking into claw-like foam; far off and small, <b>Mount Fuji</b> sits under it, and a small wave in the foreground repeats its cone. The horizon is low and the space recedes in the Western manner Hokusai learned from European prints, while the line, flat colour and pattern stay Japanese.</p>
      <p>Woodblock prints (<b>ukiyo-e</b>, “pictures of the floating world”) were a team’s work: the artist drew the design, a carver cut a block for each colour, a printer inked and pressed them in order, and a publisher (here Nishimuraya Yohachi) paid and sold. The deep blue is <b>Prussian blue</b>, a synthetic pigment imported through the Dutch and newly cheap in Japan. Prints were cheap, made in thousands for a city audience: about a thousand impressions were pulled at first, perhaps eight thousand in all.</p>
      <p>Their influence ran west: when Japan opened to trade, prints like this fed <b>Japonisme</b> in Europe (Debussy put the wave on the cover of <i>La Mer</i>, 1905). The figure: ${red('red')} the wave, drawn as it rises, ${blue('blue')} Fuji.</p>`,
    cam: { target: [ST.wave, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'wave', look: {}, scene: 'wave',
    fig: 'The wave, and Fuji beneath it',
  },
  // ---------------- 8.2 Purpose and audience ----------------
  {
    kicker: '8.2', title: 'Great Stupa at Sanchi', sub: 'a solid dome of relics, walked round in worship',
    body: `
      ${plate(192)}
      <p class="lede">A <b>stupa</b> is a mound built over relics of the Buddha or a holy teacher. The Great Stupa at Sanchi, ${M.SANCHI.d} m across and ${M.SANCHI.h} m high, began as a brick mound under the Mauryan emperor Ashoka in the third century BCE, was doubled and cased in stone in the second, and was given its ${M.SANCHI.gates} carved gateways around the first century BCE.</p>
      <p>It is solid: there is no inside to enter. The dome (<b>anda</b>) stands on a terrace; on top, a square railing (<b>harmika</b>) encloses a mast with three stone parasols (<b>chattra</b>), signs of honour. A stone railing (<b>vedika</b>) encloses a path round the base, and the four <b>toranas</b> stand at the cardinal points, their crossbars carved with the Buddha’s past lives and life, and with the shapely tree spirits (<b>yakshis</b>) that brought fertility and good fortune.</p>
      <p>Its function is a ritual: <b>pradakshina</b>, walking clockwise round the dome with it always on the right, a meditation in motion. The dome is commonly read as the world mountain and the mast as the axis of the world. In the early reliefs the Buddha himself is never shown in human form; he is present by signs: a footprint, an empty throne, a tree, a wheel.</p>
      <p>The figure: ${red('red')} a pilgrim entering at the east gate and walking once round, ${blue('blue')} the gateways.</p>`,
    cam: { target: [ST.sanchi, 0.9, 0], az: 24, el: 32, dist: 20 }, lit: 'pilgrim', look: {}, scene: 'sanchi',
    fig: 'Once round, clockwise',
  },
  {
    kicker: '8.2', title: 'Terra cotta warriors', sub: 'an army to guard the first emperor of China',
    body: `
      ${plate(193)}
      <p class="lede">Qin Shi Huangdi unified China in 221 BCE and called himself its first emperor. Near his burial mound east of Xi’an, farmers digging a well in ${A.found} broke into a pit of life-size clay soldiers, the first of three. All three hold more than ${n0(A.figures)} figures; pit 1 alone, about ${A.pit[0]} × ${A.pit[1]} m, is estimated to hold some ${n0(A.pit1)}.</p>
      <p>They stand in battle order, facing east, in corridors divided by earth walls: archers, infantry, chariots with horses, officers. Each was assembled from parts made in <b>molds</b> (plinth and feet, legs, torso, arms, hands, head) and then finished by hand, so that faces, hair and dress vary: <b>modular production</b> on an industrial scale that still gives individuality. They were painted in bright colours, now mostly flaked away, and held real bronze weapons.</p>
      <p>Their purpose was to serve and protect the emperor in the afterlife, part of a vast tomb complex; the historian Sima Qian wrote that 700,000 labourers built it. The mound itself has never been opened. The army is evidence of the Qin state: standardization (of script, weights, coins, and here of soldiers) and the power to command labour on this scale.</p>
      <p>The figure: the ranks of pit 1, and in ${red('red')} one soldier, about ${A.m} m tall, assembled from its parts in turn.</p>`,
    cam: { target: [ST.warriors + 0.6, 0.6, -1.0], az: 22, el: 28, dist: 20 }, lit: 'soldier', look: {}, scene: 'warriors',
    fig: 'One soldier, from parts',
  },
  {
    kicker: '8.2', title: 'Funeral banner of Lady Dai', sub: 'a silk map of the cosmos, laid on her coffin',
    body: `
      ${plate(194)}
      <p class="lede">A T-shaped banner of painted silk, ${M.DAI.cm} cm long, found in ${M.DAI.found} in tomb 1 at Mawangdui, Changsha, laid over the innermost of four nested coffins of Xin Zhui, Lady Dai, wife of the Marquis of Dai, who died about ${-M.DAI.died} BCE. Her body, sealed in charcoal and clay, was found remarkably preserved.</p>
      <p>It is read from bottom to top in three realms. At the bottom, the <b>underworld</b>: a giant standing on fish and serpents holds up the earth. Above, the <b>world of the living</b>: mourners at a funeral with ritual vessels. Then Lady Dai herself, leaning on a staff, with attendants behind her and kneeling figures before her, under a canopy. A jade <b>bi disc</b>, two dragons threaded through it, joins the realms. At the top, in the crossbar, <b>heaven</b>: a sun with a crow in it, a crescent moon with a toad, a serpent-bodied deity, and the gate of heaven with its guardians.</p>
      <p>Its purpose is debated: a banner carried in the funeral procession, an image to call back the soul, or a guide for her soul’s journey to the immortals. All three put the dead in a cosmic order, a Han Chinese idea of the universe as layered and linked.</p>
      <p>The figure: the realms of the T, ${blue('blue')} the bi disc, ${red('red')} Lady Dai and her soul rising toward heaven.</p>`,
    cam: { target: [ST.dai, 2.6, 0], az: 0, el: 4, dist: 16 }, lit: 'lady', look: {}, scene: 'dai',
    fig: 'Three realms on one banner',
  },
  {
    kicker: '8.2', title: 'Todai-ji', sub: 'an emperor’s Great Buddha and its giant guardians',
    body: `
      ${plate(197)}
      <p class="lede">In ${T.edict} Emperor Shomu ordered a colossal bronze Buddha, and the temple of Todai-ji in Nara was built to house it, at the head of a network of provincial temples across Japan. The Buddha’s eyes were painted in in ${T.eye}, in a ceremony attended by monks from as far as India.</p>
      <p>The Great Buddha is <b>Vairocana</b>, the cosmic Buddha, seated, about ${T.buddha} m high, cast in bronze in sections. Its hall, the <b>Daibutsuden</b>, has burned and been rebuilt; the present one, finished in ${T.rebuilt}, is about ${T.wide} m wide, narrower than the first, about ${T.wideOld} m; it was long the largest wooden building in the world. Wood with ceramic-tile roofs follows Chinese models, as the CED notes of Japanese architecture.</p>
      <p>The great south gate (<b>Nandaimon</b>), rebuilt at the end of the 12th century, holds two <b>Nio</b>, fierce guardian kings about ${T.nio} m tall, carved in ${T.nioYear} by Unkei and Kaikei with the Kei school in about ${T.days} days. They are made by <b>joined-woodblock</b> (yosegi-zukuri), many blocks carved separately and assembled, which let a team work fast and kept the wood from splitting. Their muscular realism is the Kamakura period’s.</p>
      <p>Purpose: imperial patronage made Buddhism a state religion, and Todai-ji its centre. The figure: ${red('red')} the Buddha inside the cut-open hall, the first, wider hall as a ghost, ${blue('blue')} the Nio in the gate.</p>`,
    cam: { target: [ST.todaiji, 2.0, 1.2], az: 32, el: 24, dist: 26 }, lit: 'buddha', look: {}, scene: 'todaiji',
    fig: 'The Buddha, the hall, the guardians',
  },
  {
    kicker: '8.2', title: 'Lakshmana Temple', sub: 'a Hindu temple as a mountain rising to its sanctum',
    body: `
      ${plate(200)}
      <p class="lede">A temple to Vishnu at Khajuraho, begun by the Chandella king Yashovarman and dedicated in ${M.LAK.year} under his son Dhanga, according to its inscription. It is built of sandstone in the northern, <b>Nagara</b> style.</p>
      <p>A Hindu temple is a house for a god. The worshipper climbs onto a high <b>platform</b> (jagati) from the east and passes through an entrance porch, a hall (<b>mandapa</b>), a great hall and a vestibule into the dark <b>garbhagriha</b>, the “womb chamber,” where the image of the god is kept. Above each space the roof rises higher, until the tallest tower, the <b>shikhara</b>, stands over the sanctum, ringed by smaller spires: a range of peaks, the sacred mountain Meru or Kailasa. At the platform’s corners stand four smaller shrines, making five in all, the <b>panchayatana</b> plan.</p>
      <p>The outer walls carry bands of sculpture: gods, celestial women, and couples (<b>mithuna</b>), some embracing, read as auspicious and as images of union with the divine. Worship is <b>darshan</b>, seeing and being seen by the god, and circling the shrine. The plan leads from the bright outside world to the dark centre.</p>
      <p>The figure climbs the roofs in order, porch to tower: ${red('red')} the sanctum and its shikhara, ${blue('blue')} the four corner shrines.</p>`,
    cam: { target: [ST.lakshmana, 2.0, 0], az: 14, el: 16, dist: 26 }, lit: 'shikhara', look: {}, scene: 'lakshmana',
    fig: 'Roofs rising to the sanctum',
  },
  {
    kicker: '8.2', title: 'Travelers among Mountains and Streams', sub: 'Fan Kuan’s monumental landscape',
    body: `
      ${plate(201)}
      <p class="lede">A hanging scroll in ink and light colour on silk, ${M.FAN.h} × ${M.FAN.w} cm, by Fan Kuan, a painter of the Northern Song dynasty who is said to have lived as a recluse in the mountains (the National Palace Museum, Taipei).</p>
      <p>It is built in three zones. Boulders fill the foreground. In the middle ground, trees crown a ridge, a temple roof shows among them, and at the lower right a tiny mule train with its <b>travelers</b> comes along a path. A band of mist cuts the view; behind it a single <b>monumental mountain</b> rises to fill two thirds of the silk, a thin waterfall falling down its face. Texture strokes like raindrops model the rock. There is no single viewpoint: we look at the foreground from above and up at the peak.</p>
      <p>The scale is the meaning: people are small and nature immense and ordered, an image of the Daoist and Neo-Confucian idea of the cosmos, in which a person finds a place by harmony with it. Landscape became the leading subject of Chinese painting. Fan Kuan’s signature was found only in 1958, hidden among the leaves beside the travelers.</p>
      <p>The figure: ${blue('blue')} the outline of the mountain, ${red('red')} the travelers at its foot.</p>`,
    cam: { target: [ST.fankuan, 2.5, 0], az: 0, el: 4, dist: 16 }, lit: 'travelers', look: {}, scene: 'fankuan',
    fig: 'The travelers, and the mountain',
  },
  {
    kicker: '8.2', title: 'Shiva as Lord of Dance', sub: 'Nataraja: a Chola bronze for procession',
    body: `
      ${plate(202)}
      <p class="lede">Shiva dances the dance of bliss that creates and destroys the universe, inside a ring of fire. This <b>cast bronze</b> was made by the <b>lost-wax</b> method under the Chola dynasty of Tamil Nadu, in south India; the Metropolitan Museum’s is 68.3 cm high.</p>
      <p>Every element is iconography. In the upper right hand, a small drum (<b>damaru</b>), whose beat creates; in the upper left, fire, which destroys. The lower right hand is raised in <b>abhaya</b> mudra, “fear not.” The lower left reaches across the body and points down to the raised left foot, which offers release. The right foot stands on <b>Apasmara</b>, the dwarf of ignorance. His locks fly out with the speed of the dance, the river goddess Ganga caught in them; the ring of fire (<b>prabhamandala</b>) is the cosmos itself.</p>
      <p>Such bronzes were <b>processional</b>: dressed, garlanded and carried out of the temple on poles on festival days, so the god could be seen by all (<b>darshan</b>). The CED’s point: Hindu practice is iconic, so images of gods are central to worship. The dance is linked with the temple of Chidambaram.</p>
      <p>The figure: ${red('red')} Shiva, swaying in the dance, ${blue('blue')} the ring of fire.</p>`,
    cam: { target: [ST.nataraja, 1.9, 0], az: 0, el: 6, dist: 15 }, lit: 'shiva', look: {}, scene: 'nataraja',
    fig: 'The dance in the ring of fire',
  },
  {
    kicker: '8.2', title: 'Night Attack on the Sanjô Palace', sub: 'a Japanese handscroll of war, read right to left',
    body: `
      ${plate(203)}
      <p class="lede">A <b>handscroll</b> of ink and colour on paper, the painting ${M.SANJO.h} cm high and ${M.SANJO.w} cm long (Museum of Fine Arts, Boston), from the illustrated scrolls of the events of the Heiji era, painted in the Kamakura period, about a century after the events.</p>
      <p>In the night of ${M.SANJO.attack} (Heiji 1, the twelfth month), Fujiwara no Nobuyori and his Minamoto allies attacked the Sanjô Palace in Kyoto, set it on fire and carried off the retired emperor Go-Shirakawa. The scroll is read from <b>right to left</b>, unrolled about an arm’s length at a time: carriages and riders rush in; the palace burns, its roofs seen from above at a slant, a crowd of soldiers, archers and dead around it; then the army rides out to the left with its captive.</p>
      <p>The style is <b>yamato-e</b>, Japanese-style painting: bright colour, fine line, a high oblique viewpoint into the buildings. The scroll controls time: the reader reveals the story in sequence, and the fire is its climax at the centre. Its audience was the court and the warrior elite, and it celebrates the rise of the samurai, who would rule Japan for centuries from the Kamakura shogunate on.</p>
      <p>The figure opens the scroll from its right end: ${red('red')} the burning palace, ${blue('blue')} the riders leaving.</p>`,
    cam: { target: [ST.sanjo + 0.5, 0.4, 0.2], az: 0, el: 58, dist: 10 }, lit: 'fire', look: {}, scene: 'sanjo',
    fig: 'An arm’s length at a time',
  },
  {
    kicker: '8.2', title: 'Forbidden City', sub: 'the emperor’s palace on the axis of the world',
    body: `
      ${plate(206)}
      <p class="lede">The imperial palace of Beijing, built ${F.from}–${F.to} for the Ming Yongle emperor, who moved the capital there, and home to ${F.emperors} emperors of the Ming and Qing dynasties until the last abdicated. It covers ${F.long} × ${F.wide} m inside a moat ${F.moat} m wide and a wall ${F.wall} m high; it has been the Palace Museum since 1925.</p>
      <p>It was “forbidden” because no one could enter without the emperor’s leave. Everything is laid out on a strict <b>north–south axis</b>, facing south as Chinese ritual required of a ruler. A visitor came in through the U-shaped <b>Meridian Gate</b> and crossed great courtyards to the <b>outer court</b>: three halls of state, the largest the <b>Hall of Supreme Harmony</b>, the throne hall, raised on a three-tiered marble terrace. Behind them lay the <b>inner court</b>, the residences, and the Imperial Garden. Side halls repeat in mirror pairs either side of the axis.</p>
      <p>The plan expresses Confucian hierarchy, which the CED singles out for China (“a hierarchical and differentiated society”): every gate, court and step brings the visitor nearer the emperor, the Son of Heaven at the centre of the world. Yellow glazed roof tiles were reserved for the emperor; the size of halls, the number of figures on a roof ridge and the height of terraces marked rank.</p>
      <p>The figure: ${red('red')} the axis and a visitor walking it from south to north, ${blue('blue')} the moat.</p>`,
    cam: { target: [ST.forbidden, 0, 0.4], az: 18, el: 52, dist: 30 }, lit: 'axis', look: {}, scene: 'forbidden',
    fig: 'Gate to garden, along the axis',
  },
  {
    kicker: '8.2', title: 'Chairman Mao en Route to Anyuan', sub: 'a painting made into a poster for every home',
    body: `
      ${plate(212)}
      <p class="lede">In ${M.MAO.year}, in the Cultural Revolution, the student Liu Chunhua painted the young Mao Zedong walking to the Anyuan coal mines in Jiangxi in ${M.MAO.walk}, to organize the miners. The oil painting was reproduced as a <b>colour lithograph</b>; about ${M.MAO.copies / 1e6} million copies are reported to have been printed.</p>
      <p>Mao strides toward us in a long scholar’s gown, fists clenched, an oiled-paper umbrella under his arm, his head high. We see him from below against a sky of parting clouds and mountains: he is young, calm, determined, almost luminous. The style is <b>socialist realism</b>, an academic, naturalistic manner from the Soviet Union, made to be read at once by everyone.</p>
      <p>The purpose was political. The image put Mao at the centre of the Anyuan strike of 1922, a story that had credited his rival Liu Shaoqi, then being purged, and the organizer Li Lisan. Printed in the hundreds of millions, posted in homes, offices and schools, put on badges and stamps, it served the cult of Mao much as a religious icon serves devotion; the CED lists it among works of purpose and audience.</p>
      <p>The figure: ${red('red')} Mao on the poster, ${blue('blue')} the copies piling up, each sheet ${M.MAO.copies / 30 / 1e6} million.</p>`,
    cam: { target: [ST.mao - 0.4, 1.9, 0], az: 0, el: 6, dist: 20 }, lit: 'mao', look: {}, scene: 'mao',
    fig: 'One image, nine hundred million times',
  },
  // ---------------- 8.3 Interactions within and across cultures ----------------
  {
    kicker: '8.3', title: 'Longmen caves', sub: 'Buddhist sculpture cut into a river cliff',
    body: `
      ${plate(195)}
      <p class="lede">Along about a kilometre of limestone cliffs on both banks of the Yi River, south of Luoyang, carvers cut ${n0(L.caves)} caves and niches with about ${n0(L.statues)} statues and ${n0(L.inscriptions)} inscriptions, from 493, when the Northern Wei moved their capital here, into the Song.</p>
      <p>The greatest is the open-air <b>Fengxian temple</b>, carved for the Tang emperor Gaozong and finished in ${L.done}. A seated <b>Vairocana</b> Buddha, ${L.vairocana} m high, sits at the centre, flanked by two monk disciples, two crowned <b>bodhisattvas</b>, two heavenly kings and two fierce guardians: nine figures, ranked by size and calm from the serene Buddha outward to the muscular guardians, a <b>hierarchy of scale</b>. Empress Wu Zetian is said to have given 20,000 strings of cash from her cosmetics allowance toward it.</p>
      <p>The site is about <b>interaction</b>: rock-cut Buddhist caves came to China from India along the <b>Silk Road</b>, through Central Asia. The earlier Wei figures are slender and abstract; the Tang Vairocana is full, rounded and natural, a Chinese synthesis of Indian and Central Asian sources, and its imagery in turn reached Korea and Japan (compare Todai-ji’s Vairocana). The CED suggests a concept web linking Longmen, Borobudur and the Taj Mahal.</p>
      <p>The figure: the open cave in its cliff of niches; a rod measures each rank in turn beside ${red('red')} the Buddha, ${blue('blue')} the guardians at the ends.</p>`,
    cam: { target: [ST.longmen, 3.2, 0], az: 0, el: 12, dist: 34 }, lit: 'vairocana', look: {}, scene: 'longmen',
    fig: 'Nine figures, ranked by size',
  },
  {
    kicker: '8.3', title: 'Borobudur Temple', sub: 'a Buddhist mountain climbed in a spiral',
    body: `
      ${plate(198)}
      <p class="lede">Built by the Sailendra dynasty in central Java over a natural hill, about 123 m square at the base: ${B.square} square terraces and 3 round ones, ${B.buddhas} Buddha statues and ${n0(B.panels)} relief panels, the largest Buddhist monument in the world.</p>
      <p>It is a stupa and a <b>mandala</b>, a diagram of the cosmos, climbed in stages. The pilgrim walks each terrace <b>clockwise</b> before going up, through three realms: the foot, <b>Kamadhatu</b>, the world of desire, whose reliefs of cause and effect were later covered by an added base; the square galleries, <b>Rupadhatu</b>, the world of forms, walled with narrative reliefs of the Buddha’s lives and teaching; and the round terraces, <b>Arupadhatu</b>, the formless world, open to the sky, where ${M.STUPAS} perforated stupas (${B.round.join(', ')}) each hold a seated Buddha half seen through the stone lattice. At the summit, a great closed stupa.</p>
      <p>Borobudur shows Indic religion grafted onto Southeast Asia: Indian Buddhism, carried along the monsoon sea routes, built in Javanese volcanic stone by a local dynasty. Abandoned and overgrown, it was cleared in the 19th century and restored from 1975 to 1982 with UNESCO.</p>
      <p>The figure: ${red('red')} a pilgrim climbing round each level, ${blue('blue')} the ${M.STUPAS} stupas.</p>`,
    cam: { target: [ST.borobudur, 1.6, 0], az: 28, el: 34, dist: 30 }, lit: 'climber', look: {}, scene: 'borobudur',
    fig: 'Round each level, then up',
  },
  {
    kicker: '8.3', title: 'Angkor Wat and Angkor Thom', sub: 'the Khmer temple-mountain and the city beside it',
    body: `
      ${plate(199)}
      <p class="lede">Angkor was the capital of the Khmer empire of Cambodia. Its greatest temple, <b>Angkor Wat</b>, was built in the first half of the 12th century for King Suryavarman II and dedicated to the Hindu god Vishnu.</p>
      <p>It is a <b>temple-mountain</b>, a model of the Hindu cosmos. A moat ${G.moat} m wide, the ocean round the world, surrounds the whole, its outer edge about ${G.site[0]} × ${G.site[1]} km; inside, an outer wall of ${n0(G.wall[0])} × ${n0(G.wall[1])} m. Three galleries rise one inside and above the next, and five towers in a <b>quincunx</b> (four corners and a centre) stand for the five peaks of <b>Mount Meru</b>, the central one about ${G.tower} m high. Unusually it faces <b>west</b>, the direction linked with death, which suggests it was also the king’s funerary temple. Its galleries carry long reliefs, among them the <b>Churning of the Ocean of Milk</b>, about 49 m: gods and demons pull a great serpent to churn the elixir of immortality from the sea.</p>
      <p>Late in the century Jayavarman VII built the walled city of <b>Angkor Thom</b>, 3 km on a side, with the Bayon at its centre; he was a Mahayana <b>Buddhist</b>, and its towers carry huge faces, read as the bodhisattva Avalokiteshvara, the king, or both. Angkor shows Indian religions adapted by a Southeast Asian court, and a shift from Hindu to Buddhist patronage within one city.</p>
      <p>The figure builds it from the outside in: ${blue('blue')} the moat, ${red('red')} the five towers (the temple to scale, its wall and moat pulled in).</p>`,
    cam: { target: [ST.angkor, 0.6, 0], az: 20, el: 40, dist: 38 }, lit: 'towers', look: {}, scene: 'angkor',
    fig: 'Ocean, walls, galleries, peaks',
  },
  {
    kicker: '8.3', title: 'Jahangir Preferring a Sufi Shaikh to Kings', sub: 'Bichitr’s allegory for a Mughal album',
    body: `
      ${plate(208)}
      <p class="lede">A painting in watercolour, gold and ink on paper, ${M.JAH.h} × ${M.JAH.w} cm, by Bichitr, for an album of the Mughal emperor Jahangir (Freer Gallery of Art).</p>
      <p>Jahangir sits on an <b>hourglass</b> throne, its sands running out, and turns to hand a book to a Sufi, Shaikh Husain of the Chishti shrine at Ajmer. Below wait an Ottoman sultan and <b>King James I</b> of England, copied from a European portrait, and at the bottom Bichitr himself, holding a painting: a self-portrait. Behind Jahangir’s head a huge <b>halo</b> joins the sun and a crescent moon. Four putti, the winged cupids of European art, fly above and sit at the hourglass, where an inscription wishes the emperor a thousand years of reign.</p>
      <p>The meaning is an <b>allegory</b>: the emperor prefers spiritual wisdom to worldly power, and his own rule outshines all kings. Its sources are mixed, the CED’s interaction across cultures: Persian manuscript painting, Indian portraiture, and from European prints and paintings brought by traders, missionaries and the English ambassador Sir Thomas Roe, the halo, the putti, modelling and naturalistic portraits. Mughal painting was made for a small, learned court audience to hold and study.</p>
      <p>The figure: ${red('red')} the book passing from the emperor to the shaikh, ${blue('blue')} the kings he passes over.</p>`,
    cam: { target: [ST.jahangir, 2.1, 0], az: 0, el: 4, dist: 15 }, lit: 'book', look: {}, scene: 'jahangir',
    fig: 'The book goes to the shaikh',
  },
  {
    kicker: '8.3', title: 'Taj Mahal', sub: 'a tomb in a garden of paradise',
    body: `
      ${plate(209)}
      <p class="lede">The Mughal emperor Shah Jahan built this tomb at Agra for his wife Mumtaz Mahal, who died in ${M.TAJ.died} giving birth to their fourteenth child. Work ran from ${M.TAJ.from} to ${M.TAJ.to}, under the architect Ustad Ahmad Lahori.</p>
      <p>The tomb is white <b>Makrana marble</b>, inlaid with semiprecious stones in floral designs (<b>pietra dura</b>), with verses of the Qur’an round its arched portals (<b>pishtaqs</b>) inlaid in black stone, the letters made larger higher up so that they read the same size from below. A bulbous dome on a drum, four domed kiosks (chhatris) and four minarets at the corners of its terrace give it its outline; it is about ${M.TAJ.h} m to the finial. A mosque and a matching guest hall flank it.</p>
      <p>It stands at the north end of a <b>charbagh</b>, a garden divided into four by water channels, the Islamic image of paradise with its four rivers; unusually, the tomb is not at the garden’s centre but at its edge, on the Yamuna. The historian Wayne Begley argued the whole complex is a model of paradise on the Day of Judgment, the tomb standing for the Throne of God. It is the CED’s example of Islamic forms (the dome, the garden tomb, calligraphy) arriving from Iran and Central Asia and joined with Indian ones (the chhatri, the craft of inlay).</p>
      <p>The figure: ${blue('blue')} the garden’s water, ${red('red')} the tomb at its far end, as a visitor walks in from the south gate.</p>`,
    cam: { target: [ST.taj, 0.6, -1.2], az: 0, el: 30, dist: 22 }, lit: 'tomb', look: {}, scene: 'taj',
    fig: 'The tomb at the garden’s end',
  },
  // ---------------- 8.4 Theories and interpretations ----------------
  {
    kicker: '8.4', title: 'Ryoan-ji', sub: 'a Zen dry garden that no one sees whole',
    body: `
      ${plate(207)}
      <p class="lede">The rock garden of the Zen temple Ryoan-ji in Kyoto: about ${M.RYO.w} × ${M.RYO.d} m of raked white gravel, ${M.RYO.rocks} rocks in five groups (${M.RYO.groups.join(', ')}) set in moss, and a low earthen wall of clay mixed with oil, stained over time as the oil seeps out.</p>
      <p>It is a <b>karesansui</b>, a “dry landscape”: water is shown by gravel, raked daily into lines that ring each group of rocks. It is meant to be seen from the veranda of the abbot’s hall, seated, as an aid to <b>meditation</b>; one does not walk in it. From any point on the veranda at least one rock is hidden: no one sees all ${M.RYO.rocks} at once.</p>
      <p>Its interpretations are the CED’s point for 8.4, and they keep changing. Islands in a stream or the sea; a tigress crossing a river with her cubs; mountain peaks above the clouds; or pure abstraction, which is how modern critics often see it, comparing it with abstract art. Even its date is uncertain: the temple was founded in 1450 and rebuilt after a fire, the CED gives c. 1480, and the present design most likely dates to the 18th century. The garden sets no single meaning, as Zen practice would have it.</p>
      <p>The figure: a viewer moving along the veranda, ${blue('blue')} the lines of sight to the rocks in view, ${red('red')} the rock that is hidden from that seat. (The rocks’ positions are a schematic, not a survey, built so the rule holds.)</p>`,
    cam: { target: [ST.ryoanji, 0, 0.5], az: 180, el: 44, dist: 42 }, lit: 'rocks', look: {}, scene: 'ryoanji',
    fig: 'Fourteen in view, one hidden',
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const P = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // the crown
  band: P('The headband: sheet gold cut and punched, hung with gold spangles and jades on twisted wire.', () => [['height', `${M.CROWN.cm} cm`]]),
  trees: P('Three uprights shaped like stylized trees, branching in tiers: read as world trees linking earth and sky.', () => [['uprights', `${M.CROWN.trees}`]]),
  antlers: P('Two antler-shaped uprights at the back: the deer, a sacred animal in Silla shamanism.', () => [['uprights', `${M.CROWN.antlers}`]]),
  jades: P('Comma-shaped jades (gogok), hung so the crown moved and glittered.', () => [['stone', 'jade']]),
  // the vases
  dragons: P('A four-clawed dragon among clouds round the body of each vase, painted in cobalt on the unfired clay and glazed over.', () => [['technique', 'underglaze cobalt']]),
  inscription: P(`The inscriptions: Zhang Wenjin gave the pair to a Daoist temple of General Hu Jingyi, with a date equal to ${M.VASES.year}.`, () => [['date', `${M.VASES.year}`]]),
  vaseL: P(`One of the David Vases: white porcelain, about ${M.VASES.cm} cm high, with elephant-head handles.`, () => [['height', `about ${M.VASES.cm} cm`]]),
  vaseR: P(`The other vase of the pair, reunited by Sir Percival David in 1935.`, () => [['height', `about ${M.VASES.cm} cm`]]),
  // Sin Sukju
  sitter: P('Sin Sukju seated full length in official dress: the gauze hat with wings, the robe, the footstool and patterned mat.', () => [['lived', `${M.SUKJU.born}–${M.SUKJU.died}`]]),
  badge: P('The rank badge: an embroidered square with a pair of birds among clouds, marking his rank as a civil official.', () => [['shows', 'rank']]),
  triangle: P('The seated body as a broad triangle on a central axis: stability, dignity, Confucian decorum.', () => [['composition', 'frontal, symmetrical']]),
  // Korin
  screens: P(`A pair of two-panel folding screens, each ${M.KORIN.h} × ${M.KORIN.w} cm, gold leaf on paper.`, s => [['opened', `${Math.round(100 * M.foldU(M.U(s, 'korin')))}%`]]),
  whiteplum: P('The old white plum on the left screen, its trunk mottled with tarashikomi.', () => [['technique', 'tarashikomi']]),
  redplum: P('The young red plum on the right screen, rising and bending back toward the stream.', () => [['screen', 'right']]),
  streamR: P('The stream’s right bank, widening toward the bottom edge: the same silver leaf, now dark.', () => [['material', 'silver leaf (tarnished)']]),
  stream: P('The stream: silver leaf, patterned in swirling bands, blackened by tarnish; flat and decorative against the naturalistic trees.', () => [['material', 'silver leaf (tarnished)']]),
  // the wave
  wave: P('The great wave: a curve rising from the left and breaking into claws of foam over the boats.', s => [['drawn', `${Math.round(100 * M.waveDraw(M.U(s, 'wave')))}%`]]),
  fuji: P('Mount Fuji, small and snow-capped in the distance, framed by the trough of the wave; the series’ subject.', () => [['series', `${M.WAVE.series} views, then ${M.WAVE.series + M.WAVE.added}`]]),
  boats: P('Three fast boats (oshiokuri-bune), their rowers bent low under the wave.', () => [['boats', '3']]),
  // Sanchi
  stupa: P(`The Great Stupa: a solid dome (anda) on a terrace, the harmika and three parasols on top; ${M.SANCHI.d} m across.`, () => [['diameter', `${M.SANCHI.d} m`], ['height', `${M.SANCHI.h} m`]]),
  railing: P('The stone railing (vedika), enclosing the path round the base: a boundary between the sacred and the ordinary.', () => [['path', 'clockwise']]),
  gates: P('The four gateways (toranas) at the cardinal points, their crossbars carved with the Buddha’s lives and with yakshis.', () => [['gateways', `${M.SANCHI.gates}`]]),
  pilgrim: P('A pilgrim performing pradakshina: entering from the east and walking clockwise, the stupa always on the right.', s => [['bearing', `${Math.round(M.walkBearing(M.U(s, 'sanchi')) % 360)}° east of north`]]),
  // the army
  army: P(`The ranks of pit 1, facing east between rammed-earth walls: about ${M.n0(M.ARMY.pit1)} figures estimated in this pit.`, () => [['pit 1', `about ${M.ARMY.pit[0]} × ${M.ARMY.pit[1]} m`], ['all pits', `more than ${M.n0(M.ARMY.figures)}`]]),
  soldier: P('One soldier, assembled from mold-made parts and finished by hand, so no two faces are alike.', s => { const b = M.buildU(M.U(s, 'warriors')); return [['parts in place', `${b.filter(x => x > 0.99).length} of ${M.PARTS.length}`]]; }),
  // Lady Dai
  heaven: P('Heaven, in the crossbar: the sun with a crow, the crescent moon with a toad, a serpent-bodied deity, the gate of heaven.', () => [['realm', 'heaven']]),
  lady: P('Lady Dai, leaning on a staff, with attendants behind her and kneeling figures before her.', () => [['died', `about ${-M.DAI.died} BCE`]]),
  bi: P('The jade bi disc, two dragons threaded through it, joining the realms.', () => [['object', 'jade disc']]),
  funeral: P('The world of the living: mourners and vessels for the funeral offerings.', () => [['realm', 'earth']]),
  under: P('The underworld: a giant holding up the earth, standing on fish and serpents.', () => [['realm', 'underworld']]),
  soul: P('Her soul rising, in one reading of the banner, from her portrait through the gate of heaven.', s => [['risen', `${Math.round(100 * M.soulU(M.U(s, 'dai')))}%`]]),
  // Todai-ji
  hall: P(`The Great Buddha Hall, rebuilt ${M.TODAI.rebuilt}: about ${M.TODAI.wide} m wide, wood with ceramic-tile roofs.`, () => [['width', `about ${M.TODAI.wide} m`]]),
  oldhall: P(`The first hall, about ${M.TODAI.wideOld} m wide: the rebuilding was narrower.`, () => [['width', `about ${M.TODAI.wideOld} m`]]),
  buddha: P(`The Great Buddha, Vairocana: cast bronze, about ${M.TODAI.buddha} m seated, its eyes painted in ${M.TODAI.eye}.`, () => [['ordered', `${M.TODAI.edict}`], ['eye-opening', `${M.TODAI.eye}`]]),
  nandaimon: P('The Great South Gate, rebuilt at the end of the 12th century, two storeys high.', () => [['gate', 'south']]),
  nio: P(`The two Nio guardians, ${M.TODAI.nioYear}: joined-woodblock figures about ${M.TODAI.nio} m tall by Unkei, Kaikei and the Kei school.`, () => [['carved in', `about ${M.TODAI.days} days`]]),
  // Lakshmana
  platform: P('The high platform (jagati), reached by steps from the east: a terrace for circling the temple.', () => [['faces', 'east']]),
  ...Object.fromEntries([0, 1, 2, 3].map(i => [`roof${i}`, P(`${M.LAK.roofs[i]}: its roof a step higher than the one before, on the way to the tower.`, s => [['reached', `${Math.round(100 * M.riseU(M.U(s, 'lakshmana'))[i])}%`]])])),
  roofline: P('The roofs rising one above another, porch to tower, like a range of peaks building to Mount Meru.', s => [['at', (i => i ? M.LAK.roofs[i - 1] : 'the platform')(M.riseU(M.U(s, 'lakshmana')).filter(x => x > 0.5).length)]]),
  shikhara: P('The garbhagriha, the dark womb chamber with Vishnu’s image, under the shikhara and its clustered spires: the mountain of the gods.', () => [['dedicated', `${M.LAK.year} CE`]]),
  corners: P('Four corner shrines on the platform: with the main temple, the five shrines of the panchayatana plan.', () => [['shrines', '4 + 1']]),
  // Fan Kuan
  foreground: P('Boulders at the bottom edge: the near distance, seen from above.', () => [['zone', 'foreground']]),
  middle: P('The middle ground: trees on a ridge, a temple roof among them.', () => [['zone', 'middle ground']]),
  mountain: P('The monumental mountain behind a band of mist, a waterfall down its face: two thirds of the silk.', () => [['size', `${M.FAN.h} × ${M.FAN.w} cm`]]),
  travelers: P('The travelers and their mules, tiny at the lower right; Fan Kuan’s signature was found beside them in 1958.', () => [['found', `${M.FAN.found}`]]),
  // Nataraja
  pedestal: P('The lotus pedestal and base: the bronze was carried on poles in procession.', () => [['use', 'processional']]),
  ring: P('The ring of fire (prabhamandala): the cosmos that Shiva’s dance creates and destroys.', () => [['symbol', 'the cosmos']]),
  shiva: P('Shiva Nataraja: drum (creation), fire (destruction), “fear not,” the hand pointing to the raised foot (release).', () => [['arms', `${M.NATA.arms}`], ['medium', 'cast bronze (lost wax)']]),
  apasmara: P('Apasmara, the dwarf of ignorance, under Shiva’s right foot.', () => [['stands for', 'ignorance']]),
  // Night Attack
  scroll: P(`The handscroll, read right to left: the painting ${M.SANJO.h} × ${M.SANJO.w} cm.`, s => [['read', `${Math.round(100 * M.scrollU(M.U(s, 'sanjo')))}%`]]),
  arrival: P('The opening of the scroll: carriages and riders rushing toward the palace.', () => [['place', 'the right end']]),
  fire: P(`The Sanjo Palace in flames, ${M.SANJO.attack}: the climax at the centre of the scroll.`, () => [['attack', `${M.SANJO.attack}`]]),
  combat: P('Fighting in the courtyards: archers, swordsmen, the dead.', () => [['style', 'yamato-e']]),
  riders: P('The army riding away to the left with the captive retired emperor.', () => [['direction', 'leftward']]),
  rollers: P('The two rolls: the left hand unrolls the next scene, the right rolls up the last.', () => [['open', 'about an arm’s length']]),
  // the Forbidden City
  moat: P(`The moat round the palace, ${M.FORB.moat} m wide.`, () => [['width', `${M.FORB.moat} m`]]),
  wall: P(`The palace wall, ${M.FORB.wall} m high, with a tower at each corner.`, () => [['enclosed', `${M.FORB.long} × ${M.FORB.wide} m`]]),
  ...Object.fromEntries(M.AXIS.map(a => [a.key, P(`${a.name}: on the axis, in the ${a.court}.`, () => [['part', a.court]])])),
  sides: P('Side halls in mirror pairs: the symmetry of the plan.', () => [['plan', 'symmetric']]),
  axis: P('The north–south axis: every gate and court brings the visitor nearer the emperor.', s => { const p = M.placeOn(M.walkZ(M.U(s, 'forbidden'))); return [['at', p.name], ['court', p.court]]; }),
  // Mao
  mao: P(`Mao striding toward the viewer, in a long gown with an umbrella, seen from below: the painting of ${M.MAO.year}.`, () => [['walk shown', `${M.MAO.walk}`]]),
  setting: P('The mountains and parting clouds behind him, and the low horizon that makes him tower.', () => [['viewpoint', 'from below']]),
  copies: P(`The copies: about ${M.MAO.copies / 1e6} million reported printed.`, s => [['printed so far', `${M.n0(Math.round(M.copiesU(M.U(s, 'mao')) * M.MAO.copies / 1e6))} million`]]),
  // Longmen
  cliff: P(`The limestone cliffs on the Yi River: ${M.n0(M.LONG.caves)} caves and niches, about ${M.n0(M.LONG.statues)} statues.`, () => [['inscriptions', `${M.n0(M.LONG.inscriptions)}`]]),
  vairocana: P(`The Vairocana Buddha of the Fengxian temple: ${M.LONG.vairocana} m, finished ${M.LONG.done}.`, () => [['height', `${M.LONG.vairocana} m`]]),
  disciples: P('Two disciples, the monks Kasyapa and Ananda, nearest the Buddha.', () => [['rank', 'second']]),
  bodhisattvas: P('Two bodhisattvas, crowned and jewelled.', () => [['rank', 'third']]),
  kings: P('Two heavenly kings in armour.', () => [['rank', 'fourth']]),
  guardians: P('Two guardians, muscled and glaring, at the ends of the group.', () => [['rank', 'outermost']]),
  ranks: P('The figures measured: the Buddha tallest, each rank outward a step smaller, so size shows rank.', s => [['risen', `${Math.round(100 * M.riseNine(M.U(s, 'longmen'))[0])}%`]]),
  // Borobudur
  kama: P(`${M.REALM3[0]}: the foot, its reliefs covered by a later base.`, () => [['realm', '1 of 3']]),
  rupa: P(`${M.REALM3[1]}: the square terraces and their galleries of reliefs.`, () => [['relief panels', M.n0(M.BORO.panels)]]),
  arupa: P(`${M.REALM3[2]}: three round terraces open to the sky, the great stupa at the top.`, () => [['realm', '3 of 3']]),
  stupas: P(`${M.STUPAS} perforated stupas, ${M.BORO.round.join(', ')}, each holding a seated Buddha.`, () => [['stupas', `${M.STUPAS}`], ['Buddhas in all', `${M.BORO.buddhas}`]]),
  climber: P('A pilgrim climbing: round each terrace clockwise, then up to the next.', s => { const v = M.climb(M.U(s, 'borobudur')); return [['level', `${v.lvl + 2}`], ['realm', M.REALM3[M.realmOf(v.lvl)].split(',')[0]]]; }),
  // Angkor
  ocean: P(`The moat, ${M.ANGKOR.moat} m wide: the cosmic ocean. Its outer edge about ${M.ANGKOR.site[0]} × ${M.ANGKOR.site[1]} km.`, () => [['width', `${M.ANGKOR.moat} m`]]),
  enclosure: P(`The outer wall, ${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m, entered from the west.`, () => [['faces', 'west']]),
  galleries: P('Three galleries, each inside and above the last; the first carries the long reliefs.', () => [['galleries', '3']]),
  towers: P(`Five towers in a quincunx, the peaks of Mount Meru; the central one about ${M.ANGKOR.tower} m.`, () => [['towers', `${M.ANGKOR.towers}`], ['central', `about ${M.ANGKOR.tower} m`]]),
  // Jahangir
  jahangir: P('Jahangir on the hourglass throne, a halo of sun and crescent moon behind him.', () => [['size', `${M.JAH.h} × ${M.JAH.w} cm`]]),
  rulers: P('An Ottoman sultan and King James I of England, waiting below the shaikh.', () => [['figures', '2']]),
  shaikh: P('Shaikh Husain of the Chishti shrine at Ajmer, receiving the book.', () => [['order', 'Chishti']]),
  bichitr: P('Bichitr’s self-portrait at the bottom, holding a painting.', () => [['artist', 'Bichitr']]),
  putti: P('Four putti borrowed from European art: two flying above, two at the hourglass.', () => [['source', 'European prints']]),
  book: P('The book passing from emperor to shaikh: spiritual wisdom preferred to worldly power.', s => [['handed', `${Math.round(100 * M.bookU(M.U(s, 'jahangir')))}%`]]),
  // Taj Mahal
  water: P('The water channels that divide the garden in four, and the pool at its centre: the rivers of paradise.', () => [['plan', 'charbagh']]),
  charbagh: P('The charbagh: four quarters, each divided again in four.', () => [['quarters', '4']]),
  tomb: P(`The tomb: white marble with pietra dura inlay, about ${M.TAJ.h} m to the finial, at the garden’s north end.`, () => [['built', `${M.TAJ.from}–${M.TAJ.to}`]]),
  minarets: P('Four minarets at the corners of the terrace, leaning slightly outward.', () => [['minarets', '4']]),
  flank: P('The mosque to the west and the matching guest hall to the east.', () => [['plan', 'symmetric']]),
  visitor: P('A visitor entering from the south gate, the tomb ahead across the whole garden.', s => [['walked', `${Math.round(100 * M.tajWalk(M.U(s, 'taj')))}%`]]),
  // Ryoan-ji
  gravel: P(`Raked white gravel, about ${M.RYO.w} × ${M.RYO.d} m, raked into lines that ring each group of rocks.`, () => [['type', 'karesansui']]),
  earthwall: P('The low earthen wall, clay mixed with oil, stained as the oil seeps out.', () => [['sides', '2']]),
  veranda: P('The veranda of the abbot’s hall, from which the garden is seen, seated.', () => [['view', 'seated']]),
  rocks: P(`${M.RYO.rocks} rocks in five groups (${M.RYO.groups.join(', ')}), set in moss.`, s => [['in view', `${M.RYO.rocks - M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length} of ${M.RYO.rocks}`]]),
  sight: P('A seated viewer and the lines of sight: from any seat, at least one rock is hidden by another.', s => [['hidden', `${M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length}`]]),
};
