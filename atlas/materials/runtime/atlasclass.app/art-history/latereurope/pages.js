// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { CAM } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a work page's figure: its scene, its camera, its lit assembly (the scene's red one)
const S = (n, lit) => ({ scene: M.SCENE[n], cam: CAM[M.SCENE[n]], lit: lit || M.SCENE[n], look: {} });

export const PAGES = [
  {
    kicker: 'Unit 4', title: 'Later Europe and Americas', sub: '1750–1980 CE',
    body: `
      <p class="lede">From the Enlightenment to postmodernism: ${M.UNIT.works} required works, the largest unit of the course, made in two centuries of revolutions, industry, cities, migration and world wars.</p>
      <p>Scientific inquiry and the belief in progress set the stage; <b>Romanticism</b> answered with feeling, nature and a critique of industry. Artists took new roles, and styles multiplied into an array of “isms,” whose most daring makers were called the <b>avant-garde</b>. The Salon, then commercial galleries and museums, replaced the church and the court as art’s audience, and art became a commodity. New materials (the steel frame, reinforced concrete) and new media (lithography, photography, silkscreen) changed what art could be.</p>
      <table class="data">
        <tr><th>topic</th><th></th><th>works</th></tr>
        ${M.TOPICS.map(T => `<tr><td>${T.t}</td><td>${T.name}</td><td>${T.works.join(', ')}</td></tr>`).join('')}
      </table>
      <p>Work ${123} (Gauguin) is suggested under no topic; it sits in 4.1 with the other Post-Impressionists. Unit 4 is about ${M.UNIT.share} of the multiple-choice section.</p>
      <p>The figure runs the clock from ${M.TL.from} to ${M.TL.to}: each work rises, ${red('red')}, in its year, one row per topic, and the movements appear above as the clock reaches them.</p>`,
    cam: CAM.cover, lit: 't1', look: {}, scene: 'cover',
    fig: 'Fifty-four works, 1750–1980',
  },
  // ---------- 4.1 ----------
  {
    kicker: '4.1', title: 'Portrait of Sor Juana Inés de la Cruz', sub: 'Miguel Cabrera: a nun as a scholar in New Spain', ...S(99),
    body: `
      ${plate(99)}
      <p class="lede">Sor Juana (died ${M.SORJUANA.died}) was a Hieronymite nun in Mexico City, a poet, playwright and scholar, the most celebrated writer of colonial Spanish America. Cabrera painted her about ${M.SORJUANA.painted - M.SORJUANA.died} years after her death, likely after an earlier portrait.</p>
      <p>She sits in her library, a hand on an open book, the shelves behind her full of volumes on theology, science and philosophy; an inkwell and quill wait on the table. On her chest is the <b>escudo de monja</b>, the nun’s badge, painted with the Annunciation. A cartouche records her life. Cabrera, the leading painter of eighteenth-century New Spain, gives her the formal pose of a learned man’s portrait.</p>
      <p>Context: the portrait celebrates a <b>criolla</b> (an American-born Spaniard) intellectual at a moment when New Spain’s elite took pride in their own learned figures. It shows the meeting of faith and learning that the Enlightenment would put under strain: Sor Juana defended women’s right to study, and late in life gave up her books.</p>
      <p>On the exam: how a portrait conveys identity (the habit, the badge, the books), and art of the colonial Americas within a European tradition.</p>
      <p>The figure builds the picture: ${blue('blue')} the rows of books, ${red('red')} the badge, the open book and the pen.</p>`,
    fig: 'A nun among her books',
  },
  {
    kicker: '4.1', title: 'A Philosopher Giving a Lecture on the Orrery', sub: 'Joseph Wright of Derby: science as a candlelit wonder', ...S(100),
    body: `
      ${plate(100)}
      <p class="lede">An <b>orrery</b> is a clockwork model of the solar system. Here a lecturer demonstrates one in a dark room, a lamp standing in for the Sun, and the faces around it are lit from the centre.</p>
      <p>The lamp itself is hidden by a boy seen in silhouette, so the light seems to come from the science. Each listener responds differently: children lean in with delight, a man takes notes, another stares. Wright uses strong <b>chiaroscuro</b> (contrast of light and dark), a device of Caravaggio’s religious paintings, for a subject from the <b>Enlightenment</b>: knowledge and empirical demonstration taking the place of revelation.</p>
      <p>Wright worked in the industrial Midlands of England, among the scientists and manufacturers of the Lunar Society; lectures like this one were popular entertainments. He gave a modern, everyday scene the scale and seriousness of a history painting.</p>
      <p>On the exam: the Enlightenment’s faith in reason, and how a style made for sacred subjects was given to a secular one.</p>
      <p>The figure: the ${red('lamp and planets')} turning at the centre, ${blue('the faces')} around them.</p>`,
    fig: 'A lamp for the Sun',
  },
  {
    kicker: '4.1', title: 'The Swing', sub: 'Jean-Honoré Fragonard: Rococo play in a garden', ...S(101),
    body: `
      ${plate(101)}
      <p class="lede">A young woman in pink silk flies up on a swing in a leafy garden. Below, a young man hidden in the bushes looks up her skirts; her slipper flies off toward him; an older man in the shadows works the ropes.</p>
      <p>This is the <b>Rococo</b>: pastel colours, feathery brushwork, curving lines and a private, playful erotic subject for an aristocratic patron. A statue of Cupid holds a finger to his lips: keep the secret. The garden’s foliage frames the scene like a stage set.</p>
      <p>The painting is traditionally said to have been commissioned by the baron de Saint-Julien, who asked for his mistress on a swing pushed by a bishop, with himself watching (another painter had turned the commission down). Such works, made for private rooms, came to stand for the frivolity of the ancien régime; within a generation Neoclassicism rejected them for moral seriousness.</p>
      <p>On the exam: Rococo against Neoclassicism (compare ${work(103).title}), and the patron’s role in subject matter.</p>
      <p>The figure swings ${red('the woman and her slipper')} past ${blue('her hidden lover')}.</p>`,
    fig: 'Up, and the slipper flies',
  },
  {
    kicker: '4.1', title: 'Monticello', sub: 'Thomas Jefferson’s house: Rome and Palladio in Virginia', ...S(102),
    body: `
      ${plate(102)}
      <p class="lede">Jefferson designed his own house on a mountaintop near Charlottesville, began it in ${M.MONTICELLO.begun}, and rebuilt and enlarged it from ${M.MONTICELLO.remodel} to ${M.MONTICELLO.done}.</p>
      <p>The west front shows a temple <b>portico</b> (${M.MONTICELLO.columns} Doric columns and a pediment) and a <b>dome</b> on an octagonal drum, both drawn from Roman architecture and from the Renaissance architect <b>Andrea Palladio</b>, whose books Jefferson owned; the remodelled house also recalls Parisian town houses he saw as minister to France. The brick house has three stories made to look like one. Inside are devices he designed or adapted: a dumbwaiter, a two-faced clock, a polygraph for copying letters.</p>
      <p>Classical forms meant the Roman Republic: a new republic dressed itself in the architecture of an old one. Monticello was also a plantation worked by enslaved people, whose quarters and workshops lay along Mulberry Row; its meaning today includes them.</p>
      <p>On the exam: Neoclassical architecture as political statement, and the revival styles of the period.</p>
      <p>The figure raises the house: the brick block, the ${blue('portico')}, then the ${red('dome')}.</p>`,
    fig: 'Block, portico, dome',
  },
  {
    kicker: '4.1', title: 'The Oath of the Horatii', sub: 'Jacques-Louis David: duty before family', ...S(103),
    body: `
      ${plate(103)}
      <p class="lede">Three brothers swear to fight for Rome, to the death, against three champions of an enemy city; their father holds up their swords. At the right the women of the family collapse in grief: one of them is engaged to one of the enemy.</p>
      <p>David’s <b>Neoclassicism</b> is a style of clarity: a shallow stage, figures lined up like a relief, three arches behind (one framing each group), hard outlines, smooth surfaces and a cool light. The composition reads as a contrast: the brothers’ straight, braced, outstretched arms against the women’s soft, curving, slumped bodies, with the ${M.HORATII.brothers} swords at the centre.</p>
      <p>The subject comes from early Roman history (Livy) by way of a French play. The painting was commissioned for the Crown and shown at the Salon of ${M.HORATII.salon}; its theme of sacrifice for the state was soon read as a call to the civic virtue of the French Revolution, in which David took part.</p>
      <p>On the exam: Neoclassical style and its moral purpose; the Salon as audience; compare ${work(101).title}.</p>
      <p>The figure: the ${red('brothers, their arms and the swords')}, ${blue('the women')}, in three arches.</p>`,
    fig: 'Arms to the swords',
  },
  {
    kicker: '4.1', title: 'George Washington', sub: 'Jean-Antoine Houdon: a general who laid down his sword', ...S(104, 'fasces'),
    body: `
      ${plate(104)}
      <p class="lede">Virginia’s General Assembly commissioned a statue of Washington in ${M.HOUDON.asked}, and the French sculptor Houdon came to Mount Vernon in ${M.HOUDON.visit} to make a life mask and measure him. The marble stands in the Virginia State Capitol, which Jefferson designed.</p>
      <p>Washington stands in <b>contrapposto</b>, like an ancient statue, but in his own uniform, not a toga. His left hand rests on a <b>fasces</b>, a Roman bundle of ${M.HOUDON.rods} rods, one for each of the original states; his sword hangs on it. A plow stands behind him; he holds a walking cane.</p>
      <p>The plow points to <b>Cincinnatus</b>, the Roman who left his farm to lead and then gave up power to go back to it: Washington resigned his command after the war. Classical form joined to modern dress made a portrait of a living citizen into a statement about republican virtue.</p>
      <p>On the exam: Neoclassical sculpture and the new American republic; compare Monticello.</p>
      <p>The figure turns the statue: ${red('the fasces')}, ${blue('the plow')}.</p>`,
    fig: 'A citizen in contrapposto',
  },
  {
    kicker: '4.1', title: 'Self-Portrait', sub: 'Elisabeth Louise Vigée Le Brun: a painter of queens, in exile', ...S(105),
    body: `
      ${plate(105)}
      <p class="lede">The leading portraitist of pre-Revolutionary France paints herself at work: palette in hand, brush raised, looking out at us, at an easel that holds a portrait of Queen Marie Antoinette.</p>
      <p>She had painted the queen many times and was a member of the Royal Academy, one of very few women admitted. When the Revolution came she left France (${M.VIGEE.fled}), and she painted this in Rome for the collection of artists’ self-portraits in Florence, now the Uffizi, an honour for any painter.</p>
      <p>The portrait is a claim: a woman as a professional artist, skilled and successful, at a time when women’s access to training (above all the study of the nude) was limited. The queen on the easel is a statement of loyalty, and a reminder of her fame, made in exile.</p>
      <p>On the exam: women artists gaining recognition; self-portraiture as self-presentation.</p>
      <p>The figure: ${red('her gaze and brush')}, ${blue('the portrait on the easel')}.</p>`,
    fig: 'The painter and the queen',
  },
  {
    kicker: '4.1', title: 'La Grande Odalisque', sub: 'Jean-Auguste-Dominique Ingres: a Neoclassical line, an Orientalist fantasy', ...S(107),
    body: `
      ${plate(107)}
      <p class="lede">An <b>odalisque</b> is a woman of a Turkish harem. Ingres paints one reclining, seen from behind, turning her head to look back at us; she is surrounded by silks, a peacock-feather fan and a hookah.</p>
      <p>Ingres was David’s pupil and the champion of line, smooth finish and ideal form. But he lengthened her back, flattened her space and set her limbs at impossible angles for the sake of the curve; after the Salon of ${M.ODALISQUE.salon} one critic quipped that she had three vertebrae too many.</p>
      <p>The painting belongs to <b>Orientalism</b>: European images of North Africa and the Middle East, made largely without first-hand knowledge, that imagined the “East” as exotic, sensual and timeless. Ingres never travelled there. Scholars now read these images in the context of colonialism (France invaded Algeria in 1830).</p>
      <p>On the exam: Neoclassical style turned to a Romantic subject; the gaze; colonial exposure to other cultures.</p>
      <p>The figure draws ${blue('a back of ordinary length')}, then ${red('the one Ingres painted')}.</p>`,
    fig: 'A back too long',
  },
  {
    kicker: '4.1', title: 'Liberty Leading the People', sub: 'Eugène Delacroix: the July Revolution as allegory and news', ...S(108),
    body: `
      ${plate(108)}
      <p class="lede">The ${M.JULY.days} days of street fighting in Paris in July ${M.JULY.year} overthrew King Charles X. Delacroix shows <b>Liberty</b>, an allegorical woman in a Phrygian cap, leading the people over a barricade with the tricolor in one hand and a musket in the other.</p>
      <p>The composition is a <b>pyramid</b>: the dead at its base, Liberty and the flag at its apex. Around her are the classes of the revolution: a man in a top hat (often read as the bourgeoisie), a worker with a sabre, a boy with two pistols. The towers of Notre-Dame rise through the smoke: this is Paris, now.</p>
      <p>This is <b>Romanticism</b>: loose, energetic brushwork, strong colour, emotion, an event of the day treated with the scale of history painting. Liberty is both an ancient goddess and a real woman of the streets. The new government bought the painting, then soon kept it out of public view as too inflammatory.</p>
      <p>On the exam: Romanticism against Neoclassicism (colour and emotion against line and reason); art and political revolution.</p>
      <p>The figure: ${red('Liberty and the pyramid')}, ${blue('the flag and Notre-Dame')}.</p>`,
    fig: 'A pyramid of bodies',
  },
  {
    kicker: '4.1', title: 'Palace of Westminster', sub: 'Charles Barry and A. W. N. Pugin: Parliament in Gothic dress', ...S(112),
    body: `
      ${plate(112)}
      <p class="lede">The old palace burned in ${M.WESTMINSTER.fire}. The competition for a new one asked for a Gothic or Elizabethan design; Charles Barry won it in ${M.WESTMINSTER.won}, with A. W. N. Pugin drawing the Gothic detail.</p>
      <p>The building is two ideas at once. Barry’s plan is regular and symmetrical, around a Central Lobby, a classical way of ordering a building. Pugin covered it, inside and out, with <b>Gothic Revival</b> ornament: buttresses, pinnacles, tracery, down to the tiles and doorknobs. Pugin is said to have called the result “all Grecian, sir; Tudor details on a classic body.” Two towers mark the ends: the Victoria Tower and the Clock Tower, now the Elizabeth Tower, home of Big Ben.</p>
      <p>Why Gothic? It was taken to be England’s national style, the architecture of the medieval kingdom where Parliament began, and (for Pugin) of a Christian society. It is one of the <b>revival styles</b> the CED names.</p>
      <p>On the exam: historical revival and national identity; compare Monticello’s classical revival.</p>
      <p>The figure: ${blue('Barry’s symmetrical plan')}, and ${red('Pugin’s Gothic skin')} rising over it.</p>`,
    fig: 'A classical body, a Gothic skin',
  },
  {
    kicker: '4.1', title: 'The Stone Breakers', sub: 'Gustave Courbet: labor, life-size', ...S(113),
    body: `
      ${plate(113)}
      <p class="lede">An old man and a boy break and carry stones for a road. Their clothes are torn, their faces turned away or hidden; the hill behind them shuts out the sky.</p>
      <p>Courbet painted them life-size, on a canvas the size reserved for history painting, and that was the provocation. <b>Realism</b> painted only what the artist could see: ordinary people at ordinary work, without idealizing them or making them stand for a virtue. Courbet saw the two men by the roadside and had them pose in his studio. The two ages suggest a life sentence: the boy will become the old man.</p>
      <p>Shown at the Salon of 1850–51, after the revolutions of 1848, it was read as a political picture about rural poverty; Courbet’s socialist friend Proudhon praised it. The painting was destroyed in ${M.STONE.lost} near Dresden, in the Second World War; it is known from photographs.</p>
      <p>On the exam: Realism’s subjects and scale, and the Salon’s reception of art that broke with tradition.</p>
      <p>The figure: ${red('the old man and his hammer')}, ${blue('the boy')}.</p>`,
    fig: 'Two ages of labor',
  },
  {
    kicker: '4.1', title: 'The Saint-Lazare Station', sub: 'Claude Monet: steam, iron, glass and light', ...S(116),
    body: `
      ${plate(116)}
      <p class="lede">A train pulls into the Gare Saint-Lazare in Paris under a roof of iron and glass; steam and smoke fill the shed and the light shifts through it.</p>
      <p>Monet painted about ${M.LAZARE.canvases} canvases of the station in ${M.LAZARE.show}, and showed several at the third <b>Impressionist</b> exhibition that year. The subject is modern life (railways, the city, speed) and the effect of light and atmosphere at a moment: quick, broken brushstrokes, colour placed side by side, steam as blue and violet as much as grey.</p>
      <p>The Impressionists exhibited on their own, outside the Salon, and sold through dealers: the new system of art the CED describes. A painting of the same subject at different times, a series, became Monet’s method.</p>
      <p>On the exam: Impressionism, industry and the modern city; the influence of this work on later artists (the CED asks what it led to).</p>
      <p>The figure: ${red('the iron-and-glass shed')}, ${blue('the steam')} rising and changing.</p>`,
    fig: 'Steam under iron and glass',
  },
  {
    kicker: '4.1', title: 'The Valley of Mexico from the Hillside of Santa Isabel', sub: 'José María Velasco: a nation’s landscape', ...S(118),
    body: `
      ${plate(118)}
      <p class="lede">From a hillside north of the city, the Valley of Mexico opens out: the plain, Lake Texcoco, Mexico City, and on the horizon the volcanoes Popocatépetl and Iztaccíhuatl.</p>
      <p>Velasco trained at the Academia de San Carlos in Mexico City under the Italian landscape painter Eugenio Landesio, and painted the valley again and again. His views are exact: geology, plants and light studied like a scientist’s (he was also a naturalist), and laid out as a vast <b>panorama</b> from a high viewpoint.</p>
      <p>After independence and the wars of the nineteenth century, Velasco’s landscapes gave Mexico an image of itself: the valley of the Aztec capital and the modern nation’s capital in one view, its history written in its land. His work was shown abroad, at international exhibitions, as Mexico’s art.</p>
      <p>On the exam: landscape and national identity (compare ${work(109).title}); academic training in the Americas.</p>
      <p>The figure: the long view from the hill to ${red('the city')}, beside ${blue('the lake')}.</p>`,
    fig: 'A valley, a city, two volcanoes',
  },
  {
    kicker: '4.1', title: 'The Starry Night', sub: 'Vincent van Gogh: the night sky from the asylum at Saint-Rémy', ...S(120),
    body: `
      ${plate(120)}
      <p class="lede">A sky that swirls, ${M.STARRY.stars} stars in halos of light and a crescent moon over a small village; a cypress rises like a dark flame in the foreground.</p>
      <p>Van Gogh painted it in June 1889 at the asylum of Saint-Rémy-de-Provence, where he had admitted himself. It is based on the view from his window, but the village and the cypress were added and rearranged: it was painted by day, from memory and imagination.</p>
      <p>This is <b>Post-Impressionism</b>: like the Impressionists he uses visible strokes and pure colour, but to express feeling rather than record an effect. The brushstrokes are thick and rhythmic (<b>impasto</b>), and lines of paint carry movement across the sky. The cypress, a tree of cemeteries, joins earth and sky; the steeple recalls the Netherlands of his youth.</p>
      <p>On the exam: the shift from Impressionism to expression; how style conveys emotion; compare ${work(122).title}.</p>
      <p>The figure: ${red('the swirl, the stars and the moon')}, ${blue('the cypress and the steeple')}.</p>`,
    fig: 'Swirl, stars, cypress',
  },
  {
    kicker: '4.1', title: 'The Coiffure', sub: 'Mary Cassatt: a Japanese print made in Paris', ...S(121),
    body: `
      ${plate(121)}
      <p class="lede">A woman, her back to us, arranges her hair before a mirror: a private, everyday moment, drawn in a few clean lines and flat areas of colour.</p>
      <p>Cassatt, an American who worked with the Impressionists in Paris, made a set of ${M.CASSATT.set} colour prints after seeing a great exhibition of Japanese <b>ukiyo-e</b> woodblock prints at the École des Beaux-Arts in ${M.CASSATT.show}. She borrowed their flat colour, patterned surfaces, cropped and tilted views and subjects of women’s daily life.</p>
      <p>But she did not make woodcuts. She used intaglio, on copper plates: <b>drypoint</b>, a line scratched straight into the plate with a needle, and <b>aquatint</b>, a resin ground that holds ink in even tones; colours were inked by hand on the plates. The result is her own fusion of two traditions.</p>
      <p>On the exam: <b>Japonisme</b> (the influence of Japanese art on Western art), printmaking techniques, women artists.</p>
      <p>The figure: ${red('the drypoint line')} first, then ${blue('the aquatint tones')}.</p>`,
    fig: 'Line, then tone',
  },
  {
    kicker: '4.1', title: 'The Scream', sub: 'Edvard Munch: anxiety made visible', ...S(122),
    body: `
      ${plate(122)}
      <p class="lede">On a bridge above a fjord at sunset, a figure with a skull-like face clasps its head and screams; the sky and the shore curve around it in bands of red, orange and blue. Two figures walk on, unaffected.</p>
      <p>Munch wrote that, walking at sunset, he sensed an endless scream passing through nature. The railing plunges back on a steep diagonal; the figure’s body wavers like the lines of the landscape, so the scream seems to fill everything. Colour is not description but feeling.</p>
      <p>Munch made several versions (paintings, pastels and a lithograph that spread the image); this one is tempera and crayon on cardboard, in Oslo. It belongs to <b>Symbolism</b> and anticipates <b>Expressionism</b>: art of inner states, of modern anxiety and alienation, in the decades of Freud.</p>
      <p>On the exam: expression and emotion; compare ${work(120).title}; the reproduction of an image in prints.</p>
      <p>The figure: ${red('the screaming figure')}, ${blue('the sky’s bands')} moving around it.</p>`,
    fig: 'The scream in the sky',
  },
  {
    kicker: '4.1', title: 'Where Do We Come From? What Are We? Where Are We Going?', sub: 'Paul Gauguin: a mural-sized question, painted in Tahiti', ...S(123),
    body: `
      ${plate(123)}
      <p class="lede">A frieze about ${(M.GAUGUIN.w / 100).toFixed(1)} m long: Tahitian figures in a landscape, to be read from right to left, from a sleeping baby, through a figure reaching for fruit at the centre, to an old woman near death at the left.</p>
      <p>Gauguin left France for Tahiti looking for what he imagined as a purer, “primitive” life outside Europe. He painted this as his testament, saying he meant to die after it (he later wrote of attempting suicide). An idol stands at the back, the “Beyond”; the title is written in a yellow corner, as on a worn fresco.</p>
      <p>Style: flat areas of strong, unnatural colour, outlines, simplified forms (<b>Synthetism</b>), meant to carry ideas, not to record a scene: Post-Impressionism moving toward Symbolism. Its context is colonial: French Polynesia was a French colony, and Gauguin’s vision of it was a European fantasy, a point scholars now stress.</p>
      <p>On the exam: Post-Impressionism and colonialism; reading a large narrative composition.</p>
      <p>The figure: ${red('the reading, right to left')}, past ${blue('the idol')}.</p>`,
    fig: 'Birth, life, death, right to left',
  },
  {
    kicker: '4.1', title: 'Mont Sainte-Victoire', sub: 'Paul Cézanne: a landscape built of colour', ...S(125),
    body: `
      ${plate(125)}
      <p class="lede">The mountain near Aix-en-Provence, Cézanne’s home, which he painted more than ${M.CEZANNE.times} times in oil and watercolor. In this late view the valley below is a mosaic of patches of colour.</p>
      <p>Cézanne wanted to make of Impressionism “something solid and durable, like the art of museums.” He builds the landscape from short, parallel strokes laid down as <b>planes</b> of colour, warm and cool, which advance and recede to make depth without line or traditional perspective. Near and far are tied to the flat surface of the canvas.</p>
      <p>In a 1904 letter he advised treating nature “by means of the cylinder, the sphere, the cone.” Picasso and Braque took his planes and his several viewpoints as a starting point for <b>Cubism</b>: Cézanne is often called a bridge from the nineteenth century to modern art.</p>
      <p>On the exam: Post-Impressionism and its influence on Cubism (compare ${work(126).title} and ${work(130).title}).</p>
      <p>The figure lays down ${blue('the patches of colour')}, then ${red('the mountain')}.</p>`,
    fig: 'Planes of colour, then the mountain',
  },
  {
    kicker: '4.1', title: 'Les Demoiselles d’Avignon', sub: 'Pablo Picasso: the picture that broke the picture', ...S(126),
    body: `
      ${plate(126)}
      <p class="lede">${M.DEMOISELLES.figures} nude women in a brothel (the title refers to a street in Barcelona) confront the viewer on a canvas about ${(M.DEMOISELLES.w / 100).toFixed(1)} m square. Their bodies are broken into sharp, flat planes; space is shattered.</p>
      <p>Picasso abandoned single-point perspective and modelling: the squatting figure shows her back and her face at once. The faces of the three at the left and centre recall ancient <b>Iberian</b> sculpture; the two at the right have faces like African masks, which Picasso had seen in the ethnographic museum at the Trocadéro in Paris.</p>
      <p>The painting shocked even his friends; it was not shown publicly until ${M.DEMOISELLES.shown}. It is a step toward <b>Cubism</b> and a key case of the CED’s theme of artists affected by exposure to other cultures through colonialism: African objects came to Paris as colonial trophies, and Picasso valued them for their form and power, not for their makers’ meanings.</p>
      <p>On the exam: Cubism’s beginnings (from Cézanne), primitivism and appropriation, the gaze.</p>
      <p>The figure: ${red('the mask-like faces')}, ${blue('the Iberian faces')}, on planes that shift.</p>`,
    fig: 'Five figures, broken into planes',
  },
  {
    kicker: '4.1', title: 'The Kiss (Klimt)', sub: 'Gustav Klimt: gold leaf in Vienna', ...S(128),
    body: `
      ${plate(128)}
      <p class="lede">A couple embrace at the edge of a flowered meadow, wrapped in one golden robe, on a square canvas ${M.KLIMT.cm} cm on a side; behind them is a field of gold.</p>
      <p>The bodies nearly vanish into pattern: the man’s robe carries black and white <b>rectangles</b>, the woman’s <b>circles</b> and flowers. Only faces, hands and feet are modelled. Klimt used real <b>gold leaf</b>, recalling the gold grounds of Byzantine mosaics he had seen at Ravenna, and his father’s craft of gold engraving.</p>
      <p>Klimt led the <b>Vienna Secession</b>, artists who broke away from the academy (“To every age its art, to art its freedom” was its motto). The Austrian state bought the painting in 1908, before it was finished. It belongs to the decorative, Symbolist side of modernism, the <b>Art Nouveau</b> of Vienna.</p>
      <p>On the exam: compare it with ${work(129).title} by Brancusi, made in the same years: two very different images of a couple as one.</p>
      <p>The figure: ${red('his rectangles')}, ${blue('her circles')}, on the gold.</p>`,
    fig: 'Rectangles and circles',
  },
  {
    kicker: '4.1', title: 'The Portuguese', sub: 'Georges Braque: analytic Cubism, and stenciled letters', ...S(130),
    body: `
      ${plate(130)}
      <p class="lede">A Portuguese guitarist in a Le Havre bar, broken into small, overlapping, translucent planes of brown and grey, so that figure and background merge into one shimmering surface.</p>
      <p>This is <b>analytic Cubism</b>, worked out by Braque and Picasso side by side in 1909–1912: the subject is analyzed into facets seen from several viewpoints at once; colour is reduced so that structure shows. A pyramid of planes, the sound hole of the guitar and a few strings can still be found.</p>
      <p>Braque stenciled letters and numbers onto it (“D BAL” at the top, numbers below): flat signs that lie on the picture’s surface while everything else seems to recede. They were among the first stenciled letters in a painting, a commercial technique that points to collage and to the picture as an object, not a window.</p>
      <p>On the exam: Cubism and its debt to Cézanne; how the letters change the picture’s space; compare ${work(126).title}.</p>
      <p>The figure: the grid of facets, ${blue('the guitarist’s pyramid')}, and ${red('the stenciled letters')}.</p>`,
    fig: 'Facets, and letters on top',
  },
  {
    kicker: '4.1', title: 'Goldfish', sub: 'Henri Matisse: four red fish and their complements', ...S(131),
    body: `
      ${plate(131)}
      <p class="lede">${M.GOLDFISH.fish} red-orange goldfish circle in a glass bowl on a small round table, surrounded by plants and flowers.</p>
      <p>Matisse sets complementary colours side by side: the red-orange fish against the greens of the leaves, so each looks more intense. The space is deliberately inconsistent: the tabletop is seen from above, tipped up toward us, while the bowl and the fish are seen from the side. The fish are seen twice, through the glass and reflected at the water’s surface.</p>
      <p>Matisse, leader of the <b>Fauves</b> (“wild beasts,” for their colour), wanted an art of balance and calm. He painted it in 1912, after a stay in Tangier, Morocco; goldfish, a symbol of leisure and contemplation, appear in many of his works of these years. The Russian collector Sergei Shchukin bought it; it is in Moscow.</p>
      <p>On the exam: colour as expression; flattened, multiple viewpoints (compare Cézanne); the role of collectors.</p>
      <p>The figure: ${red('the fish')}, ${blue('the tabletop and plants')}.</p>`,
    fig: 'Fish from the side, table from above',
  },
  {
    kicker: '4.1', title: 'Improvisation 28 (second version)', sub: 'Vassily Kandinsky: colour as music', ...S(132),
    body: `
      ${plate(132)}
      <p class="lede">Black lines and bursts of colour across a white field, with traces of things (cannons, boats, figures) at the edge of recognition: one of the first paintings to approach full <b>abstraction</b>.</p>
      <p>Kandinsky, a Russian in Munich, named his works like music: <b>Improvisations</b> were spontaneous, from inner feeling; Impressions came from nature; Compositions were planned. In his book <i>Concerning the Spiritual in Art</i> (dated 1912) he argued that colour and form act on the soul directly, as sound does: yellow is loud, blue deep.</p>
      <p>The CED names abstraction among the movements of modernism. For Kandinsky it was a spiritual goal: to free painting from the material world. He was a founder of <b>Der Blaue Reiter</b> (the Blue Rider) group. Some scholars read its two halves as catastrophe and hope, an apocalypse and a renewal.</p>
      <p>On the exam: abstraction and its spiritual and musical theories; compare ${work(136).title}.</p>
      <p>The figure: ${red('warm colours')} and ${blue('cool ones')}, pulsing like notes.</p>`,
    fig: 'Notes of colour',
  },
  {
    kicker: '4.1', title: 'Self-Portrait as a Soldier', sub: 'Ernst Ludwig Kirchner: the war’s wound', ...S(133),
    body: `
      ${plate(133)}
      <p class="lede">Kirchner paints himself in uniform, eyes blank, holding up the bleeding stump of his right hand, his painting hand. Behind him stand a nude model and a canvas.</p>
      <p>He never lost his hand. He had volunteered for the army in 1915 and suffered a breakdown in training; the amputation is a metaphor: the war has cut off his ability to paint, his creativity, his manhood. The model and the blank canvas are what he can no longer reach.</p>
      <p>Kirchner was a founder of <b>Die Brücke</b> (the Bridge), the <b>German Expressionist</b> group formed in Dresden in 1905. Its style: harsh, unnatural colours, flattened and angular forms, distorted bodies, influenced by African and Oceanic art and by German woodcuts. Here the style carries trauma.</p>
      <p>On the exam: Expressionism and the First World War; art as a response to war (compare ${work(134).title}).</p>
      <p>The figure: ${blue('the uniform')}, ${red('the cut-off hand')}.</p>`,
    fig: 'The painting hand, gone',
  },
  {
    kicker: '4.1', title: 'Composition with Red, Blue and Yellow', sub: 'Piet Mondrian: a grid for a universal harmony', ...S(136),
    body: `
      ${plate(136)}
      <p class="lede">A large red square at the upper right, a small blue one at the lower left, a sliver of yellow at the lower right, white fields, and black lines of different thicknesses: nothing else.</p>
      <p>Mondrian reduced painting to its elements: the straight line, the right angle, the three primary colours and the non-colours white, grey and black. Balance comes from <b>asymmetry</b>: the weight of the big red is answered by the small, intense blue and yellow and by the lines.</p>
      <p>He called it <b>Neo-Plasticism</b> and belonged to the Dutch <b>De Stijl</b> movement, founded in 1917. Influenced by Theosophy, he believed such pure relations could express universal harmony beneath appearances, and that art like this pointed toward a harmonious society. Its grid spread to architecture, furniture and graphic design.</p>
      <p>On the exam: abstraction; compare ${work(132).title} (spontaneous) with this (exact).</p>
      <p>The figure draws the lines, then ${red('the red')} and ${blue('the blue')} (and the yellow, in grey).</p>`,
    fig: 'Lines, then the colours',
  },
  {
    kicker: '4.1', title: 'The Jungle', sub: 'Wifredo Lam: an Afro-Cuban modernism', ...S(142),
    body: `
      ${plate(142)}
      <p class="lede">Tall stalks of sugarcane, and among them figures with mask-like faces, long limbs and the bodies of plants and animals, crowded edge to edge.</p>
      <p>Lam, a Cuban of Chinese, African and European descent, worked in Paris with Picasso and the Surrealists, then returned to Cuba in 1941. He used Cubist fragmentation and Surrealist hybrid forms to paint Afro-Cuban culture from the inside: the figures suggest the <b>orishas</b> of Santería, and the cane is the crop of the colonial plantations where enslaved Africans were forced to work.</p>
      <p>Where Picasso borrowed African masks as forms, Lam claimed them as his own heritage, an answer to <b>primitivism</b>; he said he wanted to paint the drama of his country. It is painted in gouache on paper, later mounted on canvas; MoMA bought it in 1945.</p>
      <p>On the exam: cultural interaction (compare ${work(126).title}); colonialism and its legacy; modernism outside Europe.</p>
      <p>The figure: ${blue('the cane')}, and ${red('the mask-faced figures')} within it.</p>`,
    fig: 'Figures in the cane',
  },
  {
    kicker: '4.1', title: 'House in New Castle County', sub: 'Venturi, Rauch and Scott Brown: a postmodern house', ...S(152),
    body: `
      ${plate(152)}
      <p class="lede">A house in the Delaware woods for a family of three who were keen bird-watchers: a wide, shingled gable, and in front of it a flat screen cut with arches, held off the house like a sign.</p>
      <p>The screen does nothing structural: it is a front, applied, a symbol of “house” and of history, which Venturi traced to Austrian Baroque. At the back stand squat, cartoonish columns; inside, a vaulted music room has an organ and painted arches. Large windows open the breakfast room to the birds. Wood frame and stucco, not steel and glass.</p>
      <p>This is <b>postmodernism</b>, which the CED says challenged the International Style. Venturi answered Mies’s “less is more” with “less is a bore” (in his book <i>Complexity and Contradiction in Architecture</i>, 1966); with Denise Scott Brown he argued for ornament, symbol, wit and the ordinary American landscape.</p>
      <p>On the exam: postmodernism against modernism (compare ${work(146).title} and ${work(135).title}); historical reference used with irony.</p>
      <p>The figure: ${blue('the gable house')}, and ${red('the arched screen')} sliding off its face.</p>`,
    fig: 'A front, held off the house',
  },
  // ---------- 4.2 ----------
  {
    kicker: '4.2', title: 'Y no hai remedio (And There’s Nothing to Be Done)', sub: 'Francisco de Goya, The Disasters of War, plate 15', ...S(106),
    body: `
      ${plate(106)}
      <p class="lede">A man bound to a post, blindfolded, faces the rifles of a firing squad whose barrels poke in from the right edge; behind him others wait their turn; a body lies at his feet.</p>
      <p>Napoleon’s armies invaded Spain in 1808, and the Peninsular War brought atrocities on both sides. Goya, court painter to the Spanish king, recorded them in a series of prints, <b>Los Desastres de la Guerra</b>, made from 1810 into the 1820s. The soldiers are faceless; the victim is an individual. The titles are bitter comments: “and there’s nothing to be done.”</p>
      <p>He used <b>etching</b> (lines bitten into a copper plate with acid), drypoint, burin and burnishing: printmaking, a medium for many copies. But the series was too dangerous to publish: it appeared only in ${M.GOYA.published}, ${M.GOYA.published - M.GOYA.died} years after his death, in an edition of ${M.GOYA.plates} plates.</p>
      <p>On the exam: purpose and audience (a work made to bear witness, unpublished for decades); compare Goya’s painting <i>The Third of May, 1808</i>.</p>
      <p>The figure: ${red('the victim')}, and ${blue('the rifles')} coming in from the edge.</p>`,
    fig: 'Rifles from the edge',
  },
  {
    kicker: '4.2', title: 'The Oxbow', sub: 'Thomas Cole: wilderness and the settled land', ...S(109),
    body: `
      ${plate(109)}
      <p class="lede">From Mount Holyoke in Massachusetts, after a thunderstorm: at the left, wild forest and a blasted tree under storm clouds; at the right, a sunlit valley of farms around a great loop of the Connecticut River, the oxbow.</p>
      <p>A diagonal divides the canvas between <b>wilderness</b> and <b>cultivation</b>. Cole painted himself at the bottom, a tiny figure at his easel, looking out at us. The scale and drama of nature, the storm passing, are the <b>sublime</b> of Romanticism; the peaceful valley is the pastoral.</p>
      <p>Cole founded the <b>Hudson River School</b>, the first American landscape movement. He painted this for exhibition at the National Academy of Design in New York, a large showpiece to prove himself to the public. Some scholars read the cleared hillside in the distance as Hebrew letters (“Noah,” or upside down, “the Almighty”), which would make the land a sacred text; that reading is debated. Is the painting a celebration of American progress or a warning about it? Both readings are made.</p>
      <p>On the exam: landscape and national identity; Romanticism in America; compare ${work(118).title}.</p>
      <p>The figure: ${blue('the wilderness and the storm')}, ${red('the oxbow and the farms')}.</p>`,
    fig: 'Wild on one side, settled on the other',
  },
  {
    kicker: '4.2', title: 'Slave Ship', sub: 'J. M. W. Turner: a typhoon, and a crime', ...S(111),
    body: `
      ${plate(111)}
      <p class="lede">A ship sails into a storm under a blood-red sunset; in the foreground, in the churning sea, shackled legs and hands go under as fish and birds close in.</p>
      <p>Turner was recalling the <b>Zong</b> massacre of ${M.ZONG.year}, when the captain of a British slave ship threw about ${M.ZONG.dead} sick and dying Africans overboard so the owners could claim their insurance. The painting was shown at the Royal Academy in ${M.ZONG.ra}, as the World Anti-Slavery Convention met in London: Britain had abolished slavery in its colonies, but the trade went on elsewhere.</p>
      <p>Turner’s style is Romantic and nearly abstract: colour and light dissolve forms into a vortex, the <b>sublime</b> power of nature mirroring human cruelty. Critics were divided; the critic John Ruskin owned it and wrote of it with admiration.</p>
      <p>On the exam: art with a moral and political purpose; the sublime; how loose, expressive handling shapes meaning.</p>
      <p>The figure: ${blue('the ship')} sailing on, ${red('the drowning')} in the waves.</p>`,
    fig: 'The ship sails on',
  },
  {
    kicker: '4.2', title: 'Olympia', sub: 'Édouard Manet: a Venus who looks back', ...S(115),
    body: `
      ${plate(115)}
      <p class="lede">A naked woman reclines on a bed and looks straight at us. A maid brings her a bouquet, from a client; a black cat arches its back at her feet.</p>
      <p>Manet took the pose from Titian’s <i>Venus of Urbino</i> (${M.OLYMPIA.titian}), but made the goddess a modern Parisian courtesan: the name Olympia was a common one for prostitutes, and her slipper, ribbon, bracelet and orchid are fashion. Titian’s sleeping dog, a sign of fidelity, becomes an alert cat. The model was Victorine Meurent; the maid was posed by a woman named Laure.</p>
      <p>Flat, harsh light with little modelling, a hard outline and a blunt, confrontational gaze: at the Salon of ${M.OLYMPIA.salon} critics and crowds were outraged, and guards had to protect it. The viewer is cast as the client. Scholars have since asked about the maid, a Black woman given a servant’s role, as part of the painting’s meaning.</p>
      <p>On the exam: audience hostile to art that broke with tradition; appropriation of an old master; the gaze.</p>
      <p>The figure: ${red('Olympia’s gaze')} coming out of the picture, ${blue('the maid')} behind.</p>`,
    fig: 'The gaze, out at us',
  },
  {
    kicker: '4.2', title: 'The Burghers of Calais', sub: 'Auguste Rodin: six men, at our level', ...S(119),
    body: `
      ${plate(119)}
      <p class="lede">In ${M.BURGHERS.siege}, during the Hundred Years’ War, King Edward III of England offered to spare besieged Calais if six of its leading citizens gave themselves up to die. Six volunteered; the queen’s plea saved them.</p>
      <p>The city commissioned a monument in ${M.BURGHERS.asked}, expecting one heroic figure. Rodin made ${M.BURGHERS.men} men in bronze, larger than life, each alone with his fear and resolve, barefoot, in sackcloth, with ropes around their necks, the keys of the city in one man’s hands. Their bodies are rough, their hands and feet enlarged, their surfaces modelled with marks of the clay.</p>
      <p>Rodin wanted them set at ground level, so that passers-by would meet them as equals. The city unveiled them in ${M.BURGHERS.unveiled} on a high pedestal. The work shows the patron and the artist pulling in different directions over a public monument and its audience.</p>
      <p>On the exam: purpose, patron and audience; a monument that rejects heroic convention.</p>
      <p>The figure: ${red('the six burghers')} at street level, then raised on ${blue('the plinth')}.</p>`,
    fig: 'Six men, lifted up and set down',
  },
  {
    kicker: '4.2', title: 'Memorial Sheet for Karl Liebknecht', sub: 'Käthe Kollwitz: mourning in a woodcut', ...S(134),
    body: `
      ${plate(134)}
      <p class="lede">Workers bend over the body of Karl Liebknecht, a leader of the German communist Spartacist movement, murdered in Berlin in January ${M.KOLLWITZ.murdered}.</p>
      <p>Kollwitz was asked by his family to draw him; she sketched him in the morgue. She was not a communist, but she felt for the workers who mourned him. After trying etching and lithography she cut the image as a <b>woodcut</b>, a relief print: everything that prints black is left standing, everything white is cut away, which gives the stark, gouged forms. The inscription reads, roughly, “The living to the dead. In memory of 15 January 1919.”</p>
      <p>The composition recalls the Lamentation over the dead Christ, made secular: a martyr mourned by the people. Prints could reach many people cheaply; Kollwitz made art for the working class and about grief, war and poverty.</p>
      <p>On the exam: purpose and audience; printmaking and mass distribution; compare ${work(133).title}.</p>
      <p>The figure: ${red('Liebknecht')}, and ${blue('the mourners')} bending over him one by one.</p>`,
    fig: 'Mourners bending over',
  },
  {
    kicker: '4.2', title: 'Villa Savoye', sub: 'Le Corbusier: a machine for living in', ...S(135),
    body: `
      ${plate(135)}
      <p class="lede">A white box on thin posts in a meadow outside Paris, a weekend house for the Savoye family, designed to show Le Corbusier’s <b>Five Points of a New Architecture</b>.</p>
      <ol>${M.FIVE.map(p => `<li><b>${p}</b></li>`).join('')}</ol>
      <p><b>Pilotis</b> (reinforced-concrete posts) lift the house off the ground; because the frame carries the weight, walls go anywhere (the <b>free plan</b>) and the facade is free of structure (the <b>free facade</b>), so a <b>ribbon window</b> can run all the way around; and the flat roof becomes a <b>garden</b>. The curved glass ground floor follows the turning circle of a car, which drove under the house; a ramp leads up through it.</p>
      <p>Le Corbusier called a house “a machine for living in.” The villa is a key work of the <b>International Style</b>, made for wealthy clients but meant as a model for the modern world. It leaked badly, and the family complained.</p>
      <p>On the exam: modern architecture’s new materials and its purpose; compare ${work(139).title} and ${work(152).title}.</p>
      <p>The figure builds the five points one by one: ${red('the pilotis')}, the box, ${blue('the ribbon window')}, the roof garden.</p>`,
    fig: 'Five points, one at a time',
  },
  {
    kicker: '4.2', title: 'Illustration from The Results of the First Five-Year Plan', sub: 'Varvara Stepanova: photomontage for the state', ...S(137),
    body: `
      ${plate(137)}
      <p class="lede">A page from a Soviet propaganda book: photographs cut out and combined, a portrait of Lenin above, crowds and factories below, set on strong diagonals.</p>
      <p>Stalin’s First Five-Year Plan (${M.PLAN.from}–${M.PLAN.to}) forced the Soviet Union into heavy industry and collective farms, at a terrible cost in lives. The book reported its results. <b>Photomontage</b> joins fragments of photographs into one image: it borrowed the authority of the camera to show something no single photograph could, a people, its founding leader and the Plan as one.</p>
      <p>Stepanova was a leading <b>Constructivist</b>: Russian artists who rejected art for its own sake for design in the service of a new society (posters, books, textiles, theatre). Here that service became propaganda under a dictatorship that would soon allow only Socialist Realism.</p>
      <p>On the exam: art serving the state; new media (photography and print); purpose and audience.</p>
      <p>The figure slides the cut photographs in: ${red('Lenin')}, ${blue('the workers and works')}.</p>`,
    fig: 'Cut photographs, set on a diagonal',
  },
  {
    kicker: '4.2', title: 'Object (Le Déjeuner en fourrure)', sub: 'Meret Oppenheim: a teacup covered in fur', ...S(138),
    body: `
      ${plate(138)}
      <p class="lede">A teacup, saucer and spoon bought in a Paris shop, covered in the fur of a Chinese gazelle. Imagine drinking from it.</p>
      <p>The story goes that Oppenheim, wearing a fur-covered bracelet in a café, was told by Picasso that anything could be covered in fur, “even this cup and saucer.” She made the object for a <b>Surrealist</b> exhibition in 1936; André Breton gave it its title, “Luncheon in Fur,” which recalls Manet’s <i>Le Déjeuner sur l’herbe</i> and the novel <i>Venus in Furs</i>.</p>
      <p>The work joins things that do not belong together, as Surrealism did, to disturb: the cup, a domestic, polite object, becomes animal and sensual. It is often read in terms of Freud and of sexuality; Oppenheim, a young woman in a movement led by men, resisted being reduced to a muse. MoMA bought it the same year.</p>
      <p>On the exam: Surrealism; the found object; audience response; compare ${work(144).title}.</p>
      <p>The figure: ${blue('the cup, saucer and spoon')}, and ${red('the fur')} covering them.</p>`,
    fig: 'Fur over porcelain',
  },
  {
    kicker: '4.2', title: 'The Migration Series, Panel 49', sub: 'Jacob Lawrence: the Great Migration in sixty pictures', ...S(141),
    body: `
      ${plate(141)}
      <p class="lede">In panel ${M.MIGRATION.n} a rope divides a dining room: on one side white diners, on the other Black ones. Its caption: they found discrimination in the North too, though it was different from what they had known in the South.</p>
      <p>Lawrence, raised in Harlem by parents who had come north, told the story of the <b>Great Migration</b> (the movement of millions of African Americans from the rural South to Northern cities from about 1910) in ${M.MIGRATION.panels} panels with captions. He researched it in libraries and from his community’s memories.</p>
      <p>He painted all the panels at once, one colour at a time across all of them, so the series holds together; flat shapes and bold colour in <b>casein tempera</b> on hardboard. A magazine reproduced many of the panels in 1941, and the series was split between two museums: the odd numbers at the Phillips Collection, the even at the Museum of Modern Art.</p>
      <p>On the exam: art that tells a people’s history, for a broad audience; narrative in series; the Harlem Renaissance.</p>
      <p>The figure: all ${M.MIGRATION.panels} panels taking ${blue('each colour')} in turn, and ${red(`panel ${M.MIGRATION.n}`)} with its rope.</p>`,
    fig: 'One colour across sixty panels',
  },
  {
    kicker: '4.2', title: 'Dream of a Sunday Afternoon in the Alameda Park', sub: 'Diego Rivera: Mexico’s history on a hotel wall', ...S(143),
    body: `
      ${plate(143)}
      <p class="lede">A <b>fresco</b> about ${M.ALAMEDA.h} m high and ${M.ALAMEDA.w} m long, painted for the dining room of the Hotel del Prado, facing the Alameda, Mexico City’s oldest park. Figures from four centuries of Mexican history stroll there together on a Sunday.</p>
      <p>History runs roughly left to right: the Conquest and the colonial era, the Reform and the dictatorship of Porfirio Díaz, then the Revolution. At the centre is <b>La Catrina</b>, an elegantly dressed skeleton invented by the printmaker José Guadalupe Posada, who stands beside her; she holds the hand of Rivera himself as a boy, and Frida Kahlo stands behind him.</p>
      <p>Fresco is painted into wet plaster, one day’s patch (a <b>giornata</b>) at a time. Rivera was a leader of the <b>Mexican muralists</b>, who painted public walls to give the nation its history. A phrase in the mural, “Dios no existe” (God does not exist), caused an outcry; it was covered, and Rivera later removed it. After the 1985 earthquake the mural was moved to its own museum.</p>
      <p>On the exam: public art and audience; national history; patronage and controversy.</p>
      <p>The figure lays the wall in ${'giornate'}, then ${red('La Catrina')} with ${blue('Rivera, Kahlo and Posada')}.</p>`,
    fig: 'A day’s plaster at a time',
  },
  {
    kicker: '4.2', title: 'Fountain (second version)', sub: 'Marcel Duchamp: a urinal as art', ...S(144),
    body: `
      ${plate(144)}
      <p class="lede">A men’s urinal, bought from a plumbing supplier, turned on its back and signed “R. Mutt ${M.FOUNTAIN.first}.”</p>
      <p>Duchamp submitted it in ${M.FOUNTAIN.first} to the exhibition of the Society of Independent Artists in New York, which promised to show anything submitted for a fee; it was not shown. The original is lost, known from a photograph by Alfred Stieglitz; this version dates from ${M.FOUNTAIN.second}, one of several replicas Duchamp authorized late in life.</p>
      <p>It is a <b>readymade</b>: an ordinary manufactured object chosen by the artist and given a new title and point of view. Its claim is that art is defined by the artist’s choice and the idea, not by skill or beauty. A defence published at the time argued that whether Mr. Mutt made it with his own hands had no importance: he chose it. It belongs to <b>Dada</b>, the anti-art movement born of the First World War, and it set the ground for conceptual art.</p>
      <p>On the exam: audience and institutions (who decides what is art?); mass production and appropriation.</p>
      <p>The figure turns it from ${blue('the wall it was made for')} onto its back, ${red('signed')}.</p>`,
    fig: 'Off the wall, onto its back',
  },
  {
    kicker: '4.2', title: 'Woman, I', sub: 'Willem de Kooning: a figure fought out in paint', ...S(145),
    body: `
      ${plate(145)}
      <p class="lede">A huge seated woman with staring eyes and a grin of teeth, her body broken by slashing strokes of colour.</p>
      <p>De Kooning worked on it for about two years, painting, scraping off and repainting, sometimes laying newspaper on the wet paint; he nearly abandoned it. The result is <b>gestural abstraction</b> (also called action painting): the canvas records the artist’s physical activity, the struggle to make the picture.</p>
      <p>He returned to the female figure when his fellow <b>Abstract Expressionists</b> had given up the figure, and drew on the long history of goddess images and of pin-ups and advertisements (in a study, the grin began as a smile cut from a magazine advertisement). Viewers have read it as misogynistic, as a fearful idol, as comic. MoMA bought it in 1953: New York had become the centre of the art world after the Second World War, as the CED notes.</p>
      <p>On the exam: Abstract Expressionism; audience response; the postwar American art market.</p>
      <p>The figure: ${red('the grin and the slashes')}, ${blue('the strokes')} laid on and scraped away.</p>`,
    fig: 'Strokes laid on and scraped off',
  },
  {
    kicker: '4.2', title: 'Lipstick (Ascending) on Caterpillar Tracks', sub: 'Claes Oldenburg: a monument for a protest', ...S(150),
    body: `
      ${plate(150)}
      <p class="lede">A giant lipstick rising from the tracks of a tank, about ${M.LIPSTICK.ft} feet tall, delivered to Yale University’s Beinecke Plaza on May 15, ${M.LIPSTICK.installed}.</p>
      <p>Graduate students in architecture commissioned it from Oldenburg, a Yale alumnus, without asking the university, and installed it in the plaza, among the university’s monumental buildings, as a stage for speeches against the Vietnam War. The lipstick originally had a soft, inflatable vinyl tip that was meant to be pumped up; it sagged. Oldenburg took it away the next year and remade it in steel and aluminum; Yale accepted the new version in ${M.LIPSTICK.remade}, and it now stands in a residential college courtyard.</p>
      <p>Oldenburg was a <b>Pop</b> artist known for colossal, soft or enlarged everyday things. Here a cosmetic, a feminine and erotic sign, rides a war machine: “make love, not war.”</p>
      <p>On the exam: purpose and audience (a protest monument, an unsanctioned gift); public sculpture; Pop.</p>
      <p>The figure: ${blue('the caterpillar tracks')}, and ${red('the lipstick')} rising.</p>`,
    fig: 'Lipstick on a tank',
  },
  // ---------- 4.3 ----------
  {
    kicker: '4.3', title: 'Still Life in Studio', sub: 'Louis-Jacques-Mandé Daguerre: an early daguerreotype', ...S(110),
    body: `
      ${plate(110)}
      <p class="lede">Plaster casts, a wicker-covered bottle, a framed picture: one of the first successful daguerreotypes, made in ${M.DAGUERRE.made}.</p>
      <p>A <b>daguerreotype</b> is a single, unique image on a silver-plated copper plate. The plate was made light-sensitive with iodine vapour and exposed in a camera; the invisible image was developed with mercury fumes and fixed with salt. It cannot be copied: there is no negative. The detail is astonishing; the surface is a mirror.</p>
      <p>Exposures then took minutes, so the subject had to hold still: plaster casts were ideal, and the arrangement of classical fragments imitates a painted still life, claiming a place in art’s tradition. The process was announced in 1839 and made public by the French state in August ${M.DAGUERRE.public}, as a gift to the world.</p>
      <p>On the exam: the new medium of photography; how a technique shapes subject and composition.</p>
      <p>The figure: light from ${blue('the still life')} through the lens onto ${red('the plate')}, upside down.</p>`,
    fig: 'Light onto a silvered plate',
  },
  {
    kicker: '4.3', title: 'Nadar Raising Photography to the Height of Art', sub: 'Honoré Daumier: a lithograph that jokes about photography', ...S(114),
    body: `
      ${plate(114)}
      <p class="lede">The photographer Nadar, in the basket of a balloon, clutches his hat and his camera over Paris, where every building carries the sign “Photographie.”</p>
      <p>Nadar was the most famous portrait photographer in Paris, and in ${M.NADAR.aerial} he took the first aerial photographs, from a balloon near Paris. Daumier’s caption puns on the debate of the day: was photography an art, or a mechanical trade? Raising it “to the height of art” is a joke: photography has gone up, but only in a balloon; meanwhile it is everywhere, a business.</p>
      <p>Daumier drew it as a <b>lithograph</b>: drawn in greasy crayon on stone, which is wetted and inked so that only the greasy marks print. It was cheap and fast, ideal for the satirical newspapers in which Daumier published thousands of prints for a mass audience.</p>
      <p>On the exam: new media (lithography, photography) and the reception of photography.</p>
      <p>The figure: ${blue('the balloon')} rising over a city of ${red('“Photographie”')} signs.</p>`,
    fig: 'Photographie everywhere',
  },
  {
    kicker: '4.3', title: 'The Horse in Motion', sub: 'Eadweard Muybridge: twelve cameras and a galloping horse', ...S(117, 'muybridge'),
    body: `
      ${plate(117)}
      <p class="lede">Does a galloping horse ever have all four hooves off the ground? Leland Stanford, a former governor of California and racehorse owner, hired the photographer Muybridge to find out.</p>
      <p>At Stanford’s farm in Palo Alto in 1878, Muybridge lined up ${M.MUYBRIDGE.cameras} cameras along the track, each triggered by a thread the horse broke as it ran past, with very fast exposures against a white backdrop. The frames showed that all four hooves do leave the ground, but gathered under the body, not stretched out front and back as painters had shown them for centuries.</p>
      <p>The results were published as cards and in magazines; Muybridge later projected his sequences as moving images, a step toward cinema. Photography here is evidence: it revealed what the eye cannot see, and painters had to change how they drew horses.</p>
      <p>On the exam: photography as a technology of knowledge; series and sequence.</p>
      <p>The figure: ${red('the horse')} running past ${blue(`${M.MUYBRIDGE.cameras} cameras`)}, each frame exposed as it passes.</p>`,
    fig: 'Twelve frames of a gallop',
  },
  {
    kicker: '4.3', title: 'Carson, Pirie, Scott and Company Building', sub: 'Louis Sullivan: a steel frame, honestly shown', ...S(124),
    body: `
      ${plate(124)}
      <p class="lede">A department store in Chicago, ${M.CARSON.floors} stories in its extended form: a <b>steel frame</b> clad in white terra cotta, with wide windows, and a rounded corner tower over the entrance.</p>
      <p>Chicago rebuilt after its great fire of 1871 with a new building type: the steel-frame skyscraper, in which a skeleton carries the weight and walls hang on it. Sullivan let the frame show as a grid; each bay holds a <b>Chicago window</b>, a large fixed pane flanked by narrow sashes that open. He wrote that “form ever follows function.”</p>
      <p>The lower two floors, where shoppers walk past, carry lavish cast-iron <b>ornament</b> of plant forms, framing the display windows and the corner entrance like picture frames: to draw customers in. Above, the plain grid of offices and sales floors. Function shapes each part.</p>
      <p>On the exam: the steel frame and skyscrapers; ornament and function; compare ${work(146).title}.</p>
      <p>The figure raises ${red('the frame')} floor by floor, then the skin and windows, with ${blue('the ornament')} at the base.</p>`,
    fig: 'Frame first, skin after',
  },
  {
    kicker: '4.3', title: 'The Steerage', sub: 'Alfred Stieglitz: a photograph of shapes', ...S(127),
    body: `
      ${plate(127)}
      <p class="lede">On a ship crossing the Atlantic, the passengers of the cheapest class, steerage, crowd the lower deck; above them, on a gangway and an upper deck, others look down.</p>
      <p>Stieglitz took it in 1907 aboard a liner sailing from New York to Europe (so these are mostly people going back, not immigrants arriving). He later said he saw a picture of shapes: the gangway’s diagonal, a funnel, a slanting mast, a straw hat, an iron stair, and the feeling of people. He had only one plate left.</p>
      <p>Stieglitz championed photography as a modern art, in his gallery 291 and his journal <i>Camera Work</i>, where he published this as a <b>photogravure</b> (a photograph printed in ink from an etched plate) in 1911. Its sharp, unmanipulated detail and its formal structure mark a turn from soft-focus Pictorialism to <b>straight photography</b>.</p>
      <p>On the exam: photography as art; the formal reading of a documentary image; class divisions shown in form.</p>
      <p>The figure: ${red('the gangway and its lines')} dividing the ship, ${blue('the upper deck')} above.</p>`,
    fig: 'A ship split in two',
  },
  {
    kicker: '4.3', title: 'The Kiss (Brancusi)', sub: 'Constantin Brancusi: two figures, one block', ...S(129),
    body: `
      ${plate(129)}
      <p class="lede">Two figures in an embrace, made from a single block of stone that is barely changed: their arms wrap round it, their eyes and lips meet at the centre line.</p>
      <p>Brancusi, a Romanian in Paris, had worked briefly in Rodin’s studio and left (“nothing grows under big trees,” he is said to have said). Against modelling in clay, he practised <b>direct carving</b>: cutting the stone himself, respecting its block form and its material. The forms are simplified almost to geometry, close to folk carving and to the art outside Europe that modernists were discovering.</p>
      <p>He made many versions of the theme over decades; one marks a grave in Paris. Compared with Rodin’s famous <i>Kiss</i>, all flesh and passion, Brancusi’s is a block of union and permanence.</p>
      <p>On the exam: materials and technique (direct carving); abstraction in sculpture; compare ${work(128).title} by Klimt, made in the same years.</p>
      <p>The figure brings the two halves together: ${red('the seam where they meet')}, ${blue('the arms')} that bind them.</p>`,
    fig: 'Two halves of one block',
  },
  {
    kicker: '4.3', title: 'Fallingwater', sub: 'Frank Lloyd Wright: a house over a waterfall', ...S(139),
    body: `
      ${plate(139)}
      <p class="lede">A weekend house for the Pittsburgh department-store owner Edgar J. Kaufmann and his family, built over a waterfall on Bear Run in the woods of western Pennsylvania.</p>
      <p>The Kaufmanns expected a house facing the falls; Wright put it on top of them. Broad terraces of <b>reinforced concrete</b> project over the stream as <b>cantilevers</b>, anchored at one end to the rock and to a core of local sandstone; the sound of water fills the house. Stone from the site, a boulder left as the hearth, bands of glass: <b>organic architecture</b>, the building growing from its place.</p>
      <p>The cantilever was a new structural possibility of steel and concrete. The long terraces echo the rock ledges; the horizontal lines recall Wright’s Prairie houses and the influence of Japanese architecture. The cantilevers sagged and later had to be reinforced.</p>
      <p>On the exam: technology and material; architecture and setting; compare ${work(135).title}.</p>
      <p>The figure: ${blue('the stream and the falls')}, and ${red('the terraces')} sliding out over them.</p>`,
    fig: 'Terraces over the falls',
  },
  {
    kicker: '4.3', title: 'Seagram Building', sub: 'Ludwig Mies van der Rohe and Philip Johnson: the glass box perfected', ...S(146),
    body: `
      ${plate(146)}
      <p class="lede">A ${M.SEAGRAM.floors}-story office tower on Park Avenue in New York, about ${M.SEAGRAM.m} m tall, for the Seagram whisky company: a sheer slab of bronze-tinted glass set back behind an open plaza.</p>
      <p>The steel frame is wrapped in a <b>curtain wall</b> of glass that carries no load. Mies added bronze <b>I-beams</b> to the face as mullions: they express the structure behind them, but do no structural work. Setting the tower about ${M.SEAGRAM.back} m back from the avenue gave the city a granite plaza with two pools, a generous gift of land on the most expensive street in the world.</p>
      <p>Phyllis Lambert, the daughter of Seagram’s head, pushed for Mies as architect. The building is the classic of the <b>International Style</b>: “less is more,” proportion, precision, luxury materials. It became the model of the corporate tower worldwide, the corporate patronage the CED describes, and the target of postmodern critics.</p>
      <p>On the exam: steel frame and curtain wall; corporate patronage; compare ${work(124).title} and ${work(152).title}.</p>
      <p>The figure: ${blue('the plaza')} and its setback, and the tower rising with ${red('its bronze mullions')}.</p>`,
    fig: 'A glass tower behind a plaza',
  },
  {
    kicker: '4.3', title: 'Marilyn Diptych', sub: 'Andy Warhol: a star, fifty times', ...S(147),
    body: `
      ${plate(147)}
      <p class="lede">Fifty images of Marilyn Monroe’s face from a publicity photograph: ${M.MARILYN.per} in bright colour on the left panel, ${M.MARILYN.per} in black and white on the right, fading and smeared.</p>
      <p>Warhol made it in the weeks after Monroe’s death in August 1962. He used <b>silkscreen</b> (serigraphy): a photograph transferred to a fine mesh screen, through which ink is pushed onto the canvas, a commercial printing method that let him repeat an image like a product. Colour was laid on in flat, slightly off-register blocks: lips, eyeshadow, hair.</p>
      <p>This is <b>Pop art</b>: images taken from mass media and advertising (the ready images the CED says artists were quick to appropriate). A <b>diptych</b> is a two-panel work, the format of Christian altarpieces: the star as icon. The fading right side has been read as death and the vanishing of the person behind the celebrity.</p>
      <p>On the exam: new media and mass production; appropriation; compare ${work(144).title}.</p>
      <p>The figure: ${red('the colour panel')}, and ${blue('the black-and-white panel')} fading.</p>`,
    fig: 'Colour, and fading',
  },
  {
    kicker: '4.3', title: 'The Bay', sub: 'Helen Frankenthaler: soak-stain', ...S(149),
    body: `
      ${plate(149)}
      <p class="lede">A large field of blue, with greens and other colours at its edges, on a canvas about two metres square: colour itself as the subject.</p>
      <p>Frankenthaler laid unprimed cotton canvas on the floor and poured thinned paint onto it, guiding it by tilting the canvas and with sponges. The paint soaks into the fabric instead of sitting on top: the <b>soak-stain</b> technique, which she invented in 1952 (with oil thinned with turpentine) and here uses with acrylic, which does not stain the canvas brown. Colour and canvas become one, flat and luminous.</p>
      <p>Her work led to <b>Color Field</b> painting, a second generation after Abstract Expressionism; Morris Louis and Kenneth Noland took up her method after seeing her studio. The title suggests a landscape, but the painting is not of one.</p>
      <p>On the exam: material and process (acrylic, unprimed canvas); women artists in postwar American art; compare ${work(145).title}.</p>
      <p>The figure: ${red('the pour')} onto raw canvas, and ${blue('the stain')} spreading.</p>`,
    fig: 'Paint into the canvas',
  },
  // ---------- 4.4 ----------
  {
    kicker: '4.4', title: 'The Two Fridas', sub: 'Frida Kahlo: a divided self', ...S(140),
    body: `
      ${plate(140)}
      <p class="lede">Two Fridas sit side by side holding hands under a stormy sky. One wears a white European dress; the other a <b>Tehuana</b> dress from Oaxaca. Their hearts are exposed and joined by a vein.</p>
      <p>The Mexican Frida holds a tiny portrait of Diego Rivera as a child, from which the vein runs; the European Frida’s heart is cut open, and she clamps the severed vein with surgical forceps, but blood drips onto her white dress. Kahlo painted it in 1939, the year she and Rivera divorced, and her life gives the picture its most common reading: the self Diego loved and the self he rejected.</p>
      <p>Other interpretations: her mixed heritage (a German father, a Mexican mother of Indigenous and Spanish descent); <b>Mexicanidad</b>, the pride in Mexican culture after the Revolution; her lifelong bodily pain. The Surrealists claimed her; she said she painted her own reality, not dreams. Readings based on her biography have been questioned too, as a way of reducing a woman artist to her life.</p>
      <p>On the exam: how interpretations are built from form, content and context.</p>
      <p>The figure: ${red('the shared vein')} joining the two hearts, ${blue('Diego’s portrait')}.</p>`,
    fig: 'Two hearts, one vein',
  },
  {
    kicker: '4.4', title: 'Narcissus Garden', sub: 'Yayoi Kusama: mirror balls for sale', ...S(148),
    body: `
      ${plate(148)}
      <p class="lede">At the ${M.NARCISSUS.year} Venice Biennale, uninvited, Kusama laid ${M.NARCISSUS.balls.toLocaleString('en-US')} plastic mirror balls on the lawn outside the Italian Pavilion and, in a gold kimono, offered them for ${M.NARCISSUS.lire.toLocaleString('en-US')} lire each beside a sign: “Your Narcissism for Sale.”</p>
      <p>Every ball reflects the viewer and the others: the myth of Narcissus, who fell in love with his own reflection. Officials stopped the selling. The work was both an <b>installation</b> and a <b>performance</b>, and a critique: of the art market that turns art into a commodity, of the vanity of the art world, and of the attention an artist must win.</p>
      <p>Kusama, a Japanese artist then working in New York, was a woman and an outsider in a world of male stars. How the work is read has changed: at the time it was taken as publicity, a stunt; later as an early work of institutional critique; since, it has been remade many times, in stainless steel, in museums that now celebrate her, which adds its own irony.</p>
      <p>On the exam: performance and installation; changing interpretations; the art market.</p>
      <p>The figure: ${blue('the field of mirror balls')}, ${red('the artist and her sign')}.</p>`,
    fig: 'Mirror balls on the lawn',
  },
  {
    kicker: '4.4', title: 'Spiral Jetty', sub: 'Robert Smithson: a coil of rock in a salt lake', ...S(151),
    body: `
      ${plate(151)}
      <p class="lede">From the shore at Rozel Point on the Great Salt Lake in Utah, a road of black basalt and earth runs out into the red-tinged water and curls counterclockwise into a coil about ${M.JETTY.ft.toLocaleString('en-US')} feet long and ${M.JETTY.wide} feet wide.</p>
      <p>Smithson built it in April ${M.JETTY.built} with dump trucks and a loader, moving about ${M.JETTY.tons.toLocaleString('en-US')} tons of rock: an <b>earthwork</b>, made with industrial machinery in the landscape itself, outside the gallery and the market. He also made a film and an essay about it, through which most people first knew it.</p>
      <p>He chose the site for its colour (salt-loving algae and bacteria turn the water red), its salt crystals, and a sense of time and decay (<b>entropy</b>), echoed in the spiral. The lake rose and drowned the jetty for most of the years after 1972; when drought brought it back, it was crusted white with salt. Its meaning changes with the water: the work keeps being remade by nature, as Smithson intended.</p>
      <p>On the exam: earth and environmental art; interpretations that change with the work’s condition.</p>
      <p>The figure: ${red('the coil')}, and ${blue('the lake')} rising over it and falling away.</p>`,
    fig: 'The lake drowns it and gives it back',
  },
];

// the plate (breakdown) for every assembly: the red one is the page's subject, the blue the thing set against it
const ofWork = n => [['date', work(n).date], ['medium', work(n).medium]];
const P = (n, text, facts) => ({ text, facts: facts || (() => ofWork(n)) });
export const PLATES = {
  ...Object.fromEntries(M.TOPICS.map((T, i) => [`t${i + 1}`, P(0, `Topic ${T.t}, ${T.name}: works ${T.works.join(', ')}.`, s => [['year', `${Math.round(M.tlYear(M.U(s, 'cover')))}`], ['works', `${T.works.length}`]])])),
  sorjuana: P(99, 'Sor Juana at her table: the nun’s badge with the Annunciation on her chest, a hand on an open book, inkwell and quill.'),
  sorjuana2: P(99, 'Her library: shelves of books on theology, science and philosophy, the learning she was famous for.', () => [['died', `${M.SORJUANA.died}`]]),
  orrery: P(100, 'The orrery: a model of the solar system on brass arms, with a lamp for the Sun hidden behind a boy.', s => [['turn', `${Math.round(100 * M.U(s, 'orrery'))}% of a loop`]]),
  orrery2: P(100, 'The audience: children, adults, a note-taker, each face lit from the centre, each responding differently. The lecturer stands at the back.'),
  swing: P(101, 'The woman in pink silk, swinging up; her slipper flies off toward the statue of Cupid.'),
  swing2: P(101, 'The young man in the bushes, looking up: the secret the Cupid hushes.'),
  monticello: P(102, 'The dome on its octagonal drum, over the west front: a Roman form, by way of Palladio.', () => [['begun', `${M.MONTICELLO.begun}`], ['remodelled', `${M.MONTICELLO.remodel}–${M.MONTICELLO.done}`]]),
  monticello2: P(102, `The portico: ${M.MONTICELLO.columns} Doric columns and a pediment, a temple front for a republican house.`),
  horatii: P(103, `The three brothers’ arms converge on the ${M.HORATII.brothers} swords their father holds up: the oath to Rome.`, () => [['Salon', `${M.HORATII.salon}`], ['medium', work(103).medium]]),
  horatii2: P(103, 'The women, curved and collapsed: a sister engaged to an enemy, a wife who is an enemy’s sister. Feeling, set against duty.'),
  washington: P(104, 'Washington in his uniform, in contrapposto, holding a cane: a portrait from life, measured by Houdon at Mount Vernon.', () => [['commissioned', `${M.HOUDON.asked}`], ['Houdon’s visit', `${M.HOUDON.visit}`]]),
  fasces: P(104, `The fasces: ${M.HOUDON.rods} rods bound together, a Roman sign of authority, one rod for each of the original states.`, () => [['rods', `${M.HOUDON.rods}`]]),
  washington2: P(104, 'The plow behind him: Cincinnatus, the Roman who went back to his farm after saving the state.'),
  vigee: P(105, 'The painter at work, brush raised, looking out: a woman claiming the role of professional artist.', () => [['left France', `${M.VIGEE.fled}`], ['medium', work(105).medium]]),
  vigee2: P(105, 'The canvas on the easel: a portrait of Marie Antoinette, whom she had painted many times.'),
  odalisque: P(107, 'The back Ingres painted: lengthened for the sake of the curve.', () => [['Salon', `${M.ODALISQUE.salon}`], ['medium', work(107).medium]]),
  odalisque2: P(107, 'A back of ordinary length, for comparison, and the Orientalist props: the fan and the hookah.'),
  liberty: P(108, 'Liberty: Phrygian cap, bare breast, musket with bayonet; the apex of a pyramid of bodies.', () => [['July Revolution', `${M.JULY.days} days, ${M.JULY.year}`]]),
  liberty2: P(108, 'The tricolor and the towers of Notre-Dame: this is Paris, in July 1830.'),
  westminster: P(112, 'Pugin’s Gothic detail: buttresses, pinnacles and tracery over every surface.', s => [['fire', `${M.WESTMINSTER.fire}`], ['competition won', `${M.WESTMINSTER.won}`]]),
  westminster2: P(112, 'Barry’s plan: a regular footprint, symmetrical about the Central Lobby.'),
  stonebreakers: P(113, 'The old man, kneeling, breaking stones: life-size, his face hidden.', () => [['destroyed', `${M.STONE.lost}`]]),
  stonebreakers2: P(113, 'The boy, carrying a basket of stones: the old man’s past, or the boy’s future.'),
  lazare: P(116, 'The train shed: iron trusses and glass, the architecture of the railway age.', () => [['canvases of the station', `about ${M.LAZARE.canvases}`], ['year', `${M.LAZARE.show}`]]),
  lazare2: P(116, 'Steam and smoke: blue, violet and white, laid on in quick strokes.'),
  velasco: P(118, 'Mexico City in its valley, seen from far above: the capital of the Aztecs and of the nation.'),
  velasco2: P(118, 'Lake Texcoco, what remained of the lake on which Tenochtitlan was built.'),
  starry: P(120, `The sky: the swirl, ${M.STARRY.stars} stars in their halos, the crescent moon.`, () => [['stars', `${M.STARRY.stars}`], ['medium', work(120).medium]]),
  starry2: P(120, 'The cypress, a dark flame from earth to sky, and the village steeple.'),
  coiffure: P(121, 'Drypoint: lines scratched into the copper plate with a needle, with a soft burr.', () => [['set', `${M.CASSATT.set} prints`], ['Japanese show', `${M.CASSATT.show}`]]),
  coiffure2: P(121, 'Aquatint: an acid-resistant resin dusted on the plate makes even tones; the colours are flat, as in ukiyo-e.'),
  scream: P(122, 'The figure: a wavering body, a skull-like face, hands to the head.'),
  scream2: P(122, 'The sky and the fjord, swirling bands of colour that carry the scream through nature.'),
  gauguin: P(123, 'The reading, right to left: a baby, a figure picking fruit, an old woman near death.', () => [['size', `about ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm`]]),
  gauguin2: P(123, 'The idol, a blue god with raised arms: the “Beyond.”'),
  victoire: P(125, 'Mont Sainte-Victoire: the mountain Cézanne painted again and again.', () => [['painted', `more than ${M.CEZANNE.times} times`]]),
  victoire2: P(125, 'Patches of colour laid as planes: warm ones advance, cool ones recede.'),
  demoiselles: P(126, 'The faces at the right, like African masks seen at the Trocadéro museum.', () => [['size', `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm`], ['first shown', `${M.DEMOISELLES.shown}`]]),
  demoiselles2: P(126, 'The faces at the left and centre, after ancient Iberian sculpture.'),
  klimt: P(128, 'The man’s robe: black and white rectangles.', () => [['size', `${M.KLIMT.cm} × ${M.KLIMT.cm} cm`], ['medium', work(128).medium]]),
  klimt2: P(128, 'The woman’s robe: circles and flowers, as she kneels at the meadow’s edge.'),
  portuguese: P(130, 'Stenciled letters and numbers: flat signs on the surface of a shattered space.'),
  portuguese2: P(130, 'The guitarist: a pyramid of facets, the sound hole and strings just visible.'),
  goldfish: P(131, `${M.GOLDFISH.fish} goldfish, red-orange, in a bowl seen from the side.`, () => [['fish', `${M.GOLDFISH.fish}`]]),
  goldfish2: P(131, 'The tabletop seen from above, tipped toward us, and the green plants: red’s complement.'),
  kandinsky: P(132, 'Warm colours: loud, advancing, like brass.'),
  kandinsky2: P(132, 'Cool colours: deep, receding, like a cello.'),
  kirchner: P(133, 'The stump: the painting hand cut off, a metaphor for what the war did to him.'),
  kirchner2: P(133, 'The uniform: Kirchner volunteered in 1915 and broke down in training.'),
  mondrian: P(136, 'The large red square at the upper right.'),
  mondrian2: P(136, 'The small blue square and the sliver of yellow: small, intense fields that balance the red.'),
  jungle: P(142, 'Mask-like faces on hybrid bodies: Afro-Cuban spirits in the cane.'),
  jungle2: P(142, 'Sugarcane: the crop of Cuba’s colonial plantations.'),
  newcastle: P(152, 'The arched screen: a flat front, held off the house, a sign of “house” and of history.'),
  newcastle2: P(152, 'The house behind: a wide shingled gable, wood frame and stucco.'),
  goya: P(106, 'The victim, bound and blindfolded, about to be shot.', () => [['published', `${M.GOYA.published}`], ['plates', `${M.GOYA.plates}`]]),
  goya2: P(106, 'The rifles of the firing squad, pushing in from the edge, their bearers unseen.'),
  oxbow: P(109, 'The settled valley: farms and the oxbow loop of the Connecticut River, in sunlight.'),
  oxbow2: P(109, 'The wilderness: forest, a blasted tree, the storm moving off.'),
  slaveship: P(111, `Shackled limbs in the water: the Zong massacre of ${M.ZONG.year}, about ${M.ZONG.dead} people thrown overboard.`, () => [['Zong', `${M.ZONG.year}`], ['shown', `Royal Academy, ${M.ZONG.ra}`]]),
  slaveship2: P(111, 'The slave ship, sailing on into the typhoon.'),
  olympia: P(115, 'Olympia’s gaze, straight at the viewer: the client.', () => [['Salon', `${M.OLYMPIA.salon}`], ['after Titian', `${M.OLYMPIA.titian}`]]),
  olympia2: P(115, 'The maid, bringing a client’s flowers.'),
  burghers: P(119, `${M.BURGHERS.men} burghers, each alone, ropes around their necks.`, () => [['siege', `${M.BURGHERS.siege}`], ['unveiled', `${M.BURGHERS.unveiled}`]]),
  burghers2: P(119, `The high pedestal the city used in ${M.BURGHERS.unveiled}; Rodin wanted the figures at ground level.`),
  kollwitz: P(134, `Karl Liebknecht, laid out dead, January ${M.KOLLWITZ.murdered}.`),
  kollwitz2: P(134, 'The mourners: workers bending over him, as at a Lamentation.'),
  savoye: P(135, 'Pilotis: thin reinforced-concrete posts that lift the house and carry it.', s => [['point', M.FIVE[Math.min(4, Math.floor(M.U(s, 'savoye') / 0.18))]]]),
  savoye2: P(135, 'The ribbon window: possible because the facade carries no weight.'),
  stepanova: P(137, 'The portrait of Lenin, cut out and set above the rest.', () => [['plan', `${M.PLAN.from}–${M.PLAN.to}`]]),
  stepanova2: P(137, 'Photographs of crowds, factories and workers, cut out and joined: photomontage.'),
  fur: P(138, 'The fur of a Chinese gazelle, glued over cup, saucer and spoon.'),
  fur2: P(138, 'An ordinary cup, saucer and spoon, bought in a Paris shop.'),
  migration: P(141, `Panel ${M.MIGRATION.n}: a rope dividing a dining room, discrimination in the North.`, () => [['panels', `${M.MIGRATION.panels}`], ['panel', `${M.MIGRATION.n}`]]),
  migration2: P(141, `All ${M.MIGRATION.panels} panels, painted together one colour at a time.`, s => [['colour', `${Math.min(M.MIGRATION.colors, 1 + Math.floor(M.U(s, 'migration') * M.MIGRATION.colors))} of ${M.MIGRATION.colors} (schematic)`]]),
  alameda: P(143, 'La Catrina, Posada’s skeleton in fine clothes, at the centre.', () => [['size', `about ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m`]]),
  alameda2: P(143, 'Rivera as a boy, with Frida Kahlo behind him and Posada beside La Catrina.'),
  fountain: P(144, `The readymade, turned on its back and signed “R. Mutt ${M.FOUNTAIN.first}.”`, () => [['submitted', `${M.FOUNTAIN.first}`], ['this version', `${M.FOUNTAIN.second}`]]),
  fountain2: P(144, 'The wall it was made to hang on: as a plumbing fixture it faces out from a wall, not up.'),
  woman: P(145, 'The grin of teeth and the slashing strokes of red.'),
  woman2: P(145, 'The worked surface: two years of painting, scraping and repainting.'),
  lipstick: P(150, 'The lipstick, rising; its first tip was inflatable vinyl and sagged.', () => [['installed', `${M.LIPSTICK.installed}`], ['remade', `${M.LIPSTICK.remade}`]]),
  lipstick2: P(150, 'The caterpillar tracks of a tank: the war under the lipstick.'),
  daguerre: P(110, 'The camera and the silvered copper plate: one unique image, no negative.', () => [['made', `${M.DAGUERRE.made}`], ['made public', `${M.DAGUERRE.public}`]]),
  daguerre2: P(110, 'The still life: plaster casts that hold still through an exposure of minutes.'),
  nadar: P(114, 'Every building in Paris labelled “Photographie”: the new trade, everywhere.'),
  nadar2: P(114, `Nadar’s balloon: he took the first aerial photographs in ${M.NADAR.aerial}.`, () => [['aerial photographs', `${M.NADAR.aerial}`]]),
  muybridge: P(117, 'The horse at a gallop: all four hooves leave the ground, gathered under the body.'),
  muybridge2: P(117, `The ${M.MUYBRIDGE.cameras} cameras, each tripped by a thread as the horse ran past.`, () => [['cameras', `${M.MUYBRIDGE.cameras}`]]),
  carson: P(124, 'The steel frame: columns and beams that carry the weight, shown as a grid.', () => [['stories', `${M.CARSON.floors}`]]),
  carson2: P(124, 'The cast-iron ornament over the shop windows and the corner entrance.'),
  steerage: P(127, 'The gangway, the mast and the stair: the shapes Stieglitz said he saw.'),
  steerage2: P(127, 'The upper deck, looking down on steerage.'),
  brancusi: P(129, 'The line where the two figures meet: eyes, lips, the block undivided.'),
  brancusi2: P(129, 'The arms, one band wrapping both figures.'),
  fallingwater: P(139, 'The cantilevered terraces: reinforced concrete anchored at one end, reaching out over the stream.'),
  fallingwater2: P(139, 'Bear Run and its waterfall, under the house.'),
  seagram: P(146, 'The bronze I-beam mullions: they show the frame behind the glass but carry nothing.', () => [['stories', `${M.SEAGRAM.floors}`], ['height', `about ${M.SEAGRAM.m} m`]]),
  seagram2: P(146, `The plaza and its pools: the tower set back about ${M.SEAGRAM.back} m from Park Avenue.`, () => [['setback', `about ${M.SEAGRAM.back} m`]]),
  marilyn: P(147, `${M.MARILYN.per} faces in colour, silkscreened, colour in flat blocks.`),
  marilyn2: P(147, `${M.MARILYN.per} faces in black and white, fading and smeared.`),
  bay: P(149, 'The pour: thinned acrylic onto unprimed canvas on the floor.'),
  bay2: P(149, 'The stain: colour soaked into the weave, not lying on it.'),
  fridas: P(140, 'The vein that joins their hearts, cut and clamped, dripping on the white dress.'),
  fridas2: P(140, 'A tiny portrait of Diego Rivera as a child, held by the Mexican Frida.'),
  narcissus: P(148, `Kusama and her sign, “Your Narcissism for Sale”: ${M.NARCISSUS.lire.toLocaleString('en-US')} lire a ball.`, () => [['year', `${M.NARCISSUS.year}`]]),
  narcissus2: P(148, `${M.NARCISSUS.balls.toLocaleString('en-US')} mirror balls on the lawn, each reflecting the viewer.`, () => [['balls', M.NARCISSUS.balls.toLocaleString('en-US')]]),
  jetty: P(151, `The coil: about ${M.JETTY.ft.toLocaleString('en-US')} ft long, ${M.JETTY.wide} ft wide, ${M.JETTY.tons.toLocaleString('en-US')} tons of basalt and earth.`, () => [['length', `about ${M.JETTY.ft.toLocaleString('en-US')} ft`], ['built', `April ${M.JETTY.built}`]]),
  jetty2: P(151, 'The Great Salt Lake, whose level drowns the jetty and gives it back.', s => [['lake', M.lakeLevel(M.U(s, 'jetty')) > 0.6 ? 'high' : M.lakeLevel(M.U(s, 'jetty')) < 0.25 ? 'low' : 'changing']]),
};
