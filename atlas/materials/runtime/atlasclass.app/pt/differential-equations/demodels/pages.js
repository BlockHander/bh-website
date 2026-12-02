// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Equações autônomas e modelos", sub: "onde uma quantidade se estabiliza",
    body: `
      <p class="lede">Quando a taxa depende só da quantidade, ${t(String.raw`y' = f(y)`)}, a equação é <b>autônoma</b>. Seu comportamento de longo prazo pode ser lido sem resolvê-la.</p>
      <div class="eq">${tex(String.raw`y' = -${M.KA}\,y\,(y - 2)(y - 6)`)}</div>
      <p>Onde <i>f</i>(<i>y</i>) = 0 (em <i>y</i> = 0, 2 e 6) a taxa é zero, e uma solução que começa ali permanece ali. Entre esses pontos, o sinal de <i>f</i> diz se <i>y</i> sobe ou desce. A coluna de setas à esquerda, a <b>reta de fase</b>, carrega tudo isso: comece abaixo de 2 e você termina em 0; comece acima de 2 e você termina em 6.</p>
      <p>O capítulo constrói modelos a partir de taxas (2.1), lê retas de fase (2.2) e estabilidade (2.3), observa um equilíbrio desaparecer quando um parâmetro muda (2.4) e resolve exatamente um modelo não linear (2.5).</p>`,
    cam: cam('cover', 24, { az: 18, el: 9, dx: -0.6 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Soluções e sua reta de fase",
  },
  {
    kicker: '2.1', title: "Construindo um modelo", sub: "taxa de entrada menos taxa de saída",
    body: `
      <p class="lede">Muitos modelos nascem de um único balanço: a taxa com que uma quantidade muda é igual à taxa com que ela entra menos a taxa com que ela sai.</p>
      <p>Um tanque contém ${M.VOL} L de água. Salmoura com ${M.CIN} kg de sal por litro entra a ${M.FLOW} L/min, e a mistura agitada escoa a ${M.FLOW} L/min. Com <i>Q</i>(<i>t</i>) kg de sal no tanque:</p>
      <ul>
        <li>entrada: ${M.FLOW} L/min × ${M.CIN} kg/L = ${M.RATE_IN} kg/min;</li>
        <li>saída: ${M.FLOW} L/min × <i>Q</i>/${M.VOL} kg/L = <i>Q</i>/${M.TAU} kg/min.</li>
      </ul>
      <div class="eq">${tex(String.raw`\frac{dQ}{dt} = ${M.RATE_IN} - \frac{Q}{${M.TAU}}, \qquad Q(0) = 0`)}</div>
      <p>A equação é linear e separável, e sua solução é ${t(String.raw`Q = ${M.QMAX}\left(1 - e^{-t/${M.TAU}}\right)`)}. Depois de ${M.T_CHECK} min o tanque contém ${f(M.Q_CHECK)} kg; ele chega à metade de seu limite de ${M.QMAX} kg em ${t(String.raw`t = ${M.TAU}\ln 2`)} ≈ ${f(M.T_HALF)} min.</p>
      <p>O limite dispensa resolver: o sal para de se acumular quando a entrada é igual à saída, ${t(String.raw`Q/${M.TAU} = ${M.RATE_IN}`)}. Essa é a concentração que entra, ${M.CIN} kg/L, vezes ${M.VOL} L.</p>`,
    cam: cam('tank', 29, { az: -6, dx: -2.6 }), lit: 'now', look: {}, scene: 'tank',
    fig: "Q′ = 1 − Q/20",
  },
  {
    kicker: '2.2', title: "Equilíbrios e a reta de fase", sub: "o sinal de f diz para que lado",
    body: `
      <p class="lede">Para ${t(String.raw`y' = f(y)`)}, trace <i>f</i> contra <i>y</i>. Seus zeros são as <b>soluções de equilíbrio</b>, as constantes <i>y</i>* com <i>f</i>(<i>y</i>*) = 0.</p>
      <p>Acima do eixo, <i>f</i> &gt; 0, então <i>y</i> aumenta: a seta no eixo aponta para a direita. Abaixo dele, <i>y</i> diminui: a seta aponta para a esquerda. O eixo, com suas setas e equilíbrios, é a reta de fase.</p>
      <table class="data">
        <tr><th><i>y</i></th><td>&lt; 0</td><td>0 a 2</td><td>2 a 6</td><td>&gt; 6</td></tr>
        <tr><th>sinal de <i>f</i></th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? '+' : '−'}</td>`).join('')}</tr>
        <tr><th><i>y</i> se move</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? 'up' : 'down'}</td>`).join('')}</tr>
      </table>
      <p>Uma solução se move ao longo da reta até chegar perto de um equilíbrio, e nunca o alcança nem o atravessa: a unicidade proíbe, já que o equilíbrio é, ele mesmo, uma solução. O ponto vermelho é a solução que começa em 2.05, subindo em direção a 6. Ela se move mais rápido onde |<i>f</i>| é maior.</p>
      <p>Como <i>f</i> não envolve <i>t</i>, deslocar uma solução no tempo dá outra solução. É por isso que toda coluna do campo de direções é igual.</p>`,
    cam: cam('phase', 24), lit: 'phaseNow', look: { tan: 0 }, scene: 'phase',
    fig: "f(y) e a reta de fase",
  },
  {
    kicker: '2.3', title: "Estabilidade", sub: "a inclinação de f em um equilíbrio",
    body: `
      <p class="lede">Um equilíbrio é <b>estável</b> se as soluções que começam perto dele ficam perto e se aproximam dele, e <b>instável</b> se elas se afastam.</p>
      <p>Perto de <i>y</i>*, troque <i>f</i> pela sua reta tangente: ${t(String.raw`f(y) \approx f'(y^*)(y - y^*)`)}. Então a distância ao equilíbrio obedece a</p>
      <div class="eq">${tex(String.raw`(y - y^*)' \approx f'(y^*)\,(y - y^*) \;\Rightarrow\; y - y^* \approx Ce^{f'(y^*)\,t}`)}</div>
      <p>Ela diminui se ${t(String.raw`f'(y^*) < 0`)} e cresce se ${t(String.raw`f'(y^*) > 0`)}. Aqui ${t(String.raw`f'(y) = -${M.KA}(3y^2 - 16y + 12)`)}:</p>
      <table class="data">
        <tr><th><i>y</i>*</th>${M.EQ.map(y => `<td>${y}</td>`).join('')}</tr>
        <tr><th><i>f</i>′(<i>y</i>*)</th>${M.EQ.map(y => `<td>${f(M.df(y), 1)}</td>`).join('')}</tr>
        <tr><th></th>${M.STABLE.map(s => `<td>${s ? 'stable' : 'unstable'}</td>`).join('')}</tr>
      </table>
      <p>Perto de 6, uma distância se fecha como ${t('e^{-1.2t}')}: ela cai pela metade a cada ${f(Math.LN2 / 1.2)} unidades de tempo. Perto de 2, uma distância dobra a cada ${f(Math.LN2 / 0.4)}.</p>
      <p>Se ${t(String.raw`f'(y^*) = 0`)} o teste não diz nada. Para ${t(String.raw`y' = (y - 1)^2`)}, <i>y</i> sobe dos dois lados de 1: <b>semiestável</b>, atraindo por baixo e repelindo por cima.</p>`,
    cam: cam('phase', 24, { az: 5 }), lit: 'tangents', look: { tan: 1 }, scene: 'stab',
    fig: "As inclinações f′(y*)",
  },
  {
    kicker: '2.4', title: "Bifurcações", sub: "colhendo uma população",
    body: `
      <p class="lede">Uma população de peixes cresce logisticamente, e uma pesqueira retira <i>H</i> peixes por ano:</p>
      <div class="eq">${tex(String.raw`P' = ${M.R_H}\,P\left(1 - \frac{P}{${M.K_H}}\right) - H`)}</div>
      <p>Os equilíbrios resolvem ${t(String.raw`${M.R_H}P(1 - P/${M.K_H}) = H`)}. Pela fórmula quadrática,</p>
      <div class="eq">${tex(String.raw`P^* = 500\left(1 \pm \sqrt{1 - H/${M.HMAX}}\right)`)}</div>
      <p>Com <i>H</i> = ${M.H_ROUND} eles são ${f(M.EQ_ROUND[0], 0)} e ${f(M.EQ_ROUND[1], 0)}. O de cima é estável, o estado estacionário da pesqueira. O de baixo é instável: uma população empurrada para baixo dele entra em colapso.</p>
      <p>Conforme <i>H</i> aumenta, os dois se aproximam e, em ${t(String.raw`H = rK/4 = ${M.HMAX}`)}, o pico da taxa de crescimento, eles se encontram e desaparecem. Para qualquer colheita maior, <i>P</i>′ &lt; 0 para todo <i>P</i>, e a população se extingue, por maior que seja no início.</p>
      <p>Uma mudança súbita nos equilíbrios quando um parâmetro passa por um valor é uma <b>bifurcação</b>; este tipo, em que dois equilíbrios se fundem e desaparecem, é uma bifurcação sela-nó. A figura traça os equilíbrios contra <i>H</i>: o ramo estável em linha cheia, o instável tracejado.</p>`,
    cam: cam('harvest', 25, { az: -5 }), lit: 'harvestNow', look: {}, scene: 'harvest',
    fig: "Equilíbrios contra a colheita H",
  },
  {
    kicker: '2.5', title: "Um modelo não linear", sub: "caindo com arrasto quadrático",
    body: `
      <p class="lede">Nas velocidades de um paraquedista, a resistência do ar cresce com o quadrado da velocidade. Para massa <i>m</i> = ${M.MASS} kg e coeficiente de arrasto <i>c</i> = ${M.CD} kg/m:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = g - \frac{c}{m}v^2 = ${M.G} - \frac{v^2}{320}`)}</div>
      <p>Ela é autônoma, e sua reta de fase tem um equilíbrio para <i>v</i> &gt; 0: ${t(String.raw`v_T = \sqrt{mg/c} = \sqrt{3136} = ${M.VT}`)} m/s, estável.</p>
      <p>Ela também é separável. Com frações parciais, ${t(String.raw`\int \frac{dv}{g - kv^2}`)} dá</p>
      <div class="eq">${tex(String.raw`v(t) = v_T \tanh\!\left(\frac{g\,t}{v_T}\right) = ${M.VT}\tanh(${+(M.G / M.VT).toFixed(3)}\,t)`)}</div>
      <p>Para <i>t</i> pequeno, tanh <i>x</i> ≈ <i>x</i>, então <i>v</i> ≈ <i>gt</i>: no começo a queda é livre (reta tracejada). O paraquedista atinge 90% da velocidade terminal quando ${t(String.raw`\tanh x = 0.9`)}, em <i>t</i> ≈ ${f(M.T90)} s.</p>`,
    cam: cam('drag', 25, { az: 5 }), lit: 'dragNow', look: {}, scene: 'drag',
    fig: "v′ = g − (c/m)v²",
  },
];

const ff = (x, n = 2) => f(x, n);
export const PLATES = {
  coverField: { text: "A inclinação depende só de y, então toda coluna de segmentos é igual.", facts: () => [['f(y)', "−0.05y(y − 2)(y − 6)"]] },
  coverEq: { text: "As soluções constantes y = 0, 2, 6, onde a inclinação é zero.", facts: () => [['equilibria', M.EQ.join(', ')]] },
  coverSols: { text: "Seis soluções. As que começam abaixo de 2 afundam até 0, as de cima sobem ou descem até 6. Nenhuma cruza um equilíbrio.",
    facts: s => { const tc = M.grow(M.clk(s, 'cover'), M.T_END); return [['t', ff(tc, 1)], ...M.Y0S.map((y0, i) => [`from ${f(y0)}`, ff(M.sol(i, tc))])]; } },
  coverLine: { text: "A reta de fase: o eixo y com setas para o sinal de f, pontos cheios para equilíbrios estáveis, vazios para instáveis.",
    facts: () => [['stable', '0, 6'], ['unstable', '2']] },
  tank: { text: `Um tanque bem misturado de ${M.VOL} L. A entrada e a saída são iguais, então o volume nunca muda.`, facts: () => [['volume', `${M.VOL} L`]] },
  flows: { text: `Salmoura a ${M.CIN} kg/L entra a ${M.FLOW} L/min; a mistura sai a ${M.FLOW} L/min, na concentração do tanque Q/${M.VOL}.`,
    facts: () => [["sal que entra", `${M.RATE_IN} kg/min`], ["sal que sai", `Q/${M.TAU} kg/min`]] },
  salt: { text: "Sal dissolvido no tanque, se acumulando em direção à concentração da entrada.",
    facts: s => { const Q = M.tank(M.grow(M.clk(s, 'tank'), M.TANK_T)); return [['Q', `${ff(Q)} kg`], ['concentration', `${ff(Q / M.VOL, 3)} kg/L`]]; } },
  amount: { text: `A solução Q = ${M.QMAX}(1 − e^(−t/${M.TAU})).`, facts: () => [[`Q(${M.T_CHECK})`, `${ff(M.Q_CHECK)} kg`], ["metade do limite em", `${ff(M.T_HALF)} min`]] },
  now: { text: "A inclinação da tangente é a taxa que a equação dá: 1 − Q/20 kg/min, menor conforme o tanque enche.",
    facts: s => { const t = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(t); return [['t', `${ff(t, 1)} min`], ['Q', `${ff(Q)} kg`], ['Q′', `${ff(M.tankRate(Q), 3)} kg/min`]]; } },
  tankLimit: { text: `A entrada é igual à saída quando Q/${M.TAU} = ${M.RATE_IN}, em ${M.QMAX} kg.`, facts: () => [['limit', `${M.QMAX} kg`]] },
  fGraph: { text: "O lado direito da equação, f(y) = −0.05y(y − 2)(y − 6), como função de y. Seus zeros são os equilíbrios.",
    facts: () => [['zeros', '0, 2, 6']] },
  phaseLine: { text: "Setas no eixo y: para a direita (y crescendo) onde o gráfico está acima do eixo, para a esquerda onde está abaixo.", facts: () => [["sobe em", '(−∞, 0), (2, 6)'], ["desce em", '(0, 2), (6, ∞)']] },
  phaseEq: { text: "Cheio: estável (as setas apontam para dentro dos dois lados). Vazio: instável (as setas se afastam).", facts: () => [['0', 'stable'], ['2', 'unstable'], ['6', 'stable']] },
  phaseNow: { text: "A solução que começa em y = 2.05: seu valor no eixo e sua taxa f(y) acima dele.",
    facts: s => { const y = M.sol(M.PHASE_I, M.grow(M.clk(s, 'phase'), M.T_END)); return [['y', ff(y)], ['f(y)', ff(M.f(y), 3)]]; } },
  tangents: { text: "As retas tangentes a f em seus zeros. Descendo significa estável, subindo significa instável.", facts: () => M.EQ.map(y => [`f′(${y})`, ff(M.df(y), 1)]) },
  upper: { text: "O equilíbrio superior 500(1 + √(1 − H/125)): estável, onde a população se estabiliza.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[1], 0) : 'none']]; } },
  lower: { text: "O equilíbrio inferior 500(1 − √(1 − H/125)): instável, um limiar.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[0], 0) : 'none']]; } },
  fold: { text: `Em H = ${M.HMAX} os dois equilíbrios se encontram em P = ${M.K_H / 2}, e depois disso não há nenhum.`, facts: () => [['H', `${M.HMAX}`], ['P', `${M.K_H / 2}`]] },
  harvestNow: { text: "A reta de fase para a colheita atual, desenhada na vertical: para cima entre os equilíbrios, para baixo fora deles.",
    facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['equilibria', e.length ? e.map(p => ff(p, 0)).join(', ') : "nenhum: colapso"]]; } },
  dragCurve: { text: `v = ${M.VT} tanh(gt/${M.VT}), a partir do repouso.`, facts: s => { const t = M.grow(M.clk(s, 'drag'), M.DRAG_T); return [['t', `${ff(t, 1)} s`], ['v', `${ff(M.drag(t), 1)} m/s`]]; } },
  freeFall: { text: "Sem ar, v = gt. No primeiro segundo ou dois, o paraquedista a acompanha de perto.", facts: () => [['slope', `${M.G} m/s²`]] },
  dragTerminal: { text: `O peso e o arrasto se equilibram em v = √(mg/c). O ponto é 90% disso, ${ff(0.9 * M.VT, 1)} m/s.`, facts: () => [['terminal', `${M.VT} m/s`], ["90% em", `${ff(M.T90)} s`]] },
  dragNow: { text: "A aceleração 9.8 − v²/320, a inclinação da curva.", facts: s => { const v = M.drag(M.grow(M.clk(s, 'drag'), M.DRAG_T)); return [['v', `${ff(v, 1)} m/s`], ['v′', `${ff(M.dragRate(v))} m/s²`]]; } },
};
