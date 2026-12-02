// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const L = M.LAD;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Leis de Kirchhoff", sub: "correntes em um nó, tensões em uma malha",
    body: `
      <p class="lede">A lei de Ohm descreve um elemento. Duas leis de 1845, devidas a Gustav Kirchhoff, descrevem como os elementos se ligam: a carga não se acumula em uma junção, e a energia não é ganha ao percorrer um caminho fechado.</p>
      <p>A figura é o circuito a que este capítulo sempre volta, uma <b>escada</b>: uma fonte de ${L.V} V, depois ${L.R1} Ω em série, depois ${L.R2} Ω para o terra, ${L.R3} Ω na transversal e ${L.R4} Ω para baixo. Suas tensões de nó, em azul, são ${g(M.V1)}, ${g(M.V2)} e ${g(M.V3)} V. O restante do capítulo mostra como encontrá-las.</p>
      <ul class="rules">
        <li><b>nós, ramos e malhas</b>: o vocabulário;</li>
        <li>a <b>lei de Kirchhoff das correntes</b> (LKC) e a <b>lei das tensões</b> (LKT);</li>
        <li>resistores em <b>série</b> e em <b>paralelo</b>, e os <b>divisores de tensão</b> e <b>de corrente</b>;</li>
        <li>a redução de uma rede a uma só <b>resistência equivalente</b>, e a transformação <b>Δ–Y</b> para redes que não são nem série nem paralelo.</li>
      </ul>`,
    cam: cam('open', 15, { az: -8, el: 4 }), lit: 'opLadder', look: {}, scene: 'open',
    fig: "O circuito em escada",
  },
  {
    kicker: '2.1', title: "Nós, ramos e malhas", sub: "as palavras para descrever como um circuito é ligado",
    body: `
      <p class="lede">Um <b>ramo</b> é um único elemento de dois terminais. Um <b>nó</b> é um ponto onde ramos se conectam; tudo o que é ligado por fio ideal é um só nó, por mais longo que seja o fio. Uma <b>malha fechada</b> (laço) é qualquer caminho fechado que não passa por nenhum nó duas vezes.</p>
      <p>A escada tem <i>b</i> = ${M.COUNT.b} ramos (a fonte e quatro resistores) e <i>n</i> = ${M.COUNT.n} nós: 1, 2, 3 e o fio de baixo, que é todo um só nó. O nó de baixo é escolhido como <b>terra</b>, a referência de 0 V.</p>
      <p>Nem todo laço traz informação nova. O número de laços <b>independentes</b> é</p>
      <div class="eq">${tex(String.raw`l = b - n + 1 = ${M.COUNT.b} - ${M.COUNT.n} + 1 = ${M.LOOPS}`)}</div>
      <p>Em um circuito planar (desenhado sem fios se cruzando), os laços independentes podem ser tomados como as <b>malhas</b>, as janelas vazias do desenho: aqui, os dois laços azuis. O laço externo em volta de toda a escada é um terceiro laço, mas é a soma das duas malhas.</p>
      <p>Assim, a escada tem ${M.COUNT.n - 1} equações de nó independentes (uma por nó, exceto a referência) e ${M.LOOPS} equações de laço independentes: ${M.COUNT.b} no total, uma para cada uma das ${M.COUNT.b} correntes de ramo desconhecidas.</p>`,
    cam: cam('nodes', 15, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodes',
    fig: "Seus nós, ramos e malhas",
  },
  {
    kicker: '2.2', title: "Lei de Kirchhoff das correntes", sub: "o que entra em um nó sai dele",
    body: `
      <p class="lede"><b>LKC:</b> a soma algébrica das correntes que saem de qualquer nó é zero. De modo equivalente, a corrente que entra é igual à que sai.</p>
      <div class="eq">${tex(String.raw`\sum_{k} i_k = 0`)}</div>
      <p>Isso vale porque a carga se conserva e um nó não pode armazená-la. Contando as correntes que saem como positivas e as que entram como negativas, no nó 2 da escada:</p>
      <div class="eq">${tex(String.raw`-${g(M.I1)} + ${g(M.I2)} + ${g(M.I3)} = 0`)}</div>
      <p>Os ${g(M.I1)} A que chegam por ${L.R1} Ω se dividem: ${g(M.I2)} A descem por ${L.R2} Ω e ${g(M.I3)} A seguem por ${L.R3} Ω. Na figura, o fluxo interno de carga passa por ${L.R2} Ω e o fluxo externo por ${L.R3} e ${L.R4} Ω; ambos compartilham a fonte e ${L.R1} Ω.</p>
      <p>A LKC também vale para qualquer superfície fechada desenhada em volta de parte de um circuito (um <b>supernó</b>): tudo o que cruza a fronteira soma zero. Em volta dos nós 2 e 3 juntos, entram ${g(M.I1)} A e saem ${g(M.I2)} + ${g(M.I3)} A por ${L.R2} e ${L.R4} Ω.</p>
      <p>Duas consequências: elementos em <b>série</b> (um depois do outro, sem mais nada no nó entre eles) são percorridos pela mesma corrente; e uma fonte de corrente não pode ser colocada em série com um circuito aberto.</p>`,
    cam: cam('kcl', 15, { az: -6 }), lit: 'kclNode', look: {}, scene: 'kcl',
    fig: "Correntes se encontrando no nó 2",
  },
  {
    kicker: '2.3', title: "Lei de Kirchhoff das tensões", sub: "em qualquer laço, as tensões somam zero",
    body: `
      <p class="lede"><b>LKT:</b> a soma algébrica das tensões ao longo de qualquer laço fechado é zero.</p>
      <div class="eq">${tex(String.raw`\sum_{k} v_k = 0`)}</div>
      <p>Isso vale porque uma tensão é uma diferença de potencial: percorra um laço e você termina onde começou, no mesmo potencial. O gráfico acompanha o potencial enquanto o caminhante azul percorre o laço externo no sentido horário: sobe ${L.V} V pela fonte e depois desce por cada resistor.</p>
      <div class="eq">${tex(String.raw`-${L.V} + ${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} = 0`)}</div>
      <p>A queda em cada resistor é <i>iR</i>: ${g(M.I1)} A × ${L.R1} Ω = ${g(M.V1 - M.V2)} V, ${g(M.I3)} A × ${L.R3} Ω = ${g(M.V2 - M.V3)} V e ${g(M.I3)} A × ${L.R4} Ω = ${g(M.V3)} V. Os fios ideais não acrescentam nada: o gráfico fica plano ao longo deles.</p>
      <p>Uma regra de sinais mantém a soma correta: ao percorrer, some uma tensão quando entrar pelo terminal − e sair pelo + (uma elevação), e subtraia quando entrar primeiro pelo + (uma queda). Percorrer o laço em qualquer sentido dá a mesma equação, com o sinal trocado.</p>
      <p>Duas consequências: elementos em <b>paralelo</b> (ligados entre os mesmos dois nós) têm a mesma tensão; e uma fonte de tensão não pode ser colocada sobre um curto-circuito.</p>`,
    cam: cam('kvl', 24, { az: 6, dx: -0.2 }), lit: 'kvlCurve', look: {}, scene: 'kvl',
    fig: "Um percurso pelo laço externo",
  },
  {
    kicker: '2.4', title: "Resistores em série e o divisor de tensão", sub: "uma corrente, tensão compartilhada",
    body: `
      <p class="lede">Resistores em série são percorridos por uma só corrente <i>i</i>, então a LKT dá <i>v</i> = <i>iR</i><sub>1</sub> + <i>iR</i><sub>2</sub> + ⋯: eles agem como um único resistor de</p>
      <div class="eq">${tex(String.raw`R_{\text{eq}} = R_1 + R_2 + \cdots + R_N`)}</div>
      <p>A tensão da fonte é dividida em proporção à resistência. Sobre <i>R</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{R_2}{R_1 + R_2}\,v_s`)}</div>
      <p>Este é o <b>divisor de tensão</b>, um dos resultados mais usados em eletrônica. Com <i>v<sub>s</sub></i> = ${M.DIV.V} V, <i>R</i><sub>1</sub> = ${M.DIV.R1} kΩ e <i>R</i><sub>2</sub> = ${M.DIV.R2} kΩ:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{${M.DIV.R2}}{${M.DIV.R1} + ${M.DIV.R2}}(${M.DIV.V}) = ${g(M.VOUT)}\ \text{V}`)}</div>
      <p>Na figura, <i>R</i><sub>2</sub> varia de ${g(0.25)} a 10 kΩ. <i>v</i><sub>saída</sub> é metade da fonte quando <i>R</i><sub>2</sub> = <i>R</i><sub>1</sub>, e se aproxima da fonte inteira conforme <i>R</i><sub>2</sub> cresce. Um potenciômetro (um resistor com contato deslizante) é um divisor cuja razão é ajustada à mão.</p>
      <p>A fórmula supõe que nada puxa corrente da saída. Uma carga sobre <i>R</i><sub>2</sub> fica em paralelo com ele e reduz <i>v</i><sub>saída</sub>; o Capítulo 4 mostra como levar isso em conta.</p>`,
    cam: cam('divider', 23, { az: -6 }), lit: 'dvCurve', look: {}, scene: 'divider',
    fig: "Um divisor e sua saída",
  },
  {
    kicker: '2.5', title: "Resistores em paralelo e o divisor de corrente", sub: "uma tensão, corrente compartilhada",
    body: `
      <p class="lede">Resistores em paralelo compartilham uma só tensão <i>v</i>, então a LKC dá <i>i</i> = <i>v</i>/<i>R</i><sub>1</sub> + <i>v</i>/<i>R</i><sub>2</sub> + ⋯. As condutâncias se somam:</p>
      <div class="eq">${tex(String.raw`\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_1 \parallel R_2 = \frac{R_1R_2}{R_1 + R_2}`)}</div>
      <p>O equivalente é sempre menor que o menor resistor do grupo. A corrente que chega é dividida em proporção à <b>condutância</b>, então o resistor menor fica com a maior parte. Para dois resistores:</p>
      <div class="eq">${tex(String.raw`i_1 = \frac{R_2}{R_1 + R_2}\,i \qquad i_2 = \frac{R_1}{R_1 + R_2}\,i`)}</div>
      <p>Note a inversão: <i>i</i><sub>1</sub> tem <i>R</i><sub>2</sub> em cima. Na figura, ${M.CDIV.I} A entram em ${M.CDIV.Ra} Ω ∥ ${M.CDIV.Rb} Ω = ${g(M.CDIV_REQ)} Ω, então a tensão é ${g(M.CDIV_V)} V e</p>
      <div class="eq">${tex(String.raw`i_{${M.CDIV.Ra}\Omega} = \frac{${M.CDIV.Rb}}{${M.CDIV.Ra} + ${M.CDIV.Rb}}(${M.CDIV.I}) = ${g(M.IA)}\ \text{A} \qquad i_{${M.CDIV.Rb}\Omega} = ${g(M.IB)}\ \text{A}`)}</div>
      <p>O dobro da condutância, o dobro da corrente: o fluxo vermelho de carga se move duas vezes mais rápido que o azul.</p>`,
    cam: cam('cdivider', 15, { az: 6 }), lit: 'cdA', look: {}, scene: 'cdivider',
    fig: "Um divisor de corrente",
  },
  {
    kicker: '2.6', title: "Resistência equivalente", sub: "reduzindo uma rede série-paralelo",
    body: `
      <p class="lede">Uma rede construída apenas com associações em série e em paralelo pode ser reduzida, um passo de cada vez, a um único resistor. Trabalhe a partir da extremidade mais distante da fonte.</p>
      <ol class="rules">
        <li><i>R</i><sub>3</sub> e <i>R</i><sub>4</sub> são percorridos pela mesma corrente: série, ${L.R3} + ${L.R4} = ${M.R34} Ω.</li>
        <li>Esses ${M.R34} Ω e <i>R</i><sub>2</sub> compartilham os nós 2 e terra: paralelo, ${L.R2} ∥ ${M.R34} = ${g(M.R234)} Ω.</li>
        <li>Esse resultado e <i>R</i><sub>1</sub>: série, ${L.R1} + ${g(M.R234)} = <b>${g(M.REQ)} Ω</b>.</li>
      </ol>
      <p>A fonte enxerga ${g(M.REQ)} Ω, então fornece ${L.V}/${g(M.REQ)} = ${g(M.I1)} A. Agora expanda de volta, usando os divisores:</p>
      <ul class="rules">
        <li>o nó 2 está em ${g(M.I1)} × ${g(M.R234)} = ${g(M.V2)} V (ou pelo divisor, ${L.V} × ${g(M.R234)}/${g(M.REQ)});</li>
        <li>o divisor de corrente divide ${g(M.I1)} A em ${g(M.I2)} A por ${L.R2} Ω e ${g(M.I3)} A por ${L.R3} e ${L.R4} Ω;</li>
        <li>o nó 3 está em ${g(M.I3)} × ${L.R4} = ${g(M.V3)} V.</li>
      </ul>
      <p>Esses são os números que a LKC e a LKT verificaram nas páginas anteriores. Quando uma rede não se reduz dessa maneira (uma ponte, por exemplo), use a transformação Δ–Y da próxima página ou os métodos sistemáticos do Capítulo 3.</p>`,
    cam: cam('reduce', 26, { az: -4 }), lit: 'rdEq', look: {}, scene: 'reduce',
    fig: "A escada, reduzida em três passos",
  },
  {
    kicker: '2.7', title: "Transformações delta–estrela", sub: "quando os resistores não estão nem em série nem em paralelo",
    body: `
      <p class="lede">Três resistores ligados em triângulo (um <b>Δ</b>, ou pi) entre os nós a, b e c podem ser substituídos por três ligados em um ponto central (uma <b>Y</b>, ou estrela) sem mudar nada do que se vê a partir desses nós.</p>
      <p>Dê a cada resistor do Δ o nome do nó que ele enfrenta: <i>R<sub>a</sub></i> fica entre b e c. Então cada braço da Y é o produto dos dois resistores do Δ ao lado do seu nó dividido pela soma dos três:</p>
      <div class="eq">${tex(String.raw`R_1 = \frac{R_bR_c}{R_a + R_b + R_c} \quad R_2 = \frac{R_cR_a}{R_a + R_b + R_c} \quad R_3 = \frac{R_aR_b}{R_a + R_b + R_c}`)}</div>
      <p>Para o Δ de ${M.DELTA.Ra}, ${M.DELTA.Rb} e ${M.DELTA.Rc} Ω (soma ${M.DELTA.Ra + M.DELTA.Rb + M.DELTA.Rc} Ω): <i>R</i><sub>1</sub> = ${g(M.Y.R1)}, <i>R</i><sub>2</sub> = ${g(M.Y.R2)}, <i>R</i><sub>3</sub> = ${g(M.Y.R3)} Ω.</p>
      <p>Confira a partir de a e b. No Δ, <i>R<sub>c</sub></i> está em paralelo com <i>R<sub>a</sub></i> + <i>R<sub>b</sub></i>: ${M.DELTA.Rc} ∥ ${M.DELTA.Ra + M.DELTA.Rb} = ${g(M.RAB_DELTA)} Ω. Na Y, <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = ${g(M.RAB_Y)} Ω. O mesmo valor.</p>
      <p>A transformação inversa, de Y para Δ, divide em vez disso: cada resistor do Δ é a soma dos produtos dois a dois dos braços da Y dividida pelo braço da Y oposto a ele, ${tex.inline(String.raw`R_a = (R_1R_2 + R_2R_3 + R_3R_1)/R_1`)}. Uma rede equilibrada é a mais simples de todas: um Δ de três resistores iguais <i>R</i> é uma Y de <i>R</i>/3 (${M.EQUAL.R} Ω se torna ${M.EQUAL.Y} Ω).</p>
      <p>A transformação abre caminho para os circuitos em ponte, como a ponte de Wheatstone usada para medir uma resistência desconhecida: troque um Δ nela por uma Y e a rede passa a ser série-paralelo.</p>`,
    cam: cam('deltay', 23, { az: 5 }), lit: 'dyY', look: {}, scene: 'deltay',
    fig: "Um Δ e sua Y equivalente",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opLadder: { text: "Uma fonte e quatro resistores. Azul: a tensão de cada nó acima do terra.", facts: () => [["nó 1", `${g(M.V1)} V`], ["nó 2", `${g(M.V2)} V`], ["nó 3", `${g(M.V3)} V`]] },
  ndBranches: { text: "Cada elemento é um ramo: a fonte e os quatro resistores.", facts: () => [["ramos b", `${M.COUNT.b}`]] },
  ndNodes: { text: "Os pontos vermelhos marcam os nós. Os dois de baixo estão no mesmo fio, então são um só nó: o terra.", facts: () => [["nós n", `${M.COUNT.n}`], ["equações da LKC", `${M.COUNT.n - 1}`]] },
  ndLoops: { text: "As duas malhas. Suas equações da LKT são independentes; a de qualquer outro laço é a soma delas.", facts: () => [["b − n + 1", `${M.LOOPS}`]] },
  kclLadder: { text: "Dois fluxos de carga: o interno por R₂, o externo por R₃ e R₄.", facts: () => [["por R₁", `${g(M.I1)} A`]] },
  kclNode: { text: "Nó 2. O que chega por R₁ sai por R₂ e R₃.", facts: () => [['in', `${g(M.I1)} A`], ['out', `${g(M.I2)} + ${g(M.I3)} A`], ["soma das que saem", '0']] },
  kclArrows: { text: "Sentidos de referência das três correntes no nó 2.", facts: () => [['i₁', `${g(M.I1)} A`], ['i₂', `${g(M.I2)} A`], ['i₃', `${g(M.I3)} A`]] },
  kvlLadder: { text: "O laço externo: pela fonte, R₁, R₃ e R₄.", facts: () => [['drops', `${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} V`], ['source', `${L.V} V`]] },
  kvlWalker: { text: "O caminhante percorre o laço externo no sentido horário a cada ciclo.", facts: s => [["potencial aqui", `${r(M.walkV(M.walkS(s.c)))} V`]] },
  kvlCurve: { text: "Potencial em função da distância percorrida: sobe pela fonte, desce por cada resistor, plano ao longo dos fios. Termina onde começou.", facts: () => [['rise', `${L.V} V`], ["queda total", `${g(M.V1)} V`]] },
  kvlNow: { text: "O potencial do caminhante, acima do terra.", facts: s => [['potential', `${r(M.walkV(M.walkS(s.c)))} V`]] },
  dvSrc: { text: "A fonte sobre o par em série.", facts: () => [['v_s', `${M.DIV.V} V`]] },
  dvR1: { text: "O resistor fixo.", facts: () => [['R₁', `${M.DIV.R1} kΩ`]] },
  dvR2: { text: "O resistor variável. Sua parte dos 24 V é R₂/(R₁ + R₂).", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  dvOut: { text: "Os terminais de saída, sobre R₂. Nada está ligado, então nenhuma corrente é puxada.", facts: s => [['v_out', `${r(M.vout(M.r2(s.c)))} V`]] },
  dvCurve: { text: "v_saída em função de R₂. Metade da fonte em R₂ = R₁; nunca chega a 24 V.", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  cdSrc: { text: "Uma fonte de corrente ideal: 6 A, qualquer que seja a tensão.", facts: () => [['i', `${M.CDIV.I} A`], ["v sobre ela", `${g(M.CDIV_V)} V`]] },
  cdA: { text: "O resistor menor, então a maior parte.", facts: () => [['R', `${M.CDIV.Ra} Ω`], ['i', `${g(M.IA)} A`]] },
  cdB: { text: "O dobro da resistência, metade da corrente.", facts: () => [['R', `${M.CDIV.Rb} Ω`], ['i', `${g(M.IB)} A`]] },
  cdWires: { text: "Os dois resistores ficam entre os mesmos dois nós.", facts: () => [['v', `${g(M.CDIV_V)} V`], ['R_eq', `${g(M.CDIV_REQ)} Ω`]] },
  rdFull: { text: "Etapa 1: a escada como foi montada.", facts: () => [["R₁ … R₄", `${L.R1}, ${L.R2}, ${L.R3}, ${L.R4} Ω`]] },
  rdSeries: { text: "Etapa 2: R₃ e R₄ em série.", facts: () => [["R₃ + R₄", `${M.R34} Ω`]] },
  rdPar: { text: "Etapa 3: esse resultado em paralelo com R₂.", facts: () => [[`${L.R2} ∥ ${M.R34}`, `${g(M.R234)} Ω`]] },
  rdEq: { text: "Etapa 4: um só resistor. A fonte enxerga R_eq e fornece V/R_eq.", facts: () => [['R_eq', `${g(M.REQ)} Ω`], ['i', `${g(M.I1)} A`]] },
  dyDelta: { text: "O Δ: cada resistor com o nome do nó à sua frente.", facts: () => [['R_a', `${M.DELTA.Ra} Ω`], ['R_b', `${M.DELTA.Rb} Ω`], ['R_c', `${M.DELTA.Rc} Ω`]] },
  dyY: { text: "A Y equivalente. Cada braço é o produto dos dois resistores do Δ ao lado do seu nó, dividido pela soma.", facts: () => [['R₁', `${g(M.Y.R1)} Ω`], ['R₂', `${g(M.Y.R2)} Ω`], ['R₃', `${g(M.Y.R3)} Ω`]] },
  dyNodes: { text: "Os três terminais. Entre quaisquer dois, o Δ e a Y medem o mesmo valor.", facts: () => [["R_ab (Δ)", `${g(M.RAB_DELTA)} Ω`], ["R_ab (Y)", `${g(M.RAB_Y)} Ω`]] },
};
