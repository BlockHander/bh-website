// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, chords and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST, cellAt } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const rnHtml = r => r.replace(/o/, '°').replace(/(\d)(\d)$/, '<sup>$1</sup><sub>$2</sub>').replace(/(\d)$/, '<sup>$1</sup>');
// a grand-staff score from an upper voice, a bass and [onset, numeral] pairs (numerals under the columns they start on)
function grand({ up, lo, rn = [] }, label, o = {}) {
  const on = new Set([...M.voice(up), ...M.voice(lo)].map(e => e.t)), cols = [...on].sort((a, b) => a - b);
  const under = cols.map(t => rn.find(([t0]) => Math.abs(t0 - t) < 1e-6)?.[1] ?? '');
  return score({ staves: [{ clef: 'treble', voices: [{ notes: up }] }, { clef: 'bass', voices: [{ notes: lo }] }], time: o.time ?? '4/4', key: o.key, under: o.under ?? under, play: true, bpm: o.bpm ?? 66, label });
}
const ex = k => grand(M.G[k], `${M.G[k].title} em C maior: ${M.G[k].ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ') || "um C sustentado sob I, IV, V, I"}`);
const n0 = k => M.G[k].ncts[0];
// one voice of the harmonic sequence, a bar to each pair
const hv = v => M.HSEQ.map((c, i) => c[v] + 'h' + (i % 2 && i < M.HSEQ.length - 1 ? ' |' : '')).join(' ');
const how = n => `${M.moveWord(n.in)} ao chegar, ${M.moveWord(n.out)} ao sair`;
const cam = (k, dist = 20) => { const [x, y] = cellAt(M.G[k].at); return { target: [x, y + 0.2, 0], az: -3, el: 8, dist }; };
const pair = (a, b, dist = 30) => { const [x1, y1] = cellAt(M.G[a].at), [x2, y2] = cellAt(M.G[b].at); return { target: [(x1 + x2) / 2, (y1 + y2) / 2 + 1.4, 0], az: -3, el: 8, dist }; };
const SUS2 = k => { const S = M.SUS_TYPES.find(x => x.fig === k), [u, l] = [S.up, S.lo];
  const tokU = S.held === 'up' ? `${u[0]}h_ ${u[1]}q! ${u[2]}q` : `${u[0]}h ${u[1]}h`, tokL = S.held === 'up' ? `${l[0]}h ${l[1]}h` : `${l[0]}h_ ${l[1]}q! ${l[2]}q`;
  return grand({ up: tokU, lo: tokL, rn: [[0, S.rn[0]], [2, S.rn[1]]] }, `Uma suspensão ${S.fig}: cifras ${S.figs.join(', ')}`, { under: S.held === 'up' ? [S.rn[0], `${S.rn[1]}  ${S.figs[1]}`, `${S.figs[2]}`] : [S.rn[0], `${S.figs[1]}`, `${S.rn[2]}  ${S.figs[2]}`] }); };

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Ornamentos e motivos", sub: "notas estranhas ao acorde, suspensões, motivos e sequências",
    body: `
      <p class="lede">Uma melodia que cantasse apenas notas do acorde soaria como um hino com as arestas lixadas. Os compositores decoram as notas do acorde com notas que não pertencem a ele: os <b>ornamentos</b>.</p>
      <p>Eis uma melodia simples, uma nota do acorde por tempo sobre I–IV–V–I:</p>
      ${grand({ up: M.OPEN_PLAIN, lo: M.OPEN.lo, rn: M.OPEN.rn }, "Uma melodia simples de notas do acorde sobre I, IV, V, I em C maior")}
      <p>E a mesma melodia ornamentada, como a figura a toca. As notas vermelhas não estão no acorde contra o qual soam:</p>
      ${grand(M.OPEN, `A melodia ornamentada: ${M.OPEN.ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ')}`, { bpm: 60 })}
      <p>O ${sh(M.OPEN.ncts[0].n)} chega cedo, antes de seu acorde (uma <b>antecipação</b>); o ${sh(M.OPEN.ncts[1].n)} preenche o intervalo entre duas notas do acorde (uma <b>nota de passagem</b>); o ${sh(M.OPEN.ncts[2].n)} é sustentado até a tônica final e se choca com ela antes de se acomodar (uma <b>suspensão ${M.OPEN.ncts[2].fig}</b>).</p>
      <p>Este capítulo nomeia cada ornamento comum pela maneira como é abordado e deixado, e depois passa aos padrões com que as melodias são construídas: os <b>motivos</b> e suas transformações, e as <b>sequências melódicas</b> e <b>harmônicas</b>.</p>`,
    cam: { target: [ST.open + 0.4, 1.9, 0], az: -4, el: 8, dist: 44 }, lit: 'open', look: { rhythm: 0 }, scene: 'open',
    fig: "Uma melodia, três ornamentos",
  },
  {
    kicker: '6.1', title: "Notas de passagem", sub: "notas estranhas ao acorde; um grau entre duas notas do acorde",
    body: `
      <p class="lede">Uma <b>nota estranha ao acorde</b> (ou nota não harmônica) é uma nota de fora do acorde que soa com ela. A maioria é classificada pela maneira como é <b>abordada</b> (a partir da nota anterior) e <b>resolvida</b> (para a nota seguinte), e por onde cai no tempo.</p>
      <p>Uma <b>nota de passagem</b> (P) preenche o espaço entre duas notas diferentes do acorde separadas por uma terça: abordada por grau conjunto e deixada por grau conjunto <b>na mesma direção</b>. Pode passar para cima ou para baixo.</p>
      ${ex('pt')}
      <p>O ${sh(n0('pt').n)} acima cai na segunda metade do tempo, entre os tempos: é <b>não acentuado</b>, o tipo comum. Mova-o para o tempo, onde começa o acorde de ${n0('apt').chord}, e ele se torna uma <b>nota de passagem acentuada</b>: a dissonância soa com o novo acorde e resolve nele meio tempo depois.</p>
      ${ex('apt')}
      <p>Algumas palavras relacionadas: um <b>embelezamento</b> ou <b>ornamento</b> decora uma nota (um <b>trinado</b> alterna rapidamente uma nota com a de cima); a <b>preparação</b> é a nota antes de uma nota estranha ao acorde e a <b>resolução</b> é a nota do acorde para a qual ela se move.</p>
      <p>Para encontrar notas estranhas ao acorde em uma partitura, primeiro nomeie o acorde e depois confira cada nota da melodia contra ele. Uma nota fora do acorde é uma nota estranha; nomeie-a pelas notas de cada lado.</p>`,
    cam: pair('pt', 'apt', 50), lit: 'pt', look: {}, scene: 'nct',
    fig: "Notas de passagem, não acentuadas e acentuadas",
  },
  {
    kicker: '6.1', title: "Bordaduras", sub: "um grau para longe e um grau de volta",
    body: `
      <p class="lede">Uma <b>bordadura</b> (B) deixa uma nota do acorde por grau conjunto e volta direto a ela: abordada por grau conjunto, deixada por grau conjunto <b>na direção oposta</b>, de modo que começa e termina na mesma altura.</p>
      <ul>
        <li><b>Bordadura superior</b> (BS): um grau acima da nota do acorde. Aqui ${sh(n0('nt').n)} decora ${sh(M.voice(M.G.nt.up)[0].notes[0])}.</li>
        <li><b>Bordadura inferior</b> (BI): um grau abaixo. Aqui ${sh(M.G.nt.ncts[1].n)}.</li>
      </ul>
      ${ex('nt')}
      <p>Ambas são não acentuadas acima (na segunda metade do tempo), o que é usual. Uma <b>bordadura acentuada</b> soa no tempo e resolve depois dele.</p>
      <p>Em tonalidade menor, uma bordadura inferior da tônica costuma ser a sensível elevada (em A menor, G♯ em vez de G), um semitom abaixo.</p>
      ${score({ clef: 'treble', key: 'G', time: '3/4', notes: "G4q A4e! G4e F#4e! G4e | B4q C5e! B4e A4q | G4h.", play: true, bpm: 80, label: "G maior: bordaduras superior e inferior em torno de G4, uma bordadura superior em torno de B4" })}
      <p>As notas de passagem e as bordaduras são as duas que você mais encontrará, e as únicas que o exame pede para escrever em uma linha de baixo sua.</p>`,
    cam: cam('nt', 30), lit: 'nt', look: {}, scene: 'nct',
    fig: "Bordaduras superior e inferior",
  },
  {
    kicker: '6.2', title: "Escrevendo notas de passagem e bordaduras", sub: "animando uma linha de baixo de coral com colcheias",
    body: `
      <p class="lede">Ao compor uma linha de baixo no estilo de coral do século 18, a estrutura é de semínimas, um acorde por tempo. Algumas colcheias, usadas como <b>notas de passagem ou bordaduras não acentuadas</b>, mantêm o movimento.</p>
      <p>Elas soam melhor em três situações:</p>
      <ul>
        <li>Contra um <b>soprano sustentado</b>: duas colcheias no baixo sob uma semínima do soprano, de modo que uma voz se move enquanto a outra sustenta.</li>
        <li>Em <b>terças ou sextas paralelas</b> (décimas) com o soprano, com as duas vozes passando juntas.</li>
        <li>Em uma <b>troca de vozes</b>: o soprano e o baixo trocam duas notas do acorde (I<sup>6</sup> para I), cada um preenchendo a terça com uma nota de passagem.</li>
      </ul>
      ${grand(M.BASSLINE, "Uma linha de baixo com notas de passagem: sob um E sustentado e depois em troca de vozes com o soprano", { bpm: 72 })}
      <p>Na figura, o baixo do compasso 1 sobe ${M.voice(M.BASSLINE.lo).slice(0, 5).map(e => sh(e.notes[0])).join('–')} sob um soprano sustentado ${sh(M.voice(M.BASSLINE.up)[0].notes[0])}; no compasso 2 o baixo desce ${M.voice(M.BASSLINE.lo).slice(5, 8).map(e => sh(e.notes[0])).join('–')} enquanto o soprano sobe ${M.voice(M.BASSLINE.up).slice(2, 5).map(e => sh(e.notes[0])).join('–')}: uma troca de vozes.</p>
      <p>Décimas paralelas: as notas de passagem se movem juntas, a uma décima de distância.</p>
      ${grand({ up: "C5e B4e! A4q G4q G4q", lo: "A2e G2e! F2q E2q G2q", rn: [[0, 'vi'], [1, 'IV'], [2, 'I6'], [3, 'V']] }, "Notas de passagem em décimas paralelas no soprano e no baixo", { bpm: 72 })}
      <p>Mantenha-as não acentuadas (fora do tempo) e verifique as colcheias quanto a quintas e oitavas paralelas com o soprano, contando a nota no tempo e a nota de passagem.</p>`,
    cam: { target: [ST.bass, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'bassline', look: {}, scene: 'bass',
    fig: "Uma linha de baixo que passa",
  },
  {
    kicker: '6.3', title: "Apojaturas e escapadas", sub: "um salto e um grau, em ordens opostas",
    body: `
      <p class="lede">Duas notas estranhas ao acorde combinam um salto e um grau. O que vem primeiro as diferencia.</p>
      <p>Uma <b>apojatura</b> (APO) é abordada por <b>salto</b> e resolvida por <b>grau</b>, geralmente na direção oposta. Normalmente é acentuada: cai no tempo, contra o acorde, e se apoia em sua resolução.</p>
      ${ex('app')}
      <p>Aqui ${sh(n0('app').n)} salta sobre o acorde de ${n0('app').chord} e desce por grau até ${sh(M.voice(M.G.app.up)[2].notes[0])}.</p>
      <p>Uma <b>escapada</b> (ESC, ou échappée) é o inverso: abordada por <b>grau</b> e deixada por <b>salto</b>, geralmente na direção oposta. Normalmente é não acentuada, um pequeno desvio da linha.</p>
      ${ex('et')}
      <p>Aqui ${sh(n0('et').n)} sobe por grau a partir de ${sh(M.voice(M.G.et.up)[0].notes[0])} e salta para baixo até ${sh(M.voice(M.G.et.up)[2].notes[0])}, uma maneira comum de decorar ${deg(2)}–${deg(1)} em uma cadência.</p>
      <p>Ouça o salto: para dentro da dissonância (apojatura) ou para fora dela (escapada).</p>`,
    cam: pair('app', 'et', 50), lit: 'app', look: {}, scene: 'nct',
    fig: "Salto para dentro ou para fora",
  },
  {
    kicker: '6.3', title: "Antecipações e pedais", sub: "chegando cedo; ficando parado",
    body: `
      <p class="lede">Uma <b>antecipação</b> (ANT) faz soar uma nota do acorde seguinte antes da hora, logo antes de esse acorde chegar. É abordada por grau (geralmente) e deixada <b>repetindo a mesma altura</b> quando o acorde a alcança.</p>
      ${ex('ant')}
      <p>O ${sh(n0('ant').n)} soa sobre ${n0('ant').chord} (onde é dissonante) e depois é repetido quando o acorde de tônica chega. As antecipações são não acentuadas e muito comuns em cadências, muitas vezes na tônica.</p>
      <p>Um <b>pedal</b> (PED) é uma nota sustentada (ou repetida) enquanto as harmonias acima dela mudam, e algumas delas não a contêm. É consonante onde começa e termina e dissonante no meio. Os pedais ficam mais frequentemente no baixo, na tônica ou na dominante.</p>
      ${ex('ped')}
      <p>O ${sh(M.PEDAL.n)} sustentado pertence a I e a IV (F A C sobre C), mas se choca com ${M.PEDAL.against.join(' and ')}. Um pedal em uma voz superior é um <b>pedal invertido</b>.</p>`,
    cam: pair('ant', 'ped', 50), lit: 'ant', look: {}, scene: 'nct',
    fig: "Cedo e sustentado",
  },
  {
    kicker: '6.3', title: "Classificando notas estranhas ao acorde", sub: "abordagem, resolução, acento",
    body: `
      <p class="lede">Toda nota estranha ao acorde deste capítulo pode ser nomeada a partir de três perguntas: como é abordada, como é deixada e se cai no tempo?</p>
      ${tbl(["nota estranha ao acorde", "abordada por", "deixada por", 'usually'], [
        ["nota de passagem (P)", 'step', "grau, mesma direção", "não acentuada (acentuada possível)"],
        ["bordadura (BS, BI)", 'step', "grau, de volta à mesma nota", 'unaccented'],
        ["apojatura (APO)", 'leap', "grau, geralmente oposto", 'accented'],
        ["escapada (ESC)", 'step', "salto, geralmente oposto", 'unaccented'],
        ["antecipação (ANT)", "grau (ou salto)", "mesma nota", 'unaccented'],
        ["suspensão (SUS)", "mesma nota (sustentada)", "grau descendente", 'accented'],
        ["retardo (RET)", "mesma nota (sustentada)", "grau ascendente", 'accented'],
        ["pedal (PED)", "mesma nota (sustentada)", "mesma nota", "sustentado por vários acordes"],
      ])}
      <p>A figura as dispõe lado a lado; em cada uma, os arcos azuis são a abordagem e a resolução. Em C maior sobre estes acordes:</p>
      ${tbl(['example', 'note', 'against', 'in', 'out', 'beat'], M.GALLERY.filter(g => !g.pedal).flatMap(g => M.G[g.key].ncts.map(n => [n.name, sh(n.n), n.chord, M.moveWord(n.in), M.moveWord(n.out), n.accented ? 'on' : 'off'])))}
      <p>No exame, confira primeiro o acorde: uma nota do acorde não é nota estranha, não importa como se mova. Depois leia o movimento de cada lado e, por fim, o tempo.</p>`,
    cam: { target: [ST.nct, 0.6, 0], az: -2, el: 6, dist: 88 }, lit: 'et', look: {}, scene: 'nct',
    fig: "Nove ornamentos",
  },
  {
    kicker: '6.4', title: "Suspensões", sub: "preparação, suspensão, resolução; 4–3, 7–6, 9–8, 2–3",
    body: `
      <p class="lede">Uma <b>suspensão</b> sustenta uma nota de um acorde para o seguinte, onde ela é dissonante, e depois a resolve para baixo por grau. A dissonância surge porque a outra voz se move enquanto esta fica parada.</p>
      <ol>
        <li><b>Preparação</b>: a nota soa como consonância (nota do acorde) no primeiro acorde.</li>
        <li><b>Suspensão</b>: ela é ligada ou sustentada quando o acorde muda; agora é uma dissonância, em um tempo forte.</li>
        <li><b>Resolução</b>: ela desce um grau até uma nota do novo acorde.</li>
      </ol>
      <p>As suspensões são nomeadas por dois números de intervalo acima do baixo: a dissonância e depois sua resolução. As quatro comuns:</p>
      ${tbl(['suspension', "cifras (prep., susp., res.)", "voz suspensa"], M.SUS_TYPES.map(S => [S.fig, S.figs.join(', '), S.held === 'up' ? "uma voz superior" : "o baixo"]))}
      ${SUS2('4–3')} ${SUS2('7–6')}
      ${SUS2('9–8')} ${SUS2('2–3')}
      <p>Na <b>2–3</b>, o baixo é a voz suspensa: ele se mantém enquanto a voz superior se move para formar uma segunda, e então o baixo desce um grau para formar uma terça. A 9–8 conta como nona (não como segunda) e resolve em uma oitava acima do baixo; a figura percorre as quatro em sequência.</p>`,
    cam: { target: [ST.sus, 2.4, 0], az: -3, el: 8, dist: 38 }, lit: 'suspension', look: {}, scene: 'sus',
    fig: "Sustentada, em choque, resolvendo",
  },
  {
    kicker: '6.4', title: "Escrevendo suspensões", sub: "baixo cifrado, quatro vozes, rearticulação e cadeias",
    body: `
      <p class="lede">Em um baixo cifrado ou em uma progressão de numerais romanos, os algarismos arábicos podem pedir uma suspensão: <b>4–3</b> sob uma nota do baixo significa uma quarta acima dela movendo-se para uma terça, uma suspensão 4–3.</p>
      ${score({ clef: 'bass', time: '4/4', notes: "C3h G2q G2q | C3w", under: ['', '4', '3', ''], play: true, bpm: 66, label: "Um baixo cifrado: sob G, 4 e depois 3" })}
      <p>Realizada a quatro vozes, o soprano prepara C sobre I, o sustenta enquanto o baixo vai para G e resolve em B sobre V:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.SUS_SATB.S, stem: 'up' }, { notes: M.SUS_SATB.A, stem: 'down' }] }, { clef: 'bass', voices: [{ notes: M.SUS_SATB.T, stem: 'up' }, { notes: M.SUS_SATB.B, stem: 'down' }] }],
        time: '4/4', under: ['I', "V  4", '3', 'I'], play: true, bpm: 66, label: "Quatro vozes: I, V com uma suspensão 4–3 no soprano, I" })}
      <p>Ao escrever uma:</p>
      <ul>
        <li>Prepare-a como consonância, pelo menos tão longa quanto a suspensão, em um tempo mais fraco.</li>
        <li>Coloque a suspensão no tempo mais forte; resolva-a <b>para baixo por grau</b>.</li>
        <li>Não dobre a nota de resolução em outra voz (exceto o baixo em uma 9–8), para que ela não seja ouvida antes de a suspensão resolver.</li>
      </ul>
      <p>Uma <b>suspensão rearticulada</b> toca de novo a nota sustentada em vez de ligá-la. Continua sendo uma suspensão: mesma preparação, mesma altura, mesma resolução.</p>
      ${grand({ up: M.CHAIN_REART, lo: M.CHAIN.lo, rn: M.CHAIN.rn }, "Uma cadeia de suspensões 7–6 rearticuladas", { bpm: 72 })}
      <p>Em uma <b>cadeia de suspensões</b>, cada resolução se torna a preparação da seguinte. A figura toca três suspensões 7–6 em sequência sobre um baixo que desce por grau: ${M.CHAIN.ncts.map(n => `${sh(n.n)} (${n.fig})`).join(', ')}.</p>`,
    cam: { target: [ST.chain, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "Uma cadeia de suspensões 7–6",
  },
  {
    kicker: '6.4', title: "Retardos", sub: "suspensões que resolvem para cima",
    body: `
      <p class="lede">Um <b>retardo</b> (RET), também chamado de <b>suspensão de resolução ascendente</b>, é preparado e sustentado como uma suspensão, mas resolve <b>para cima</b> por grau.</p>
      ${ex('ret')}
      <p>Aqui a sensível ${sh(n0('ret').n)} é sustentada de V para I, uma ${n0('ret').fig.split('–')[0]}.ª acima do novo baixo, e só então sobe para ${sh(M.voice(M.G.ret.up)[2].notes[0])}: um retardo ${n0('ret').fig}. Na figura ele fica sob a suspensão 4–3: os mesmos três passos, o último indo na outra direção.</p>
      <p>O retardo mais comum é exatamente este, a sensível atrasada a caminho da tônica (7–8), ou a terça de um acorde atrasada vinda de baixo (2–3 em uma voz superior).</p>
      ${listen(M.playOf(M.G.sus.up, M.G.sus.lo), { bpm: 66, text: "Suspensão (resolve para baixo)" })} ${listen(M.playOf(M.G.ret.up, M.G.ret.lo), { bpm: 66, text: "Retardo (resolve para cima)" })}
      <p>No exame AP você escreve suspensões, mas apenas identifica retardos.</p>`,
    cam: pair('sus', 'ret', 48), lit: 'ret', look: {}, scene: 'nct',
    fig: "Resolvendo para baixo, resolvendo para cima",
  },
  {
    kicker: '6.5', title: "Motivos", sub: "repetição, transposição, inversão, retrógrado",
    body: `
      <p class="lede">Um <b>motivo</b> é uma ideia melódica ou rítmica curta que retorna e é desenvolvida ao longo de uma peça. As frases são construídas com motivos; os compositores os variam por procedimentos chamados de <b>transformação</b> <b>motívica</b> (ou temática).</p>
      <p>O motivo da figura, dois graus para cima e um salto para baixo:</p>
      ${score({ clef: 'treble', time: '2/4', notes: M.MOTIVE, play: true, bpm: 80, label: "O motivo: C D E, descendo até G" })}
      <p>Alguns procedimentos mudam apenas as alturas; outros mudam altura e ritmo:</p>
      ${tbl(['procedure', "o que muda", "o motivo se torna"], M.PITCH_SET.map(k => [M.X[k].name, M.X[k].what, M.X[k].ns.map(x => sh(x.n)).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: M.PITCH_SET.map(k => M.X[k].tokens).join(' | '), under: M.PITCH_SET.flatMap(k => M.X[k].ns.map((_, i) => i ? '' : M.X[k].name.toLowerCase())), play: true, bpm: 80, label: "Repetição, transposição, inversão e retrógrado do motivo" })}
      <p>A <b>repetição</b> é literal. A <b>transposição</b> move cada nota pelo mesmo intervalo (aqui dentro da tonalidade; repetida de imediato, forma uma sequência, 6.6). A <b>inversão melódica</b> vira cada intervalo de cabeça para baixo: subir um grau vira descer um grau. O <b>retrógrado</b> toca o motivo de trás para frente, altura e ritmo.</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 0 }, scene: 'motive',
    fig: "Um motivo transformado",
  },
  {
    kicker: '6.5', title: "Transformação rítmica", sub: "aumentação, diminuição, fragmentação, extensão",
    body: `
      <p class="lede">Dois procedimentos mudam apenas o ritmo. A <b>aumentação</b> alonga cada duração, geralmente dobrando-a; a <b>diminuição</b> encurta cada duração, geralmente reduzindo-a à metade. As alturas permanecem.</p>
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.augmentation.tokens} | ${M.X.diminution.tokens} rq`, play: true, bpm: 80, label: "O motivo em aumentação e depois em diminuição" })}
      <p>Mais dois mudam o comprimento. A <b>fragmentação</b> toma parte do motivo (um fragmento) e desenvolve só isso, muitas vezes repetindo-o; a <b>extensão</b> alonga o motivo acrescentando notas, muitas vezes no final.</p>
      ${tbl(['procedure', "o que muda", "o motivo se torna"], M.RHYTHM_SET.map(k => [M.X[k].name, M.X[k].what, M.voice(M.X[k].tokens).map(e => `${sh(e.notes[0])}<sub>${e.d}</sub>`).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.fragmentation.tokens} | ${M.X.extension.tokens}`, play: true, bpm: 80, label: "Fragmentação e depois extensão do motivo" })}
      <p>Durações acima: <sub>s</sub> semicolcheia, <sub>e</sub> colcheia, <sub>q</sub> semínima, <sub>h</sub> mínima. No exame você ouve ou vê um motivo e uma passagem posterior e nomeia o procedimento. Confira primeiro as alturas (iguais, movidas, de cabeça para baixo, de trás para frente), depois o ritmo (mais longo, mais curto) e depois o comprimento (cortado, alongado).</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 1 }, scene: 'motive',
    fig: "Mais longo, mais curto, cortado, estendido",
  },
  {
    kicker: '6.6', title: "Sequência melódica", sub: "um segmento repetido em outro nível de altura",
    body: `
      <p class="lede">Uma <b>sequência melódica</b> é um segmento melódico seguido imediatamente por uma ou mais transposições dele. O intervalo de transposição geralmente permanece o mesmo: uma sequência que desce um grau continua descendo um grau.</p>
      ${score({ clef: 'treble', time: '3/4', notes: M.SEQ_ALL, under: [...M.SEQ.flatMap((_, k) => M.voice(M.SEQ_SEG).map((e, i) => i ? '' : `${k + 1}`)), '', '', ''], play: true, bpm: 96, label: "Um segmento G F E C, depois o mesmo um grau abaixo duas vezes, depois uma cadência" })}
      <p>Aqui o segmento ${M.voice(M.SEQ[0]).map(e => sh(e.notes[0])).join(' ')} é seguido por ${M.SEQ.slice(1).map(s => M.voice(s).map(e => sh(e.notes[0])).join(' ')).join(', then ')}: cada enunciado um grau mais baixo.</p>
      <ul>
        <li>Geralmente uma sequência tem dois ou três enunciados, raramente mais: depois disso começa a soar mecânica.</li>
        <li>Dentro de uma tonalidade, os intervalos se ajustam à escala (uma sequência <b>diatônica</b> ou tonal: uma terça maior pode virar menor). Se todo intervalo for mantido exatamente, com os acidentes e tudo, é uma sequência <b>real</b>.</li>
        <li>Uma sequência não é repetição: o segmento deve se mover para um novo nível de altura.</li>
      </ul>
      <p>Uma sequência melódica muitas vezes se apoia em uma sequência harmônica, a próxima página.</p>`,
    cam: { target: [ST.mseq, 1.6, 0], az: -3, el: 6, dist: 54 }, lit: 'mseq', look: {}, scene: 'mseq',
    fig: "Um grau abaixo, duas vezes",
  },
  {
    kicker: '6.7', title: "Sequência harmônica", sub: "um padrão de acordes repetido em outro nível de altura; quintas descendentes",
    body: `
      <p class="lede">Uma <b>sequência harmônica</b> é um segmento de acordes seguido imediatamente por uma ou mais transposições dele, de novo geralmente por um intervalo constante.</p>
      <p>A mais comum é a <b>sequência de quintas descendentes</b> (a progressão por círculo): cada fundamental desce uma quinta (ou sobe uma quarta) até a seguinte. Em C maior o par I–IV é movido um grau para baixo, três vezes:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: hv(0), stem: 'up' }, { notes: hv(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: hv(2), stem: 'up' }, { notes: hv(3), stem: 'down' }] }],
        time: '2/2', under: M.HSEQ_RN, play: true, bpm: 88, label: `A sequência de quintas descendentes: ${M.HSEQ_RN.join(' ')}` })}
      <p>Fundamentais: ${M.HSEQ.map(c => sh(M.rootOf(c))).join(' → ')}. O padrão dos dois primeiros acordes, vozes e tudo, se repete um grau mais baixo a cada vez.</p>
      <p>Dentro de uma sequência, o padrão prevalece sobre alguns hábitos usuais: aqui vii° está em estado fundamental, e a distribuição estrita dobra sua fundamental, a sensível. Ambos são aceitos porque a lógica da sequência conduz o ouvido.</p>
      <p>Outras sequências harmônicas movem o padrão um grau para cima (por exemplo, alternando estado fundamental e primeira inversão, o 5–6 ascendente) ou uma terça para baixo. Ouça um padrão curto de acordes que continua recomeçando um grau acima ou abaixo; o soprano muitas vezes faz uma sequência melódica ao mesmo tempo.</p>`,
    cam: { target: [ST.hseq + 0.6, 1.2, 0], az: -3, el: 6, dist: 56 }, lit: 'hseq', look: {}, scene: 'hseq',
    fig: "Quintas descendentes",
  },
];

const nfacts = k => () => { const n = n0(k); return [['note', T.show(n.n)], ['against', `${n.chord} (${M.chordTones(n.chord).map(sh).join(' ')})`], ['approached', M.moveWord(n.in)], ['left', M.moveWord(n.out)], ['beat', n.accented ? "no tempo (acentuada)" : "entre os tempos (não acentuada)"], ...n.fig ? [['figures', n.fig]] : []]; };
export const PLATES = {
  open: { text: "Uma melodia de notas do acorde, ornamentada: cada nota vermelha soa contra um acorde ao qual não pertence e é nomeada pela maneira como chega e sai.", facts: () => M.OPEN.ncts.map(n => [T.show(n.n), `${n.name}${n.fig ? ` ${n.fig}` : ''}, ${how(n)}`]) },
  pt: { text: "Uma nota de passagem preenche uma terça entre duas notas do acorde: entra por grau e segue por grau na mesma direção. Entre os tempos, é não acentuada.", facts: nfacts('pt') },
  apt: { text: "Uma nota de passagem acentuada cai no tempo, soando com o novo acorde antes de passar para dentro dele.", facts: nfacts('apt') },
  nt: { text: "As bordaduras se afastam de uma nota do acorde por grau e voltam direto: acima dela (superior) ou abaixo (inferior).", facts: () => M.G.nt.ncts.map(n => [n.name, `${T.show(n.n)}, ${how(n)}`]) },
  app: { text: "Uma apojatura salta para uma dissonância no tempo e resolve por grau, geralmente no sentido contrário.", facts: nfacts('app') },
  et: { text: "Uma escapada se afasta por grau de uma nota do acorde, fora do tempo, e depois salta no sentido contrário até o acorde seguinte.", facts: nfacts('et') },
  sus: { text: "Uma suspensão: preparada como nota do acorde, sustentada enquanto o baixo muda (agora dissonante), resolvida para baixo por grau.", facts: nfacts('sus') },
  ant: { text: "Uma antecipação faz soar uma nota do acorde seguinte antes da hora; quando o acorde chega, a nota é repetida.", facts: nfacts('ant') },
  ped: { text: "Um pedal: uma nota sustentada sob uma harmonia que muda. Pertence a alguns dos acordes acima dela e se choca com outros.", facts: () => [['held', T.show(M.PEDAL.n)], ["acordes acima", M.G.ped.rn.map(([, r]) => r).join(' – ')], ["dissonante contra", M.PEDAL.against.join(', ')]] },
  ret: { text: "Um retardo é uma suspensão que resolve para cima: aqui a sensível sustentada até o acorde de tônica.", facts: nfacts('ret') },
  bassline: { text: "Semínimas animadas por notas de passagem em colcheias: sob um soprano sustentado no compasso 1, em troca de vozes no compasso 2.", facts: () => [["notas de passagem no baixo", M.BASSLINE.loN.map(n => T.show(n.n)).join(', ')], ["nota de passagem no soprano", M.BASSLINE.upN.map(n => T.show(n.n)).join(', ')], ['all', "não acentuada, grau–grau"]] },
  susstaff: { text: "A suspensão é medida contra o baixo: seus números são os intervalos acima do baixo, com os intervalos compostos reduzidos (exceto o 9 de uma 9–8).", facts: () => [["pauta superior", 'treble'], ["pauta inferior", 'bass']] },
  suspension: { text: "Preparação (uma consonância), suspensão (a nota sustentada, agora dissonante contra um novo baixo), resolução (um grau abaixo). Quatro tipos se alternam na figura.", facts: s => { const a = M.susAt(s); return [['type', a.T.fig], ['now', M.PHASE[a.ph]], ['figures', a.T.figs.join(', ')], ["voz sustentada", a.T.held === 'up' ? 'upper' : 'bass']]; } },
  chain: { text: "Uma cadeia de suspensões: cada resolução é sustentada e se torna a preparação seguinte, sobre um baixo que desce por grau.", facts: () => M.CHAIN.ncts.map(n => [T.show(n.n), `${n.fig} over ${n.chord}`]) },
  motive: { text: "O motivo: uma ideia curta que retorna e é desenvolvida. Dois graus para cima e depois um salto de sexta para baixo.", facts: () => [['notes', M.voice(M.MOTIVE).map(e => T.show(e.notes[0])).join(' ')], ['rhythm', "colcheia, colcheia, semínima, semínima"]] },
  transformed: { text: "O motivo transformado. Cada nota desliza de onde estava no motivo para onde o procedimento a coloca.", facts: s => { const a = M.motiveAt(s, false); return [['procedure', a.x.name], ["o que muda", a.x.what], ['notes', a.x.ns.map(x => T.show(x.n)).join(' ')]]; } },
  mseq: { text: "Uma sequência melódica: o segmento, depois o mesmo um grau abaixo, depois de novo.", facts: s => { const a = M.seqAt(s); return [['statement', a.k < M.SEQ.length ? `${a.k + 1} of ${M.SEQ.length}` : 'cadence'], ['interval', "um grau abaixo a cada vez"]]; } },
  statements: { text: "Três enunciados de um segmento, cada um um grau diatônico mais baixo.", facts: () => M.SEQ.map((s, k) => [`statement ${k + 1}`, M.voice(s).map(e => sh(e.notes[0])).join(' ')]) },
  hseq: { text: "A sequência de quintas descendentes: o par I–IV e suas transposições um grau abaixo.", facts: s => { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return [['chord', M.HSEQ_RN[k]], ['root', sh(M.rootOf(M.HSEQ[k]))], ['pair', `${Math.floor(k / 2) + 1} de 4`]]; } },
  roots: { text: "As fundamentais descem uma quinta e sobem uma quarta alternadamente, de modo que a fundamental de cada acorde está uma quinta acima da do seguinte.", facts: () => [['roots', M.HSEQ.map(c => sh(M.rootOf(c))).join(' ')]] },
};
