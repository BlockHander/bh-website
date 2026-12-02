// Chapter 2, page by page: airfoils and lift. What an airfoil is, the pressure round it, how it turns the air, where
// circulation comes from, the lift curve and the pitching moment. Every number from model.js (thin-airfoil theory and
// exact Joukowski flows).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';
import { chart, sample } from '../chart.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const d = a => a / M.DEG;
const cp = M.cpCurves();

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Perfis e sustentação", sub: "a forma de um perfil de asa",
    body: `
      <p class="lede">Corte uma asa de frente para trás e o corte é um <b>perfil aerodinâmico</b>: um <b>bordo de ataque</b> arredondado, um <b>bordo de fuga</b> afiado e, entre eles, uma forma um pouco espessa e um pouco curva.</p>
      <p>A <b>corda</b> liga os bordos de ataque e de fuga; seu comprimento é a corda <i>c</i>. A meio caminho entre as superfícies superior e inferior passa a <b>linha média de curvatura</b>; o quanto ela se arqueia acima da corda é a <b>curvatura</b>. O <b>ângulo de ataque</b> α é medido do vento relativo até a corda.</p>
      <p>A NACA (a antecessora da NASA) catalogou perfis por dígitos. Na série de quatro dígitos, NACA ${M.NACA.name} significa:</p>
      <table class="data">
        <tr><td>2</td><td>curvatura máxima de ${f(M.NACA.m * 100, 0)}% da corda</td></tr>
        <tr><td>4</td><td>a ${f(M.NACA.p * 100, 0)}% da corda a partir do bordo de ataque</td></tr>
        <tr><td>12</td><td>espessura máxima de ${f(M.NACA.t * 100, 0)}% da corda (aqui a ${f(M.TMAX.x * 100, 0)}%)</td></tr>
      </table>
      <p>Um perfil simétrico (NACA 0012) não tem curvatura e não gera sustentação em α = 0. A curvatura permite que um perfil sustente com ângulo zero: a teoria do perfil fino dá ao 2412 um <b>ângulo de sustentação nula</b> de α<sub>L0</sub> = ${f(d(M.AL0), 2)}°.</p>
      <p class="hintline">O perfil está a ${6}°. Clique nele para ver seus números.</p>`,
    cam: { target: at('naca', 0.0, 1.55), az: -4, el: 4, dist: 9.5 }, lit: 'naca', scene: 'naca', look: {},
    fig: "O NACA 2412",
  },
  {
    kicker: '2.1', title: "Pressão na superfície", sub: "de onde vem a sustentação",
    body: `
      <p class="lede">O ar só pode empurrar uma asa de duas maneiras: com pressão, perpendicular à superfície, e com atrito, ao longo dela. Para a sustentação, a pressão é quase tudo.</p>
      <p>A pressão se escreve como um <b>coeficiente de pressão</b>, a variação em relação à da corrente livre, em unidades de sua pressão dinâmica:</p>
      <div class="eq">${tex(String.raw`C_p = \frac{p - p_\infty}{q_\infty} = 1 - \left(\frac{V}{V_\infty}\right)^2`)}</div>
      <p>(a segunda forma é a de Bernoulli, para escoamento a baixa velocidade). <i>C<sub>p</sub></i> = 1 onde o ar para; é negativo onde quer que o ar corra mais rápido que a corrente livre. Sobre este perfil a ${d(M.JOUK.alpha).toFixed(0)}°, o ar dispara em torno do nariz e da superfície superior: <i>C<sub>p</sub></i> cai para ${f(M.CP_MIN, 2)}. Embaixo, o ar é freado e empurra um pouco para cima.</p>
      <p>A maior parte da sustentação é a <b>sucção</b> em cima. Some <i>C<sub>p</sub></i> em torno da superfície e o resultado é um coeficiente de sustentação de ${f(M.liftFromPressure().cl, 3)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: -1, y1: 2.2, flipY: true, xlabel: 'x/c', ylabel: "−Cp (sucção para cima)", label: "Coeficiente de pressão ao longo da corda: um grande pico de sucção perto do nariz, na superfície superior, e uma pequena pressão positiva embaixo", h: 160, ylabels: ['2.2', '−1'],
        series: [{ pts: cp.up, tag: [0.35, -cp.up.find(p => p[0] > 0.35)[1] + 0.25, 'upper'] }, { pts: cp.lo, cls: 'trend', tag: [0.6, -cp.lo.find(p => p[0] > 0.6)[1] - 0.15, 'lower'] }] })}</div>
      <p class="hintline">As setas vermelhas puxam para fora (sucção); as setas pretas empurram para dentro. O comprimento da seta é |<i>C<sub>p</sub></i>|.</p>`,
    cam: { target: at('pressure', -0.3, 1.8), az: -4, el: 6, dist: 13 }, lit: 'pressure', scene: 'pressure', look: {},
    fig: "Sucção em cima, pressão embaixo",
  },
  {
    kicker: '2.2', title: "Desviando o ar", sub: "downwash, e a parte de cima que corre à frente",
    body: `
      <p class="lede">Observe as linhas de tempo vermelhas: fileiras de porções de ar largadas juntas, bem à frente da asa. Na asa, a fileira se divide. As porções que passam por cima não apenas acompanham as de baixo; elas chegam ao bordo de fuga <b>primeiro</b> e nunca mais encontram suas antigas vizinhas.</p>
      <p>Portanto, a história popular, de que o ar de cima precisa se reunir ao de baixo no bordo de fuga e por isso tem de ir mais rápido, está errada: nada obriga os dois a se encontrar. O ar vai mais rápido por cima porque o perfil curva o escoamento, e o campo de pressão que o curva é o mesmo que sustenta o avião.</p>
      <p>Atrás da asa, as linhas de corrente se inclinam para baixo: a asa deu ao ar um momento para baixo, o <b>downwash</b>. Pela terceira lei de Newton, o ar empurra a asa para cima. A visão da pressão e a visão do momento são a mesma sustentação, contada de dois modos.</p>`,
    cam: { target: at('turning', 0.3, 1.6), az: 0, el: 5, dist: 23 }, lit: 'turning', scene: 'turning', look: {},
    fig: "Linhas de tempo se dividem na asa",
  },
  {
    kicker: '2.3', title: "Circulação", sub: "o teorema de Kutta–Joukowski",
    body: `
      <p class="lede">Gire um cilindro em uma corrente e ele arrasta o ar consigo: o escoamento de um lado é acelerado, e o do outro é freado. A diferença de pressão o empurra para o lado, o <b>efeito Magnus</b>, que faz uma bola girando fazer curva.</p>
      <p>A quantidade de rotação é a <b>circulação</b> Γ, a integral de linha da velocidade em torno de qualquer laço que envolva o corpo. O <b>teorema de Kutta–Joukowski</b> diz que a sustentação por unidade de envergadura sobre <i>qualquer</i> corpo bidimensional em uma corrente ideal depende só de Γ:</p>
      <div class="eq">${tex(String.raw`L' = \rho_\infty V_\infty \Gamma, \qquad \Gamma = \oint \mathbf V \cdot d\mathbf s`)}</div>
      <p>Um perfil de asa sustenta porque o escoamento em torno dele tem circulação. Um caso real: corda de ${M.KJ.c} m a ${M.KJ.V} m/s ao nível do mar, com <i>c<sub>l</sub></i> = ${M.KJ.cl}, dá <i>L</i>′ = <i>q</i><sub>∞</sub><i>c c<sub>l</sub></i> = ${f(M.KJ.L, 0)} N por metro de envergadura, então Γ = ${f(M.KJ.gamma, 0)} m²/s.</p>
      <p>A mesma teoria ideal prevê <b>nenhum arrasto</b> (paradoxo de d’Alembert): o arrasto precisa de viscosidade, Capítulo 3.</p>
      <p class="hintline">Os dois pontos vermelhos são onde o ar para no cilindro; a rotação puxa os dois para baixo.</p>`,
    cam: { target: at('cylinder', 0, 1.8), az: -4, el: 6, dist: 17 }, lit: 'cylinder', scene: 'cylinder', look: {},
    fig: "Um cilindro girando em uma corrente",
  },
  {
    kicker: '2.4', title: "A condição de Kutta", sub: "como uma asa escolhe sua circulação",
    body: `
      <p class="lede">O escoamento ideal permite qualquer circulação em um perfil. Sem circulação (à esquerda), o ar que vem pela parte de baixo contorna o bordo de fuga afiado até um ponto de estagnação em cima. Essa curva exigiria velocidade infinita, e o ar real, que é um pouco viscoso, não consegue fazê-la.</p>
      <p>Em vez disso, o escoamento se ajusta para deixar o bordo de fuga afiado suavemente, vindo das duas superfícies. Essa é a <b>condição de Kutta</b>, e ela fixa Γ:</p>
      <div class="eq">${tex(String.raw`\text{flow leaves the trailing edge smoothly} \;\Rightarrow\; \Gamma \;\Rightarrow\; c_l`)}</div>
      <p>Para este perfil a ${d(M.JOUK.alpha).toFixed(0)}°, ela dá <i>c<sub>l</sub></i> = ${f(M.J.cl, 3)}. Quando uma asa começa a se mover, o escoamento por um instante contorna o bordo, libera um <b>vórtice de partida</b> que é levado para jusante e deixa a circulação igual e oposta ligada à asa.</p>
      <p class="hintline">Esquerda: Γ = 0, sem sustentação. Direita: a circulação de Kutta. Pontos vermelhos: pontos de estagnação.</p>`,
    cam: { target: at('kutta', 0, 1.9), az: 0, el: 5, dist: 18 }, lit: 'kutta', scene: 'kutta', look: {},
    fig: "Sem e com a condição de Kutta",
  },
  {
    kicker: '2.5', title: "A curva de sustentação", sub: "coeficiente de sustentação em função do ângulo de ataque",
    body: `
      <p class="lede">A sustentação por unidade de envergadura se escreve como um coeficiente vezes a pressão dinâmica e a corda:</p>
      <div class="eq">${tex(String.raw`L' = q_\infty\, c\, c_l, \qquad c_l = 2\pi(\alpha - \alpha_{L0})`)}</div>
      <p>A <b>teoria do perfil fino</b> dá essa reta: uma inclinação de 2π por radiano, ${f(2 * Math.PI * M.DEG, 3)} por grau, para todo perfil fino, e um deslocamento definido por sua curvatura. Para o 2412, <i>c<sub>l</sub></i> = ${f(M.clThin(0), 3)} em α = 0 e ${f(M.clThin(5 * M.DEG), 3)} em 5°.</p>
      <p>Perfis reais seguem a reta até que, em ângulos altos, o ar não consegue mais acompanhar a superfície superior e se descola dela: o <b>estol</b>. A sustentação para de subir e cai, e o arrasto dispara. Perfis comuns entram em estol em algum ponto entre 12° e 18°, com <i>c<sub>l</sub></i> perto de 1.2 a 1.8, conforme a forma e o número de Reynolds.</p>
      <p class="hintline">A curva grossa é ilustrativa: a reta da teoria até ${d(M.LIFT.a1).toFixed(0)}°, arredondando até <i>c</i><sub><i>l</i>,max</sub> = ${f(M.CL_MAX, 2)} em ${d(M.LIFT.aS).toFixed(0)}°, e depois o estol.</p>`,
    cam: { target: at('liftcurve', 0.8, 1.9), az: -4, el: 4, dist: 27 }, lit: 'liftcurve', scene: 'liftcurve', look: {},
    fig: "Sustentação em função do ângulo de ataque",
  },
  {
    kicker: '2.6', title: "Momento e centro de pressão", sub: "onde a sustentação atua",
    body: `
      <p class="lede">A pressão também torce o perfil. Onde desenhar a seta de sustentação? Em qualquer lugar, se um momento a acompanhar; a escolha que simplifica tudo é o ponto em torno do qual o momento não muda com α, o <b>centro aerodinâmico</b>. A teoria do perfil fino o coloca a um <b>quarto da corda</b>:</p>
      <div class="eq">${tex(String.raw`c_{m,c/4} = \frac{\pi}{4}(A_2 - A_1) = \text{const}`)}</div>
      <p>Para o 2412, a teoria dá ${f(M.CM4, 3)}: uma pequena torção de nariz para baixo, em todo ângulo. (Um perfil simétrico não tem nenhuma.)</p>
      <p>O ponto em que só a sustentação daria o momento correto, o <b>centro de pressão</b>, esse sim se move:</p>
      <div class="eq">${tex(String.raw`\frac{x_{cp}}{c} = \frac14 - \frac{c_{m,c/4}}{c_l}`)}</div>
      <p>A 2°, ele fica em ${f(M.xcp(2 * M.DEG), 3)}<i>c</i>; a 8°, em ${f(M.xcp(8 * M.DEG), 3)}<i>c</i>. Ele avança quando a sustentação cresce e vai bem para trás quando a sustentação cai a zero. Por isso os projetistas usam o centro aerodinâmico.</p>`,
    cam: { target: at('moment', -0.6, 1.7), az: -4, el: 5, dist: 12 }, lit: 'moment', scene: 'moment', look: {},
    fig: "Sustentação em c/4 e o centro de pressão móvel",
  },
];

export const PLATES = {
  naca: { text: `O contorno do NACA 2412 é construído a partir de sua linha de curvatura e de uma forma de espessura padrão colocada sobre ela, em ângulo reto. A teoria do perfil fino precisa apenas da linha de curvatura para dar o ângulo de sustentação nula e o momento.`,
    facts: () => [["curvatura máxima", `${f(M.NACA.m * 100, 0)}% c em ${f(M.NACA.p * 100, 0)}% c`], ["espessura máxima", `${f(M.TMAX.t * 100, 1)}% c em ${f(M.TMAX.x * 100, 0)}% c`], ["ângulo de sustentação nula α_L0", `${f(d(M.AL0), 2)}°`], ["c_m em torno de c/4", f(M.CM4, 3)]] },
  pressure: { text: `Cada seta é o coeficiente de pressão em um ponto, perpendicular à superfície. Somadas e decompostas na direção transversal ao vento, dão a sustentação; ao longo do vento, cancelam-se exatamente no escoamento ideal, então não há arrasto.`,
    facts: () => { const r = M.liftFromPressure(); return [["ângulo de ataque", `${d(M.JOUK.alpha).toFixed(0)}°`], ["pico de sucção C_p", f(M.CP_MIN, 2)], ["c_l a partir da pressão", f(r.cl, 4)], ["c_l a partir de 2Γ/(V∞c)", f(M.J.cl, 4)], ["c_d a partir da pressão", f(Math.abs(r.cd), 4)]]; } },
  turning: { text: `As porções vermelhas foram soltas em fileiras verticais. Por cima, elas correm à frente; por baixo, ficam para trás; e atrás do perfil as linhas de corrente se inclinam para baixo: o downwash, que leva o momento que a asa deu ao ar.`,
    facts: () => [["ângulo de ataque", `${d(M.JOUK.alpha).toFixed(0)}°`], ['c_l', f(M.J.cl, 3)], ["as porções de cima e de baixo se reencontram?", 'no']] },
  cylinder: { text: `A rotação leva o ar em volta: mais rápido em cima, mais lento embaixo, então a pressão em cima é menor. Os pontos de estagnação deslizam para baixo no cilindro. A sustentação é ρVΓ e aponta a 90° do vento, para o lado em que a rotação vai a favor do escoamento.`,
    facts: () => [["Γ / (V R)", f(M.CYL.gamma / M.CYL.R, 2)], ["pontos de estagnação", `${f(Math.asin(M.CYL_SIN) / M.DEG, 1)}° abaixo do eixo`], ["coeficiente de sustentação sobre o diâmetro", f(M.CYL_CL, 2)]] },
  kutta: { text: `À esquerda, com Γ = 0, um ponto de estagnação fica na superfície superior, perto do bordo de fuga, e o escoamento vindo de baixo contorna a aresta afiada para chegar a ele. À direita, a circulação moveu esse ponto para o próprio bordo de fuga.`,
    facts: () => [["esquerda: Γ", "0, então c_l = 0"], ["direita: Γ / (V∞ R)", f(M.J.gamma / M.J.R, 3)], ["direita: c_l", f(M.J.cl, 3)]] },
  liftcurve: { text: `A reta tracejada da teoria sobe 2π por radiano para sempre; a curva do perfil real se curva e despenca no estol, quando o escoamento se separa da superfície superior.`,
    facts: s => { const a = M.liftA(s.c); return [['α', `${f(d(a), 1)}°`], ["c_l do perfil fino", f(M.clThin(a), 3)], ["c_l ilustrativo", f(M.clModel(a), 3)], ['c_l,max', `${f(M.CL_MAX, 2)} em ${d(M.LIFT.aS).toFixed(0)}°`]]; } },
  moment: { text: `A seta preta é a sustentação colocada a um quarto da corda, com seu momento fixo de nariz para baixo; a vermelha é a mesma sustentação colocada sozinha no centro de pressão, o que dá sozinha o mesmo momento.`,
    facts: s => { const a = M.momA(s.c); return [['α', `${f(d(a), 1)}°`], ['c_l', f(M.clThin(a), 3)], ['c_m,c/4', f(M.CM4, 4)], ["x_cp / c", f(M.xcp(a), 3)]]; } },
};
