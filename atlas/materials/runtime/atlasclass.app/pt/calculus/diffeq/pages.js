// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const E5 = M.EULER, eu = h => M.euler(h).at(-1)[1];
const eRow = i => { const [x, y] = E5[i], s = M.F(x, y); return `<tr><td>${f(x, 1)}</td><td>${f(y, 3)}</td><td>${f(s, 3)}</td><td>${f(M.H * s, 3)}</td></tr>`; };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Equações diferenciais", sub: "como uma taxa determina uma função",
    body: `
      <p class="lede">Uma equação diferencial diz com que rapidez uma quantidade varia em termos da própria quantidade. Resolvê-la é encontrar a função que varia desse modo.</p>
      <p>A figura é a equação para uma população de peixes em um lago:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = ${M.KL}\,P\left(1 - \frac{P}{${M.L}}\right)`)}</div>
      <p>Em cada ponto (<i>t</i>, <i>P</i>) ela dá uma inclinação, desenhada como um pequeno segmento. Toda solução segue os segmentos. Lagos povoados com ${M.COVER_P0.slice(0, 3).join(', ')} ou ${M.COVER_P0[3]} peixes terminam todos com o mesmo tamanho, ${M.L}, sem que ninguém resolva nada.</p>
      <p>O capítulo escreve essas equações a partir de palavras (7.1), verifica soluções propostas (7.2), as visualiza (7.3, 7.4), avança passo a passo ao longo delas (7.5), as resolve exatamente (7.6, 7.7) e estuda os dois modelos mais importantes, o crescimento exponencial e o logístico (7.8, 7.9).</p>`,
    cam: cam('cover', 19, { az: 24, el: 13, dx: 0.4 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Soluções seguindo um campo de inclinações",
  },
  {
    kicker: '7.1', title: "Modelagem com equações diferenciais", sub: "uma frase sobre uma taxa, escrita como equação",
    body: `
      <p class="lede">“O café esfria a uma taxa proporcional a quanto ele está mais quente que a sala.” Essa frase é uma equação diferencial.</p>
      <p>A taxa é <i>dT</i>/<i>dt</i>; quanto mais quente é <i>T</i> − ${M.ROOM}; proporcional significa um múltiplo constante, negativo porque o café quente esfria:</p>
      <div class="eq">${tex(String.raw`\frac{dT}{dt} = -k\,(T - ${M.ROOM})`)}</div>
      <p>Com <i>k</i> = ${M.KC} por minuto, ela dá a taxa em qualquer temperatura, sem conhecer <i>T</i>(<i>t</i>). A inclinação da tangente vermelha é sempre −${M.KC} vezes a diferença azul.</p>
      <table class="data">
        <tr><th><i>T</i> (°C)</th>${[90, 55, 30, 20].map(T => `<td>${T}</td>`).join('')}</tr>
        <tr><th><i>dT</i>/<i>dt</i> (°C/min)</th>${[90, 55, 30, 20].map(T => `<td>${f(M.coffeeRate(T), 1)}</td>`).join('')}</tr>
      </table>
      <p>Do mesmo modo, “proporcional a √<i>y</i>” é <i>dy</i>/<i>dt</i> = <i>k</i>√<i>y</i>, e “conjuntamente a <i>y</i> e a 100 − <i>y</i>” é <i>ky</i>(100 − <i>y</i>).</p>`,
    cam: cam('coffee', 19, { az: -8 }), lit: 'tangent', look: {}, scene: 'coffee',
    fig: "dT/dt = −0.1(T − 20)",
  },
  {
    kicker: '7.2', title: "Verificação de soluções", sub: "substitua, e os dois lados devem coincidir",
    body: `
      <p class="lede">Uma função é solução se, ao substituí-la na equação, os dois lados ficam iguais para todo <i>x</i> em um intervalo. Um ponto não basta.</p>
      <p>Teste <i>y</i> = <i>x</i> − 1 + 2<i>e</i><sup>−<i>x</i></sup> em <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \frac{dy}{dx} &= 1 - 2e^{-x} \\ x - y &= x - (x - 1 + 2e^{-x}) \\ &= 1 - 2e^{-x} \end{aligned}`)}</div>
      <p>Os lados coincidem, então é uma solução, e <i>y</i>(0) = ${M.Y0} a identifica. Agora <i>y</i> = <i>x</i> + 2<i>e</i><sup>−<i>x</i></sup>: sua derivada é a mesma, 1 − 2<i>e</i><sup>−<i>x</i></sup>, mas <i>x</i> − <i>y</i> = −2<i>e</i><sup>−<i>x</i></sup>. Elas diferem em 1 em toda parte: não é solução.</p>
      <p>Na figura, cada curva traz sua tangente (vermelha, a inclinação que ela tem) e um segmento de inclinação <i>x</i> − <i>y</i> (azul, a inclinação que a equação exige). Na solução, eles ficam um sobre o outro.</p>
      <p>As derivadas segundas funcionam do mesmo modo: <i>y</i> = sen 2<i>x</i> dá <i>y</i>″ = −4 sen 2<i>x</i> = −4<i>y</i>, então resolve <i>y</i>″ = −4<i>y</i>.</p>`,
    cam: cam('verify', 17.5, { az: -6 }), lit: 'deSlopes', look: {}, scene: 'verify',
    fig: "A inclinação coincide com x − y?",
  },
  {
    kicker: '7.3', title: "Esboço de campos de inclinações", sub: "a equação, desenhada ponto a ponto",
    body: `
      <p class="lede">Uma equação diferencial fornece a inclinação em cada ponto. Desenhe um pequeno segmento com essa inclinação em cada ponto de uma grade: isso é um campo de inclinações.</p>
      <p>Para <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>, calcule em cada ponto:</p>
      <table class="data">
        <tr><th>(<i>x</i>, <i>y</i>)</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>(${f(x, 0)}, ${f(y, 0)})</td>`).join('')}</tr>
        <tr><th>inclinação</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>${f(M.F(x, y), 0)}</td>`).join('')}</tr>
      </table>
      <p>Atalhos poupam trabalho. A inclinação é a mesma ao longo de qualquer reta <i>x</i> − <i>y</i> = <i>c</i>: sobre <i>y</i> = <i>x</i>, todo segmento é horizontal (reta tracejada); um passo à direita dela, sobre <i>y</i> = <i>x</i> − 1, toda inclinação vale 1. Andar para a direita aumenta a inclinação, subir a diminui; assim, o canto superior esquerdo é muito inclinado para baixo e o canto inferior direito, muito inclinado para cima.</p>
      <p>Se a equação envolve apenas <i>x</i>, cada coluna de segmentos é paralela; se envolve apenas <i>y</i>, cada linha é.</p>`,
    cam: cam('field', 17.5, { az: 8 }), lit: 'field', look: { trace: 0 }, scene: 'field',
    fig: "O campo de inclinações de dy/dx = x − y",
  },
  {
    kicker: '7.4', title: "Raciocínio com campos de inclinações", sub: "seguindo os segmentos",
    body: `
      <p class="lede">Uma curva solução é tangente ao campo em todos os pontos por onde passa. Comece em um ponto e siga os segmentos.</p>
      <p>A partir de (0, ${M.Y0}), a inclinação é −1, então a curva desce. Ela se achata onde encontra <i>y</i> = <i>x</i>, em (ln 2, ln 2) ≈ (${f(M.XMIN)}, ${f(M.YMIN)}), seu ponto mais baixo, e depois sobe.</p>
      <p>A concavidade também vem da equação. Derive os dois lados em relação a <i>x</i>, lembrando que <i>y</i> depende de <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = 1 - \frac{dy}{dx} = 1 - x + y`)}</div>
      <p>Em (0, ${M.Y0}), isso vale ${f(1 - 0 + M.Y0, 0)} &gt; 0: concavidade para cima. É positivo em todo ponto acima da reta <i>y</i> = <i>x</i> − 1, então toda solução acima dessa reta tem concavidade para cima, e toda solução abaixo dela, para baixo.</p>
      <p>A própria reta (azul) é uma solução e, conforme <i>x</i> cresce, toda outra solução, <i>y</i> = <i>x</i> − 1 + <i>Ce</i><sup>−<i>x</i></sup>, se aproxima dela.</p>`,
    cam: cam('field', 17.5, { az: -8 }), lit: 'solution', look: { trace: 1 }, scene: 'trace',
    fig: "Soluções traçadas pelo campo",
  },
  {
    kicker: "7.5 · BC", title: "Método de Euler", sub: "avançando ao longo de retas tangentes",
    body: `
      <p class="lede">Quando não dá para encontrar a solução exatamente, avance passo a passo. A partir de um ponto conhecido, ande uma pequena distância <i>h</i> ao longo da tangente e calcule de novo a inclinação onde chegou. Com <i>x</i><sub><i>n</i>+1</sub> = <i>x</i><sub><i>n</i></sub> + <i>h</i>:</p>
      <div class="eq">${tex(String.raw`y_{n+1} = y_n + h \cdot f(x_n, y_n)`)}</div>
      <p>Para <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i> a partir de (0, ${M.Y0}) com <i>h</i> = ${M.H}:</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>y</i></th><th>inclinação <i>x</i> − <i>y</i></th><th><i>h</i> · inclinação</th></tr>
        ${[0, 1, 2, 3].map(eRow).join('')}
        <tr><td>${f(E5[4][0], 1)}</td><td>${f(E5[4][1], 3)}</td><td></td><td></td></tr>
      </table>
      <p>Então <i>y</i>(2) ≈ ${f(E5[4][1], 3)}. O valor verdadeiro é 1 + 2<i>e</i><sup>−2</sup> = ${f(M.EXACT_E, 3)}. A estimativa fica abaixo porque a solução tem concavidade para cima (7.4): toda reta tangente fica abaixo da curva.</p>
      <p>Reduzindo o passo pela metade para ${M.HS[1]}, obtém-se ${f(eu(M.HS[1]), 3)}; para ${M.HS[2]}, ${f(eu(M.HS[2]), 3)}. Cada redução pela metade reduz o erro aproximadamente à metade (azul).</p>`,
    cam: cam('euler', 17, { az: 6 }), lit: 'euler', look: {}, scene: 'euler',
    fig: "Método de Euler, h = 0.5, 0.25, 0.125",
  },
  {
    kicker: '7.6', title: "Separação de variáveis", sub: "a solução geral",
    body: `
      <p class="lede">Se <i>dy</i>/<i>dx</i> é uma função de <i>x</i> vezes uma função de <i>y</i>, junte todos os <i>y</i> com <i>dy</i> de um lado, todos os <i>x</i> com <i>dx</i> do outro, e integre os dois lados.</p>
      <p>Resolva <i>dy</i>/<i>dx</i> = <i>y</i> cos <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int \frac{dy}{y} &= \int \cos x\,dx \\ \ln|y| &= \sin x + C \\ y &= Ae^{\sin x} \end{aligned}`)}</div>
      <p>Basta uma constante: as constantes dos dois lados se combinam em uma só. Aplicando a exponencial, obtém-se |<i>y</i>| = <i>e</i><sup><i>C</i></sup><i>e</i><sup>sen <i>x</i></sup>, e o ± e <i>e</i><sup><i>C</i></sup> se fundem em uma única constante <i>A</i>.</p>
      <p>Dividir por <i>y</i> supôs <i>y</i> ≠ 0, então verifique <i>y</i> = 0 separadamente: também é solução (<i>A</i> = 0).</p>
      <p>Confira derivando: <i>Ae</i><sup>sen <i>x</i></sup> · cos <i>x</i> = <i>y</i> cos <i>x</i>. Esta é a <b>solução geral</b>: uma família de curvas, uma para cada <i>A</i>. Aqui <i>A</i> = <i>y</i>(0), porque sen 0 = 0.</p>`,
    cam: cam('sep', 18, { az: -6 }), lit: 'sepLive', look: {}, scene: 'sep',
    fig: "y = Ae^(sen x), para vários A",
  },
  {
    kicker: '7.7', title: "Soluções particulares", sub: "uma curva, e onde ela vive",
    body: `
      <p class="lede">Uma condição inicial escolhe uma curva da família. Encontre a constante logo depois de integrar, antes de isolar <i>y</i>.</p>
      <p>Resolva <i>dy</i>/<i>dx</i> = 2<i>xy</i>² com <i>y</i>(0) = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int y^{-2}\,dy &= \int 2x\,dx \\ -\frac{1}{y} &= x^2 + C \end{aligned}`)}</div>
      <p>Em <i>x</i> = 0, <i>y</i> = 1: −1 = 0 + <i>C</i>, então <i>C</i> = ${M.DOM_C}. Logo −1/<i>y</i> = <i>x</i>² − 1 e</p>
      <div class="eq">${tex(String.raw`y = \frac{1}{1 - x^2}, \qquad -1 < x < 1`)}</div>
      <p>O domínio importa. Uma solução deve ser derivável em um <b>intervalo</b> que contenha o ponto inicial. A fórmula falha em <i>x</i> = ±1, então a solução particular é apenas o trecho do meio. Os trechos cinzas também satisfazem a equação, mas as assíntotas os separam de (0, 1).</p>`,
    cam: cam('dom', 19.5, { az: 6 }), lit: 'domSol', look: {}, scene: 'dom',
    fig: "y = 1/(1 − x²), em −1 < x < 1",
  },
  {
    kicker: '7.8', title: "Modelos exponenciais", sub: "dy/dt = ky",
    body: `
      <p class="lede">Quando uma grandeza varia a uma taxa proporcional a ela mesma, a solução é sempre exponencial:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = ky \quad\Rightarrow\quad y = y_0\,e^{kt}`)}</div>
      <p>(Separe: ∫ <i>dy</i>/<i>y</i> = ∫ <i>k dt</i>, então ln|<i>y</i>| = <i>kt</i> + <i>C</i>.) <i>k</i> &gt; 0 é crescimento, <i>k</i> &lt; 0 é decaimento. Uma cultura de ${M.P0} bactérias dobra a cada ${M.TD} horas:</p>
      <div class="eq">${tex(String.raw`e^{${M.TD}k} = 2 \;\Rightarrow\; k = \frac{\ln 2}{${M.TD}} \approx ${f(M.KG, 4)}`)}</div>
      <p>Após 10 horas, <i>P</i> = ${M.P0}<i>e</i><sup>10<i>k</i></sup> = ${M.P0} · 2<sup>2.5</sup> ≈ ${Math.round(M.grow(10))}. Quando <i>P</i> = ${4 * M.P0}, ela cresce a <i>kP</i> = ${f(M.KG * 4 * M.P0, 1)} bactérias por hora: quanto maior, mais rápido cresce.</p>
      <p>O café de 7.1 também se encaixa: seu excesso <i>D</i> = <i>T</i> − ${M.ROOM} obedece a <i>dD</i>/<i>dt</i> = −${M.KC}<i>D</i>, então <i>T</i> = ${M.ROOM} + ${M.T0 - M.ROOM}<i>e</i><sup>−${M.KC}<i>t</i></sup>, ${f(M.coffee(10), 1)} °C após 10 minutos.</p>`,
    cam: cam('exp', 18.5, { az: -6 }), lit: 'growTangent', look: {}, scene: 'exp',
    fig: "P = 500e^(kt), dobrando a cada 4 h",
  },
  {
    kicker: "7.9 · BC", title: "Modelos logísticos", sub: "crescimento com um teto",
    body: `
      <p class="lede">Populações reais não podem crescer exponencialmente para sempre. A equação logística reduz o crescimento conforme <i>P</i> se aproxima de uma capacidade de suporte <i>L</i>:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = kP\left(1 - \frac{P}{L}\right)`)}</div>
      <p>Leia sem resolver. Para <i>P</i> pequeno, é quase <i>kP</i>: exponencial. Quando <i>P</i> → <i>L</i>, a taxa → 0. Acima de <i>L</i>, a taxa é negativa, então <i>P</i> diminui. <i>P</i> = 0 e <i>P</i> = <i>L</i> são soluções constantes e, para qualquer <i>P</i>(0) &gt; 0, <i>P</i> → <i>L</i>.</p>
      <p>Como função de <i>P</i>, a taxa é uma parábola (abaixo), mais alta no meio entre suas raízes. Assim, o crescimento é mais rápido em <b><i>P</i> = <i>L</i>/2</b>, onde <i>P</i>(<i>t</i>) tem seu ponto de inflexão.</p>
      <p>Um lago comporta no máximo <i>L</i> = ${M.L} peixes; <i>k</i> = ${M.KL} por ano; ele é povoado com ${M.PL0}. O crescimento mais rápido ocorre com ${M.L / 2} peixes, a ${f(M.KL)} · ${M.L / 2}(1 − ½) = ${M.RMAX} peixes por ano. Com a solução <i>P</i> = ${M.L}/(1 + ${M.AL}<i>e</i><sup>−${M.KL}<i>t</i></sup>), isso acontece em <i>t</i> = ln ${M.AL}/${M.KL} ≈ ${f(M.TH)} anos.</p>`,
    cam: cam('logiP', 29, { az: -6, dy: -2.2 }), lit: 'rateNow', look: {}, scene: 'logi',
    fig: "dP/dt = 0.6P(1 − P/1200)",
  },
];

const ff = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = s => {
  const ep = M.eulerPhase(s.c), pts = M.euler(ep.h);
  return { ep, pts, x: M.verifyX(s.c), xt: M.traceX(s.c), tc: M.coffeeT(s.c), tg: M.growT(s.c), tl: M.logiT(s.c) };
};
export const PLATES = {
  coverField: { text: `Cada segmento é a inclinação dP/dt em seu ponto. Ela depende apenas de P, então cada linha de segmentos é paralela: horizontal em P = 0 e P = ${M.L}, mais inclinada em P = ${M.L / 2} e apontando para baixo acima de ${M.L}.`,
    facts: () => [['equation', `dP/dt = ${M.KL}P(1 − P/${M.L})`], ["inclinação em P = 600", `${M.RMAX} por unidade de t`], ["inclinação em P = 1400", ff(M.logiRate(1400), 1)]] },
  coverSols: { text: "Quatro soluções, uma para cada tamanho inicial. Nenhuma cruza outra: por cada ponto passa exatamente uma solução. Todas se estabilizam na capacidade de suporte.",
    facts: s => { const t = M.coverT(s.c); return [['t', ff(t)], ...M.COVER_P0.map(p => [`a partir de P(0) = ${p}`, ff(M.logi(t, p), 0)])]; } },
  coverL: { text: `Sobre a reta P = ${M.L}, a inclinação é zero, então uma população de exatamente ${M.L} permanece ali: uma solução de equilíbrio. Populações abaixo dela sobem até ela; acima dela, descem até ela.`,
    facts: () => [["dP/dt em P = L", '0']] },
  coffeeCurve: { text: `A temperatura do café ao longo de meia hora. Obtida em 7.8: T = ${M.ROOM} + ${M.T0 - M.ROOM}e^(−${M.KC}t). Resfria rápido no início e mais devagar ao se aproximar da temperatura ambiente.`,
    facts: s => { const t = at(s).tc; return [['t', `${ff(t, 1)} min`], ['T', `${ff(M.coffee(t), 1)} °C`]]; } },
  room: { text: `Em T = ${M.ROOM}, o modelo dá dT/dt = 0: café à temperatura ambiente permanece nela. A curva se aproxima dessa reta, mas nunca a alcança.`,
    facts: () => [['T', `${M.ROOM} °C`], ['dT/dt', '0']] },
  gap: { text: "T − 20, o quanto está mais quente que o ambiente. O modelo diz que a taxa de resfriamento é esse valor vezes 0.1, então, conforme a diferença diminui, o resfriamento fica mais lento.",
    facts: s => { const T = M.coffee(at(s).tc); return [["T − 20", `${ff(T - M.ROOM, 1)} °C`], ["× −0.1 = dT/dt", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  tangent: { text: "A reta tangente no instante atual. Sua inclinação é dT/dt, e a equação diferencial a fornece só a partir da temperatura.",
    facts: s => { const t = at(s).tc, T = M.coffee(t); return [['t', `${ff(t, 1)} min`], ['T', `${ff(T, 1)} °C`], ["dT/dt = −0.1(T − 20)", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  good: { text: "A inclinação desta curva é igual a x − y em cada ponto dela, então ela é uma solução. Ela também passa por (0, 1).",
    facts: s => { const x = at(s).x, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))]]; } },
  bad: { text: "Mesma forma, uma unidade acima. Sua inclinação é a mesma da solução, mas, como y é 1 maior, x − y é 1 menor. Os dois lados nunca coincidem.",
    facts: s => { const x = at(s).x, y = M.wrong(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))], ['difference', "1, sempre"]]; } },
  tangents: { text: "Vermelho: a tangente a cada curva, a inclinação que ela realmente tem. As duas curvas são paralelas, então as duas tangentes têm a mesma inclinação, 1 − 2e^(−x).",
    facts: s => { const x = at(s).x; return [['x', ff(x)], ["inclinação de ambas", ff(M.dsol(x))]]; } },
  deSlopes: { text: "Azul: o que a equação exige nos mesmos pontos, uma inclinação de x − y. Na solução, ele fica escondido dentro da tangente vermelha; na outra curva, aponta na direção errada.",
    facts: s => { const x = at(s).x; return [["na solução", ff(M.F(x, M.sol(x)))], ["no candidato", ff(M.F(x, M.wrong(x)))], ["inclinação da tangente", ff(M.dsol(x))]]; } },
  field: { text: "Quarenta e nove segmentos, um em cada ponto inteiro de −3 a 3. Cada um tem inclinação x − y. Ao longo de qualquer reta diagonal x − y = c, todos são paralelos.",
    facts: s => { const n = M.sketchCount(s.c), i = Math.min(n, M.SKETCH_N - 1), x = M.GRID[i % 7], y = M.GRID[6 - Math.floor(i / 7)]; return [['drawn', `${n} of ${M.SKETCH_N}`], ['at', `(${ff(x, 0)}, ${ff(y, 0)})`], ["inclinação x − y", ff(M.F(x, y), 0)]]; } },
  isocline: { text: "Todo ponto com y = x tem inclinação x − y = 0, então as soluções cruzam essa reta apenas onde se achatam: seus pontos mais baixos.",
    facts: () => [["inclinação nela", '0']] },
  straight: { text: "Sobre y = x − 1, a inclinação do campo é x − (x − 1) = 1, e a própria reta tem inclinação 1. Então a reta é uma solução, a que tem C = 0, e toda outra solução se aproxima dela.",
    facts: () => [['C', '0'], ['slope', "1 em toda parte"], ['d²y/dx²', '0']] },
  family: { text: "Soluções a partir de outros pontos iniciais: y = x − 1 + Ce^(−x) para C = 4 e C = −1. A que está acima da reta azul tem concavidade para cima; a que está abaixo, para baixo.",
    facts: () => [["C = 4", "y(0) = 3"], ["C = −1", "y(0) = −2"]] },
  solution: { text: "A solução que passa por (0, 1), traçada: tangente a todo segmento que encontra. Ela desce, se achata em y = x e sobe em direção a y = x − 1.",
    facts: s => { const x = at(s).xt, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = x − y", ff(M.F(x, y))], ["d²y/dx² = 1 − x + y", ff(1 - x + y)]]; } },
  lowest: { text: "Onde a solução encontra y = x, sua inclinação é 0. Sua derivada segunda ali é 1 − 0 = 1 > 0, então é um mínimo.",
    facts: () => [["x = ln 2", ff(M.XMIN, 4)], ['y', ff(M.YMIN, 4)], ['dy/dx', '0'], ['d²y/dx²', '1']] },
  eField: { text: "O mesmo campo de 7.3, em tom suave. O método de Euler lê um segmento a cada passo, no ponto a que chegou.",
    facts: () => [['equation', "dy/dx = x − y"]] },
  exact: { text: `A solução verdadeira y = x − 1 + 2e^(−x). Ela tem concavidade para cima em todo o intervalo, então todo passo tangente fica abaixo dela.`,
    facts: () => [['y(2)', ff(M.EXACT_E, 4)]] },
  euler: { text: "Cada passo vermelho segue a tangente no seu início por uma distância h; depois, uma nova inclinação é lida. Passos menores acompanham melhor a curva.",
    facts: s => { const { ep, pts } = at(s), k = Math.min(Math.floor(ep.shown), ep.n), [x, y] = pts[k]; return [['h', `${ep.h}`], ["passos desenhados", `${k} of ${ep.n}`], ['at', `(${ff(x, 3)}, ${ff(y, 3)})`], ["estimativa de y(2)", ff(pts[ep.n][1], 4)]]; } },
  table: { text: "Os quatro passos da tabela, com h = 0.5, mantidos em cinza. Seus vértices são as linhas: (0, 1), (0.5, 0.5), (1, 0.5), (1.5, 0.75), (2, 1.125).",
    facts: () => M.EULER.map(([x, y]) => [`x = ${x}`, `y ≈ ${y}`]) },
  error: { text: "A diferença em x = 2 entre o valor verdadeiro e a estimativa. Ela cai aproximadamente pela metade cada vez que h é dividido por dois.",
    facts: s => { const { ep, pts } = at(s); return [['h', `${ep.h}`], ['estimate', ff(pts[ep.n][1], 4)], ['true', ff(M.EXACT_E, 4)], ['error', ff(M.EXACT_E - pts[ep.n][1], 4)]]; } },
  sepField: { text: "O campo de dy/dx = y cos x. Horizontal no eixo x (y = 0) e onde cos x = 0, em x = ±π/2, 3π/2, …",
    facts: () => [["horizontal em", "y = 0, x = π/2 + nπ"]] },
  sepFamily: { text: "A solução geral y = Ae^(sin x), desenhada para A = ±0.5, ±1, ±1.5. Cada uma é A vezes a mesma onda; elas nunca se cruzam.",
    facts: () => [['A', '±0.5, ±1, ±1.5'], ['period', '2π']] },
  sepLive: { text: "Um membro da família, com A percorrendo seus valores. Onde cruza o eixo y, y = A, pois sin 0 = 0. A = 0 dá a solução y = 0.",
    facts: s => { const A = M.sepC(s.c); return [["A = y(0)", ff(A)], ['highest', `${ff(A * Math.E)} em x = π/2`], ['lowest', `${ff(A / Math.E)} em x = −π/2`]]; } },
  domSol: { text: "A solução particular: o trecho de y = 1/(1 − x²) que passa por (0, 1). Ela cresce sem limite quando x se aproxima de ±1, então não pode ser continuada além desses pontos.",
    facts: s => { const x = M.domX(s.c), y = M.domSol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = 2xy²", ff(2 * x * y * y)]]; } },
  outside: { text: "Para |x| > 1, a mesma fórmula satisfaz dy/dx = 2xy², mas esses trechos não estão ligados ao ponto inicial, então não fazem parte desta solução.",
    facts: () => [["y em x = 2", ff(M.domSol(2), 3)], ["parte da solução?", 'no']] },
  asymptotes: { text: "Onde 1 − x² = 0, a solução não está definida. O intervalo da solução particular termina na primeira interrupção de cada lado de x = 0.",
    facts: () => [['at', "x = −1 e x = 1"], ['domain', "−1 < x < 1"]] },
  start: { text: "A condição inicial y(0) = 1 determina a constante: −1/1 = 0² + C, logo C = −1.",
    facts: () => [['x', '0'], ['y', '1'], ['C', `${M.DOM_C}`.replace('-', '−')]] },
  growCurve: { text: `P = ${M.P0}e^(kt) com k = ln 2/${M.TD}. Exponencial: cresce pelo mesmo fator em tempos iguais.`,
    facts: s => { const t = at(s).tg; return [['t', `${ff(t, 1)} h`], ['P', ff(M.grow(t), 0)]]; } },
  doubling: { text: `A cada ${M.TD} horas, P dobra, qualquer que seja seu tamanho: ${M.P0}, ${2 * M.P0}, ${4 * M.P0}, ${8 * M.P0}. O tempo de duplicação é ln 2/k.`,
    facts: () => [["tempo de duplicação", `${M.TD} h`], ["k = ln 2/4", ff(M.KG, 4)]] },
  growTangent: { text: "A inclinação da tangente é dP/dt = kP: proporcional à altura do ponto, então a curva fica mais íngreme à medida que sobe.",
    facts: s => { const t = at(s).tg, P = M.grow(t); return [['P', ff(P, 0)], ["dP/dt = kP", `${ff(M.KG * P, 1)} por hora`]]; } },
  logiCurve: { text: `A curva logística: lenta no início, mais rápida em P = ${M.L / 2}, depois se estabiliza em ${M.L}. Tem forma de S, com o ponto de inflexão na metade da altura.`,
    facts: s => { const t = at(s).tl; return [['t', `${ff(t)} years`], ['P', ff(M.logi(t), 0)]]; } },
  carrying: { text: `A capacidade de suporte. dP/dt = 0 quando P = ${M.L}, então P se aproxima dessa reta quando t → ∞.`,
    facts: () => [['L', `${M.L}`], ["lim P(t)", `${M.L}`]] },
  half: { text: `Metade da capacidade de suporte, ${M.L / 2} peixes. A curva a cruza no seu ponto mais íngreme (azul), em t = ln ${M.AL}/${M.KL}.`,
    facts: () => [['P', `${M.L / 2}`], ['t', `${ff(M.TH, 3)} years`], ['dP/dt', `${M.RMAX} fish/year`]] },
  logiTangent: { text: "A tangente no instante atual. Sua inclinação é kP(1 − P/L): pequena nas duas extremidades, máxima em L/2.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`]]; } },
  rateCurve: { text: `dP/dt em função de P: a parábola 0.6P(1 − P/1200), nula em P = 0 e P = ${M.L}, com máximo no ponto médio, P = ${M.L / 2}.`,
    facts: () => [['zeros', `P = 0, ${M.L}`], ['max', `${M.RMAX} em P = ${M.L / 2}`]] },
  rateNow: { text: "O ponto vermelho é a população atual, lida na parábola da taxa. Ele se move para a direita conforme P cresce: sobe pela parábola enquanto P < 600 e desce depois.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`], ["o crescimento é", P < M.L / 2 ? "acelerando" : "desacelerando"]]; } },
};
