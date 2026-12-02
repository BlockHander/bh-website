// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. All of this unit's required works are under copyright, so they are described in
// Atlas's own words, with at most one quoted line each: Ulibarrí's first line (checked against the College Board's copy,
// secure-media.collegeboard.org/apc/micaballomago_8393.pdf) and Montero's red light (as the 2024 AP scoring guidelines
// quote it, ap24-sg-spanish-literature.pdf, Q4). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const quote = (t, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Escritores contemporáneos de Estados Unidos y España', sub: 'the border, the earth and the traffic jam',
    body: `
      <p class="lede">The last unit of the course comes closest to the present. Its four required readings were written between ${W.caballo.y} and ${W.montero.y}, three of them by Hispanic writers of the United States and one by a journalist in Madrid.</p>
      <p>The map shows where they come from. In red, New Mexico and Texas: Sabine R. Ulibarrí was born in Tierra Amarilla, in the mountains of northern New Mexico, in ${M.LIVES.ulibarri[0]}; Tomás Rivera in Crystal City, Texas, in ${M.LIVES.rivera[0]}. The red line is the ${es('migrant stream')}: the yearly road that Mexican American farm workers from South Texas followed north to the fields of Iowa, Minnesota and Michigan, the road of Rivera’s own childhood. In blue, Spain, where Rosa Montero, born in Madrid in ${M.LIVES.montero}, wrote for a country leaving forty years of dictatorship behind.</p>
      <p>The required readings are Ulibarrí’s story “Mi caballo mago”, from ${es(W.caballo.book)} (${W.caballo.y}); two chapters of Rivera’s ${es(W.tierra.book)} (${W.tierra.y}): the title story and “La noche buena”; and Montero’s “Como la vida misma” (${W.montero.y}). The CED gives the unit about ${M.PERIODS[0]}–${M.PERIODS[1]} class periods, the fewest of any unit but the first.</p>
      <p>All four works are still under copyright, so this chapter describes them in its own words and quotes at most one line of each. The exam will give you the excerpts; your job is to know each work well enough to name its author and period, explain its themes, and analyze its devices, in Spanish.</p>`,
    cam: { target: [ST.map, 0, 0.5], az: 0, el: 64, dist: 80 }, lit: 'stream', look: {}, scene: 'map',
    fig: 'The Southwest, the road north, and Madrid',
  },
  {
    kicker: '1.C', title: 'Mi caballo mago', sub: 'Sabine R. Ulibarrí: a legend, a chase, and letting go',
    body: `
      <p class="lede">“Mi caballo mago” is told by a man remembering the year he was ${M.CAB.boyAge}, in the ranch country of northern New Mexico. It opens on the horse itself:</p>
      ${quote('Era blanco. Blanco como el olvido.', `Sabine R. Ulibarrí, “Mi caballo mago”, <i>Tierra Amarilla</i> (${W.caballo.y})`)}
      <p>The ${es('símil')} (simile) “blanco como el olvido” makes the horse less an animal than an idea, white as something lost from memory. The cowboys talk of it around their fires as a legend that no rope can hold. The boy shares their obsession. One summer evening he sees the horse on a rise, motionless as a statue, and then it is gone. In winter, alone and in deep snow, he follows it all day, the two horses cutting a long white trench across the plain, until the tired stallion lets itself be roped. He leads it home in triumph, and his father shakes his hand.</p>
      <p>At dawn the corral is empty. The horse has broken out through the barbed-wire fence; there is white hair and blood on the wire. The boy weeps, and is surprised to find that he weeps for joy: the horse is free, and will stay the ideal it always was. His father finds him there and puts an arm around his shoulders. The figure plays the whole story in one loop: the summer vision, the red trench of the winter chase, the capture, the fence, the father.</p>
      <p>The CED’s terms for this story are ${es('descripción')}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('epíteto')}, ${es('asíndeton')} and ${es('enumeración')}, ${es('cromatismo')} (the white of the horse and the snow against the red of the blood), ${es('metáfora')} and ${es('símil')}. Its style is written in short, verbless sentences, lists of images, the present tense breaking into the memory at its climax. Its themes: ${es('la trayectoria y la transformación')} (a boy becoming a man, who learns to let go), ${es('la naturaleza y el ambiente')}, ${es('el amor y el desprecio')}, ${es('la construcción de la realidad')} (legend and fact).</p>
      ${essay('En “Mi caballo mago”, Ulibarrí convierte la caza de un caballo en un rito de paso: el muchacho se hace hombre no cuando captura al Mago, sino cuando acepta, llorando de alegría, que el ideal debe quedar libre.')}`,
    cam: { target: [ST.caballo - 1.5, 1.4, 0], az: -8, el: 24, dist: 62 }, lit: 'mago', look: {}, scene: 'caballo',
    fig: 'The white horse: vision, chase, capture, freedom',
  },
  {
    kicker: '2.E', title: '…y no se lo tragó la tierra', sub: 'Tomás Rivera: the curse, and the ground that holds',
    body: `
      <p class="lede">Tomás Rivera’s ${es(W.tierra.book)} won the Premio Quinto Sol in 1970 and was published in ${W.tierra.y}. It is not a novel in the usual sense: it is a set of short stories and brief vignettes, framed by a boy trying to recover a “lost year” of memories, that together give the voice of a whole community of Mexican American migrant farm workers in the 1940s and 1950s.</p>
      <p>The title story is its center. The boy’s family is working in the fields in the heat. His father falls ill from the sun and has to be laid in the shade and carried home; then his younger brother is struck down too. The boy, furious at a world that lets this happen to people who only work, asks why it is always them, and does what he has been taught never to do: he curses God. He has heard all his life that whoever curses God will be swallowed by the earth. He waits for the ground to open. It does not. He even kicks it. The next morning his father and brother are better, and he goes back to work feeling something new: that he can stand on the earth without fear, and question what he was told to accept.</p>
      <p>The figure follows the day: the sun crossing, the father and the brother falling in the rows, the boy’s curse thrown at the sky (the red arrow), the red ring where he fears the earth will open, the ground that holds.</p>
      <p>CED terms: ${es('la tradición oral')}, ${es('ambiente')}, ${es('hipérbole')}, ${es('verosimilitud')}, ${es('regionalismo')}, ${es('perspectiva')}. Themes: ${es('el tiempo y el espacio')}, ${es('la naturaleza y el ambiente')}, ${es('las relaciones familiares')}, ${es('la espiritualidad y la religión')}, ${es('la tradición y la ruptura')}. The title echoes the old belief (it goes back to the Book of Numbers, where the earth opens and swallows the rebels); the story turns it into an awakening. The exam asks you to relate a text to its context: here, the exploitation of migrant workers that the Chicano movement of the 1960s and 1970s was protesting.</p>
      ${essay('Cuando la tierra no se lo traga, el niño de Rivera descubre que la resignación no es una ley de la naturaleza: el cuento convierte la blasfemia en el primer paso de una conciencia nueva.')}`,
    cam: { target: [ST.tierra, 2.4, 0], az: -6, el: 24, dist: 50 }, lit: 'boy', look: {}, scene: 'tierra',
    fig: 'The field, the heat, the curse',
  },
  {
    kicker: '1.D', title: 'La noche buena', sub: 'Tomás Rivera: a mother alone in the city',
    body: `
      <p class="lede">“La noche buena” is another chapter of the same book, told in the third person. It follows doña María, a migrant worker’s wife and mother, on Christmas Eve.</p>
      <p>This year she decides to buy her children Christmas presents herself. That means going downtown alone, something she almost never does: she speaks little English, she is afraid of getting lost, and the crowds and the noise frighten her. She sets out; the figure walks her (in red) from home along the street, the Christmas crowd thickening around her, to a crowded store. Overwhelmed, she walks out with toys she has not paid for. She is stopped and accused of stealing, and her husband has to come and explain her situation before she is let go. She comes home without the gifts.</p>
      <p>Rivera tells it without self-pity, and without blaming her. The point of view (the exam asks about perspective, attitude and tone) stays close to doña María’s fear: the city is shown as she feels it, a press of people and sound she cannot read. The CED’s terms here are ${es('la tradición oral')}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('regionalismo')}, ${es('perspectiva')} and ${es('sátira')}; its themes ${es('las sociedades en contacto')}, ${es('las divisiones socioeconómicas')}, ${es('la asimilación y la marginación')}, ${es('la tradición y la ruptura')} and ${es('las relaciones familiares')}.</p>
      <p>The CED pairs it with Carmen Lomas Garza’s painting “Tamalada” and with Lorca’s ${es('La casa de Bernarda Alba')}: two other pictures of women whose lives are bounded by the house. That kind of pairing is what the text-and-art and text-comparison questions ask for.</p>
      ${essay('En “La noche buena”, Rivera mide la distancia entre la familia migrante y la ciudad: el centro, lleno de luces y de regalos, se vuelve para doña María un espacio hostil que la margina por su lengua y por su pobreza.')}`,
    cam: { target: [ST.nochebuena, 1.4, 0], az: -4, el: 24, dist: 52 }, lit: 'maria', look: {}, scene: 'nochebuena',
    fig: 'Home, the crowd, the store, home again',
  },
  {
    kicker: '1.E', title: 'Como la vida misma', sub: 'Rosa Montero: a morning in a city traffic jam',
    body: `
      <p class="lede">Rosa Montero wrote “Como la vida misma” as a newspaper column (${W.montero.y}). It is a few minutes in a city traffic jam, seen from inside one driver’s head.</p>
      <p>The column speaks to its driver as ${es('tú')}: the second person puts the reader behind the wheel. The time is given to the minute, a quarter to nine, then thirteen to nine, ten to, five to, while the car moves only centimeters. The light turns red again and again:</p>
      ${quote('¡Rojjjjo! ¡Rojo de nuevo!', `Rosa Montero, “Como la vida misma” (${W.montero.y}), as quoted in the 2024 AP Spanish Literature scoring guidelines`)}
      <p>The stretched letters are ${es('onomatopeya')} turned into a groan. The CED’s terms for the column are ${es('onomatopeya')}, ${es('exclamaciones')} and ${es('narrador omnisciente')}; the College Board’s 2024 scoring notes also point to the short, verbless sentences that make time race while space stands still, the rhetorical questions, the insults the driver throws at everyone else, and the stream of thought that swings from rage to self-pity. The irony is in the title: this, it says, is life itself, everyone trapped together and each one alone.</p>
      <p>The figure runs the clock: ${M.hm(M.TIMES[0])} to ${M.hm(M.TIMES.at(-1))}, the light red most of the time, a few seconds of green, and your car (red) inching forward with all the others. Themes: ${es('la dualidad del ser')}, ${es('el individuo y la comunidad')}, ${es('el tiempo y el espacio')}, ${es('el individuo en su entorno')}. The CED pairs it with Cortázar’s “La autopista del sur”, a much longer traffic jam.</p>
      ${essay('Montero usa la segunda persona y el reloj minuto a minuto para que el lector viva el atasco desde dentro: en la ciudad moderna el tiempo corre y el espacio no se mueve, y cada conductor queda solo entre miles.')}`,
    cam: { target: [ST.montero, 1.6, 0], az: -6, el: 28, dist: 48 }, lit: 'driver', look: {}, scene: 'montero',
    fig: 'Madrid, 8:45 to 8:55: the red light',
  },
  {
    kicker: '2.E', title: 'Two contexts', sub: 'the Chicano movement and Spain after Franco',
    body: `
      <p class="lede">The unit’s works come from two very different moments, which the timeline sets side by side.</p>
      <p>In the United States, the ${es('Movimiento chicano')} of the 1960s and 1970s (red) grew out of the farm workers’ struggle (the Delano grape strike began in ${M.EVENTS[0].y}) and students’ demands for schools that respected their language and history. Its literature claimed the right to tell Mexican American life in Spanish, in English or in both. Ulibarrí (${W.caballo.y}) writes of Hispanic New Mexico, where families had lived for centuries before it became part of the United States; Rivera (${W.tierra.y}) of the migrant workers of Texas and the Midwest.</p>
      <p>In Spain, Francisco Franco died on 20 November ${M.EVENTS[1].y}. The ${es('Transición')} (blue) brought a democratic Constitution in ${M.EVENTS[2].y} and an explosion of freedom in the press and the culture of Madrid. Montero, a journalist of that new press, writes about ordinary city life (${W.montero.y}): no longer censored, often ironic, and urban.</p>
      <p>Listen to a short presentation on the beginnings of Chicano literature, of the kind the exam’s listening section plays once. Then answer: what do Rivera’s and Ulibarrí’s books have in common, according to the speaker?</p>
      ${listen(M.LECTURE, { lang: 'es-US', label: 'Escucha la presentación', kind: 'lecture', plays: 1 })}
      <p>(The speaker’s answer: both insist that their communities’ experience deserves to be told in its own language.)</p>`,
    cam: { target: [ST.contexts, 1, 0.6], az: 0, el: 40, dist: 54 }, lit: 'chicano', look: {}, scene: 'contexts',
    fig: 'Two countries, one timeline',
  },
  {
    kicker: '5.B', title: 'The free-response questions', sub: 'four tasks, and how to compare two texts',
    body: `
      <p class="lede">The exam’s free-response section is ${M.FRQS.length} questions in 1 hour 40 minutes, half the score, all written in Spanish. The figure stands them up by weight.</p>
      <ul>${M.FRQS.map((f, i) => `<li><b>${i + 1}. ${f.name}</b> (${es(f.es)}): about ${f.min} minutes, ${f.pct}% of the exam, scored ${f.pts / 2} for content and ${f.pts / 2} for language (${f.pts} points).</li>`).join('')}</ul>
      <p>Questions 1 and 2 are short answers, one paragraph each. Question 1 gives an excerpt from a required work: name the author and the period, then explain how a theme develops in it in relation to the whole work. Question 2 pairs a required excerpt with a work of art. Question 3 asks how a required excerpt represents a genre or movement and a context. Question 4, the one this unit’s works often appear in, pairs a required text with one that is not on the list: you compare how both develop a theme, analyzing at least one literary device in each.</p>
      <p>For question 4, build the essay as the figure does: Text 1 (red) and Text 2 (blue) each bring a device and its effect, and both feed one thesis that compares them. The top content score asks for an explicit comparison, relevant evidence from both texts, at least two devices, and a clear organization; a description of each text in turn, without comparison, stays in the middle.</p>
      ${essay('Tesis modelo: Aunque Montero encierra a su conductor en el atasco de la ciudad y Ulibarrí suelta a su muchacho en la nieve abierta de Nuevo México, los dos textos muestran que el ser humano se define por su relación con el espacio: la ciudad aísla con su prisa, mientras la naturaleza enseña a soltar lo que se ama.')}`,
    cam: { target: [ST.skill, 1.6, 0], az: -6, el: 20, dist: 46 }, lit: 'thesis', look: {}, scene: 'skill',
    fig: 'Four questions; two texts, one thesis',
  },
];

const now = s => M.cabPhase(M.U(s, 'caballo'));
export const PLATES = {
  southwest: { text: 'New Mexico and Texas: the homes of Ulibarrí and Rivera.', facts: () => [['Ulibarrí', `Tierra Amarilla, NM, b. ${M.LIVES.ulibarri[0]}`], ['Rivera', `Crystal City, TX, b. ${M.LIVES.rivera[0]}`]] },
  spain: { text: 'Spain, after Franco’s death in 1975: Montero’s Madrid.', facts: () => [['Montero', `b. Madrid, ${M.LIVES.montero}`]] },
  writers: { text: 'Where the unit’s writers were born.', facts: () => M.PLACES.map(p => [p.name, p.who]) },
  stream: { text: 'The migrant stream: South Texas to the fields of the Midwest each spring, back each winter.', facts: () => [['from', 'South Texas'], ['to', 'Iowa, Minnesota, Michigan']] },
  sierra: { text: 'The setting: the woods and plains of northern New Mexico, green in summer, deep in snow in winter.', facts: s => [['now', now(s)]] },
  mago: { text: 'The white stallion of the legend, “Blanco como el olvido”: an ideal no one can own.', facts: s => [['now', now(s)]] },
  boy: { text: 'The narrator at fifteen, remembering as a grown man. In the title story of Rivera’s book, the boy who curses.', facts: () => [['age', `${M.CAB.boyAge}`]] },
  trail: { text: 'The long white trench the chase cuts across the snow.', facts: () => [['season', 'winter']] },
  fence: { text: 'The barbed-wire fence the horse breaks through at night: white hair and blood on the wire.', facts: () => [['color', 'red on white: cromatismo']] },
  father: { text: 'The father: proud of the capture, silent and close at the end.', facts: () => [['gesture', 'an arm around his son’s shoulders']] },
  field: { text: 'The field: piece work under the sun for the whole family.', facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'the next morning' : 'the heat of the day']] },
  sun: { text: 'The sun that strikes down the father and then the younger brother.', facts: () => [['effect', 'sunstroke']] },
  family: { text: 'The father and the younger brother, struck down by the heat; better the next morning.', facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'recovered' : 'ill']] },
  earth: { text: 'The ground he fears will open after his curse. It holds.', facts: () => [['belief', 'whoever curses God, the earth swallows']] },
  street: { text: 'Downtown on Christmas Eve: crowds, lights, noise.', facts: () => [['for her', 'a frightening place']] },
  home: { text: 'Home: where doña María almost always stays, and where her children wait.', facts: () => [['she returns', 'without the gifts']] },
  store: { text: 'A crowded downtown store full of toys.', facts: () => [['what happens', 'she walks out without paying']] },
  crowd: { text: 'The crowd and the noise that overwhelm her.', facts: s => [['density', `${Math.round(100 * M.nbU(M.U(s, 'nochebuena')).crowd)}%`]] },
  maria: { text: 'Doña María: a mother who speaks little English and rarely goes out, braving the city for her children.', facts: () => [['themes', 'marginación, las relaciones familiares']] },
  guard: { text: 'The store stops her at the door; her husband comes to explain.', facts: () => [['accused of', 'stealing']] },
  road: { text: 'A city avenue on a weekday morning, every lane stopped.', facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  cars: { text: 'The other drivers: in the column’s eyes, rivals and enemies.', facts: () => [['cars', `${3 * M.CARS}`]] },
  driver: { text: 'The driver, addressed as “tú”: the reader is put behind the wheel.', facts: () => [['narration', 'second person, inner monologue']] },
  light: { text: 'The red light: “¡Rojjjjo! ¡Rojo de nuevo!”', facts: s => [['now', M.monteroU(M.U(s, 'montero')).green ? 'green' : 'red']] },
  clock: { text: 'The column tells time to the minute while the car hardly moves.', facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  timeline: { text: `${M.TL.from}–${M.TL.to}: the years of the unit’s works.`, facts: s => [['year', `${Math.floor(M.tlYear(M.U(s, 'contexts')))}`]] },
  chicano: { text: `The Chicano movement, ${M.SPANS[0].a}–${M.SPANS[0].b}: civil rights, farm workers, schools, a literature of its own.`, facts: () => [['works', 'Ulibarrí 1964, Rivera 1971']] },
  transicion: { text: `La Transición, ${M.SPANS[1].a}–${M.SPANS[1].b}: from dictatorship to democracy.`, facts: () => [['work', 'Montero 1982']] },
  works: { text: 'The required works, by year of first publication.', facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  events: { text: 'Three dates for context.', facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  frqs: { text: 'The four free-response questions, by share of the exam score.', facts: () => M.FRQS.map(f => [f.name, `${f.pct}% · ${f.pts} pts`]) },
  textA: { text: 'Text 1, from the required list: one device and its effect on the theme.', facts: () => [['needs', 'a device, quoted evidence']] },
  textB: { text: 'Text 2, not on the list: one device and its effect on the same theme.', facts: () => [['needs', 'a device, quoted evidence']] },
  thesis: { text: 'The thesis compares: how both texts develop the theme, alike and different.', facts: () => [['top score', 'explicit comparison, 2+ devices']] },
};
