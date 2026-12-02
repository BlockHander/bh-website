// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (Caesar, Gallic War, from The Latin Library); every English translation is
// written for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt, rowWidth, rowDepth } from './world.js';

// the camera on a sentence: far enough back to take in its whole row
const onRow = (key, el = 50) => ({ target: [ST[key], 0.6, rowDepth(key) / 2], az: 0, el: el + 6, dist: Math.max(30, rowWidth(key) * 2.7 + rowDepth(key) * 2.5) });

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Tradução escrita para o Atlas.";
const la = t => `<span class="la"><i>${t}</i></span>`;
const en = t => `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${t}</p>`;
// Caesar's sections, Latin with their numbers, then the Atlas translation and the source
const cs = (keys, tr) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${keys.map(k => `<sup style="font: 10px var(--mono); color: var(--muted)">${k}</sup> ${M.C[k]}`).join(' ')}</blockquote>${tr ? en(tr) : ''}${src(`César, <i>Guerra das Gálias</i> ${keys[0]}${keys.length > 1 ? `–${keys.at(-1).split('.').at(-1)}` : ''} (The Latin Library). ${AT}`)}`;
// a sentence's words with their grammar, as a table
const parse = key => `<table style="font: 14px/1.4 var(--sans); border-collapse: collapse; margin: 8px 0">${M.S[key].words.map(w => `<tr><td style="padding: 2px 12px 2px 0; font: italic 16px var(--serif)">${w.w}</td><td style="padding: 2px 0; color: var(--muted)">${w.g}</td></tr>`).join('')}</table>`;
const H = M.HELV, B = M.BRIDGE;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Lendo prosa latina", sub: "casos, verbos e orações, com a Gália de César",
    body: `
      <p class="lede">Every question on the AP Latin exam starts with reading: what a word means, what its ending does, how a clause fits the sentence. This chapter reviews that grammar on one of the clearest prose writers Rome had, Julius Caesar.</p>
      <p>Caesar (100–44 BCE) conquered Gaul from 58 to 50 BCE and wrote his own account of it, the <i>Commentarii de Bello Gallico</i> (<i>Gallic War</i>), in the third person: “Caesar did this, Caesar did that.” Its first sentence is the most famous in Latin prose:</p>
      ${cs(['1.1.1'], "Toda a Gália está dividida em três partes, das quais os belgas habitam uma, os aquitanos outra, e aqueles que na própria língua são chamados celtas, na nossa gauleses, a terceira.")}
      <p>The figure lights the three parts in turn: the <b>Belgae</b> in the north, the <b>Aquitani</b> in the southwest, and the <b>Celtae</b> between. In the southeast, dark, is the Province, Rome’s own territory since the 120s BCE, which Caesar calls ${la("provincia nostra")}. The blue lines are the rivers he uses as borders: the Garumna (Garonne) between Aquitani and Celts, the Matrona (Marne) and Sequana (Seine) between Celts and Belgae, the Rhenus (Rhine) between Gaul and the Germans.</p>
      <p>The CED’s Unit 1 is Teacher’s Choice prose: about 1,650 words of Latin chosen by your teacher (Caesar is one suggested author). Its purpose is the grammar every later unit assumes, and the habits of a reader: read the whole sentence, find the verb, let the endings join the words, then translate. The AP exam asks for exactly this on sight passages, which are half of its multiple-choice questions.</p>`,
    cam: { target: geoAt(3.4, 47.2, 0), az: 0, el: 64, dist: 58 }, lit: 'parts', look: { helv: 0 }, scene: 'gaul',
    fig: "A Gália em três partes",
  },
  {
    kicker: '1.1', title: "Substantivos e seus casos", sub: "a terminação diz o que o substantivo está fazendo",
    body: `
      <p class="lede">A Latin noun’s ending tells its <b>case</b>, and the case tells its job in the sentence. Word order is free because the endings carry the grammar.</p>
      ${parse('s1')}
      ${en(`“${M.S.s1.en}.” ${AT}`)}
      <p>The five cases you will meet everywhere:</p>
      <ul>
        <li><b>Nominative</b>: the subject, or a word renamed by a linking verb. ${la("Gallia")} is the subject; ${la('omnis')} and ${la('divisa')} describe it (red).</li>
        <li><b>Genitive</b>: “of,” possession or part: ${la("totius Galliae")}, “of all Gaul.”</li>
        <li><b>Dative</b>: “to” or “for,” the indirect object, and the object of verbs like ${la("persuadeo, impero, credo")}.</li>
        <li><b>Accusative</b>: the direct object, and the object of prepositions of motion: ${la("in partes tres")}, “into three parts” (blue).</li>
        <li><b>Ablative</b>: “by, with, from, in,” often with no preposition: means, manner, time, place, separation, cause.</li>
      </ul>
      <p>Two more: the <b>vocative</b>, for the person addressed (${la("Musa")} in the Aeneid’s proem), and the <b>locative</b>, for “at” a city or a few words like ${la('domi')} and ${la("Romae")}.</p>
      <p>The trap: an ending can belong to more than one case. ${la('-ae')} is genitive or dative singular, or nominative plural, of the first declension; ${la('-is')} is dative or ablative plural. Decide by the sentence: what does the verb need, and what does a nearby adjective agree with?</p>`,
    cam: onRow('s1', 38), lit: 's1', look: {}, scene: 's1',
    fig: "“Gallia est omnis divisa in partes tres”",
  },
  {
    kicker: '1.1', title: "Concordância, pronomes e orações relativas", sub: "qual palavra vai com qual",
    body: `
      <p class="lede">Adjectives agree with their nouns in gender, number and case. Pronouns agree with what they stand for in gender and number; their case comes from their own job.</p>
      ${parse('s2')}
      ${en(`“${M.S.s2.en}.” ${AT}`)}
      <p>Three things to see in the rest of 1.1.1:</p>
      <ul>
        <li><b>The relative pronoun</b> ${la('quarum')} is genitive plural feminine because its antecedent is ${la('partes')} (feminine, plural) and in its own clause it means “of which.”</li>
        <li><b>Words left out</b> (ellipsis): ${la("aliam Aquitani")} borrows ${la('incolunt')}; ${la("unam, aliam, tertiam")} all mean ${la('partem')}; ${la('nostra')} means ${la("nostra lingua")}. Latin expects you to supply them.</li>
        <li><b>A relative clause with no stated antecedent</b>: ${la("qui … appellantur")}, “those who are called” (blue bar). The verb ${la('appellantur')} is passive, and with it ${la("Celtae")} and ${la("Galli")} are nominatives in the predicate: called <i>Celts</i>, called <i>Gauls</i>.</li>
      </ul>
      <p>${la("ipsorum lingua … nostra")}: “in their own language … in ours” is the first sign of a writer who never lets you forget who is speaking: a Roman, about other peoples.</p>
      <p>Two pronoun uses the exam likes: a relative at the start of a sentence often means “this” (${la("Qua de causa")}, “for this reason,” 1.1.4), and ${la('se')}/${la('suus')} refer to the subject of their own clause or, in indirect speech, to the speaker.</p>`,
    cam: onRow('s2', 40), lit: 's2c0', look: {}, scene: 's2',
    fig: "A oração relativa em 1.1.1",
  },
  {
    kicker: '1.2', title: "Verbos: tempo, voz e modo", sub: "Orgetorix persuade os helvécios",
    body: `
      <p class="lede">A verb’s ending tells person and number; its stem and endings tell <b>tense</b> (when), <b>voice</b> (active or passive) and <b>mood</b> (indicative, subjunctive, imperative).</p>
      ${cs(['1.2.1', '1.2.2'], "Entre os helvécios, de longe o mais nobre e o mais rico era Orgetorix. Ele, sendo cônsules Marco Messala e Marco Pisão, levado pelo desejo de reinar, formou uma conspiração da nobreza e persuadiu a cidade a sair de seu território com todas as suas forças: era muito fácil, já que superavam todos em coragem, tomar o domínio de toda a Gália.")}
      ${parse('s3')}
      <ul>
        <li><b>Indicative</b> states a fact: ${la('fuit')}, ${la('fecit')}, ${la('persuasit')} (perfect: a completed action).</li>
        <li><b>Passive</b>: ${la('inductus')} (“led on”) is a perfect passive participle; ${la('appellantur')} is present passive.</li>
        <li><b>Subjunctive</b> in a dependent clause: ${la("ut … exirent")}, an <b>indirect command</b> after ${la('persuasit')}. The command was “go out!”; reported, it becomes “that they go out.”</li>
        <li><b>Deponent</b> verbs look passive but mean active: ${la('potiri')} (“to gain control of”), ${la('conantur')} (“they try,” 1.5.1), ${la("mortuus est")} (“he died,” 1.4.3).</li>
      </ul>
      <p><b>Sequence of tenses:</b> after a past main verb (${la('persuasit')}), the subjunctive is imperfect (${la('exirent')}) for the same time or later, pluperfect for earlier. After a present, it is present or perfect.</p>
      <p>Caesar often uses the <b>historical present</b>: ${la("diem dicunt")}, “they name a day,” for a past event. Translate it as past or present, but keep it consistent.</p>`,
    cam: onRow('s3', 38), lit: 's3c0', look: {}, scene: 's3',
    fig: "Uma ordem indireta: ut … exirent",
  },
  {
    kicker: '1.2', title: "Os helvécios e suas fronteiras", sub: "o ablativo numa descrição",
    body: `
      <p class="lede">César dá aos helvécios um motivo para deixar o lar: sua terra é cercada pela natureza.</p>
      ${cs(['1.2.3', '1.2.4', '1.2.5'], "Persuadiu-os disso com mais facilidade porque os helvécios são cercados de todos os lados pela natureza do lugar: de um lado pelo rio Reno, larguíssimo e profundíssimo, que separa a terra helvécia dos germanos; de outro pelo altíssimo monte Jura, que fica entre os sequanos e os helvécios; do terceiro pelo lago Lemano e pelo rio Ródano, que separa a nossa Província dos helvécios. Por essas coisas acontecia que erravam menos amplamente e podiam com menos facilidade fazer guerra aos vizinhos; por isso, sendo homens ávidos de guerra, eram tomados de grande ressentimento.")}
      <p>A figura ilumina os helvécios (vermelho), o Reno ao norte e a leste deles, e o Ródano saindo do lago Lemano em Genava. Seu território, diz César, estendia-se por ${H.long} milhas de comprimento e ${H.wide} de largura (${la("milia passuum CCXL … CLXXX")}, 1.2.6): pequeno demais, pensavam eles, para o seu número e a sua glória na guerra.</p>
      <p>Veja como a descrição é construída: ${la("una ex parte … altera ex parte … tertia")}, “de um lado … de outro … do terceiro”, três <b>ablativos de meio</b> (${la("flumine Rheno, monte Iura, lacu Lemanno et flumine Rhodano")}) com ${la('continentur')}, “são cercados”. Cada barreira recebe uma oração relativa (${la("qui … dividit")}) que a situa. Uma prosa tão ordenada é fácil de resumir: nomeie as três barreiras e a conclusão.</p>
      <p>Depois, os números dos preparativos: queimaram todas as ${H.oppida} cidades e cerca de ${H.vici} aldeias para que, removida a esperança de voltar para casa, ficassem mais prontos para todo perigo, e cada um recebeu a ordem de levar de casa farinha de ${H.months} meses (1.5.2–3).</p>`,
    cam: { target: geoAt(6.4, 46.9, 0), az: 0, el: 60, dist: 30 }, lit: 'helvetii', look: { helv: 1 }, scene: 'gaul',
    fig: "Os helvécios, cercados",
  },
  {
    kicker: '1.2', title: "Particípios e o ablativo absoluto", sub: "uma expressão que prepara a cena",
    body: `
      <p class="lede">A <b>participle</b> is a verbal adjective: it agrees with a noun like an adjective, and has tense and voice like a verb.</p>
      <ul>
        <li>Present active: ${la("-ns, -ntis")}, “-ing”: ${la('petentibus')}, “(to them) asking.”</li>
        <li>Perfect passive: ${la("-tus, -a, -um")}, “having been -ed”: ${la('divisa')}, ${la('inductus')}, ${la('comparatis')}.</li>
        <li>Future active: ${la('-urus')}, “about to”: ${la("portaturi erant")}, “they were going to carry” (1.5.3).</li>
      </ul>
      <p>When a noun and a participle in the <b>ablative</b> stand apart from the rest of the sentence, they form an <b>ablative absolute</b>, a phrase giving the circumstances:</p>
      ${parse('s4')}
      ${en(`“${M.S.s4.en}.” ${AT} (Literalmente: “todas as coisas tendo sido preparadas para a partida”.)`)}
      <p>${la("omnibus rebus … comparatis")} (red) is not the subject or object of ${la('dicunt')}; it tells when, or since, or although. Translate it with “when,” “after,” “since” or “with … -ed” as the sense needs. Caesar uses it constantly: ${la("domum reditionis spe sublata")}, “with the hope of returning home removed” (1.5.3); ${la("regno occupato")}, “once the kingship was seized” (1.3.7).</p>
      <p>Two nouns can make one too, with no participle (Latin has no present participle of “to be”): ${la("M. Messala et M. Pisone consulibus")}, “Messala and Piso (being) consuls,” the Roman way to name a year (1.2.1).</p>`,
    cam: onRow('s4', 38), lit: 's4c0', look: {}, scene: 's4',
    fig: "Um ablativo absoluto em 1.6.3",
  },
  {
    kicker: '1.3', title: "Discurso indireto", sub: "relatar palavras e pensamentos",
    body: `
      <p class="lede">After a verb of saying, thinking, knowing or perceiving, Latin reports the statement with its subject in the <b>accusative</b> and its verb in the <b>infinitive</b>. English says “that”; Latin has no word for it.</p>
      ${parse('s5')}
      ${en(`“${M.S.s5.en}.” ${AT}`)}
      <p>Orgetorix’s argument (red) depends on ${la('persuasit')}: “(it is) very easy to gain control.” Inside it, ${la("cum … praestarent")} (blue) is a subordinate clause, and in indirect statement every subordinate clause goes into the subjunctive.</p>
      <p>The infinitive’s tense is relative to the main verb:</p>
      <ul>
        <li>present (${la('esse')}): the same time as the main verb: “that it <i>was</i>” after a past verb;</li>
        <li>perfect (${la('fuisse')}, ${la("pulsum esse")}): earlier: “that it <i>had been</i>”;</li>
        <li>future (${la("futurum esse")}, ${la("persuasuros [esse]")}): later: “that they <i>would</i> persuade.”</li>
      </ul>
      <p>For example, the Helvetii ${la('existimabant')} that they ${la("vel persuasuros vel vi coacturos")}: “they thought that they would either persuade (the Allobroges) or force them by violence” (1.6.3). ${la('esse')} is often left out with these participles, as here.</p>
      <p>And watch for ${la('se')}: in indirect statement it means the speaker. In ${la("se suis copiis … regna conciliaturum confirmat")} (1.3.6), ${la('se')} is Orgetorix: “he assures them that he will win kingdoms for them with his own forces.”</p>`,
    cam: onRow('s5', 40), lit: 's5c1', look: {}, scene: 's5',
    fig: "Um discurso indireto em 1.2.2",
  },
  {
    kicker: '1.3', title: "Orações subjuntivas", sub: "finalidade, consequência, cum, perguntas e condições",
    body: `
      <p class="lede">Most subjunctives you meet are in dependent clauses. The word that introduces the clause, and what the main clause says, tell you which kind.</p>
      ${parse('s6')}
      ${en(`“${M.S.s6.en}.” ${AT}`)}
      <ul>
        <li><b>Result</b>: ${la('ut')} (negative ${la("ut non")}) after a word of degree (${la("tam, ita, sic, tantus, adeo")}) or a verb like ${la("fit, accidit")}: ${la("fiebat ut … vagarentur … possent")} (red), “it happened that they wandered … could.”</li>
        <li><b>Purpose</b>: ${la('ut')} or ${la('ne')}, “in order to”: ${la("sementes … facere, ut in itinere copia frumenti suppeteret")}, “to sow crops so that there might be a supply of grain on the march” (1.3.1).</li>
        <li><b>Indirect command</b>: ${la('ut/ne')} after a verb of asking or ordering (the last page).</li>
        <li><b>cum</b> + subjunctive: “when,” “since” or “although”: ${la("Cum civitas … ius suum exsequi conaretur … Orgetorix mortuus est")}, “when the state was trying to enforce its right, Orgetorix died” (1.4.3).</li>
        <li><b>Indirect question</b>: a question word + subjunctive after a verb of asking or knowing.</li>
        <li><b>Conditions</b>: ${la('si')}, ${la('nisi')}. Indicative for facts: ${la("si quod est admissum facinus … idem decernunt")}, “if any crime has been committed, they decide” (6.13.6). Subjunctive for the hypothetical: imperfect for “were … would,” pluperfect for “had … would have.”</li>
      </ul>
      <p>Telling purpose from result: purpose is what someone <i>intends</i> (negative ${la('ne')}); result is what <i>happens</i> (negative ${la("ut non")}), usually set up by a word of degree. In 1.2.4 nobody intended the Helvetii to wander less; it followed from their borders.</p>`,
    cam: onRow('s6', 42), lit: 's6c0', look: {}, scene: 's6',
    fig: "Uma oração consecutiva em 1.2.4",
  },
  {
    kicker: '1.3', title: "Gerúndios, gerundivos e o supino", sub: "verbos usados como substantivos e adjetivos",
    body: `
      <p class="lede">Latin makes nouns and adjectives from verbs, and Caesar, writing about plans and preparations, uses them on every page.</p>
      ${parse('s7')}
      ${en(`“${M.S.s7.en}.” ${AT}`)}
      <ul>
        <li>The <b>gerund</b> is a verbal noun: ${la("bellandi cupidi")}, “eager <i>for making war</i>” (1.2.5). It has no nominative; English uses “-ing.”</li>
        <li>The <b>gerundive</b> is a verbal adjective, “to be -ed,” that agrees with a noun: ${la("ad eas res conficiendas")} (red), literally “for these things to be accomplished,” in good English “for accomplishing these things.” ${la('ad')} + gerund or gerundive, and ${la('causa')} + genitive, show <b>purpose</b>.</li>
        <li>With ${la('sum')}, the gerundive shows <b>necessity</b>, the <b>passive periphrastic</b>, with the person who must act in the dative: ${la("id sibi contendendum … existimabat")}, “he thought that this had to be striven for by him” (4.17.2), and ${la("concedendum non putabat")}, “he thought it was not to be granted” (1.7.3).</li>
        <li>The <b>supine</b> in ${la('-u')} follows an adjective: ${la("Perfacile factu esse")}, “that it was very easy <i>to do</i>” (1.3.5). (The ${la('-um')} supine shows purpose after a verb of motion.)</li>
      </ul>
      <p>On the exam, the question is often “The case and use of ${la('conficiendas')} is …” or “${la('contendendum')} expresses …”. Name both: gerundive, accusative, with ${la('ad')} for purpose; gerundive with an implied ${la('esse')}, showing obligation.</p>`,
    cam: onRow('s7', 38), lit: 's7c0', look: {}, scene: 's7',
    fig: "ad eas res conficiendas",
  },
  {
    kicker: '1.4', title: "A ponte de César sobre o Reno", sub: "lendo prosa técnica: Guerra das Gálias 4.17",
    body: `
      <p class="lede">Em 55 a.C., César decidiu atravessar o Reno, e não de barco: atravessar em barcos, diz ele, não era seguro o bastante nem digno da sua dignidade ou da do povo romano. Então seu exército construiu uma ponte.</p>
      ${cs(['4.17.3', '4.17.4', '4.17.5'], "Estabeleceu este plano para a ponte. Juntava duas estacas de um pé e meio de espessura, um pouco apontadas na base, medidas conforme a profundidade do rio, a um intervalo de dois pés uma da outra. Depois de baixá-las ao rio com máquinas e cravá-las com malhos, não retas como uma estaca, a prumo, mas inclinadas para a frente, de modo que pendessem com a corrente do rio, colocava diante delas outras duas unidas do mesmo modo, a um intervalo de quarenta pés da parte inferior, voltadas contra a força e o ímpeto do rio.")}
      <p>A figura a constrói na ordem de César. Cada <b>par de estacas</b> (${B.beam} pés de espessura, ${B.pairGap} pés de distância) pende com a corrente; ${B.between} pés rio abaixo, o <b>par oposto</b> pende contra ela. Uma <b>viga transversal</b> de ${B.trabs} pés de espessura encaixa no vão de cada par, e dois <b>travessões</b> (${la('fibulae')}, vermelho) travam cada extremidade. Depois vêm o tabuleiro, as <b>estacas de contraforte</b> inclinadas rio abaixo e os <b>defensas</b> rio acima.</p>
      ${cs(['4.17.7'], "Mantidas afastadas essas peças e ligadas em sentido contrário, era tão grande a firmeza da obra e tal a natureza da estrutura que, quanto maior a força da água se lançando contra ela, mais firmemente as partes ficavam presas umas às outras.")}
      <p>Esse é o ponto que César quer que você veja: o próprio rio aperta as juntas (observe a corrente subir). A frase é uma <b>oração consecutiva</b> (${la("tanta … ut")}) que contém uma comparação, ${la("quo maior … hoc artius")}: “quanto maior … tanto mais firmemente”.</p>
      <p>A prosa técnica pede que você monte uma imagem, peça por peça: liste as partes, depois os números (${la('sesquipedalia')}: 1½ pé; ${la("pedum quadragenum")}: quarenta pés, distributivo). A contagem e o espaçamento dos cavaletes na figura são desenhados, não dados. A ponte inteira ficou pronta em ${B.days} dias a partir de quando começou a ser trazida a madeira (${la(M.BRIDGE_418)}, 4.18.1).</p>`,
    cam: { target: [ST.bridge, -1.2, 0], az: -36, el: 22, dist: 64 }, lit: 'fibulae', look: {}, scene: 'bridge',
    fig: "A ponte sobre o Reno, 4.17",
  },
  {
    kicker: '1.4', title: "Os druidas e a leitura à primeira vista", sub: "Guerra das Gálias 6.13–14: resumo e evidências",
    body: `
      <p class="lede">In Book 6 Caesar pauses the war to describe the Gauls. Only two classes, he says, count for anything: the Druids and the knights. The common people are treated almost as slaves.</p>
      ${cs(['6.13.4', '6.13.5'], "Os primeiros participam das coisas divinas, cuidam dos sacrifícios públicos e privados e interpretam questões religiosas; a eles acorre grande número de jovens para receber instrução, e são tidos em grande honra entre eles. Pois decidem sobre quase todas as disputas, públicas e privadas,")}
      ${cs(['6.13.10'], "Numa época fixa do ano sentam-se em um lugar consagrado, no território dos carnutes, região considerada o centro de toda a Gália. Aqui se reúnem, vindos de toda parte, todos os que têm disputas, e obedecem aos decretos e julgamentos deles.")}
      ${cs(['6.14.3'], "Dizem que ali aprendem de cor grande número de versos. E assim alguns permanecem no treinamento por vinte anos.")}
      <p>The figure shows the order Caesar describes: Druids (red) and knights (blue) above, the common people below; and the assembly gathering round the chief Druid (${la("his … omnibus druidibus praeest unus")}, 6.13.8).</p>
      <p><b>Reading at sight</b>, as the exam asks for half its multiple-choice questions:</p>
      <ol>
        <li>Read the English introduction and the whole passage first, for the gist.</li>
        <li>Sentence by sentence: find the main verb, its subject and object; bracket the clauses (${la("ut, cum, qui, si")}); match adjectives by their endings.</li>
        <li>Use what you know: here, Roman ideas of priests and judges, and Caesar’s habit of explaining Gallic customs to Roman readers.</li>
      </ol>
      <p><b>Summarizing</b> means the main idea and the sequence, in your own words: “The Druids are priests and judges, trained for years by memorizing verses, and meet once a year in the Carnutes’ land to settle disputes.” <b>Citing evidence</b> (Reading 1.4) means quoting the Latin that supports a claim and explaining it: the claim “Caesar presents the Druids as powerful” is supported by ${la("magnoque hi sunt apud eos honore")} and ${la("eorumque decretis iudiciisque parent")}, where everyone obeys their decisions.</p>`,
    cam: { target: [ST.druids - 1.5, 1.2, 0], az: 0, el: 24, dist: 70 }, lit: 'assembly', look: {}, scene: 'druids',
    fig: "Os druidas e a assembleia",
  },
];

const words = key => M.S[key].words.length;
export const PLATES = {
  parts: { text: "As três partes da Gália de César: belgas ao norte, aquitanos no sudoeste, celtas (gauleses) entre eles. Desenhado conforme os rios dele, não medido.", facts: s => [['lit', M.PARTS[M.gaulU(M.U(s, 'gaul')).k].name]] },
  province: { text: "A Província: Gallia Narbonensis, romana desde os anos 120 a.C. César a chama de “provincia nostra”.", facts: () => [] },
  helvetii: { text: "Os helvécios, cercados pelo Reno, pelo Jura e pelo lago Lemano com o Ródano (1.2.3).", facts: () => [['territory', `${H.long} × ${H.wide} milhas romanas`], ["cidades queimadas", `${H.oppida}; aldeias cerca de ${H.vici}`]] },
  rivers: { text: "Os rios que César cita como fronteiras, da nascente à foz.", facts: () => M.RIVERS.map(r => [r.name.split(' ')[0], r.name.split('(')[1].replace(')', '')]) },
  places: { text: "Genava, onde a ponte sobre o Ródano foi cortada (1.7.2); a terra dos carnutes, onde os druidas se reúnem (6.13.10); a ponte sobre o Reno, provavelmente perto de Coblença.", facts: () => [] },
  ...Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].flatMap(k => [
    [k, { text: `César ${M.S[k].ref}, palavra por palavra, na ordem dele. Passe o cursor sobre uma peça para ver sua gramática.`, facts: () => [['words', String(words(k))], ['translation', M.S[k].en]] }],
    [`${k}agree`, { text: "Os arcos ligam palavras que concordam em gênero, número e caso, ou um verbo e o caso que ele rege.", facts: () => M.S[k].arches.map(([i, j]) => [M.S[k].words[i].w, M.S[k].words[j].w]) }],
    ...M.S[k].clauses.map(([i0, i1, , lab], c) => [`${k}c${c}`, { text: `${lab[0].toUpperCase()}${lab.slice(1)}.`, facts: () => [["Latim", M.S[k].words.slice(i0, i1 + 1).map(w => w.w).join(' ')]] }]),
  ])),
  river: { text: "O Reno: largo, rápido e profundo (4.17.2). A água está desenhada com 18 pés de profundidade; César não dá a profundidade.", facts: () => [["profundidade desenhada", `${B.depth} ft`]] },
  current: { text: "A corrente. As estacas se inclinam de modo que, quanto mais forte ela empurra, mais firmes ficam as juntas (4.17.7).", facts: () => [] },
  posts: { text: "Pares de estacas de um pé e meio de espessura, a dois pés de distância, apontadas na base e cravadas inclinadas com a corrente.", facts: () => [['thick', `${B.beam} ft`], ['apart', `${B.pairGap} ft`]] },
  opposed: { text: "O par oposto, quarenta pés rio abaixo, inclinado contra a corrente.", facts: () => [['distance', `${B.between} ft`]] },
  trabs: { text: "Vigas transversais de dois pés de espessura, encaixadas no vão de dois pés no topo de cada par.", facts: () => [['thick', `${B.trabs} ft`]] },
  fibulae: { text: "Dois travessões em cada ponta da viga transversal: mantêm as estacas afastadas e a viga firme.", facts: () => [["por viga transversal", '4']] },
  deck: { text: "O tabuleiro: madeiras postas no sentido do comprimento, depois varas e trançado de vime (4.17.8).", facts: () => [] },
  buttress: { text: "Estacas cravadas em diagonal do lado rio abaixo, ligadas à obra, recebendo a força do rio como um aríete (4.17.9).", facts: () => [] },
  fenders: { text: "Quebra-gelos um pouco rio acima, contra troncos de árvores ou barcos lançados para destruir a ponte (4.17.10).", facts: () => [] },
  classes: { text: "As duas classes “que têm algum valor e honra”: druidas e cavaleiros (6.13.1-3).", facts: () => [] },
  druids: { text: "Os druidas: sacerdotes, mestres e juízes, isentos de guerra e de impostos (6.13.4-6.14.1).", facts: () => [['training', `até ${M.DRUIDS.years} anos`]] },
  knights: { text: "Os cavaleiros: a nobreza guerreira (6.15).", facts: () => [] },
  plebs: { text: "“plebes paene servorum habetur loco”: o povo comum é tido quase como escravo.", facts: () => [] },
  chief: { text: "Um druida preside a todos, com a mais alta autoridade (6.13.8).", facts: () => [] },
  assembly: { text: "Uma vez por ano, no território dos carnutes, “considerado o centro de toda a Gália”, os druidas se sentam em julgamento (6.13.10).", facts: () => [['gathering', `${M.CROWD} drawn`]] },
};
