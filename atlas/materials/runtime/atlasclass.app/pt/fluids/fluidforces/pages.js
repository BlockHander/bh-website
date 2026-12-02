// Chapter 3, page by page: the forces still water puts on walls, gates and floating things, and water that moves
// as a solid. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 5 });
const kN = (F, n = 1) => `${f(F / 1000, n)} kN`;
const ph = (k, s) => M.phase(k, s);
const Q = M.GATE, R = M.ARC.R;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Forças em superfícies e empuxo ", sub: "somando a pressão",
    body: `
      <p class="lede">O Capítulo 2 deu a pressão em cada ponto da água em repouso. Quem projeta uma barragem, uma comporta ou um casco precisa do total: uma única força, de que tamanho e onde atua.</p>
      <p>Numa parede vertical de ${M.WALL.b} m de largura que contém água com ${M.WALL.H} m de profundidade, a pressão cresce de zero na superfície até γ<i>H</i> = ${f(M.GAMMA * M.WALL.H / 1000, 1)} kPa no fundo. Desenhada com setas, ela forma um triângulo: o <b>prisma de pressão</b>. Seu volume é a força, e a força atua pelo seu centroide:</p>
      <div class="eq">${tex(String.raw`F_R = \tfrac12(\gamma H)(H)(b) = ${f(M.wallF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>O centroide de um triângulo fica a um terço da altura a partir da base larga, então <i>F<sub>R</sub></i> atua ${f(M.WALL.H / 3, 0)} m acima do fundo, ${f(M.wallYR(M.WALL.H), 0)} m abaixo da superfície. A força cresce com o <i>quadrado</i> da profundidade: o dobro de água, quatro vezes a força, e é por isso que as barragens são mais espessas na base.</p>
      <p>A atmosfera fica de fora porque empurra os dois lados da parede e se cancela: todas as pressões deste capítulo são manométricas.</p>`,
    cam: cam('prism', 3.4, { dy: 1.4, dx: -0.6, az: -28, el: 12 }), lit: 'prismP', look: {}, scene: 'prism',
    fig: "Uma parede e seu prisma de pressão",
  },
  {
    kicker: '3.1', title: "Força sobre uma superfície plana", sub: "F = γ h_c A",
    body: `
      <p class="lede">Para qualquer superfície plana, em qualquer ângulo, some <i>p dA</i> = γ<i>h dA</i> sobre ela. A integral de <i>h dA</i> é a área vezes a profundidade do seu centroide, então a resposta é simples:</p>
      <div class="eq">${tex(String.raw`F_R = \gamma\,h_c\,A`)}</div>
      <p>O módulo é a pressão no centroide vezes a área, seja qual for a forma ou a inclinação. A direção é normal à superfície.</p>
      <p>A comporta mede ${Q.L} m por ${Q.b} m numa parede inclinada a ${Q.theta}°, com a borda superior ${Q.y1} m abaixo, ao longo da inclinação. Seu centroide está ${f(M.gateYc(), 2)} m abaixo, ao longo da inclinação, então</p>
      <div class="eq">${tex(String.raw`h_c = ${f(M.gateYc(), 2)}\sin ${Q.theta}^\circ = ${f(M.gateHc(), 3)}\ \text{m}, \qquad F_R = ${big(M.GAMMA)}(${f(M.gateHc(), 3)})(${f(M.gateA(), 1)}) = ${f(M.gateF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>Quando o nível da água sobe e desce, <i>h<sub>c</sub></i> o acompanha um a um, e a força também.</p>`,
    cam: cam('plane', 3.2, { dy: 1.7, dx: -1.2, az: -26, el: 12 }), lit: 'gate', look: {}, scene: 'plane',
    fig: "Uma comporta inclinada",
  },
  {
    kicker: '3.2', title: "O centro de pressão", sub: "onde a força atua",
    body: `
      <p class="lede">A força não está no centroide. A pressão cresce com a profundidade, então a parte inferior da superfície é empurrada com mais força, e a resultante atua mais abaixo, no <b>centro de pressão</b>. Equilibrando os momentos em torno da linha da superfície livre, obtém-se</p>
      <div class="eq">${tex(String.raw`y_R = y_c + \frac{I_{xc}}{y_c A}`)}</div>
      <p>em que <i>y</i> é medido ao longo do plano da superfície a partir da superfície livre e <i>I<sub>xc</sub></i> é o momento de inércia da área em relação a um eixo horizontal que passa pelo seu centroide (<i>bh</i>³/12 para um retângulo).</p>
      ${rows(["topo da comporta", 'y_c', 'y_R', "y_R − y_c"], [0, 0.5, 1.5, 3].map(d => [`${f(d, 1)} m para baixo`, `${f(M.copYc(d), 2)} m`, `${f(M.copYR(d), 3)} m`, `${f((M.copYR(d) - M.copYc(d)) * 100, 1)} cm`]))}
      <p>Uma comporta de ${M.COP.h} m na superfície tem seu centro de pressão a dois terços da altura, contados de cima. Se a baixarmos, a pressão sobre ela fica mais uniforme: a diferença diminui, como 1/<i>y<sub>c</sub></i>. Para a comporta inclinada de 3.1, <i>y<sub>R</sub></i> = ${f(M.gateYR(), 3)} m ao longo da inclinação, ${f((M.gateYR() - M.gateYc()) * 100, 1)} cm abaixo do seu centroide.</p>`,
    cam: cam('cop', 3.4, { dy: 2.4, dx: -0.4, az: -22, el: 6 }), lit: 'gate2', look: {}, scene: 'cop',
    fig: "Uma comporta descendo",
  },
  {
    kicker: '3.3', title: "Superfícies curvas", sub: "divida a força em duas partes",
    body: `
      <p class="lede">Numa superfície curva, as setas de pressão apontam em todas as direções, então some-as por partes. Desenhe um diagrama de corpo livre da água em contato com a superfície e equilibre-o:</p>
      <ul>
        <li>A <b>parte horizontal</b> <i>F<sub>H</sub></i> é igual à força sobre a projeção vertical da superfície: um retângulo plano de ${R} m × ${M.ARC.b} m, ${kN(M.arcFH(), 2)}.</li>
        <li>A <b>parte vertical</b> <i>F<sub>V</sub></i> é igual ao peso da água acima da superfície, até a superfície livre: um quarto de círculo de água, γ(π<i>R</i>²/4)<i>b</i> = ${kN(M.arcFV(), 2)}.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_R = \sqrt{F_H^2 + F_V^2} = ${f(M.arcF() / 1000, 1)}\ \text{kN}, \qquad \tan\theta = \frac{F_V}{F_H} \Rightarrow \theta = ${f(M.arcAngle() * 180 / Math.PI, 1)}^\circ`)}</div>
      <p>Para uma comporta circular há um atalho para saber onde a força atua: toda seta de pressão aponta ao longo de um raio, então a resultante passa pelo centro do círculo. É por isso que as comportas curvas (Tainter) dos vertedouros giram num pino no centro: o empurrão da água não faz momento em torno dele.</p>`,
    cam: cam('curved', 3.6, { dy: 1.4, dx: -0.4, az: -18, el: 8 }), lit: 'comps', look: {}, scene: 'curved',
    fig: "Uma comporta em quarto de círculo",
  },
  {
    kicker: '3.4', title: "Empuxo", sub: "Princípio de Arquimedes",
    body: `
      <p class="lede">Toda superfície de um corpo submerso é empurrada pela pressão, e o fundo é mais profundo que o topo, então o empurrão total é para cima. Seu valor é exatamente o peso do fluido que o corpo desloca:</p>
      <div class="eq">${tex(String.raw`F_B = \gamma V_\text{displaced}`)}</div>
      <p>e ele atua pelo centroide do volume deslocado, o <b>centro de empuxo</b>. (Imagine o corpo substituído por água: essa água ficaria em equilíbrio, então a pressão ao redor precisa sustentar exatamente o seu peso.)</p>
      <p>A bola de concreto tem ${f(M.BALL.r * 200, 0)} cm de diâmetro: ${f(M.ballV(), 4)} m³, pesando ${f(M.ballW(), 0)} N. Totalmente submersa, ela desloca ${f(M.ballV() * M.RHO_W, 1)} kg de água, então <i>F<sub>B</sub></i> = ${f(M.buoyF(2 * M.BALL.r), 0)} N e o cabo suporta apenas ${f(M.tension(2 * M.BALL.r), 0)} N, ${f(M.tension(2 * M.BALL.r) / M.ballW() * 100, 0)}% do seu peso.</p>
      <p>Parcialmente submersa, o volume deslocado é uma calota esférica, π<i>s</i>²(3<i>r</i> − <i>s</i>)/3 para uma profundidade <i>s</i>, e o empuxo cresce devagar, depois rápido, depois devagar de novo. Uma vez totalmente submersa, ele para de crescer: a profundidade não importa.</p>`,
    cam: cam('buoy', 2.6, { dy: 1.0, el: 8 }), lit: 'sphere', look: {}, scene: 'buoy',
    fig: "Uma bola descendo na água",
  },
  {
    kicker: '3.5', title: "Estabilidade", sub: "por que algumas coisas flutuam em pé",
    body: `
      <p class="lede">Um corpo flutuante está em equilíbrio quando seu peso, pelo centro de gravidade G, e o empuxo, pelo centro de empuxo B, são iguais e estão na mesma linha vertical. Se ele é <i>estável</i> depende do que acontece quando ele inclina.</p>
      <p>Incline a caixa e a água que ela desloca muda de forma: mais do lado baixo, menos do lado alto, então B se move para o lado baixo. A linha do empuxo agora cruza o eixo central no <b>metacentro</b> M. Se M está acima de G, o peso e o empuxo formam um binário que faz a caixa voltar à posição vertical.</p>
      <div class="eq">${tex(String.raw`\overline{GM} = \overline{KB} + \frac{I}{V} - \overline{KG}`)}</div>
      <p>em que <i>I</i> é o momento de inércia da área da linha d’água em relação ao eixo de balanço e <i>V</i> é o volume deslocado. Para esta caixa, com ${M.BARGE.B} m de largura flutuando com ${f(M.draft(), 1)} m de calado: <i>BM</i> = <i>B</i>²/(12<i>d</i>) = ${f(M.BM(), 3)} m, <i>KB</i> = ${f(M.KB(), 2)} m, <i>KG</i> = ${f(M.KG(), 2)} m, então <i>GM</i> = ${f(M.GM(), 3)} m: estável.</p>
      <p>Uma linha d’água larga torna <i>I</i> grande: é por isso que uma balsa é difícil de tombar e um tronco rola com facilidade.</p>`,
    cam: cam('stability', 2.6, { dy: 1.3, el: 4, az: -6 }), lit: 'barge', look: {}, scene: 'stability',
    fig: "Uma caixa flutuante, balançando",
  },
  {
    kicker: '3.6', title: "Movimento de corpo rígido: aceleração", sub: "uma superfície livre inclinada",
    body: `
      <p class="lede">A estática dos fluidos também abrange o fluido que se move sem cisalhamento: todas as partículas com a mesma aceleração, como se estivessem congeladas num sólido. Então a segunda lei de Newton para um elemento de fluido substitui o equilíbrio hidrostático:</p>
      <div class="eq">${tex(String.raw`\frac{\partial p}{\partial x} = -\rho a_x, \qquad \frac{\partial p}{\partial z} = -\rho(g + a_z)`)}</div>
      <p>As linhas de pressão constante, incluindo a superfície livre, inclinam-se de modo a ficarem perpendiculares à gravidade efetiva <b>g</b> − <b>a</b>:</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{a_x}{g + a_z}`)}</div>
      <p>Com <i>a<sub>x</sub></i> = ${M.CART.a} m/s², a superfície inclina ${f(M.surfDeg(M.CART.a), 1)}°, e num tanque de ${M.CART.w} m a água sobe ${f(M.rearRise(M.CART.a) * 100, 1)} cm pela parede de trás. É essa a folga que um caminhão-tanque precisa ter para frear sem derramar.</p>`,
    cam: cam('accel', 2.4, { dy: 0.8, el: 8 }), lit: 'cart', look: {}, scene: 'accel',
    fig: "Um tanque num carrinho acelerado",
  },
  {
    kicker: '3.7', title: "Movimento de corpo rígido: rotação", sub: "uma superfície livre em forma de paraboloide",
    body: `
      <p class="lede">Gire uma lata de água com velocidade constante e, depois que as paredes arrastaram tudo até a mesma velocidade, ela gira como um sólido: cada partícula numa circunferência, acelerando em direção ao eixo com <i>rω</i>². A pressão precisa crescer para fora para fornecer isso, ∂<i>p</i>/∂<i>r</i> = ρ<i>rω</i>², e a superfície livre se torna um paraboloide:</p>
      <div class="eq">${tex(String.raw`z = z_0 + \frac{\omega^2 r^2}{2g}`)}</div>
      <p>A ${M.SPIN.w} rad/s (${f(M.rpm(M.SPIN.w), 0)} rpm) numa lata de raio ${f(M.SPIN.R * 100, 0)} cm, a água junto à parede fica ${f(M.paraRise(M.SPIN.w) * 100, 1)} cm acima da água no centro. Um paraboloide contém exatamente metade do volume do cilindro que o envolve, então o centro desce metade disso, ${f(M.paraRise(M.SPIN.w) * 50, 1)} cm, e a parede sobe a outra metade.</p>
      <p>Gire uma cuba de vidro fundido ou de mercúrio e a superfície é um espelho parabólico perfeito: os telescópios de espelho líquido são feitos assim.</p>`,
    cam: cam('spin', 2.0, { dy: 0.55, el: 22 }), lit: 'spin', look: {}, scene: 'spin',
    fig: "Uma lata de água girando",
  },
];

export const PLATES = {
  wall: { text: "A parede suporta todo o prisma de pressão. Seu momento fletor na base é F_R vezes H/3, que cresce com o cubo da profundidade.", facts: s => { const h = M.wallLevel(ph('prism', s)); return [['depth', `${f(h, 2)} m`], ["F_R = γh²b/2", kN(M.wallF(h))], ["momento na base", `${f(M.wallF(h) * h / 3 / 1000, 1)} kN·m`]]; } },
  prismP: { text: "O prisma de pressão: γh em cada profundidade, desenhado como setas. Seu volume é a força; seu centroide, a um terço da altura, é onde ela atua.", facts: s => { const h = M.wallLevel(ph('prism', s)); return [["pressão no fundo γh", `${f(M.GAMMA * h / 1000, 1)} kPa`], ['F_R', kN(M.wallF(h))], ["atua na profundidade", `${f(M.wallYR(h), 2)} m`]]; } },
  gate: { text: "A comporta: pressão normal a ela em todo ponto, crescendo ao longo da inclinação. O total é a pressão no seu centroide vezes sua área.", facts: s => { const q = M.gateAt(ph('plane', s)); return [['h_c', `${f(M.gateHc(q), 3)} m`], ['A', `${f(M.gateA(q), 2)} m²`], ['F_R', kN(M.gateF(q), 2)], ['y_R', `${f(M.gateYR(q), 3)} m plano abaixo`]]; } },
  gate2: { text: "O centroide (tinta) e o centro de pressão (vermelho). A distância entre eles é I/(y_c A), diminuindo à medida que a comporta desce.", facts: s => { const d = M.copTop(ph('cop', s)); return [["profundidade da borda superior", `${f(d, 2)} m`], ['F_R', kN(M.copF(d), 2)], ['y_c', `${f(M.copYc(d), 3)} m`], ['y_R', `${f(M.copYR(d), 3)} m`]]; } },
  arc: { text: "A pressão na comporta, cada seta ao longo de um raio. Elas se somam numa única força que passa pelo centro do círculo.", facts: () => [['radius', `${R} m`], ['width', `${M.ARC.b} m`], ["pressão no fundo", `${f(M.GAMMA * R / 1000, 1)} kPa`]] },
  comps: { text: "F_H é a força sobre a projeção vertical; F_V é o peso do quarto de círculo de água acima da comporta. Sua resultante passa pelo centro.", facts: () => [["F_H = γ(R/2)(Rb)", kN(M.arcFH(), 2)], ["F_V = γ(πR²/4)b", kN(M.arcFV(), 2)], ['F_R', kN(M.arcF(), 2)], ["ângulo abaixo da horizontal", `${f(M.arcAngle() * 180 / Math.PI, 1)}°`]] },
  sphere: { text: "As forças sobre a bola: o peso para baixo, a tração e o empuxo para cima. Elas se equilibram em qualquer profundidade, então a tração no cabo é o peso menos o empuxo.", facts: s => { const sk = M.sunk(ph('buoy', s)); return [['sunk', `${f(Math.min(Math.max(sk, 0), 2 * M.BALL.r) * 100, 1)} cm de ${f(M.BALL.r * 200, 0)}`], ["V deslocado", `${f(M.capV(sk) * 1000, 1)} L`], ['F_B', `${f(M.buoyF(sk), 0)} N`], ["T = W − F_B", `${f(M.tension(sk), 0)} N`]]; } },
  barge: { text: "G fica parado na caixa; B se move para o lado baixo quando ela inclina; a linha do empuxo cruza o eixo central em M, acima de G, então o binário endireita a caixa.", facts: s => { const t = M.rollDeg(ph('stability', s)) * Math.PI / 180; return [['heel', `${f(t * 180 / Math.PI, 1)}°`], ['GM', `${f(M.GM(), 3)} m`], ["B se deslocou para o lado", `${f(M.bShift(t).y * 100, 1)} cm`], ["braço de endireitamento GZ", `${f(M.rightingArm(Math.abs(t)) * 100, 1)} cm`]]; } },
  cart: { text: "A superfície livre é perpendicular a g − a, a gravidade que a água sente no tanque acelerado.", facts: s => { const a = M.accelAt(ph('accel', s)); return [['a_x', `${f(a, 2)} m/s²`], ["tan θ = a/g", f(M.slope(a), 3)], ['θ', `${f(M.surfDeg(a), 1)}°`], ["elevação na parte de trás", `${f(M.rearRise(a) * 100, 1)} cm`]]; } },
  spin: { text: "Cada partícula se move numa circunferência; a pressão, crescendo para fora, fornece sua aceleração centrípeta, e a superfície livre acompanha a pressão.", facts: s => { const w = M.omegaAt(ph('spin', s)); return [['ω', `${f(w, 2)} rad/s`], ["parede acima do centro", `${f(M.paraRise(w) * 100, 1)} cm`], ["profundidade no centro", `${f(M.surfaceAt(0, w) * 100, 1)} cm`], ["profundidade na parede", `${f(M.surfaceAt(M.SPIN.R, w) * 100, 1)} cm`]]; } },
};
