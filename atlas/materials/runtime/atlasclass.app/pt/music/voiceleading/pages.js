// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every voicing, numeral, interval and error comes from model.js (computed with ../theory.js); every score is
// drawn by ../score.js and plays. The voice-leading rules are the CED's (PIT-4, PIT-2, PIT-3, FOR-1) and the AP scoring
// guidelines' Definitions of Common Voice-Leading Errors (DCVLE).
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n);
const rn = M.rnHTML;
const prog = e => e.nums.map(rn).join('–');
// a four-voice (or soprano–bass) example on a grand staff: soprano and alto on the treble staff, tenor and bass on the
// bass staff; mark(v, i) → '!' (red) or '~' (blue) for voice v's note in chord i
function satb(e, { d = 'h', mark = () => '', under = e.nums, label, bpm = 60, time, over } = {}) {
  const n = e.chords[0].length, dur = i => e.durs?.[i] ?? d, bar = i => e.bars?.includes(i) ? ' |' : '';
  const line = v => e.chords.map((c, i) => c[v] + dur(i) + mark(v, i) + bar(i)).join(' ');
  const staves = n === 4 ? [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }]
    : [{ clef: 'treble', voices: [{ notes: line(0) }] }, { clef: 'bass', voices: [{ notes: line(1) }] }];
  return score({ staves, key: e.key, time, under, over, play: true, bpm, label: label ?? `${prog(e).replace(/<[^>]+>/g, '')} em ${e.keyName}, ${n === 4 ? "quatro vozes" : "soprano e baixo"}` });
}
const pairMark = (e, err) => { const vs = err.voices.split('').map(v => 'SATB'.indexOf(v)); return (v, i) => vs.includes(v) ? '!' : ''; };
const tendMark = e => (v, i) => { const t = e.tend.find(x => x.v === v && (x.at === i || x.at + 1 === i)); return t ? (t.kind === 'seventh' ? '!' : '~') : ''; };
const P = M.PHRASE, CP = M.CP, [EA0, , , , EA4] = M.ERRORS_A, [, EB1, EB2] = M.ERRORS_B;
const [PAC, IAC, IAC6, PIC] = M.CAD_A, [HC, PHC, PC, DC] = M.CAD_B, [S0, S1, S2] = M.SEVENTH, [I65, I43, I42] = M.INV_A, [LT7, LT43, LTH] = M.INV_B;
const cpE = { key: M.CP_KEY, keyName: T.keyName(M.CP_KEY), chords: CP.chords, nums: CP.nums };
const motE = { key: 'C', keyName: "C maior", chords: M.MOTIONS.flatMap(m => m.chords), nums: M.MOTIONS.flatMap(m => [m.name, '']), bars: [1, 3, 5] };
const ivText = e => e.ivs ? e.ivs.map(i => `${i.gen}`) : null;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Função harmônica, cadência e frase", sub: "contraponto e condução de quatro vozes",
    body: `
      <p class="lede">Um acorde em um coral são quatro melodias soando ao mesmo tempo: soprano, contralto, tenor e baixo. A <b>condução de vozes</b> é como cada uma dessas melodias se move até sua nota seguinte quando a harmonia muda.</p>
      <p>A figura toca uma frase em ${P.keyName}: ${prog(P)}. Cada voz desliza até sua próxima altura e deixa a nota para trás; as hastes unem as notas de cada voz em uma linha, e a linha do soprano, a melodia, é azul.</p>
      ${satb(P, { label: `Uma frase a quatro vozes em ${P.keyName}: ${P.nums.join(', ')}` })}
      <p>Os acordes têm funções. ${rn('I')} é a <b>tônica</b>, a casa; ${rn('IV')} é uma <b>pré-dominante</b>, que afasta; ${rn('V')} é a <b>dominante</b>, que puxa de volta para a tônica. A frase termina com V–I em posição fundamental e ${deg(1)} no soprano: uma <b>cadência autêntica perfeita</b>, a maneira mais forte de terminar.</p>
      <p>Este capítulo segue as convenções da escrita a vozes do século 18 (o estilo dos corais de Bach): primeiro duas vozes, soprano contra baixo; depois quatro, com as regras de espaçamento, dobramento e movimento; depois a função harmônica e as cadências que encerram frases; e, por fim, os acordes com sétima, cujas notas de tendência precisam resolver.</p>
      <p>Na prova essas habilidades são cobradas diretamente: você escreve quatro vozes a partir de um baixo cifrado e de numerais romanos, acrescenta uma linha de baixo a uma melodia, anota o soprano e o baixo de uma progressão que ouve e identifica erros de condução de vozes. Cada erro tem um custo publicado, e este capítulo marca cada um deles em vermelho.</p>`,
    cam: { target: [ST.phrase, 2.6, 0], az: -4, el: 8, dist: 58 }, lit: 'chorale', look: {}, scene: 'phrase',
    fig: "Quatro vozes, uma frase",
  },
  {
    kicker: '4.1', title: "Condução de vozes e movimento", sub: "paralelo, direto, oblíquo, contrário",
    body: `
      <p class="lede">A condução de vozes descreve como cada voz se move de um acorde para o seguinte. Ela deve grafar, espaçar e dobrar cada acorde corretamente, manter cada linha suave, manter as vozes independentes e resolver as notas de tendência como o estilo espera (a sétima de um acorde desce por grau).</p>
      <p>Entre quaisquer duas vozes, a passagem de um acorde para o seguinte é de um de quatro tipos de movimento:</p>
      <ul>
        <li><b>Paralelo</b>: as duas vozes se movem na mesma direção pelo mesmo intervalo melódico.</li>
        <li><b>Direto</b> (similar): as duas se movem na mesma direção, por intervalos diferentes.</li>
        <li><b>Oblíquo</b>: uma voz mantém sua nota enquanto a outra se move.</li>
        <li><b>Contrário</b>: as vozes se movem em direções opostas.</li>
      </ul>
      ${satb(motE, { label: "Soprano e baixo a partir de C maior: movimento paralelo, direto, oblíquo e contrário" })}
      <p>A figura parte, em cada caso, do mesmo som de C maior (${sh(M.MOTIONS[0].s[0])} sobre ${sh(M.MOTIONS[0].b[0])}, uma décima) e move as duas vozes; as setas mostram o caminho de cada uma.</p>
      <p>O movimento contrário e o oblíquo fazem as vozes soarem mais independentes. O movimento paralelo é aceitável em terças, sextas e décimas, mas o movimento entre as vozes externas deve variar: nunca mais de três terças paralelas ou três sextas paralelas seguidas. Intervalos <i>justos</i> paralelos, quintas e oitavas, são erros (4.2): as duas vozes se fundem em uma.</p>`,
    cam: { target: [ST.motion + 0.4, 2.8, 0], az: -4, el: 8, dist: 40 }, lit: 'motion', look: {}, scene: 'motion',
    fig: "Quatro tipos de movimento",
  },
  {
    kicker: '4.1', title: "Contraponto soprano–baixo", sub: "primeiro duas boas vozes externas",
    body: `
      <p class="lede">O soprano e o baixo são as vozes que o ouvinte percebe melhor: a melodia no alto, o alicerce da harmonia embaixo. A escrita a vozes começa com um bom par de vozes externas.</p>
      ${satb(cpE, { d: 'q', over: CP.ivs.map(i => `${i.gen}`), label: `Um soprano e um baixo em ${T.keyName(M.CP_KEY)}, com o intervalo acima do baixo em cada tempo`, bpm: 72 })}
      <p>Acima da pauta está o intervalo entre as duas vozes em cada tempo, um intervalo composto reduzido a simples (uma décima conta como 3). As convenções:</p>
      <ul>
        <li><b>Melodia.</b> As vozes superiores se movem principalmente por grau. Seus intervalos melódicos são segundas e terças maiores e menores, quartas justas e quintas justas: nenhum intervalo aumentado ou diminuto, nada maior que uma quinta.</li>
        <li><b>Harmonia.</b> Nota contra nota, as vozes externas formam consonâncias: terças, sextas e décimas, com quintas e oitavas justas para variar. Uma quarta contra o baixo só funciona em um padrão de quarta e sexta (cadencial, de bordadura ou de passagem).</li>
        <li><b>Independência.</b> Varie o movimento, com bastante movimento contrário. Uma quinta ou oitava justa não pode passar para outra igual entre as mesmas vozes, em movimento paralelo ou contrário.</li>
        <li><b>A sensível</b> no soprano ou no baixo nunca é dobrada e resolve para cima por grau na tônica.</li>
        <li><b>Notas cromáticas</b> são aceitáveis no contexto, mas evite uma <b>falsa relação</b>: a nota sem alteração (F) em uma voz imediatamente antes de sua forma alterada (F♯) em outra.</li>
      </ul>
      <p>Este par tem os intervalos ${CP.ivs.map(i => i.gen).join(', ')}, e seus movimentos são ${[...new Set(CP.motions)].join(', ')}. Termina com ${deg(2)}–${deg(1)} sobre ${deg(5)}–${deg(1)}: uma cadência ${CP.cad.name}.</p>`,
    cam: { target: [ST.cp + 1.5, 2.6, 0], az: -3, el: 6, dist: 84 }, lit: 'cpsop', look: {}, scene: 'cp',
    fig: "Duas vozes, intervalo por intervalo",
  },
  {
    kicker: '4.1', title: "Linhas de baixo, harmonia sugerida e frase", sub: "o que uma linha de baixo diz sobre os acordes; onde terminam as frases",
    body: `
      <p class="lede">Uma linha de baixo, sobretudo sob uma melodia, sugere acordes inteiros. Os numerais romanos os nomeiam, com algarismos arábicos para a inversão; uma análise só está certa se toda nota puder ser explicada pelos acordes que ela nomeia.</p>
      ${satb(cpE, { d: 'q', label: `O mesmo soprano e baixo, com a harmonia que eles sugerem`, bpm: 72 })}
      <p>Sob o par acima, ${CP.b.map((n, i) => `${T.show(n, false)} (${rn(CP.nums[i])})`).join(', ')}: a nota do soprano em cada tempo pertence ao acorde que o baixo sugere. Para manter forte a progressão sugerida:</p>
      <ul>
        <li>As tríades de tônica, supertônica, subdominante e dominante (${rn('I')}, ${rn('ii')}, ${rn('IV')}, ${rn('V')}) bastam para uma progressão aceitável.</li>
        <li>Repita um acorde na mesma posição somente de um tempo forte para um fraco (uma frase pode começar com uma repetição em tempo fraco).</li>
        <li>O baixo salta mais que as vozes superiores. Saltos permitidos: terças, quartas e quintas justas, sextas e oitavas, e uma quinta diminuta descendente se resolver. Depois de um salto de oitava, mude de direção; dois saltos no mesmo sentido devem delinear uma tríade. Equilibre graus e saltos, subidas e descidas.</li>
        <li>Notas repetidas no baixo começam em tempo forte (a menos que no início da frase, ou por um retardo).</li>
        <li>Ritmo: em um coral o baixo se move principalmente em semínimas, com algumas mínimas e colcheias. Um baixo em 4/4 só em mínimas é atípico.</li>
      </ul>
      <p>A música é feita de <b>frases</b>, ideias musicais completas que terminam com uma <b>cadência</b>, um ponto de repouso que pontua a música. Frases de quatro e de oito compassos são a norma. Uma linha de baixo sugere uma cadência no fim de cada frase, e a última precisa ser uma cadência autêntica perfeita (4.3).</p>
      <p>Ao fazer um ditado harmônico, escreva o soprano na oitava exata; um baixo escrito uma oitava fora é aceito. Toda nota que você escrever deve ser justificada em seus numerais romanos.</p>
      ${listen(CP.b.map(n => n + 'q').join(' '), { bpm: 72, text: "Tocar a linha de baixo sozinha" })}`,
    cam: { target: [ST.cp + 1.5, 1.6, 0], az: 3, el: 10, dist: 80 }, lit: 'cpbass', look: {}, scene: 'cp',
    fig: "O baixo sugere os acordes",
  },
  {
    kicker: '4.2', title: "Quatro vozes: SATB", sub: "extensões, espaçamento, posição cerrada e aberta",
    body: `
      <p class="lede">As linhas são nomeadas pelo lugar que ocupam: <b>soprano, contralto, tenor e baixo</b> (SATB), do agudo ao grave. As harmonizações de coral e os exercícios de baixo cifrado são escritos nessa textura a quatro vozes.</p>
      <p>Em uma pauta dupla, soprano e contralto compartilham a pauta de sol (hastes do soprano para cima, do contralto para baixo) e tenor e baixo compartilham a pauta de fá (tenor para cima, baixo para baixo). Cada voz permanece em sua extensão:</p>
      ${tbl(['voice', 'range'], 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(sh).join('–')]))}
      <p>Dentro dessas extensões o compositor é livre para distribuir as notas do acorde, o que dá ao mesmo acorde muitas <b>disposições</b>. Duas regras as governam:</p>
      <ul>
        <li><b>Espaçamento.</b> As vozes superiores adjacentes (soprano–contralto, contralto–tenor) ficam no máximo a uma oitava de distância. Tenor e baixo podem ficar mais distantes.</li>
        <li><b>Ordem.</b> Mantenha o soprano acima do contralto, acima do tenor, acima do baixo: sem <b>vozes cruzadas</b>.</li>
      </ul>
      <p>Na <b>posição cerrada</b>, as três vozes superiores ficam tão próximas quanto as notas do acorde permitem: nenhuma nota do acorde caberia entre vizinhas. Qualquer outro espaçamento é <b>posição aberta</b>. A figura mostra ${rn('I')} em C das duas maneiras, com o intervalo entre vozes superiores vizinhas em azul.</p>
      ${satb({ key: 'C', keyName: "C maior", chords: M.SPACING.map(e => e.chords[0]), nums: ['I', 'I'] }, { under: M.SPACING.map(e => e.name), label: "C maior em posição cerrada, depois em posição aberta" })}`,
    cam: { target: [ST.ranges + 0.6, 2.8, 0], az: -4, el: 8, dist: 56 }, lit: 'ranges', look: {}, scene: 'ranges',
    fig: "Quatro extensões, dois espaçamentos",
  },
  {
    kicker: '4.2', title: "Grafia e dobramento", sub: "quatro vozes, três notas do acorde",
    body: `
      <p class="lede">Uma tríade tem três notas e um coral tem quatro vozes, então um membro do acorde é <b>dobrado</b>. Qual deles é questão de convenção, e a sensível e a sétima do acorde nunca são esse membro.</p>
      <p>Grafe primeiro cada acorde corretamente, com os acidentes de que precisa: no modo menor, ${rn('V')} e ${rn('viio')} precisam da sensível elevada, que a armadura de clave não dá. Depois dobre:</p>
      <ul>
        <li>Em uma tríade, dobre a <b>fundamental</b> sempre que a condução de vozes permitir. A terça ou a quinta podem ser dobradas quando isso conduzir melhor.</li>
        <li>Dobre sempre uma <b>nota que não seja de tendência</b>: nunca a sensível, nunca a sétima do acorde.</li>
        <li>Em um acorde de <b>quarta e sexta</b>, dobre o baixo.</li>
        <li>Se a quinta é omitida em um acorde com sétima em posição fundamental, dobre a fundamental.</li>
        <li>Depois de um V7 completo em posição fundamental, a tônica pode ter três fundamentais e uma terça, e nenhuma quinta.</li>
      </ul>
      <p>A quinta (nunca a terça) pode ser omitida em uma tríade em posição fundamental. Todo acorde invertido é grafado completo.</p>
      ${satb({ key: 'C', keyName: "C maior", chords: M.DOUBLING.map(e => e.chords[0]), nums: M.DOUBLING.map(e => e.nums[0]) }, { d: 'w', mark: (v, i) => M.tendency(M.DOUBLING[i], M.DOUBLING[i].chords[0][v]) ? '~' : M.DOUBLING[i].count[M.DOUBLING[i].members[v]] > 1 ? '!' : '', bpm: 50, label: "Seis acordes em C maior, notas dobradas em vermelho, notas de tendência em azul" })}
      <p>Na figura, cada voz cai no compartimento do membro do acorde que ela canta. Um compartimento com duas vozes (vermelho) é o membro dobrado; as fichas azuis são notas de tendência, sempre sozinhas em seu compartimento.</p>
      ${tbl(['chord', "disposição (S A T B)", 'members'], M.DOUBLING.map(e => [rn(e.nums[0]), e.chords[0].map(sh).join(' '), M.MEMBERS.map((m, i) => e.count[i] ? `${m}${e.count[i] > 1 ? ` ×${e.count[i]}` : ''}` : '').filter(Boolean).join(', ')]))}`,
    cam: { target: [ST.doubling + 0.6, 3.0, 0], az: -4, el: 10, dist: 52 }, lit: 'members', look: {}, scene: 'doubling',
    fig: "Vozes nos membros do acorde",
  },
  {
    kicker: '4.2', title: "Quintas e oitavas paralelas", sub: "intervalos justos não devem se repetir entre as mesmas vozes",
    body: `
      <p class="lede">Se duas vozes formam uma quinta justa, elas devem passar para algum intervalo que não seja outra quinta justa; o mesmo vale para oitava ou uníssono. Duas consonâncias perfeitas seguidas fazem as vozes soarem como uma só, e a linha se perde.</p>
      <p>A regra cobre três casos, cada um uma ligação que vale 0 ponto na prova:</p>
      <ul>
        <li><b>Quintas e oitavas paralelas</b>: o mesmo intervalo justo, acorde após acorde, com as vozes se movendo no mesmo sentido.</li>
        <li><b>Quintas e oitavas por movimento contrário</b>: o mesmo intervalo alcançado movendo-se em direções opostas (uma quinta para uma décima segunda, uma oitava para uma décima quinta).</li>
        <li>Quintas e oitavas <b>de tempo para tempo</b>: em tempos sucessivos, mesmo com um acorde entre eles.</li>
      </ul>
      ${satb(EA0, { mark: pairMark(EA0, EA0.errors[0]), label: `${EA0.nums.join(' to ')} com quintas paralelas entre tenor e baixo` })}
      <p>Acima, ${prog(EA0)} tem o tenor e o baixo em quintas duas vezes, ${EA0.chords.map(c => `${T.show(c[2])} over ${T.show(c[3])}`).join(', then ')}. A correção (a última na figura) mantém a nota comum ${T.show(EA4.chords[0][0], false)} no soprano e move o contralto e o tenor por grau até as notas mais próximas do novo acorde, de modo que o tenor chega a uma terça acima do baixo em vez de uma quinta:</p>
      ${satb(EA4, { label: `${EA4.nums.join(' to ')} sem paralelismos` })}
      <p>Três hábitos evitam a maioria dos paralelismos: mantenha as notas comuns na mesma voz; mova as vozes superiores por grau até a nota de acorde mais próxima; e mova-as contra o baixo (em movimento contrário). Uma quinta justa pode passar para uma quinta diminuta, e uma quinta mantida sem que nenhuma voz se mova não é um paralelismo.</p>
      <p>A figura verifica cada exemplo do modo como o código de teoria verifica cada disposição neste livro: compara todos os pares de vozes nos dois acordes. ${M.ERRORS_A.filter(e => e.errors.length).map(e => `${e.name}: ${e.errors.map(M.errText).join(', ')}`).join('; ')}.</p>`,
    cam: { target: [ST.errorsA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errA', look: {}, scene: 'errorsA',
    fig: "Paralelismos, marcados",
  },
  {
    kicker: '4.2', title: "Quintas ocultas, sobreposição, cruzamento e espaçamento", sub: "as outras verificações em cada ligação",
    body: `
      <p class="lede">Beyond parallels, a handful of other errors cost points on the exam (each 1 of 2 points for the connection, unless otherwise noted).</p>
      <ul>
        <li><b>Hidden (direct) fifths and octaves.</b> The outer voices move in similar motion into a perfect fifth or octave. Acceptable when the soprano moves by step; an error when the soprano leaps.</li>
        <li><b>Unequal fifths.</b> A diminished fifth moving to a perfect fifth. Rising, it is allowed only between upper voices passing from I to I<sup>6</sup> (I–V<sup>4</sup><sub style="margin-left:-.55em">3</sub>–I<sup>6</sup>, I–vii°<sup>6</sup>–I<sup>6</sup>); falling, it is allowed between upper voices; with the bass, never. A perfect fifth may always move to a diminished one. The diminished fifth's natural resolution is inward, to a third.</li>
        <li><b>Overlapping voices.</b> A voice moves past where its neighbour just was: the lower voice above the upper voice's previous note, or the upper below the lower's.</li>
        <li><b>Crossed voices</b>, within one chord: a lower voice above a higher one.</li>
        <li><b>Spacing</b>: more than an octave between adjacent upper voices.</li>
        <li><b>Melodic leaps</b> that are augmented (an augmented second), a tritone, or larger than a fifth in an upper voice: 0 points.</li>
      </ul>
      ${satb(EB1, { mark: pairMark(EB1, EB1.errors[0]), label: `${EB1.nums.join(' to ')}: oitavas ocultas, o soprano saltando para uma oitava com o baixo` })}
      <p>Above, soprano and bass rise together into an octave, ${EB1.chords.map(c => `${T.show(c[0], false)}/${T.show(c[3], false)}`).join(' to ')}, the soprano by leap: hidden octaves. Below, the alto leaps up to ${T.show(EB2.chords[1][1])}, above the note the soprano just sang (${T.show(EB2.chords[0][0])}): overlapping voices.</p>
      ${satb(EB2, { mark: pairMark(EB2, EB2.errors[0]), label: `${EB2.nums.join(' to ')}: o contralto se sobrepõe ao soprano` })}
      <p>The figure runs five examples, each with exactly one error: ${M.ERRORS_B.map(e => e.name).join(', ')}.</p>`,
    cam: { target: [ST.errorsB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errB', look: {}, scene: 'errorsB',
    fig: "Quintas ocultas, sobreposições, cruzamentos",
  },
  {
    kicker: '4.3', title: "Progressão harmônica e função", sub: "tônica, pré-dominante, dominante; ritmo harmônico",
    body: `
      <p class="lede">A música é <b>tonal</b> quando suas alturas se organizam em torno de uma altura central, a tônica, e todas as outras se relacionam com ela em uma hierarquia fixa. Este é o sistema da música ocidental de cerca de 1650 a 1900, a <b>prática comum</b>, e de boa parte da música popular, folclórica e de jazz desde então.</p>
      <p>Uma <b>progressão harmônica</b> é a sequência de acordes sob uma passagem, escrita em numerais romanos (com algarismos arábicos para as inversões). Na música tonal cada acorde tem uma <b>função</b>, seu papel na progressão:</p>
      ${tbl(['function', "acordes (maior)", 'role'], [["tônica (T)", M.FN_TILES.T.map(rn).join(', '), "estabilidade, a casa"], ["pré-dominante (PD)", M.FN_TILES.PD.map(rn).join(', '), "conduz à dominante"], ["dominante (D)", M.FN_TILES.D.map(rn).join(', '), "tensão que resolve na tônica"]])}
      <p>A progressão mais básica, a que estabelece uma tonalidade, é <b>tônica–dominante–tônica</b>. Acrescentar uma pré-dominante dá o modelo de frase T–PD–D–T. A ficha da figura salta por ${M.FN_PATH.map(rn).join('–')}.</p>
      <p>As progressões da prática comum seguem essas normas. Ir contra elas, como faz V para IV (comum em parte da música popular), chama-se <b>retrogressão</b> e é evitado.</p>
      <p>O <b>ritmo harmônico</b> é a taxa em que os acordes mudam. Abaixo, os acordes mudam uma vez por compasso, depois duas vezes no terceiro compasso: o ritmo harmônico se acelera em direção à cadência, como costuma acontecer.</p>
      ${satb(M.HR, { time: '4/4', label: `${M.HR.nums.join(', ')} em C maior: um acorde por compasso, depois dois` })}`,
    cam: { target: [ST.function, 0.4, 0], az: -3, el: 8, dist: 56 }, lit: 'fnpath', look: {}, scene: 'function',
    fig: "Tônica, pré-dominante, dominante",
  },
  {
    kicker: '4.3', title: "Cadências autênticas", sub: "V para I: perfeita e imperfeita",
    body: `
      <p class="lede">Uma <b>cadência</b> é o ponto de repouso que encerra uma frase, feito por algumas fórmulas de acordes padronizadas. Uma cadência é <b>conclusiva</b> (autêntica perfeita, plagal) ou <b>inconclusiva</b> (meia cadência, autêntica imperfeita, deceptiva).</p>
      <ul>
        <li><b>Cadência autêntica perfeita</b> (CAP): V (ou V7) para I, ambos em posição fundamental, com ${deg(1)} no soprano no final. É o encerramento mais forte; a cadência final de uma peça deve ser uma assim.</li>
        <li><b>Cadência autêntica imperfeita</b> (CAI): também V para I, mas um acorde está invertido ou o soprano termina em ${deg(3)} ou ${deg(5)}.</li>
      </ul>
      ${satb(PAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `Uma cadência autêntica perfeita em ${PAC.keyName}` })}
      ${satb(IAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `Uma cadência autêntica imperfeita em ${IAC.keyName}, com o soprano terminando no grau ${IAC.sopDeg} da escala` })}
      <p>A segunda termina com ${deg(IAC.sopDeg)} no topo, e a terceira na figura, ${prog(IAC6)}, põe a dominante em primeira inversão: ambas imperfeitas. Ouça o quanto soam menos conclusivas.</p>
      <p>Uma peça em tonalidade menor pode terminar com uma tônica maior: uma <b>terça de Picardia</b>, a terça elevada (${T.show(PIC.chords[1][1], false)} em ${PIC.keyName}) erguendo o último acorde.</p>
      ${satb(PIC, { mark: (v, i) => i === 1 && v === 1 ? '!' : '', label: `Uma terça de Picardia em ${PIC.keyName}: V para um I maior` })}`,
    cam: { target: [ST.cadA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadA', look: {}, scene: 'cadA',
    fig: "V para I",
  },
  {
    kicker: '4.3', title: "Meia cadência, cadências plagal e deceptiva", sub: "terminando em V; IV para I; V para vi",
    body: `
      <p class="lede">As outras cadências ou ficam aquém da tônica ou chegam a ela de outro modo.</p>
      <ul>
        <li><b>Meia cadência</b> (MC): a frase termina em V, alcançado a partir de qualquer acorde (${rn('I')}, ${rn('IV')}, ${rn('ii6')}…). Soa como uma pergunta.</li>
        <li><b>Meia cadência frígia</b>: no modo menor, ${rn('iv6')}–${rn('V')}. O baixo desce um semitom, ${deg(6)} para ${deg(5)}, enquanto o soprano sobe.</li>
        <li><b>Cadência plagal</b> (CP): ${rn('IV')}–${rn('I')} (${rn('iv')}–${rn('i')} no modo menor), muitas vezes acrescentada depois de uma cadência autêntica perfeita: o final “amém” de um hino. É conclusiva.</li>
        <li><b>Cadência deceptiva</b> (CD): ${rn('V')} vai para ${rn('vi')} (${rn('VI')} no modo menor) em vez de ${rn('I')}. A sensível ainda sobe para a tônica, que aqui é a terça de ${rn('vi')}, de modo que essa terça é dobrada; as outras vozes superiores descem.</li>
      </ul>
      ${satb(HC, { mark: (v, i) => i === 1 ? '!' : '', label: `Uma meia cadência em ${HC.keyName}` })}
      ${satb(PHC, { mark: (v, i) => v === 3 ? '~' : '', label: `Uma meia cadência frígia em ${PHC.keyName}` })}
      ${satb(PC, { label: `Uma cadência plagal em ${PC.keyName}` })}
      ${satb(DC, { mark: (v, i) => i === 1 && v === 1 ? '~' : '', label: `Uma cadência deceptiva em ${DC.keyName}` })}
      <p>De todas as seis, só as cadências autêntica perfeita e plagal são conclusivas. As cadências marcam o fim das frases, e o modo como as frases terminam dá forma a uma peça.</p>`,
    cam: { target: [ST.cadB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadB', look: {}, scene: 'cadB',
    fig: "Meia cadência, plagal, deceptiva",
  },
  {
    kicker: '4.4', title: "Acordes com sétima a quatro vozes", sub: "V7: grafia, dobramento, a quinta omitida",
    body: `
      <p class="lede">Um acorde com sétima tem quatro notas para quatro vozes, então nada precisa ser dobrado, exceto quando a quinta é omitida.</p>
      <ul>
        <li>A <b>quinta</b> de uma dominante com sétima em posição fundamental pode ser omitida se isso ajudar a condução de vozes; então a fundamental é dobrada. Nunca omita a terça ou a sétima.</li>
        <li>Os acordes com sétima invertidos são sempre completos (4.5).</li>
        <li>Nunca dobre uma nota de tendência: a sensível ou a sétima do acorde.</li>
      </ul>
      <p>V7 para I em posição fundamental traz uma troca embutida. Quando a sétima desce para ${deg(3)} e a sensível sobe para ${deg(1)}, um V7 <b>completo</b> leva a um I <b>incompleto</b> (três fundamentais e uma terça), e um V7 <b>incompleto</b> (fundamental dobrada, sem quinta) leva a um I completo.</p>
      ${satb(S0, { mark: tendMark(S0), label: `${S0.nums.join(', ')} em ${S0.keyName}: V7 incompleto para I completo` })}
      ${satb(S1, { mark: tendMark(S1), label: `${S1.nums.join(', ')} em ${S1.keyName}: V7 completo para I incompleto` })}
      <p>Nestas partituras e na figura, a sétima e sua resolução são vermelhas e a sensível e sua resolução azuis. ${S0.tend.map(t => `O ${t.kind} ${T.show(t.from, false)} vai para ${T.show(t.to, false)}`).join('; ')}.</p>`,
    cam: { target: [ST.seventh, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "V7 para I",
  },
  {
    kicker: '4.4', title: "Aproximar e resolver a sétima", sub: "entra por nota comum ou por grau; sai descendo um grau",
    body: `
      <p class="lede">A sétima do acorde é uma dissonância, e o estilo a trata com cuidado dos dois lados: como a voz chega a ela e para onde vai depois.</p>
      <ul>
        <li><b>Aproxime-a</b> por nota comum (a nota é mantida do acorde anterior, uma sétima preparada) ou por grau. Se nenhum dos dois funcionar, um salto ascendente é possível, ou, raramente, um salto descendente de terça. Um salto descendente de quarta ou mais até uma sétima custa um ponto.</li>
        <li><b>Resolva-a</b> para baixo por grau. Uma sétima sem resolução, ou resolvida de outro modo, é uma ligação que vale 0 ponto.</li>
        <li>Duas exceções: em ${rn('I')}–${rn('V43')}–${rn('I6')} a sétima pode subir por grau, em décimas paralelas com o baixo; e a sétima pode ser mantida no acorde seguinte antes de descer (como de ${rn('ii7')} para uma quarta e sexta cadencial).</li>
      </ul>
      ${satb(S2, { mark: tendMark(S2), label: `${S2.nums.join(', ')} em ${S2.keyName}: a sétima preparada como nota comum` })}
      <p>Acima, a sétima de ${rn('V7')}, ${T.show(S2.sevenths[0].from, false)}, já soa em ${rn('IV')} (no ${M.VOICE_NAMES['SATB'[S2.sevenths[0].v]]}), e desce para ${T.show(S2.sevenths[0].to, false)}.</p>
      <p>A sensível em uma voz externa deve subir para a tônica. Em uma voz interna ela pode, em vez disso, cair para ${deg(5)}, de modo que o acorde de tônica fique completo.</p>
      ${satb(M.V43_UP, { mark: tendMark(M.V43_UP), label: `${M.V43_UP.nums.join(', ')} em ${M.V43_UP.keyName}: a sétima sobe no soprano` })}
      <p>A exceção: ${M.V43_UP.chords.map(c => T.show(c[0], false)).join('–')} no soprano sobre ${M.V43_UP.chords.map(c => T.show(c[3], false)).join('–')} no baixo, a sétima subindo entre dois acordes de tônica.</p>`,
    cam: { target: [ST.seventh + 0.4, 3.4, 0], az: 4, el: 10, dist: 44 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "A sétima desce",
  },
  {
    kicker: '4.5', title: "Sétimas de dominante invertidas", sub: "V65, V43, V42: um baixo que se move por grau",
    body: `
      <p class="lede">Os acordes com sétima invertidos deixam o baixo se mover por grau entre os acordes, por isso aparecem em progressões mais longas. A condução de vozes ao entrar e sair deles é suave, com poucos saltos ou nenhum.</p>
      ${tbl(['figure', 'bass', "resolução habitual"], [[rn('V65'), `a terça, ${deg(7)} (a sensível)`, `para cima até ${deg(1)}: ${rn('I')}`], [rn('V43'), `a quinta, ${deg(2)}`, `para ${deg(1)} ou ${deg(3)}: ${rn('I')} ou ${rn('I6')}`], [rn('V42'), `a sétima, ${deg(4)}`, `para baixo até ${deg(3)}: ${rn('I6')}`]])}
      <p>Os acordes com sétima invertidos são grafados completos, com as quatro notas. Suas notas de tendência aparecem uma vez cada, nunca dobradas, e resolvem como tendem: a sétima para baixo por grau, a sensível para cima.</p>
      ${satb(I65, { mark: tendMark(I65), label: `${I65.nums.join(', ')} em ${I65.keyName}` })}
      ${satb(I43, { mark: tendMark(I43), label: `${I43.nums.join(', ')} em ${I43.keyName}` })}
      ${satb(I42, { mark: tendMark(I42), label: `${I42.nums.join(', ')} em ${I42.keyName}` })}
      <p>Em ${rn('V42')} a sétima está no baixo, então o baixo precisa descer: ${T.show(I42.chords[1][3], false)} para ${T.show(I42.chords[2][3], false)}, e por isso ${rn('V42')} vai para ${rn('I6')}. Em ${rn('V65')} a sensível está no baixo, uma voz externa, então o baixo precisa subir para a tônica.</p>`,
    cam: { target: [ST.invA, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invA',
    fig: "Três inversões de V7",
  },
  {
    kicker: '4.5', title: "Acordes com sétima da sensível", sub: "vii°7 e viiø7",
    body: `
      <p class="lede">O acorde de sétima construído sobre a sensível tem duas formas: <b>totalmente diminuto</b> (${rn('viio7')}) e <b>meio-diminuto</b> (${rn('viiø7')}). No modo menor, com a sensível elevada, é totalmente diminuto; no modo maior é meio-diminuto (um totalmente diminuto no modo maior toma ${tex.inline('\\flat\\hat{6}')} emprestado do menor).</p>
      ${tbl(['key', 'chord', 'notes', 'quality'], [[LT7.keyName, rn('viio7'), T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LT7.key, 'viio7').quality]], [LTH.keyName, rn('viiø7'), T.roman(LTH.key, 'viiø7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LTH.key, 'viiø7').quality]]])}
      <p>Ele tem duas funções:</p>
      <ul>
        <li><b>Dominante</b>: substitui V ou V7. É V7 sem sua fundamental: em ${LT7.keyName}, ${T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' ')} compartilha três notas com V7 (${T.roman(LT7.key, 'V7').names.map(n => T.show(n + '4', false)).join(' ')}).</li>
        <li><b>Prolongamento da tônica</b>: entre dois acordes de tônica, em condução de vozes por graus conjuntos, como ${rn('i')}–${rn('viio43')}–${rn('i6')}.</li>
      </ul>
      ${satb(LT7, { mark: tendMark(LT7), label: `${LT7.nums.join(', ')} em ${LT7.keyName}` })}
      ${satb(LT43, { mark: tendMark(LT43), label: `${LT43.nums.join(', ')} em ${LT43.keyName}` })}
      <p>Resolva-o como uma dominante: a fundamental (a sensível) para cima na tônica, a sétima para baixo por grau, e suas quintas diminutas para dentro, em terças. Todas as inversões são grafadas completas, sem dobrar notas de tendência.</p>
      <p>Em ${rn('viiø7')}–${rn('I')}, cuidado com ${deg(2)} e ${deg(6)}: se ${deg(6)} está uma quinta acima de ${deg(2)} e as duas descem, para ${deg(5)} e ${deg(1)}, formam quintas paralelas. Mova ${deg(2)} para cima, até ${deg(3)}, em vez disso.</p>
      ${satb(LTH, { mark: tendMark(LTH), label: `${LTH.nums.join(', ')} em ${LTH.keyName}` })}`,
    cam: { target: [ST.invB, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'ltsev', look: {}, scene: 'invB',
    fig: "A sétima da sensível",
  },
];

const names = e => e.chords.map(c => c.map(n => T.show(n, false)).join(' ')).join(' → ');
export const PLATES = {
  chorale: { text: `Quatro vozes por ${prog(P)} em ${P.keyName}. Cada voz se move até a nota mais próxima do acorde seguinte; o soprano sobe ${P.chords.map(c => T.show(c[0], false)).join('–')} até a tônica.`, facts: () => [['progression', P.nums.join(' – ')], ['functions', P.fns.join(' – ')], ['cadence', P.cad.name], ['errors', `${P.errors.length}`]] },
  motion: { text: "Duas vozes passando de um acorde para o seguinte: paralelo (mesma direção, mesmo intervalo), direto (mesma direção), oblíquo (uma mantém), contrário (direções opostas).", facts: s => { const m = M.pick(s, 'motion', M.MOTIONS).ex; return [['motion', m.name], ['soprano', m.s.map(n => T.show(n)).join(' → ')], ['bass', m.b.map(n => T.show(n)).join(' → ')], ['intervals', m.ivs.map(i => i.long).join(' → ')]]; } },
  cpsop: { text: "O soprano: sobretudo graus, alguns saltos de terça ou quarta, terminando 2̂–1̂.", facts: () => [['notes', CP.s.map(n => T.show(n)).join(' ')], ["intervalos acima do baixo", CP.ivs.map(i => i.gen).join(' ')]] },
  cpbass: { text: "A linha de baixo: mais saltos que o soprano (quartas aqui), e cada nota é a fundamental ou o baixo de um acorde sugerido.", facts: () => [['notes', CP.b.map(n => T.show(n)).join(' ')], ['implies', CP.nums.join(' ')], ['cadence', CP.cad.name]] },
  voicing: { text: "O mesmo acorde de tônica em posição cerrada (vozes superiores o mais próximas possível) e em posição aberta.", facts: () => M.SPACING.map(e => [e.name, e.chords[0].map(n => T.show(n)).join(' ')]) },
  ranges: { text: "Cada voz permanece em sua própria extensão; as vozes superiores ficam a menos de uma oitava das vizinhas.", facts: () => 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(n => T.show(n)).join('–')]) },
  dchord: { text: "O acorde na pauta, com o membro dobrado em vermelho e qualquer nota de tendência em azul.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['chord', `${e.nums[0]} em C`], ["S A T B", e.chords[0].map(n => T.show(n)).join(' ')]]; } },
  members: { text: "Cada voz cai no compartimento do membro que ela canta. Duas em um compartimento é um dobramento; notas de tendência (azul) nunca são dobradas.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['rule', e.name], ...M.MEMBERS.map((m, i) => [m, `${e.count[i]}`]).filter(r => r[1] !== '0')]; } },
  errA: { text: "Cada par de vozes é comparado nos dois acordes. A mesma quinta ou oitava justa duas vezes, tendo as vozes se movido, na mesma direção ou em direções opostas, é um erro.", facts: s => { const e = M.pick(s, 'errorsA', M.ERRORS_A).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ') || 'none']]; } },
  errB: { text: "As outras verificações: quintas e oitavas ocultas nas vozes externas, sobreposição, cruzamento, espaçamento.", facts: s => { const e = M.pick(s, 'errorsB', M.ERRORS_B).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ')]]; } },
  fnT: { text: "Função de tônica: I, e os acordes que compartilham suas notas (vi, iii). Estabilidade.", facts: () => [['chords', M.FN_TILES.T.join(', ')]] },
  fnPD: { text: "Função pré-dominante: IV e ii, que conduzem à dominante.", facts: () => [['chords', M.FN_TILES.PD.join(', ')]] },
  fnD: { text: "Função de dominante: V, V7 e vii°, todos contendo a sensível, que puxa para a tônica.", facts: () => [['chords', M.FN_TILES.D.join(', ')]] },
  fnpath: { text: "Uma frase pelas funções: tônica, pré-dominante, dominante, tônica. Voltar de D para PD (V para IV) é uma retrogressão.", facts: s => { const f = M.fnAt(s), n = M.FN_PATH[f.k]; return [['chord', n], ['function', M.FN_NAMES[M.fnOf(n)]], ['path', M.FN_PATH.map(M.fnOf).join(' ')]]; } },
  cadA: { text: "Cadências autênticas: V para I. Perfeitas quando ambos estão em posição fundamental e o soprano termina em 1̂; caso contrário, imperfeitas.", facts: s => { const e = M.pick(s, 'cadA', M.CAD_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ["o soprano termina em", `${e.sopDeg}̂`]]; } },
  cadB: { text: "Meia cadência (terminando em V), meia cadência frígia (iv6–V no modo menor), cadência plagal (IV–I) e deceptiva (V–vi).", facts: s => { const e = M.pick(s, 'cadB', M.CAD_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ['conclusive', e.cad.conclusive ? 'yes' : 'no']]; } },
  v7: { text: "A dominante com sétima resolvendo: a sétima desce um grau, a sensível sobe para a tônica.", facts: s => { const e = M.pick(s, 'seventh', M.SEVENTH).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  inv: { text: "V65, V43 e V42: completos, cada um com o baixo se movendo por grau.", facts: s => { const e = M.pick(s, 'invA', M.INV_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['bass', e.chords.map(c => T.show(c[3])).join(' → ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  ltsev: { text: "Sétimas da sensível: substitutos da dominante (ou prolongamentos da tônica). Fundamental sobe, sétima desce.", facts: s => { const e = M.pick(s, 'invB', M.INV_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
};
