// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals and counts come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = s => s.split(' ').map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const SIG = k => { const n = T.count(k); return n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : 'none'; };

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Fundamentos da música I", sub: "altura, escalas maiores e tonalidades, ritmo, métrica e expressão",
    body: `
      <p class="lede">A música é som organizado em duas dimensões: altura (mais aguda ou mais grave) e tempo (quando e por quanto tempo). A notação registra as duas ao mesmo tempo.</p>
      <p>A figura toca a escala de C maior. Cada nota sobe um degrau na pauta enquanto sua tecla desce no teclado: mais alto na página é mais agudo, mais à direita é mais tarde no tempo.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4).join(' '))} | ${q(M.C_SCALE.slice(4).join(' '))}`, under: M.C_SCALE.map(n => sh(n)), play: true, bpm: 100, label: "A escala de C maior, de C4 a C5, em semínimas" })}
      <p>Este capítulo apresenta os fundamentos sobre os quais o restante do curso se apoia: ler a altura na pauta, semitons e tons, escalas maiores e armaduras de clave, valores das notas, métrica e fórmulas de compasso, padrões rítmicos e as indicações de expressão para andamento, dinâmica e articulação.</p>
      <p>Cerca de metade da prova AP é auditiva: você ouve uma música e identifica ou escreve o que ouviu. Todo exemplo deste livro toca. Aperte <b>Play</b> e abra uma decomposição na figura para ouvi-la.</p>`,
    cam: { target: [ST.keys + 0.4, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'cscale', look: {}, scene: 'keys',
    fig: "Subindo a pauta, subindo o teclado",
  },
  {
    kicker: '1.1', title: "Altura e a pauta", sub: "nomes das notas, claves, a pauta dupla",
    body: `
      <p class="lede">Uma altura é um som com uma frequência específica. Na pauta, sua posição nas linhas e nos espaços a indica, e a clave diz qual letra cada linha representa.</p>
      <p>As alturas usam sete letras, <b>A B C D E F G</b>, que depois se repetem. A distância de uma altura até a próxima com a mesma letra é uma <b>oitava</b>; a mais aguda tem o dobro da frequência (A4 é ${M.A4_HZ} Hz, A5 ${2 * M.A4_HZ} Hz).</p>
      <ul>
        <li><b>Clave de sol</b> (clave de G): sua espiral circunda a segunda linha, G4. Linhas, de baixo para cima: ${M.LINES.treble.map(sh).join(' ')}; espaços: ${M.SPACES.treble.map(sh).join(' ')}.</li>
        <li><b>Clave de fá</b> (clave de F): seus dois pontos ficam em volta da quarta linha, F3. Linhas: ${M.LINES.bass.map(sh).join(' ')}; espaços: ${M.SPACES.bass.map(sh).join(' ')}.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: q(M.LINES.treble.join(' ')) }] }], under: M.LINES.treble.map(sh), play: true, label: "As cinco linhas da pauta de sol: E G B D F" })}
      ${score({ staves: [{ clef: 'bass', voices: [{ notes: q(M.LINES.bass.join(' ')) }] }], under: M.LINES.bass.map(sh), play: true, label: "As cinco linhas da pauta de fá: G B D F A" })}
      <p>As notas fora da pauta ficam em pequenas <b>linhas suplementares</b>. O C central, C4, usa uma linha suplementar abaixo da pauta de sol ou uma acima da pauta de fá: é a mesma altura, a mesma tecla. As duas pautas unidas por uma chave formam a <b>pauta dupla</b> da música para piano.</p>
      <p>A figura leva uma nota para cima na pauta de sol e para baixo na de fá. Seu rótulo dá o nome em notação científica de alturas: a letra, qualquer acidente e o número da oitava, que sobe a cada C (B3 fica logo abaixo de C4).</p>`,
    cam: { target: [ST.clefs + 2.6, 0.6, 0], az: -4, el: 10, dist: 60 }, lit: 'walker', look: {}, scene: 'clefs',
    fig: "Uma altura, duas claves",
  },
  {
    kicker: '1.1', title: "Acidentes e as claves de dó", sub: "sustenidos, bemóis, bequadros, enarmônicos; clave de dó (viola) e de tenor",
    body: `
      <p class="lede">Um acidente eleva ou abaixa a altura de uma letra: um <b>sustenido</b> (♯) a eleva um semitom, um <b>bemol</b> (♭) a abaixa um semitom, e um <b>bequadro</b> (♮) cancela qualquer um dos dois.</p>
      <p>O acidente é escrito à <b>esquerda</b> da cabeça da nota, na mesma linha ou espaço, embora o digamos depois da letra (F♯, B♭). Ele vale para essa linha ou espaço até a barra de compasso.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "F4q F#4q F#4q Fn4q | Bb4q B4q Bb4h", play: true, label: "F, F sustenido, F sustenido, F bequadro; B bemol, B bequadro, B bemol" })}
      <p><b>Equivalentes enarmônicos</b> são uma só altura escrita de dois modos: C♯ e D♭, F♯ e G♭, E♯ e F. Qual grafia é a certa depende do contexto (a tonalidade, a escala, o acorde).</p>
      <p>As <b>claves de dó</b> se centram no C central. A <b>clave de dó na terceira linha</b> (clave de viola) põe C4 na linha do meio (música para viola); a <b>clave de dó na quarta linha</b> (clave de tenor) o põe na quarta linha (partes agudas de violoncelo, fagote e trombone). Na figura, a semibreve azul na pauta de viola é o C central, a mesma altura do C na linha suplementar entre as pautas de sol e de fá.</p>
      ${score({ clef: 'alto', notes: q(M.LINES.alto.join(' ')), under: M.LINES.alto.map(sh), play: true, timbre: 'strings', label: "As cinco linhas da pauta de viola: F A C E G" })}
      <p>Na prova, as notas são nomeadas pela letra (e pelo acidente) e colocadas na oitava certa: escrever uma melodia uma oitava acima é outra altura.</p>`,
    cam: { target: [ST.clefs + 10.5, 3.2, 0], az: 4, el: 8, dist: 24 }, lit: 'alto', look: {}, scene: 'clefs',
    fig: "C central, em três claves",
  },
  {
    kicker: '1.2', title: "Valores rítmicos", sub: "notas e pausas, pontos e ligaduras",
    body: `
      <p class="lede">A forma de uma nota indica sua duração. Cada valor é a metade do anterior: uma semibreve dura o mesmo que duas mínimas, quatro semínimas, oito colcheias ou dezesseis semicolcheias.</p>
      ${tbl(['note', "em relação à semibreve", "tempos em 4/4"], M.VALUES.map(v => [v.name, v.n === 1 ? '1' : `1/${v.n}`, `${v.beats}`]))}
      <p>A semibreve tem a cabeça vazada; a mínima acrescenta uma haste; a semínima preenche a cabeça; a colcheia acrescenta uma bandeirola, a semicolcheia duas. As bandeirolas de notas vizinhas se unem em <b>colchetes</b>. Todo valor tem uma <b>pausa</b> correspondente, um silêncio do mesmo tamanho.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5w | C5h C5h | C5q C5q C5q C5q | C5e C5e C5e C5e C5e C5e C5e C5e", play: true, bpm: 72, label: "Um compasso cada de semibreves, mínimas, semínimas e colcheias" })}
      <p>Duas maneiras de alongar uma nota:</p>
      <ul>
        <li>Um <b>ponto</b> acrescenta metade do valor da própria nota: uma mínima pontuada vale 2 + 1 = ${M.dotted('h')} tempos; uma semínima pontuada vale ${M.dotted('q')}. Um <b>ponto duplo</b> acrescenta metade e depois um quarto: uma mínima com ponto duplo vale ${M.doubleDotted('h')} tempos.</li>
        <li>Uma <b>ligadura de valor</b> une duas notas de mesma altura em um só som tão longo quanto os dois, e pode atravessar a barra de compasso, o que o ponto não pode.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "G4h. | G4q. A4e B4q | C5h_ C5e B4e | A4h. ", play: true, bpm: 88, label: "Uma mínima pontuada, uma semínima pontuada com colcheia e uma ligadura" })}`,
    cam: { target: [ST.values - 1.0, 2.6, 0], az: -2, el: 6, dist: 50 }, lit: 'quarter', look: {}, scene: 'values',
    fig: "Uma semibreve, dividida",
  },
  {
    kicker: '1.3', title: "Semitons e tons", sub: "as menores distâncias da música ocidental",
    body: `
      <p class="lede">Um <b>semitom</b> é a menor distância entre duas alturas: de qualquer tecla do teclado até a seguinte, preta ou branca. Um <b>tom</b> (tom inteiro) são dois semitons.</p>
      <p>A maioria das teclas brancas vizinhas tem uma tecla preta entre elas, então estão a um tom de distância: C–D, F–G. Dois pares não têm: <b>E–F</b> e <b>B–C</b> são semitons, sem tecla preta entre eles. Toda tecla preta fica a um semitom das teclas brancas de cada lado.</p>
      ${score({ clef: 'treble', notes: "E4h F4h | B4h C5h | C4h D4h | F#4h G#4h", play: true, under: ['half', '', 'half', '', 'whole', '', 'whole', ''], label: "Semitons E–F e B–C; tons C–D e F sustenido–G sustenido" })}
      <p>A figura mostra cada intervalo em sequência: um arco vermelho para o semitom, azul para o tom. Note que de E a F♯ é um tom, mesmo usando uma tecla preta, porque há dois semitons (E–F, F–F♯) dentro dele.</p>
      <p>Um semitom pode ser escrito com duas letras (E–F, chamado <b>diatônico</b>) ou com uma letra e um acidente (F–F♯, <b>cromático</b>). Os dois soam igual.</p>`,
    cam: { target: [ST.steps + 0.5, 1.8, 0], az: -4, el: 26, dist: 30 }, lit: 'step', look: {}, scene: 'steps',
    fig: "Semitom, tom",
  },
  {
    kicker: '1.4', title: "Escalas maiores", sub: "tom, tom, semitom, tom, tom, tom, semitom",
    body: `
      <p class="lede">Uma escala maior tem oito notas, da tônica até sua oitava, cada letra usada uma vez, com tons em toda parte, exceto entre a 3ª e a 4ª notas e entre a 7ª e a 8ª.</p>
      ${tex(M.PATTERN.join('\\;'))}
      <p>Em C, o padrão cai só nas teclas brancas. Começando em qualquer outra nota, ele exige sustenidos ou bemóis para manter os semitons no lugar. A figura constrói D maior: D–E é um tom, E–F♯ um tom (então F precisa ser elevado), F♯–G um semitom, depois G–A, A–B, B–C♯ um tom (então C precisa ser elevado), e C♯–D um semitom.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE.join(' ')), under: M.PATTERN.map(w => w === 'H' ? 'half' : 'whole').concat(['']).map((w, i) => i ? M.PATTERN[i - 1] === 'H' ? 'H' : 'W' : ''), play: true, bpm: 120, label: "A escala de D maior com seus tons e semitons" })}
      <p>Para escrever uma escala maior em qualquer tônica: escreva as sete letras em ordem e depois acrescente sustenidos ou bemóis até que cada intervalo siga o padrão. Cada letra aparece uma vez, então você nunca mistura G♭ e G na mesma escala.</p>`,
    cam: { target: [ST.scale + 2.2, 2.0, -0.6], az: -4, el: 22, dist: 46 }, lit: 'pattern', look: {}, scene: 'scale',
    fig: "D maior, passo a passo",
  },
  {
    kicker: '1.4', title: "Graus da escala", sub: "tônica, supertônica, mediante, subdominante, dominante, superdominante, sensível",
    body: `
      <p class="lede">Cada nota de uma escala tem um número e um nome para seu lugar acima da <b>tônica</b>, a altura central para a qual a música volta.</p>
      ${tbl(['degree', 'name', "em Ré maior"], T.DEGREES.map((d, i) => [deg(i + 1), d, sh(M.SCALE[i])]))}
      <p>Os nomes descrevem onde cada grau fica. A <b>dominante</b> (${deg(5)}) está uma quinta acima da tônica, a <b>subdominante</b> (${deg(4)}) uma quinta abaixo; a <b>mediante</b> (${deg(3)}) fica na metade do caminho da tônica até a dominante e a <b>superdominante</b> (${deg(6)}) na metade do caminho da tônica até a subdominante. A <b>sensível</b> (${deg(7)}) está um semitom abaixo da tônica e é atraída para ela.</p>
      ${score({ clef: 'treble', notes: `${q(M.SCALE.slice(0, 7).join(' '))} D5h`, under: ['1', '2', '3', '4', '5', '6', '7', '1'], play: true, bpm: 100, label: "D maior com os números dos graus da escala" })}
      <p>Quando ${deg(7)} está um tom abaixo da tônica, como no menor natural (próximo capítulo), ela é chamada de <b>subtônica</b>.</p>
      <p>Ouça a atração: toque a escala e pare em ${deg(7)}. A sensível soa inacabada até que a tônica venha em seguida.</p>
      ${listen(`${q(M.SCALE.slice(0, 7).join(' '))} rh`, { bpm: 100, text: "Tocar, parando na sensível" })}`,
    cam: { target: [ST.scale + 2.2, 1.4, 0.2], az: 2, el: 26, dist: 40 }, lit: 'dscale', look: {}, scene: 'scale',
    fig: "Sete graus, uma tônica",
  },
  {
    kicker: '1.5', title: "Tonalidades maiores e armaduras de clave", sub: "a ordem dos sustenidos e bemóis; o círculo das quintas",
    body: `
      <p class="lede">A música construída sobre uma escala maior está <b>nessa tonalidade</b>. Em vez de escrever cada sustenido ou bemol a cada vez, a partitura os define uma só vez, no início de cada pauta, como uma <b>armadura de clave</b>.</p>
      <p>Os sustenidos são sempre acrescentados na ordem <b>${T.SHARPS.join(' ')}</b>, e os bemóis na ordem inversa, <b>${T.FLATS.join(' ')}</b>. Uma tonalidade com três sustenidos tem os três primeiros: F♯, C♯, G♯.</p>
      ${score({ clef: 'treble', key: 'E', notes: q(T.scale('E4').join(' ')), play: true, bpm: 120, label: "E maior: quatro sustenidos na armadura, e sua escala" })}
      <p>Como ler uma armadura:</p>
      <ul>
        <li><b>Sustenidos</b>: a tonalidade maior está um semitom acima do último sustenido. Último sustenido G♯ → A maior (${SIG('A')}).</li>
        <li><b>Bemóis</b>: a tonalidade maior é o penúltimo bemol. Bemóis B♭ E♭ A♭ → E♭ maior. Um bemol é F maior.</li>
      </ul>
      <p>As notas da tonalidade são <b>diatônicas</b>; as de fora dela, que precisam de um acidente na música, são <b>cromáticas</b>.</p>
      <p>O <b>círculo das quintas</b> organiza as tonalidades de modo que cada uma, no sentido horário, está uma quinta acima e tem um sustenido a mais (ou um bemol a menos). Tonalidades vizinhas compartilham todas as notas menos uma; é assim que se mede a proximidade entre elas. Na parte de baixo, F♯ e G♭ (seis sustenidos, seis bemóis) são enarmônicas: as mesmas teclas no piano.</p>
      ${tbl(['sharps', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["tonalidade maior", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(n)))]])}
      ${tbl(['flats', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["tonalidade maior", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(-n)))]])}`,
    cam: { target: [ST.circle, 0.3, 0], az: 0, el: 4, dist: 48 }, lit: 'circle', look: {}, scene: 'circle',
    fig: "O círculo das quintas",
  },
  {
    kicker: '1.6', title: "Divisão simples e composta do tempo", sub: "um tempo em dois, um tempo em três",
    body: `
      <p class="lede">O <b>tempo</b> (pulso) é a pulsação em que você bate o pé. Pulsos mais rápidos o dividem; mais lentos o agrupam. Juntos formam a <b>métrica</b>: três velocidades de pulso ao mesmo tempo, a divisão, o tempo e o compasso.</p>
      <ul>
        <li>Métrica <b>simples</b>: cada tempo se divide em <b>dois</b>. Em 2/4 o tempo é uma semínima, dividida em duas colcheias.</li>
        <li>Métrica <b>composta</b>: cada tempo se divide em <b>três</b>. Em 6/8 o tempo é uma semínima pontuada, dividida em três colcheias.</li>
      </ul>
      <p>As duas fileiras da figura têm o mesmo tempo (vermelho); só as divisões diferem (azul). Conte em voz alta: "um-e, dois-e" contra "um-e-a, dois-e-a".</p>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e C5e G4e G4e | C5q G4q", play: true, bpm: 72, label: "Duplo simples: tempos divididos em dois" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e C5e C5e G4e G4e G4e | C5q. G4q.", play: true, bpm: 72, label: "Duplo composto: tempos divididos em três" })}
      <p>Na prova você ouve um trecho e diz se o tempo se divide em dois ou em três. Escute além do ritmo da melodia, a divisão constante por baixo.</p>`,
    cam: { target: [ST.division, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'compound', look: {}, scene: 'division',
    fig: "Dois por tempo, três por tempo",
  },
  {
    kicker: '1.7', title: "Métrica e fórmulas de compasso", sub: "binário, ternário, quaternário; o que significam os dois números",
    body: `
      <p class="lede">Os tempos se agrupam em compassos, e o primeiro de cada um, o <b>tempo forte</b>, é o mais forte. Dois tempos por compasso é <b>binário</b>, três é <b>ternário</b>, quatro é <b>quaternário</b>.</p>
      <p>Uma métrica tem dois nomes: simples ou composta (como o tempo se divide) e binária, ternária ou quaternária (como os tempos se agrupam). 3/4 é ternário simples; 6/8 é binário composto.</p>
      <p>A <b>fórmula de compasso</b> codifica os dois:</p>
      <ul>
        <li>Número de cima <b>2, 3 ou 4</b>: métrica simples, e conta os tempos. O número de baixo é a figura que recebe o tempo (4 a semínima, 8 a colcheia, 2 a mínima).</li>
        <li>Número de cima <b>6, 9 ou 12</b>: métrica composta. Divida por três para obter os tempos (2, 3, 4). O número de baixo é a <i>divisão</i>; o tempo é formado por três delas, uma nota pontuada.</li>
      </ul>
      ${tbl(["fórmula de compasso", 'meter', "tempos por compasso", "o tempo"], M.METERS.map(m => [m.ts, `${m.kind} ${m.type}`, `${m.beats}`, m.kind === 'compound' ? (m.d === 8 ? "semínima pontuada" : m.d === 4 ? "mínima pontuada" : "colcheia pontuada") : (m.d === 4 ? 'quarter' : m.d === 8 ? 'eighth' : 'half')]))}
      <p><b>C</b> (compasso comum) significa 4/4; o <b>compasso alla breve</b>, um C cortado por uma linha, significa 2/2.</p>
      <p>Na figura, a altura do bloco mostra a força de cada tempo: o tempo forte é o mais forte e, em 4/4, o tempo 3 é um pouco mais forte que o 2 e o 4.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 100, label: "Três por quatro: forte, fraco, fraco" })}`,
    cam: { target: [ST.meter - 0.6, 0.8, 0], az: -2, el: 8, dist: 38 }, lit: 'meter', look: {}, scene: 'meter',
    fig: "Tempos fortes e fracos",
  },
  {
    kicker: '1.8', title: "Padrões rítmicos", sub: "preencher um tempo; ligar notas para mostrar o tempo; swing",
    body: `
      <p class="lede">Um tempo só pode ser preenchido de poucas maneiras. Aprenda-as pela vista e pelo ouvido, e ler e escrever ritmo vira reconhecer padrões.</p>
      <p>Em métrica simples, com tempo de semínima: uma semínima; duas colcheias; quatro semicolcheias; uma colcheia e duas semicolcheias (ou duas semicolcheias e uma colcheia); e o <b>ritmo pontuado</b>, uma colcheia pontuada e uma semicolcheia (longa, curta).</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5s C5s C5s C5s C5e. C5s | C5e C5s C5s C5s C5s C5e C5s C5e. C5q", play: true, bpm: 72, label: "Padrões de tempo na métrica simples" })}
      <p>Em métrica composta, com tempo de semínima pontuada: uma semínima pontuada; semínima e colcheia; colcheia e semínima; três colcheias; e uma colcheia pontuada, semicolcheia e colcheia.</p>
      ${score({ clef: 'treble', time: '6/8', notes: "C5q. C5q C5e | C5e C5q C5e C5e C5e | C5e. C5s C5e C5q.", play: true, bpm: 66, label: "Padrões de tempo na métrica composta" })}
      <p>Ao escrever ritmo, una e agrupe as notas para que cada tempo possa ser visto: una dentro de um tempo, não através dele, e nunca através do meio de um compasso 4/4 (tempos 2 e 3).</p>
      <p><b>Swing</b> é um estilo de execução que foge da notação: duas colcheias escritas iguais são tocadas longa-curta, com a segunda atrasada. Nas fileiras de baixo da figura, o par escrito é igual e o par com swing fica mais perto de dois terços e um terço do tempo.</p>
      ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 120, text: "Colcheias iguais" })} ${listen('C5q3 C5e3 C5q3 C5e3 C5q3 C5e3 C5q3 C5e3', { bpm: 120, text: "Colcheias com swing" })}`,
    cam: { target: [ST.patterns, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'beats8', look: {}, scene: 'patterns',
    fig: "Maneiras de preencher um tempo",
  },
  {
    kicker: '1.9', title: "Andamento", sub: "termos italianos, marcações de metrônomo, mudanças de velocidade",
    body: `
      <p class="lede">Andamento é a velocidade do tempo. É indicado por uma palavra, um número de metrônomo, ou ambos, normalmente no início de uma peça ou seção.</p>
      ${tbl(['speed', 'terms'], M.TEMPOS.map(t => [t.group, t.terms.map(x => `<i>${x}</i>`).join(', ')]))}
      <p>Uma <b>marcação de metrônomo</b> informa a figura que vale o tempo e quantos tempos por minuto: “semínima = 88” são 88 tempos por minuto. A figura marca três andamentos ao longo dos mesmos ${M.RUN.tempo} segundos: ${M.TEMPO_SHOW.map(t => `${M.tempoBeats(t.bpm)} tempos a ${t.bpm}`).join(', ')}.</p>
      <p>Mudanças de andamento:</p>
      <ul>${M.CHANGES.map(([it, en]) => `<li><i>${it}</i>: ${en}</li>`).join('')}</ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q D5q E5q F5q | G5h G5h", play: true, bpm: 52, label: "Uma melodia em andamento lento" })}
      ${listen('C5q D5q E5q F5q G5h G5h', { bpm: 152, text: "A mesma em allegro" })}`,
    cam: { target: [ST.tempo - 1.2, 0.4, 0], az: -2, el: 6, dist: 40 }, lit: 'andante', look: {}, scene: 'tempo',
    fig: "Três andamentos, doze segundos",
  },
  {
    kicker: '1.10', title: "Dinâmica e articulação", sub: "a intensidade; como cada nota começa e termina",
    body: `
      <p class="lede">A <b>dinâmica</b> indica quão forte ou suave se toca, sempre em relação à música ao redor.</p>
      ${tbl(['mark', "Italiano", 'meaning'], M.DYNAMICS.map(([m, it, en]) => [`<b><i>${m}</i></b>`, `<i>${it}</i>`, en]))}
      <ul>
        <li>Mudança gradual: <i>crescendo</i> (mais forte) e <i>decrescendo</i> ou <i>diminuendo</i> (mais suave), escritos como palavras, abreviações (<i>cresc.</i>, <i>dim.</i>) ou forquilhas (&lt; &gt;).</li>
        <li>Mudança súbita: <i>subito</i> ("de repente"), como em <i>subito p</i>. A <b>dinâmica em terraços</b> salta entre trechos fortes e suaves sem mudança gradual, como em grande parte da música barroca.</li>
        <li>Um <b>acento dinâmico</b> em uma nota: <i>sf</i> ou <i>sfz</i> (<i>sforzando</i>).</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "{pp} C5q D5q E5q F5q | {f} G5q A5q G5q F5q | {p} E5w", play: true, bpm: 96, label: "Uma frase marcada pianissimo, depois forte, depois piano" })}
      <p>A <b>articulação</b> é como uma nota começa (seu ataque) e termina, e quão ligadas são as notas vizinhas: uma <b>ligadura de expressão</b> ou o <b>legato</b> as une suavemente; um ponto de <b>staccato</b> as torna curtas e separadas; uma linha de <b>tenuto</b> sustenta cada uma por todo o seu valor; um <b>acento</b> (&gt;) e o <b>marcato</b> (^), mais forte, as iniciam com mais força. Um <b>tremolo</b> é a repetição rápida de uma única altura.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q' D5q' E5q' F5q' | G5q> F5q> E5q- D5q- | C5w", play: true, bpm: 100, label: "Semínimas em staccato, com acento e em tenuto" })}
      <p>Na figura, a largura de cada bloco é a duração do som da nota e sua altura é a força com que ela começa.</p>`,
    cam: { target: [ST.dynamics, 1.0, 0], az: -2, el: 6, dist: 46 }, lit: 'dyn', look: {}, scene: 'dynamics',
    fig: "Forte, suave e como as notas começam",
  },
];

const f1 = x => x.toFixed(1);
export const PLATES = {
  keyboard: { text: "Cada tecla é uma altura. As teclas brancas são os sete nomes de nota; cada tecla preta fica entre duas brancas a um tom de distância e leva o nome de ambas (C♯ ou D♭). O padrão de duas teclas pretas e três se repete a cada oitava.", facts: () => [["teclas por oitava", "12 (7 brancas, 5 pretas)"], ['shown', "C3 a C6"]] },
  staff: { text: "Cinco linhas e quatro espaços. Cada linha e cada espaço é um grau da escala; a clave fixa qual letra fica onde.", facts: () => [['lines', '5'], ['spaces', '4'], ['clef', "sol (clave de G)"]] },
  cscale: { text: "C maior usa só as teclas brancas. Seus semitons caem onde as teclas brancas não têm tecla preta entre elas: E–F e B–C.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : 'rest'], ['frequency', a.k >= 0 ? `${f1(T.freq(M.C_SCALE[a.k]))} Hz` : '–']]; } },
  treble: { text: "A clave de sol (clave de G) é um G estilizado cuja espiral circunda a linha que nomeia: G4, o G acima do C central. É usada para vozes e instrumentos mais agudos (soprano, violino, flauta, a mão direita do piano).", facts: () => [['names', "G4 (segunda linha)"], ['lines', M.LINES.treble.map(sh).join(' ')]] },
  bass: { text: "A clave de fá (clave de F) é um F estilizado cujos dois pontos ficam em volta de F3, o F abaixo do C central. É usada para vozes e instrumentos mais graves (baixo, violoncelo, tuba, a mão esquerda do piano).", facts: () => [['names', "F3 (quarta linha)"], ['lines', M.LINES.bass.map(sh).join(' ')]] },
  alto: { text: "Uma clave de dó marca o C central onde suas duas curvas se encontram. Como clave de viola, fica na linha do meio, a clave da viola; movida para a quarta linha, é a clave de tenor.", facts: () => [["viola: linha do meio", 'C4'], ["tenor: quarta linha", 'C4'], ["linhas da clave de viola", M.LINES.alto.map(sh).join(' ')]] },
  walker: { text: "Uma altura, lida de três maneiras: seu lugar na pauta, seu nome na notação científica de alturas (letra, acidente, oitava) e sua frequência. O número da oitava sobe a cada C.", facts: s => { const a = M.walkAt(s); return [['note', T.show(a.n)], ['frequency', `${f1(M.hz(a.n))} Hz`], ['staff', T.parse(a.n).dia >= T.parse('C4').dia && a.k < 5 ? 'treble' : 'bass']]; } },
  kb11: { text: "A mesma altura como tecla. O C central fica perto do meio do teclado do piano; é C4.", facts: () => [["C central", `C4, ${f1(T.freq('C4'))} Hz`], ['A4', `${M.A4_HZ} Hz`]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.d === 'w' ? 'whole' : v.d === 'h' ? 'half' : v.d === 'q' ? 'quarter' : v.d === 'e' ? 'eighth' : 'sixteenth',
    { text: `Uma ${v.name} dura ${v.n === 1 ? "quatro tempos de semínima" : `1/${v.n} de uma semibreve`}. Sua pausa é um silêncio do mesmo tamanho.`, facts: () => [["em uma semibreve", `${v.n}`], ["tempos (tempo de semínima)", `${v.beats}`], ['dotted', `${v.beats * 1.5} beats`]] }])),
  kb13: { text: "Doze semitons formam uma oitava. Entre E e F, e entre B e C, não há tecla preta: essas teclas brancas estão a um semitom de distância.", facts: () => [["semitons por oitava", '12'], ["semitons entre teclas brancas", "E–F, B–C"]] },
  step: { text: "Um semitom: de uma tecla até a seguinte. Um tom: dois semitons, pulando uma tecla.", facts: s => { const p = M.STEPS[M.stepAt(s).k]; return [['from', T.show(p.a)], ['to', T.show(p.b)], ["semitons", `${M.semis(p.a, p.b)}`], ['so', `um passo ${p.kind}`]]; } },
  kb14: { text: "D maior precisa de duas teclas pretas, F♯ e C♯, para manter seus semitons entre os graus 3–4 e 7–8.", facts: () => [['sharps', "F♯, C♯"]] },
  dscale: { text: "D maior: cada letra uma vez, de D a D, com o padrão maior de intervalos. Seus dois sustenidos são sua armadura de clave.", facts: s => { const a = M.scaleAt(s); return [['note', T.show(M.SCALE[a.k])], ['degree', `${a.k % 7 + 1} (${T.DEGREES[a.k % 7]})`]]; } },
  pattern: { text: "Os intervalos da escala maior: T T S T T T S. Semitons entre o 3 e o 4, e entre o 7 e o 8.", facts: () => [['pattern', M.PATTERN.join(' ')], ["semitons", `${M.PATTERN.filter(x => x === 'H').length}`], ["tons inteiros", `${M.PATTERN.filter(x => x === 'W').length}`]] },
  circle: { text: "No sentido horário, cada tonalidade está uma quinta justa acima da anterior e ganha um sustenido; no anti-horário, uma quinta abaixo, ganhando um bemol. Vizinhas diferem por um acidente.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['signature', SIG(k)], ["uma quinta acima", T.keyName(M.CIRCLE[(M.CIRCLE.indexOf(k) + 1) % 12])]]; } },
  sig: { text: "Uma armadura de clave lista seus sustenidos na ordem F C G D A E B, ou seus bemóis na ordem B E A D G C F, nas linhas e espaços onde eles caem na clave.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['accidentals', T.signature(k).map(a => sh(a + '4')).join(' ') || 'none']]; } },
  simple: { text: "Métrica simples: o tempo se divide em duas partes iguais. 2/4, 3/4, 4/4.", facts: () => [['example', '2/4'], ['beat', 'quarter'], ['division', "duas colcheias"]] },
  compound: { text: "Métrica composta: o tempo se divide em três. O tempo é uma nota pontuada. 6/8, 9/8, 12/8.", facts: () => [['example', '6/8'], ['beat', "semínima pontuada"], ['division', "três colcheias"]] },
  meter: { text: "Métrica: divisão, tempo e compasso pulsando juntos. O tempo forte é o mais forte.", facts: s => { const m = M.meterAt(s).m; return [["fórmula de compasso", m.ts], ['meter', `${m.kind} ${m.type}`], ['beats', `${m.beats}`]]; } },
  beats8: { text: "Quatro maneiras comuns de preencher um tempo de semínima. Cada uma soma um tempo.", facts: () => M.PATTERNS.simple.slice(0, 4).map(p => [p.map(v => (v.endsWith('.') ? 'dotted ' : '') + M.VALUES.find(x => x.d === v[0]).name).join(' + '), `${M.patternLen(p)} beat`]) },
  swing: { text: "Swing: colcheias escritas iguais, tocadas longa-curta. A proporção exata depende do estilo e do andamento.", facts: () => [['written', "½ + ½ do tempo"], ["com swing (aproximadamente)", "⅔ + ⅓ do tempo"]] },
  ...Object.fromEntries(M.TEMPO_SHOW.map(t => [t.it, { text: `${t.it[0].toUpperCase() + t.it.slice(1)} com semínima = ${t.bpm}: ${t.bpm} tempos por minuto, um a cada ${(60 / t.bpm).toFixed(2)} segundos.`, facts: () => [["batimentos por minuto", `${t.bpm}`], [`tempos em ${M.RUN.tempo} s`, `${M.tempoBeats(t.bpm)}`]] }])),
  dyn: { text: "Intensidade ao longo do tempo: pianissimo, um crescendo até fortissimo, um piano súbito (subito) e um diminuendo de volta ao pianissimo. As alturas são relativas, não em decibéis.", facts: s => [['now', M.dynWord(M.U(s, 'dynamics'))]] },
  artic: { text: "A articulação dá forma a cada nota: o legato conecta, o tenuto sustenta o valor inteiro, o staccato encurta, o acento e o marcato atacam com mais força.", facts: () => M.ARTIC.map(a => [a.name, a.len >= 0.95 ? "valor inteiro" : a.len < 0.5 ? 'short' : "levemente separadas"]) },
};
