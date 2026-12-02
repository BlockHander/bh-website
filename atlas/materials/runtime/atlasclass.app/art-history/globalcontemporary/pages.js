// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = n => n.toLocaleString('en-US');
const V = M.VVM, G = M.GATES, P = M.PAIK, S = M.SEEDS, B = M.BOOK;

export const PAGES = [
  {
    kicker: 'Unit 10', title: 'Global Contemporary', sub: '1980 CE to Present',
    body: `
      <p class="lede">The last unit is the art of the present: ${M.UNIT.works} works made since about 1980, by artists born on five continents, in every medium from ink on paper to television sets, porcelain seeds and a crack in a museum floor.</p>
      <p>The CED’s point is that contemporary art is now a <b>global</b> field. The end of colonial empires, the fall of Communism in Eastern Europe, the rise of China and the internet have made a picture of the world that is interconnected rather than centred on Europe, and artists from Africa, Asia, Oceania and the First Nations now get as much attention as those of Europe and the Americas. Much of this art answers earlier art or a tradition (a quilt, a kente cloth, a Rococo painting, Chinese printing), so it cannot be read without knowing what it answers.</p>
      <p>The figure runs the clock from ${M.MAP.from} to ${M.MAP.to}: each work rises at its artist’s birthplace in its year, ${red('red')} for artists born in Africa, Asia, Oceania, Latin America and the Caribbean or First Nations, ${blue('blue')} for Europe, the United States and Canada.</p>
      <table class="data">
        <tr><th>topic</th><th></th><th>works</th></tr>
        <tr><td>10.1</td><td>Materials, processes and techniques</td><td>226, 228, 232, 238, 246</td></tr>
        <tr><td>10.2</td><td>Purpose and audience</td><td>225, 227, 229, 231, 234, 240, 241, 243, 248, 249, 250</td></tr>
        <tr><td>10.3</td><td>Interactions within and across cultures</td><td>230, 233, 235, 236, 237, 242, 244, 245, 247</td></tr>
        <tr><td>10.4</td><td>Theories and interpretations</td><td>224, 239</td></tr>
      </table>
      <p>Unit 10 is about ${M.UNIT.share} of the multiple-choice section, and its works turn up often in the essays, which ask you to connect what a work looks like, and where it came from, to what it means.</p>`,
    cam: { target: [ST.map - 0.5, 0, 0], az: 0, el: 72, dist: 108 }, lit: 'w250', look: {}, scene: 'map',
    fig: 'Twenty-seven works, five continents',
  },
  {
    kicker: '10.1', title: 'Horn Players', sub: 'Basquiat paints two jazz heroes, and words',
    body: `
      ${plate(226)}
      <p class="lede">Jean-Michel Basquiat painted the bebop saxophonist <b>Charlie Parker</b> and the trumpeter <b>Dizzy Gillespie</b> on ${M.HORN.panels} canvas panels mounted on wood, ${M.HORN.in[0]} × ${M.HORN.in[1]} in overall, on a mostly black ground.</p>
      <p>Parker, with his saxophone, stands on the left; Gillespie, cheeks puffed over his trumpet, on the right; between them a large head with bared teeth. Around them run words in oilstick: ORNITHOLOGY (a Parker tune), BIRD (his nickname), DIZZY, PREE (Parker’s infant daughter) and anatomical words such as EAR and TEETH. Words are repeated, and some are crossed out. The marks are quick and raw; the figures are drawn, not modelled.</p>
      <p>Basquiat, born in Brooklyn to a Haitian father and a mother of Puerto Rican descent, began around 1978 as half of the graffiti tag SAMO, writing on the walls of lower Manhattan, and within a few years was showing in galleries. He made heroes of Black musicians and athletes, setting them in the painting where European art had put its saints and kings. He died in 1988 at twenty-seven.</p>
      <p>On the exam: how <b>materials and technique</b> make the meaning (crayon-like oilstick and scrawled, cancelled words carry the energy and improvisation of bebop), and how graffiti and street art entered the gallery, one of the challenged <b>hierarchies</b> the CED names.</p>
      <p>The figure: the three panels, the players in ${blue('blue')}, and the ${red('words')} written in and crossed out.</p>`,
    cam: { target: [ST.horn, 3.2, 0], az: 0, el: 6, dist: 26 }, lit: 'words', look: {}, scene: 'horn',
    fig: 'Players and words',
  },
  {
    kicker: '10.1', title: 'Androgyne III', sub: 'a hollow body of burlap and resin',
    body: `
      ${plate(228)}
      <p class="lede">Magdalena Abakanowicz pressed burlap soaked in resin over a mould to make the empty shell of a headless torso, and laid it on a low stretcher of wooden logs. The work is ${M.ANDRO.in[0]} × ${M.ANDRO.in[1]} × ${M.ANDRO.in[2]} in (the Metropolitan Museum of Art).</p>
      <p>The skin is rough and wrinkled, the colour of sacking; from one side it reads as a body, from another as a <b>hollow</b> husk. The title joins male and female: the figure is neither. Its support, logs on stubby legs, stands in for the legs it does not have, and recalls a stretcher or a bier.</p>
      <p>Abakanowicz (1930–2017) lived through the Second World War and the Communist decades in Poland. She first made her name with large woven fibre sculptures, and in the 1970s and ’80s turned to series of near-identical hollow bodies and backs, figures stripped of identity. They are read as images of the individual lost in the crowd and of the body as fragile, worn, enduring: an <b>existential</b> theme, one of the broad themes the CED lists.</p>
      <p>On the exam: a humble material (burlap, the stuff of sacks) used for sculpture, against the bronze and marble of tradition, and what the choice means.</p>
      <p>The figure turns the torso on its logs, cut open to show the ${red('hollow inside')}.</p>`,
    cam: { target: [ST.andro, 0.8, 0], az: 20, el: 20, dist: 9 }, lit: 'torso', look: {}, scene: 'andro',
    fig: 'A hollow body on logs',
  },
  {
    kicker: '10.1', title: 'Dancing at the Louvre', sub: 'a story quilt',
    body: `
      ${plate(232)}
      <p class="lede">The first of the ${M.LOUVRE.quilts} story quilts of Faith Ringgold’s <i>The French Collection</i>: a painted canvas framed with handwritten text and a border of pieced, tie-dyed and printed fabric, ${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in.</p>
      <p>In the picture a woman, Marcia, and her ${M.LOUVRE.daughters} little girls dance in the Louvre in front of the <b>Mona Lisa</b>, which they ignore. The text, written in Ringgold’s hand, is told by Willia Marie Simone, a fictional young Black woman who goes to Paris in the 1920s to become an artist, partly drawn from Ringgold herself and her mother. The series takes her through the art world of Europe that had no place for her.</p>
      <p>Ringgold (1930–2024) began making quilts in ${M.LOUVRE.first} with her mother, a Harlem dressmaker and fashion designer. A <b>story quilt</b> joins two traditions: painting on canvas, the high art of the museum, and quilting, a craft passed down among African American women. Putting the second round the first, with words, challenges the hierarchy of art and craft the CED names, and the joyful family dancing past the most famous painting in the West quietly claims the museum.</p>
      <p>The figure: the quilt’s ${blue('pieced border')}, its written panels, the Mona Lisa, and the ${red('dancers')}.</p>`,
    cam: { target: [ST.louvre, 2.0, 0], az: 0, el: 8, dist: 14 }, lit: 'dancers', look: {}, scene: 'louvre',
    fig: 'Dancing past the Mona Lisa',
  },
  {
    kicker: '10.1', title: 'Electronic Superhighway', sub: 'the United States in television sets and neon',
    body: `
      ${plate(238)}
      <p class="lede">Nam June Paik built a map of the United States out of television sets, about ${P.tvs} of them, each state outlined in coloured neon, about ${P.ft[0]} × ${P.ft[1]} × ${P.ft[2]} ft (Smithsonian American Art Museum).</p>
      <p>Each state’s screens play video about it, fast-cut clips of films, news and images tied to the place, so the wall flickers with dozens of programmes at once. Alaska and Hawaii stand apart, as on a map. At Washington, D.C., a closed-circuit camera puts the viewer on the screen. It is a ${P.channels}-channel video installation.</p>
      <p>Paik (1932–2006), born in Seoul, worked with the Fluxus artists and is called the father of video art. He coined the phrase “electronic super highway” in ${P.coined}, foreseeing networks that would link people everywhere. The work is both a portrait of a country made of its media and a picture of the information age: television as the landscape Americans live in.</p>
      <p>On the exam: <b>technology</b> as material (the CED’s “technological developments”), and how the work celebrates and questions the media that make a nation.</p>
      <p>The figure: the sets stacked in the outline of the country, their ${blue('screens')} changing in waves, the ${red('neon')} round the edge.</p>`,
    cam: { target: [ST.paik - 0.6, 1.0, 0], az: 0, el: 6, dist: 21 }, lit: 'neon', look: {}, scene: 'paik',
    fig: 'A country of screens',
  },
  {
    kicker: '10.1', title: 'Stadia II', sub: 'a stadium, drawn and swept up',
    body: `
      ${plate(246)}
      <p class="lede">Julie Mehretu’s canvas, ${M.STADIA.in[0]} × ${M.STADIA.in[1]} in (Carnegie Museum of Art), is a storm of lines and shapes over the architectural drawing of a stadium.</p>
      <p>Fine ink lines lay out the curving tiers and roofs of an arena; over them, in layers of paint, swirl coloured shapes: fragments of flags, emblems, banners and arcs, pulled into a vortex at the centre. Drawing and paint lie in layers, so the picture has depth without a single point of view. It is one of three <i>Stadia</i> paintings of 2004.</p>
      <p>Mehretu, born in Addis Ababa in 1970 and raised in Michigan, builds abstract paintings from the diagrams of cities and buildings. A stadium gathers a crowd for a spectacle: sport, nations competing under flags, and, by extension, power, war and the energy of global crowds. Her abstraction carries those meanings without telling a story.</p>
      <p>On the exam: how a technique (layered drawing and paint on a vast canvas) shapes meaning, and how abstraction can carry social content.</p>
      <p>The figure: the ${blue('stadium')} drawn in tiers, and ${red('coloured shapes')} swirling into it.</p>`,
    cam: { target: [ST.stadia, 2.0, 0], az: 0, el: 4, dist: 14 }, lit: 'shapes', look: {}, scene: 'stadia',
    fig: 'Flags in a vortex',
  },
  {
    kicker: '10.2', title: 'Vietnam Veterans Memorial', sub: 'a wall of names, cut into the ground',
    body: `
      ${plate(225)}
      <p class="lede">In ${V.won} a ${V.age}-year-old Yale student, Maya Lin, won a national competition of ${n0(V.entries)} entries with the simplest design: two walls of polished black granite, sunk into the slope of the Mall, meeting at an angle of ${V.angle}°.</p>
      <p>Each wall is ${V.len} ft (246 ft 9 in) long, ${V.hVertex} ft high where they meet and tapering to 8 in at the ends. One wing points to the <b>Washington Monument</b>, the other to the <b>Lincoln Memorial</b>. On them are cut the names of the dead and missing, about ${n0(V.names)} today, in the order they were lost: from ${V.from} at the vertex out along the east wall, then from the far end of the west wall back to the vertex, ending in ${V.to}. The war begins and ends at the same point. The stone is polished so that visitors see their own reflections among the names.</p>
      <p>There is no flag, no statue, no word of victory. Some veterans attacked the design as a black gash of shame; as a compromise a flagpole and a bronze statue of three soldiers by Frederick Hart were added nearby (${V.soldiers}), and later the Vietnam Women’s Memorial (${V.women}). The wall itself became one of the most visited memorials in the country: people touch the names and take rubbings of them.</p>
      <p>On the exam: <b>purpose and audience</b>. A memorial to a divisive war honours the individuals rather than the cause, and its reception changed from controversy to pilgrimage.</p>
      <p>The figure: the two walls (their heights tripled to be seen, the monuments drawn much closer than they are); the ${red('names')} fill them in order of casualty; ${blue('blue')} the lines to the two monuments.</p>`,
    cam: { target: [ST.wall, 1.0, 1.0], az: 0, el: 24, dist: 72 }, lit: 'names', look: {}, scene: 'wall',
    fig: 'Names in order of death',
  },
  {
    kicker: '10.2', title: 'Summer Trees', sub: 'Korean ink, renewed',
    body: `
      ${plate(227)}
      <p class="lede">Song Su-nam laid broad vertical strokes of ink side by side down a sheet of paper, wet into wet, so that each bleeds into the next: velvety blacks and pale greys that read as a stand of trees in summer haze, or as nothing but ink.</p>
      <p>Ink on paper is the oldest medium of East Asian painting, the brushwork of the scholar-painter. In the 1980s Song, a professor at Hongik University in Seoul, led the <b>Sumukhwa</b> (ink painting) movement, which urged Korean painters to return to ink and paper rather than adopt Western oils, while making it new. The result looks like Western abstraction, the fields of colour of American painters of the 1950s, yet its tools and its feeling for the brush and the absorbent paper are Korean.</p>
      <p>On the exam: a work that keeps a <b>tradition</b>’s materials but changes its look, and why: a national art defined against the West at the moment Korea was modernizing fast. The CED suggests it for discussing how form and materials shape reception.</p>
      <p>The figure: the ${red('ink')} laid down stroke by stroke and spreading into the paper.</p>`,
    cam: { target: [ST.trees, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'ink', look: {}, scene: 'trees',
    fig: 'Ink bleeding into paper',
  },
  {
    kicker: '10.2', title: 'A Book from the Sky', sub: 'thousands of characters no one can read',
    body: `
      ${plate(229)}
      <p class="lede">Xu Bing spent ${B.years} years inventing about ${n0(B.chars)} characters that look Chinese but mean nothing, carving each himself in pearwood movable type, and printing them as books and long scrolls.</p>
      <p>The printing was traditional: the type was set and the pages printed and bound by one of the last workshops of the old kind, as ${B.volumes} volumes of ${B.pages} pages. Installed, the work fills a room: scrolls hang in great arcs from the ceiling, panels line the walls, and open books lie in rows on the floor, like a library or a temple. Readers of Chinese recognize every stroke and cannot read a single word.</p>
      <p>It was first shown in Beijing in ${B.shown}. After the Tiananmen Square crackdown of 1989 it was attacked in the official press, and in ${B.left} Xu moved to the United States. Its meaning is open: a comment on the written word as authority (the classics, official language, propaganda), on meaning emptied out, or on the labour and beauty of the book for its own sake.</p>
      <p>On the exam: <b>purpose and audience</b>. The same work reads differently to those who read Chinese and those who do not, and in Beijing in 1988 and abroad after 1990.</p>
      <p>The figure: the room, the ${blue('scrolls')} hung overhead, and a block of ${red('type')} printing an invented character.</p>`,
    cam: { target: [ST.book, 1.8, 0], az: 10, el: 16, dist: 24 }, lit: 'type', look: {}, scene: 'book',
    fig: 'Type, books and scrolls',
  },
  {
    kicker: '10.2', title: 'Untitled &#35;228', sub: 'Cindy Sherman as Judith',
    body: `
      ${plate(231)}
      <p class="lede">A large colour photograph, ${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm: a woman in a red robe stands before heavy drapery, holding up a severed head. The woman is Cindy Sherman, in costume, wig and makeup; the head is a prosthetic.</p>
      <p>It belongs to her <b>History Portraits</b> (${M.SHERMAN.series[0]}–${M.SHERMAN.series[1]}), in which she restaged the look of European portraits and history paintings of the Renaissance and Baroque, often with obvious fake breasts, noses and masks. Here she is <b>Judith</b>, the biblical heroine who beheaded the Assyrian general Holofernes, a subject painted by Botticelli, Caravaggio and Artemisia Gentileschi. The CED notes how she makes the link: the biblical subject, the red of the heroine’s robes and the drapery behind.</p>
      <p>Sherman copies no single painting. She lived in Rome while making some of the series but, by her own account, worked from reproductions in books rather than the originals. The joke and the point are the same: the old masterpieces are already images of images, and roles (heroine, victim, sitter) are costumes. Feminist readings see her taking over the male painter’s power to picture women.</p>
      <p>On the exam: <b>appropriation</b> of art history; photography as performance; the artist as her own model.</p>
      <p>The figure: Judith in her ${red('red robe')} lifts the head before the ${blue('drapery')}.</p>`,
    cam: { target: [ST.sherman, 2.0, 0], az: 10, el: 6, dist: 13 }, lit: 'judith', look: {}, scene: 'sherman',
    fig: 'Judith with the head',
  },
  {
    kicker: '10.2', title: 'Earth’s Creation', sub: 'Emily Kame Kngwarreye’s country, in dots',
    body: `
      ${plate(234)}
      <p class="lede">${M.EARTH.panels} linen panels joined into one picture, ${M.EARTH.cm[0]} × ${M.EARTH.cm[1]} cm overall, covered with dabs and dots of colour laid over one another: yellows, greens, blues, whites, the land after rain.</p>
      <p>Emily Kame Kngwarreye was an Anmatyerre elder of <b>Utopia</b>, in Australia’s Northern Territory. She took up batik with the women of her community from ${M.EARTH.batik} and began to paint on canvas only in ${M.EARTH.began}, in her late seventies; in the eight years before her death in 1996 she made thousands of paintings. Her subject is <b>Alhalkere</b>, her country, and the plants and seasons and ancestral stories bound up with it.</p>
      <p>To many viewers the paintings look like Western abstraction, Impressionist or Abstract Expressionist. They come from a different source: the body painting and ground designs of Aboriginal ceremony, and a knowledge of the land that is also law and religion. The work raises the CED’s question of how art is understood across cultures, and of the market: in ${M.EARTH.sold} it sold for A$${M.EARTH.price}, then a record both for an Australian woman artist and for Aboriginal art.</p>
      <p>The figure: the four panels laid flat, dots built up layer on layer, ${blue('earlier')} then ${red('later')}.</p>`,
    cam: { target: [ST.earth, 0, 1.4], az: 0, el: 55, dist: 20 }, lit: 'dots', look: {}, scene: 'earth',
    fig: 'Layers of dots',
  },
  {
    kicker: '10.2', title: 'Guggenheim Museum Bilbao', sub: 'the building as a city’s trademark',
    body: `
      ${plate(240)}
      <p class="lede">Frank Gehry’s museum on the Nervión River in Bilbao, opened on ${M.BILBAO.opened}: a cluster of curving forms clad in about ${n0(M.BILBAO.sheets)} thin sheets of <b>titanium</b>, joined to blocks faced in limestone and walls of glass.</p>
      <p>The curves were worked out with <b>CATIA</b>, computer software made for designing aircraft, which could turn Gehry’s models into buildable steel frames and panels. Inside, a tall atrium opens to the river and the galleries; a long gallery runs under the La Salve bridge, and the building rises past it in a tower. The titanium, under half a millimetre thick, shimmers and changes with the weather. The museum covers about ${n0(M.BILBAO.m2)} m², with ${M.BILBAO.galleries} galleries round the atrium.</p>
      <p>The Basque government paid for it to revive an industrial city in decline; the Guggenheim Foundation supplied the collection and the name. It worked: visitors came for the building itself, and the <b>Bilbao effect</b>, a spectacular museum as a city’s brand, was copied around the world. That is the CED’s point exactly: the <b>iconic building</b> becomes a sought-after trademark for cities, and computer-aided design makes new forms possible.</p>
      <p>The figure: the ${red('titanium')} forms rising beside the stone blocks, the ${blue('river')} in front, the bridge passing over.</p>`,
    cam: { target: [ST.bilbao, 1.2, 0], az: 20, el: 28, dist: 36 }, lit: 'titanium', look: {}, scene: 'bilbao',
    fig: 'Titanium by the river',
  },
  {
    kicker: '10.2', title: 'Pure Land', sub: 'a goddess over the sea, made digitally',
    body: `
      ${plate(241)}
      <p class="lede">Mariko Mori appears as Kichijōten, a Buddhist goddess of fortune and beauty, floating above a lotus over a calm sea and holding a wish-granting jewel, surrounded by ${M.PURE.musicians} small, round, alien-like musicians on clouds: a photograph on glass ${M.PURE.in[0]} × ${M.PURE.in[1]} in (Los Angeles County Museum of Art).</p>
      <p>She shot the scene at the Dead Sea and reworked it on the computer, smoothing her skin to a doll-like glow and adding the musicians and the light; salt formations of the Dead Sea show at the shore. The <b>Pure Land</b> is the paradise of the Buddha Amida, the goal of Pure Land Buddhism, long imagined in Japan with heavenly musicians on clouds, as carved round the Phoenix Hall of the Byōdō-in; Mori puts herself where the Buddha would be. Mori dresses the old subject in the look of Japanese pop culture: anime, cosplay, the glossy colour of advertising.</p>
      <p>It is one of the four works of her <i>Esoteric Cosmos</i>, which join spiritual traditions to technology. The mix is the point: is this an image of transcendence or a consumer fantasy of one? The CED lists it for <b>purpose and audience</b> and for the mash-up of the sacred and the popular.</p>
      <p>The figure: the ${blue('sea')}, the ${red('goddess')} on her lotus, the musicians circling her.</p>`,
    cam: { target: [ST.pure, 1.5, 0], az: 0, el: 6, dist: 15 }, lit: 'goddess', look: {}, scene: 'pure',
    fig: 'A goddess on a lotus',
  },
  {
    kicker: '10.2', title: 'Darkytown Rebellion', sub: 'silhouettes, light and the viewer’s shadow',
    body: `
      ${plate(243)}
      <p class="lede">Kara Walker pasted cut black-paper figures across the walls of a room, about ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft, and threw coloured light on them from overhead projectors.</p>
      <p>The <b>silhouette</b> was a genteel portrait form of the eighteenth century. Walker uses it for a riot of violence in the antebellum South: enslaved people rising against their enslavers, bodies fighting, fleeing, falling, many drawn from the racist caricatures of the period. The projected colour washes over walls and ceiling, and visitors’ own shadows fall among the figures, so that viewers become part of the scene. She took the title from an anonymous landscape painting reproduced in a ${M.DARKY.catalogue} catalogue of American folk painting.</p>
      <p>Walker won a MacArthur grant in ${M.DARKY.macarthur} at twenty-seven. The same year the artist Betye Saar campaigned against her use of stereotypes, arguing that it repeated the images it attacked. The argument over who may use such images, and to what end, is part of the work’s history.</p>
      <p>On the exam: <b>purpose and audience</b>; how the medium (a polite, old-fashioned craft) makes the violence harder to look away from, and implicates the viewer.</p>
      <p>The figure: the cut-paper silhouettes on the wall in ${blue('coloured light')}, and a viewer walking through it whose ${red('shadow')} joins them.</p>`,
    cam: { target: [ST.darky, 1.6, 0], az: 0, el: 10, dist: 24 }, lit: 'shadow', look: {}, scene: 'darky',
    fig: 'The viewer’s shadow joins them',
  },
  {
    kicker: '10.2', title: 'Shibboleth', sub: 'a crack in the floor of Tate Modern',
    body: `
      ${plate(248)}
      <p class="lede">For the Turbine Hall of Tate Modern in London, ${M.SHIB.open} to ${M.SHIB.close}, Doris Salcedo made a crack ${M.SHIB.m} m long that ran the length of the concrete floor, narrow at one end and widening and branching toward the other.</p>
      <p>Visitors walked along it, peered in, stepped over it. Salcedo, born in Bogotá in 1958, said it was about borders and the experience of immigrants, segregation and racial hatred: the divide between the rich world and the poor, the West and its former colonies. A <b>shibboleth</b> is a word used to tell insiders from outsiders: in the Book of Judges, the Gileadites killed those who could not pronounce it. When the show closed the crack was filled, and its line remains in the floor as a scar.</p>
      <p>“I don’t see this piece as an attack, I just think that it is a reminder,” Salcedo said (Tate). The work is <b>site-specific</b>, made for one building, and largely <b>ephemeral</b>: what survives is the scar, photographs and the memory of standing over it.</p>
      <p>On the exam: purpose and audience, and how a work’s form (a gap in the ground of a museum) carries a political meaning without a single image.</p>
      <p>The figure: the ${red('crack')} opening along the hall, then filled; a ${blue('visitor')} for scale (drawn about twice true size).</p>`,
    cam: { target: [ST.shib, 0.9, 0], az: 10, el: 26, dist: 28 }, lit: 'crack', look: {}, scene: 'shib',
    fig: 'A crack the length of the hall',
  },
  {
    kicker: '10.2', title: 'MAXXI', sub: 'Zaha Hadid’s museum of flowing galleries',
    body: `
      ${plate(249)}
      <p class="lede">The National Museum of XXI Century Arts in Rome, by Zaha Hadid: long concrete galleries that curve, overlap and cross over one another, on the site of a former army barracks in the Flaminio quarter. Hadid won the competition in ${M.MAXXI.won}; the museum opened on ${M.MAXXI.opened}.</p>
      <p>There are no rooms in the usual sense: the galleries are continuous volumes, like streams that run together and apart, joined by ramps and stairs in a tall atrium, under a glass roof hung with concrete fins. The walls are smooth self-compacting concrete. About ${n0(M.MAXXI.m2)} m² in all, it houses two museums, of art and of architecture, and keeps one of the old barracks buildings on the site.</p>
      <p>Hadid, born in Baghdad in 1950, was the first woman to win the Pritzker Prize (${M.MAXXI.pritzker}); MAXXI won the RIBA Stirling Prize in ${M.MAXXI.prize}. Her forms, worked out with computers, belong to the CED’s <b>aspirational and visionary</b> architecture, and the building is meant to make Rome, a city of ancient monuments, a home for contemporary art too.</p>
      <p>The figure: the ${red('galleries')} flowing over and under each other, the ${blue('old barracks')} kept beside them, a visitor’s route through.</p>`,
    cam: { target: [ST.maxxi, 1.5, 0], az: 25, el: 30, dist: 40 }, lit: 'streams', look: {}, scene: 'maxxi',
    fig: 'Galleries as streams',
  },
  {
    kicker: '10.2', title: 'Kui Hua Zi (Sunflower Seeds)', sub: 'one hundred million porcelain seeds',
    body: `
      ${plate(250)}
      <p class="lede">Ai Weiwei covered the floor of Tate Modern’s Turbine Hall with ${S.n / 1e6} million sunflower seeds, ${S.open} to ${S.close}. Each was porcelain, sculpted and painted by hand.</p>
      <p>More than ${n0(S.artisans)} people in <b>Jingdezhen</b>, the city that made porcelain for China’s emperors, worked for about ${S.years} years on them, each seed passing through some thirty steps. The seeds lay about ${S.cm} cm deep over ${n0(S.m2)} m², about ${S.tonnes} tonnes in all. Visitors walked on them at first; within days the field was roped off because the dust of the porcelain was a danger to health.</p>
      <p>The seeds carry several meanings. In Mao’s propaganda posters the leader was the sun and the people sunflowers turning to him. Sunflower seeds were a snack shared in hard times. A hundred million identical-looking seeds, each in fact unique and made by hand, raise the relation of the individual to the mass, and of “Made in China” mass production to craft. In April 2011, while the show was on, Ai was detained by the Chinese authorities and held for about eighty days. Tate bought about ${S.tate / 1e6} million of the seeds in ${S.bought}.</p>
      <p>On the exam: purpose and audience; a traditional craft and material used for a conceptual work; the artist as political figure.</p>
      <p>The figure: seeds poured over the floor (each drawn here stands for ${n0(S.n / M.SEEDDRAW)}), and ${red('one seed')} painted by hand.</p>`,
    cam: { target: [ST.seeds, 0.5, 0.5], az: 0, el: 35, dist: 28 }, lit: 'seed', look: {}, scene: 'seeds',
    fig: 'A hundred million seeds',
  },
  {
    kicker: '10.3', title: 'Pink Panther', sub: 'a pin-up and a cartoon, in porcelain',
    body: `
      ${plate(230)}
      <p class="lede">A bare-breasted blonde, often identified with the film star Jayne Mansfield, hugs the cartoon Pink Panther, who hangs limp in her arms: glazed porcelain, ${M.PANTHER.in[0]} × ${M.PANTHER.in[1]} × ${M.PANTHER.in[2]} in, one of an edition of ${M.PANTHER.edition} (one is at the Museum of Modern Art).</p>
      <p>It belongs to Jeff Koons’s <b>Banality</b> series, shown in 1988: large sculptures of kitsch subjects (celebrities, cartoon characters, cute animals) made in the materials and style of porcelain figurines and carved religious statues. Koons did not make them by hand; he designed them and had them made by skilled craftsmen in European workshops.</p>
      <p>The work mixes two images from American popular culture, the pin-up and the television cartoon, and gives them the shine of a precious collectible. Viewers still divide over whether it mocks the tastes of the mass market or celebrates them.</p>
      <p>On the exam: <b>interaction</b> between high art and popular culture; <b>appropriation</b> of mass-media images; the artist as designer rather than maker.</p>
      <p>The figure turns the group: the ${red('cartoon')}, the ${blue('pin-up')} holding it.</p>`,
    cam: { target: [ST.panther, 1.4, 0], az: 15, el: 8, dist: 10 }, lit: 'cartoon', look: {}, scene: 'panther',
    fig: 'A pin-up and a cartoon',
  },
  {
    kicker: '10.3', title: 'Trade (Gifts for Trading Land with White People)', sub: 'an empty canoe and a string of trinkets',
    body: `
      ${plate(233)}
      <p class="lede">A canvas ${M.TRADE.in[0]} × ${M.TRADE.in[1]} in (Chrysler Museum of Art), painted by Jaune Quick-to-See Smith in ${work(233).y[0]}, the five hundredth anniversary of Columbus’s first voyage, for a series she called <i>The Quincentenary Non-Celebration</i>. At its centre is a nearly life-size empty canoe, painted over a collage of newspaper clippings.</p>
      <p>Above the canvas hangs a chain strung with objects: souvenirs of sports teams with Native American names and mascots (the Washington Redskins, the Atlanta Braves, the Cleveland Indians), toy tomahawks, a child’s feathered headdress, a beaded belt, a plastic “Indian” doll. The title answers the old story, more legend than fact, of Manhattan bought for a few dollars’ worth of goods: these are the goods offered now, in return for a continent.</p>
      <p>Smith (1940–2025) was an enrolled member of the Confederated Salish and Kootenai Nation of Montana. Her painting joins the methods of modern Western art (collage, expressive brushwork) to Native history; the clippings came from <i>Char-Koosta</i>, her nation’s newspaper. The work turns the celebration of 1992 into a question about who paid for it, and about how Native peoples are turned into commercial images.</p>
      <p>On the exam: <b>interaction across cultures</b>; irony and appropriation; continuity and change in Native American art, which here uses the forms of the mainstream to speak against it.</p>
      <p>The figure: the ${red('canoe')} at the centre, and the ${blue('trade goods')} swinging on the chain above.</p>`,
    cam: { target: [ST.trade, 1.8, 0], az: 0, el: 6, dist: 15 }, lit: 'canoe', look: {}, scene: 'trade',
    fig: 'A canoe and trade goods',
  },
  {
    kicker: '10.3', title: 'Rebellious Silence', sub: 'a face, a rifle and a poem',
    body: `
      ${plate(235)}
      <p class="lede">A black-and-white photograph of Shirin Neshat in a black chador. The barrel of a rifle runs up the middle of her face, dividing it; across the face, in ink, she wrote lines of Farsi poetry by hand.</p>
      <p>It is from the series <b>Women of Allah</b> (1993–1997). Neshat left Iran to study in the United States in ${M.NESHAT.left} and first went back in ${M.NESHAT.back}, after the Islamic Revolution of 1979, to find a country transformed. The series pictures women as martyrs and fighters of the Revolution: the veil, the gun and the text are the three elements of every image. The poetry is by Iranian women writers; here it is Tahereh Saffarzadeh’s “Allegiance with Wakefulness”, written for the women of the Revolution.</p>
      <p>The photograph refuses a single reading. Is the woman oppressed or powerful, silenced or armed? To Western viewers who cannot read the script it is decoration; to readers of Farsi it is a voice.</p>
      <p>On the exam: <b>interactions across cultures</b>; a work made in the West about Iran, and read differently by different audiences; calligraphy, a central art of Islamic cultures, used on photography.</p>
      <p>The figure: the face in the chador, the ${blue('rifle')}, and the ${red('script')} written across it from right to left.</p>`,
    cam: { target: [ST.neshat, 2.0, 0], az: 0, el: 4, dist: 12 }, lit: 'script', look: {}, scene: 'neshat',
    fig: 'Script across a face',
  },
  {
    kicker: '10.3', title: 'En la Barberia no se Llora (No Crying Allowed in the Barbershop)', sub: 'a barbershop that makes men cry',
    body: `
      ${plate(236)}
      <p class="lede">Pepón Osorio, born in Santurce, Puerto Rico, made this installation for Real Art Ways in Hartford, Connecticut, a city with a large Puerto Rican community, in ${work(236).y[0]}; workshops and collaborations with local people were part of it. It is now in the Museo de Arte de Puerto Rico.</p>
      <p>The room is crammed: a barber’s chair decorated with doilies and roses, portraits of Latino men on the walls (the largest of the artist’s father), objects, and video monitors, some showing men crying. The barbershop is a place where men gather and where, as the title says, crying is not allowed. Osorio fills it with what <b>machismo</b> hides: tenderness, grief, the need to be held.</p>
      <p>The work questions what it means to be a man in Puerto Rican culture, and in the United States: the decoration that overflows the room is as much a part of the community’s style as the rule it breaks.</p>
      <p>On the exam: <b>cultural practice</b> and its critique; an installation made with and for a community; the excess of decoration as a style of its own.</p>
      <p>The figure: the chair, the ${blue('photographs')} on the wall, and the ${red('video monitors')} switching on one after another.</p>`,
    cam: { target: [ST.barber, 1.4, 0], az: 10, el: 14, dist: 23 }, lit: 'screens', look: {}, scene: 'barber',
    fig: 'A chair, portraits, monitors',
  },
  {
    kicker: '10.3', title: 'Pisupo Lua Afe (Corned Beef 2000)', sub: 'a bull made of tins',
    body: `
      ${plate(237)}
      <p class="lede">Michel Tuffery, born in Wellington, New Zealand, of Samoan, Tahitian and Cook Islands descent, made a life-size bull from flattened corned-beef tins, joined with dozens of rivets, ${M.PISUPO.mm.join(' × ')} mm (Museum of New Zealand Te Papa Tongarewa). It was first shown in Wellington in ${work(237).y[0]}.</p>
      <p><b>Pisupo</b> is the Samoan word for tinned food, from “pea soup”; it came to mean all tinned food, and now mostly tinned meat. Imported tinned meat became a staple of Pacific diets and a prestige gift at feasts, weddings and funerals. Its cost is high: dependence on imports, and the ill health of a fatty diet.</p>
      <p>Tuffery turns the waste of the trade back into an image of the animal it came from, and of the cattle introduced to the islands. The bull is funny and monumental at once, a comment on how colonial trade changed Pacific life, made from that trade’s own leftovers.</p>
      <p>On the exam: <b>interactions across cultures</b>; continuity and change (gift-giving continues with a new gift); <b>found and recycled materials</b>.</p>
      <p>The figure: the bull turning, the ${red('tins')} attaching one by one, taken from the ${blue('stack')} beside it.</p>`,
    cam: { target: [ST.pisupo - 0.6, 1.3, 0.5], az: 20, el: 14, dist: 17 }, lit: 'tins', look: {}, scene: 'pisupo',
    fig: 'A bull of tins',
  },
  {
    kicker: '10.3', title: 'Lying with the Wolf', sub: 'a woman, a wolf and a fairy tale turned round',
    body: `
      ${plate(242)}
      <p class="lede">A large drawing by Kiki Smith, ${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm, in ink and graphite on cut sheets of paper joined together: a nude woman lies beside a wolf, her arm round it, her hand in its fur.</p>
      <p>Smith’s sources are the stories of women and wolves. In <b>Little Red Riding Hood</b> the wolf is the danger the girl must fear; here the woman and the animal lie together at peace. The Centre Pompidou, which owns the drawing, also connects it with <b>Saint Genevieve</b>, the patron saint of Paris, said to have tamed wolves. The woman is calm and in control; the wild is something to embrace, not escape.</p>
      <p>Smith, born in 1954, makes sculpture, prints and drawings centred on the female body and its relation to the animal world. The drawing’s pieced, wrinkled, hand-worked paper is part of its intimacy.</p>
      <p>On the exam: <b>interactions</b> with older stories and religious traditions; a feminist reworking of a familiar tale; how material and scale shape meaning.</p>
      <p>The figure: the ${red('woman')} and the ${blue('wolf')} lying together on the sheet.</p>`,
    cam: { target: [ST.wolf, 2.1, 0], az: 0, el: 4, dist: 14 }, lit: 'sleeper', look: {}, scene: 'wolf',
    fig: 'A woman and a wolf',
  },
  {
    kicker: '10.3', title: 'The Swing (after Fragonard)', sub: 'a Rococo painting, remade in African print',
    body: `
      ${plate(244)}
      <p class="lede">Yinka Shonibare restaged Jean-Honoré Fragonard’s Rococo painting <i>The Swing</i> (${M.SWING.fragonard}) as a life-size installation: a headless mannequin on a swing, in an eighteenth-century dress, kicking off a slipper that hangs in the air (Tate).</p>
      <p>In Fragonard’s painting a young woman swings between an old man pushing her and a young lover hidden in the bushes, who gets a view up her skirts as she kicks off her shoe: the pleasure and frivolity of the French aristocracy before the Revolution. Shonibare removes the men and leaves the woman alone. Her dress is cut from <b>Dutch wax printed cotton</b>, and she has no head.</p>
      <p>The fabric is the key. Dutch and English firms made it in the nineteenth century in imitation of Indonesian batik; it failed to sell in Asia and found its market in West Africa, where it became a sign of African identity. A cloth that looks African but is a product of colonial trade asks what “authentic” culture is. The missing head recalls the guillotine of the French Revolution. Shonibare, born in London in 1962 and raised in Lagos, calls himself a postcolonial hybrid.</p>
      <p>On the exam: <b>appropriation</b> of a European masterpiece; trade and colonialism; how a material carries history.</p>
      <p>The figure: the ${red('dress')} of wax print on the headless figure, swinging, and the ${blue('slipper')} in the air.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 15, el: 8, dist: 15 }, lit: 'figure', look: {}, scene: 'swing',
    fig: 'A headless figure on a swing',
  },
  {
    kicker: '10.3', title: 'Old Man’s Cloth', sub: 'a cloth of bottle caps',
    body: `
      ${plate(245)}
      <p class="lede">A great hanging, ${M.ANATSUI.size} (Harn Museum of Art), made of thousands of flattened aluminium liquor-bottle tops and wrappers, joined with copper wire.</p>
      <p>From a distance it reads as cloth: gold and black bands like <b>kente</b>, the strip-woven cloth of the Asante and the Ewe of Ghana. Up close it is metal, pieced together by El Anatsui’s studio assistants from caps collected near his studio in Nigeria. Because the pieces are linked by wire, the work is flexible: it is folded, draped and hung differently each time it is installed, and Anatsui leaves those choices to the people who hang it.</p>
      <p>Anatsui, born in Ghana in 1944, taught for decades at the University of Nigeria, Nsukka. His father was a kente weaver. The bottle tops bring their own history: liquor came to West Africa with European trade, including the trade in enslaved people, and the brands on the caps are local now. Discarded packaging becomes a regal cloth; the title suggests the robe of an elder.</p>
      <p>On the exam: <b>continuity and change</b> within a tradition (cloth and weaving, in new material); <b>recycled materials</b>; a work whose form is never fixed.</p>
      <p>The figure: the ${red('caps')} in bands, the ${blue('wire')} ties, and the hanging taking a new set of folds.</p>`,
    cam: { target: [ST.cloth, 2.4, 0], az: 15, el: 6, dist: 13 }, lit: 'caps', look: {}, scene: 'cloth',
    fig: 'Caps hung as cloth',
  },
  {
    kicker: '10.3', title: 'Preying Mantra', sub: 'a body collaged from magazines',
    body: `
      ${plate(247)}
      <p class="lede">A woman, part human, part animal and machine, reclines on a patterned blanket. Wangechi Mutu built her from pieces cut from magazines, glued to a sheet of Mylar and painted over.</p>
      <p>Mutu, born in Nairobi in 1972, was working in New York when she made it. Her <b>collages</b> take images of women’s bodies from fashion, pornography and other magazines and recombine them, with animal and machine parts, into hybrid figures that are beautiful and disturbing. The blanket recalls the patterned raffia cloth of the Kuba of Central Africa. The bent legs suggest a praying mantis, and the title’s pun suggests a creature who preys on the viewer’s fears and desires.</p>
      <p>The work speaks to how African women’s bodies have been looked at: by colonial anthropology, by fashion and by Western fantasy, and to the mixed identities of global culture.</p>
      <p>On the exam: <b>interactions across cultures</b>; collage and <b>mash-up</b> as method; the body as a site of political meaning.</p>
      <p>The figure: the ${red('pieces')} flying in to make the figure, and the ${blue('blanket')} she lies on.</p>`,
    cam: { target: [ST.mantra, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'collage', look: {}, scene: 'mantra',
    fig: 'Pieces of a hybrid body',
  },
  {
    kicker: '10.4', title: 'The Gates', sub: 'saffron fabric over the paths of Central Park',
    body: `
      ${plate(224)}
      <p class="lede">For ${G.days} days in February 2005, ${n0(G.n)} gates stood along ${G.miles} miles of the paths of Central Park in New York, each ${G.ft} ft tall, hung with a panel of saffron-coloured nylon that moved in the wind.</p>
      <p>Christo and Jeanne-Claude proposed it in ${G.proposed}; the Parks Department rejected it in ${G.rejected}; the city approved it in ${G.approved}. The frames were vinyl on steel bases that sat on the paths, so no holes were dug. The artists paid for it all, about $${G.cost} million by their own account, by selling Christo’s preparatory drawings and collages, and everything was recycled afterwards.</p>
      <p>They insisted the work had no message or symbolism beyond being art. Critics and visitors read it anyway, some seeing in the rows of gates the torii of Japanese Shinto shrines; and its brevity, one cold fortnight, was part of what it meant. The CED pairs it with <i>The Crossing</i> for comparing the artists’ stated intentions with critical interpretation.</p>
      <p>On the exam: <b>theories and interpretations</b>; temporary, site-specific art; who decides what a work means.</p>
      <p>The figure: the ${red('saffron fabric')} moving on gates along a winding path, a ${blue('walker')} passing under them.</p>`,
    cam: { target: [ST.gates, 0.5, 0], az: 0, el: 30, dist: 32 }, lit: 'fabric', look: {}, scene: 'gates',
    fig: 'Saffron gates along the path',
  },
  {
    kicker: '10.4', title: 'The Crossing', sub: 'water and fire, on two sides of one screen',
    body: `
      ${plate(239)}
      <p class="lede">In a dark room, ${M.CROSSING.ft} ft high, Bill Viola projected two videos on the two sides of one large screen. On each, a man walks slowly toward you out of the dark until he fills the screen; then, on one side, water falls on him from above, a trickle becoming a torrent; on the other, fire starts at his feet and becomes a blaze. When it subsides he is gone.</p>
      <p>The videos, ${M.CROSSING.time} long, are in <b>slow motion</b>, and the sound of water and flame is loud. The work is in the Solomon R. Guggenheim Museum. Viewers walk round the screen to see both, and cannot see both at once.</p>
      <p>Viola (1951–2024) drew on the mystical traditions of several religions: water and fire as the elements of purification and transformation, death and rebirth, the self dissolved. Critics have read it as baptism and martyrdom, as a meditation on mortality, or as pure spectacle. Comparing Viola’s own statements with critics’ readings is the CED’s exercise for this pair of works.</p>
      <p>On the exam: <b>theories and interpretations</b>; video and sound as fine art; how the viewer’s movement through space is part of the work.</p>
      <p>The figure: the screen turns to show each side: ${blue('water')} on one, ${red('fire')} on the other.</p>`,
    cam: { target: [ST.crossing, 2.4, 0], az: 25, el: 8, dist: 18 }, lit: 'water', look: {}, scene: 'crossing',
    fig: 'Water, then fire',
  },
];

const workPlate = n => { const w = work(n); return { text: `${w.title}. ${w.artist}. ${w.date}. ${w.medium}.`, facts: () => [['born', `${M.BORN[n][1] >= 0 ? M.BORN[n][1] + '° N' : -M.BORN[n][1] + '° S'}, ${M.BORN[n][0] >= 0 ? M.BORN[n][0] + '° E' : -M.BORN[n][0] + '° W'}`], ['date', w.date]] }; };
const W = (n, text, facts = []) => ({ text, facts: () => [['date', work(n).date], ...facts] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.BORN).map(n => [`w${n}`, workPlate(+n)])),
  horn: W(226, 'Horn Players: three canvas panels on wood supports, painted in acrylic and oilstick on a mostly black ground.', [['size', `${M.HORN.in[0]} × ${M.HORN.in[1]} in`]]),
  players: W(226, 'Charlie Parker with his saxophone (left) and Dizzy Gillespie with his trumpet (right): the founders of bebop, drawn fast and flat.'),
  words: W(226, 'Words in oilstick: ORNITHOLOGY, BIRD, DIZZY, PREE, EAR, TEETH; repeated, and some crossed out.', [['medium', 'oilstick']]),
  support: W(228, 'A low stretcher of wooden logs: it stands in for the legs the body lacks, and recalls a bier.'),
  torso: W(228, 'A torso shell of burlap and resin, pressed over a mould: headless, limbless and hollow.', [['size', `${M.ANDRO.in.join(' × ')} in`]]),
  quilt: W(232, 'A painted canvas framed in fabric and text: the first quilt of The French Collection.', [['size', `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in`]]),
  border: W(232, 'The border: squares of tie-dyed and printed fabric pieced round the canvas, the quilter’s craft round the painter’s.'),
  text: W(232, 'The story, written by hand in the voice of Willia Marie Simone, a fictional Black woman artist in 1920s Paris.'),
  mona: W(232, 'The Mona Lisa on the gallery wall: the most famous painting in the Louvre, ignored by the dancers.'),
  dancers: W(232, `Marcia and her ${M.LOUVRE.daughters} little girls, dancing in the gallery.`),
  tvs: W(238, `Television sets, about ${P.tvs}, stacked in the outline of the states; each state’s screens play video about it.`, [['size', `${P.ft.join(' × ')} ft`]]),
  neon: W(238, `Neon tubing outlines every state, about ${P.neonFt} ft of it.`, [['neon', `about ${P.neonFt} ft`]]),
  stadia: W(246, 'Ink and acrylic on canvas: architectural drawing, layered over with paint.', [['size', `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in`]]),
  stadium: W(246, 'The stadium, drawn in fine lines: the tiers and roofs of an arena seen from above.'),
  shapes: W(246, 'Coloured shapes: fragments of flags, emblems and banners pulled into a vortex.', [['series', 'Stadia I, II, III (2004)']]),
  cut: W(225, 'The walls are cut into the ground: behind them the lawn is level with their top; in front a walk runs along their foot.', [['panels', `${V.panels} a wall`]]),
  walls: W(225, `Two walls of polished black granite, ${V.len} ft each, meeting at ${V.angle}°; ${V.hVertex} ft high at the vertex, 8 in at the ends.`, [['angle', `${V.angle}°`], ['height at vertex', `${V.hVertex} ft`]]),
  names: { text: `The names of the dead and missing, about ${n0(V.names)} (${V.namesYear}), in order of casualty from ${V.from} to ${V.to}.`, facts: s => [['year reached', `${M.namesYear(M.U(s, 'wall'))}`], ['names', `about ${n0(V.names)}`]] },
  monuments: W(225, 'The two wings point to the Washington Monument and the Lincoln Memorial, tying the wall to the Mall.'),
  paper: W(227, 'Ink on paper, the medium of East Asian scholar painting.'),
  ink: W(227, 'Broad vertical strokes, wet into wet, each bleeding into the next.', [['technique', 'wet into wet']]),
  wallsheets: W(229, 'Long printed sheets pasted on the walls, floor to ceiling.'),
  scrolls: W(229, 'Printed scrolls hung in arcs from the ceiling.'),
  books: W(229, `Hand-bound books laid open on the floor: ${B.volumes} volumes, ${B.pages} pages.`, [['copies', `${B.copies}`]]),
  type: W(229, `Pearwood movable type, carved by Xu Bing himself: about ${n0(B.chars)} invented characters.`, [['characters', `about ${n0(B.chars)}`]]),
  photo: W(231, 'A chromogenic colour print: the artist in costume, photographed by herself.', [['size', `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm`]]),
  drapery: W(231, 'Heavy drapery behind the figure, as in Baroque history painting.'),
  judith: W(231, 'Judith, the biblical heroine, played by Sherman in a wig and a red robe.'),
  head: W(231, 'The head of Holofernes: a prosthetic mask.'),
  canvas: W(234, `${M.EARTH.panels} canvases, painted on the ground and shown together.`),
  under: W(234, 'An earlier layer of dots, partly covered by those laid over it.'),
  dots: W(234, 'Dabs and dots of synthetic polymer paint built up layer on layer.', [['sold', `A$${M.EARTH.price} (${M.EARTH.sold})`]]),
  over: W(234, 'Pale dots laid over the rest, as light on the land.'),
  river: W(240, 'The Nervión River: the museum lies along its bank.'),
  bridge: W(240, 'The La Salve bridge: the building runs under it and rises past it.'),
  stone: W(240, 'Limestone-clad blocks: the rectilinear parts of the building.'),
  titanium: { text: `Curving forms clad in about ${n0(M.BILBAO.sheets)} thin titanium sheets, designed with the aerospace software CATIA.`, facts: () => [['opened', M.BILBAO.opened], ['cladding', 'titanium']] },
  glass: W(241, 'A colour photograph mounted on glass, digitally reworked.'),
  sea: W(241, 'The sea: shot at the Dead Sea.'),
  goddess: W(241, 'The artist as a goddess floating on a lotus.'),
  musicians: W(241, `${M.PURE.musicians} small round figures, playing music round her.`),
  light: W(243, 'Coloured light thrown on the walls by overhead projectors.'),
  silhouettes: W(243, `Cut black-paper silhouettes, ${M.DARKY.figures} of them, of scenes of a slave revolt.`, [['size', `about ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft`]]),
  viewer: W(243, 'A visitor walking through the projected light.'),
  shadow: W(243, 'The visitor’s shadow, thrown onto the wall among the cut figures.'),
  crack: { text: `A crack ${M.SHIB.m} m long, cut into the floor of the Turbine Hall; filled in when the show closed, leaving a scar.`, facts: s => [['length', `${M.SHIB.m} m`], ['state', M.fillU(M.U(s, 'shib')) > 0.5 ? 'filled' : 'open']] },
  hall: W(248, 'The Turbine Hall of Tate Modern: a power station’s turbine room, now the museum’s entrance hall.', [['size', `about ${M.SHIB.hall.join(' × ')} m`]]),
  visitor: W(248, 'A visitor, for scale: the Turbine Hall dwarfs everyone in it.'),
  barracks: W(249, 'A building of the former army barracks, kept on the site.'),
  streams: W(249, 'The galleries: long concrete volumes that curve, overlap and cross.', [['area', `about ${n0(M.MAXXI.m2)} m²`], ['Stirling Prize', `${M.MAXXI.prize}`]]),
  roof: W(249, 'Concrete fins run across the galleries with glass between them, so daylight follows each curving room.'),
  route: W(249, 'A visitor’s route along one gallery and on to the next.'),
  field: { text: `${S.n / 1e6} million porcelain seeds, about ${S.tonnes} tonnes, about ${S.cm} cm deep over ${n0(S.m2)} m².`, facts: () => [['seeds', `${S.n / 1e6} million`], ['each drawn stands for', n0(S.n / M.SEEDDRAW)]] },
  seed: W(250, 'One seed, sculpted, fired, painted with stripes by hand and fired again.', [['makers', `more than ${n0(S.artisans)}`]]),
  woman: W(230, 'A bare-breasted blonde pin-up, holding the cartoon.'),
  cartoon: W(230, 'The Pink Panther, a television cartoon character, limp in her arms.', [['edition', `${M.PANTHER.edition}`], ['size', `${M.PANTHER.in.join(' × ')} in`]]),
  trade: W(233, 'Oil and collage on canvas: newspaper clippings, drips of paint.'),
  canoe: W(233, 'An empty canoe at the centre of the canvas.'),
  goods: W(233, 'Objects on a chain: sports souvenirs with Native mascots, toy tomahawks, headdresses, beaded items.'),
  portrait: W(235, 'A black-and-white photograph of the artist in a black chador.'),
  script: W(235, 'Farsi poetry, written by hand in ink on the print.'),
  rifle: W(235, 'A rifle, its barrel dividing the face.'),
  photos: W(236, 'Portraits of Latino men, the largest of the artist’s father.'),
  chair: W(236, 'The barber’s chair, decorated with doilies and roses.'),
  screens: W(236, 'Video monitors, some showing men crying.'),
  bull: W(237, 'A life-size bull, its body built over a frame.'),
  tins: W(237, 'Flattened corned-beef tins, riveted together.'),
  cans: W(237, 'Unopened tins: pisupo, tinned food, a ceremonial gift in Samoa.'),
  sheet: W(242, 'Ink and graphite on cut sheets of paper, joined.', [['size', `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm`]]),
  sleeper: W(242, 'A nude woman lying with the wolf, her arm round it.'),
  wolf: W(242, 'The wolf: in the fairy tale a danger, here a companion.'),
  branch: W(244, 'The branch the swing hangs from.'),
  figure: W(244, 'A headless mannequin in a dress of Dutch wax printed cotton.', [['after', `Fragonard, The Swing (${M.SWING.fragonard})`]]),
  shoe: W(244, 'The slipper, kicked off and hanging in the air.'),
  caps: W(245, 'Flattened aluminium tops and wrappers from liquor bottles, in bands like kente.', [['size', M.ANATSUI.size]]),
  wire: W(245, 'Copper wire joining the pieces, so the whole hangs like cloth.'),
  mylar: W(247, 'A sheet of Mylar, the support for the collage.'),
  collage: W(247, 'Pieces cut from magazines (bodies, fashion, animals, machines), glued and painted over.'),
  blanket: W(247, 'The patterned blanket she lies on, like Kuba cloth.'),
  gates: { text: `${n0(G.n)} gates of vinyl on steel bases, ${G.ft} ft tall, along ${G.miles} miles of paths.`, facts: () => [['gates', n0(G.n)], ['paths', `${G.miles} miles`]] },
  fabric: { text: 'Panels of saffron-coloured nylon hanging from the top of each gate, moving in the wind.', facts: () => [['shown', `${G.days} days, February 2005`]] },
  trees: W(224, 'Central Park in February: bare trees, against which the saffron fabric glowed.'),
  walker: W(224, 'A visitor walking under the gates.'),
  screen: W(239, 'One large screen in a dark room, a video projected on each side.'),
  water: W(239, 'Water falling on the man, a trickle becoming a torrent.'),
  fire: W(239, 'Fire at the man’s feet, growing to a blaze.'),
};
