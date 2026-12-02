// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6, ep7, ep10); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = 'Translation written for Atlas.';
const n0 = n => n.toLocaleString('en-US');
// sections a-b of a letter as a prose passage with section numbers, then an Atlas translation
const prose = (l, a, b, en) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${M.sec(l, a, b).map(x => `<sup>${x.n}</sup> ${x.text}`).join(' ')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Pliny, <i>Letters</i> ${l}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Pliny: ghosts, Trajan and Calpurnia', sub: 'Letters 7.27, 10.5–7, 10.37, 10.90, 6.4 and 6.7',
    body: `
      <p class="lede">Pliny the Younger published nine books of letters to his friends, and a tenth book of letters to and from the emperor Trajan was published with them. This chapter reads the rest of his required letters: a ghost story, three pieces of government business, and two love letters.</p>
      <p>Pliny (61–c. 113 CE) was a lawyer, senator and consul. Near the end of his life Trajan sent him to govern <b>Bithynia-Pontus</b> (red on the map), on the south shore of the Black Sea, from ${M.GOVERNOR[0]} to ${M.GOVERNOR[1]} CE. From there he wrote to Trajan about everything: buildings, fires, money, Christians, and favors for his friends. Trajan answered, briefly.</p>
      <p>The letters move around the Roman world: Athens and Carthage in the ghost letter (7.27), Nicomedia and Sinope in the letters on aqueducts (10.37, 10.90), Alexandria in the letters on his doctor’s citizenship (10.5–7), and Campania, where his wife Calpurnia was recovering, in the letters to her (6.4, 6.7).</p>
      <p>As in Unit 2, read them as <b>literary</b> letters: Pliny revised and published his own correspondence. Even a request to the emperor is shaped to show its writer as loyal, careful and grateful, and a ghost story is shaped as a philosophical question to a learned friend.</p>
      <p>This is CED Unit 3. Its Reading 3.3 is a Teacher’s Choice prose reading; the first chapter of this book reads prose at sight.</p>`,
    cam: { target: geoAt(23, 38.5, 0), az: 0, el: 64, dist: 60 }, lit: 'province', look: {}, scene: 'map',
    fig: 'The places of the letters',
  },
  {
    kicker: '3.1', title: 'Do ghosts exist? Curtius Rufus', sub: 'Letter 7.27.1–4',
    body: `
      <p class="lede">Pliny writes to his friend Sura with a question: do ghosts (${la('phantasmata')}) have their own form and power, or do they take shape only from our fear?</p>
      ${prose('7.27', 1, 1, 'Leisure gives me the chance to learn and you the chance to teach. And so I would very much like to know whether you think ghosts exist and have a form of their own and some divine power, or whether, empty and unreal, they take their shape from our fear.')}
      <p>His first evidence is a story about Curtius Rufus, a man who later rose to govern Africa. When he was still poor and unknown, walking in a colonnade at dusk, a woman’s figure appeared to him, larger and lovelier than human:</p>
      ${prose('7.27', 2, 3, 'She said to the terrified man that she was Africa, foretelling the future: he would go to Rome and hold offices, and would even return to the same province with the highest power, and die there. Everything came true.')}
      <p>The figure follows the prophecy: the towering figure (blue) and the four things she foretold (red), each fulfilled: ${la('Facta sunt omnia')}. When Curtius later fell ill in Africa, he judged the future by the past and gave up hope, though none of his people despaired.</p>
      <p>Look at the grammar of a prophecy: <b>indirect statement</b> after ${la('dixit')}, with future infinitives: ${la('iturum')} (= ${la('iturum esse')}), ${la('gesturum')}, ${la('reversurum')}, ${la('moriturum')}. Omens and portents mattered to Romans; Pliny presents them as evidence to be weighed.</p>`,
    cam: { target: [ST.africa + 1.6, 3, 0], az: 0, el: 12, dist: 51 }, lit: 'prophecy', look: {}, scene: 'africa',
    fig: 'Africa foretells his future',
  },
  {
    kicker: '3.1', title: 'The haunted house at Athens', sub: 'Letter 7.27.5–8',
    body: `
      <p class="lede">The second story is more terrifying, Pliny says: a house at Athens no one could live in.</p>
      ${prose('7.27', 5, 5, 'There was at Athens a roomy and spacious house, but notorious and deadly. Through the silence of the night a sound of iron, and if you listened more closely, a clanking of chains was heard, at first from farther off, then from close by: soon a phantom appeared, an old man wasted with thinness and filth, with a long beard and bristling hair; he wore and shook shackles on his legs and chains on his hands.')}
      <p>The house is advertised for sale or rent at a suspiciously low price, and the philosopher <b>Athenodorus</b> (red in the figure) takes it all the same, ${la('immo tanto magis')}, all the more. He has a couch set at the front of the house, asks for tablets, stylus and lamp, sends his people to the inner rooms, and writes, so that an empty mind will not invent fears.</p>
      ${prose('7.27', 8, 8, 'At first, as everywhere, the silence of the night; then iron is struck, chains are moved. He does not raise his eyes, does not put down his stylus, but steels his mind and shuts it before his ears. Then the din grows louder, comes nearer, and now is heard as if on the threshold, now as if inside it. He looks back, sees and recognizes the figure described to him.')}
      <p>Notice the <b>historical infinitives</b> (${la('concuti, moveri, tollere, remittere, offirmare, crebrescere, adventare')}): infinitives used as main verbs to make the action rush. And the build of sound: ${la('longius primo, deinde e proximo')}, ${la('iam ut in limine, iam ut intra limen')}. Pliny tells a ghost story the way it should be told, slowly getting closer.</p>`,
    cam: { target: [ST.house - 1, 1, 0], az: 0, el: 52, dist: 36 }, lit: 'athenodorus', look: {}, scene: 'house',
    fig: 'Athenodorus at his tablets',
  },
  {
    kicker: '3.2', title: 'The ghost leads the way', sub: 'Letter 7.27.9–11',
    body: `
      <p class="lede">The ghost beckons; Athenodorus waves it to wait and keeps writing. When it rattles its chains over his head, he takes the lamp and follows.</p>
      ${prose('7.27', 9, 11, 'It stood and beckoned with its finger like one calling. He in turn signals with his hand that it should wait a little and bends again to his wax and stylus. It rattled its chains over the head of the writer. He looks back: it is beckoning again as before, and without delay he takes the lamp and follows. It went with slow step, as if heavy with chains. After it turned into the courtyard of the house, it suddenly slipped away and deserted its companion. Deserted, he plucks grass and leaves and puts them on the spot as a sign. The next day he goes to the magistrates and advises them to order the place dug up. Bones are found, bound in chains and entangled, which the body, rotted by time and earth, had left bare and eaten away in the chains; they are collected and buried at public expense. After the spirits were duly laid to rest, the house was free of them.')}
      <p>The figure follows the walk: the ghost (blue) leads from the front of the house to the courtyard, vanishes, and the bones are dug up. The story turns on a Roman belief: the dead without proper burial could not rest (${la('rite conditis manibus')}, once the spirits were duly buried). Athenodorus’s calm is the point: a philosopher meets the terror with reason, and solves it.</p>
      <p>Grammar to watch: <b>ablative absolutes</b> (${la('rite conditis manibus')}); participles that agree with their nouns across the sentence (${la('ossa inserta catenis et implicita')}); and the shifts between perfect and vivid present (${la('stabat … significat … insonabat … respicit')}).</p>`,
    cam: { target: [ST.house + 0.6, 1, 0], az: 10, el: 48, dist: 39 }, lit: 'area', look: {}, scene: 'house',
    fig: 'From the front room to the courtyard',
  },
  {
    kicker: '3.2', title: 'The haircuts, and a danger escaped', sub: 'Letter 7.27.12–16',
    body: `
      <p class="lede">Pliny ends with something he can vouch for himself: twice, in his own household, someone woke to find his hair cut in the night.</p>
      ${prose('7.27', 12, 12, 'And these things I believe on the word of those who affirm them; this I can affirm to others. I have a freedman, not unlettered. His younger brother was sleeping in the same bed with him. He seemed to see someone sitting on the couch, bringing blades to his head and even cutting off the hair from the very crown. When day came, he himself was shorn around the crown, and the hair was found lying there.')}
      <p>A short time later a slave boy sleeping with the others in the pages’ quarters says two figures in white tunics came in through the windows, cut his hair and left. Nothing followed, says Pliny, except perhaps that he was not put on trial, as he would have been if Domitian, under whom this happened, had lived longer: a charge against him was found in Domitian’s desk. Since defendants let their hair grow, the cutting may have been a sign that the danger had passed.</p>
      <p>Domitian (emperor 81–96 CE) executed several senators; Pliny’s letters often look back on his reign as a time of terror. The letter ends where it began, with a request: ${la('Proinde rogo, eruditionem tuam intendas')}, “so I ask you to apply your learning,” and to argue both sides if he likes, but to come down on one, ${la('ne me suspensum incertumque dimittas')}, “so that you do not send me away doubtful and uncertain.”</p>
      <p><i>On the exam:</i> the structure of 7.27 is a good short-essay topic: a question, three stories ordered from report to personal experience, and a return to the question.</p>`,
    cam: { target: [ST.hair + 1.2, 0.8, 0], az: 0, el: 40, dist: 27 }, lit: 'hair', look: {}, scene: 'hair',
    fig: 'Hair cut in the night',
  },
  {
    kicker: '3.4', title: 'Aqueducts for Nicomedia and Sinope', sub: 'Letters 10.37 and 10.90',
    body: `
      <p class="lede">As governor, Pliny found cities wasting money on public works. Nicomedia, his capital, had paid for two aqueducts and had no water.</p>
      ${prose('10.37', 1, 2, 'On an aqueduct, my lord, the people of Nicomedia spent 3,318,000 sesterces; it was left unfinished and even pulled down; again 200,000 was paid out on another aqueduct. This too was abandoned, and new expense is needed so that those who have wasted so much money may have water. I myself went to a very pure spring from which it seems the water ought to be brought, as was tried at the start, by a work of arches, so that it does not reach only the level and low parts of the city. A very few arches still stand; some can also be raised of squared stone taken from the earlier work; some part, I think, will have to be done in brick, for that is both easier and cheaper.')}
      <p>The figure builds Pliny’s plan: water from a spring on high ground, carried on arches (${la('arcuato opere')}) so it can reach the high parts of the city. ${M.STANDING} arches still stand in squared stone; the rest rise again in brick (red), ${la('et facilius et vilius')}. Read the sums as editors read Pliny’s barred numerals: ${n0(M.NICO.first)} sesterces and ${n0(M.NICO.second)} more, ${n0(M.NICO_TOTAL)} in all, for nothing. He asks Trajan to send an ${la('aquilex')} (water engineer) or an ${la('architectus')} so it doesn’t happen again, and closes with flattery: the work’s usefulness and beauty would be worthy of Trajan’s age (Trajan’s building programs).</p>
      ${prose('10.90', 1, 2, 'The people of Sinope, my lord, are short of water; it seems that good and plentiful water can be brought from the sixteenth milestone. Right at the source, however, there is a place a little more than a thousand paces long that is suspect and soft, which meanwhile I have ordered to be explored at small expense, whether it can take and support the work. Money collected by our care will not be lacking, if you, my lord, grant this kind of work to the health and pleasure of a very thirsty colony.')}
      <p>The numbers: water from the ${M.SINOPE_MILES}th milestone, ${M.SINOPE_MILES} Roman miles (a mile is ${n0(M.MILE_PACES)} paces, a pace ${M.PACE_FT} Roman feet), and a stretch of soft ground of a little over ${n0(M.SOFT_PACES)} paces. Pliny is careful: he tests the ground ${la('modico impendio')}, at small cost, before asking. Compare the tone of the two letters: Nicomedia’s waste is criticized; Sinope is ${la('valde sitientis coloniae')}, a very thirsty colony.</p>`,
    cam: { target: [ST.aqueduct - 1, 3, 0], az: -14, el: 14, dist: 51 }, lit: 'arches', look: {}, scene: 'aqueduct',
    fig: 'Arches of stone and brick',
  },
  {
    kicker: '3.5', title: 'Citizenship for Pliny’s doctor', sub: 'Letters 10.5, 10.6 and 10.7',
    body: `
      <p class="lede">Pliny asks Trajan to make his doctor a Roman citizen, discovers he has done it in the wrong order, and asks again.</p>
      ${prose('10.5', 1, 2, 'Last year, my lord, troubled by a very serious illness to the point of danger to my life, I took on a physician; for his care and attention I can only repay equal thanks through the favor of your indulgence. So I ask you to give him Roman citizenship. For he is of foreign status, freed by a foreign woman. He is called Harpocras; his patroness was Thermuthis, daughter of Theon, who died long ago.')}
      <p>Trajan grants it. Then the problem (10.6): when Pliny sent Harpocras’s age and property, experts told him that, as an <b>Egyptian</b>, Harpocras should first have received <b>Alexandrian citizenship</b>, and only then Roman. Pliny admits his ignorance (he thought there was no difference between Egyptians and other foreigners) and asks for both. Trajan replies (10.7):</p>
      ${prose('10.7', 1, 1, 'I have decided, following the practice of the emperors, not to give Alexandrian citizenship lightly. But since you have already obtained Roman citizenship for Harpocras, your physician, I cannot bring myself to refuse this request of yours too. You will have to let me know from which district he comes, so that I may send you a letter to my friend Pompeius Planta, prefect of Egypt.')}
      <p>The figure shows the steps: a freedman of a foreign (non-citizen) patroness, then Alexandrian citizen (blue), then Roman citizen (red). Citizenship brought rights: a legal trial, the vote, office for men. Manumission could lead to it; most enslaved people were never freed. The letters are also a picture of <b>patronage</b>: Pliny repays his doctor with the emperor’s favor, and Trajan grants what Pliny asks because it is Pliny who asks.</p>`,
    cam: { target: [ST.ladder, 2, 0], az: -10, el: 14, dist: 39 }, lit: 'steps', look: {}, scene: 'ladder',
    fig: 'Alexandrian first, then Roman',
  },
  {
    kicker: '3.6', title: 'Letters to Calpurnia', sub: 'Letters 6.4 and 6.7',
    body: `
      <p class="lede">Pliny’s wife Calpurnia, much younger than he, has gone to Campania to recover from an illness. He cannot go with her.</p>
      ${prose('6.4', 4, 5, 'But now the thought both of your absence and of your illness terrifies me with an uncertain and varied anxiety. I fear everything, I imagine everything, and, as is the nature of those who are afraid, I invent the very things I most dread. So I ask you all the more urgently to take care of my fear with one or even two letters every day. For I will be calmer while I read, and as soon as I have read I will be afraid again.')}
      <p>Look at the style of feeling: the <b>parallelism</b> and <b>anaphora</b> of ${la('Vereor omnia, imaginor omnia')}; the paradox that ends the letter, calm only while reading, afraid again once he has read (${la('Ero enim securior dum lego, statimque timebo cum legero')}), with the future perfect ${la('legero')}.</p>
      ${prose('6.7', 1, 3, 'You write that you are affected not moderately by my absence and that you have one comfort, that instead of me you hold my books, and often even put them in my place. I am glad that you miss us, glad that you rest on these comforts; I in turn read and reread your letters and take them in my hands again and again as if new. But I am kindled all the more with longing for you: for when someone’s letters have so much sweetness, how much charm is there in her conversation! Still, write as often as you can, although this delights me so that it torments me.')}
      <p>In the figure, letters cross between them, red from Pliny and blue from Calpurnia: he asks for up to ${M.PER_DAY} a day. In 6.7 she holds his books (${la('libellos meos')}) in his place. Notice the tender diminutive ${la('corpusculo')} (6.4.2) and the closing paradox ${la('ita me delectet ut torqueat')}, a <b>result clause</b>: it delights him so much that it torments him.</p>
      <p>These are also published letters, and they show Pliny as a devoted husband, an ideal Roman marriage of affection. The CED asks you to think about Roman women’s lives here: what do we learn about Calpurnia only through what he says?</p>`,
    cam: { target: [ST.letters, 2.4, 0], az: 0, el: 14, dist: 45 }, lit: 'epistulae', look: {}, scene: 'letters',
    fig: 'Letters crossing',
  },
];

export const PLATES = {
  province: { text: 'Bithynia-Pontus, Pliny’s province on the south shore of the Black Sea, now in Turkey.', facts: () => [['governor', `${M.GOVERNOR[0]}-${M.GOVERNOR[1]} CE`]] },
  places: { text: 'The places of the letters: Rome (Trajan), Nicomedia and Sinope (aqueducts), Athens and Carthage (7.27), Alexandria (Harpocras).', facts: () => M.PLACES.map(p => [p.name, p.role]) },
  curtius: { text: 'Curtius Rufus, poor and unknown when the figure appeared, later governor of Africa.', facts: () => [] },
  africa: { text: 'The figure: “Africam se futurorum praenuntiam dixit”, she said she was Africa, foretelling the future.', facts: () => [] },
  prophecy: { text: 'What she foretold, each in turn fulfilled: “Facta sunt omnia.”', facts: () => M.PROPHECY.map((p, k) => [String(k + 1), p]) },
  house: { text: 'The house at Athens, in plan: rooms round a courtyard.', facts: () => [] },
  area: { text: 'The courtyard where the ghost vanished and the bones were found.', facts: () => [] },
  athenodorus: { text: 'The philosopher Athenodorus, writing so that his mind will not invent fears (7.27.7).', facts: () => [] },
  ghost: { text: 'The idolon: an old man in chains, beckoning with his finger.', facts: () => [['beckons', String(M.BECKONS)]] },
  sleepers: { text: 'The freedman’s brother and the slave boy, each shorn in the night (7.27.12-13).', facts: () => [] },
  hair: { text: 'The cut hair, found at dawn (7.27.12-13).', facts: () => [] },
  scrinium: { text: 'Domitian’s desk, where a charge against Pliny was found (7.27.14).', facts: () => [] },
  spring: { text: 'The pure spring, high enough for the water to reach the upper city.', facts: () => [] },
  arches: { text: 'The arches: a few still standing in squared stone, the rest to be built in brick, easier and cheaper (10.37.2).', facts: () => [['standing', String(M.STANDING)], ['spent', `${n0(M.NICO_TOTAL)} sesterces`]] },
  channel: { text: 'The channel on top of the arches carries the water.', facts: () => [['Sinope', `${M.SINOPE_MILES} miles`]] },
  steps: { text: 'Harpocras’s path: freed by a foreign woman, then Alexandrian, then Roman citizen.', facts: () => M.STEPS.map(t => [t.note, t.name]) },
  harpocras: { text: 'Harpocras, Pliny’s physician (iatraliptes), an Egyptian freedman.', facts: () => [] },
  pliny: { text: 'Pliny, kept in Rome by his work.', facts: () => [] },
  calpurnia: { text: 'Calpurnia, recovering in Campania.', facts: () => [] },
  epistulae: { text: 'Letters crossing: he asks for one or even two a day (6.4.5).', facts: () => [['a day', `up to ${M.PER_DAY}`]] },
  libelli: { text: 'His books, which she holds in his place (6.7.1).', facts: () => [] },
};
