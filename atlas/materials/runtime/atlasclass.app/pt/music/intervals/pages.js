// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals, keys and rhythms come from model.js (and ../theory.js); every score is drawn by ../score.js
// and plays. Melodies are our own unless named.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const degs = ns => ns.map(deg).join(', ');
const q = (ns, d = 'q') => ns.map(n => n + d).join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
const ws = ns => M.steps(ns).map(x => x === 1 ? 'H' : x === 2 ? 'W' : 'W+H');
const nat = T.scale(M.MINOR_TONIC, 'natural'), harm = T.scale(M.MINOR_TONIC, 'harmonic'), mel = T.scale(M.MINOR_TONIC, 'melodic');
const dMaj = T.scale('D4', 'major');
const lowered = dMaj.map((n, i) => n !== nat[i] ? i + 1 : 0).filter(Boolean);       // 3, 6, 7
const IV = M.IVL_SHOW;
const ivRow = v => [`${sh(M.IVL_LOW)}–${sh(v.hi)}`, `<b>${v.iv}</b>`, M.longIv(v.iv), `${M.letters(M.IVL_LOW, v.hi)}`, `${M.halfSteps(M.IVL_LOW, v.hi)}`];
const cl = M.TRANSPOSERS[0];

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Fundamentos da música II", sub: "tonalidades menores, intervalos, melodia, timbre, textura e recursos rítmicos",
    body: `
      <p class="lede">O capítulo 1 construiu escalas maiores a partir de tons e semitons. Este capítulo acrescenta o modo menor, mede com exatidão a distância entre quaisquer duas alturas e depois escuta como a música é feita: suas melodias, seus instrumentos, suas camadas e os ritmos que puxam contra o compasso.</p>
      <p>A figura toca uma melodia curta em D menor. Cada passagem de uma nota para a seguinte é um <b>intervalo</b>, nomeado por seu tamanho e sua qualidade: ${M.OPEN_IV.slice(0, 3).map(iv => `${iv} (${M.longIv(iv)})`).join(', ')} e assim por diante.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, time: '4/4', notes: `${q(M.OPEN_MEL.slice(0, 4))} | ${q(M.OPEN_MEL.slice(4, 8))} | ${M.OPEN_MEL[8]}h ${M.OPEN_MEL[9]}h`, over: ['', ...M.OPEN_IV], play: true, bpm: 96, label: "Uma melodia em D menor com o intervalo entre cada par de notas escrito acima" })}
      <p>O capítulo cobre escalas e tonalidades menores, como as tonalidades se relacionam, outras escalas, intervalos e suas inversões, instrumentos transpositores, timbre, melodia, textura e recursos rítmicos como síncope e hemíola. O exame pede que você ouça tudo isso, além de lê-lo, então todo exemplo toca.</p>`,
    cam: { target: [ST.open + 0.4, 2.2, 0], az: -6, el: 16, dist: 56 }, lit: 'omel', look: {}, scene: 'open',
    fig: "Uma melodia, intervalo por intervalo",
  },
  {
    kicker: '2.1', title: "A escala menor natural", sub: "T S T T S T T; a armadura de clave menor",
    body: `
      <p class="lede">Uma escala menor tem oito notas, da tônica à sua oitava, cada letra usada uma vez, como em uma escala maior, mas com um padrão diferente de graus. Sua forma básica é a escala <b>menor natural</b>.</p>
      ${tex(ws(nat).join('\\;'))}
      <p>Seus semitons caem entre ${deg(2)} e ${deg(3)}, e entre ${deg(5)} e ${deg(6)}. Em comparação com a escala maior sobre a mesma tônica, o menor natural abaixa ${degs(lowered)} em um semitom: D maior tem ${dMaj.map(sh).join(' ')}; D menor tem ${nat.map(sh).join(' ')}.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(nat), under: nat.map((_, i) => `${i % 7 + 1}`), play: true, bpm: 120, label: "A escala de D menor natural, um bemol na armadura de clave" })}
      <p>Os graus da escala mantêm seus nomes (tônica, supertônica, mediante …), com uma mudança: no menor natural ${deg(7)} fica um tom inteiro abaixo da tônica, então é a <b>subtônica</b>, não uma sensível.</p>
      <p>Cada tonalidade menor usa a armadura de que sua escala menor natural precisa: D menor tem ${M.sigText('d')} (B♭), C menor ${M.sigText('c')}, E menor ${M.sigText('e')}. Ouça a diferença que o ${deg(3)} abaixado faz:</p>
      ${listen(`${q(dMaj.slice(0, 5))} D4h`, { bpm: 110, text: "D maior: 1 2 3 4 5 1" })} ${listen(`${q(nat.slice(0, 5))} D4h`, { bpm: 110, text: "D menor: 1 2 3 4 5 1" })}`,
    cam: { target: [ST.minor, 1.8, 0], az: -4, el: 16, dist: 66 }, lit: 'mscale', look: {}, scene: 'minor',
    fig: "D menor, três formas",
  },
  {
    kicker: '2.1', title: "Menor harmônico e menor melódico", sub: "elevando 7̂, e 6̂ e 7̂, para obter uma sensível",
    body: `
      <p class="lede">A música em tonalidades menores muitas vezes toma emprestada a sensível da escala maior. As duas formas alteradas do menor natural fazem isso, e as melodias usam as três formas.</p>
      <ul>
        <li>O <b>menor harmônico</b> eleva ${deg(7)} em um semitom (em D menor, C para C♯). O ${deg(7)} elevado é uma sensível, ${M.longIv(M.LT('harmonic'))} abaixo da tônica. Entre ${deg(6)} e ${deg(7)} ele deixa uma <b>segunda aumentada</b> (B♭–C♯, ${M.halfSteps('Bb4', 'C#5')} semitons), o som característico da escala.</li>
        <li>O <b>menor melódico</b> eleva ${deg(6)} e ${deg(7)} na subida (B♮ e C♯), suavizando a segunda aumentada; na descida volta ao menor natural (C♮, B♭), já que uma linha descendente não precisa de sensível.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(harm), under: ws(harm).concat('').map((w, i) => i ? ws(harm)[i - 1] : ''), play: true, bpm: 120, label: "D menor harmônico com seus graus; uma segunda aumentada entre B bemol e C sustenido" })}
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(M.formNotes('melodic')), play: true, bpm: 132, label: "D menor melódico ascendente com B bequadro e C sustenido, descendente com C bequadro e B bemol" })}
      <p>As notas elevadas são escritas como acidentes na música; a armadura de clave continua a do menor natural. A figura toca D menor em cada forma, subindo e descendo, com as notas elevadas em azul.</p>
      ${tbl(['form', 'up', 'down'], [['natural', T.scale(M.MINOR_TONIC, 'natural').map(sh).join(' '), "o mesmo"], ['harmonic', harm.map(sh).join(' '), "o mesmo"], ['melodic', mel.map(sh).join(' '), nat.slice().reverse().map(sh).join(' ')]])}`,
    cam: { target: [ST.minor + 0.6, 1.2, 0.6], az: 6, el: 24, dist: 58 }, lit: 'mkb', look: {}, scene: 'minor',
    fig: "Natural, harmônico, melódico",
  },
  {
    kicker: '2.2', title: "Tonalidades relativas", sub: "uma armadura de clave, uma tonalidade maior e uma menor",
    body: `
      <p class="lede">Cada armadura de clave serve a duas tonalidades: uma maior e sua <b>relativa menor</b>. Elas compartilham as sete notas, mas têm tônicas diferentes. D maior e B menor têm ambas dois sustenidos; suas tônicas são D e B.</p>
      <p>A tônica da relativa menor é ${deg(6)} da escala maior, uma terça menor abaixo da tônica maior. A figura toca G maior e depois E menor: as mesmas sete teclas, um sustenido, mas uma nota de repouso diferente.</p>
      ${score({ clef: 'treble', key: M.REL_MAJOR, time: '4/4', notes: "G4q B4q D5q B4q | C5q A4q F#4q A4q | G4h. rq", play: true, bpm: 100, label: "Uma frase em G maior: um sustenido, terminando em G" })}
      ${score({ clef: 'treble', key: M.REL_MINOR, time: '4/4', notes: "E4q G4q B4q G4q | A4q F#4q D#4q F#4q | E4h. rq", play: true, bpm: 100, label: "Uma frase em E menor: o mesmo sustenido, um D sustenido elevado, terminando em E" })}
      <p>Assim, uma armadura sozinha não nomeia a tonalidade. Observe onde a música repousa, especialmente suas primeiras e últimas notas e acordes, e procure o ${deg(7)} elevado da tonalidade menor: um D♯ em uma peça com um sustenido aponta para E menor.</p>
      ${tbl(['signature', ...[0, 1, 2, 3, 4].map(n => n ? `${n}♯` : 'none'), ...[1, 2, 3, 4].map(n => `${n}♭`)], [['major', ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.fromCount(n) + '4'))], ["relativa menor", ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.key(T.fromCount(n, 'minor')).tonic + '4').toLowerCase())]])}
      <p>A armadura de clave menor é escrita exatamente como a de sua relativa maior: C menor com três bemóis, F♯ menor com três sustenidos.</p>
      ${score({ clef: 'bass', key: 'c', notes: q(T.keyScale('c', 'natural', 2).slice(0, 5)) + ' C3h', play: true, bpm: 110, label: "C menor na clave de fá: três bemóis" })}
      <p>Maior e menor são os dois <b>modos</b> de uma tonalidade. Ir de G maior para G menor é uma <b>mudança de modo</b>; ir para a relativa menor é uma mudança de tonalidade. Na parte de audição do exame, pode-se perguntar se a música passa do maior para sua relativa menor, mas nunca para nomear a tonalidade.</p>`,
    cam: { target: [ST.relative - 0.4, 1.4, 0], az: -4, el: 12, dist: 56 }, lit: 'rmin', look: {}, scene: 'relative',
    fig: "Duas tonalidades, uma armadura",
  },
  {
    kicker: '2.3', title: "Relações entre tonalidades", sub: "paralelas, proximamente relacionadas, distantemente relacionadas",
    body: `
      <p class="lede">Quando a música passa para uma nova tonalidade, a relação da nova com a antiga determina o quanto ela parece viajar. As armaduras de clave dizem isso.</p>
      <ul>
        <li>As <b>tonalidades paralelas</b> compartilham a tônica, mas não a armadura: D maior (${M.sigText('D')}) e D menor (${M.sigText('d')}).</li>
        <li>As <b>tonalidades proximamente relacionadas</b> têm armaduras a no máximo um acidente da original. Para D maior: ${M.closeOf('D').map(kn).join(', ')}. São as tonalidades para as quais a música mais se move. A relativa é sempre uma delas.</li>
        <li>As <b>tonalidades distantemente relacionadas</b> diferem por mais de um acidente. As tonalidades paralelas são sempre distantemente relacionadas: de D maior para D menor são três acidentes.</li>
      </ul>
      <p>Uma segunda maneira de encontrar as tonalidades proximamente relacionadas: são as tonalidades cujas tríades de tônica são as tríades maiores e menores da tonalidade original. Em D maior, elas estão em ${M.CLOSE_DEG.map(c => `${deg(c.d)} (${kn(c.key)})`).join(', ')}.</p>
      ${tbl(["de D maior para", 'signature', 'difference', 'relationship'], M.TARGETS.map(t => { const r = M.relation(M.HOME, t); return [kn(t), M.sigText(t), `${r.d}`, `${r.kind ? r.kind + ', ' : ''}${r.close ? 'closely' : 'distantly'} related`]; }))}
      <p>Na figura, as maiores correm ao longo do topo na ordem de suas armaduras, as relativas menores abaixo; D maior está em azul, e a faixa sombreada contém todas as tonalidades a até um acidente dela. Uma tonalidade menor funciona do mesmo modo: as tonalidades proximamente relacionadas de A menor são ${M.closeOf('a').map(kn).join(', ')}.</p>
      ${listen(`D4q F#4q A4q D5q A4q F#4q D4h ${q(['D4', 'F4', 'A4', 'D5', 'A4', 'F4'])} D4h`, { bpm: 120, text: "D maior e depois D menor: uma mudança de modo" })}`,
    cam: { target: [ST.related - 0.6, 0.0, 0], az: -2, el: 6, dist: 54 }, lit: 'rtiles', look: {}, scene: 'related',
    fig: "Tonalidades em torno de D maior",
  },
  {
    kicker: '2.4', title: "Outras escalas", sub: "cromática, de tons inteiros, pentatônica",
    body: `
      <p class="lede">Além do maior e do menor, três outras escalas fornecem melodias com frequência.</p>
      <ul>
        <li>A <b>escala cromática</b> tem as doze alturas, cada uma a um semitom da seguinte. Costuma ser escrita com sustenidos na subida e bemóis na descida.</li>
        <li>A <b>escala de tons inteiros</b> tem seis notas, cada uma a um tom inteiro da seguinte. Sem semitons, nenhuma nota soa como tônica, então a música parece flutuar.</li>
        <li>Uma <b>escala pentatônica</b> tem cinco alturas tiradas de uma escala maior ou menor. A <b>pentatônica maior</b> é ${degs([1, 2, 3, 5, 6])} da escala maior; a <b>pentatônica menor</b> é ${degs([1, 3, 4, 5, 7])} do menor natural. Sem semitons, é a escala de muitas melodias folclóricas. As teclas pretas do piano formam uma: ${T.scale('Gb4', 'pentatonic').slice(0, 5).map(sh).join(' ')}.</li>
      </ul>
      ${M.OTHER.map(o => score({ clef: 'treble', notes: q(o.notes, 'e'), beam: false, play: true, bpm: 132, label: `A escala ${o.title.toLowerCase()} sobre C` }) + `<p style="margin-top:-6px"><b>${o.title}</b> on C: ${o.notes.slice(0, -1).map(sh).join(' ')} (${ws(o.notes).join(' ')})</p>`).join('')}`,
    cam: { target: [ST.scales - 0.2, 1.8, 0], az: -4, el: 16, dist: 50 }, lit: 'oscale', look: {}, scene: 'scales',
    fig: "Mais quatro escalas sobre C",
  },
  {
    kicker: '2.5', title: "Tamanho e qualidade do intervalo", sub: "conte as letras; conte os semitons",
    body: `
      <p class="lede">Um <b>intervalo</b> é a distância entre duas alturas, nomeado por seu <b>tamanho</b> (segunda, terça, quinta …) e sua <b>qualidade</b> (justo, maior, menor, aumentado ou diminuto): uma segunda maior, uma sétima diminuta.</p>
      <p><b>Tamanho</b>: conte os nomes das letras da nota inferior à superior, ambas incluídas. De C até E é C, D, E: uma terça, sejam quais forem os acidentes. Na figura, os pontos azuis contam as linhas e os espaços.</p>
      <p><b>Qualidade</b>: conte os semitons. Uníssonos, quartas, quintas e oitavas são <b>justos</b>; segundas, terças, sextas e sétimas são <b>maiores</b> ou <b>menores</b> (um semitom menor). Um semitom a mais que justo ou maior é <b>aumentado</b>; um semitom a menos que justo ou menor é <b>diminuto</b>.</p>
      ${tbl(['notes', 'interval', 'name', 'letters', "semitons"], IV.map(ivRow))}
      <p>Um atalho: toda nota da escala maior acima da nota inferior forma com ela um intervalo maior ou justo (de C até ${T.scale('C4').slice(1).map(sh).join(', ')}: ${M.MAJOR_ABOVE.slice(1).join(', ')}). Compare a nota superior com a escala e ajuste.</p>
      ${score({ clef: 'treble', notes: IV.map(v => `[${M.IVL_LOW} ${v.hi}]h`).join(' '), over: IV.map(v => v.iv), play: true, bpm: 100, label: "Treze intervalos acima do C central, da segunda menor à oitava" })}
      <p>Alguns intervalos têm nomes próprios: o <b>uníssono</b> (ou prima), duas notas na mesma altura, e o <b>trítono</b>, seis semitons, a quarta aumentada ou a quinta diminuta. Esses dois são <b>equivalentes enarmônicos</b>: soam igual, mas são escritos de modo diferente. De D até G♯ é uma ${M.longIv(M.ivName('D4', 'G#4'))}; de D até A♭ uma ${M.longIv(M.ivName('D4', 'Ab4'))}.</p>`,
    cam: { target: [ST.ivl - 0.4, 1.2, 0], az: -4, el: 14, dist: 46 }, lit: 'istaff', look: {}, scene: 'ivl',
    fig: "Tamanho e qualidade acima de C",
  },
  {
    kicker: '2.5', title: "Intervalos harmônicos e melódicos; consonância", sub: "juntos ou em sequência; graus e saltos; estáveis e instáveis",
    body: `
      <p class="lede">Um <b>intervalo harmônico</b> faz soar suas duas notas juntas; um <b>intervalo melódico</b> as faz soar uma depois da outra.</p>
      ${score({ clef: 'treble', notes: "C4h E4h [C4 E4]w", under: ['melodic', '', 'harmonic'], play: true, bpm: 80, label: "Uma terça maior, melódica e depois harmônica" })}
      <p>Os intervalos melódicos são de dois tipos: um <b>grau</b> passa para o nome de letra seguinte (C até D), e um <b>salto</b> é qualquer coisa maior (C até E).</p>
      <p>Os intervalos <b>consonantes</b> são estáveis: não têm tendência natural a se mover. Os intervalos <b>dissonantes</b> são instáveis e tendem a se mover, ou <b>resolver</b>, para um som mais estável.</p>
      ${tbl(['', 'intervals'], [["consonâncias perfeitas", "uníssono, quinta justa, oitava"], ["consonâncias imperfeitas", "terças e sextas maiores e menores"], ['dissonances', "segundas, sétimas, intervalos aumentados e diminutos (o trítono)"], ['depends', "a quarta justa: dissonante acima do baixo, consonante entre vozes superiores"]])}
      <p>O trítono mostra a atração de uma dissonância. Na figura, uma quinta diminuta (${M.RESOLVE[0].from.map(sh).join('–')}) resolve <b>para dentro</b>, cada nota por um semitom, em uma terça (${M.RESOLVE[0].to.map(sh).join('–')}); sua inversão, a quarta aumentada (${M.RESOLVE[1].from.map(sh).join('–')}), resolve <b>para fora</b> em uma sexta (${M.RESOLVE[1].to.map(sh).join('–')}).</p>
      ${score({ clef: 'treble', notes: M.RESOLVE.flatMap(r => [`[${r.from.join(' ')}]h!`, `[${r.to.join(' ')}]h~`]).join(' '), under: M.RESOLVE.flatMap(r => [M.ivName(...r.from), M.ivName(...r.to)]), play: true, bpm: 60, label: "Uma quinta diminuta resolvendo para dentro em uma terça maior; uma quarta aumentada resolvendo para fora em uma sexta menor" })}`,
    cam: { target: [ST.conso, 1.0, 0], az: -4, el: 14, dist: 52 }, lit: 'cdis', look: {}, scene: 'conso',
    fig: "O trítono resolve",
  },
  {
    kicker: '2.6', title: "Inversão e intervalos compostos", sub: "tamanhos que somam nove; intervalos além da oitava",
    body: `
      <p class="lede">Para <b>inverter</b> um intervalo, mova sua nota inferior uma oitava acima (ou sua nota superior uma oitava abaixo). O intervalo e sua inversão juntos formam uma oitava justa.</p>
      <ul>
        <li>Os tamanhos sempre somam <b>nove</b>: uma segunda se inverte em uma sétima, uma terça em uma sexta, uma quarta em uma quinta.</li>
        <li>As qualidades se trocam: ${M.INV_RULES.map(([a, b]) => a === b ? `<b>${a}</b> continua ${b}` : `<b>${a}</b> se torna ${b}`).join(', ')}.</li>
      </ul>
      ${tbl(['interval', 'inversion', 'sizes'], M.INV_STAGES.filter(g => g.kind === 'invert').map(g => [`${sh(g.lo)}–${sh(g.hi)}: ${M.longIv(g.iv)}`, `${sh(g.hi)}–${sh(g.lo)}: ${M.longIv(g.inv)}`, `${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9`]))}
      ${score({ clef: 'treble', notes: M.INV_STAGES.filter(g => g.kind === 'invert').map(g => `[${g.lo} ${g.hi}]h [${g.hi} ${T.transpose(g.lo, 'P8')}]h`).join(' | '), over: M.INV_STAGES.filter(g => g.kind === 'invert').flatMap(g => [g.iv, g.inv]), play: true, bpm: 80, label: "Quatro intervalos acima do C central e suas inversões" })}
      <p>A inversão é um modo rápido de nomear um intervalo grande: de C até A é difícil de contar, mas sua inversão, de A até C, é uma terça menor, então C–A é uma sexta maior.</p>
      <p>Os intervalos de até uma oitava são <b>simples</b>. Some uma oitava e o intervalo se torna <b>composto</b>: seu tamanho cresce em sete e sua qualidade permanece. Uma terça maior mais uma oitava é uma <b>${M.longIv(M.INV_STAGES[4].inv)}</b>; uma quinta justa mais uma oitava, uma ${M.longIv(T.interval('C4', 'G5').name)}; uma segunda maior mais uma oitava, uma ${M.longIv(T.interval('C4', 'D5').name)}. Um intervalo composto contém as mesmas classes de altura que sua forma simples, em oitavas diferentes, então os dois soam parecidos.</p>
      ${score({ clef: 'treble', notes: `[${M.COMPOUND.lo} ${M.COMPOUND.hi}]h [${M.COMPOUND.lo} ${T.transpose(M.COMPOUND.hi, 'P8')}]h`, over: [M.INV_STAGES[4].iv, M.INV_STAGES[4].inv], play: true, bpm: 70, label: "Uma terça maior e uma décima maior acima do C central" })}`,
    cam: { target: [ST.invert, 3.6, 0], az: -3, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invert',
    fig: "Uma oitava acima",
  },
  {
    kicker: '2.7', title: "Instrumentos transpositores", sub: "altura escrita e altura real (de concerto)",
    body: `
      <p class="lede">Um <b>instrumento transpositor</b> soa uma altura diferente da escrita em sua parte. As partituras de banda e orquestra muitas vezes contêm vários, de modo que suas notas devem ser convertidas para a <b>altura de concerto</b> antes de analisar a harmonia.</p>
      <p>Um ${cl.name.replace('Clarinet', 'clarinet')} soa uma ${M.longIv(cl.iv)} abaixo da nota escrita: o ${T.show(M.WRITTEN)} escrito soa ${T.show(cl.sounds)}. Para achar a altura de concerto, mova cada nota escrita para baixo pela transposição; para escrever uma parte a partir da altura de concerto, mova cada nota para cima. A armadura de clave também muda.</p>
      ${tbl(['instrument', 'sounds', "C5 escrito soa"], [...M.TRANSPOSERS.map(t => [`${t.name} (também ${t.also})`, `uma ${M.longIv(t.iv)} abaixo`, T.show(t.sounds)])])}
      <p>O nome do instrumento é a altura de concerto de seu C escrito. Alguns instrumentos transpõem apenas por oitavas: o ${M.OCTAVE_T.slice(0, 3).map(([i, d]) => `${i} sounds ${d}`).join(', ')} que o escrito.</p>
      <p>Um clarinete em B♭ tocando esta melodia em C maior na altura de concerto a lê uma segunda maior acima, em ${kn(T.name(M.toWrite('C4', cl.iv)))}:</p>
      ${score({ clef: 'treble', key: 'C', time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, timbre: 'clarinet', label: "Uma melodia em altura de concerto em C maior" })}
      ${score({ clef: 'treble', key: T.name(M.toWrite('C4', cl.iv)), time: '4/4', notes: M.transTokens(M.MT_TUNE, cl.iv), label: "A mesma melodia escrita para clarinete em B bemol, uma segunda maior acima, em D maior" })}
      ${listen(M.MT_TUNE, { bpm: 110, timbre: 'clarinet', text: "A parte do clarinete, como soa" })}
      <p>A parte escrita e a melodia na altura de concerto soam iguais. No exame a transposição é sempre indicada (por exemplo, “Clarinete em B♭, soando uma segunda maior abaixo da altura escrita”); você não precisa memorizá-la, apenas aplicá-la, embora os instrumentos que transpõem por uma oitava (como o contrabaixo) possam não ser marcados.</p>`,
    cam: { target: [ST.transpose, 1.6, 0], az: -3, el: 12, dist: 58 }, lit: 'tsound', look: {}, scene: 'transpose',
    fig: "C escrito, três sons",
  },
  {
    kicker: '2.8', title: "Timbre", sub: "a cor de um som; famílias de instrumentos e conjuntos",
    body: `
      <p class="lede">O <b>timbre</b> é a qualidade que faz uma flauta e um trompete soarem diferentes na mesma altura. Ele vem de como o som é produzido: uma corda friccionada, uma palheta que vibra, lábios que zumbem, uma corda percutida.</p>
      <p>Todo som com altura definida é uma mistura de uma fundamental e de <b>parciais</b> mais agudos; a mistura, e o modo como o som começa e se extingue, formam o timbre. A figura mostra as receitas que o sintetizador deste livro usa para seus seis timbres. São <b>aproximações sintetizadas</b>, não gravações: suficientes para ouvir que os timbres diferem, não para saber como soa uma orquestra de verdade.</p>
      <p>${M.TIMBRES.map(tb => listen(M.TIMBRE_TUNE, { bpm: 96, timbre: tb.key, text: tb.name })).join(' ')}</p>
      ${tbl(['family', 'members'], M.FAMILIES.map(([f, m]) => [f, m]))}
      <p>Os <b>sopros</b> são as madeiras e os metais juntos. Uma <b>seção rítmica</b> (o núcleo de um conjunto de jazz) é um instrumento de harmonia como piano ou guitarra, um instrumento de baixo (geralmente contrabaixo) e normalmente uma bateria. No <b>baixo contínuo</b> barroco, um instrumento de harmonia (muitas vezes cravo) e um instrumento de baixo (como o violoncelo) fornecem o núcleo do som. As vozes também têm timbres: soprano, contralto, tenor e baixo, do agudo ao grave.</p>
      <p>Alguns <b>meios de execução</b> padrão: orquestra de cordas, quarteto de cordas (dois violinos, viola, violoncelo), coro SATB, quinteto de metais, trio de jazz, piano solo.</p>
      <p>O timbre também muda com o <b>registro</b>, a parte da extensão de um instrumento que está em uso. Seu registro mais confortável é sua <b>tessitura</b>; os compositores às vezes vão aos extremos para obter efeito.</p>
      ${listen(M.transTokens(M.TIMBRE_TUNE, '-P8'), { bpm: 96, timbre: 'clarinet', text: "Clarinete, registro grave" })} ${listen(M.TIMBRE_TUNE, { bpm: 96, timbre: 'clarinet', text: "Clarinete, registro médio" })}`,
    cam: { target: [ST.timbre, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'tclarinet', look: {}, scene: 'timbre',
    fig: "Seis timbres, parcial por parcial",
  },
  {
    kicker: '2.9', title: "Características melódicas", sub: "contorno, conjunto e disjunto, registro e extensão, motivo, adaptação do texto",
    body: `
      <p class="lede">Uma <b>melodia</b> é altura e ritmo juntos: uma sucessão de alturas no tempo que forma uma declaração musical. As melodias vêm de escalas e modos e geralmente são construídas com motivos e frases.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: M.MELODY.split(' | ').slice(0, 4).join(' | '), label: "Uma melodia nossa em G maior, compassos 1 a 4" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, notes: M.MELODY.split(' | ').slice(4).join(' | '), play: true, bpm: 110, label: "Compassos 5 a 7; Tocar soa a melodia inteira" }).replace(/data-play="[^"]*"/, `data-play="${M.MELODY}"`)}
      <ul>
        <li>O <b>contorno</b> é sua forma: a subida e a descida das alturas. Este sobe até seu ponto mais alto, ${T.show(M.MEL_HI)}, no compasso 3, e depois desce de volta.</li>
        <li>O movimento <b>conjunto</b> avança por graus; o <b>disjunto</b>, por saltos. Esta melodia é em sua maioria conjunta: ${M.STEPS_N} graus e ${M.LEAPS_N} saltos (azul e vermelho na figura).</li>
        <li>O <b>registro</b> é quão aguda ou grave está uma melodia, ou parte dela; a <b>extensão</b> é o intervalo do som mais grave ao mais agudo: aqui ${T.show(M.MEL_LO)} a ${T.show(M.MEL_HI)}, uma ${M.longIv(M.MEL_RANGE)}.</li>
        <li>Um <b>motivo</b> é uma ideia curta que retorna e é desenvolvida. O compasso 1 (${M.MOTIVE.map(sh).join(' ')}) volta uma quarta acima no compasso 3 (${M.MOTIVE_UP.map(sh).join(' ')}) e de novo no compasso 5. Um motivo pode ser desenvolvido só nas alturas, só no ritmo ou em ambos.</li>
      </ul>
      <p>Na música vocal, o texto é adaptado à melodia. Uma nota para cada sílaba é <b>silábica</b>; várias notas em uma sílaba é <b>melismática</b>, e cada passagem desse tipo é um <b>melisma</b>.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4q A4q B4q G4q | D5h B4h", under: ["Cantar", 'we', 'a', 'new', 'song', 'now'], play: true, bpm: 100, label: "Silábica: uma nota por sílaba" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4e A4e B4e C5e D5e C5e B4e A4e | B4h G4h", under: ['Glo—', '', '', '', '', '', '', '', 'ri-', 'a'], play: true, bpm: 100, label: "Melismática: oito notas na sílaba Glo" })}`,
    cam: { target: [ST.melody + 1.0, 0.6, 0], az: -3, el: 4, dist: 62 }, lit: 'mel', look: {}, scene: 'melody',
    fig: "Contorno, graus e saltos",
  },
  {
    kicker: '2.10', title: "Transposição melódica", sub: "a mesma melodia em um novo nível de altura",
    body: `
      <p class="lede">Para <b>transpor</b> uma melodia é movê-la para um novo nível de altura mantendo seus intervalos e ritmo. É a mesma melodia, mais aguda ou mais grave, e geralmente em uma nova tonalidade.</p>
      <p>Uma melodia em C maior transposta um tom inteiro acima (uma segunda maior) está em D maior:</p>
      ${score({ clef: 'treble', key: M.MT_KEY, time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, label: "Uma melodia em C maior" })}
      ${score({ clef: 'treble', key: M.MT_KEY2, time: '4/4', notes: M.MT_UP, play: true, bpm: 110, label: "A mesma melodia transposta uma segunda maior acima para D maior" })}
      <p>Todo intervalo entre notas vizinhas permanece inalterado (${M.MT_IVS.join(', ')}), então a melodia é reconhecivelmente a mesma.</p>
      <p>Um método seguro:</p>
      <ol>
        <li>Escreva a nova armadura de clave (uma segunda maior acima de C: ${kn(M.MT_KEY2)}, ${M.sigText(M.MT_KEY2)}).</li>
        <li>Mova cada nota pelo mesmo número de nomes de letra (uma segunda: uma letra acima), mantendo o ritmo.</li>
        <li>Verifique qualquer acidente: uma nota elevada no original é elevada na cópia. ${sh('F#4')} em C se torna ${sh(T.transpose('F#4', M.MT_IV))} em D.</li>
      </ol>
      <p>A mesma melodia uma terça menor abaixo está em ${kn(T.name(T.transpose('C4', '-m3')))}:</p>
      ${score({ clef: 'treble', key: T.name(T.transpose('C4', '-m3')), time: '4/4', notes: M.transTokens(M.MT_TUNE, '-m3'), play: true, bpm: 110, label: "A melodia transposta uma terça menor abaixo para A maior" })}`,
    cam: { target: [ST.mtrans + 0.6, 3.2, 0], az: -3, el: 8, dist: 54 }, lit: 'td', look: {}, scene: 'mtrans',
    fig: "Um tom inteiro acima",
  },
  {
    kicker: '2.11', title: "Tipos de textura", sub: "monofonia, homofonia, polifonia, heterofonia",
    body: `
      <p class="lede">A <b>textura</b> é o modo como as camadas da música se combinam em um só som. Depende de quantas linhas há, de que tipo são e de como se encaixam; o timbre, a densidade e o espaçamento das notas e a extensão que cobrem também a moldam.</p>
      <ul>
        <li><b>Monofonia</b>: uma única linha melódica, sozinha ou dobrada em uníssono ou oitavas.</li>
        <li><b>Homofonia</b>: uma melodia sustentada por acordes. Na <b>homofonia acórdica</b> todas as vozes se movem no mesmo ritmo, como em um hino; na <b>melodia com acompanhamento</b> os acordes se movem em seus próprios padrões sob a melodia.</li>
        <li><b>Polifonia</b>: duas ou mais linhas melódicas independentes ao mesmo tempo. É <b>imitativa</b> quando as linhas retomam a mesma ideia em sequência, <b>não imitativa</b> quando não o fazem. Compor música polifônica, e a textura que resulta, é <b>contraponto</b> (contrapontístico).</li>
        <li><b>Heterofonia</b>: dois ou mais executantes tocam versões da mesma melodia ao mesmo tempo, uma talvez ornamentada.</li>
      </ul>
      <p>Os termos são substantivos e adjetivos: homofonia, uma passagem homofônica. Um <b>cânone</b> é imitação estrita do começo ao fim; a <b>chamada e resposta</b> alterna a frase de um líder com a resposta de um grupo.</p>
      ${M.TEXTURES.map(x => score({ staves: x.voices.length === 3 ? [{ clef: 'treble', voices: [{ notes: x.voices[0], stem: 'up' }, { notes: x.voices[1], stem: 'down' }] }, { clef: 'bass', voices: [{ notes: x.voices[2] }] }] : [{ clef: 'treble', voices: x.voices.map((v, i) => ({ notes: v, stem: x.voices.length > 1 ? (i ? 'down' : 'up') : 'auto' })) }], time: '4/4', play: true, bpm: 100, label: `${x.name}: ${x.sub}` }) + `<p style="margin-top:-6px"><b>${x.name}</b>: ${x.sub}</p>`).join('')}`,
    cam: { target: [ST.texture - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'xhomo', look: {}, scene: 'texture',
    fig: "Uma melodia, quatro texturas",
  },
  {
    kicker: '2.12', title: "Recursos de textura", sub: "baixo de Alberti, baixo caminhante, ostinato, imitação e mais",
    body: `
      <p class="lede">Além de seu tipo, uma textura é descrita pelos recursos que a constroem.</p>
      <ul>
        <li><b>Baixo de Alberti</b>: um acompanhamento que quebra cada acorde no padrão grave, agudo, médio, agudo, comum na música clássica para teclado.</li>
        <li><b>Baixo caminhante</b>: uma linha de baixo de notas constantes e regulares (geralmente semínimas), em sua maioria por grau, típica do jazz e de grande parte da música barroca.</li>
        <li><b>Ostinato</b>: um padrão curto repetido sem parar, muitas vezes no baixo.</li>
        <li><b>Imitação</b>: uma voz repete uma ideia que acabou de ser enunciada por outra; um <b>cânone</b> a mantém do começo ao fim. Uma <b>contramelodia</b> é uma segunda melodia posta contra a principal.</li>
        <li><b>Dobramento</b>: duas partes tocam a mesma linha, em uníssono ou oitavas. <b>Solo</b> é um executante; <b>soli</b>, uma seção tocando junta como grupo em destaque; <b>tutti</b>, todos. O <b>acompanhamento</b> é o material que sustenta a melodia.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Baixo de Alberti: C G E G sob uma melodia" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[1].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[1].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Um baixo caminhante em semínimas sob acordes sustentados" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[2].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[2].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Um ostinato: a mesma figura de baixo de um compasso, duas vezes" })}
      <p><i>Frère Jacques</i>, uma ciranda francesa, é um cânone: a segunda voz entra um compasso depois com a mesma melodia.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Frère Jacques como cânone: a segunda voz entra um compasso depois, uma oitava abaixo" })}`,
    cam: { target: [ST.devices - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'dalb', look: {}, scene: 'devices',
    fig: "Quatro recursos de textura",
  },
  {
    kicker: '2.13', title: "Síncope, hemíola e polirritmia", sub: "ritmos que puxam contra o compasso",
    body: `
      <p class="lede">Alguns recursos rítmicos animam a música ao desafiar a regularidade de seu compasso.</p>
      <p>A <b>síncope</b> põe o acento em um tempo fraco ou em uma parte fraca de um tempo.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5e G4q> G4q> G4q> C5e | C5q G4e> G4q> G4e> C5q", play: true, bpm: 96, label: "Síncope: notas acentuadas começando fora do tempo" })}
      <p>A <b>hemíola</b> é qualquer arranjo de ritmo e compasso na razão de 3 para 2: três notas iguais no tempo de duas, ou duas no tempo de três. Aparece comumente como</p>
      <ul>
        <li>dois compassos de compasso ternário acentuados forte-fraco, forte-fraco, forte-fraco em vez de forte-fraco-fraco, forte-fraco-fraco (três mínimas ao longo de dois compassos de 3/4: a segunda linha da figura), muitas vezes pouco antes de uma cadência; ou</li>
        <li>compassos de binário composto (6/8) ao lado de compassos que soam como ternário simples (3/4), com a pulsação em colcheias permanecendo a mesma.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q | C5h> A4q_ | A4q F4h> | G4h.", play: true, bpm: 100, label: "Dois compassos de 3/4 e depois uma hemíola: três mínimas ao longo de dois compassos" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e> G4e G4e C5e> G4e G4e | C5e> G4e C5e> G4e C5e> G4e", play: true, bpm: 180, label: "Seis colcheias agrupadas em dois grupos de três e depois em três grupos de dois" })}
      <p>Ouvidos juntos em vez de um após o outro, os dois agrupamentos formam uma <b>polirritmia</b> (ou <b>ritmo cruzado</b>): dois ou mais ritmos ao mesmo tempo que não derivam um do outro e não estão enraizados no mesmo compasso. Três contra dois é o mais comum.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: "C5q3 C5q3 C5q3 | C5q3 C5q3 C5q3" }] }, { clef: 'bass', voices: [{ notes: "C3q C3q | C3q C3q" }] }], time: '2/4', play: true, bpm: 72, label: "Três contra dois: tercinas de semínimas sobre semínimas" })}`,
    cam: { target: [ST.hemiola - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'hhem', look: {}, scene: 'hemiola',
    fig: "Acentos contra o compasso",
  },
  {
    kicker: '2.13', title: "Acentos, anacruses, fermatas; ritmo irregular", sub: "acento agógico, anacruse, fermata, divisões emprestadas, compasso assimétrico e mutável",
    body: `
      <p class="lede">Mais três recursos moldam como um ritmo é sentido.</p>
      <ul>
        <li>Um <b>acento agógico</b> é a ênfase que uma nota recebe simplesmente por ser mais longa que as ao redor.</li>
        <li>Uma <b>anacruse</b> (tempo de preparação) é uma nota ou notas antes do primeiro tempo forte de uma frase.</li>
        <li>Uma <b>fermata</b> (𝄐) sobre uma nota ou pausa significa sustentá-la por mais tempo que seu valor.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '3/4', notes: "D4q | G4q G4e A4e B4q | A4h. | B4e C5e D5h | G4h.^", play: true, bpm: 100, label: "Uma melodia começando com uma anacruse de um tempo, com notas longas como acentos agógicos, terminando em uma fermata" })}
      <p>O próprio tempo pode ser dividido ou agrupado de modo irregular:</p>
      <ul>
        <li><b>Divisões emprestadas</b>: uma divisão composta em compasso simples, três no tempo de duas (uma <b>tercina</b>), ou uma divisão simples em compasso composto, duas no tempo de três (uma <b>duina</b>). Tempos inteiros também podem ser emprestados: três tercinas de semínima no tempo de duas semínimas. Tempos divididos em cinco, sete e assim por diante são <b>divisões irregulares</b>.</li>
        <li>Em um <b>compasso simétrico</b>, os acentos retornam regularmente em todos os níveis de pulsação. Um compasso <b>assimétrico</b> (irregular) tem tempos de duração desigual: 5/8 agrupa suas colcheias em 3 + 2 ou 2 + 3.</li>
        <li>Fórmulas de compasso que mudam com frequência, como um compasso de 3/4 e depois um de 4/4, formam um compasso <b>mutável</b> (misto).</li>
      </ul>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e G4e C5e3 G4e3 G4e3 | C5e3 G4e3 G4e3 C5q", play: true, bpm: 72, label: "Tercinas emprestadas em 2/4" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e G4e G4e C5e. G4e. | C5q. C5q.", play: true, bpm: 150, label: "Uma duina emprestada em 6/8: duas colcheias pontuadas no tempo de três colcheias" })}
      ${score({ clef: 'treble', time: '5/8', notes: "C5e> G4e G4e C5e> G4e | C5e> G4e G4e C5e> G4e", beam: false, play: true, bpm: 200, label: "Cinco por oito, agrupado em três mais dois" })}`,
    cam: { target: [ST.irregular - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'q58', look: {}, scene: 'irregular',
    fig: "Tempos irregulares",
  },
];

export const PLATES = {
  okb: { text: "Doze teclas por oitava: cada tecla está a um semitom da vizinha, então os semitons de um intervalo podem ser contados tecla por tecla.", facts: () => [["extensão mostrada", "C4 a E5"], ["semitons por oitava", '12']] },
  omel: { text: "Uma melodia nossa em D menor, usando a sensível elevada (C♯) do menor harmônico.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.OPEN_MEL[a.k]) : 'rest'], ['key', kn(M.MINOR_KEY)], ['signature', M.sigText(M.MINOR_KEY)]]; } },
  oiv: { text: "Um intervalo nomeia a distância de uma nota à seguinte: seu tamanho pelos nomes das letras, sua qualidade pelos semitons.", facts: s => { const a = M.openAt(s); return a.k > 0 ? [['from', T.show(M.OPEN_MEL[a.k - 1])], ['to', T.show(M.OPEN_MEL[a.k])], ['interval', M.longIv(M.OPEN_IV[a.k - 1])], ["semitons", `${Math.abs(M.halfSteps(M.OPEN_MEL[a.k - 1], M.OPEN_MEL[a.k]))}`]] : [['intervals', M.OPEN_IV.join(' ')]]; } },
  mscale: { text: "D menor em suas três formas. O menor natural mantém as notas da armadura; o harmônico eleva 7̂ (C♯); o melódico eleva 6̂ e 7̂ (B♮, C♯) na subida e é natural na descida.", facts: s => { const a = M.minorAt(s), f = M.MINOR_SHOW[a.f]; return [['form', M.FORMS[a.f]], ['note', a.k >= 0 ? T.show(f.notes[a.k]) : 'rest'], ["6̂ e 7̂ na subida", M.sixSeven(M.FORMS[a.f]).map(sh).join(', ')], ["7̂ para 1̂", M.longIv(M.LT(M.FORMS[a.f]))]]; } },
  mkb: { text: "As notas elevadas do menor harmônico e do menor melódico estão em azul: B♮ e C♯. Um 7̂ elevado é uma sensível, um semitom abaixo da tônica.", facts: () => [["6̂, 7̂ naturais", M.sixSeven('natural').map(sh).join(', ')], ["6̂, 7̂ elevados", M.sixSeven('melodic').map(sh).join(', ')], ["B♭ para C♯", M.longIv(M.ivName('Bb4', 'C#5'))]] },
  rmaj: { text: "G maior: um sustenido, F♯; sua tônica é G.", facts: () => [['scale', M.REL_SCALES[0].map(sh).join(' ')], ['signature', M.sigText(M.REL_MAJOR)]] },
  rmin: { text: "E menor, relativa menor de G maior: o mesmo sustenido, sua tônica E, uma terça menor abaixo de G.", facts: () => [['scale', M.REL_SCALES[1].map(sh).join(' ')], ['signature', M.sigText(M.REL_MINOR)], ["G descendo até E", M.longIv(M.ivName('E4', 'G4'))]] },
  rkb: { text: "As duas escalas usam as mesmas sete teclas; só a tônica, onde a música repousa, é diferente.", facts: s => { const a = M.relAt(s); return [['playing', kn(a.h ? M.REL_MINOR : M.REL_MAJOR)], ['note', a.k >= 0 ? T.show(M.REL_SCALES[a.h][a.k]) : 'rest']]; } },
  rband: { text: "Toda tonalidade cuja armadura está a até um acidente de D maior (um, dois ou três sustenidos), as tonalidades para as quais uma passagem em D maior mais se move.", facts: () => [["proximamente relacionadas", M.CLOSE.map(kn).join(', ')]] },
  rtiles: { text: "Tonalidades na ordem de suas armaduras: maiores em cima, relativas menores embaixo. A distância ao longo da fileira é a distância em acidentes.", facts: s => { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return [['key', kn(t)], ['signature', M.sigText(t)], ["de D maior", `${r.d} accidental${r.d === 1 ? '' : 's'}`], ['so', `${r.close ? 'closely' : 'distantly'} related${r.kind ? ` (${r.kind})` : ''}`]]; } },
  rhome: { text: "D maior, a tonalidade principal: dois sustenidos. Sua paralela menor, D menor, tem um bemol; sua relativa menor, B menor, dois sustenidos.", facts: () => [['signature', M.sigText(M.HOME)], ['relative', kn(T.relative(M.HOME))], ['parallel', kn(T.parallel(M.HOME))]] },
  oscale: { text: "Cromática: todos os semitons. De tons inteiros: todos os tons. Pentatônica: cinco notas de uma escala maior ou menor, sem semitons.", facts: s => { const o = M.OTHER[M.scalesAt(s).k]; return [['scale', o.title], ['notes', `${o.notes.length - 1}`], ['steps', ws(o.notes).join(' ')]]; } },
  skb: { text: "Uma oitava, de C a C: doze semitons.", facts: () => [["semitons", '12'], ["tons inteiros", '6']] },
  istaff: { text: "O tamanho de um intervalo é a contagem dos nomes das letras, com as duas notas incluídas: os pontos azuis. Os acidentes não mudam o tamanho.", facts: s => { const v = IV[M.ivlAt(s).k]; return [['notes', `${T.show(M.IVL_LOW)}–${T.show(v.hi)}`], ['letters', `${M.letters(M.IVL_LOW, v.hi)}`], ['interval', M.longIv(v.iv)]]; } },
  ikb: { text: "A qualidade depende dos semitons: conte as teclas da nota inferior até a superior.", facts: s => { const v = IV[M.ivlAt(s).k]; return [["semitons", `${M.halfSteps(M.IVL_LOW, v.hi)}`], ['interval', v.iv]]; } },
  cdis: { text: "O trítono (quarta aumentada ou quinta diminuta) é dissonante: instável, inclinado a resolver. Cada nota se move um semitom.", facts: () => M.RESOLVE.map(r => [`${r.from.map(sh).join('–')} (${M.ivName(...r.from)})`, `→ ${r.to.map(sh).join('–')} (${M.ivName(...r.to)})`]) },
  ccon: { text: "Terças e sextas são consonâncias imperfeitas: sons estáveis que não precisam se mover.", facts: () => [['consonant', M.CONSO.join(', ')]] },
  ckb: { text: "Cada voz resolve por semitom: para dentro a partir de uma quinta diminuta, para fora a partir de uma quarta aumentada.", facts: s => { const k = M.consoAt(s).k, d = M.RESOLVE.flatMap(r => [r.from, r.to])[k]; return [['now', d.map(sh).join('–')], ['interval', M.longIv(M.ivName(...d))]]; } },
  inv: { text: "Inverter: a nota inferior uma oitava acima. Justo continua justo, maior e menor se trocam, aumentado e diminuto se trocam, e os tamanhos somam nove. Composto: some uma oitava, some sete ao tamanho.", facts: s => { const g = M.INV_STAGES[M.invAt(s).k]; return [['interval', M.longIv(g.iv)], [g.kind === 'invert' ? 'inversion' : "mais uma oitava", M.longIv(g.inv)], ["semitons", `${T.interval(g.lo, g.hi).semis} → ${g.kind === 'invert' ? 12 - T.interval(g.lo, g.hi).semis : T.interval(g.lo, g.hi).semis + 12}`]]; } },
  twrit: { text: "A parte mostra a altura escrita: o que o músico lê e digita.", facts: () => [['written', T.show(M.WRITTEN)]] },
  tsound: { text: "A altura de concerto é a que soa: a nota escrita movida para baixo pela transposição do instrumento.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [['instrument', t.name], ['written', T.show(M.WRITTEN)], ['sounds', T.show(t.sounds)], ['transposition', `${M.longIv(t.iv)} lower`]]; } },
  tkb: { text: "A tonalidade escrita é vermelha; a tonalidade que soa é azul, abaixo dela pela transposição.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [["semitons abaixo", `${M.halfSteps(t.sounds, M.WRITTEN)}`]]; } },
  ...Object.fromEntries(M.TIMBRES.map(tb => ['t' + tb.key, { text: `O ${tb.name.toLowerCase()} sintetizado deste livro: ${tb.p.length} parciais com estas intensidades relativas, ${tb.decay ? "um ataque rápido e uma extinção, como uma corda percutida" : "mantido em plena intensidade enquanto a nota dura"}. Uma aproximação, não uma gravação.`,
    facts: () => [['family', tb.family], ['partials', `${tb.p.length}`], ['strongest', `partial ${tb.p.indexOf(Math.max(...tb.p)) + 1}`], ['attack', `${(tb.a * 1000).toFixed(0)} ms`]] }])),
  mel: { text: "A melodia desenhada como altura contra tempo: seu contorno. Os traços azuis são graus (conjuntos), os vermelhos saltos (disjuntos).", facts: s => { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return [['now', e ? T.show(e.n) : 'rest'], ['steps', `${M.STEPS_N}`], ['leaps', `${M.LEAPS_N}`], ['range', `${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}`]]; } },
  mrange: { text: "Extensão: o intervalo da nota mais grave à mais aguda.", facts: () => [['lowest', T.show(M.MEL_LO)], ['highest', T.show(M.MEL_HI)], ['span', M.longIv(M.MEL_RANGE)]] },
  mmotive: { text: "O motivo (um salto de quarta para cima e depois graus ascendentes) é enunciado, repetido uma quarta acima e enunciado de novo.", facts: () => [["compasso 1", M.MOTIVE.map(sh).join(' ')], ["compasso 3", M.MOTIVE_UP.map(sh).join(' ')], ["movido por", M.longIv(M.ivName(M.MOTIVE[0], M.MOTIVE_UP[0]))]] },
  tc: { text: "A melodia em C maior.", facts: () => [['notes', M.MT_NOTES.map(sh).join(' ')]] },
  td: { text: "Transposta uma segunda maior acima: cada nota uma letra acima, a tonalidade agora D maior, todo intervalo e ritmo inalterados.", facts: s => { const a = M.mtransAt(s); return [['notes', M.MT_NOTES2.map(sh).join(' ')], ['intervals', M.MT_IVS.join(' ')], ['now', a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest']]; } },
  ...Object.fromEntries([...M.TEXTURES, ...M.DEVICES].map(x => [x.key, { text: `${x.name}: ${x.sub}. Vermelho é a melodia soando agora, azul as outras vozes.`, facts: () => [['voices', `${x.voices.length}`], ['notes', `${x.roll.notes.length}`]] }])),
  ...Object.fromEntries(M.HEMIOLA.map(h => [h.key, { text: `${h.name}: ${h.sub}. Blocos mais altos são acentuados.`, facts: () => [['notes', `${h.cells.length}${h.cells2 ? ` against ${h.cells2.length}` : ''}`], ['span', "dois compassos de 3/4"]] }])),
  ...Object.fromEntries(M.IRREG.map(g => [g.key, { text: `${g.name}: ${g.sub}. Em cima: os tempos; embaixo: suas divisões.`, facts: () => [['beats', g.beats.map(b => +b.toFixed(2)).join(' + ') + ' eighths'], ['divisions', `${g.divs.length}`]] }])),
};
