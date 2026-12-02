// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords and spellings come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, rn, spell } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
// a four-voice score: soprano and alto on the treble staff, tenor and bass on the bass staff, numerals under
const satb = (chords, nums, { key, d = 'h', label, bpm = 66, marks = [] } = {}) => score({
  key, play: true, bpm, label, under: nums,
  staves: [{ clef: 'treble', voices: [0, 1].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v ? 'down' : 'up' })) },
    { clef: 'bass', voices: [2, 3].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v === 2 ? 'up' : 'down' })) }],
});
// chords in one staff, one per half note: pairs of applied chord and target
const pairs = (k, nums, { clef = 'treble', label, oct = 4 } = {}) => score({
  clef, key: k, play: true, bpm: 72, label, under: nums,
  notes: nums.map(n => M.tok(T.roman(k, n).notes.map(x => T.note({ ...T.parse(x), oct: T.parse(x).oct - T.parse(T.roman(k, n).notes[0]).oct + oct })), 'h')).join(' '),
});

const { G_PHRASE } = M;
const G_PLAIN = G_PHRASE.satb.map(c => c.map(n => (n === 'C#5' ? 'C5' : n)));
const LAD = M.LADDER;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Função secundária", sub: "dominantes aplicadas e acordes de sensível, e como escrevê-los",
    body: `
      <p class="lede">Um acorde que não é a tônica pode soar, por um instante, como uma tônica. Você faz isso colocando diante dele a sua própria dominante, emprestada da tonalidade desse acorde.</p>
      <p>A figura toca uma frase em C maior. Seu terceiro acorde, D–F♯–A–C, não pertence à tonalidade: F♯ é cromático. Ele é o acorde de dominante com sétima de G, então puxa para G do mesmo modo que V7 puxa para I, e por esse instante G soa como a casa. Depois a frase volta a C.</p>
      ${satb(M.OPEN.satb, M.OPEN.nums, { label: "C maior: I, IV, V seis-cinco de V, V, I a quatro vozes, com o baixo subindo F, F sustenido, G" })}
      <p>Isso é <b>tonicização</b>, e o acorde que a produz tem uma <b>função secundária</b>: uma <b>dominante secundária</b> (dominante aplicada, V/x ou V7/x) ou um <b>acorde de sensível secundário</b> (vii°/x, vii°7/x ou viiø7/x). O numeral depois da barra nomeia o acorde que está sendo tonicizado: V<sup>6</sup><sub>5</sub>/V lê-se “cinco-seis-cinco de cinco”.</p>
      <p>Este capítulo trata de grafar acordes secundários em qualquer tonalidade, de ouvi-los e encontrá-los na música, de distinguir uma tonicização de uma mudança de tonalidade e de escrevê-los a quatro vozes.</p>`,
    cam: { target: [ST.open + 0.2, -0.9, 0.6], az: -3, el: 10, dist: 50 }, lit: 'applied', look: { lt: 0 }, scene: 'open',
    fig: "Uma dominante aplicada e seu alvo",
  },
  {
    kicker: '7.1', title: "Tonicização", sub: "uma tônica temporária, feita com um grau de escala alterado",
    body: `
      <p class="lede">A tonalidade que inicia e encerra uma obra é a sua tonalidade <b>tônica</b> (principal). Outros acordes podem soar como se fossem tônicas temporárias: esse processo é a <b>tonicização</b>.</p>
      <p>Para fazer G soar como tônica estando em C maior, a música precisa da sensível de G, F♯, no lugar de F. Esse grau de escala alterado (${deg(4)} elevado a ♯${deg(4)}) aparece com um acidente na partitura, e é o que você vê e ouve primeiro. Na figura, F desliza para F♯ e G sobe como a tônica temporária.</p>
      <p>A tonicização é <b>local e breve</b>: dura um acorde ou dois, não há cadência clara na nova tonalidade e a tonalidade principal não muda. A música continua em C maior, e a análise permanece em C, com os numerais com barra marcando os acordes emprestados.</p>
      <p>Compare duas frases em ${kn('G')}. A primeira é diatônica: I, IV, ii, V. Na segunda, uma nota muda, de C para C♯, e o ii vira V/V: a meia cadência em V agora soa como uma pequena chegada a uma tônica.</p>
      ${listen(M.prog(G_PLAIN), { bpm: 66, text: "Diatônica: I IV ii V" })}
      ${satb(G_PHRASE.satb, G_PHRASE.nums, { key: 'G', label: "G maior: I, IV, V de V, V a quatro vozes, com o soprano subindo B, C, C sustenido, D" })}`,
    cam: { target: [ST.tonic + 0.2, 0.9, 0], az: -4, el: 22, dist: 26 }, lit: 'tmp', look: { lt: 0 }, scene: 'tonic',
    fig: "F vira F♯; G vira tônica",
  },
  {
    kicker: '7.1', title: "Dominantes secundárias", sub: "V/x e V7/x: a dominante de uma tríade maior ou menor",
    body: `
      <p class="lede">A maneira mais comum de tonicizar um acorde é precedê-lo com a sua própria dominante: uma <b>dominante</b> <b>secundária</b> (ou <b>aplicada</b>). V/V (“cinco de cinco”) é a dominante da dominante.</p>
      <p>Em C maior, V é G–B–D. Sua própria dominante é D–F♯–A (V/V), ou, com sétima, D–F♯–A–C (V7/V). Ela resolve em V exatamente como V resolve em I, usando a força da progressão de dominante para tônica para afirmar uma nova tônica, temporária.</p>
      <p>V é o acorde mais tonicizado, mas <b>qualquer tríade maior ou menor</b> pode sê-lo: V/ii resolve em ii, V/IV em IV, V/vi em vi. Uma tríade diminuta não pode ser tônica, nem por um instante, então vii° no modo maior (e ii° no menor) nunca é tonicizado. A figura percorre os cinco alvos em C maior, cada um com seu V7 acima.</p>
      ${tbl(['target', 'V/x', 'V7/x'], LAD.map(l => [`${rn(l.t)} (${spell(M.KEY, l.t)})`, `${rn('V/' + l.t)}: ${spell(M.KEY, 'V/' + l.t)}`, `${rn('V7/' + l.t)}: ${spell(M.KEY, 'V7/' + l.t)}`]))}
      ${pairs(M.KEY, LAD.flatMap(l => [`V7/${l.t}`, l.t]), { label: "C maior: cada dominante aplicada com sétima seguida de seu alvo, ii, iii, IV, V, vi" })}
      <p>V/IV no modo maior é a própria tríade da tônica; só a sétima (B♭ em C) faz com que soe aplicada. As dominantes secundárias quase sempre pedem acidentes, e aparecem como tríades ou acordes de dominante com sétima, em qualquer inversão que convenha ao contexto: V<sup>6</sup>/V, V<sup>6</sup><sub>5</sub>/V, V<sup>4</sup><sub>2</sub>/IV.</p>`,
    cam: { target: [ST.ladder, -0.2, 0], az: 0, el: 6, dist: 66 }, lit: 'diatonic', look: { lt: 0 }, scene: 'ladder',
    fig: "Cada alvo e sua dominante",
  },
  {
    kicker: '7.1', title: "Grafar dominantes secundárias", sub: "uma quinta acima, uma tríade maior, uma sétima menor",
    body: `
      <p class="lede">Para grafar V7/x: encontre a fundamental do acorde-alvo x, suba uma quinta justa e construa ali um acorde de dominante com sétima (uma tríade maior e uma sétima menor). Deixe os acidentes caírem onde precisarem.</p>
      <ol>
        <li>Encontre o alvo: em ${kn("Eb")}, V é ${spell("Eb", 'V')}.</li>
        <li>Suba uma quinta justa a partir de sua fundamental: ${sh(T.roman("Eb", 'V').notes[0])} → ${sh(T.roman("Eb", 'V7/V').notes[0])}.</li>
        <li>Construa uma tríade maior e uma sétima menor: ${spell("Eb", 'V7/V')}.</li>
      </ol>
      <p>Aparecem dois tipos de alteração:</p>
      <ul>
        <li>A terça do acorde é a <b>sensível temporária</b>, um semitom abaixo da fundamental do alvo. Costuma ser uma nota elevada: um sustenido, ou um <b>bequadro</b> em uma tonalidade com bemóis (A♮ em V7/V de E♭ maior, B♮ em V7/vi).</li>
        <li>A sétima às vezes exige uma nota abaixada: V7/IV em C é ${spell('C', 'V7/IV')}, com B♭ (um bemol, ou um bequadro em uma tonalidade com sustenidos).</li>
      </ul>
      ${pairs("Eb", ['V7/V', 'V', 'V7/vi', 'vi', 'V7/ii', 'ii'], { label: "E bemol maior: V7 de V para V, V7 de vi para vi, V7 de ii para ii, com bequadros e bemóis" })}
      <p>No modo menor, os alvos são as tríades maiores e menores III, iv, V, VI e VII (ii° é diminuta). Em ${kn('g')}: ${['V7/III', 'V7/iv', 'V7/VI'].map(n => `${rn(n)} = ${spell('g', n)}`).join('; ')}.</p>
      <p>As inversões seguem o baixo: com a sensível temporária no baixo é V<sup>6</sup>/x ou V<sup>6</sup><sub>5</sub>/x; com a sétima no baixo, V<sup>4</sup><sub>2</sub>/x.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: -2, el: 6, dist: 52 }, lit: 'vx', look: { lt: 0 }, scene: 'ladder',
    fig: "V7/x, grafado sobre cada alvo",
  },
  {
    kicker: '7.1', title: "Tonicização ou modulação?", sub: "ouvir e encontrar dominantes secundárias",
    body: `
      <p class="lede">Uma tonicização é passageira: um acorde ou dois, e nenhuma cadência clara na nova tonalidade. Quando uma nova tonalidade é confirmada por uma cadência e a música permanece nela, a tonalidade mudou: isso é uma <b>modulação</b>.</p>
      <p>As duas fileiras da figura começam iguais. Na primeira, G é tonicizado por dois acordes e a frase se encerra com uma cadência em C: a tonalidade nunca mudou. Na segunda, a música se assenta em G e o confirma com uma cadência autêntica perfeita em G.</p>
      ${listen(M.prog(M.MODUL.tonic.nums.map((n, i) => M.voiced(M.MODUL.tonic.keys[i], n)), 'q'), { bpm: 84, text: "Tonicização: de volta a C" })}
      ${listen(M.prog(M.MODUL.modul.nums.map((n, i) => M.voiced(M.MODUL.modul.keys[i], n)), 'q'), { bpm: 84, text: "Modulação: uma cadência em G" })}
      <p>Como encontrar uma dominante secundária:</p>
      <ul>
        <li><b>Em uma partitura</b>, procure acidentes que não estão na armadura de clave (e que não são o ${deg(6)} e o ${deg(7)} elevados do modo menor). Um sustenido ou bequadro que sobe por semitom costuma ser uma sensível temporária; encontre o acorde para o qual ela conduz.</li>
        <li><b>De ouvido</b>, escute uma nota cromática que puxa para cima por semitom, muitas vezes no baixo (♯${deg(4)} → ${deg(5)} sob V<sup>6</sup>/V → V), e um acorde maior onde se esperava um menor (ii virando V/V, iii virando V/vi).</li>
        <li>Depois nomeie o alvo: o acorde em que o acorde aplicado resolve. O acorde secundário é V ou V7 dele.</li>
      </ul>`,
    cam: { target: [ST.modul, -0.3, 0], az: 0, el: 6, dist: 62 }, lit: 'tonicrow', look: { lt: 0 }, scene: 'modul',
    fig: "Dois acordes em G, ou o resto da peça",
  },
  {
    kicker: '7.2', title: "Escrita a quatro vozes de dominantes secundárias", sub: "a sensível temporária sobe; a sétima desce",
    body: `
      <p class="lede">Uma dominante secundária se escreve a vozes como qualquer dominante: todas as regras de dobramento e condução de vozes de V e V7 valem, medidas a partir do acorde tonicizado por ela.</p>
      <ul>
        <li>A <b>sensível temporária</b> (a terça de V/x) resolve <b>para cima por semitom</b> na fundamental do alvo e <b>nunca é dobrada</b>.</li>
        <li>A <b>sétima do acorde</b> de V7/x resolve <b>para baixo por grau</b>.</li>
        <li>Como em V7 → I, um V7/x completo resolve em um alvo incompleto (fundamental triplicada, quinta omitida), e um V7/x incompleto (quinta omitida, fundamental dobrada) em um completo.</li>
        <li>Evite quintas e oitavas paralelas, como sempre. Mantenha a nota cromática na voz que tinha a forma natural (F em uma voz, F♯ na mesma voz em seguida), em vez de deixar F e F♯ em vozes diferentes de acordes vizinhos (uma falsa relação).</li>
      </ul>
      ${satb(M.SATB72.satb, M.SATB72.nums, { label: "C maior: I, V7 de V, V, I a quatro vozes; F sustenido sobe para G, C desce para B", marks: [[], ['~', '!', '', ''], ['~', '!', '', '']] })}
      <p>Na figura, cada voz é uma linha através das alturas. O F♯ do contralto (vermelho) sobe um semitom até G; o C do soprano, a sétima (azul), desce para B. As outras vozes tomam as notas mais próximas.</p>`,
    cam: { target: [ST.satb, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt72', look: { lt: 0 }, scene: 'satb',
    fig: "V7/V → V a quatro vozes",
  },
  {
    kicker: '7.2', title: "Sugerir uma dominante secundária", sub: "uma linha de baixo sob ♯4̂ → 5̂",
    body: `
      <p class="lede">Quando você escreve uma linha de baixo sob uma melodia dada, as duas linhas sugerem acordes. Uma altura cromática na melodia pode sugerir uma tonicização.</p>
      <p>O caso mais comum: ♯${deg(4)} subindo para ${deg(5)}. F♯ para G em C maior é a sensível de G indo para sua tônica, então sugere V/V (ou V7/V) indo para V. Harmonize o F♯ com um baixo em D (V/V em posição fundamental), nunca com F♯ também no baixo: isso dobraria a sensível temporária.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.BASS72.sop.map((n, i) => n + 'q' + (i === 4 ? '!' : '')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.BASS72.bass.map(n => n + 'q').join(' ') }] }],
        time: '3/4', under: M.BASS72.nums, play: true, bpm: 76, label: "C maior, soprano E D C A F sustenido G sobre o baixo C B C F D G: I, V6, I, IV, V de V, V" })}
      <p>A mesma ideia funciona no baixo: uma linha de baixo ${deg(4)}, ♯${deg(4)}, ${deg(5)} (F, F♯, G) põe a sensível temporária no baixo, V<sup>6</sup>/V ou V<sup>6</sup><sub>5</sub>/V, como na frase de abertura deste capítulo. Outras notas cromáticas apontam para outros alvos: ♯${deg(1)} → ${deg(2)} sugere V/ii, ♯${deg(5)} → ${deg(6)} sugere V/vi, e ♭${deg(7)} → ${deg(6)} a sétima de V7/IV.</p>
      <p>Indique as harmonias sugeridas com algarismos romanos e arábicos, escrevendo a barra para o acorde aplicado (V/V, V<sup>6</sup>/V).</p>`,
    cam: { target: [ST.bass, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'sharp4', look: { lt: 0 }, scene: 'bass',
    fig: "♯4̂ → 5̂ sobre o baixo",
  },
  {
    kicker: '7.3', title: "Acordes de sensível secundários", sub: "vii°/x, vii°7/x e viiø7/x",
    body: `
      <p class="lede">Um acorde também pode ser tonicizado pelo seu próprio acorde de sensível: um <b>acorde de sensível</b> <b>secundário</b> (aplicado), também chamado de acorde de sétima diminuta secundário. Sua fundamental é a sensível do acorde que está sendo tonicizado.</p>
      <p>vii°7/V em C maior tonicíza G: sua fundamental é a sensível de G, F♯ (♯${deg(4)} de C), e ele empilha três terças menores, ${spell(M.KEY, 'viio7/V')}. vii°7/ii tonicíza ii (D menor) e é construído sobre C♯, ♯${deg(1)}.</p>
      <ul>
        <li>O <b>totalmente diminuto</b> (vii°7/x, três terças menores) pode tonicizar <b>qualquer</b> tríade maior ou menor.</li>
        <li>O <b>meio-diminuto</b> (viiø7/x, uma terça maior no topo) ocorre naturalmente só no modo maior, então pode tonicizar apenas tríades <b>maiores</b>: viiø7/V (${spell(M.KEY, 'viiø7/V')}) e viiø7/IV, nunca viiø7/ii.</li>
        <li>A tríade, vii°/x, é usada como o vii° diatônico: apenas em <b>primeira inversão</b>, vii°<sup>6</sup>/x. Os acordes com sétima podem estar em qualquer inversão que o contexto peça.</li>
      </ul>
      ${pairs(M.KEY, ['viio7/V', 'V', 'viiø7/V', 'V', 'viio6/ii', 'ii'], { label: "C maior: vii sétima totalmente diminuta de V para V, vii sétima meio-diminuta de V para V, vii sexta diminuta de ii para ii" })}
      <p>De ouvido, um acorde de sétima diminuta tem um som tenso e simétrico: todas as terças do mesmo tamanho. Escute essa tensão resolvendo em uma tríade maior ou menor cuja fundamental está um semitom acima da fundamental do acorde.</p>`,
    cam: { target: [ST.lt - 2.6, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'dim7', look: { lt: 0 }, scene: 'lt',
    fig: "Três terças menores sobre F♯",
  },
  {
    kicker: '7.3', title: "Grafar acordes de sensível secundários", sub: "descer um semitom e depois empilhar terças",
    body: `
      <p class="lede">Para grafar vii°7/x: encontre a fundamental do alvo, desça uma segunda menor até sua sensível e empilhe três terças menores. Para viiø7/x faça a última terça maior.</p>
      <p>A sensível está sempre um semitom abaixo da fundamental do alvo, escrita com a letra seguinte para baixo: para E♭ a sensível é D (não C♯). A sétima diminuta acima dela fica então uma terça menor acima da quinta, muitas vezes um bemol: E♭ em vii°7/V de C, D♭ em vii°7/IV.</p>
      ${tbl(['target', 'vii°7/x', "viiø7/x (só alvos maiores)"], LAD.map(l => [rn(l.t), spell(M.KEY, 'viio7/' + l.t), l.tgt.quality === 'M' ? spell(M.KEY, 'viiø7/' + l.t) : '—']))}
      <p>Em ${kn(M.MINOR)}, a forma totalmente diminuta serve para todos os alvos: ${M.minorTargets(M.MINOR).map(n => `${rn('viio7/' + n)} = ${spell(M.MINOR, 'viio7/' + n)}`).join('; ')}.</p>
      ${pairs(M.MINOR, ['viio7/iv', 'iv', 'viio7/V', 'V'], { label: "A menor: vii sétima diminuta de iv para iv, vii sétima diminuta de V para V", oct: 4 })}
      <p>A figura agora traz vii°7/x sobre cada alvo. Ele compartilha três notas com V7/x: vii°7/V (F♯ A C E♭) é V7/V (D F♯ A C) sem sua fundamental, com E♭ acrescentado no topo. Os dois levam ao mesmo alvo pela mesma sensível temporária.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: 2, el: 6, dist: 52 }, lit: 'viix', look: { lt: 1 }, scene: 'ladder',
    fig: "vii°7/x, grafado sobre cada alvo",
  },
  {
    kicker: '7.4', title: "Escrita a quatro vozes de acordes de sensível secundários", sub: "todas as vozes se movem por grau",
    body: `
      <p class="lede">Escreva a vozes os acordes de sensível secundários como faria com o vii° e o vii°7 diatônicos, medidos a partir do alvo: valem os mesmos dobramentos e resoluções.</p>
      <ul>
        <li>A fundamental, a <b>sensível temporária</b>, sobe por semitom até a fundamental do alvo. Não a dobre.</li>
        <li>A <b>sétima</b> resolve <b>para baixo por grau</b> (em vii°7/V de C, de E♭ para D).</li>
        <li>A quinta costuma descer por grau; a terça pode subir ou descer (aqui A desce para G, de modo que a sensível de C, B, não é dobrada em V).</li>
        <li>vii°<sup>6</sup>/x, a tríade, dobra sua terça (o baixo), como faz vii°<sup>6</sup>.</li>
      </ul>
      ${satb(M.SATB74.satb, M.SATB74.nums, { label: "C maior: IV, vii sétima totalmente diminuta de V, V, I a quatro vozes; F sustenido sobe para G, E bemol desce para D", marks: [[], ['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>Na figura, cada voz de vii°7/V se move por grau até V: F♯ (baixo) sobe para G, E♭ (tenor) desce para D, C (soprano) desce para B, A (contralto) desce para G.</p>`,
    cam: { target: [ST.ltvl, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt74', look: { lt: 0 }, scene: 'ltvl',
    fig: "vii°7/V → V a quatro vozes",
  },
  {
    kicker: '7.4', title: "Erros com acordes secundários", sub: "notas de tendência sem resolução, dobramentos, paralelas",
    body: `
      <p class="lede">A maioria dos erros com acordes aplicados vem de esquecer que suas notas alteradas são notas de tendência.</p>
      <ul>
        <li><b>A sensível temporária não sobe</b> (aqui F♯ desce para D), ou é dobrada.</li>
        <li><b>A sétima não desce</b>: ela salta ou sobe (aqui E♭ salta para cima até G).</li>
        <li><b>Quintas ou oitavas paralelas</b>, sobretudo quando V/x e seu alvo estão ambos em posição fundamental, com as fundamentais a uma quinta de distância.</li>
        <li><b>Uma grafia errada</b>: a sensível escrita de forma enarmônica (G♭ no lugar de F♯) ou o acorde construído sobre a nota errada.</li>
      </ul>
      ${satb(M.ERRORS.wrong, M.ERRORS.nums, { d: 'w', label: "Incorreto: vii sétima totalmente diminuta de V para V com a sétima saltando para cima e a sensível descendo", marks: [['', '', '!', '!'], ['', '', '!', '!']] })}
      ${satb(M.ERRORS.right, M.ERRORS.nums, { d: 'w', label: "Correto: a sétima desce para D e a sensível sobe para G", marks: [['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>As duas versões acima usam os mesmos acordes. Na prova, verifique cada acorde aplicado: sua sensível está um semitom abaixo da fundamental do acorde seguinte, e vai para lá? Sua sétima desce por grau?</p>`,
    cam: { target: [ST.errors - 1.4, 2.4, 0], az: -2, el: 8, dist: 54 }, lit: 'wrong', look: { lt: 0 }, scene: 'errors',
    fig: "Certo e errado",
  },
];

const ladderNum = s => M.LADDER[M.ladderAt(s).k];
export const PLATES = {
  prog: { text: "Uma frase em C maior que tonicizá V por um instante: IV, depois V⁶₅/V com F♯ no baixo, depois V. O baixo sobe F, F♯, G por semitons.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['key', "C maior"], ['now', n ? rn(n) : 'rest'], ["nota cromática", 'F♯']]; } },
  applied: { text: "V⁶₅/V é o acorde de dominante com sétima de G em primeira inversão. Sua terça, F♯, é a sensível de G; sua sétima, C, desce para B.", facts: () => [['notes', spell(M.KEY, 'V65/V')], ['bass', "F♯ (a terça)"], ["resolve em", `V: ${spell(M.KEY, 'V')}`]] },
  target: { text: "V, o acorde que está sendo tonicizado. Precedido pela sua própria dominante, soa por um instante como uma tônica; o acorde seguinte, I, traz C de volta.", facts: () => [['notes', spell(M.KEY, 'V')], ['quality', 'major']] },
  kbo: { text: "Cada acorde da frase no teclado. As teclas do acorde aplicado são vermelhas, as do seu alvo azuis.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['chord', n ? rn(n) : 'rest'], ['keys', n ? M.OPEN.satb[M.openAt(s).k].map(x => T.show(x)).join(' ') : '–']]; } },
  kbt: { text: "C maior usa só as teclas brancas. Uma tecla preta em C maior é uma nota cromática: um grau da escala alterado.", facts: () => [["C maior", T.keyScale(M.KEY).slice(0, 7).map(sh).join(' ')]] },
  ckey: { text: "A tonalidade principal: a tônica em que a peça começa e termina. A tonicização não a muda.", facts: () => [['tonic', 'C'], ['signature', "sem sustenidos nem bemóis"]] },
  tmp: { text: "Com F elevado a F♯, as notas em torno de G são as de G maior, e G soa como tônica. O F♯ é ♯4̂ em C e a sensível em G.", facts: s => [["grau alterado", `${M.TON_ALTER.from} → ${sh(M.TON_ALTER.to + '4')}`], ["tônica temporária", M.TON_LOCAL], ['now', M.tonicAt(s).g > 0.5 ? "G tonicizado" : "C maior"]] },
  diatonic: { text: "As sete tríades de C maior. Cinco delas, as maiores e menores, podem ser tonicizadas; I já é a tônica, e vii° é diminuta e não pode.", facts: s => [["alvo agora", rn(ladderNum(s).t)], ['tonicizable', M.TARGETS.map(rn).join(' ')], ['not', "vii° (diminuta)"]] },
  vx: { text: "V7/x: um acorde de dominante com sétima cuja fundamental está uma quinta justa acima da fundamental do alvo. Sua terça é a sensível temporária (vermelha quando precisa de um acidente).", facts: s => { const l = ladderNum(s); return [['chord', rn('V7/' + l.t)], ['notes', spell(M.KEY, 'V7/' + l.t)], ["resolve em", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  viix: { text: "vii°7/x: um acorde de sétima diminuta cuja fundamental é a sensível do alvo, um semitom abaixo da fundamental dele.", facts: s => { const l = ladderNum(s); return [['chord', rn('viio7/' + l.t)], ['notes', spell(M.KEY, 'viio7/' + l.t)], ["resolve em", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  tonicrow: { text: "Tonicização: V7/V e V em C. G soa como tônica por dois acordes, mas não há cadência em G; a frase termina com V7–I em C.", facts: () => [['key', "C maior o tempo todo"], ['tonicized', "V (G)"], ['cadence', "em C"]] },
  modrow: { text: "Modulação: depois de V7/V, a música permanece em G e a confirma com uma cadência autêntica perfeita em G. A tonalidade mudou.", facts: () => [['from', "C maior"], ['to', "G maior"], ['cadence', "V7–I em G"]] },
  satb72: { text: "I, V7/V, V, I a quatro vozes. O V7/V completo resolve em um V incompleto (fundamental triplicada), como um V7 completo resolve em I.", facts: () => [['V7/V', spell(M.KEY, 'V7/V')], ["erros (vlErrors)", `${T.vlErrors(M.SATB72.satb, M.KEY).length}`]] },
  lt72: { text: "F♯, a sensível temporária, sobe um semitom até G, a fundamental de V. Nunca a dobre.", facts: () => [['from', "F♯4 (contralto)"], ['to', 'G4'], ['interval', T.interval('F#4', 'G4').long]] },
  sev72: { text: "C, a sétima de V7/V, desce por grau até B, a terça de V.", facts: () => [['from', "C5 (soprano)"], ['to', 'B4'], ['interval', T.interval('C5', 'B4').long]] },
  twovoice: { text: "Uma linha de soprano e baixo sugerindo I, V⁶, I, IV, V/V, V: uma meia cadência sobre um V tonicizado.", facts: () => [['soprano', M.BASS72.sop.map(x => T.show(x)).join(' ')], ['bass', M.BASS72.bass.map(x => T.show(x)).join(' ')]] },
  sharp4: { text: "♯4̂ → 5̂: em C maior, F♯ para G. A melodia toma emprestada a sensível de G, o que sugere V/V → V.", facts: () => [['♯4̂', 'F♯'], ['5̂', 'G'], ['implied', "V/V → V"]] },
  kblt: { text: "O acorde de sensível aplicado no teclado, depois V. F♯ e E♭ estão ambos fora de C maior.", facts: s => [['now', M.ltAt(s).half ? rn('viiø7/V') : rn('viio7/V')]] },
  stack: { text: "As três notas graves, F♯ A C, formam uma tríade diminuta: duas terças menores sobre a sensível de G.", facts: () => [['root', 'F♯'], ['thirds', "3m + 3m"], ["intervalo externo", "quinta diminuta"]] },
  dim7: { text: "vii°7/V: três terças menores, F♯ A C E♭. A sétima, E♭, é uma sétima diminuta acima da fundamental.", facts: () => [['notes', spell(M.KEY, 'viio7/V')], ['quality', "sétima diminuta"], ['tonicizes', "V (maior) ou qualquer tríade menor"]] },
  half7: { text: "viiø7/V: F♯ A C E, uma terça maior no topo. Os acordes aplicados meio-diminutos tonicizam só tríades maiores.", facts: () => [['notes', spell(M.KEY, 'viiø7/V')], ['quality', "sétima meio-diminuta"], ['tonicizes', "só tríades maiores"]] },
  satb74: { text: "IV, vii°7/V, V, I a quatro vozes. Todas as vozes do acorde aplicado se movem por grau.", facts: () => [['vii°7/V', spell(M.KEY, 'viio7/V')], ["erros (vlErrors)", `${T.vlErrors(M.SATB74.satb, M.KEY).length}`]] },
  lt74: { text: "F♯, no baixo, sobe um semitom até G: a sensível temporária para a fundamental de V.", facts: () => [['from', 'F♯3'], ['to', 'G3']] },
  sev74: { text: "E♭, a sétima de vii°7/V, desce um semitom até D, a quinta de V.", facts: () => [['from', "E♭4 (tenor)"], ['to', 'D4'], ['interval', T.interval('Eb4', 'D4').long]] },
  right: { text: "Correto: F♯ sobe para G, E♭ desce para D, C desce para B, A desce para G.", facts: () => [["sensível", "F♯ → G"], ['seventh', "E♭ → D"]] },
  wrong: { text: "Incorreto: a sensível temporária F♯ desce uma terça até D, e a sétima E♭ salta para cima até G. As duas notas de tendência ficam sem resolução.", facts: () => [["sensível", "F♯ → D (deveria subir para G)"], ['seventh', "E♭ → G (deveria descer para D)"]] },
};
