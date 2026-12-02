// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every chord and numeral comes from model.js (and ../theory.js); every four-part example is one model.js
// progression (checked with T.vlErrors), drawn by ../score.js on a grand staff and played.
import * as M from './model.js';
import { ST, rnHtml } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const sh = n => T.show(n, false);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const KEY = k => T.keyName(k);
const spell = (k, rn) => T.roman(k, rn).names.map(n => sh(n + '4')).join('–');
const R = rnHtml;
const prog = p => p.chords.map(c => R(c.rn)).join(' – ');
// a progression on a grand staff (S and A in the treble, T and B in the bass), each chord one value of `durs`,
// barlines where the meter's measures end
function satb(p, { durs = p.chords.map(() => 'w'), time = null, under = p.chords.map(c => c.rn), label, bpm = 72 } = {}) {
  const bar = time ? T.meter(time).bar : 4, len = d => T.DUR[d[0]] * (d.endsWith('.') ? 1.5 : 1);
  const line = v => { let t = 0; return p.chords.map((c, i) => { t += len(durs[i]); const end = i < p.chords.length - 1 && Math.abs(t % bar) < 1e-6; return `${c.n[v]}${durs[i]}${end ? ' |' : ''}`; }).join(' '); };
  return score({ key: p.key, time, staves: [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }],
    under, play: true, bpm, label: label ?? `${KEY(p.key)}: ${p.chords.map(c => c.rn).join(', ')}, a quatro vozes` });
}
const fnOf = rn => ({ I: 'tonic', i: 'tonic', vi: "tônica ou pré-dominante", VI: "tônica ou pré-dominante", iii: "tônica (rara)", III: "a relativa maior", IV: 'predominant', iv: 'predominant', ii: 'predominant', iio: 'predominant', V: 'dominant', viio: 'dominant' })[rn];
// the triads that hold a scale degree (major key): for harmonizing a soprano note
const HARM_KEY = 'C', TRIADS = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
const holders = d => { const n = T.name(T.keyScale(HARM_KEY)[d - 1]); return TRIADS.filter(rn => M.holds(HARM_KEY, rn).includes(n)); };
const Q7 = (k, rn) => T.QUALITY_NAMES[T.roman(k, rn).quality];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Progressões de acordes", sub: "função pré-dominante, vi e iii, cadências e acordes de quarta e sexta",
    body: `
      <p class="lede">Os acordes de uma tonalidade têm funções. A tônica é a casa; a dominante puxa de volta para ela; a <b>pré-dominante</b> conduz à dominante. As frases passam por eles nessa ordem: tônica, pré-dominante, dominante, tônica (T–PD–D–T).</p>
      <p>A figura mapeia os acordes de ${KEY(M.MAP_KEY)} por função, em quatro colunas, e percorre quatro frases sobre o mapa: ${M.PHRASES.map(p => p.path.map(([, rn]) => R(rn)).join(' – ')).join('; ')}. Cada movimento vai para a direita ou fica na própria coluna: as progressões no estilo do século 18 raramente voltam da dominante para a pré-dominante.</p>
      ${tbl(['function', "acordes (maior)", "acordes (menor)"], [["tônica (T)", `${R('I')}; ${R('vi')} como substituto; ${R('iii')} (rara)`, `${R('i')}; ${R('VI')}; ${R('III')}`], ["pré-dominante (PD)", `${R('IV')}, ${R('ii')} (e suas sétimas); ${R('vi')} (fraca)`, `${R('iv')}, ${R('iio6')}`], ["dominante (D)", `${R('V')}, ${R('V7')}, ${R('viio')}`, `${R('V')}, ${R('V7')}, ${R('viio')}`]])}
      ${listen(M.PHRASES.map(ph => ph.path.map(([, rn]) => `[${M.tileNotes(rn).map(n => T.transpose(n, '-P8')).join(' ')}]q`).join(' ') + ' rq').join(' '), { bpm: 84, text: "Tocar as quatro frases" })}
      <p>Este capítulo acrescenta os acordes pré-dominantes às frases de tônica e dominante do capítulo anterior: IV e ii, seus acordes com sétima, a superdominante e a mediante, as cadências que usam uma pré-dominante e as quatro maneiras como uma tríade em segunda inversão, um <b>acorde de quarta e sexta</b>, pode aparecer.</p>`,
    cam: { target: [ST.map, -0.6, 0], az: -4, el: 10, dist: 66 }, lit: 'map', look: {}, scene: 'map',
    fig: "Tônica, pré-dominante, dominante, tônica",
  },
  {
    kicker: '5.1', title: "Função pré-dominante", sub: "IV e ii conduzem à dominante",
    body: `
      <p class="lede">Uma frase pode ir direto da tônica à dominante e voltar (T–D–T). Inserir uma <b>pré-dominante</b> antes da dominante (T–PD–D–T) afasta primeiro mais da tônica, de modo que o retorno pela dominante estabelece a tonalidade com mais força.</p>
      <p>Os dois acordes pré-dominantes são a <b>subdominante</b>, ${R('IV')} (${spell('C', 'IV')} em C maior), e a <b>supertônica</b>, ${R('ii')} (${spell('C', 'ii')}). Eles compartilham ${deg(4)} e ${deg(6)}, e ambos costumam pôr ${deg(4)} no baixo, que então sobe por grau até ${deg(5)} sob a dominante: ${R('IV')} em posição fundamental, ${R('ii')} em primeira inversão como ${R('ii6')}.</p>
      ${satb(M.PREDOM, { label: "C maior: I, IV, ii6, V, I a quatro vozes" })}
      <p>Aqui a área pré-dominante tem dois acordes: ${R('IV')} passa para ${R('ii6')} sobre o mesmo baixo F, mudando só o soprano (C para D). É assim que os compositores trabalham: o <b>plano de fundo</b> T–PD–D–T é preenchido na <b>superfície</b> (o primeiro plano) por mais acordes, cada área expandida em muitas combinações que seguem as convenções da música tonal.</p>
      <ul>
        <li>${R('IV')}–${R('V')} não tem nota comum: mova as vozes superiores para baixo, contra o baixo ascendente, para evitar quintas e oitavas paralelas.</li>
        <li>Em ${R('ii6')}, dobre o baixo (${deg(4)}), a terça do acorde.</li>
        <li>A ordem é o que importa: uma dominante normalmente não volta a uma pré-dominante (${R('V')}–${R('IV')} é uma <b>retrogressão</b>, evitada no estilo do século 18).</li>
      </ul>`,
    cam: { target: [ST.predom, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMajor', look: {}, scene: 'predom',
    fig: "Pré-dominantes em C maior",
  },
  {
    kicker: '5.1', title: "Pré-dominantes no modo menor e sob uma melodia", sub: "iv e ii°⁶; escolher uma pré-dominante para uma nota do soprano",
    body: `
      <p class="lede">No modo menor, as pré-dominantes são <b>${R('iv')}</b>, uma tríade menor, e <b>${R('iio')}</b>, uma tríade diminuta. ${R('iio')} quase sempre é usado em primeira inversão, ${R('iio6')}, o que mantém sua quinta diminuta fora do baixo.</p>
      ${satb(M.IV_MINOR, { label: "A menor: i, iv, V, i a quatro vozes" })}
      ${satb(M.PREDOM_MINOR, { label: "A menor: i, ii°6, V, i a quatro vozes" })}
      <p>Em ${KEY('a')}, ${R('iv')} é ${spell('a', 'iv')} e ${R('iio6')} é ${spell('a', 'iio')} sobre D. Os dois mantêm ${deg(6)}, F, que desce um semitom até ${deg(5)}, E, na dominante (azul na figura). Nunca leve ${deg(6)} até a sensível elevada, G♯: essa segunda aumentada melódica é um erro de condução de vozes.</p>
      <p><b>Harmonizar uma melodia.</b> Escolha uma pré-dominante que contenha a nota do soprano. Em uma tonalidade maior:</p>
      ${tbl(['soprano', "pré-dominantes que a contêm", "outras tríades"], [4, 6, 2, 1].map(d => [deg(d), holders(d).filter(r => ['IV', 'ii'].includes(r)).map(R).join(', ') || '–', holders(d).filter(r => !['IV', 'ii'].includes(r)).map(R).join(', ')]))}
      <p>Um soprano ${deg(4)} ou ${deg(6)} antes da dominante leva ${R('IV')} ou ${R('ii')} naturalmente; ${deg(2)} leva ${R('ii')}; ${deg(1)} leva ${R('IV')}. Depois o baixo, normalmente ${deg(4)}, sobe para ${deg(5)} no V.</p>`,
    cam: { target: [ST.predom, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMinor', look: {}, scene: 'predom',
    fig: "ii°⁶ em A menor",
  },
  {
    kicker: '5.2', title: "A superdominante", sub: "vi: um substituto da tônica ou uma pré-dominante fraca",
    body: `
      <p class="lede">A tríade da superdominante, ${R('vi')} (${R('VI')} no modo menor), compartilha duas notas com a tônica e duas com a subdominante. Ela pode substituir a tônica ou conduzir a uma pré-dominante, sendo ela mesma uma pré-dominante mais fraca.</p>
      ${tbl(['chord', `in ${KEY('G')}`, "compartilhada com vi"], ['I', 'vi', 'IV'].map(rn => [R(rn), spell('G', rn), rn === 'vi' ? '–' : M.holds('G', rn).filter(n => M.holds('G', 'vi').includes(n)).map(n => sh(n + '4')).join(', ')]))}
      <p>Seu lugar habitual é entre a tônica e uma pré-dominante, com o baixo descendo por terças, ${deg(1)}–${deg(6)}–${deg(4)}: ${prog(M.VI)}.</p>
      ${satb(M.VI, { label: "G maior: I, vi, IV, V, I a quatro vozes" })}
      <p>De ${R('I')} para ${R('vi')}, duas vozes superiores mantêm suas notas comuns e uma sobe por grau; de ${R('vi')} para ${R('IV')}, duas mantêm de novo. No modo menor, ${R('VI')} é uma tríade maior sobre o ${deg(6)} abaixado (${spell('a', 'VI')} em A menor) e funciona do mesmo modo.</p>
      <p>Como ${R('vi')} pode ser ouvido como uma tônica, uma dominante que vai para ele em vez de ${R('I')} soa como uma surpresa: a próxima página.</p>`,
    cam: { target: [ST.vi, 1.8, 0], az: -4, el: 6, dist: 40 }, lit: 'viProg', look: {}, scene: 'vi',
    fig: "I – vi – IV – V – I",
  },
  {
    kicker: '5.2', title: "A progressão deceptiva", sub: "V para vi em vez de V para I",
    body: `
      <p class="lede">Algumas progressões são tão características que recebem nome. Na <b>progressão deceptiva</b> a dominante vai para um acorde que não é a tônica, quase sempre a superdominante: ${R('V')}–${R('vi')} no modo maior, ${R('V')}–${R('VI')} no menor.</p>
      ${satb(M.DECEPTIVE, { label: "D maior: I, IV, V, vi a quatro vozes" })}
      <p>O baixo, que desceria de ${deg(5)} para ${deg(1)}, sobe por grau para ${deg(6)} (vermelho na figura); o acorde fantasma é o ${R('I')} que o ouvido esperava. As vozes superiores se comportam como se a tônica tivesse chegado:</p>
      <ul>
        <li>a sensível sobe para ${deg(1)} (azul), e ${deg(2)} desce para ${deg(1)};</li>
        <li>a voz restante desce, de modo que a <b>terça</b> de ${R('vi')} (a nota da tônica) é dobrada;</li>
        <li>as vozes superiores se movem contra o baixo ascendente, o que evita quintas e oitavas paralelas.</li>
      </ul>
      <p>No modo menor a terça dobrada importa ainda mais: levar a sensível a qualquer lugar que não seja a tônica, para cima, formaria uma segunda aumentada.</p>
      ${satb(M.DECEPTIVE_MINOR, { label: "A menor: i, iv, V, VI a quatro vozes" })}`,
    cam: { target: [ST.deceptive + 0.6, 1.8, 0], az: -4, el: 6, dist: 42 }, lit: 'decProg', look: {}, scene: 'deceptive',
    fig: "V – vi, e o I que não veio",
  },
  {
    kicker: '5.3', title: "Acordes pré-dominantes com sétima", sub: "ii⁷ e IV⁷: sétimas que são preparadas e descem",
    body: `
      <p class="lede">Uma sétima acrescentada a uma tríade pré-dominante não muda sua função. ${R('ii7')} e sua primeira inversão ${R('ii65')} (com ${deg(4)} no baixo, como ${R('IV')} e ${R('ii6')}) são os mais comuns; ${R('IV7')} também ocorre.</p>
      ${tbl(['chord', "em uma tonalidade maior", "em uma tonalidade menor"], [['ii7', 'iiø7'], ['IV7', 'iv7']].map(([maj, min]) => [`${R(maj)} / ${R(min.replace('ø7', 'ø7'))}`, `${Q7('F', maj)}: ${spell('F', maj)} em F`, `${Q7('a', min)}: ${spell('a', min)} em A menor`]))}
      <p>Como na maioria dos acordes com sétima, a <b>sétima do acorde resolve para baixo por grau</b>. Ela costuma ser também <b>preparada</b>: a mesma altura soa na mesma voz no acorde anterior. No exemplo, o F do tenor é mantido de ${R('I')} e desce para E em ${R('V')}.</p>
      ${satb(M.SEVENTH, { label: "F maior: I, ii65, V, I a quatro vozes; o F do tenor é mantido e depois desce para E" })}
      <p>A sétima também pode ser <b>retida</b>: mantida na mesma voz até o acorde seguinte antes de resolver. Isso acontece quando ${R('ii7')} ou ${R('ii65')} vai para uma quarta e sexta cadencial, em que a sétima se torna a quarta acima do baixo e depois desce (5.6):</p>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C maior: I, ii65, V quarta e sexta quinta e terça, I; o C do soprano é mantido e depois desce para B" })}`,
    cam: { target: [ST.seventh, 1.8, 0], az: -4, el: 6, dist: 38 }, lit: 'sevProg', look: {}, scene: 'seventh',
    fig: "ii⁶₅: a sétima mantida e depois descendo",
  },
  {
    kicker: '5.4', title: "A mediante", sub: "iii, raro no modo maior; III, a relativa maior no modo menor",
    body: `
      <p class="lede">A tríade da mediante raramente aparece nas progressões do século 18. No modo maior, ${R('iii')} (${spell('C', 'iii')} em C) compartilha duas notas com a tônica e duas com a dominante, de modo que nem deixa a casa com clareza nem se dirige a ela.</p>
      <p>Quando ${R('iii')} aparece, costuma harmonizar ${deg(7)} enquanto o soprano desce de ${deg(1)} para ${deg(6)}, e segue para ${R('IV')} ou ${R('vi')} (azul na figura):</p>
      ${satb(M.MEDIANT, { label: "C maior: I, iii, IV, V, I a quatro vozes" })}
      <p>No modo menor a mediante é mais comum. ${R('III')} é uma tríade maior sobre o ${deg(3)} abaixado, construída com o ${deg(7)} natural (${spell('a', 'III')} em A menor, G natural, não G♯), e é a tríade da tônica da <b>relativa maior</b>. Uma frase em tonalidade menor que vai para ${R('III')} se inclina para essa tonalidade.</p>
      ${satb(M.MEDIANT_MINOR, { label: "A menor: i, III, iv, V, i a quatro vozes" })}`,
    cam: { target: [ST.mediant, -0.6, 0], az: -4, el: 6, dist: 68 }, lit: 'iiiMajor', look: {}, scene: 'mediant',
    fig: "iii em C maior; III em A menor",
  },
  {
    kicker: '5.5', title: "Cadências e função pré-dominante", sub: "cadências plagal, frígia de meia cadência e deceptiva",
    body: `
      <p class="lede">A cadência autêntica (${R('V')}–${R('I')}) e a meia cadência (terminando em ${R('V')}) encerram frases com a dominante. Mais três cadências envolvem a pré-dominante ou substituem a tônica.</p>
      <ul>
        <li><b>Cadência plagal</b>: ${R('IV')}–${R('I')} (${R('iv')}–${R('i')} no modo menor). A pré-dominante vai direto à tônica; costuma vir depois de uma cadência autêntica como uma breve extensão.</li>
        <li><b>Meia cadência frígia</b>: ${R('iv6')}–${R('V')}, <b>só em tonalidades menores</b>. O baixo desce um semitom, ${deg(6)} para ${deg(5)}, enquanto o soprano muitas vezes sobe para ${deg(5)}, as vozes externas se abrindo de uma sexta para uma oitava. A descida de semitom no baixo lembra o modo frígio, daí o nome.</li>
        <li><b>Cadência deceptiva</b>: ${R('V')}–${R('vi')} (${R('V')}–${R('VI')}) no fim de uma frase. Ela evita o ${R('V')}–${R('I')} de uma cadência autêntica ao pôr um acorde que não é a tônica onde a tônica deveria estar, de modo que a frase precisa continuar.</li>
      </ul>
      ${M.CADENCES.map(c => satb(c.p, { label: `cadência ${c.name} em ${KEY(c.p.key)}: ${c.p.chords.map(x => x.rn).join(', ')}` })).join(' ')}
      <p>Na prova, nomeie uma cadência pelos seus dois últimos acordes: ouça o baixo. Descendo uma quinta (ou subindo uma quarta) até a tônica, é autêntica; de ${deg(4)} para ${deg(1)}, é plagal; descendo um semitom até ${deg(5)} no modo menor, é frígia; subindo um grau de ${deg(5)} para ${deg(6)}, é deceptiva.</p>`,
    cam: { target: [ST.cadences, 1.8, 0], az: -4, el: 6, dist: 44 }, lit: 'cadences', look: {}, scene: 'cadences',
    fig: "Plagal, frígia de meia cadência, deceptiva",
  },
  {
    kicker: '5.6', title: "A quarta e sexta cadencial", sub: "V⁶₄–⁵₃: um duplo retardo sobre a dominante",
    body: `
      <p class="lede">Uma tríade em segunda inversão, um <b>acorde de quarta e sexta</b>, tem a quinta no baixo e uma quarta acima dela. Como essa quarta é uma dissonância contra o baixo, os acordes de quarta e sexta aparecem em apenas quatro contextos: <b>cadencial</b>, <b>de pedal</b> (bordadura), <b>de passagem</b> e <b>arpejado</b>.</p>
      <p>A <b>quarta e sexta cadencial</b> vem logo antes da dominante, muitas vezes em uma cadência. Suas notas são as da tríade da tônica, mas ela não age como tônica: sobre a própria nota do baixo da dominante, sua sexta e sua quarta descem por grau para a quinta e a terça de ${R('V')}. É um ornamento da dominante, um duplo retardo.</p>
      ${satb(M.CAD64, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'IV', 'V64', '5/3', 'I'], label: "G maior: I, IV, V quarta e sexta quinta e terça, I; o baixo D é mantido enquanto B desce para A e G para F sustenido" })}
      <p>Em ${KEY('G')}, sobre o baixo D mantido: a sexta, ${sh(M.SUSP[0].from)}, desce para ${sh(M.SUSP[0].to)}; a quarta, ${sh(M.SUSP[1].from)}, desce para ${sh(M.SUSP[1].to)}. Daí sua cifra, ${R('V')} com os algarismos <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub>: uma só dominante cujas vozes superiores se movem.</p>
      <p>Ela fica em um <b>tempo mais forte</b> que o ${R('V')} para o qual resolve: aqui no tempo 1, com ${R('V')} no tempo 3.</p>`,
    cam: { target: [ST.cad64, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'susp', look: {}, scene: 'cad64',
    fig: "Da sexta para a quinta, da quarta para a terça",
  },
  {
    kicker: '5.6', title: "Escrever a quarta e sexta cadencial", sub: "aproximação, dobramento, resolução, baixo cifrado",
    body: `
      <p class="lede">A quarta e sexta cadencial segue uma pré-dominante (${R('IV')}, ${R('ii6')}, ${R('ii65')}) e resolve em ${R('V')} ou ${R('V7')} sobre a mesma nota do baixo.</p>
      <ul>
        <li><b>Dobre o baixo</b>, ${deg(5)}, a nota que se mantém até ${R('V')}.</li>
        <li><b>A sexta e a quarta acima do baixo sempre resolvem para baixo por grau</b>, para a quinta e a terça; a voz que dobra o baixo normalmente se mantém.</li>
        <li>Coloque-a em um tempo mais forte que ${R('V')}.</li>
        <li>No <b>baixo cifrado</b>, <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub> sob uma nota do baixo diz exatamente isso: o 6 passa para 5 e o 4 para 3.</li>
      </ul>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C maior: I, ii65, V quarta e sexta quinta e terça, I a quatro vozes" })}
      <p>A partir de ${R('ii65')}, a sétima do acorde, C, pode ser mantida até a quarta e sexta, onde é a quarta acima de G, e depois descer para B junto com o resto da resolução (vermelho na figura). A sétima ainda resolve para baixo por grau; ela só é adiada.</p>
      <p>Erros comuns: uma quarta e sexta em tempo fraco seguida de ${R('V')} em tempo forte; a quarta subindo em vez de descer; e tratar a quarta e sexta como tônica, seguindo para ${R('IV')} ou ${R('vi')} em vez de ${R('V')}.</p>`,
    cam: { target: [ST.cad64, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'retained', look: {}, scene: 'cad64',
    fig: "ii⁶₅ para V⁶₄–⁵₃",
  },
  {
    kicker: '5.7', title: "A quarta e sexta de passagem", sub: "harmonizar uma nota de passagem no baixo",
    body: `
      <p class="lede">Uma <b>quarta e sexta de passagem</b> harmoniza a nota do meio de um fragmento de escala de três notas no baixo, ascendente ou descendente: a nota do baixo é uma nota de passagem, e o acorde de quarta e sexta é construído sobre ela.</p>
      ${satb(M.PASSING, { durs: ['h', 'q', 'h.'], time: '3/4', label: "C maior: I, V quarta e sexta, I6; o baixo sobe C, D, E" })}
      <p>Em ${prog(M.PASSING)} o baixo sobe ${M.PASSING.chords.map(c => sh(c.n[3])).join('–')} sob uma tônica que muda de inversão; ${R('V64')} (${spell('C', 'V')}) preenche o intervalo. O inverso, ${R('I6')}–${R('V64')}–${R('I')}, desce.</p>
      <ul>
        <li>Ela cai em um <b>tempo fraco</b>.</li>
        <li><b>Dobre a quinta</b> do acorde: o baixo.</li>
        <li><b>Todas as vozes se movem por grau</b> (ou mantêm uma nota comum).</li>
      </ul>
      <p>A mesma nota de passagem do baixo pode ser harmonizada por ${R('viio6')}: ${R('I')}–${R('viio6')}–${R('I6')}.</p>`,
    cam: { target: [ST.passing, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'passing', look: {}, scene: 'passing',
    fig: "Uma quarta e sexta sobre um baixo de passagem",
  },
  {
    kicker: '5.7', title: "A quarta e sexta de pedal", sub: "movimento de bordadura sobre um baixo mantido",
    body: `
      <p class="lede">Em uma <b>quarta e sexta</b> de <b>pedal</b> (ou de <b>bordadura</b>), o baixo permanece no lugar enquanto a terça e a quinta de uma tríade em posição fundamental sobem por grau até suas bordaduras superiores e voltam.</p>
      ${satb(M.PEDAL, { durs: ['q', 'q', 'h'], time: '4/4', label: "C maior: I, IV quarta e sexta, I sobre um C mantido" })}
      <p>Sobre a tônica C, E sobe para F e G para A, formando ${R('IV64')} (${spell('C', 'IV')} com C no baixo), e depois os dois descem de volta. Sobre um baixo de dominante, o mesmo movimento dá ${R('V')}–${R('I64')}–${R('V')}.</p>
      <ul>
        <li>A quarta e sexta costuma cair em um <b>tempo fraco</b>, entre duas apresentações do mesmo acorde.</li>
        <li>O baixo é mantido (um ponto de pedal) e é dobrado na quarta e sexta.</li>
        <li>Só as duas vozes de bordadura se movem; a outra voz superior se mantém.</li>
      </ul>`,
    cam: { target: [ST.pedal, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'pedal', look: {}, scene: 'pedal',
    fig: "Bordaduras sobre um pedal",
  },
  {
    kicker: '5.7', title: "A quarta e sexta arpejada", sub: "o baixo arpeja um acorde",
    body: `
      <p class="lede">Uma <b>quarta e sexta arpejada</b> é um subproduto do baixo que delineia uma tríade enquanto as vozes superiores se mantêm: quando o baixo chega à quinta, o acorde fica por um instante em segunda inversão, mas nenhuma harmonia nova chegou.</p>
      ${satb(M.ARPEG, { durs: ['q', 'q', 'q', 'q'], time: '4/4', label: "C maior: I, I6, I quarta e sexta, I; o baixo arpeja C, E, G" })}
      <p>O baixo pode arpejar a tríade inteira, como acima, ou alternar fundamental e quinta, como em um acompanhamento de valsa ou marcha:</p>
      ${score({ key: 'C', time: '3/4', staves: [{ clef: 'treble', voices: [{ notes: "rq [E4 G4 C5]q [E4 G4 C5]q | rq [E4 G4 C5]q [E4 G4 C5]q | rq [F4 G4 B4]q [F4 G4 B4]q | rq [E4 G4 C5]h" }] }, { clef: 'bass', voices: [{ notes: "C3q rq rq | G2q rq rq | G2q rq rq | C3q rh" }] }], under: ['I', '', '', 'I64', '', '', 'V7', '', '', 'I'], play: true, bpm: 132, label: "Uma valsa: o baixo alterna C e G sob um acorde de C maior, depois V7 para I" })}
      <p>Os quatro acordes de quarta e sexta, lado a lado:</p>
      ${tbl(['type', 'bass', 'beat', "vozes superiores"], [['cadential', "mantida até V (5̂)", 'strong', "6 e 4 descem para 5 e 3"], ['passing', "uma nota de passagem (grau, grau)", 'weak', "por grau; quinta dobrada"], ["pedal (bordadura)", 'held', 'weak', "bordaduras superiores e volta"], ['arpeggiated', "saltos dentro de um só acorde", 'any', 'hold']].map(r => [`<b>${r[0]}</b>`, r[1].replace('5̂', deg(5)), r[2], r[3]]))}`,
    cam: { target: [ST.arpeggiated, 1.8, 0], az: -4, el: 6, dist: 34 }, lit: 'arpeggiated', look: {}, scene: 'arpeggiated',
    fig: "Um acorde, com o baixo arpejado",
  },
];

// the chord sounding in a scene's progression, for the plates
const nowIn = (s, key, p, from = 0, span = 0.75) => { const k = M.colAt(s, key, p.chords.length, from, span).k; return k >= 0 ? p.chords[k] : null; };
const nowFacts = (s, key, p, from, span) => { const c = nowIn(s, key, p, from, span); return c ? [['now', R(c.rn)], ["notas (S A T B)", c.n.map(sh).join(' ')], ['function', /64$/.test(c.rn) ? "uma quarta e sexta: ornamental" : fnOf(c.rn.replace(/\d+$/, '')) ?? '–']] : [['now', 'rest']]; };
const progFacts = p => [['key', KEY(p.key)], ['progression', prog(p)], ["erros de condução de vozes", `${M.errors(p).length}`]];
export const PLATES = {
  map: { text: "Os acordes de C maior por função. Os acordes de tônica são a casa; os acordes pré-dominantes afastam e conduzem à dominante; os acordes de dominante levam de volta à tônica. O vi fica na coluna da tônica, mas pode conduzir adiante como uma pré-dominante fraca; o iii raramente é usado. Uma frase se move da esquerda para a direita, terminando em I, ou em vi numa progressão deceptiva.", facts: s => { const a = M.phraseAt(s); return [['phrase', a.p.name], ['now', a.j >= 0 ? R(a.p.path[a.j][1]) : 'rest'], ['notes', a.j >= 0 ? T.roman(M.MAP_KEY, a.p.path[a.j][1]).names.map(n => sh(n + '4')).join(' ') : '–']]; } },
  flow: { text: "A ordem habitual das funções: tônica, pré-dominante, dominante, tônica. Mover-se dentro de uma coluna é aceitável; voltar da dominante para a pré-dominante (uma retrogressão) é evitado no estilo do século 18.", facts: () => [['order', "T → PD → D → T"], ['avoided', "D → PD"]] },
  pdMajor: { text: "Duas pré-dominantes seguidas: IV, depois ii⁶ sobre o mesmo baixo F (só o soprano se move, de C para D), depois V e I. No ii⁶ o baixo, a terça do acorde, é dobrado.", facts: s => [...nowFacts(s, 'predom', M.PREDOM, 0, 0.375), ...progFacts(M.PREDOM)] },
  pdMinor: { text: "ii°⁶ em A menor: B D F sobre D, sua terça dobrada. O F do contralto, 6̂, desce um semitom até E no V.", facts: s => [...nowFacts(s, 'predom', M.PREDOM_MINOR, 0.5, 0.375), ...progFacts(M.PREDOM_MINOR)] },
  viProg: { text: "I – vi – IV – V – I em G maior. O baixo desce por terças de G a E a C; a cada passo, duas vozes superiores mantêm suas notas comuns.", facts: s => [...nowFacts(s, 'vi', M.VI), ...progFacts(M.VI)] },
  decProg: { text: "A progressão deceptiva. V vai para vi: o baixo sobe um grau em vez de descer uma quinta; a sensível ainda sobe até a tônica, e a terça do vi, D, é dobrada. O fantasma é o I esperado.", facts: s => [...nowFacts(s, 'deceptive', M.DECEPTIVE), ["dobrada no vi", sh(M.DECEPTIVE.chords[3].n[0]) + " (a terça)"]] },
  sevProg: { text: "ii⁶₅ em F maior: G B♭ D F sobre B♭. A sétima, F, é preparada no tenor (mantida do I) e resolve para baixo por grau até E no V.", facts: s => [...nowFacts(s, 'seventh', M.SEVENTH), ['seventh', `${sh(M.SEVENTH.chords[1].n[M.SEV_VOICE])} → ${sh(M.SEVENTH.chords[2].n[M.SEV_VOICE])}`], ['quality', Q7('F', 'ii7')]] },
  iiiMajor: { text: "O iii harmoniza a sensível enquanto o soprano desce C, B, A; ele segue para IV. Raro no estilo do século 18.", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT, 0, 0.375), ['iii', spell('C', 'iii')]] },
  iiiMinor: { text: "O III em A menor é C maior: a tônica da relativa maior, construída com o 7̂ natural (G, não G♯).", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT_MINOR, 0.5, 0.375), ['III', spell('a', 'III')], ["relativa maior", KEY(T.relative('a'))]] },
  cadences: { text: "Três cadências: plagal IV–I em C maior; meia cadência frígia iv⁶–V em A menor (baixo de F para E, um semitom, em vermelho); deceptiva V–vi em C maior (baixo de G subindo para A, em azul).", facts: s => { const all = M.CADENCES.flatMap(c => c.p.chords.map(x => ({ ...x, name: c.name }))), k = M.colAt(s, 'cadences', all.length).k; return [['now', k >= 0 ? `${R(all[k].rn)} (${all[k].name})` : 'rest'], ...M.CADENCES.map(c => [c.name, prog(c.p)])]; } },
  cad64: { text: "I – IV – V⁶₄–⁵₃ – I em G maior. As notas da quarta e sexta são G, B e D, a tríade da tônica, mas sobre D ela age como uma dominante ornamentada.", facts: s => [...nowFacts(s, 'cad64', M.CAD64, 0, 0.375), ...progFacts(M.CAD64)] },
  susp: { text: "O duplo retardo: sobre o baixo D mantido, a sexta (B) desce para a quinta (A) e a quarta (G) para a terça (F♯). As duas resolvem para baixo por grau.", facts: () => [...M.SUSP.map(x => [`${x.fig} → ${x.res}`, `${sh(x.from)} → ${sh(x.to)}`]), ['bass', `${sh(M.CAD64.chords[M.CAD].n[3])}, mantida e dobrada`]] },
  retained: { text: "ii⁶₅ para a quarta e sexta cadencial em C maior: o C do soprano, a sétima do ii⁶₅, é mantido como a quarta acima de G e depois desce para B.", facts: s => [...nowFacts(s, 'cad64', M.RETAINED, 0.5, 0.375), ...progFacts(M.RETAINED)] },
  passing: { text: "A quarta e sexta de passagem: I – V⁶₄ – I⁶. O baixo passa por C–D–E; a quarta e sexta está na nota de passagem, sua quinta (D) dobrada, cada voz por grau ou mantida.", facts: s => [...nowFacts(s, 'passing', M.PASSING), ['bass', M.PASSING.chords.map(c => sh(c.n[3])).join(' – ')]] },
  pedal: { text: "A quarta e sexta de pedal: I – IV⁶₄ – I sobre um C mantido. E e G sobem por grau até F e A e voltam.", facts: s => [...nowFacts(s, 'pedal', M.PEDAL), ['bass', `${sh(M.PEDAL.chords[0].n[3])}, mantida`]] },
  arpeggiated: { text: "A quarta e sexta arpejada: um acorde de tônica, com o baixo saltando C–E–G enquanto as vozes superiores se mantêm. A quarta e sexta é só o instante em que o baixo chega a G.", facts: s => [...nowFacts(s, 'arpeggiated', M.ARPEG), ['bass', M.ARPEG.chords.map(c => sh(c.n[3])).join(' – ')]] },
};
