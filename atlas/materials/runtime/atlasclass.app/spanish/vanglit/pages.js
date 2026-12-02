// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Public-domain poems (Lorca's 1928 romance, Storni's 1919 poem) are
// quoted whole from the first editions named in model.js. The copyrighted works of the unit (La casa de Bernarda Alba,
// Dragún, Neruda, Guillén, Morejón, Julia de Burgos) are described in Atlas's own words, with at most one line quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an answer, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Teatro y poesía del siglo XX', sub: 'the stage, the ballad and the divided self',
    body: `
      <p class="lede">Unit 6 of the course gathers eight works written between ${W.storni.year} and ${W.morejon.year}, from Madrid and Granada to Havana, San Juan and Buenos Aires: two plays and six poems. They come from a century of avant-gardes, civil war, dictatorship and revolution.</p>
      <p>The figure runs the century along a line and pins each work where it was written. In Spain, the poets of the 1920s (later called the <i>Generación del 27</i>) joined old Spanish forms such as the ballad to the startling images of the avant-garde (<i>las vanguardias</i>). Federico García Lorca was one of them. The Spanish Civil War (${M.WAR[0]}–${M.WAR[1]}) ended that world: Lorca was shot near Granada in ${M.LORCA_DIED}, weeks after finishing <i>La casa de Bernarda Alba</i>. In the Caribbean, Nicolás Guillén and, later, Nancy Morejón wrote the African half of Cuban history into its poetry; in ${M.REVOLUTION} the Cuban Revolution took power. Women poets (Alfonsina Storni in Argentina, Julia de Burgos in Puerto Rico) questioned the roles their societies wrote for them.</p>
      <p>The works on the required list: Lorca’s <i>La casa de Bernarda Alba</i> and “Prendimiento de Antoñito el Camborio en el camino de Sevilla”; Osvaldo Dragún’s <i>El hombre que se convirtió en perro</i>; Pablo Neruda’s “Walking around”; Guillén’s “Balada de los dos abuelos”; Morejón’s “Mujer negra”; Burgos’s “A Julia de Burgos”; Storni’s “Peso ancestral”.</p>
      <p>The themes that run through them are the CED’s: <i>la construcción del género</i> (the construction of gender) and <i>el sistema patriarcal</i>; <i>las sociedades en contacto</i> (societies in contact); <i>las relaciones de poder</i> (power); <i>la dualidad del ser</i> (the divided self). Plays bring their own terms: <i>acotaciones</i> (stage directions), <i>público</i> (audience), <i>acto</i>, <i>tragedia</i>, <i>las tres unidades</i> (the three unities).</p>`,
    cam: { target: [ST.map - 1, 0, 4], az: 0, el: 58, dist: 92 }, lit: 'works', look: {}, scene: 'map',
    fig: 'Eight works on the map and the century',
  },
  {
    kicker: '2.E', title: 'La casa de Bernarda Alba', sub: 'a house of women, a mother’s rule and the price of honor',
    body: `
      <p class="lede">Lorca finished <i>La casa de Bernarda Alba</i>, a tragedy in ${M.ACTS} acts subtitled “drama de mujeres en los pueblos de España”, in June ${M.LORCA_DIED}, two months before he was killed. It was first staged in Buenos Aires in ${M.PREMIERE}. (The play is still under copyright, so it is described here, not quoted.)</p>
      <p>The plot is simple. After her second husband’s funeral, Bernarda, ${M.BERNARDA_AGE}, shuts herself and her five unmarried daughters inside the house for ${M.MOURNING_YEARS} years of mourning (<i>luto</i>). The eldest, Angustias (${M.DAUGHTERS[0][1]}), has inherited money from her father, so Pepe el Romano, a young man of the village, is to marry her. But he courts the youngest, Adela (${M.DAUGHTERS[4][1]}), at her window at night. Martirio, who loves him too, watches. When Adela defies her mother and breaks her cane, Bernarda fires at Pepe; Martirio says he is dead; Adela hangs herself. Bernarda orders that her daughter be dressed as a virgin, and closes the play by demanding silence.</p>
      <p>Read it as theater. The <b>setting</b> never changes: one house, its white walls, its barred windows. Lorca keeps close to <i>las tres unidades</i> (one place, a short span of time, one action), so the audience is shut in with the women. The men never appear: Pepe el Romano is only talked about, a presence on the other side of the walls. The stage directions (<i>acotaciones</i>) and objects become <b>symbols</b>: Bernarda’s cane (<i>el bastón</i>) for her authority, Adela’s green dress for desire and defiance, the stallion kicking the walls in Act III for the passion the house cannot hold.</p>
      <p>The themes are the CED’s <i>sistema patriarcal</i> and <i>construcción del género</i>: a woman enforces the rules of a male honor code on her own daughters, and cares above all for what the neighbors will say (<i>la imagen pública y la imagen privada</i>). Its <i>falla trágica</i> (tragic flaw) is Bernarda’s pride; its last word is her command: “¡Silencio!”</p>
      ${essay('En <i>La casa de Bernarda Alba</i>, Lorca convierte la casa cerrada en el símbolo de una sociedad que sacrifica el deseo de las mujeres a la apariencia del honor.')}`,
    cam: { target: [ST.house, 1.8, 0], az: -6, el: 22, dist: 40 }, lit: 'bernarda', look: {}, scene: 'house',
    fig: 'The white house and the daughter at the door',
  },
  {
    kicker: '1.E', title: 'El hombre que se convirtió en perro', sub: 'Dragún’s story for actors: poverty that turns a man into a dog',
    body: `
      <p class="lede">The Argentine playwright Osvaldo Dragún wrote <i>El hombre que se convirtió en perro</i> as one of his <i>Historias para ser contadas</i> (${W.dragun.year}), short plays “to be told”. (Copyrighted: described here.)</p>
      <p>Its form is the first thing to see. There are ${M.ACTORS} performers, three actors and an actress; they come onto a bare stage and tell the audience they will tell a story. They play every part between them, changing roles in front of us: the man, his wife, the bosses, the night watchman, the narrators. Nothing pretends to be real. The CED’s terms here are <i>personaje</i>, <i>ambiente</i>, <i>acotaciones</i>, <i>público</i>, <i>diálogo</i>, <i>ironía</i>, <i>sátira</i> and <i>hipérbole</i>.</p>
      <p>The story: a man looking for work finds none, until a factory offers him the job of its watchdog, which has died. He takes it, because the family needs the money, and it still pays too little to live on. He sleeps in the kennel, gets used to bones, learns to walk on all fours and to bark, and little by little stops being able to be anything else. In the end he cannot face his pregnant wife and runs off barking.</p>
      <p>The play belongs to the <b>theater of the absurd</b> (<i>teatro del absurdo</i>): an impossible event told with flat, everyday logic. The exaggeration (<i>hipérbole</i>) is the point. Literally becoming a dog is how Dragún shows what a degrading job and the fear of poverty do to a person. The bosses’ politeness is <i>ironía</i>; the whole is <i>sátira</i> of a society that values work over the worker. The CED pairs it with themes of <i>las divisiones socioeconómicas</i> and <i>las relaciones de poder</i>, and compares it with <i>Lazarillo de Tormes</i>, another story of hunger and masters.</p>
      ${essay('Dragún usa la hipérbole del teatro del absurdo para mostrar que un trabajo degradante puede quitarle a un hombre su humanidad.')}`,
    cam: { target: [ST.dog, 1.6, 0], az: -8, el: 20, dist: 36 }, lit: 'man', look: {}, scene: 'dog',
    fig: 'A man, a kennel and the actors who tell it',
  },
  {
    kicker: '1.B', title: 'Prendimiento de Antoñito el Camborio', sub: 'Lorca’s gypsy ballad: a proud man arrested on the road',
    body: `
      <p class="lede">The <i>Romancero gitano</i> (${W.lorca1.year}) retells the Andalusian Roma (<i>gitanos</i>) in the old ballad form of the <i>romance</i>, with images no medieval singer would have made. This one, dedicated to the actress Margarita Xirgu, tells one arrest.</p>
      ${poem(M.ROMANCE, 'Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>Romancero gitano</i> (1928)')}
      <p>The story is a <i>romance</i>’s: it starts in the middle (<i>in medias res</i>), on the road, with a name, a family (“hijo y nieto de Camborios”) and a willow cane. Antonio is graceful, idle and proud: he throws lemons into the river until the water turns gold. Then, “bajo las ramas de un olmo”, the rural Civil Guard takes him “codo con codo”, arms tied. When he comes back into the poem he is “sin vara de mimbre / entre los cinco tricornios”.</p>
      <p>Who speaks the third section is left open: the Guard mocking him, the voice of his people, or the poet. Either way it accuses Antonio of not being a true Camborio, who would have fought (“una fuente / de sangre con cinco chorros”). “¡Se acabaron los gitanos / que iban por el monte solos!” mourns a freer, older world; the knives “tiritando bajo el polvo” are its lost courage.</p>
      <p>The theme is the CED’s <i>las relaciones de poder</i> and <i>las sociedades en contacto</i>: the state, in its tricorn hats, against a marginal people. The ending says it with irony: the guards “beben limonada todos”, while the sky “reluce / como la grupa de un potro”, as free as Antonio is not.</p>
      ${essay('Lorca enfrenta la libertad orgullosa del gitano con el orden de la Guardia Civil, y la detención de Antonio se vuelve la derrota de todo un pueblo.')}`,
    cam: { target: [ST.road, 1.2, 0], az: -6, el: 26, dist: 50 }, lit: 'antonio', look: {}, scene: 'road',
    fig: 'The road to Seville, the elm and five guards',
  },
  {
    kicker: '1.C', title: 'The romance and its sound', sub: 'eight syllables, and one vowel sound on every even line',
    body: `
      <p class="lede">A <i>romance</i> is a poem of any length in octosyllables (<i>versos octosílabos</i>), with <i>rima asonante</i> (assonance: the same vowels from the last stressed one on) on the even lines and the odd lines left free (<i>verso blanco</i>). It is Spain’s oldest popular form, the form of the medieval “Romance de la pérdida de Alhama” (Unit 1).</p>
      <p><b>Count the syllables</b> as the figure does. “${M.OCTO.syl.join('-')}”: ${M.OCTO.syl.length}. The last stress falls on the ${M.OCTO.stress}th syllable, “-re-”, so the line is <i>llano</i> and counts as written. “${M.OCTO2.syl.join('-')}” is also ${M.OCTO2.syl.length}, because “-jo y” join in one syllable: a <i>sinalefa</i> (two vowels across a word boundary sound as one).</p>
      <p><b>Hear the assonance.</b> The even lines end Camborios, toros, garboso, ojos, redondos, oro, olmo, codo: all stressed ó then o (${M.ASSONANCE}). The poem keeps that sound to its last word, “potro”. The odd lines (Heredia, mimbre, luna, bucles) don’t rhyme at all.</p>
      <p>Why it matters for analysis: the steady eight-syllable beat and the returning ó-o give the poem the sound of an old ballad sung aloud (<i>la tradición oral</i>), while its images are new: a man “moreno de verde luna”, an evening “colgada a un hombro”. That blend of popular form and avant-garde metaphor is Lorca’s mark, and a clue in any question that asks you to name the period.</p>
      <p>Other CED terms for this poem: <i>voz poética</i> (the speaker), <i>símbolo</i>, <i>imagen</i>, <i>alusión</i>, <i>ambigüedad</i> (who mocks Antonio?), <i>verosimilitud</i>.</p>`,
    cam: { target: [ST.meter - 1.5, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'count', look: {}, scene: 'meter',
    fig: 'Counting the octosílabo; tying the assonance',
  },
  {
    kicker: '1.F', title: 'Walking around', sub: 'Neruda: a man tired of being a man',
    body: `
      <p class="lede">Pablo Neruda, from Chile, wrote “Walking around” (in <i>Residencia en la tierra</i>, Madrid, ${W.neruda.year}) in his years as a consul abroad. The poem is under copyright; its famous first line is “Sucede que me canso de ser hombre.”</p>
      <p>The speaker walks through a city: into tailor shops and cinemas, past barbers, hospitals, orthopedic shops, doorways and windows. Nothing he sees is beautiful and none of it is his: the city appears as a list of things for sale and of bodies and clothes without people in them. He wishes for violence and for escape, and the images grow more disturbing as he walks.</p>
      <p>The devices make the alienation felt. <b>Free verse</b> (<i>verso libre</i>): long, unrhymed lines that move like a tired walk. <b>Anaphora</b> (<i>anáfora</i>): line after line opens with the same “Sucede que…”, so the poem keeps starting over and getting nowhere. <b>Enumeration</b> (<i>enumeración</i>) with no conjunctions (<i>asíndeton</i>) or with too many (<i>polisíndeton</i>), piling up things. <b>Surreal images</b> (<i>imágenes</i>) of the body in pieces, which show a self falling apart in the modern city.</p>
      <p>The CED’s theme is <i>la dualidad del ser</i> and <i>la construcción de la realidad</i>: the self as a stranger in its own body and its own city. The English title is itself a clue: the speaker is a foreigner, wandering without purpose.</p>
      ${essay('En “Walking around”, la anáfora y la enumeración convierten el paseo por la ciudad en una experiencia de alienación.')}`,
    cam: { target: [ST.city - 2, 1.6, 0], az: -10, el: 26, dist: 48 }, lit: 'walker', look: {}, scene: 'city',
    fig: 'A man walking a street of shops',
  },
  {
    kicker: '2.A', title: 'Guillén and Morejón: the African in Cuba', sub: 'two grandfathers, and a woman who crosses the centuries',
    body: `
      <p class="lede">Two Cuban poems put the African roots of the Caribbean at the center of its history. Both are under copyright, so they are described here.</p>
      <p><b>Nicolás Guillén, “Balada de los dos abuelos” (${W.guillen.year}).</b> It opens “Sombras que sólo yo veo”: the speaker is accompanied by two grandfathers, one African and one Spanish. Each is drawn with his own images (the drum, the jungle and the chains of the slave ship for one; the armor, the gold and the trade for the other) and his own pain. The poem moves from their history of conquest and slavery to the moment the speaker brings them together, and they embrace and sing. The <i>mestizaje</i> of Cuba (its mixed African and Spanish inheritance) becomes one living person. Devices: <i>estribillo</i> (refrain), <i>aliteración</i> and <i>elementos auditivos</i> (the sounds of drums), <i>gradación</i>.</p>
      <p><b>Nancy Morejón, “Mujer negra” (${W.morejon.year}).</b> Its first line, “Todavía huelo la espuma del mar que me hicieron atravesar”, starts a history told by one “yo” that speaks for generations of Black women: carried across the Atlantic, enslaved, running away (<i>cimarrona</i>) to the free settlements in the hills, fighting in the wars of independence, and finally coming down from the Sierra with the Revolution. The voice that was owned ends as the owner of its own land and history. Devices: <i>verso libre</i>, <i>gradación</i>, the voice as one woman and many.</p>
      <p>The CED groups them under <i>las sociedades en contacto</i> and <i>el tiempo y el espacio</i>. In a comparison, look at the voice (a grandson who unites two ancestors; a woman who <i>is</i> her ancestors) and at time (a meeting outside history; a march through it).</p>`,
    cam: { target: [ST.abuelos - 0.5, 1.8, 0], az: -4, el: 20, dist: 58 }, lit: 'woman', look: {}, scene: 'abuelos',
    fig: 'Two grandfathers meet; a woman climbs her history',
  },
  {
    kicker: '1.D', title: 'A Julia de Burgos', sub: 'the poet speaks to her other self',
    body: `
      <p class="lede">Julia de Burgos of Puerto Rico published “A Julia de Burgos” in <i>Poema en veinte surcos</i> (${W.burgos.year}). It is under copyright; its first line is “Ya las gentes murmuran que yo soy tu enemiga”.</p>
      <p>The poem is a split in one person, what the CED calls <i>desdoblamiento</i> (doubling). The title names the poet, and the speaker addresses “tú”: the Julia de Burgos that society sees and approves of, a proper lady, a wife who belongs to her husband, dressed and painted for others, ruled by what people will say. The speaker, “yo”, is her true self, the poet: free, owned by no one, made of feeling and thought.</p>
      <p>The structure is a long <b>antithesis</b> (<i>yuxtaposición</i> of opposites): almost every line sets a “tú eres…” against a “yo…”. The imagery sets a cold social doll, curled and painted, against a self that is bare and burning. At the end the two can no longer live together, and the speaker imagines the crowd rising up and herself marching with it while “tú” is left behind.</p>
      <p>Themes: <i>la dualidad del ser</i>, <i>la construcción del género</i> and <i>el sistema patriarcal</i>. The tone (<i>tono</i>) is defiant and scornful toward “tú”. The CED compares the poem with Sor Juana’s “Hombres necios” (Unit 3), Storni’s “Peso ancestral” and Borges’s “Borges y yo” (Unit 7), another self split in two.</p>
      ${essay('Mediante el desdoblamiento del yo y el tú, Julia de Burgos separa la mujer que la sociedad exige de la poeta que ella elige ser.')}`,
    cam: { target: [ST.mirror, 1.6, 0], az: 0, el: 16, dist: 32 }, lit: 'self', look: {}, scene: 'mirror',
    fig: '“Yo” and “tú”, across the mirror',
  },
  {
    kicker: '1.E', title: 'Peso ancestral', sub: 'Storni: the tear of a man who must not cry',
    body: `
      <p class="lede">Alfonsina Storni, born in Switzerland and raised in Argentina, published “Peso ancestral” in <i>Irremediablemente…</i> (${W.storni.year}). It is three short stanzas long.</p>
      ${poem(M.PESO, 'Alfonsina Storni, “Peso ancestral”, <i>Irremediablemente…</i> (Buenos Aires, 1919)')}
      ${listen(M.PESO.filter(l => l).map(l => ['A', l]), { lang: 'es-AR', label: 'Escucha el poema', kind: 'reading', plays: 2 })}
      <p>The poem is an <i>apóstrofe</i>: the speaker, a woman, talks to “tú”, a man. He tells her the men of his family never cried (“Eran de acero”) and, as he says it, he cries. His single tear falls into her mouth, and it is the worst poison she has ever drunk, from so small a cup. In the last stanza she understands what she has swallowed: “Dolor de siglos”, the pain of all the generations of men forbidden to feel, and of the women who bore it with them. Her soul cannot carry “Todo su peso”.</p>
      <p>The form carries the meaning. Three lines of eleven syllables (<i>endecasílabos</i>: “${M.ENDECA.syl.join('-')}”) and then a short line of five (“${M.QUEBRADO.syl.join('-')}”), a <i>pie quebrado</i> (broken foot) that ends each stanza with a blow: “Eran de acero.” “Así pequeño.” “Todo su peso.” The even lines share the assonance é-o (abuelo, acero; veneno, pequeño; beberlo, peso). The repeated “Tú me dijiste” is anaphora; the tear is the poem’s <b>symbol</b> of an inherited code of masculinity.</p>
      <p>Themes: <i>la construcción del género</i> and <i>el sistema patriarcal</i>, here shown hurting both sexes; <i>perspectiva</i>: the man’s pride is seen through the woman who pays for it. The title says the weight is ancestral: carried down, not chosen.</p>
      ${essay('En “Peso ancestral”, Storni convierte una sola lágrima en el símbolo de un dolor heredado por los hombres y soportado por las mujeres.')}`,
    cam: { target: [ST.tear - 3.4, 2.2, 0], az: -4, el: 12, dist: 48 }, lit: 'tear', look: {}, scene: 'tear',
    fig: 'Men of steel, one tear, the weight of centuries',
  },
  {
    kicker: '2.C', title: 'On the exam: the text explanation', sub: 'name the author and the period; explain the theme',
    body: `
      <p class="lede">Free-response question 1 (about ${M.EXAM.q1Min} minutes, ${M.EXAM.q1Pct}% of the score, ${M.EXAM.q1Pts} points) gives you an excerpt from a required work, without its title or author. In one paragraph, in Spanish, you identify the author and the period, and explain how a named theme develops in the excerpt and in the work as a whole.</p>
      <p>Take the third section of “Prendimiento” as the figure does. <b>Clues of form</b>: octosyllables and ó-o assonance on the even lines, so a <i>romance</i>. <b>Clues of world</b>: gitanos, the Guardia Civil, Seville. <b>Clues of style</b>: a knife that shivers, a sky like a colt’s back: avant-garde images in a popular form. Together they point to Lorca and the <i>Romancero gitano</i>, ${W.lorca1.year}: the avant-gardes, the <i>Generación del 27</i>. (The 2025 guidelines accept any accurate naming of the period, such as “siglo XX” or the movement.)</p>
      <p>Then the <b>theme</b>, for example <i>las relaciones de poder</i>: show it in the excerpt (Antonio “sin vara de mimbre / entre los cinco tricornios”; the taunt that he is no true Camborio), then connect it to the whole poem (the arrest at the start, the jail and the guards’ lemonade at the end).</p>
      <p>Scoring (2025): content 1–3 and language 1–3. A 3 in content explains the theme’s development with relevant evidence and names the period correctly; a 2 names one of author or period and discusses the theme with some evidence; a 1 only mentions the theme. Language is judged on vocabulary, grammar and accents.</p>
      ${essay('El fragmento pertenece al “Prendimiento de Antoñito el Camborio” de Federico García Lorca, del <i>Romancero gitano</i> (1928), época de las vanguardias. El tema de las relaciones de poder se desarrolla cuando Antonio, que antes iba libre “con una vara de mimbre”, aparece “entre los cinco tricornios”: la Guardia Civil le quita su libertad y su orgullo. La voz que lo acusa de no ser “legítimo Camborio” muestra que la derrota es de todo un pueblo, y al final de la obra los guardias “beben limonada” mientras él queda en el calabozo.')}`,
    cam: { target: [ST.explain - 1, 1.8, 0], az: -4, el: 12, dist: 44 }, lit: 'period', look: {}, scene: 'explain',
    fig: 'Clues, then the period and author, then the theme',
  },
];

const now = (s, key, f) => f(M.U(s, key));
export const PLATES = {
  land: { text: 'Spain and the Americas, from Granada to Buenos Aires: the places the unit’s works were written.', facts: () => [['works', `${M.WORKS.length}`], ['span', `${M.WORKS[0].year}–${M.WORKS.at(-1).year}`]] },
  war: { text: `The Spanish Civil War (${M.WAR[0]}–${M.WAR[1]}): Lorca was shot near Granada in its first weeks, in ${M.LORCA_DIED}.`, facts: () => [['began', `${M.WAR[0]}`], ['ended', `${M.WAR[1]}`]] },
  revolution: { text: `The Cuban Revolution took power in ${M.REVOLUTION}; Morejón’s “Mujer negra” ends with it.`, facts: () => [['from', `${M.REVOLUTION}`]] },
  works: { text: 'Each pin a work, rising in the year it was published or finished.', facts: s => { const y = M.mapYear(M.U(s, 'map')); const w = [...M.WORKS].reverse().find(x => x.year <= y); return [['year', `${Math.round(y)}`], ['latest', w ? `${w.who}, ${w.what}` : '—']]; } },
  century: { text: `The century, ${M.ERA.from}–${M.ERA.to}: the Spanish war (red) and Cuba after the Revolution (blue).`, facts: () => [['war', `${M.WAR[0]}–${M.WAR[1]}`], ['revolution', `${M.REVOLUTION}`]] },
  house: { text: 'One set for the whole play: a room of Bernarda’s house, white walls, doors and barred windows closed on the street.', facts: () => [['acts', `${M.ACTS}`], ['unities', 'one place, a short time, one action']] },
  pepe: { text: 'Pepe el Romano, engaged to Angustias for her money, courting Adela at night: he is never on the stage.', facts: () => [['seen', 'never']] },
  bernarda: { text: `Bernarda, ${M.BERNARDA_AGE}: she rules with her cane and fears above all what the village will say.`, facts: s => [['mourning', `${M.MOURNING_YEARS} years`], ['now', now(s, 'house', u => M.houseU(u).turn > 0.5 ? 'turning on Adela' : 'watching')]] },
  daughters: { text: 'Angustias, Magdalena, Amelia and Martirio, kept indoors in mourning.', facts: () => M.DAUGHTERS.slice(0, 4).map(([n, a]) => [n, `${a}`]) },
  adela: { text: `Adela, ${M.DAUGHTERS[4][1]}: the green dress, the window, the broken cane; she will not be shut in.`, facts: s => [['now', now(s, 'house', u => M.houseU(u).go > 0.5 ? 'at the door' : 'with her sisters')]] },
  stage: { text: 'A bare stage: nothing pretends to be real. The actors tell the audience they will tell a story.', facts: () => [['performers', `${M.ACTORS}`]] },
  actors: { text: 'The other performers play everyone else: bosses, the wife, a watchman, the narrators.', facts: () => [['roles each', 'several']] },
  man: { text: 'The man (Actor 1): out of work, he takes the job of the dead watchdog, and becomes it.', facts: s => [['now', now(s, 'dog', u => M.dogU(u).fall > 0.8 ? 'on all fours' : M.dogU(u).fall > 0.3 ? 'stooping' : 'a man')]] },
  kennel: { text: 'The kennel (la casilla) where he must sleep: the job’s house becomes his.', facts: () => [['device', 'hipérbole, ironía']] },
  road: { text: 'The road to Seville through the olive groves, the river turned gold, the elm where he is taken.', facts: () => [['destination', '“a ver los toros”']] },
  antonio: { text: 'Antonio Torres Heredia, “hijo y nieto de Camborios”: proud, graceful, and arrested without a fight.', facts: s => [['now', now(s, 'road', u => M.roadU(u).guards > 0.5 ? '“sin vara de mimbre”' : 'free')]] },
  guards: { text: `The Guardia Civil: ${M.GUARDS} tricorn hats, the power of the state on the country roads.`, facts: () => [['count', `${M.GUARDS}`]] },
  romance: { text: 'The romance’s first 16 lines as bars; blue: the even lines, which carry the assonance.', facts: () => [['lines', `${M.ROMANCE.filter(l => l).length}`], ['meter', 'octosílabo']] },
  ties: { text: `Rima asonante in ${M.ASSONANCE}: every even line, to the poem’s last word.`, facts: () => M.EVEN.slice(0, 4).map(i => [`line ${i + 1}`, M.ROMANCE[i].replace(/[,.]$/, '').split(' ').at(-1)]) },
  count: { text: 'Two lines counted, syllable by syllable; red: the last stress, on the 7th.', facts: () => [['line 1', M.OCTO.syl.join('-')], ['line 2', M.OCTO2.syl.join('-') + ' (sinalefa)']] },
  street: { text: 'The city as a catalogue of shops and services: a world of things, none of them his.', facts: () => [['shops drawn', `${M.SHOPS * 2}`]] },
  walker: { text: 'The speaker walking around, tired “de ser hombre”, smaller with each step.', facts: s => [['walked', `${Math.round(100 * M.cityU(M.U(s, 'city')).walk)}%`]] },
  anaphora: { text: 'Anaphora: the same opening, again and again, so the poem keeps starting over.', facts: () => [['device', 'anáfora']] },
  grandfathers: { text: 'Guillén’s two grandfathers, African and Spanish, meeting in their grandson.', facts: () => [['theme', 'las sociedades en contacto']] },
  poet: { text: 'The speaker, who alone sees the two shadows, and brings them together.', facts: () => [['voice', 'the grandson']] },
  woman: { text: 'Morejón’s “yo”: one woman who is many, climbing through Cuba’s history.', facts: s => { const k = Math.min(Math.floor(M.abuelosU(M.U(s, 'abuelos')).climb), M.STEPS.length - 1); return [['now', M.STEPS[k]]]; } },
  glass: { text: 'The mirror: desdoblamiento, one woman split into two.', facts: () => [['device', 'desdoblamiento']] },
  public: { text: '“Tú”: the Julia de Burgos the others see, tied to husband, family and society.', facts: () => [['tone toward her', 'scorn']] },
  self: { text: '“Yo”: the poet, the true self, who speaks the poem.', facts: () => [['belongs to', 'no one']] },
  peso: { text: 'The poem as bars; blue: the short fourth lines (pie quebrado) that end each stanza.', facts: () => [['stanzas', `${M.STANZAS}`], ['lines', '11, 11, 11, 5']] },
  ancestors: { text: 'The father, the grandfather, the men of the line: “Eran de acero.”', facts: () => [['cried', 'never']] },
  tu: { text: '“Tú”: the man who boasts that his men never cry, and cries as he says it.', facts: () => [['addressed as', 'apóstrofe']] },
  speaker: { text: 'The speaker: she drinks the tear and understands “Dolor de siglos”.', facts: s => [['now', now(s, 'tear', u => M.tearU(u).weigh > 0.5 ? 'bearing its weight' : 'receiving the tear')]] },
  tear: { text: 'The tear: one drop, the poem’s symbol of inherited pain.', facts: () => [['size', '“Así pequeño”'], ['weight', '“Todo su peso”']] },
  excerpt: { text: 'An excerpt of the kind question 1 gives: the arrest, without a title or author.', facts: () => [['lines', '14']] },
  clues: { text: 'Three clues: the romance form, the world of gitanos and guards, the avant-garde image.', facts: () => [['count', `${M.CLUES}`]] },
  period: { text: `Period and author: Lorca, Romancero gitano (${W.lorca1.year}), the avant-gardes.`, facts: () => [['scored', 'content 1–3']] },
  theme: { text: 'The theme, explained in the excerpt and in the whole work.', facts: () => [['e.g.', 'las relaciones de poder']] },
};
