// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords, numerals and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, sh } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ch = (ns, d = 'w') => `[${ns.join(' ')}]${d}`;
const names = ns => ns.map(n => sh(n)).join(' ');
// a Roman numeral for reading: 'V65' → V⁶₅, 'viio7' → vii°⁷
export const rn = num => { const m = /^(.*?)(7|65|43|42|64|6)?$/.exec(num), base = m[1].replace(/o/g, '°'), f = T.figParts(m[2] ?? '');
  return base + (f.length === 2 ? `<sup>${f[0]}</sup><sub>${f[1]}</sub>` : f.length ? `<sup>${f[0]}</sup>` : ''); };
const QN = T.QUALITY_NAMES;
const fig = f => f.join('/');

// the examples the pages play
const G7 = M.STACK, CTRI = T.chord('C4', 'M');
const INV = M.positions(M.INV_TRIAD), INV_NUM = ['i', 'i6', 'i64'];             // E minor as i in E minor
const SEVPOS = M.sevPos;
const DIM43 = { bass: 'F3', q: 'ø7', inv: 2 };                                // spell: a half-diminished 4/3 chord over F
const DIM43_ROOT = T.transpose(DIM43.bass, '-d5'), DIM43_NOTES = T.chord(DIM43_ROOT, DIM43.q);   // F is the fifth: root a d5 below
const DIM43_NUM = T.analyze('C', [DIM43.bass, ...DIM43_NOTES.filter(n => T.name(n) !== T.name(DIM43.bass)).map(n => T.transpose(n, 'P8'))]);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Tríades e acordes de sétima", sub: "qualidades de acordes, numerais romanos, inversões e baixo cifrado",
    body: `
      <p class="lede">Um acorde é formado por três ou mais alturas soando juntas. Na música estudada neste curso, os acordes são construídos empilhando terças, e quatro símbolos nomeiam qualquer um deles: sua fundamental, sua qualidade, seu grau na tonalidade e qual nota está no baixo.</p>
      <p>A figura toca quatro acordes em Dó maior. Cada um é uma pilha na pauta (cada nota em uma linha ou espaço acima da anterior) e um conjunto de teclas no teclado, com a fundamental em vermelho.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${ch(M.OPEN[0].notes, 'h')} ${ch(M.OPEN[1].notes, 'h')} | ${ch(M.OPEN[2].notes, 'h')} ${ch(M.OPEN[3].notes, 'h')} | ${ch(M.OPEN[0].notes)}`, under: [...M.OPEN_PROG, 'I'], play: true, bpm: 72, label: "I, vi, IV, V7 e I em Dó maior, como semibreves e mínimas empilhadas com numerais romanos" })}
      <p>Este capítulo nomeia os acordes de três maneiras. A <b>qualidade</b> (maior, menor, diminuta, aumentada; cinco tipos de acorde de sétima) descreve os intervalos da pilha. Um <b>numeral romano</b> indica o grau da escala da fundamental e, pela maiúscula ou minúscula e pelos símbolos, a qualidade. As <b>cifras em algarismos arábicos</b>, da abreviatura barroca chamada baixo cifrado, mostram qual membro do acorde está no baixo.</p>
      <p>O exame pede as três, em notação e de ouvido: cerca de metade de suas questões de múltipla escolha é ouvida, e as questões de ditado harmônico e de baixo cifrado são respondidas em numerais romanos e cifras.</p>`,
    cam: { target: [ST.open + 0.2, 1.4, 0], az: -4, el: 18, dist: 56 }, lit: 'progression', look: {}, scene: 'open',
    fig: "Quatro acordes, empilhados em terças",
  },
  {
    kicker: '3.1', title: "O que é um acorde", sub: "terças empilhadas; fundamental, terça, quinta e sétima",
    body: `
      <p class="lede">Um <b>acorde</b> é formado por três ou mais alturas soando juntas. O termo também abrange alturas ouvidas uma após a outra que o ouvido agrupa como uma só, na maioria das vezes um <b>arpejo</b> (um acorde tocado nota por nota).</p>
      <p>A música ocidental usa dois tipos básicos, ambos construídos com <b>terças empilhadas</b>: notas em linhas adjacentes, ou espaços adjacentes, da pauta.</p>
      <ul>
        <li>Uma <b>tríade</b> tem três alturas distintas: uma terça e outra terça.</li>
        <li>Um <b>acorde de sétima</b> tem quatro: mais uma terça no topo.</li>
      </ul>
      <p>Empilhado assim, cada <b>membro do acorde</b> tem um nome. A nota mais grave, sobre a qual o acorde é construído, é a <b>fundamental</b>; acima dela vêm a <b>terça</b>, a <b>quinta</b> e, em um acorde de sétima, a <b>sétima</b>, nomeadas por seus intervalos acima da fundamental. Na figura, ${names(G7)} se constroem a partir de ${sh(G7[0])}: ${M.STACK_IVL.slice(1).map((iv, i) => `o ${M.ROLES[i + 1]} ${sh(G7[i + 1])} é uma ${iv.long} acima dela`).join(', ')}.</p>
      ${score({ clef: 'treble', notes: `${CTRI.map(n => n + 'q').join(' ')} ${ch(CTRI, 'h')} | ${G7.map(n => n + 'q').join(' ')} ${ch(G7)}`, under: ['root', 'third', 'fifth', 'triad', 'root', 'third', 'fifth', 'seventh', "acorde de sétima"], play: true, bpm: 88, label: "Uma tríade de Dó maior e um acorde de Sol com sétima, cada um arpejado e depois soado em conjunto" })}
      <p>Os nomes dos membros permanecem com as notas, não importa como o acorde seja distribuído ou rearranjado: ${sh(G7[0])} é a fundamental deste acorde em qualquer oitava e em qualquer voz. Uma nota dobrada (a mesma letra duas vezes) não acrescenta um membro.</p>`,
    cam: { target: [ST.stack + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'members', look: {}, scene: 'stack',
    fig: "Fundamental, terça, quinta, sétima",
  },
  {
    kicker: '3.1', title: "Qualidades das tríades", sub: "maior, menor, diminuta, aumentada",
    body: `
      <p class="lede">As duas terças de uma tríade podem ser maiores (quatro semitons) ou menores (três). As quatro combinações são as quatro <b>qualidades</b> de tríade, e cada uma tem seu próprio som.</p>
      ${tbl(['quality', 'symbol', "terça inferior", "terça superior", 'fifth', "sobre C"], M.TRIADS.map(t => [t.name, { M: 'M', m: 'm', d: "d ou °", A: "A ou +" }[t.q], t.thirds[0].name, t.thirds[1].name, t.fifth.name, names(t.notes)]))}
      <p>As tríades maior e menor compartilham uma quinta justa e diferem na terça: a maior tem a terça maior embaixo, a menor a terça menor. A tríade diminuta empilha duas terças menores, então sua quinta é diminuta; a tríade aumentada empilha duas terças maiores, então sua quinta é aumentada. A figura mantém a fundamental em C e muda apenas as terças, que crescem e encolhem como blocos ao lado da pauta.</p>
      ${score({ clef: 'treble', notes: M.TRIADS.map(t => ch(t.notes, 'h')).join(' '), under: M.TRIADS.map(t => t.name), play: true, bpm: 60, label: "Tríades maior, menor, diminuta e aumentada sobre C" })}
      <p>De ouvido: a maior soa brilhante e estável; a menor, mais escura mas ainda estável; a diminuta, tensa, por causa da quinta dissonante; a aumentada, instável, como se pudesse seguir em várias direções.</p>
      <p>As cifras nomeiam uma tríade pela letra de sua fundamental e uma abreviatura de sua qualidade: ${M.TRIADS.map(t => `<b>${M.leadSym('C', t.q)}</b> (C ${t.name})`).join(', ')}. Uma tríade diminuta também se escreve C°, e uma aumentada Caug.</p>
      ${listen(M.TRIADS.map(t => ch(t.notes, 'h')).reverse().join(' '), { bpm: 60, text: "Os mesmos quatro, em ordem inversa" })}`,
    cam: { target: [ST.quality - 1.0, 1.2, 0], az: -4, el: 16, dist: 50 }, lit: 'thirds', look: {}, scene: 'quality',
    fig: "Duas terças, quatro qualidades",
  },
  {
    kicker: '3.2', title: "Tríades diatônicas em tonalidade maior", sub: "uma tríade em cada grau da escala; numerais romanos",
    body: `
      <p class="lede">Uma tríade construída sobre cada grau da escala de uma tonalidade, usando apenas as notas da tonalidade, é uma tríade <b>diatônica</b>. Uma tonalidade tem sete delas, e um <b>numeral romano</b> nomeia cada uma pelo grau de sua fundamental.</p>
      <p>A caixa mostra a qualidade: <b>maiúscula</b> para uma tríade maior, <b>minúscula</b> para a menor; um numeral minúsculo com ° é diminuto, um maiúsculo com + é aumentado. Em toda tonalidade maior o padrão é o mesmo:</p>
      ${tbl(['degree', ...M.MAJOR.map(c => deg(c.d))], [['triad', ...M.MAJOR.map(c => rn(c.num))], ['quality', ...M.MAJOR.map(c => c.q)], ["em Ré maior", ...M.MAJOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MAJ_KEY, notes: M.MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MAJOR.map(c => c.num), play: true, bpm: 80, label: "As sete tríades diatônicas de D maior com seus numerais romanos" })}
      <p>Três maiores (I, IV, V), três menores (ii, iii, vi), uma diminuta (vii°). As qualidades vêm de onde caem os semitons da escala, não da tonalidade: Dó maior tem o mesmo padrão só nas teclas brancas.</p>
      <p>Os acordes também recebem o nome do grau da escala de sua fundamental: a tríade de <b>tônica</b> (I), <b>supertônica</b> (ii), <b>mediante</b> (iii), <b>subdominante</b> (IV), <b>dominante</b> (V), <b>submediante</b> (vi) e <b>sensível</b> (vii°).</p>`,
    cam: { target: [ST.major - 0.2, 1.6, 0], az: -3, el: 16, dist: 62 }, lit: 'majorTriads', look: {}, scene: 'major',
    fig: "As tríades de D maior",
  },
  {
    kicker: '3.2', title: "Tríades diatônicas em tonalidade menor", sub: "a sensível elevada torna V maior e vii° diminuto",
    body: `
      <p class="lede">As tonalidades menores usam mais de uma forma da escala. Os acordes sobre ${deg(5)} e ${deg(7)} normalmente recebem a <b>sensível elevada</b> do menor harmônico; os demais vêm do menor natural.</p>
      ${tbl(['degree', ...M.MINOR.map(c => deg(c.d))], [['triad', ...M.MINOR.map(c => rn(c.num))], ['quality', ...M.MINOR.map(c => c.q)], ["em D menor", ...M.MINOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MIN_KEY, notes: M.MINOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MINOR.map(c => c.num), play: true, bpm: 80, label: "As sete tríades diatônicas de D menor, com C sustenido em V e vii diminuto" })}
      <p>Em D menor a sensível é ${sh(M.LT_MINOR)}, escrita como acidente por não estar na armadura de clave. Ela torna a dominante <b>maior</b> (${names(T.roman(M.MIN_KEY, 'V').notes)}), de modo que puxa para a tônica como V em tonalidade maior, e a tríade sobre ${deg(7)} <b>diminuta</b> (${names(T.roman(M.MIN_KEY, 'viio').notes)}), a tríade de sensível.</p>
      <p>Sem a nota elevada, o menor natural dá um <b>v</b> menor (${names(M.NATURAL_V.notes)}) e um <b>VII</b> maior sobre a subtônica ${sh(M.SUBTONIC)} (${names(M.NATURAL_VII.notes)}). Ambos ocorrem, mas com menos frequência: um v menor não tem sensível, e VII geralmente leva a III.</p>
      ${listen(`${ch(M.NATURAL_V.notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'V').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')}`, { bpm: 72, text: "v–i, depois V–i" })}
      <p>A mediante permanece maior (III) porque normalmente usa o ${deg(7)} natural; com o elevado seria aumentada (${names(M.III_AUG)}), o que é raro. Assim, em tonalidade menor: i, ii°, III, iv, V, VI, vii°.</p>`,
    cam: { target: [ST.minor - 0.2, 1.8, 0], az: -3, el: 16, dist: 62 }, lit: 'minorTriads', look: {}, scene: 'minor',
    fig: "As tríades de D menor",
  },
  {
    kicker: '3.3', title: "Inversões", sub: "estado fundamental, primeira inversão, segunda inversão",
    body: `
      <p class="lede">As notas de um acorde podem ser arranjadas em qualquer ordem e espaçamento. O que importa é o <b>baixo</b>, a nota mais grave: ele decide a <b>posição</b> do acorde.</p>
      <ul>
        <li><b>Estado fundamental</b>: a fundamental está no baixo.</li>
        <li><b>Primeira inversão</b>: a terça está no baixo.</li>
        <li><b>Segunda inversão</b>: a quinta está no baixo.</li>
      </ul>
      <p>A figura inverte uma tríade de E menor movendo sua nota mais grave uma oitava acima: ${INV.map((p, i) => `${p.slice().sort((a, b) => T.midi(a) - T.midi(b)).map(sh).join('–')} (${M.INV_NAMES[i]})`).join(', then ')}. O acorde é o mesmo, E menor, todas as vezes; só o baixo muda.</p>
      ${score({ clef: 'treble', notes: INV.map(p => ch(p, 'h')).join(' '), under: INV_NUM, play: true, bpm: 72, label: "Uma tríade de E menor em estado fundamental, primeira inversão e segunda inversão" })}
      <p>Só o baixo conta. As notas superiores podem estar em qualquer ordem ou oitava, e o acorde mantém sua posição:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B4', 'E5'], 'h')} ${ch(['E4', 'B4', 'G5'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "G2h G3h" }] }], under: ['i6', 'i6'], play: true, bpm: 72, label: "E menor com G no baixo, distribuído de duas maneiras: ambos em primeira inversão" })}
      <p>As inversões soam mais leves que o estado fundamental, e a segunda inversão é a menos estável de todas. Para encontrar a posição, soletre o acorde em terças para achar sua fundamental e depois pergunte qual membro é o mais grave.</p>`,
    cam: { target: [ST.inversion + 0.4, 1.6, 0], az: -4, el: 18, dist: 46 }, lit: 'inv', look: {}, scene: 'inversion',
    fig: "Uma tríade, três baixos",
  },
  {
    kicker: '3.3', title: "Baixo cifrado", sub: "Algarismos arábicos: intervalos acima do baixo",
    body: `
      <p class="lede">Os compositores barrocos escreviam apenas uma linha de baixo com números embaixo, e o tecladista preenchia os acordes. Esses números, as <b>cifras</b>, são intervalos acima do baixo, e ainda os usamos para indicar inversões.</p>
      <p>Cada cifra conta o intervalo do baixo até um membro do acorde, pelas letras. As oitavas não importam: uma décima conta como 3, uma décima segunda como 5 (qualquer equivalente de oitava serve). Na figura, três notas, ${names(M.FIG_UP)}, ficam paradas enquanto o baixo se move, e seus intervalos acima dele se tornam as cifras:</p>
      ${tbl(['bass', ...M.FIG_UP.map(n => `até ${sh(n)}`), 'figure', 'position'], M.FIGS.map((f, i) => [sh(f.bass), ...f.each.map(e => `${e.iv.name} → ${e.fig}`), fig(f.figs), M.INV_NAMES[i]]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FIG_BASS.map(() => ch(M.FIG_UP, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.FIG_BASS.map(b => b + 'h').join(' ') }] }], under: M.FIGS.map(f => fig(f.figs)), play: true, bpm: 66, label: "D, G e B acima de um baixo em G, depois B, depois D: cifras 5/3, 6/3 e 6/4" })}
      <p>As cifras completas são abreviadas ao essencial, escritas depois do numeral romano:</p>
      ${tbl(['position', "cifra completa", 'written', "G maior em G"], [["estado fundamental", '5/3', 'none', rn('I')], ["primeira inversão", '6/3', '6', rn('I6')], ["segunda inversão", '6/4', '6/4', rn('I64')]])}
      <p>Assim, um numeral carrega tudo: V<sup>6</sup> em C é a tríade de G maior (V) com sua terça, B, no baixo. Numerais e cifras juntos nomeiam o grau da fundamental, a qualidade e a nota do baixo.</p>`,
    cam: { target: [ST.figures - 1.0, 0.8, 0], az: -3, el: 8, dist: 40 }, lit: 'figs', look: {}, scene: 'figures',
    fig: "Intervalos acima do baixo",
  },
  {
    kicker: '3.3', title: "Realizando um baixo cifrado", sub: "acidentes nas cifras; símbolos de cifra",
    body: `
      <p class="lede"><b>Realizar</b> um baixo cifrado é construir cada acorde que ele implica: ler as cifras como intervalos acima de cada nota do baixo, soletrados na tonalidade, e dar ao acorde um numeral romano.</p>
      <p>Dois sinais alteram uma nota em relação à armadura de clave:</p>
      <ul>
        <li>Uma cifra com <b>barra</b> ou <b>sinal de mais</b> (6+) eleva essa nota em um semitom.</li>
        <li>Um <b>acidente sozinho</b>, sem número, aplica-se à <b>terça</b> acima do baixo: ♯ sob A significa C♯.</li>
      </ul>
      <p>A figura realiza esta linha de baixo em D menor (um bemol), acorde por acorde:</p>
      ${score({ clef: 'bass', key: M.REAL_KEY, notes: M.REAL.map(c => c.bass + 'h').join(' '), under: M.REAL.map(c => c.fig === '' ? '' : c.fig), play: true, bpm: 80, label: "Um baixo cifrado em D menor: D, E com 6 elevado, F com 6, G, A com sustenido, D" })}
      ${tbl(['bass', 'figure', 'means', 'chord', 'numeral'], M.REAL.map(c => [sh(c.bass), c.fig || "nenhuma (5/3)", c.fig === '6+' ? "uma 3.ª e uma 6.ª elevada" : c.fig === '♯' ? "uma 3.ª elevada e uma 5.ª" : c.fig === '6' ? "uma 3.ª e uma 6.ª" : "uma 3.ª e uma 5.ª", names(c.pcs.map(n => n + '4')), rn(c.num)]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.REAL.map(c => ch(c.up, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.REAL.map(c => c.bass + 'h').join(' ') }] }], key: M.REAL_KEY, under: M.REAL.map(c => c.num), over: M.REAL.map(c => c.sym), play: true, bpm: 80, label: "A realização em D menor: i, vii diminuto 6, i6, iv, V, i, com símbolos de cifra acima" })}
      <p>As notas elevadas são a sensível, ${sh(M.LT_MINOR)}: as cifras fornecem o que o menor harmônico precisa e a armadura não tem.</p>
      <p>Os <b>símbolos de cifra</b>, impressos acima da melodia na música popular e no jazz, nomeiam um acorde pela letra de sua fundamental e sua qualidade, sem referência à tonalidade: Dm é D menor, A é A maior. Uma barra acrescenta o baixo quando ele não é a fundamental: Dm/F é uma tríade de D menor sobre F, o mesmo acorde que i<sup>6</sup> em D menor.</p>`,
    cam: { target: [ST.realize + 0.2, 0.8, 0], az: -2, el: 6, dist: 60 }, lit: 'realization', look: {}, scene: 'realize',
    fig: "Um baixo cifrado, realizado",
  },
  {
    kicker: '3.4', title: "Qualidades dos acordes de sétima", sub: "sétimas maior, de dominante, menor, meio-diminuta e diminuta",
    body: `
      <p class="lede">Um acorde de sétima é uma tríade com mais uma terça no topo, uma sétima acima da fundamental. Sua qualidade depende de ambas: a qualidade da tríade e o tamanho da sétima.</p>
      ${tbl(['name', 'symbol', 'triad', 'seventh', "sobre E"], M.SEVENTHS.map(c => [c.name, `${M.SEV_ABBR[c.q]}`, QN[c.triad], c.seventh.name, names(c.notes)]))}
      <p>Os nomes de duas letras são lidos da mesma forma: a primeira letra é a tríade, a segunda a sétima. <b>Maior-maior</b> (MM7, ou M7): uma tríade maior e uma sétima maior. <b>Maior-menor</b> (Mm7): uma tríade maior e uma sétima menor, chamada <b>sétima de dominante</b> quando construída sobre ${deg(5)} e atuando como dominante. <b>Menor-menor</b> (mm7, ou m7). <b>Meio-diminuta</b> (ø7, diminuta-menor): uma tríade diminuta com uma sétima menor. <b>Diminuta</b> (°7, diminuta-diminuta): uma tríade diminuta com uma sétima diminuta, três terças menores empilhadas.</p>
      ${score({ clef: 'treble', notes: M.SEVENTHS.map(c => ch(c.notes, 'h')).join(' '), under: M.SEVENTHS.map(c => M.SEV_ABBR[c.q]), play: true, bpm: 60, label: "As cinco qualidades de acorde de sétima sobre E" })}
      <p>De ouvido, ouça primeiro a sétima: uma sétima maior é uma dissonância aguda e próxima, um semitom abaixo da oitava; uma sétima menor é mais suave. Depois ouça a tríade por baixo. A sétima diminuta, formada por terças menores iguais, é a mais tensa e simétrica de todas.</p>`,
    cam: { target: [ST.sevenths - 1.0, 1.0, 0], az: -4, el: 16, dist: 52 }, lit: 'thirds7', look: {}, scene: 'sevenths',
    fig: "Três terças, cinco qualidades",
  },
  {
    kicker: '3.4', title: "Acordes de sétima diatônicos", sub: "a sétima de dominante; a sétima como dissonância",
    body: `
      <p class="lede">Um acorde de sétima em cada grau da escala dá os acordes de sétima diatônicos da tonalidade. Eles são nomeados como as tríades, com um 7 depois do numeral.</p>
      ${tbl(['', ...[1, 2, 3, 4, 5, 6, 7].map(deg)], [['major', ...M.SEV_MAJOR.map(c => rn(c.num))], ['quality', ...M.SEV_MAJOR.map(c => M.SEV_ABBR[c.q])], ['minor', ...M.SEV_MINOR.map(c => rn(c.num))], ['quality', ...M.SEV_MINOR.map(c => M.SEV_ABBR[c.q])]])}
      ${score({ clef: 'treble', notes: M.SEV_MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.SEV_MAJOR.map(c => c.num), play: true, bpm: 72, label: "Os acordes de sétima diatônicos de C maior" })}
      <p>Tanto em tonalidade maior quanto em menor (com a sensível elevada), o acorde sobre ${deg(5)} é uma sétima maior-menor: a <b>sétima de dominante</b>, V<sup>7</sup>. A sétima de sensível é meio-diminuta em tonalidade maior (vii<sup>ø7</sup>) e diminuta em tonalidade menor (vii<sup>°7</sup>). A sétima de supertônica é menor em tonalidade maior (ii<sup>7</sup>) e meio-diminuta em tonalidade menor (ii<sup>ø7</sup>).</p>
      <p>Uma sétima acima da fundamental é uma dissonância, de modo que a sétima do acorde é uma <b>dissonância do acorde</b>: um membro com uma atração natural para <b>resolver</b>, normalmente descendo por grau conjunto. Em V<sup>7</sup>–I em C (a figura), a sétima ${sh(M.RES_SEVENTH)} desce para ${sh(T.transpose(M.RES_SEVENTH, '-m2'))} enquanto a sensível ${sh(M.RES_LT)} sobe para C.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(M.RES_FROM.up, 'h')} ${ch(M.RES_TO.up, 'h')}` }] }, { clef: 'bass', voices: [{ notes: `${M.RES_FROM.bass}h ${M.RES_TO.bass}h` }] }], under: ['V7', 'I'], play: true, bpm: 60, label: "V7 para I em C maior: F desce para E, B sobe para C" })}`,
    cam: { target: [ST.resolve - 1.0, 0.6, 0], az: -3, el: 8, dist: 38 }, lit: 'chordal7', look: {}, scene: 'resolve',
    fig: "A sétima desce",
  },
  {
    kicker: '3.5', title: "Inversões e cifras de acordes de sétima", sub: '7, 6/5, 4/3, 4/2',
    body: `
      <p class="lede">Com quatro membros, um acorde de sétima tem uma posição a mais que uma tríade: uma <b>terceira inversão</b>, com a sétima no baixo.</p>
      ${tbl(['bass', 'position', "cifra completa", 'written', "G7 em C"], SEVPOS.map((p, i) => [M.ROLES[i], M.INV_NAMES[i], ['7/5/3', '6/5/3', '6/4/3', '6/4/2'][i], T.figParts(T.SEVENTH_FIGS[i]).join('/'), rn(M.SEV_INV_NUMS[i])]))}
      <p>As cifras escritas mantêm os intervalos que localizam a fundamental e a sétima. Na primeira inversão, a sétima é uma <b>5</b> acima do baixo e a fundamental uma <b>6</b>; na segunda, a sétima é uma <b>3</b> e a fundamental uma <b>4</b>; na terceira, a fundamental é uma <b>2</b> acima do baixo (a própria sétima) e a terça uma <b>4</b>.</p>
      ${score({ clef: 'bass', notes: SEVPOS.map(p => ch(p, 'h')).join(' '), under: M.SEV_INV_NUMS, play: true, bpm: 66, label: "G7 em estado fundamental, primeira, segunda e terceira inversão na pauta de baixo" })}
      <p>A figura gira G7 por suas quatro posições, com o baixo em vermelho. Repare na segunda (F contra G) que aparece em toda inversão: uma sétima, virada de cabeça para baixo, é uma segunda.</p>
      <p>Como sua sétima deve descer, V<sup>4</sup><sub>2</sub> (sétima no baixo) resolve em I<sup>6</sup>, com o baixo descendo até a terça da tríade de tônica:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'G4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F2h E2h" }] }], under: ['V42', 'I6'], play: true, bpm: 60, label: "V4/2 resolvendo em I6 em C: F no baixo desce para E" })}`,
    cam: { target: [ST.seventhinv + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'sevInv', look: {}, scene: 'seventhinv',
    fig: "G7, quatro baixos",
  },
  {
    kicker: '3.5', title: "Nomeando qualquer acorde", sub: "fundamental, qualidade, grau da escala e baixo, no papel e de ouvido",
    body: `
      <p class="lede">Cada rótulo deste capítulo responde às mesmas perguntas: qual é a fundamental, qual é a qualidade, em que grau da tonalidade está a fundamental e qual membro está no baixo?</p>
      <p>Das notas ao rótulo:</p>
      <ol>
        <li>Reorganize as notas em terças empilhadas (letras separadas por uma linha ou espaço). A base da pilha é a <b>fundamental</b>.</li>
        <li>Meça as terças (e a sétima) para obter a <b>qualidade</b>.</li>
        <li>Encontre o grau da fundamental na tonalidade para o <b>numeral romano</b>, em maiúscula ou minúscula conforme a qualidade.</li>
        <li>Veja qual membro é o mais grave para a <b>cifra</b>.</li>
      </ol>
      <p>Do rótulo às notas, trabalhe no sentido inverso. Uma sétima meio-diminuta na posição 4/3 sobre ${sh(DIM43.bass)}: em 4/3 o baixo é a quinta, então a fundamental está uma quinta diminuta abaixo, ${sh(DIM43_ROOT)}. Empilhe ${names(DIM43_NOTES)} e ponha ${sh(DIM43.bass)} na base: em C maior isto é ${rn(DIM43_NUM)}.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'A4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F3h E3h" }] }], under: [DIM43_NUM, 'I6'], play: true, bpm: 60, label: "vii meio-diminuto 4/3 em C, sobre F, movendo-se para I6" })}
      <p>De ouvido, o baixo é a linha a seguir: cante a nota mais grave de cada acorde e decida se é a fundamental. Depois a qualidade: maior ou menor, com ou sem sétima. Em uma progressão, o contexto estreita as opções: em tonalidade maior, uma tríade maior é I, IV ou V.</p>
      ${listen(`${ch(['C3', 'E4', 'G4', 'C5'], 'h')} ${ch(['F3', 'A4', 'C5', 'D5'], 'h')} ${ch(['G3', 'B3', 'D4', 'F4'], 'h')} ${ch(['C3', 'C4', 'E4', 'G4'], 'h')}`, { bpm: 60, text: "Tocar: I, ii⁶₅, V⁷, I em C" })}`,
    cam: { target: [ST.seventhinv + 0.4, 0.2, 0.6], az: 8, el: 26, dist: 42 }, lit: 'keysSI', look: {}, scene: 'seventhinv',
    fig: "Fundamental, qualidade, baixo",
  },
];

export const PLATES = {
  progression: { text: "Quatro acordes de C maior, cada um escrito como uma pilha de terças. Estado fundamental: a fundamental é a nota mais grave, então o nome de cada acorde fica na base da pilha.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['chord', rn(c.num)], ['notes', names(c.notes)], ['quality', QN[c.quality]]]; } },
  keys0: { text: "O acorde soando, pressionado: sua fundamental em vermelho. Terças empilhadas pulam uma letra de tecla a cada vez: C, E, G deixa de fora D e F.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['keys', names(c.notes)]]; } },
  members: { text: "Os membros de um acorde, empilhados em terças a partir da fundamental. Cada um é nomeado por seu intervalo acima da fundamental, em qualquer oitava ou voz.", facts: () => M.STACK.map((n, i) => [M.ROLES[i], `${sh(n)}${i ? ` (${M.STACK_IVL[i].name})` : ''}`]) },
  keysStack: { text: "No teclado, uma pilha de terças usa uma letra sim, outra não: G, B, D, F pulam A, C e E.", facts: () => [['letters', M.STACK.map(n => T.name(n)).join(' ')]] },
  triad: { text: "Uma fundamental, C; só a terça e a quinta se movem. Cada qualidade é um par diferente de terças.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['quality', c.name], ['notes', names(c.notes)], ["cifra", M.leadSym('C', c.q)]]; } },
  thirds: { text: "As duas terças da tríade como blocos, com alturas iguais aos semitons de cada uma: uma terça maior tem 4, uma terça menor 3. Juntas formam a quinta: 7 semitons para uma quinta justa, 6 diminuta, 8 aumentada.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [["terça inferior", `${c.thirds[0].name} (${c.thirds[0].semis})`], ["terça superior", `${c.thirds[1].name} (${c.thirds[1].semis})`], ['fifth', `${c.fifth.name} (${c.fifth.semis})`]]; } },
  keysQ: { text: "Uma tríade maior e uma menor diferem em uma tecla: a terça, a um semitom de distância.", facts: s => [['keys', names(M.TRIADS[M.qualityAt(s).k].notes)]] },
  majorTriads: { text: "As sete tríades de D maior, nos graus 1 a 7, todas as notas da tonalidade. Numerais maiúsculos são maiores, minúsculos menores, ° diminutos.", facts: s => { const c = M.MAJOR[M.diatAt(s, 'major').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MAJOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMaj: { text: "As tríades de D maior no teclado: F♯ e C♯ vêm da armadura de clave.", facts: s => [['keys', names(M.MAJOR[M.diatAt(s, 'major').k].notes)]] },
  minorTriads: { text: "As sete tríades de D menor. V e vii° recebem a sensível elevada, C♯ (azul), do menor harmônico; as demais usam o menor natural.", facts: s => { const c = M.MINOR[M.diatAt(s, 'minor').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MINOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMin: { text: "D menor: B♭ da armadura, C♯ acrescentado como acidente em V e vii°.", facts: s => [['keys', names(M.MINOR[M.diatAt(s, 'minor').k].notes)]] },
  inv: { text: "A mesma tríade de E menor em três posições. O membro no baixo, em vermelho, nomeia a posição.", facts: s => { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (a ${M.ROLES[a.k]})`], ['figure', ['5/3', '6', '6/4'][a.k]]]; } },
  keysInv: { text: "O baixo, a tecla mais grave pressionada, em vermelho; o resto do acorde em azul.", facts: s => [['keys', names(M.inversionAt(s, 'inversion', M.INV_TRIAD).now)]] },
  upper: { text: "Três notas de uma tríade de G maior que ficam onde estão enquanto o baixo muda sob elas.", facts: () => [['notes', names(M.FIG_UP)]] },
  fbass: { text: "O baixo assume cada membro da tríade de G maior em sequência: fundamental, terça, quinta.", facts: s => { const k = M.figAt(s).k; return [['bass', sh(M.FIG_BASS[k])], ['member', M.ROLES[k]]]; } },
  figs: { text: "Cada nota superior medida a partir do baixo, pelas letras; as oitavas são descartadas, então uma décima é um 3 e uma décima segunda um 5. A figura lista o que sobra.", facts: s => { const f = M.FIGS[M.figAt(s).k]; return [...f.each.map(e => [`${sh(f.bass)} até ${sh(e.n)}`, `${e.iv.long} → ${e.fig}`]), ['figure', fig(f.figs)]]; } },
  fbline: { text: "O dado: uma linha de baixo em D menor com cifras embaixo. Nenhuma cifra significa acorde 5/3; 6+ eleva a sexta; ♯ sozinho eleva a terça.", facts: () => M.REAL.map(c => [sh(c.bass), c.fig || '(5/3)']) },
  realization: { text: "Cada acorde construído a partir de seu baixo e sua cifra, em três vozes superiores. As notas elevadas (azul) são a sensível, C♯.", facts: s => { const c = M.REAL[M.realAt(s).k]; return [["baixo, cifra", `${sh(c.bass)}, ${c.fig || '5/3'}`], ['chord', names(c.pcs.map(n => n + '4'))], ['numeral', rn(c.num)], ["cifra", c.sym]]; } },
  seventh: { text: "Um acorde de sétima sobre E: uma tríade e uma sétima acima da fundamental. Cinco qualidades, uma fundamental.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['quality', `${c.name} (${M.SEV_ABBR[c.q]})`], ['notes', names(c.notes)], ['triad', QN[c.triad]], ['seventh', c.seventh.long]]; } },
  thirds7: { text: "As três terças do acorde como blocos: maior em vermelho (4 semitons), menor em azul (3). A haste ao lado é a sétima, com 11, 10 ou 9 semitons.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['thirds', c.thirds.map(t => t.name).join(' + ')], ['seventh', `${c.seventh.name} (${c.seventh.semis} semitons)`]]; } },
  keysS: { text: "As cinco qualidades nas teclas: as notas superiores descem um semitom de cada vez.", facts: s => [['keys', names(M.SEVENTHS[M.seventhAt(s).k].notes)]] },
  v7: { text: "V7 para I em C maior. A sétima (vermelho) desce um grau, a sensível (azul) sobe para a tônica, o baixo salta de G para C.", facts: () => [['V7', names([M.RES_FROM.bass, ...M.RES_FROM.up])], ['I', names([M.RES_TO.bass, ...M.RES_TO.up])]] },
  chordal7: { text: "Uma sétima do acorde é uma dissonância que pertence ao acorde. Espera-se que ela resolva, quase sempre descendo por grau conjunto.", facts: () => [["sétima de V7", sh(M.RES_SEVENTH)], ["resolve em", sh(T.transpose(M.RES_SEVENTH, '-m2'))], ["intervalo acima de G", T.interval(M.RES_FROM.bass, M.RES_SEVENTH).long]] },
  sevInv: { text: "G7 em suas quatro posições. Cada inversão leva a nota mais grave uma oitava acima; o baixo (vermelho) nomeia a posição e a cifra.", facts: s => { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (a ${M.ROLES[a.k]})`], ['numeral', rn(M.SEV_INV_NUMS[a.k])]]; } },
  keysSI: { text: "A tecla do baixo em vermelho: G, B, D e depois F, a sétima do acorde, para V⁴₂.", facts: s => [['keys', names(M.inversionAt(s, 'seventhinv', M.SEV_INV).now)]] },
};
