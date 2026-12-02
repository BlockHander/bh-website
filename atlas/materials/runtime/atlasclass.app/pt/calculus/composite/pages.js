// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex(s), ti = s => tex.inline(s);
const G = M.GEAR;
// worked numbers
const U0 = M.g(M.X0), GP0 = M.gp(M.X0), FP0 = M.fp(U0), HP0 = M.hp(M.X0);
const CS0 = M.circSlope(...M.P0), CY0 = M.circY2(...M.P0);
const FS0 = M.folSlope(...M.FOL_P);
const DINV = 1 / M.invp(M.IA);
const S06 = M.asinp(M.TX), T06 = M.atanp(M.TX);
const QP2 = M.qp(M.SX);
const sd = n => M.sd(n, M.HX);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Funções compostas, implícitas e inversas", sub: "a regra da cadeia e suas parentes",
    body: `
      <p class="lede">A maioria das funções é construída ao aplicar uma função dentro de outra. Suas derivadas vêm de uma única regra: as taxas de variação se multiplicam ao longo da cadeia.</p>
      <p>Gire a engrenagem grande uma vez e a engrenagem pequena do eixo do meio gira ${M.DU_DX} vezes; esse eixo gira a última engrenagem ${M.DY_DU} vezes a cada volta sua. Assim, a última engrenagem gira ${M.DU_DX} × ${M.DY_DU} = ${M.DY_DX} vezes mais rápido que a primeira.</p>
      <p>Essa é a <b>regra da cadeia</b>. O resto do capítulo a usa para derivar curvas que nem são funções (<b>derivação implícita</b>), para achar a inclinação de uma <b>inversa</b> sem ter uma fórmula para ela e para calcular derivadas de derivadas.</p>`,
    cam: { target: [ST.gears - 0.95, -0.35, 0], az: 24, el: 16, dist: 19 }, lit: 'gearX', look: {}, scene: 'gears',
    fig: "Um trem de engrenagens: as taxas se multiplicam",
  },
  {
    kicker: '3.1', title: "A regra da cadeia", sub: "as taxas se multiplicam",
    body: `
      <p class="lede">Se <i>y</i> depende de <i>u</i> e <i>u</i> depende de <i>x</i>, então <i>y</i> varia com <i>x</i> segundo o produto das duas taxas.</p>
      <p>Conte os dentes. Os ${G.Nx} dentes da engrenagem <i>x</i> empurram ${G.Nx} dentes do pinhão de ${G.Nu} dentes, então <i>du</i>/<i>dx</i> = ${G.Nx}/${G.Nu} = ${M.DU_DX}. A engrenagem de ${G.Nu2} dentes do eixo <i>u</i> move a engrenagem <i>y</i> de ${G.Ny} dentes: <i>dy</i>/<i>du</i> = ${M.DY_DU}.</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = ${M.DY_DU}\cdot ${M.DU_DX} = ${M.DY_DX}`)}</div>
      <p>Em notação de função, para <i>y</i> = <i>f</i>(<i>g</i>(<i>x</i>)):</p>
      <div class="eq">${t(String.raw`\frac{d}{dx}\,f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)`)}</div>
      <p>A derivada da função externa, <b>calculada na interna</b>, vezes a derivada da interna. Por exemplo, ${ti(String.raw`\frac{d}{dx}(x^2+1)^{5} = 5(x^2+1)^4\cdot 2x`)}.</p>
      <p>Engrenagens giram com taxas constantes; a maioria das cadeias não. A regra continua valendo em cada instante, com cada taxa tomada onde a cadeia está naquele momento.</p>`,
    cam: { target: [ST.gears - 0.95, -0.4, 0], az: -8, el: 6, dist: 20 }, lit: 'gearU', look: {}, scene: 'gears',
    fig: "du/dx = 3, dy/du = 2, dy/dx = 6",
  },
  {
    kicker: '3.2', title: "A regra da cadeia em um gráfico", sub: "uma inclinação a partir de duas",
    body: `
      <p class="lede">Para <i>h</i>(<i>x</i>) = sen(<i>x</i>²), a função interna é <i>u</i> = <i>x</i>² e a externa é sen <i>u</i>. O ponto vermelho se move nos três gráficos ao mesmo tempo.</p>
      <div class="eq">${t(String.raw`h'(x) = \cos(x^2)\cdot 2x`)}</div>
      <p>Em <i>x</i> = ${M.X0}:</p>
      <table class="data">
        <tr><td>interna, <i>u</i> = ${M.X0}² = ${U0}</td><td><i>g</i>′(${M.X0}) = 2(${M.X0}) = ${f(GP0)}</td></tr>
        <tr><td>externa, em <i>u</i> = ${U0}</td><td><i>f</i>′(${U0}) = cos ${U0} = ${f(FP0, 3)}</td></tr>
        <tr><td>composta</td><td><i>h</i>′(${M.X0}) = ${f(FP0, 3)} × ${f(GP0)} = ${f(HP0, 3)}</td></tr>
      </table>
      <p>Dois erros a evitar: <i>f</i>′ deve ser calculada em <i>g</i>(<i>x</i>), não em <i>x</i>; e esquecer o fator 2<i>x</i> dá cos(<i>x</i>²), a inclinação do gráfico do meio, não a do correto.</p>
      <p>Onde <i>x</i>² = π/2, o gráfico do meio é horizontal, então o da direita também: <i>h</i> tem um máximo em <i>x</i> = √(π/2) = ${f(Math.sqrt(Math.PI / 2), 3)}.</p>`,
    cam: { target: [ST.chain + 0.1, 0.25, 0], az: 0, el: 3, dist: 36 }, lit: 'comp', look: {}, scene: 'chain',
    fig: "u = x², y = sen u, y = sen(x²)",
  },
  {
    kicker: '3.3', title: "Derivação implícita", sub: "uma inclinação sem isolar y",
    body: `
      <p class="lede">A circunferência <i>x</i>² + <i>y</i>² = ${M.R * M.R} não é o gráfico de uma única função, mas tem uma tangente em cada ponto. Derive os dois lados em relação a <i>x</i>, tratando <i>y</i> como função de <i>x</i>.</p>
      <div class="eq">${t(String.raw`2x + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{x}{y}`)}</div>
      <p>O termo <i>y</i>² tem derivada 2<i>y</i> · <i>dy</i>/<i>dx</i>: é a regra da cadeia, com <i>y</i> como função interna. Depois, isole <i>dy</i>/<i>dx</i>.</p>
      <p>Em (${M.P0[0]}, ${M.P0[1]}) o coeficiente angular é −${M.P0[0]}/${M.P0[1]} = ${f(CS0)}, e a reta tangente é</p>
      <div class="eq">${t(String.raw`y - ${M.P0[1]} = -\tfrac{${M.P0[0]}}{${M.P0[1]}}\,(x - ${M.P0[0]})`)}</div>
      <p>O raio até esse ponto tem coeficiente angular ${M.P0[1]}/${M.P0[0]}: a tangente é perpendicular a ele, como a geometria exige. Onde <i>y</i> = 0, em (±${M.R}, 0), a fórmula divide por zero: ali as tangentes são verticais.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'circPt', look: {}, scene: 'circle',
    fig: "x² + y² = 25",
  },
  {
    kicker: '3.4', title: "Uma curva que nenhuma fórmula resolve", sub: "o fólio de Descartes",
    body: `
      <p class="lede">A curva <i>x</i>³ + <i>y</i>³ = ${M.FOL.k}<i>xy</i> faz um laço sobre si mesma. Isolar <i>y</i> é inviável; derivar implicitamente é rotina.</p>
      <div class="eq">${t(String.raw`3x^2 + 3y^2\,y' = 6y + 6x\,y'`)}</div>
      <p>A regra do produto em 6<i>xy</i> dá dois termos. Reúna os termos com <i>y</i>′ de um lado e fatore:</p>
      <div class="eq">${t(String.raw`y' = \frac{2y - x^2}{y^2 - 2x}`)}</div>
      <p>Em (${M.FOL_P[0]}, ${M.FOL_P[1]}), que está na curva pois 27 + 27 = 54: <i>y</i>′ = (6 − 9)/(9 − 6) = ${f(FS0, 0)}, então a tangente é <i>y</i> = −<i>x</i> + 6.</p>
      <p>A tangente é <b>horizontal</b> onde o numerador é zero e o denominador não: 2<i>y</i> = <i>x</i>², em (${f(M.FOL_H[0])}, ${f(M.FOL_H[1])}). É <b>vertical</b> onde o denominador é zero: (${f(M.FOL_V[0])}, ${f(M.FOL_V[1])}). Na origem os dois são zero e a curva se cruza.</p>`,
    cam: { target: [ST.folium + 0.25, 0.25, 0], az: 0, el: 4, dist: 27 }, lit: 'folPt', look: {}, scene: 'folium',
    fig: "x³ + y³ = 6xy",
  },
  {
    kicker: '3.5', title: "Derivadas de funções inversas", sub: "a subida e o avanço trocam de lugar",
    body: `
      <p class="lede">O gráfico de <i>f</i>⁻¹ é o gráfico de <i>f</i> refletido na reta <i>y</i> = <i>x</i>. A reflexão troca cada variação vertical pela horizontal, então os coeficientes angulares viram seus inversos.</p>
      <p>Se <i>f</i>(<i>a</i>) = <i>b</i>, então</p>
      <div class="eq">${t(String.raw`\big(f^{-1}\big)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}`)}</div>
      <p>Para <i>f</i>(<i>x</i>) = <i>x</i>³ + <i>x</i>, calcule (<i>f</i>⁻¹)′(${M.IB}) sem fórmula para <i>f</i>⁻¹:</p>
      <table class="data">
        <tr><td>1. qual <i>a</i> tem <i>f</i>(<i>a</i>) = ${M.IB}?</td><td><i>a</i> = ${M.IA}</td></tr>
        <tr><td>2. coeficiente angular de <i>f</i> ali</td><td><i>f</i>′(${M.IA}) = 3(${M.IA})² + 1 = ${M.invp(M.IA)}</td></tr>
        <tr><td>3. tome o inverso</td><td>(<i>f</i>⁻¹)′(${M.IB}) = 1/${M.invp(M.IA)} = ${f(DINV)}</td></tr>
      </table>
      <p>A armadilha é 1/<i>f</i>′(${M.IB}) = 1/${M.invp(M.IB)}: <i>f</i>′ deve ser calculada em ${M.IA}, o ponto que se reflete em (${M.IB}, ${M.IA}). Onde <i>f</i>′(<i>a</i>) = 0, <i>f</i>⁻¹ tem tangente vertical.</p>`,
    cam: { target: [ST.inverse + 0.85, 0.85, 0.3], az: -24, el: 18, dist: 25 }, lit: 'flip', look: {}, scene: 'inverse',
    fig: "f(x) = x³ + x, refletida em y = x",
  },
  {
    kicker: '3.6', title: "Funções trigonométricas inversas", sub: "inclinações a partir de um triângulo",
    body: `
      <p class="lede">Seja <i>y</i> = arcsen <i>x</i>, de modo que sen <i>y</i> = <i>x</i> com −π/2 ≤ <i>y</i> ≤ π/2. Derivando implicitamente, cos <i>y</i> · <i>dy</i>/<i>dx</i> = 1:</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1-x^2}}`)}</div>
      <p>O triângulo transforma cos <i>y</i> de volta em <i>x</i>: hipotenusa 1, cateto oposto <i>x</i>, cateto adjacente √(1 − <i>x</i>²), positivo pois |<i>y</i>| ≤ π/2. Os mesmos passos dão as outras:</p>
      <table class="data">
        <tr><th>função</th><th>derivada</th><th>em <i>x</i> = ${M.TX}</th></tr>
        <tr><td>arcsen <i>x</i></td><td>${ti(String.raw`\frac{1}{\sqrt{1-x^2}}`)}</td><td>1/${f(Math.sqrt(1 - M.TX ** 2), 1)} = ${f(S06)}</td></tr>
        <tr><td>arccos <i>x</i></td><td>${ti(String.raw`-\frac{1}{\sqrt{1-x^2}}`)}</td><td>${f(-S06)}</td></tr>
        <tr><td>arctg <i>x</i></td><td>${ti(String.raw`\frac{1}{1+x^2}`)}</td><td>1/${f(1 + M.TX ** 2)} = ${f(T06, 3)}</td></tr>
      </table>
      <p>Com uma função interna, acrescente a regra da cadeia: ${ti(String.raw`\frac{d}{dx}\arctan(3x) = \frac{3}{1+9x^2}`)}.</p>`,
    cam: { target: [ST.trig + 0.3, 0, 0], az: 0, el: 4, dist: 27 }, lit: 'arcsin', look: {}, scene: 'trig',
    fig: "arcsen x e arctg x",
  },
  {
    kicker: '3.7', title: "Escolhendo um procedimento", sub: "leia a operação mais externa",
    body: `
      <p class="lede">Antes de derivar, pergunte qual é a <b>última</b> operação ao calcular a função. Isso indica a regra a usar primeiro.</p>
      <table class="data">
        <tr><th>a função é</th><th>use</th></tr>
        <tr><td>um produto <i>uv</i></td><td>regra do produto</td></tr>
        <tr><td>um quociente <i>u</i>/<i>v</i></td><td>regra do quociente</td></tr>
        <tr><td>uma função de uma função</td><td>regra da cadeia</td></tr>
      </table>
      <p>Muitas vezes há dois caminhos. Para <i>q</i>(<i>x</i>) = <i>x</i>/(<i>x</i>² + 1): a regra do quociente, ou a regra do produto em <i>x</i>(<i>x</i>² + 1)<sup>−1</sup>:</p>
      <div class="eq">${t(String.raw`q'(x) = \frac{(x^2+1) - 2x^2}{(x^2+1)^2}`)}</div>
      <div class="eq">${t(String.raw`q'(x) = \frac{1}{x^2+1} - \frac{2x^2}{(x^2+1)^2}`)}</div>
      <p>Ambos se simplificam a (1 − <i>x</i>²)/(<i>x</i>² + 1)², então <i>q</i>′(${M.SX}) = −3/25 = ${f(QP2)}. A <i>q</i>′ azul é o coeficiente angular da tangente vermelha: zero em ±1, onde <i>q</i> muda de sentido.</p>`,
    cam: { target: [ST.select, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'q', look: {}, scene: 'select',
    fig: 'q(x) = x/(x² + 1) and q′(x)',
  },
  {
    kicker: '3.8', title: "Derivadas de ordem superior", sub: "a derivada da derivada",
    body: `
      <p class="lede">A derivada <i>f</i>′ tem uma derivada própria: <i>f</i>″, a <b>derivada segunda</b>, ou <i>d</i>²<i>y</i>/<i>dx</i>². Ela mede a rapidez com que o coeficiente angular muda.</p>
      <p>Para <i>f</i>(<i>x</i>) = sen 2<i>x</i>, cada passo é a regra da cadeia e traz mais um fator ${M.W}:</p>
      <div class="eq">${t(String.raw`f' = 2\cos 2x,\quad f'' = -4\sin 2x`)}</div>
      <div class="eq">${t(String.raw`f''' = -8\cos 2x,\quad f^{(4)} = 16\sin 2x`)}</div>
      <p>Então <i>f</i>″ = −4<i>f</i>, e o padrão se repete a cada quatro passos. Em <i>x</i> = π/12, onde 2<i>x</i> = π/6:</p>
      <table class="data">
        <tr><td><i>f</i> = sen(π/6) = ${f(sd(0), 3)}</td><td><i>f</i>′ = 2 cos(π/6) = ${f(sd(1), 3)}</td></tr>
        <tr><td><i>f</i>″ = −4 sen(π/6) = ${f(sd(2), 3)}</td><td><i>f</i>‴ = −8 cos(π/6) = ${f(sd(3), 3)}</td></tr>
      </table>
      <p>Em cada folha, o coeficiente angular da tangente é a altura da seguinte.</p>`,
    cam: { target: [ST.high + 0.3, 0.2, -0.9], az: -14, el: 7, dist: 35 }, lit: 'high1', look: {}, scene: 'high',
    fig: "sen 2x e duas derivadas",
  },
  {
    kicker: '3.9', title: "Segundas derivadas implícitas", sub: "derive a inclinação novamente",
    body: `
      <p class="lede">Para a circunferência, <i>dy</i>/<i>dx</i> = −<i>x</i>/<i>y</i>. Derive isso com a regra do quociente, lembrando que <i>y</i> depende de <i>x</i>:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{y - x\,y'}{y^2}`)}</div>
      <p>Substitua <i>y</i>′ = −<i>x</i>/<i>y</i>, multiplique numerador e denominador por <i>y</i> e use <i>x</i>² + <i>y</i>² = ${M.R * M.R}:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{x^2+y^2}{y^3} = -\frac{${M.R * M.R}}{y^3}`)}</div>
      <p>Em (${M.P0[0]}, ${M.P0[1]}): <i>d</i>²<i>y</i>/<i>dx</i>² = −${M.R * M.R}/${M.P0[1] ** 3} = ${f(CY0, 3)}. Negativa: concavidade para baixo.</p>
      <p>O sinal depende só de <i>y</i>: a metade de cima (vermelha) tem concavidade para baixo, a de baixo (azul) para cima. A parábola preta tem o mesmo valor, coeficiente angular e derivada segunda do ponto, então se ajusta à circunferência ali; perto das laterais, onde <i>y</i> → 0, <i>y</i>″ cresce sem limite e ela se estreita.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'fit', look: { conc: 1 }, scene: 'circle',
    fig: "Concavidade de x² + y² = 25",
  },
];

// ---------- click a thing: what it is, and its live numbers ----------
const gearState = s => { const n = M.turns(s.c); return [n, n * M.DU_DX, n * M.DY_DX]; };
const circ = s => { const a = M.circAngle(s.c); return [M.R * Math.cos(a), M.R * Math.sin(a)]; };
const run = 0.5, rise = run * M.invp(M.IA);   // the slope triangle drawn on f (world.js)
const slopeTxt = v => Math.abs(v) > 200 ? 'vertical' : f(v, 3);
export const PLATES = {
  gearX: { text: `A entrada. Tem ${G.Nx} dentes; a cada volta, empurra ${G.Nx} dentes além do ponto onde encontra a engrenagem seguinte.`,
    facts: s => [["voltas até agora, x", f(gearState(s)[0])], ['teeth', `${G.Nx}`]] },
  gearU: { text: `Duas engrenagens no mesmo eixo, então giram juntas. O pinhão de ${G.Nu} dentes é movido ${G.Nx}/${G.Nu} = ${M.DU_DX} vezes mais rápido que a engrenagem x; a engrenagem de ${G.Nu2} dentes repassa isso.`,
    facts: s => [["voltas até agora, u", f(gearState(s)[1])], ['du/dx', `${G.Nx}/${G.Nu} = ${M.DU_DX}`]] },
  gearY: { text: `A saída. Cada volta do eixo u empurra ${G.Nu2} de seus ${G.Ny} dentes: ${M.DY_DU} voltas. Em relação à engrenagem x: ${M.DY_DU} × ${M.DU_DX} = ${M.DY_DX}.`,
    facts: s => [["voltas até agora, y", f(gearState(s)[2])], ['dy/du', `${M.DY_DU}`], ["dy/dx = dy/du · du/dx", `${M.DY_DX}`]] },
  inner: { text: "A função interna u = x². O coeficiente angular da tangente, g′(x) = 2x, indica a rapidez com que u muda quando x se move.",
    facts: s => { const x = M.chainX(s.c); return [['x', f(x, 3)], ["u = x²", f(M.g(x), 3)], ["g′(x) = 2x", f(M.gp(x), 3)]]; } },
  outer: { text: "A função externa y = sen u. Seu coeficiente angular é lido em u = g(x), não em x: aqui o ponto fica no valor atual de u.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['u', f(u, 3)], ["y = sen u", f(M.f(u), 3)], ["f′(u) = cos u", f(M.fp(u), 3)]]; } },
  comp: { text: "A composta h(x) = sen(x²). Seu coeficiente angular é o produto dos outros dois: o da externa em u, vezes o da interna em x.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['x', f(x, 3)], ["f′(g(x)) · g′(x)", `${f(M.fp(u), 3)} × ${f(M.gp(x), 3)}`], ['h′(x)', f(M.hp(x), 3)]]; } },
  circle: { text: `x² + y² = ${M.R * M.R}: todo ponto está a ${M.R} da origem. Ela não passa no teste da reta vertical, então são duas funções, y = ±√(25 − x²), mas a derivação implícita trata as duas de uma vez.`,
    facts: () => [['radius', `${M.R}`], ['dy/dx', '−x/y'], ['d²y/dx²', '−25/y³']] },
  halves: { text: "O sinal de d²y/dx² = −25/y³ é oposto ao sinal de y: negativo em cima (concavidade para baixo), positivo embaixo (concavidade para cima).",
    facts: s => { const [, y] = circ(s); return [["y agora", f(y, 3)], ['d²y/dx²', Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)], ['concave', y > 0 ? 'down' : 'up']]; } },
  circPt: { text: "O ponto percorre a circunferência. Sua tangente tem coeficiente angular −x/y, o oposto do inverso do coeficiente angular do raio, y/x: a tangente é perpendicular ao raio.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["inclinação do raio y/x", slopeTxt(y / x)], ["dy/dx = −x/y", slopeTxt(-x / y)]]; } },
  fit: { text: "Uma parábola com o mesmo valor, coeficiente angular e derivada segunda da circunferência no ponto. Onde y″ é grande, a parábola é estreita; ela não consegue acompanhar a circunferência pelas laterais.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['y′', slopeTxt(-x / y)], ["y″ = −25/y³", Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)]]; } },
  folium: { text: `x³ + y³ = 6xy. Um laço no primeiro quadrante e dois ramos que se aproximam da reta x + y = −2. Sem teste da reta vertical e sem um y = … simples; o coeficiente angular implícito funciona em todo lugar, exceto na origem.`,
    facts: () => [['dy/dx', "(2y − x²)/(y² − 2x)"], ['asymptote', "x + y = −2"]] },
  folFlat: { text: "Tangente horizontal: o numerador do coeficiente angular, 2y − x², é zero. Tangente vertical: o denominador, y² − 2x, é zero. Em ambos os casos, o ponto também precisa estar na curva.",
    facts: () => [["horizontal em", `(${f(M.FOL_H[0], 3)}, ${f(M.FOL_H[1], 3)})`], ["vertical em", `(${f(M.FOL_V[0], 3)}, ${f(M.FOL_V[1], 3)})`]] },
  folPt: { text: "O ponto percorre o laço. O coeficiente angular da tangente vem da fórmula implícita em seu x e y; não foi preciso nenhuma equação y = …",
    facts: s => { const [x, y] = M.folAt(Math.tan(M.folTheta(s.c))); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["2y − x²", f(2 * y - x * x, 3)], ["y² − 2x", f(y * y - 2 * x, 3)], ['dy/dx', slopeTxt(M.folSlope(x, y))]]; } },
  fcurve: { text: `f(x) = x³ + x, sempre crescente (f′ = 3x² + 1 > 0), então tem inversa. Em (${M.IA}, ${M.IB}) sua tangente tem coeficiente angular ${M.invp(M.IA)}.`,
    facts: () => [['f(1)', `${M.IB}`], ['f′(1)', `${M.invp(M.IA)}`]] },
  ginv: { text: `A inversa. Ela passa por (${M.IB}, ${M.IA}), e sua tangente ali tem coeficiente angular 1/${M.invp(M.IA)}.`,
    facts: () => [['f⁻¹(2)', `${M.IA}`], ['(f⁻¹)′(2)', `1/${M.invp(M.IA)} = ${f(DINV)}`], ['f⁻¹(0.5)', f(M.finv(0.5), 3)]] },
  mirror: { text: "Refletir em y = x leva cada ponto (x, y) a (y, x). Meia volta em torno dessa reta, saindo da página e voltando, faz exatamente isso.",
    facts: () => [["(a, b) vai para", "(b, a)"], ["inclinação m vai para", '1/m']] },
  flip: { text: `Uma cópia de f com seu triângulo de inclinação (deslocamento horizontal ${f(run)}, vertical ${f(rise)}) gira em torno de y = x e cai sobre f⁻¹. O deslocamento horizontal vira o vertical: o coeficiente angular ${M.invp(M.IA)} vira 1/${M.invp(M.IA)}.`,
    facts: s => [['turned', `${(M.flip(s.c) * 180 / Math.PI).toFixed(0)}°`], ["antes: subida/avanço", `${f(rise)}/${f(run)} = ${M.invp(M.IA)}`], ["depois: subida/avanço", `${f(run)}/${f(rise)} = ${f(DINV)}`]] },
  arcsin: { text: "y = arcsen x, definida em [−1, 1], com valores em [−π/2, π/2]. Seu coeficiente angular nunca é menor que 1 e cresce sem limite nas extremidades, onde a tangente é vertical.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arcsen x", f(M.asin(x), 3)], ["1/√(1 − x²)", f(M.asinp(x), 3)]]; } },
  arctan: { text: "y = arctg x, definida para todo x, com valores entre −π/2 e π/2. Seu coeficiente angular 1/(1 + x²) é máximo, igual a 1, em x = 0.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arctg x", f(M.atan(x), 3)], ["1/(1 + x²)", f(M.atanp(x), 3)]]; } },
  triangle: { text: "O ângulo y tem sen y = x: cateto oposto x sobre hipotenusa 1. Pitágoras dá o terceiro lado, então cos y = √(1 − x²), e dy/dx = 1/cos y.",
    facts: s => { const x = M.trigX(s.c), y = M.asin(x); return [["y = arcsen x", `${f(y, 3)} rad`], ["cateto oposto = x", f(x, 3)], ["cateto adjacente = cos y", f(Math.cos(y), 3)]]; } },
  q: { text: "q(x) = x/(x² + 1): um quociente. A regra do quociente e a regra do produto com (x² + 1)⁻¹ dão a mesma derivada.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q(x)', f(M.q(x), 3)], ["inclinação da tangente", f(M.qp(x), 3)]]; } },
  qp: { text: "q′(x) = (1 − x²)/(x² + 1)². Sua altura em cada x é igual ao coeficiente angular de q ali: positivo entre −1 e 1, onde q sobe.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q′(x)', f(M.qp(x), 3)], ["q é", M.qp(x) > 0 ? 'increasing' : 'decreasing']]; } },
  high0: { text: "f(x) = sen 2x. O coeficiente angular da tangente é a altura da folha do meio.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f(x)', f(M.sd(0, x), 3)], ['slope', f(M.sd(1, x), 3)]]; } },
  high1: { text: "f′(x) = 2 cos 2x: a regra da cadeia traz o 2. Seu coeficiente angular é a altura da folha de trás.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f′(x)', f(M.sd(1, x), 3)], ["inclinação = f″(x)", f(M.sd(2, x), 3)]]; } },
  high2: { text: "f″(x) = −4 sen 2x = −4 f(x): onde f é positiva, o coeficiente angular está diminuindo (concavidade para baixo), e vice-versa.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f″(x)', f(M.sd(2, x), 3)], ["−4 f(x)", f(-4 * M.sd(0, x), 3)]]; } },
};
