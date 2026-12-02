// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a flat work's camera: square on to its board, far enough back to frame it
const cp = (sc, w, h, o = {}) => ({ target: [ST[sc], 0.3 + h / 2, 0], az: 0, el: 6, dist: Math.max(w / 0.25, h / 0.33) + 1.5, ...o });
const topics = M.TOPICS.map(t => `<tr><td>${t.t}</td><td>${t.name}</td><td>${t.works.join(', ')}</td></tr>`).join('');

export const PAGES = [
  {
    kicker: 'Unit 3', title: 'Early Europe and Colonial Americas', sub: '200–1750 CE',
    body: `
      <p class="lede">Fifteen centuries of art from Europe and the Spanish Americas: catacombs dug outside Rome, the domes of Constantinople and Edirne, Gothic cathedrals, the painters of the Renaissance and the Baroque, and the hybrid arts of the Spanish viceroyalties in the Americas.</p>
      <p>Medieval art (in Europe, about 300–1400) served worship, whether Jewish, Christian or Islamic, the courts, and learning; it avoided naturalism, mixed images with text, and ranged widely in style. The arts of the fifteenth century turned to classical models, naturalism and formal training. In the sixteenth, the Protestant Reformation and the Catholic Counter-Reformation split the north, where religious images declined and landscape, still life, genre and portraiture flourished, from the south, where the Church and the courts used drama, color and spectacle. Exploration and colonization joined Europe to the Americas, and art there blended European, Indigenous, African and Asian sources.</p>
      <table class="data">
        <tr><th>topic</th><th></th><th>works</th></tr>
        ${topics}
      </table>
      <p>This is the largest unit, about ${M.UNIT.share} of the multiple-choice section. The figure runs the clock from 200 to 1750: each work rises, ${red('red')}, at the place it was made or stands when the clock reaches its date.</p>`,
    cam: { target: [ST.map - 1, 0, 2], az: 0, el: 62, dist: 96 }, lit: 'w75', look: {}, scene: 'map',
    fig: 'Fifty-one works, 200–1750',
  },

  // ---------------- 3.1 Cultural contexts ----------------
  {
    kicker: '3.1', title: 'Catacomb of Priscilla', sub: 'early Christian burial and painting under Rome', work: 48,
    body: `
      ${plate(48)}
      <p class="lede">Roman law put the dead outside the city walls. Along the Via Salaria, Christians, like others in Rome, dug galleries into the soft volcanic rock, <b>tufa</b>, and buried their dead in shelf-like niches, <b>loculi</b>, sealed with tiles or marble.</p>
      <p>Wealthier families had small rooms, <b>cubicula</b>, painted in <b>fresco</b>. The CED picks three images: the <b>Greek Chapel</b>, named for two Greek inscriptions; an <b>orant</b>, a woman with her arms raised in prayer; and the <b>Good Shepherd</b>, a young man carrying a sheep across his shoulders. The painters borrowed a pagan, Roman vocabulary (the shepherd was a familiar pastoral figure) and gave it Christian meaning: Christ caring for his flock, the soul in prayer, hope of salvation.</p>
      <p>The catacombs were places of burial and of memorial meals, not secret churches: early Christianity was a minority faith, and its first art is small, symbolic and funerary.</p>
      <p>The figure: galleries lined with loculi, and a lamp carried through to a ${red('cubiculum')} painted in fresco.</p>`,
    cam: { target: [ST.catacomb, 0.4, -0.6], az: -18, el: 50, dist: 30 }, lit: 'catacomb.cubiculum', look: {}, scene: 'catacomb',
    fig: 'Galleries, loculi, a cubiculum',
  },
  {
    kicker: '3.1', title: 'Chartres Cathedral', sub: 'Gothic: stone opened into light', work: 60,
    body: `
      ${plate(60)}
      <p class="lede">A fire in ${M.CHARTRES.fire} destroyed most of the earlier cathedral at Chartres; its west front with the <b>Royal Portal</b> (c. 1145–1155) and the crypt survived, and so did the cathedral’s great relic, a tunic said to be the Virgin’s. The new church went up fast, c. ${M.CHARTRES.fire}–${M.CHARTRES.done}.</p>
      <p>Gothic builders combined the <b>pointed arch</b>, the <b>rib vault</b> and the <b>flying buttress</b>. The vault, about ${M.CHARTRES.vault} m above the floor, pushes outward; half-arches outside the building carry that thrust down to heavy piers, so the walls between need not be thick. The nave rises in three stories, <b>arcade</b>, <b>triforium</b> and <b>clerestory</b>, and the openings are filled with <b>stained glass</b>, such as <i>Notre-Dame de la Belle Verrière</i>. On the Royal Portal, Old Testament kings and queens stand as <b>jamb figures</b>, column statues, beneath Christ in the tympanum.</p>
      <p>The light was understood as divine; the windows taught Bible stories, and guilds that paid for windows appear in them. Chartres became a model for the cathedrals that followed.</p>
      <p>The figure: a section through the nave. The vault’s ${blue('thrust')} pushes out; the ${red('flying buttresses')} push back.</p>`,
    cam: { target: [ST.chartres, 3, 0], az: 24, el: 16, dist: 42 }, lit: 'chartres.buttress', look: {}, scene: 'chartres',
    fig: 'Flying buttresses hold the vault',
  },
  {
    kicker: '3.1', title: 'Arena (Scrovegni) Chapel', sub: 'Giotto’s frescoes, and the Lamentation', work: 63,
    body: `
      ${plate(63)}
      <p class="lede">Enrico Scrovegni, a rich banker of Padua, built this chapel beside his palace on the site of the Roman arena; it was consecrated in ${M.ARENA.consecrated}. His father had been a notorious moneylender, and Dante put him in Hell among the usurers: the chapel was an act of piety and, many think, of atonement.</p>
      <p>Inside, a plain brick box under a <b>barrel vault</b> painted blue with gold stars. Giotto covered the walls in <b>buon fresco</b> (pigment in wet plaster, a day’s patch at a time) in ${M.ARENA.tiers} tiers of narrative: the lives of Joachim and Anna, of the Virgin, and of Christ to his Passion, with Virtues and Vices in grisaille below and the <b>Last Judgment</b> on the entrance wall, where Enrico offers a model of the chapel.</p>
      <p>In the <b>Lamentation</b>, mourners crowd round the dead Christ; two sit with their backs to us, solid and weighty. A rocky ridge runs diagonally down to Christ’s head, angels wail in the sky, and Saint John flings his arms back. Giotto gives figures mass, space and human emotion: a turn toward the naturalism of the Renaissance.</p>
      <p>The figure: the chapel cut open, its ${blue('vault')}, the tiers read in order, and the ${red('Lamentation')} with its sloping ridge.</p>`,
    cam: { target: [ST.arena + 2.4, 1.8, 0], az: 8, el: 16, dist: 31 }, lit: 'arena.lamentation', look: {}, scene: 'arena',
    fig: 'Three tiers, and the Lamentation',
  },
  {
    kicker: '3.1', title: 'Golden Haggadah', sub: 'a Passover book from Catalonia', work: 64,
    body: `
      ${plate(64)}
      <p class="lede">A <b>Haggadah</b> is the text read at the Passover <b>seder</b>, the meal that retells the Exodus from Egypt. This one, made in Catalonia, probably Barcelona, about 1320, opens with ${M.HAGGADAH.pages} full-page miniatures, each divided into ${M.HAGGADAH.cells} scenes on burnished, tooled gold.</p>
      <p>The CED’s pages show the <b>Plagues of Egypt</b>, <b>Scenes of Liberation</b> (among them Miriam and the women dancing with timbrels) and the <b>Preparation for Passover</b>, households cleaning and baking for the feast. The scenes read <b>right to left</b>, as Hebrew does. The figures are elegant and slender, with the swaying poses of French and Catalan Gothic painting.</p>
      <p>The book belonged to a Jewish family in Christian Spain, made for use at home: a sign of a wealthy, cultivated community that shared the visual language of its Christian neighbors. Within two centuries Spain’s Jews were expelled (1492).</p>
      <p>The figure: a page of four scenes, a ${red('frame')} stepping through them in reading order.</p>`,
    cam: cp('haggadah', 3.4, 4.2), lit: 'haggadah.order', look: {}, scene: 'haggadah',
    fig: 'Four scenes, read right to left',
  },
  {
    kicker: '3.1', title: 'Alhambra', sub: 'the palace-city of the Nasrids', work: 65,
    body: `
      ${plate(65)}
      <p class="lede">On a hill above Granada, the last Muslim dynasty in Spain, the <b>Nasrids</b>, built a palace-city; its name comes from the Arabic for “the red one.” Ferdinand and Isabella took Granada in ${M.LIONS.fell}.</p>
      <p>The CED shows the <b>Court of the Lions</b> and the <b>Hall of the Sisters</b>, built under Muhammad V. Around the court, ${M.LIONS.columns} slender marble columns carry arcades of carved stucco; at its center a basin rests on ${M.LIONS.lions} lions, and ${M.LIONS.channels} channels run water out toward the halls, a garden plan that recalls the four rivers of Paradise. In the Hall of the Sisters, a dome of <b>muqarnas</b> (thousands of small honeycomb cells) seems to dissolve into light, and poems are carved into the walls.</p>
      <p>The materials are humble, whitewashed adobe, wood, tile and stucco, made to look precious with paint and gilding: the effect, not the substance, mattered. Water, light, geometry and calligraphy work together; the figural lions are rare in a largely <b>aniconic</b> art.</p>
      <p>The figure: the court’s columns, the ${red('fountain')} of the lions, and water running out along the ${blue('four channels')}.</p>`,
    cam: { target: [ST.alhambra, 0.6, 0], az: 18, el: 46, dist: 26 }, lit: 'alhambra.fountain', look: {}, scene: 'alhambra',
    fig: 'Columns, lions, four channels',
  },
  {
    kicker: '3.1', title: 'Annunciation Triptych (Merode Altarpiece)', sub: 'the Annunciation in a Flemish home', work: 66,
    body: `
      ${plate(66)}
      <p class="lede">A small <b>triptych</b> (three hinged panels) for private prayer, painted in <b>oil</b> by the workshop of Robert Campin in Flanders.</p>
      <p>The center panel sets the <b>Annunciation</b> in a middle-class room. Gabriel arrives as Mary reads; on the table, lilies in a jug (her purity) and a candle just put out. Down rays of light from the window glides a tiny Christ child carrying a cross. On the left wing the donors kneel at the door; on the right, Joseph makes mousetraps, perhaps recalling Saint Augustine’s description of the cross as a mousetrap for the devil. Erwin Panofsky called this habit of hiding meaning in ordinary objects <b>disguised symbolism</b>.</p>
      <p>Oil, applied in thin translucent glazes, allowed the minute textures and soft light the Flemish painters prized. Commissioned by a merchant family, it shows the growing private devotion of the burgher class.</p>
      <p>The figure: the three panels, the wings closing and opening; ${red('red')} the rays and the child gliding down them, ${blue('blue')} the donors.</p>`,
    cam: cp('merode', 5.6, 2.6, { target: [ST.merode, 1.8, 0], el: 14, dist: 20 }), lit: 'merode.rays', look: {}, scene: 'merode',
    fig: 'Three panels, one ray of light',
  },
  {
    kicker: '3.1', title: 'Madonna and Child with Two Angels', sub: 'a human Madonna by a Carmelite friar', work: 71,
    body: `
      ${plate(71)}
      <p class="lede">Filippo Lippi was a Carmelite friar who left his convent life to live with Lucrezia Buti, a nun; she may be the model for this Mary. Painted in tempera on wood, about 1465.</p>
      <p>Mary sits turned toward the child, hands joined, before a window that opens on a landscape: a frame within the frame, the picture as a window, as Alberti wrote. Two angels hold up the child, and one grins out at us. The figures are earthly: fashionable headdress, pearls, a playful child, a believable space.</p>
      <p>The work belongs to private devotion in Medici Florence, where the sacred was made familiar and beautiful. Lippi taught Botticelli.</p>
      <p>The figure: the ${blue('window')} frame and its landscape, and the ${red('angel’s gaze')} reaching out of the picture to the viewer.</p>`,
    cam: cp('lippi', 2.8, 3.8, { az: 18 }), lit: 'lippi.gaze', look: {}, scene: 'lippi',
    fig: 'A window, and a look outward',
  },
  {
    kicker: '3.1', title: 'Birth of Venus', sub: 'a classical goddess for Medici Florence', work: 72,
    body: `
      ${plate(72)}
      <p class="lede">Venus arrives on a scallop shell, blown ashore by Zephyr and a female wind; a Hora, a goddess of the seasons, waits with a cloak. A large painting on canvas of a pagan nude, by Sandro Botticelli, c. 1484–1486.</p>
      <p>Her pose is the <b>Venus Pudica</b> (modest Venus) of ancient statues, weight on one leg, but her body is elongated and weightless, her outline drawn in flowing line; there is little modeling or depth. The painting was made for the Medici circle.</p>
      <p>Its meaning is debated. A common reading draws on the <b>Neoplatonism</b> of Marsilio Ficino and his circle: Venus as divine love and beauty, which lifts the soul toward God, so a classical myth could carry Christian ideas. Others read it more simply, as a celebration of love and marriage.</p>
      <p>The figure: the ${red('axis')} of her body, the hips and shoulders tilted against each other, and the ${blue('winds')}’ breath.</p>`,
    cam: cp('venus', 5.4, 3.4), lit: 'venus.venus', look: {}, scene: 'venus',
    fig: 'Venus Pudica, blown ashore',
  },
  {
    kicker: '3.1', title: 'Sistine Chapel ceiling and altar wall frescoes', sub: 'Michelangelo, from Creation to the Last Judgment', work: 75,
    body: `
      ${plate(75)}
      <p class="lede">The pope’s chapel in the Vatican. Pope Julius II had Michelangelo, who thought of himself as a sculptor, paint the ceiling in <b>fresco</b> (${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}); a generation later he painted the <b>Last Judgment</b> on the altar wall (${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}) for Paul III.</p>
      <p>Down the center of the ceiling run ${M.SISTINE.scenes} scenes from <b>Genesis</b>: the Creation, Adam and Eve, and Noah. Around them sit ${M.SISTINE.prophets} prophets and ${M.SISTINE.sibyls} sibyls, the seers of the Hebrew Bible and the classical world who were believed to foretell Christ, among them the <b>Delphic Sibyl</b>, with nude youths (ignudi) at the corners of the scenes. He painted from the entrance toward the altar; the early <b>Flood</b> is crowded with small figures, the later scenes have fewer, larger ones.</p>
      <p>In the Last Judgment, a muscular, beardless Christ raises the saved and casts down the damned; Saint Bartholomew holds his flayed skin, whose face is often read as Michelangelo’s self-portrait. Its nudity was attacked after the Council of Trent, and draperies were painted over some figures.</p>
      <p>The figure: the chapel with its ceiling flattened above it; the ${red('Genesis scenes')} light in the order painted, door to altar, between the ${blue('prophets and sibyls')}.</p>`,
    cam: { target: [ST.sistine + 1.5, 2.4, 0], az: 16, el: 42, dist: 40 }, lit: 'sistine.ceiling', look: {}, scene: 'sistine',
    fig: 'Nine scenes, door to altar',
  },
  {
    kicker: '3.1', title: 'Entombment of Christ', sub: 'Pontormo and Mannerism', work: 78,
    body: `
      ${plate(78)}
      <p class="lede">An altarpiece for the Capponi Chapel in Santa Felicita, Florence, painted by Jacopo da Pontormo, 1525–1528, when the balance of the High Renaissance was giving way to <b>Mannerism</b>.</p>
      <p>There is no cross, no tomb and almost no ground. Elongated figures in pale, acid pinks, blues and greens crowd the panel and seem to float, circling an empty center. Two youths hold up the body of Christ on a slant; Mary swoons; faces look out with anxious eyes. Pontormo seems to include himself at the right edge.</p>
      <p>Mannerism is artificial on purpose: instability, strained poses and strange color in place of clear space and calm. The emotional charge fits a chapel where viewers meditated on Christ’s death.</p>
      <p>The figure: figures ringing an ${blue('empty center')}, and the ${red('body of Christ')} held on a slant.</p>`,
    cam: cp('pontormo', 2.6, 4.2), lit: 'pontormo.christ', look: {}, scene: 'pontormo',
    fig: 'An empty center, no ground',
  },
  {
    kicker: '3.1', title: 'Allegory of Law and Grace', sub: 'the Reformation, in print', work: 79,
    body: `
      ${plate(79)}
      <p class="lede">A <b>woodcut</b> with <b>letterpress</b> text by Lucas Cranach the Elder, Martin Luther’s friend and the painter of the Reformation in Wittenberg.</p>
      <p>A tree divides the sheet: dead on one side, in leaf on the other. On the side of <b>Law</b>, Moses holds the tablets of the commandments while Death and the Devil drive a man toward Hell: no one can be saved by obeying the law. On the side of <b>Grace</b>, John the Baptist points the man to the crucified Christ, whose blood streams toward him: salvation comes by God’s grace, through faith. Bible verses in German are printed below.</p>
      <p>It is a Lutheran teaching image: printed in numbers, cheap, for ordinary readers in their own language. Prints spread Reformation ideas as no painting could.</p>
      <p>The figure: a woodblock pressing a sheet, ${blue('Law')} on one half, ${red('Grace')} on the other.</p>`,
    cam: { target: [ST.cranach, 0.8, 0.3], az: 0, el: 50, dist: 19 }, lit: 'cranach.print', look: {}, scene: 'cranach',
    fig: 'Law and Grace, printed',
  },
  {
    kicker: '3.1', title: 'Il Gesù', sub: 'the mother church of the Jesuits', work: 82,
    body: `
      ${plate(82)}
      <p class="lede">The Society of Jesus, approved in ${M.GESU.jesuits}, was the spearhead of the <b>Counter-Reformation</b>. Its church in Rome, paid for by Cardinal Alessandro Farnese, set a pattern copied across Europe and the Americas.</p>
      <p>Vignola’s plan (${M.GESU.plan}) is a <b>Latin cross</b> with one broad nave and no aisles: ${M.GESU.chapels} chapels open off each side, so a congregation can see the altar and hear the preacher. A dome lights the crossing. Della Porta’s <b>facade</b> has two stories joined by scrolls (volutes), a design imitated for two centuries.</p>
      <p>A century later Giovanni Battista Gaulli painted the nave ceiling, the <b>Triumph of the Name of Jesus</b> (${M.GESU.ceiling}): the monogram IHS blazes in light, the blessed rise toward it, and the damned tumble down over the frame, with painted and stucco figures spilling onto the vault. It is Baroque theater: the ceiling seems to open into heaven.</p>
      <p>The figure: the ${red('wide nave')}, the ${blue('side chapels')}, the dome, the facade, and figures spilling over the ceiling’s frame.</p>`,
    cam: { target: [ST.gesu, 1.4, 0.2], az: 28, el: 36, dist: 32 }, lit: 'gesu.nave', look: {}, scene: 'gesu',
    fig: 'One nave, chapels, a dome',
  },
  {
    kicker: '3.1', title: 'Hunters in the Snow', sub: 'a season, not a saint', work: 83,
    body: `
      ${plate(83)}
      <p class="lede">One of a series of paintings of the times of the year that Pieter Bruegel the Elder made for an Antwerp merchant, Niclaes Jongelinck, in 1565.</p>
      <p>Tired hunters and their dogs trudge home through the snow with a single fox. Bare trees mark a diagonal that carries the eye down from the hill into a valley where villagers skate on frozen ponds, toward jagged mountains. The high viewpoint, the muted greens and whites, and the crows in the trees set the mood of deep winter.</p>
      <p>This is <b>landscape</b> and <b>genre</b> (everyday life), the subjects that flourished in the north as religious commissions declined; a merchant hung it at home. The hard winter has been linked to the colder decades of the <b>Little Ice Age</b>.</p>
      <p>The figure: the ${red('hunters')} walking down the diagonal, the ${blue('skaters')} on the ponds below.</p>`,
    cam: cp('bruegel', 4.8, 3.5), lit: 'bruegel.hunters', look: {}, scene: 'bruegel',
    fig: 'A diagonal into the valley',
  },
  {
    kicker: '3.1', title: 'San Carlo alle Quattro Fontane', sub: 'Borromini’s small church, all in motion', work: 88,
    body: `
      ${plate(88)}
      <p class="lede">A small church and monastery for the Spanish Discalced Trinitarians, on a cramped corner of Rome where four fountains mark a crossroads; Francesco Borromini designed it.</p>
      <p>The plan is built from geometry: two <b>equilateral triangles</b> sharing a base generate an oval, and the walls undulate around it. Above, an <b>oval dome</b> is lined with coffers of crosses, octagons and hexagons that shrink toward the lantern, so the dome seems higher than it is. Inside, almost everything is white stucco: form and light, not color. The later <b>facade</b> waves concave, convex, concave, as if the wall itself were moving.</p>
      <p>Borromini’s complex, dynamic forms are the Baroque in architecture: classical elements bent into curves, space made to flow.</p>
      <p>The figure: the ${red('two triangles')} on the floor plan, the coffered dome lifting off, and the ${blue('waving facade')}.</p>`,
    cam: { target: [ST.sancarlo + 2.2, 1.6, 0], az: 18, el: 30, dist: 30 }, lit: 'sancarlo.plan', look: {}, scene: 'sancarlo',
    fig: 'Two triangles, an oval dome',
  },
  {
    kicker: '3.1', title: 'Ecstasy of Saint Teresa', sub: 'Bernini’s chapel as theater', work: 89,
    body: `
      ${plate(89)}
      <p class="lede">The Cornaro Chapel in Santa Maria della Vittoria, Rome, built for Cardinal Federico Cornaro by Gian Lorenzo Bernini.</p>
      <p>Saint Teresa of Ávila, a Spanish mystic canonized in 1622, wrote of an angel who pierced her heart with a golden arrow, leaving her on fire with the love of God. Bernini shows the moment in white marble: the saint swoons on a cloud, her drapery churning; a smiling angel holds the arrow. Gilt-bronze rays fall behind them, lit by a hidden window above. On the side walls, members of the Cornaro family sit in boxes like theater-goers, watching.</p>
      <p>Architecture, sculpture, painting and real light are fused, the <b>bel composto</b>. The aim is Counter-Reformation persuasion: to make the viewer feel a mystical experience.</p>
      <p>The figure: the saint and the angel, the ${red('light')} from the hidden window and its gilt rays, and the ${blue('Cornaro')} in their boxes.</p>`,
    cam: { target: [ST.teresa, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'teresa.light', look: {}, scene: 'teresa',
    fig: 'A hidden window, a stage',
  },
  {
    kicker: '3.1', title: 'Las Meninas', sub: 'who is looking, and at whom?', work: 91,
    body: `
      ${plate(91)}
      <p class="lede">A room in the royal palace in Madrid. The five-year-old Infanta Margarita Teresa stands among her maids of honor (meninas), two court dwarfs and a dog; Diego Velázquez stands at a huge canvas, brush raised, looking out.</p>
      <p>A mirror on the back wall reflects King Philip IV and Queen Mariana, standing where we stand: perhaps they are the subject he paints, perhaps they have just come in. A court official pauses in the bright doorway, where the room’s lines meet. Velázquez wears the cross of the Order of Santiago, granted in ${M.MENINAS.knight}, after the painting was made: it was added later.</p>
      <p>The painting is a puzzle about seeing and representation, and a claim for the dignity of painting, an intellectual art fit for a king’s company. It has drawn endless interpretation, Michel Foucault’s among them, and Picasso painted dozens of variations.</p>
      <p>The figure: the ${red('orthogonals')} to the doorway, and the ${blue('mirror')} and the king and queen it implies, where the viewer stands.</p>`,
    cam: { target: [ST.meninas, 2, 0.8], az: 32, el: 12, dist: 24 }, lit: 'meninas.mirror', look: {}, scene: 'meninas',
    fig: 'The mirror and the doorway',
  },
  {
    kicker: '3.1', title: 'Woman Holding a Balance', sub: 'Vermeer: stillness, light and judgment', work: 92,
    body: `
      ${plate(92)}
      <p class="lede">A woman stands at a table by a window in a Delft house, holding a small balance level. Its pans are empty. On the table lie pearls and gold; behind her hangs a painting of the <b>Last Judgment</b>.</p>
      <p>Johannes Vermeer builds the picture from soft light falling from the left, a still, balanced geometry and few objects. The woman and her balance sit at the center, beneath the judging Christ: weighing earthly treasure against the soul’s judgment, a call to temperance and to a balanced life. Some see her as pregnant, others as wearing the fashionable fur-trimmed jacket of the day.</p>
      <p>A Dutch <b>genre</b> scene carrying a moral, made for private collectors rather than for the Church. Vermeer had probably become a Catholic when he married, and some read the weighing as a Catholic, Jesuit-style examination of conscience.</p>
      <p>The figure: the ${red('balance')} settling level on the picture’s central vertical, under the ${blue('Last Judgment')}.</p>`,
    cam: cp('vermeer', 3, 3.4), lit: 'vermeer.balance', look: {}, scene: 'vermeer',
    fig: 'An empty balance, held level',
  },
  {
    kicker: '3.1', title: 'Fruit and Insects', sub: 'a still life by Rachel Ruysch', work: 96,
    body: `
      ${plate(96)}
      <p class="lede">Rachel Ruysch, the daughter of a famous Amsterdam anatomist and botanist, became one of the most successful still-life painters of her time and a court painter to the Elector Palatine in Düsseldorf.</p>
      <p>On a mossy forest floor lie grapes, peaches, a pomegranate split open, ears of wheat, with butterflies, ants and other insects crawling over them, painted with scientific precision against a dark ground.</p>
      <p>The <b>still life</b> flourished in the Protestant north. It displays wealth and the study of nature, and it can be read as <b>vanitas</b>: ripe fruit about to rot, insects that feed on it, life passing. The wheat and grapes may also recall the bread and wine of the Eucharist.</p>
      <p>The figure: fruit on a ledge, ${red('insects')} crawling over it and a butterfly circling.</p>`,
    cam: { target: [ST.ruysch, 1.4, 0], az: 0, el: 16, dist: 20 }, lit: 'ruysch.insects', look: {}, scene: 'ruysch',
    fig: 'Ripe fruit, crawling insects',
  },

  // ---------------- 3.2 Interactions within and across cultures ----------------
  {
    kicker: '3.2', title: 'Santa Sabina', sub: 'the early Christian basilica', work: 49,
    body: `
      ${plate(49)}
      <p class="lede">Built on the Aventine Hill in Rome about 422–432, after Christianity had become the empire’s official religion. The church adapted a Roman civic building, the <b>basilica</b>, rather than a pagan temple.</p>
      <p>The plan is longitudinal: a tall <b>nave</b> flanked by lower <b>side aisles</b>, leading to an <b>apse</b> where the altar stands. ${M.SABINA.columns} fluted Corinthian columns, reused from older buildings (<b>spolia</b>), carry arcades; above them the nave walls are pierced by <b>clerestory</b> windows; a timber roof covers it. Outside, plain brick; inside, light, marble and once mosaic, a contrast between the humble exterior and the radiant interior. Its carved cypress-wood doors include one of the earliest surviving images of the Crucifixion.</p>
      <p>The axis leads the congregation from the door to the altar, the way a Roman basilica led to the magistrate’s seat: imperial architecture turned to Christian worship.</p>
      <p>The figure: the basilica with its roof lifted; the ${red('nave walls and clerestory light')} above the colonnades.</p>`,
    cam: { target: [ST.sabina, 2.2, 0.5], az: 34, el: 26, dist: 36 }, lit: 'sabina.nave', look: {}, scene: 'sabina',
    fig: 'Nave, aisles, clerestory',
  },
  {
    kicker: '3.2', title: 'Vienna Genesis', sub: 'Rebecca at the well, Jacob and the angel', work: 50,
    body: `
      ${plate(50)}
      <p class="lede">One of the oldest surviving illustrated Bibles: pages of vellum dyed <b>purple</b>, the imperial color, with the Greek text of Genesis in silver ink above and paintings below.</p>
      <p>In <b>Rebecca and Eliezer at the Well</b> (Genesis 24), Rebecca leaves the city, walks down a colonnaded road to a spring, personified as a reclining nymph in the classical manner, and gives water to Eliezer and his camels, showing herself the right bride for Isaac. In <b>Jacob Wrestling the Angel</b> (Genesis 32), Jacob crosses a bridge, wrestles the angel and receives his blessing. Both use <b>continuous narrative</b>: the same figure appears more than once in one picture.</p>
      <p>Classical conventions (the nymph, the colonnade) serve a Christian book; the costly materials tell of a wealthy, perhaps imperial, patron in the Byzantine east.</p>
      <p>The figure: text above, picture below, and ${red('Rebecca')} moving along her path past the places she appears; ${blue('blue')} the nymph of the spring.</p>`,
    cam: cp('genesis', 4, 3.6), lit: 'genesis.rebecca', look: {}, scene: 'genesis',
    fig: 'One figure, several moments',
  },
  {
    kicker: '3.2', title: 'Hagia Sophia', sub: 'a dome over a square', work: 52,
    body: `
      ${plate(52)}
      <p class="lede">Justinian rebuilt the church of Holy Wisdom in Constantinople in five years, ${M.HAGIA.built}, after riots burned its predecessor. His designers, Anthemius of Tralles and Isidorus of Miletus, were mathematicians as much as builders.</p>
      <p>The problem: to set a round dome on a square. The answer is the <b>pendentive</b>, four curved triangles that rise from the corners of the square to a circle. The dome, about ${M.HAGIA.d} m across and some ${M.HAGIA.h} m above the floor, sits on a ring of ${M.HAGIA.windows} windows, so it seems to float on light; the historian Procopius wrote that it seemed hung from heaven. <b>Half-domes</b> east and west stretch the central plan into a long nave. The first dome fell in ${M.HAGIA.fell}; the rebuilt one was finished in ${M.HAGIA.rebuilt}.</p>
      <p>After the Ottoman conquest in ${M.HAGIA.mosque} it became a mosque: minarets were added, and later great calligraphic roundels. It was made a museum in ${M.HAGIA.museum} and a mosque again in ${M.HAGIA.again}. Ottoman architects, Sinan above all, studied it for a century.</p>
      <p>The figure builds it: piers and arches, the ${red('pendentives')}, the dome on its windows, and the ${blue('minarets')} added later.</p>`,
    cam: { target: [ST.hagia, 3.6, 0], az: 30, el: 22, dist: 44 }, lit: 'hagia.pendentives', look: {}, scene: 'hagia',
    fig: 'Square to circle: pendentives',
  },
  {
    kicker: '3.2', title: 'Great Mosque of Córdoba', sub: 'a forest of columns under double arches', work: 56,
    body: `
      ${plate(56)}
      <p class="lede">Abd al-Rahman I, a prince of the Umayyad dynasty who escaped when the Abbasids overthrew his family in Damascus, made Córdoba his capital and began its Great Mosque in ${M.CORDOBA.begun}, on the site of a Visigothic church.</p>
      <p>The prayer hall is <b>hypostyle</b>: a grid of columns, many of them reused from Roman and Visigothic buildings. To gain height from short columns, the builders stacked two tiers of arches, <b>horseshoe arches</b> below and round arches above, their <b>voussoirs</b> alternating red brick and white stone. Later rulers enlarged the hall several times; al-Hakam II added a domed area and a <b>mihrab</b> (the niche in the <b>qibla</b> wall, which shows the direction of prayer) glittering with mosaics by craftsmen from Byzantium. ${M.CORDOBA.columns} columns stand today.</p>
      <p>After Córdoba fell to Castile in ${M.CORDOBA.cathedral} the mosque became a cathedral, and in the sixteenth century a Renaissance church was built into its center. The work mixes Roman, Visigothic, Syrian and Byzantine sources: the CED’s cultural interaction in one building.</p>
      <p>The figure: the hall extended stage by stage, its ${red('double arches')}, and the ${blue('mihrab')} in the qibla wall.</p>`,
    cam: { target: [ST.cordoba, 1.2, -3], az: 32, el: 26, dist: 36 }, lit: 'cordoba.arches', look: {}, scene: 'cordoba',
    fig: 'Double arches, stage by stage',
  },
  {
    kicker: '3.2', title: 'David (Donatello)', sub: 'the first free-standing bronze nude since antiquity', work: 69,
    body: `
      ${plate(69)}
      <p class="lede">A boy in a shepherd’s hat wreathed with laurel, nude but for his boots, rests a foot on the severed head of Goliath. Bronze, ${M.DAVID.cm} cm tall, cast by the <b>lost-wax</b> process.</p>
      <p>It was the first life-size free-standing nude bronze since antiquity. Donatello revived classical <b>contrapposto</b>: the weight on one leg, the hips tilted one way and the shoulders the other, the body relaxed and alive. Yet the soft, adolescent body and the sensuous surface are not like any ancient athlete.</p>
      <p>It stood in the courtyard of the Medici palace. David, the small hero who defeats a giant, was a civic symbol of Florence against more powerful enemies; in a Medici courtyard it also spoke for the family. Its sensuality has led to other readings too.</p>
      <p>The figure: the pose on a turntable, the ${red('lines of hips and shoulders')} tilted against each other, ${blue('Goliath’s head')} underfoot.</p>`,
    cam: { target: [ST.david, 1.4, 0], az: 12, el: 8, dist: 11 }, lit: 'david.david', look: {}, scene: 'david',
    fig: 'Contrapposto in bronze',
  },
  {
    kicker: '3.2', title: 'Palazzo Rucellai', sub: 'the ancient orders on a merchant’s house', work: 70,
    body: `
      ${plate(70)}
      <p class="lede">Leon Battista Alberti, humanist and theorist of architecture, designed the facade of this palace for Giovanni Rucellai, a rich Florentine merchant.</p>
      <p>Alberti laid a grid of <b>pilasters</b> and entablatures over three stories of smooth stone with incised joints. The orders are stacked as on the Roman <b>Colosseum</b>: plain <b>Tuscan</b> below, a capital of Alberti’s own design in the middle, <b>Corinthian</b> at the top. Paired arched windows sit in each bay, a heavy cornice crowns the block, and the frieze carries the family’s emblem, a ship’s sail.</p>
      <p>A private house in the language of imperial Rome: the classical revival made visible on a Florentine street, and a merchant presented as a civilized, virtuous citizen.</p>
      <p>The figure: the facade rising story by story, its ${red('pilasters')} changing order as they go up, beside the ${blue('Colosseum’s stacked arcades')}.</p>`,
    cam: { target: [ST.rucellai + 0.8, 2.9, 0], az: 12, el: 8, dist: 36 }, lit: 'rucellai.orders', look: {}, scene: 'rucellai',
    fig: 'Three stories of orders',
  },
  {
    kicker: '3.2', title: 'Adam and Eve (Dürer)', sub: 'Italian ideals, Northern precision', work: 74,
    body: `
      ${plate(74)}
      <p class="lede">An <b>engraving</b> of 1504 by Albrecht Dürer of Nuremberg, who had been to Italy and would go again.</p>
      <p>Adam and Eve stand in <b>contrapposto</b> before a dark forest, their bodies built on ideal proportions Dürer had studied from ancient statues and Italian theory. Around them, with Northern precision of line, are animals that stand for the four <b>humors</b> of medieval medicine: the cat (choleric), rabbit (sanguine), elk (melancholic) and ox (phlegmatic), held in balance until the Fall. A tablet hanging from a branch carries his Latin signature and the date.</p>
      <p>The engraving joins the classical ideal of the Italian Renaissance to the fine detail of the North. As a print it traveled widely and made Dürer famous across Europe.</p>
      <p>The figure: two figures in contrapposto, ${red('proportion lines')} across them, and the ${blue('four humors')} at their feet.</p>`,
    cam: { target: [ST.durer, 1.9, 0], az: 0, el: 8, dist: 20 }, lit: 'durer.grid', look: {}, scene: 'durer',
    fig: 'Ideal bodies, measured',
  },
  {
    kicker: '3.2', title: 'Mosque of Selim II', sub: 'Sinan’s masterwork', work: 84,
    body: `
      ${plate(84)}
      <p class="lede">Sinan, chief architect of the Ottoman Empire, built this mosque at Edirne for Sultan Selim II, 1568–1575, and called it his masterwork.</p>
      <p>Its dome, ${M.SELIM.d} m across, rests on ${M.SELIM.piers} piers set in an octagon, so the space beneath is one open, unified hall, lit by windows in every wall. Sinan matched Hagia Sophia’s dome in size, but where Hagia Sophia is a long nave hidden behind screens, the Selimiye is centralized and clear. ${M.SELIM.minarets} slender <b>minarets</b>, about ${M.SELIM.mh} m tall, stand at the corners of the prayer hall. Beneath the center of the dome stands the platform from which the muezzin chants; colorful Iznik tiles line the walls around the mihrab.</p>
      <p>The mosque stood within a complex of schools and shops: a statement of the sultan’s piety and power, and of an Ottoman architecture that had absorbed Byzantium and moved beyond it.</p>
      <p>The figure: the octagon of piers, the ${red('dome')} lifting off and settling, the ${blue('muezzin’s platform')}, and the minarets at true scale.</p>`,
    cam: { target: [ST.selim, 5, 2.5], az: 26, el: 18, dist: 60 }, lit: 'selim.dome', look: {}, scene: 'selim',
    fig: 'One dome on eight piers',
  },
  {
    kicker: '3.2', title: 'Angel with Arquebus, Asiel Timor Dei', sub: 'an Andean angel in a courtier’s dress', work: 90,
    body: `
      ${plate(90)}
      <p class="lede">From a series of angels painted for the church of Calamarca, near La Paz in today’s Bolivia, by an artist known only as the Master of Calamarca.</p>
      <p>The angel wears the lace, embroidered coat and plumed hat of a Spanish nobleman and handles an <b>arquebus</b>, a matchlock gun; the inscription names him Asiel Timor Dei, “fear of God.” The poses come from printed European military drill manuals. Angels with names from apocryphal texts were discouraged in Europe but popular in the Andes.</p>
      <p>Armed angels made a heavenly army in the dress of colonial power. Scholars also connect them to Andean reverence for celestial beings, so that the images could speak to Indigenous viewers: a hybrid art of the Spanish viceroyalties, European in source, Andean in use.</p>
      <p>The figure: the angel going through the drill, the ${red('arquebus')} in his hands, beside the ${blue('engraved source')} of the pose.</p>`,
    cam: { target: [ST.angel - 0.6, 1.7, 0], az: 10, el: 8, dist: 14 }, lit: 'angel.arquebus', look: {}, scene: 'angel',
    fig: 'An angel at drill',
  },

  // ---------------- 3.3 Materials, processes and techniques ----------------
  {
    kicker: '3.3', title: 'San Vitale', sub: 'an octagon in Ravenna, and its mosaics', work: 51,
    body: `
      ${plate(51)}
      <p class="lede">Ravenna became the center of Byzantine rule in Italy after Justinian’s armies took it in 540. San Vitale, begun under Bishop Ecclesius and consecrated in 547, is a <b>central-plan</b> church.</p>
      <p>An octagonal domed core is wrapped by an ambulatory with a gallery above; the entrance porch, the <b>narthex</b>, is set at an angle. Light enters the core high up, and every surface glows with marble veneer and <b>mosaic</b>: small cubes of colored glass and gold (tesserae), set at slight angles so they catch the light.</p>
      <p>In the apse, two mosaic panels face each other. <b>Justinian</b>, with clergy and soldiers, carries the bread of the Eucharist; <b>Theodora</b>, with her court, carries the wine, and the Magi bearing gifts are embroidered on her hem. Figures are frontal, weightless and flat against gold: power and holiness, not naturalism. The emperor and empress, who never visited Ravenna, are present at the liturgy forever.</p>
      <p>The figure: the octagon cut open, its dome lifting, the ${red('two mosaic panels')} facing across the apse, the ${blue('narthex')} askew.</p>`,
    cam: { target: [ST.vitale, 1.8, -1], az: 160, el: 38, dist: 38 }, lit: 'vitale.mosaics', look: {}, scene: 'vitale',
    fig: 'An octagon, two mosaics',
  },
  {
    kicker: '3.3', title: 'Merovingian looped fibulae', sub: 'portable gold of the migration period', work: 53,
    body: `
      ${plate(53)}
      <p class="lede">A pair of brooches, made by the Franks of the Merovingian kingdom in the sixth century and found in a grave.</p>
      <p>A <b>fibula</b> is a safety-pin brooch that fastened a garment; such pairs were worn by women. These are silver gilt, worked in fine wire (<b>filigree</b>), and inlaid with <b>garnets</b> set in cells (<b>cloisonné</b>). Loops ring the semicircular head; the far ends take the form of stylized eagle heads, and small fish appear on the bodies.</p>
      <p>Small, precious and portable, they suit people on the move: art as wealth to wear and to be buried with, in an abstract animal style unlike the naturalism of Rome. The CED puts them among the migratory traditions that shaped early medieval art.</p>
      <p>The figure: the pair turning, the ${red('garnets')} in their cells.</p>`,
    cam: { target: [ST.fibulae, 0.3, 0.2], az: 0, el: 48, dist: 13 }, lit: 'fibulae.garnets', look: {}, scene: 'fibulae',
    fig: 'Garnets in gold cells',
  },
  {
    kicker: '3.3', title: 'Lindisfarne Gospels', sub: 'a carpet of interlace', work: 55,
    body: `
      ${plate(55)}
      <p class="lede">A Gospel book, ${M.LINDIS.leaves} leaves of vellum, made at the monastery on Lindisfarne (Holy Island) off the coast of Northumbria; a later note names its maker as Eadfrith, bishop of Lindisfarne. In the tenth century a priest, Aldred, added a translation between the lines in Old English.</p>
      <p>The CED shows three pages. The <b>cross-carpet page</b> of Saint Matthew lays a cross over a dense field of <b>interlace</b>: ribbons, birds and dogs knotted over and under each other, so like a woven carpet. The <b>Saint Luke portrait</b> follows Mediterranean models of an evangelist writing, with his symbol, the calf. The <b>incipit</b> page swells the first letters of Luke’s Gospel into ornament, set off by thousands of tiny red dots.</p>
      <p>This is <b>Hiberno-Saxon</b> art: Irish and Anglo-Saxon metalwork patterns, with Mediterranean book design, in the service of Christian scripture. Making it took years and the skins of many calves: a gift to God.</p>
      <p>The figure: the carpet page, the ${red('cross')} over the ${blue('interlace')}, a bead following one ribbon.</p>`,
    cam: cp('lindisfarne', 3, 4.2), lit: 'lindisfarne.cross', look: {}, scene: 'lindisfarne',
    fig: 'A cross over interlace',
  },
  {
    kicker: '3.3', title: 'Pyxis of al-Mughira', sub: 'a carved ivory box for a caliph’s son', work: 57,
    body: `
      ${plate(57)}
      <p class="lede">A round box with a domed lid, carved from elephant ivory in the caliphal workshops of Córdoba in 968 for al-Mughira, a young son of the late caliph Abd al-Rahman III. Such boxes held perfumes or jewels.</p>
      <p>An inscription in Arabic script runs round the lid, wishing blessings on al-Mughira. Four <b>eight-lobed medallions</b> frame scenes of court life, a seated ruler with a lute player, lions attacking bulls, men taking eggs from a falcons’ nest, among vines and animals. Ivory, from Africa, was a luxury material.</p>
      <p>Some scholars read political meaning in the scenes, a hint at al-Mughira’s claim to the throne; he was killed in 976. The pyxis shows the figural art of an Islamic court, made for private, elite use.</p>
      <p>The figure: the pyxis turning, its ${red('medallions')}, and the ${blue('inscription')} round the lid as it lifts.</p>`,
    cam: { target: [ST.pyxis, 1.3, 0], az: 0, el: 16, dist: 10 }, lit: 'pyxis.medallions', look: {}, scene: 'pyxis',
    fig: 'Four lobed medallions',
  },
  {
    kicker: '3.3', title: 'Bayeux Tapestry', sub: 'the Norman conquest, embroidered', work: 59,
    body: `
      ${plate(59)}
      <p class="lede">Not a tapestry at all: an <b>embroidery</b>, colored wool stitched onto linen, about ${M.BAYEUX.m} m long and only ${M.BAYEUX.cm} cm high. It tells the story of the Norman conquest of England in ${M.BAYEUX.year}.</p>
      <p>The story runs like a strip cartoon from Harold’s visit to Normandy and his oath to William to the Battle of Hastings, with Latin captions. In the <b>First Meal</b>, the Normans feast after landing, and Bishop Odo blesses the food; in the <b>Cavalry Attack</b>, Norman knights charge English foot soldiers. Upper and lower borders carry animals and fables, and in the battle the dead.</p>
      <p>It was probably commissioned by Odo, bishop of Bayeux and William’s half-brother, and made in England, perhaps for his cathedral. It is propaganda for the Norman side, a long continuous narrative to be read walking along it, and a rich record of armor, ships and daily life.</p>
      <p>The figure: the strip passing by, its ${blue('borders')} and three ${red('scenes')}.</p>`,
    cam: { target: [ST.bayeux, 1.5, 0], az: 0, el: 6, dist: 24 }, lit: 'bayeux.scenes', look: {}, scene: 'bayeux',
    fig: 'A long strip, scene by scene',
  },
  {
    kicker: '3.3', title: 'Pazzi Chapel', sub: 'Brunelleschi’s geometry in grey and white', work: 67,
    body: `
      ${plate(67)}
      <p class="lede">A chapter house, the monks’ meeting room, beside the church of Santa Croce in Florence, paid for by the Pazzi family and designed by Filippo Brunelleschi.</p>
      <p>The hall is a rectangle: a square center covered by a ribbed dome on <b>pendentives</b>, with a short barrel-vaulted arm either side and a small domed space for the altar. Grey <b>pietra serena</b> stone marks the pilasters, arches and moldings against white plaster, so the geometry reads like a drawing. Glazed terra cotta roundels from Luca della Robbia’s workshop show the Apostles, and four more in the pendentives (their authorship debated) the Evangelists.</p>
      <p>Proportion, symmetry and classical detail make this a manifesto of early Renaissance architecture. The Pazzi’s plot against the Medici in 1478 brought the family down.</p>
      <p>The figure: the hall cut open, the ${red('dome')} lifting off its pendentives, the dark pietra serena, the ${blue('roundels')}.</p>`,
    cam: { target: [ST.pazzi, 2.4, 0], az: 16, el: 34, dist: 30 }, lit: 'pazzi.dome', look: {}, scene: 'pazzi',
    fig: 'A dome over a square',
  },
  {
    kicker: '3.3', title: 'School of Athens', sub: 'philosophy in one-point perspective', work: 76,
    body: `
      ${plate(76)}
      <p class="lede">A <b>fresco</b> by Raphael in the Stanza della Segnatura, a room in the papal apartments painted for Julius II, 1509–1511. Across from it, the <b>Disputa</b> shows theology; here is philosophy.</p>
      <p>Under coffered vaults like Bramante’s plans for the new Saint Peter’s, the philosophers of antiquity gather. At the center, <b>Plato</b> points up, to the world of ideas; <b>Aristotle</b> holds his hand flat over the earth, toward the observed world. The <b>vanishing point</b> of the <b>one-point perspective</b> lies between them. Raphael gave some figures the faces of his contemporaries: Plato is often said to be Leonardo, Heraclitus Michelangelo, and Raphael includes himself at the right.</p>
      <p>Balance, clarity and the harmony of pagan learning with Christian faith: the High Renaissance ideal.</p>
      <p>The figure: the ${red('orthogonals')} drawn in to the vanishing point, and the ${blue('two gestures')}.</p>`,
    cam: cp('athens', 5.4, 3.6), lit: 'athens.vp', look: {}, scene: 'athens',
    fig: 'Every line to the center',
  },
  {
    kicker: '3.3', title: 'Venus of Urbino', sub: 'Titian’s reclining nude', work: 80,
    body: `
      ${plate(80)}
      <p class="lede">Painted in oil on canvas in Venice by Titian, about 1538, for Guidobaldo della Rovere, later Duke of Urbino.</p>
      <p>A nude woman reclines on white sheets, looking straight at the viewer, roses in her hand. A little dog sleeps at her feet; behind, a dark curtain splits the picture from a room where maids search a <b>cassone</b>, a marriage chest. The pose follows Giorgione’s <i>Sleeping Venus</i>, but Titian’s Venus is awake and aware.</p>
      <p>Titian built the body from layered color and glazes, the Venetian <b>colorito</b> against Florentine <b>disegno</b>. Read as a celebration of marriage (the chest, the faithful dog) or as an erotic picture for a private room, it set the type of the reclining nude down to Manet’s <i>Olympia</i>.</p>
      <p>The figure: the long ${red('diagonal')} of her body and her gaze out at us; ${blue('blue')} the maids at the chest.</p>`,
    cam: cp('urbino', 5, 3.6, { az: 14 }), lit: 'urbino.pose', look: {}, scene: 'urbino',
    fig: 'A diagonal, a direct gaze',
  },
  {
    kicker: '3.3', title: 'Calling of Saint Matthew', sub: 'Caravaggio’s light', work: 85,
    body: `
      ${plate(85)}
      <p class="lede">One of three paintings of Saint Matthew for the Contarelli Chapel in San Luigi dei Francesi, Rome, by Caravaggio.</p>
      <p>The tax collector Matthew sits counting money with companions in modern dress. Christ, half hidden behind Peter at the right, points; Matthew points to himself, or to the young man beside him, which is debated. A sharp beam of light falls from the upper right, the direction of the chapel’s real window, across the dark room. Christ’s hand recalls Adam’s on the Sistine ceiling, reversed.</p>
      <p>This is <b>tenebrism</b>: strong contrasts of light and dark, figures modeled from life, a sacred event in an ordinary tavern. It fit the Counter-Reformation’s call for images that ordinary people would feel.</p>
      <p>The figure: the ${red('beam of light')} crossing the dark wall, with ${blue('Christ’s pointing hand')} beneath it.</p>`,
    cam: cp('matthew', 4.4, 4.2), lit: 'matthew.light', look: {}, scene: 'matthew',
    fig: 'A beam across the dark',
  },
  {
    kicker: '3.3', title: 'Self-Portrait with Saskia', sub: 'Rembrandt’s etching', work: 87,
    body: `
      ${plate(87)}
      <p class="lede">Rembrandt van Rijn married Saskia van Uylenburgh in 1634. Two years later he showed himself drawing at a table, in a feathered beret, with Saskia behind him.</p>
      <p>In an <b>etching</b>, a copper plate is coated with an acid-resistant ground; the artist draws through it with a needle, freely as with a pen; then the plate goes into acid, which bites lines only where the needle exposed the copper. The plate is inked, wiped and printed on damp paper, and the image comes out reversed. Etching gave Rembrandt quick, sketchy lines and rich darks.</p>
      <p>Prints reached a market of collectors in the Dutch Republic, and self-portraits were in demand. Rembrandt presents himself as an artist at work and a husband: an intimate, informal image.</p>
      <p>The figure: the needle drawing ${red('lines')} through the ground, the ${blue('acid bath')}, and the print, reversed.</p>`,
    cam: { target: [ST.rembrandt, 0.5, 0.2], az: 0, el: 46, dist: 20 }, lit: 'rembrandt.lines', look: {}, scene: 'rembrandt',
    fig: 'Needle, acid, print',
  },
  {
    kicker: '3.3', title: 'Screen with the Siege of Belgrade and hunting scene', sub: 'a Mexican biombo', work: 94,
    body: `
      ${plate(94)}
      <p class="lede">A folding screen made in Mexico City around 1700 by the circle of the González family, Mexican specialists in pictures inlaid with shell.</p>
      <p>The form is Asian: the <b>biombo</b>, from the Japanese <i>byōbu</i>, reached New Spain through the Manila galleon trade and Japanese embassies. The technique, <b>enconchado</b>, sets pieces of mother-of-pearl into the painted surface, so the picture shimmers. The front shows the <b>Siege of Belgrade</b> of 1688, a Habsburg victory over the Ottomans; the back shows a peaceful <b>hunt</b> of the colonial elite.</p>
      <p>It was probably made for a viceroy: a European war, an Asian object and a Mexican technique in one work. War was shown on one side for public display, leisure on the other for the private rooms behind.</p>
      <p>The figure: the screen folding and turning, the ${red('battle')} on the front, the ${blue('hunt')} on the back.</p>`,
    cam: { target: [ST.biombo, 1.8, 0], az: 16, el: 12, dist: 18 }, lit: 'biombo.screen', look: {}, scene: 'biombo',
    fig: 'Battle front, hunt behind',
  },

  // ---------------- 3.4 Purpose and audience ----------------
  {
    kicker: '3.4', title: 'Virgin (Theotokos) and Child between Saints Theodore and George', sub: 'an icon from Mount Sinai', work: 54,
    body: `
      ${plate(54)}
      <p class="lede">An <b>icon</b>, a holy image for veneration, painted in <b>encaustic</b> (pigment in hot wax) on wood and kept at the Monastery of Saint Catherine at Mount Sinai.</p>
      <p>Mary, the <b>Theotokos</b> (God-bearer), sits enthroned with the Christ child, between two soldier saints, Theodore and George. Behind her, two angels look up to the hand of God; the saints look straight out at us; Mary looks aside. The figures stand in a shallow space, in a rough hierarchy of realism: the angels most ethereal, the saints most solid.</p>
      <p>Icons were believed to make the holy present; the faithful prayed before them. In the <b>Iconoclastic Controversy</b> of the eighth and ninth centuries, Byzantine emperors had such images destroyed. This one survived because Sinai lay outside the empire’s control.</p>
      <p>The figure: the ${red('angels’ gaze')} up to God’s hand, the saints’ gaze out, and ${blue('Mary’s')} aside.</p>`,
    cam: cp('theotokos', 2.8, 3.9, { az: 16 }), lit: 'theotokos.gazes', look: {}, scene: 'theotokos',
    fig: 'Three directions of looking',
  },
  {
    kicker: '3.4', title: 'Church of Sainte-Foy', sub: 'a pilgrimage church and its relic', work: 58,
    body: `
      ${plate(58)}
      <p class="lede">Conques, in southern France, lay on a pilgrimage route to Santiago de Compostela. Its fortune was a relic: the remains of Sainte Foy (Saint Faith), a girl martyred in late Roman times, stolen by a monk of Conques from a church in Agen in the ninth century.</p>
      <p>The <b>Romanesque</b> church has a <b>pilgrimage plan</b>: a barrel-vaulted nave with side aisles and galleries, a transept, and an <b>ambulatory</b> round the apse with <b>radiating chapels</b>, so crowds could circle the relics without disturbing the monks’ services. Over the west door, the <b>tympanum</b> of the <b>Last Judgment</b> warns pilgrims as they enter: Christ in the center, the saved on his right, the damned on his left.</p>
      <p>The <b>reliquary</b> of Sainte Foy is a seated figure of gold and silver over a wooden core, studded with gems and cameos given by pilgrims; its head may be reused from a late Roman statue. It was believed to work miracles.</p>
      <p>The figure: the plan, the ${red('pilgrims’ path')} up an aisle, round the ambulatory and back, and the ${blue('reliquary')} at the center.</p>`,
    cam: { target: [ST.conques, 0.4, 0.5], az: 0, el: 58, dist: 25 }, lit: 'conques.path', look: {}, scene: 'conques',
    fig: 'Round the ambulatory',
  },
  {
    kicker: '3.4', title: 'Bibles moralisées', sub: 'a royal Bible, with its lessons', work: 61,
    body: `
      ${plate(61)}
      <p class="lede">Moralized Bibles were made in Paris for the French royal family. Each page pairs a scene from the Bible with a second scene giving its moral or theological meaning, in stacked <b>roundels</b> beside short texts, on gold.</p>
      <p>The CED shows two pages from separate manuscripts. On the <b>dedication page</b>, Blanche of Castile, queen and regent, sits enthroned beside her young son, King Louis IX; below, a cleric instructs a scribe or illuminator working on a page laid out in roundels. The other page shows <b>scenes from the Apocalypse</b>. The roundels look like the stained-glass windows of Gothic churches.</p>
      <p>A costly, learned book made to teach a young king Christian kingship, under a powerful woman’s patronage.</p>
      <p>The figure: the dedication page beside a page of eight roundels, each ${red('Bible scene')} paired with its ${blue('moral')}, pair by pair.</p>`,
    cam: cp('bible', 7, 4.2), lit: 'bible.bible', look: {}, scene: 'bible',
    fig: 'Each scene with its lesson',
  },
  {
    kicker: '3.4', title: 'Röttgen Pietà', sub: 'an image made to be felt', work: 62,
    body: `
      ${plate(62)}
      <p class="lede">A <b>Pietà</b> (Mary mourning the dead Christ on her lap) carved in wood and painted, about ${M.ROTTGEN.cm} cm high, made in Germany in the early fourteenth century.</p>
      <p>Christ is small, stiff and emaciated, his ribs showing, his wounds swollen into clusters of blood; Mary’s face is twisted with grief. The scene is not in the Gospels: it was imagined for devotion.</p>
      <p>Such an <b>Andachtsbild</b> (devotional image) served private prayer, often in convents, where it invited the viewer to share Mary’s suffering. Its expressive distortion is deliberate: the point is emotion, not beauty, in an age of mystics who sought to feel Christ’s suffering.</p>
      <p>The figure: Mary seated, ${red('the body of Christ')} across her lap, on a turntable.</p>`,
    cam: { target: [ST.rottgen, 1.3, 0], az: 0, el: 10, dist: 11 }, lit: 'rottgen.christ', look: {}, scene: 'rottgen',
    fig: 'Grief, carved in wood',
  },
  {
    kicker: '3.4', title: 'Last Supper', sub: 'Leonardo’s refectory wall', work: 73,
    body: `
      ${plate(73)}
      <p class="lede">Painted for the refectory, the dining hall, of the monastery of Santa Maria delle Grazie in Milan, under the patronage of Duke Ludovico Sforza. The friars ate beneath it.</p>
      <p>Leonardo shows the moment Christ says that one of the apostles will betray him. The apostles recoil in ${M.SUPPER.groups} groups of ${M.SUPPER.per}; Judas, in shadow, clutches his purse. Christ sits calm at the center, a stable triangle framed by a window. Every <b>orthogonal</b> of the room meets at his head: the <b>vanishing point</b>.</p>
      <p>Leonardo painted with tempera and oil on dry plaster instead of true fresco, to work slowly; the paint soon began to flake. A restoration of ${M.SUPPER.restored} removed centuries of overpainting. About ${M.SUPPER.h} × ${M.SUPPER.w} cm.</p>
      <p>The figure: the ${red('orthogonals')} meeting at Christ’s head, and the ${blue('four groups')} recoiling.</p>`,
    cam: cp('supper', 6, 3.1, { target: [ST.supper, 1.9, 0] }), lit: 'supper.vp', look: {}, scene: 'supper',
    fig: 'Every line to Christ',
  },
  {
    kicker: '3.4', title: 'Isenheim Altarpiece', sub: 'an altarpiece for the sick', work: 77,
    body: `
      ${plate(77)}
      <p class="lede">Painted by Matthias Grünewald for the hospital of the Antonite monks at Isenheim, who cared for victims of Saint Anthony’s Fire, a disease (ergotism) that caused burning pain, gangrene and sores.</p>
      <p>The altarpiece has wings that open in stages. <b>Closed</b>, it shows the <b>Crucifixion</b>: Christ’s body twisted and covered in sores, like the patients’, with Mary, Saint John, Mary Magdalene and John the Baptist. The <b>first opening</b> shows the Annunciation, a concert of angels and the Nativity, and the Resurrection. The <b>second</b> reveals a carved shrine of Saint Anthony with Saints Augustine and Jerome.</p>
      <p>The patients saw a Christ who suffered as they did, and the promise of healing and resurrection: an image tailored to its audience.</p>
      <p>The figure: the ${red('closed')} Crucifixion opening to the ${blue('first opening')}, then to the carved shrine.</p>`,
    cam: { target: [ST.isenheim, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'isenheim.closed', look: {}, scene: 'isenheim',
    fig: 'Wings that open in stages',
  },
  {
    kicker: '3.4', title: 'Henri IV Receives the Portrait of Marie de’ Medici', sub: 'Rubens, painting a queen’s case', work: 86,
    body: `
      ${plate(86)}
      <p class="lede">From a cycle of paintings of her life that Marie de’ Medici, queen mother of France, commissioned from Peter Paul Rubens for her Luxembourg Palace in Paris.</p>
      <p>King Henri IV, in armor, gazes at her portrait, held up by Cupid and Hymen, the god of marriage; France stands at his side, and above, Jupiter and Juno look on. A political marriage becomes love at first sight, blessed by the gods.</p>
      <p>Marie was widowed when Henri was assassinated in 1610, ruled as regent, and quarreled with her son Louis XIII. The cycle is <b>propaganda</b>: allegory and myth argue her legitimacy. Rubens’ energetic brushwork, rich color and swirling diagonals are the Baroque at full scale.</p>
      <p>The figure: Henri’s ${red('gaze')} held by the portrait, and the ${blue('gods')} above.</p>`,
    cam: cp('rubens', 3, 4.4), lit: 'rubens.portrait', look: {}, scene: 'rubens',
    fig: 'A king, a portrait, the gods',
  },
  {
    kicker: '3.4', title: 'The Palace at Versailles', sub: 'the court of the Sun King', work: 93,
    body: `
      ${plate(93)}
      <p class="lede">Louis XIV turned his father’s hunting lodge into one of the largest palaces in Europe and moved the court there in ${M.MIRRORS.court}. Louis Le Vau and then Jules Hardouin-Mansart were the architects, Charles Le Brun designed the interiors and André Le Nôtre the gardens.</p>
      <p>Everything lies on one axis: from the town, through the courtyards to the king’s bedroom at the center, out across the gardens to the cross-shaped Grand Canal and the setting sun. The <b>Hall of Mirrors</b> (${M.MIRRORS.built}), about ${M.MIRRORS.m} m long, sets ${M.MIRRORS.arches} windows opposite ${M.MIRRORS.arches} arches of ${M.MIRRORS.mirrors} mirrors, at a time when mirrors were a costly luxury; Le Brun’s ceiling celebrates the king’s reign. The gardens impose geometry on nature.</p>
      <p>Versailles is <b>absolutism</b> made visible: the nobility kept at court under the king’s eye, Apollo and the sun as his emblem. It was copied across Europe.</p>
      <p>The figure: the palace on its ${red('axis')}, the sun traveling along it from the town to the ${blue('Grand Canal')}.</p>`,
    cam: { target: [ST.versailles - 6, 0.5, 0], az: 0, el: 52, dist: 76 }, lit: 'versailles.axis', look: {}, scene: 'versailles',
    fig: 'Everything on one axis',
  },
  {
    kicker: '3.4', title: 'The Virgin of Guadalupe', sub: 'a Mexican image of Mary', work: 95,
    body: `
      ${plate(95)}
      <p class="lede">A copy, in oil and inlaid mother-of-pearl (<b>enconchado</b>), of the Virgin of Guadalupe, the image venerated in her basilica at Tepeyac, outside Mexico City.</p>
      <p>According to tradition, in 1531 the Virgin appeared to an Indigenous convert, Juan Diego, on the hill of Tepeyac and asked for a church; when the bishop wanted proof, roses fell from Juan Diego’s cloak, which bore her image. Here she stands in a <b>mandorla</b> of rays on a crescent moon held by an angel, with the apparitions in the four corners.</p>
      <p>Tepeyac had been a sacred site before the conquest, and the image joined Indigenous and Spanish devotion. By the seventeenth century, Guadalupe was a symbol of Mexican-born (criollo) identity; she became the patron of Mexico.</p>
      <p>The figure: the ${red('mandorla')} and its rays, and the ${blue('apparitions')} lighting in the corners.</p>`,
    cam: cp('guadalupe', 3, 4.2), lit: 'guadalupe.mandorla', look: {}, scene: 'guadalupe',
    fig: 'A mandorla and four scenes',
  },
  {
    kicker: '3.4', title: 'Spaniard and Indian Produce a Mestizo', sub: 'a casta painting', work: 97,
    body: `
      ${plate(97)}
      <p class="lede">From an early series of <b>casta paintings</b>, attributed to Juan Rodríguez Juárez of Mexico City. Each canvas shows a family: a father and mother of different origins and their child, with an inscription naming the child’s category.</p>
      <p>Here a Spanish father in European dress and an Indigenous mother in an embroidered huipil look to their child, a <b>mestizo</b>, held by a young servant. The family is idealized: well dressed, calm, affectionate.</p>
      <p>Casta paintings reflect the <b>sistema de castas</b>, a colonial idea of ranking people by ancestry, and were often made for Spanish and European viewers curious about New Spain. They present mixture as orderly and, often, Spanish descent at the top: a way of seeing that helped shape modern ideas of race.</p>
      <p>The figure: the ${red('family’s triangle')}, and the ${blue('label')} naming the mixture.</p>`,
    cam: cp('casta', 3.4, 2.8), lit: 'casta.family', look: {}, scene: 'casta',
    fig: 'A family, and its label',
  },
  {
    kicker: '3.4', title: 'The Tête à Tête, from Marriage à la Mode', sub: 'Hogarth’s satire in six scenes', work: 98,
    body: `
      ${plate(98)}
      <p class="lede">The second of ${M.HOGARTH.series} paintings by William Hogarth telling the story of an arranged marriage between the son of a poor, proud earl and the daughter of a rich merchant: his title for her money.</p>
      <p>The morning after a night of cards, the young husband slumps in a chair, a woman’s cap in his pocket sniffed by the dog; his wife stretches, looking elsewhere. A steward leaves with a sheaf of unpaid bills, hand raised in despair. An overturned chair, a broken sword and the clutter of the room tell the rest.</p>
      <p>Hogarth had the series engraved and sold the prints from ${M.HOGARTH.prints}, reaching a wide middle-class public. It is moral satire, a modern story told in pictures to be read detail by detail.</p>
      <p>The figure: the series scene by scene, then the second one forward, the couple’s ${red('gazes')} turned away from each other and the ${blue('steward')}.</p>`,
    cam: { target: [ST.hogarth, 2.2, 0], az: 0, el: 10, dist: 26 }, lit: 'hogarth.tete', look: {}, scene: 'hogarth',
    fig: 'Six scenes, the second',
  },

  // ---------------- 3.5 Theories and interpretations ----------------
  {
    kicker: '3.5', title: 'The Arnolfini Portrait', sub: 'a painting that keeps changing its meaning', work: 68,
    body: `
      ${plate(68)}
      <p class="lede">An Italian merchant living in Bruges, Giovanni Arnolfini, and his wife, in a room painted in <b>oil</b> by Jan van Eyck; above the mirror he wrote “Johannes de eyck fuit hic 1434” (“Jan van Eyck was here 1434”).</p>
      <p>Every surface is precise: fur, brass, oranges on the sill (an expensive import), a little dog. A convex mirror reflects the couple from behind and two figures in the doorway, one perhaps the painter. The perspective is built by eye: the lines meet at several points, not one.</p>
      <p>Interpretations have changed. Erwin Panofsky read it in 1934 as a record of a marriage, with van Eyck as witness and the objects as disguised symbols (the single candle, the dog for fidelity). Later scholars argued it shows a betrothal, or a display of wealth and status; one proposes a memorial, since an earlier wife of Arnolfini had died. The evidence (documents about the sitters, the painting’s technique) keeps reopening the question.</p>
      <p>The figure: the ${red('orthogonals')} meeting at several points, and the ${blue('mirror')} showing two witnesses where the viewer stands.</p>`,
    cam: { target: [ST.arnolfini, 1.8, 0.4], az: 30, el: 12, dist: 20 }, lit: 'arnolfini.perspective', look: {}, scene: 'arnolfini',
    fig: 'A mirror, two witnesses',
  },
  {
    kicker: '3.5', title: 'Frontispiece of the Codex Mendoza', sub: 'Tenochtitlan’s founding, for a Spanish king', work: 81,
    body: `
      ${plate(81)}
      <p class="lede">The Codex Mendoza was made in Mexico City about 1541–1542, under the viceroy Antonio de Mendoza, to explain the Mexica (Aztec) empire to the Spanish king. Indigenous painters made the images; a Spanish commentary was added.</p>
      <p>The first page shows the founding of <b>Tenochtitlan</b> in ${M.MENDOZA.founded}: an eagle on a nopal cactus growing from a rock, the sign the god Huitzilopochtli had promised. Waterways divide the city into four parts; ${M.MENDOZA.founders} founders, led by Tenoch, sit among the reeds. Below, the first conquests. A border of ${M.MENDOZA.years} year signs counts Tenoch’s rule.</p>
      <p>It is a colonial document, made under Spanish rule for a Spanish reader, in an Indigenous pictorial language. Its ship was taken by French privateers, and it ended up in England, in Oxford’s Bodleian Library. Scholars read it both as a record of Mexica history and as a work shaped by the conquest that commissioned it. The eagle on the cactus is on Mexico’s flag today.</p>
      <p>The figure: the eagle on the cactus, the ${blue('canals')}, and the ${red('year signs')} counted round the border.</p>`,
    cam: cp('mendoza', 3, 4.2), lit: 'mendoza.years', look: {}, scene: 'mendoza',
    fig: 'An eagle, a cactus, the years',
  },
];

// a whole work's plate: its caption and its date and medium
const W = n => work(n);
const wp = n => ({ text: `${W(n).title}. ${[W(n).artist, W(n).place, W(n).culture].filter(Boolean).join('. ')}. ${W(n).date}. ${W(n).medium}.`, facts: () => [['date', W(n).date], ['medium', W(n).medium]] });
const sceneWork = Object.fromEntries(PAGES.filter(p => p.work).map(p => [p.scene, p.work]));
// a part's plate: one sentence, and the work's date as its fact
const P = (key, text, facts) => [key, { text, facts: facts || (() => [['date', W(sceneWork[key.split('.')[0]]).date]]) }];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, wp(+n)])),
  ...Object.fromEntries([
    P('catacomb.galleries', 'Galleries dug in soft volcanic tufa, outside Rome’s walls; the dead lay in loculi, shelf niches sealed with tile or marble.'),
    P('catacomb.cubiculum', 'A cubiculum: a small family burial room, its walls painted in fresco (the orant, the Good Shepherd).'),
    P('chartres.nave', `The nave: arcade, triforium and clerestory under a pointed rib vault about ${M.CHARTRES.vault} m high.`, () => [['vault', `about ${M.CHARTRES.vault} m`], ['rebuilt', `${M.CHARTRES.fire}–${M.CHARTRES.done}`]]),
    P('chartres.aisles', 'The side aisles: lower vaulted spaces whose outer walls are opened into stained glass.'),
    P('chartres.buttress', 'Flying buttresses: half-arches outside the walls that carry the vault’s outward thrust to heavy piers, so the walls can be thin and full of glass.'),
    P('arena.chapel', `The Arena Chapel: a plain brick box built for Enrico Scrovegni, consecrated ${M.ARENA.consecrated}.`),
    P('arena.vault', 'The barrel vault, painted deep blue and scattered with gold stars: a heaven over the narrative.'),
    P('arena.tiers', `${M.ARENA.tiers} tiers of fresco: Joachim and Anna, the Virgin, Christ’s life and Passion; Virtues and Vices in grisaille below.`),
    P('arena.lamentation', 'Lamentation: mourners round the dead Christ, a rocky ridge sloping to his head, angels grieving in the sky.'),
    P('haggadah.haggadah', `A full-page miniature in ${M.HAGGADAH.cells} scenes on burnished, tooled gold leaf.`, () => [['miniatures', `${M.HAGGADAH.pages} full pages`], ['date', W(64).date]]),
    P('haggadah.order', 'The reading order: right to left, top row then bottom, as Hebrew is read.'),
    P('alhambra.court', `The Court of the Lions: ${M.LIONS.columns} slender marble columns carrying arcades of carved stucco.`, () => [['columns', `${M.LIONS.columns}`]]),
    P('alhambra.fountain', `The fountain: a basin on ${M.LIONS.lions} marble lions at the center of the court.`, () => [['lions', `${M.LIONS.lions}`]]),
    P('alhambra.channels', `${M.LIONS.channels} channels carry water from the fountain to the halls: the four rivers of Paradise.`),
    P('merode.center', 'The center panel: the Annunciation in a Flemish middle-class room, lilies on the table, a candle just put out.'),
    P('merode.rays', 'Rays of light from the window, and on them a tiny Christ child carrying a cross.'),
    P('merode.wings', 'The wings: the donors kneeling at the door (left), Joseph making mousetraps in his workshop (right).'),
    ['lippi.lippi', wp(71)],
    P('lippi.window', 'The window: a frame within the frame, opening on a distant landscape.'),
    P('lippi.gaze', 'An angel grins out of the picture at the viewer, drawing us in.'),
    ['venus.panel', wp(72)],
    P('venus.venus', 'Venus Pudica: the modest pose of an ancient statue type, the body elongated, hips and shoulders tilted.'),
    P('venus.winds', 'Zephyr and a female wind blow Venus ashore, roses falling around them.'),
    P('sistine.chapel', 'The pope’s chapel, built for Sixtus IV; its side walls painted by earlier masters.'),
    P('sistine.judgment', `The Last Judgment on the altar wall, ${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}, for Paul III.`, () => [['painted', `${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}`]]),
    P('sistine.ceiling', `${M.SISTINE.scenes} scenes from Genesis down the center of the ceiling, painted ${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}, from the door toward the altar.`, s => { const u = M.U(s, 'sistine'), k = Math.min(8, Math.floor(9 * Math.max(0, (u - 0.05) / 0.72))); return [['painting', M.GENESIS9[8 - k]]]; }),
    P('sistine.seers', `${M.SISTINE.prophets} prophets and ${M.SISTINE.sibyls} sibyls along the edges, among them the Delphic Sibyl.`),
    ['pontormo.pontormo', wp(78)],
    P('pontormo.christ', 'The dead Christ, held up on a slant by two youths: no cross, no tomb.'),
    P('pontormo.void', 'The empty center: the figures ring a space where the eye expects a subject.'),
    P('cranach.print', 'The print: Law on one side of the tree, Grace on the other, German Bible verses below in letterpress.'),
    P('cranach.block', 'The woodblock: the lines left standing in relief, the rest cut away; inked and pressed, it prints many copies.'),
    P('gesu.nave', 'One wide nave without aisles: everyone sees the altar and hears the preacher.'),
    P('gesu.walls', `The Latin-cross plan by Vignola, ${M.GESU.plan}: nave, short transept, apse.`),
    P('gesu.chapels', `Side chapels in place of aisles, ${M.GESU.chapels} a side.`),
    P('gesu.dome', 'The dome over the crossing, lighting the altar.'),
    P('gesu.facade', 'Della Porta’s facade: two stories joined by scrolls, a model for Counter-Reformation churches.'),
    P('gesu.ceiling', `Gaulli’s Triumph of the Name of Jesus, ${M.GESU.ceiling}: painted and stucco figures spill over the frame.`),
    ['bruegel.bruegel', wp(83)],
    P('bruegel.hunters', 'The hunters and their dogs, trudging home with a single fox, down the diagonal into the valley.'),
    P('bruegel.skaters', 'Skaters on the frozen ponds: the village’s winter life below.'),
    P('sancarlo.plan', 'The plan: two equilateral triangles sharing a base generate the oval.'),
    P('sancarlo.dome', 'The oval dome, its coffers of crosses, octagons and hexagons shrinking toward the lantern.'),
    P('sancarlo.facade', 'The facade: concave, convex, concave, the wall itself in motion.'),
    P('teresa.teresa', 'Saint Teresa swooning on a cloud, the smiling angel holding a golden arrow: white marble.'),
    P('teresa.light', 'Light from a hidden window above, echoed by gilt-bronze rays.'),
    P('teresa.cornaro', 'The Cornaro family in theater boxes on the side walls, watching.'),
    ['meninas.meninas', wp(91)],
    P('meninas.vp', 'The room’s orthogonals meet at the bright doorway.'),
    P('meninas.mirror', 'The mirror reflects King Philip IV and Queen Mariana, who must stand where the viewer stands.'),
    ['vermeer.vermeer', wp(92)],
    P('vermeer.judgment', 'The Last Judgment on the wall behind her: Christ weighing souls.'),
    P('vermeer.balance', 'The balance: empty, held level, on the central vertical below the judging Christ.'),
    P('ruysch.fruit', 'Fruit and grain on a forest floor: ripe, about to decay.'),
    P('ruysch.insects', 'Insects and a butterfly painted with a naturalist’s precision; time passing.'),
    P('sabina.colonnade', `${M.SABINA.columns} fluted Corinthian columns reused from older buildings (spolia).`, () => [['columns', `${M.SABINA.columns}`]]),
    P('sabina.nave', 'The nave walls and clerestory windows, lighting the nave from above.'),
    P('sabina.aisles', 'The side aisles, lower than the nave, plain brick outside.'),
    P('sabina.apse', 'The apse at the end of the axis, where the altar stands.'),
    P('sabina.roof', 'A timber truss roof over the nave.'),
    P('genesis.page', 'A page of purple vellum: Greek text in silver above, the painting below.'),
    P('genesis.nymph', 'A reclining nymph personifies the spring: a classical convention in a Christian book.'),
    P('genesis.rebecca', 'Continuous narrative: Rebecca appears more than once in one picture as she moves along her path.'),
    P('hagia.arches', 'Four piers and four great arches: a square, the base the dome must cover.'),
    P('hagia.pendentives', 'Pendentives: four curved triangles of one sphere that turn the square into the circle the dome sits on.'),
    P('hagia.dome', `The dome, about ${M.HAGIA.d} m across, on a ring of ${M.HAGIA.windows} windows; rebuilt after it fell in ${M.HAGIA.fell}.`, () => [['diameter', `about ${M.HAGIA.d} m`], ['windows', `${M.HAGIA.windows}`]]),
    P('hagia.halfdomes', 'Half-domes east and west, stretching the domed square into a long nave.'),
    P('hagia.minarets', `Minarets added after the Ottoman conquest of ${M.HAGIA.mosque}, when the church became a mosque.`),
    P('cordoba.arches', 'Two tiers of arches, horseshoe below and round above, voussoirs alternating red brick and white stone.'),
    P('cordoba.columns', `A grid of columns, many reused from Roman and Visigothic buildings; ${M.CORDOBA.columns} stand today.`, () => [['columns', `${M.CORDOBA.columns}`], ['begun', `${M.CORDOBA.begun}`]]),
    P('cordoba.court', 'The Court of the Oranges: a walled court planted with trees, for washing before prayer.'),
    P('cordoba.mihrab', 'The mihrab: the niche in the qibla wall, added under al-Hakam II with Byzantine mosaics.'),
    P('david.david', `Donatello’s David in contrapposto: hips and shoulders tilted against each other. Bronze, ${M.DAVID.cm} cm.`, () => [['height', `${M.DAVID.cm} cm`], ['date', W(69).date]]),
    P('david.goliath', 'Goliath’s severed head under David’s foot, a wing of his helmet brushing David’s leg.'),
    P('rucellai.facade', 'The facade: smooth stone with incised joints, paired arched windows, a heavy cornice.'),
    P('rucellai.orders', 'Pilasters stacked by order, Tuscan below, Alberti’s own capital in the middle, Corinthian at the top, as on the Colosseum.'),
    P('rucellai.colosseum', 'The Colosseum’s stacked arcades, the ancient model for Alberti’s facade.'),
    P('durer.figures', 'Adam and Eve in contrapposto, their bodies built on ideal proportions.'),
    P('durer.grid', 'Proportion lines: the body laid out by ratios Dürer studied from ancient and Italian sources.'),
    P('durer.humours', 'Cat, rabbit, elk and ox: the four humors, in balance until the Fall.'),
    P('selim.piers', `${M.SELIM.piers} piers in an octagon carry the dome; the space below opens in every direction.`),
    P('selim.dome', `The dome, ${M.SELIM.d} m across: Sinan’s answer to Hagia Sophia.`, () => [['diameter', `${M.SELIM.d} m`]]),
    P('selim.platform', 'The muezzin’s platform beneath the center of the dome.'),
    P('selim.court', 'The courtyard: porticoes of small domes round a fountain for ablutions.'),
    P('selim.minarets', `${M.SELIM.minarets} slender minarets, about ${M.SELIM.mh} m tall, each with three balconies.`, () => [['height', `about ${M.SELIM.mh} m`]]),
    P('angel.source', 'Printed European drill manuals supplied the poses.'),
    P('angel.angel', 'Asiel Timor Dei, “fear of God”: an angel dressed as a Spanish nobleman.'),
    P('angel.arquebus', 'The arquebus, a matchlock gun: heaven’s soldiers armed like the king’s.'),
    P('vitale.ambulatory', 'The ambulatory and gallery wrapping the octagonal core.'),
    P('vitale.core', 'The core: eight piers carrying a dome on a drum, lit from above.'),
    P('vitale.mosaics', 'Justinian with bread and Theodora with wine: mosaics facing across the apse.'),
    P('vitale.narthex', 'The narthex, the entrance porch, set at an angle to the church’s axis.'),
    P('fibulae.fibulae', 'A pair of looped fibulae: silver gilt and filigree, worn to fasten a garment.'),
    P('fibulae.garnets', 'Garnets set in cells: cloisonné.'),
    P('lindisfarne.interlace', 'Interlace: ribbons, birds and dogs knotted over and under each other.'),
    P('lindisfarne.cross', 'The cross laid over the carpet of interlace.', () => [['leaves', `${M.LINDIS.leaves}`], ['date', W(55).date]]),
    ['pyxis.pyxis', wp(57)],
    P('pyxis.inscription', 'Arabic script round the lid, blessing al-Mughira.'),
    P('pyxis.medallions', 'Four eight-lobed medallions of court scenes, lions and falconers.'),
    P('bayeux.strip', `Wool embroidered on linen, about ${M.BAYEUX.m} m long and ${M.BAYEUX.cm} cm high.`, () => [['length', `${M.BAYEUX.m} m`], ['height', `${M.BAYEUX.cm} cm`]]),
    P('bayeux.borders', 'The borders: animals and fables, and in the battle, the dead.'),
    P('bayeux.scenes', 'Scenes from the conquest, among them the First Meal and the Cavalry Attack.'),
    P('pazzi.hall', 'The hall: a square center under the dome, barrel-vaulted arms either side.'),
    P('pazzi.pilasters', 'Grey pietra serena marking the geometry against white plaster.'),
    P('pazzi.roundels', 'Glazed terra cotta roundels by Luca della Robbia.'),
    P('pazzi.dome', 'The ribbed dome on pendentives over the square.'),
    ['athens.athens', wp(76)],
    P('athens.vp', 'One-point perspective: every orthogonal meets between Plato and Aristotle.'),
    P('athens.gestures', 'Plato points up to the ideal; Aristotle holds his hand flat over the world.'),
    ['urbino.urbino', wp(80)],
    P('urbino.room', 'Two maids at a cassone, a marriage chest, in the room beyond.'),
    P('urbino.pose', 'The long diagonal of the reclining body; her gaze straight at the viewer.'),
    ['matthew.matthew', wp(85)],
    P('matthew.christ', 'Christ, half hidden behind Peter, pointing; his hand recalls Adam’s on the Sistine ceiling.'),
    P('matthew.light', 'A beam of light from the upper right, the direction of the chapel’s window: tenebrism.'),
    P('rembrandt.plate', 'A copper plate coated with an acid-resistant ground.'),
    P('rembrandt.lines', 'Lines drawn with a needle through the ground, freely as with a pen.'),
    P('rembrandt.acid', 'The acid bath bites the copper only where the needle exposed it.'),
    P('rembrandt.print', 'The print: inked, wiped, pressed onto damp paper, the image reversed.'),
    P('biombo.screen', 'A biombo: the Siege of Belgrade on the front, a hunt on the back, inlaid with mother-of-pearl.'),
    ['theotokos.icon', wp(54)],
    P('theotokos.gazes', 'The angels look up to the hand of God.'),
    P('theotokos.mary', 'Mary looks aside, neither at the child nor at us.'),
    P('conques.church', 'The pilgrimage plan: aisles, transept and an ambulatory round the apse.'),
    P('conques.chapels', 'Radiating chapels off the ambulatory, each with an altar.'),
    P('conques.reliquary', 'The reliquary of Sainte Foy: gold and silver over a wooden core, studded with gems.'),
    P('conques.path', 'The pilgrims’ path: up an aisle, round the ambulatory, down the other aisle.'),
    P('bible.dedication', 'The dedication page: Blanche of Castile and the young Louis IX enthroned above, a cleric and a scribe at work on the book below.'),
    P('bible.page', 'A page of a Bible moralisée: roundels on gold with short texts beside them.'),
    P('bible.bible', 'The upper roundel of each pair: a scene from the Bible.'),
    P('bible.moral', 'The lower roundel: the scene’s moral or theological lesson.'),
    P('rottgen.mary', 'Mary, seated, her face twisted with grief.'),
    P('rottgen.christ', `The dead Christ, shrunken and stiff, wounds swollen with blood. Painted wood, about ${M.ROTTGEN.cm} cm.`, () => [['height', `about ${M.ROTTGEN.cm} cm`]]),
    ['supper.supper', wp(73)],
    P('supper.groups', `The apostles in ${M.SUPPER.groups} groups of ${M.SUPPER.per}, recoiling at the news of betrayal.`),
    P('supper.vp', 'Every orthogonal meets at Christ’s head: the vanishing point.', () => [['size', `about ${M.SUPPER.h} × ${M.SUPPER.w} cm`]]),
    P('isenheim.shrine', 'The carved shrine: Saint Anthony between Saints Augustine and Jerome.'),
    P('isenheim.first', 'The first opening: Annunciation, angels’ concert and Nativity, Resurrection.'),
    P('isenheim.closed', 'Closed: the Crucifixion, Christ’s body covered in sores like the patients’.'),
    ['rubens.rubens', wp(86)],
    P('rubens.gods', 'Jupiter and Juno above, blessing the match.'),
    P('rubens.portrait', 'The portrait of Marie de’ Medici, held up by Cupid and Hymen.'),
    P('versailles.palace', `The palace, its Hall of Mirrors (${M.MIRRORS.built}) about ${M.MIRRORS.m} m long.`, () => [['arches', `${M.MIRRORS.arches}`], ['mirrors', `${M.MIRRORS.mirrors}`]]),
    P('versailles.canal', 'The Grand Canal, a cross of water at the end of the axis.'),
    P('versailles.axis', 'One axis from the town through the king’s bedroom to the gardens and the setting sun.'),
    ['guadalupe.guadalupe', wp(95)],
    P('guadalupe.mandorla', 'A mandorla of rays round the Virgin.'),
    P('guadalupe.scenes', 'The apparitions to Juan Diego in the corners.'),
    ['casta.casta', wp(97)],
    P('casta.label', 'The inscription naming the parents and the child’s category.'),
    P('casta.family', 'Father, mother and child: an idealized family.'),
    P('hogarth.series', `A series of ${M.HOGARTH.series} paintings, engraved and sold as prints from ${M.HOGARTH.prints}.`),
    P('hogarth.tete', 'The morning after: husband and wife each looking elsewhere.'),
    P('hogarth.steward', 'The steward leaving with unpaid bills, hand raised in despair.'),
    ['arnolfini.arnolfini', wp(68)],
    P('arnolfini.perspective', 'Perspective by eye: the lines meet at several points.'),
    P('arnolfini.mirror', 'A convex mirror reflecting two figures in the doorway, where the viewer stands.'),
    P('mendoza.page', `The founding of Tenochtitlan, ${M.MENDOZA.founded}: an eagle on a cactus.`),
    P('mendoza.canals', 'Waterways dividing the city into four parts.'),
    P('mendoza.years', `A border of ${M.MENDOZA.years} year signs.`, s => [['counted', `${M.mendozaYears(M.U(s, 'mendoza'))} of ${M.MENDOZA.years}`]]),
  ]),
};
