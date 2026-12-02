// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Trabalho e energia", sub: "o que uma força faz ao longo de uma distância",
    body: `
      <p class="lede">ΣF = <i>ma</i> dá a aceleração em um instante. Muitas vezes a pergunta é apenas com que velocidade algo estará quando chegar a algum lugar: na base de uma colina, no fim do empurrão de uma mola. Integrar a lei de Newton ao longo da trajetória responde isso diretamente, sem o tempo.</p>
      <p>Escreva a parte tangencial da lei como ${tex.inline(String.raw`F_t = m v\,dv/ds`)} e integre da posição 1 à posição 2:</p>
      <div class="eq">${tex(String.raw`\int_{s_1}^{s_2} F_t\,ds = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`)}</div>
      <p>O lado esquerdo é o <b>trabalho</b> realizado pelas forças; o lado direito é a variação da <b>energia cinética</b> ${tex.inline(String.raw`T = \tfrac12 mv^2`)}. Ambos são escalares, medidos em joules (1 J = 1 N·m), então não há direções a decompor.</p>
      <p>O pêndulo de ${M.PEN.m} kg e ${M.PEN.L} m de comprimento é solto de ${M.PEN.deg}°. A gravidade realiza ${g(M.PEN_E, 2)} J de trabalho na descida, então na parte mais baixa ${tex.inline(String.raw`v = \sqrt{2(${n(M.PEN_E, 2)})/${M.PEN.m}} = ${n(M.PEN_V, 2)}\text{ m/s}`)}, qualquer que seja a forma do arco. Depois ela devolve esse trabalho na subida. As barras mostram a energia passando entre cinética e potencial enquanto o total permanece o mesmo.</p>`,
    cam: cam('open', 19, { az: -4, el: 5, dx: -0.2 }), lit: 'oBars', look: {}, scene: 'open',
    fig: "T e V trocando de lugar",
  },
  {
    kicker: '3.1', title: "O trabalho de uma força", sub: "força vezes distância, ao longo do movimento",
    body: `
      <p class="lede">Uma força <b>F</b> realiza trabalho ${tex.inline(String.raw`U = \int \mathbf F\cdot d\mathbf r`)} conforme seu ponto de aplicação se move. Só conta a parte da força ao longo do movimento: uma força perpendicular ao movimento, como a força normal sobre um corpo que desliza em uma superfície, não realiza nenhum.</p>
      <ul>
        <li><b>Uma força constante</b> com ângulo θ em relação a um movimento retilíneo Δ<i>s</i>: ${tex.inline(String.raw`U = F\cos\theta\,\Delta s`)}. Uma força de ${M.CF.F} N a ${M.CF.deg}° ao longo de ${M.CF.d} m realiza ${g(M.U_CF, 1)} J.</li>
        <li><b>Um peso</b>: ${tex.inline(String.raw`U = -W\,\Delta y`)}, negativo na subida, positivo na descida, qualquer que seja a trajetória.</li>
        <li><b>Uma mola</b> de rigidez <i>k</i>, com alongamento <i>s</i> a partir de seu comprimento livre: ${tex.inline(String.raw`U = -\tfrac12 k(s_2^2 - s_1^2)`)} sobre o corpo preso a ela.</li>
        <li><b>Atrito cinético</b>: ${tex.inline(String.raw`U = -\mu_k N\,\Delta s`)}, sempre negativo, e depende do comprimento da trajetória.</li>
      </ul>
      <p>Em um gráfico de força em função da posição, o trabalho é a área sob a curva. A força de uma mola <i>ks</i> é uma reta, então o trabalho entre dois alongamentos é um trapézio. Puxando um bloco de ${M.SPR.s1} m a ${M.SPR.s2} m contra uma mola de ${M.SPR.k} N/m, a mola realiza</p>
      <div class="eq">${tex(String.raw`U = -\tfrac12(${M.SPR.k})(${M.SPR.s2}^2 - ${M.SPR.s1}^2) = ${n(M.U_SPR, 2)}\text{ J}`)}</div>
      <p>sobre o bloco. É negativo porque a mola puxa de volta enquanto o bloco se afasta; ao deixá-la voltar, a mola realiza +${g(-M.U_SPR)} J. O trabalho não é ½<i>k</i>(Δ<i>s</i>)², que daria apenas ${g(0.5 * M.SPR.k * (M.SPR.s2 - M.SPR.s1) ** 2)} J: a mola já estava esticada.</p>`,
    cam: cam('work', 20, { az: 3, dy: 0.4 }), lit: 'wArea', look: {}, scene: 'work',
    fig: "O trabalho é a área sob F",
  },
  {
    kicker: '3.2', title: "O princípio do trabalho e energia", sub: "T₁ + ΣU₁₋₂ = T₂",
    body: `
      <p class="lede">Somar o trabalho de todas as forças sobre uma partícula dá sua variação de energia cinética:</p>
      <div class="eq">${tex(String.raw`T_1 + \sum U_{1\to2} = T_2`)}</div>
      <p>Desenhe o diagrama de corpo livre, decida quais forças realizam trabalho, some seu trabalho ao longo da trajetória e a velocidade surge. Forças que não realizam trabalho (aqui a força normal, a reação de um pino) nunca entram.</p>
      <p>A rampa do Capítulo 2 de novo: um caixote de ${M.RAMP.m} kg solto em um plano de ${M.RAMP.deg}° com μ<sub>k</sub> = ${M.RAMP.mu}, após ${M.RAMP.d} m.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} U_W &= mg\sin\theta\,d = ${n(M.U_W, 2)}\text{ J} \\ U_f &= -\mu_k mg\cos\theta\,d = ${n(M.U_F, 2)}\text{ J} \\ T_2 &= ${n(M.U_W, 2)} - ${n(-M.U_F, 2)} = ${n(M.T_END, 2)}\text{ J} \end{aligned}`)}</div>
      <p>logo ${tex.inline(String.raw`v_2 = \sqrt{2T_2/m} = ${n(M.V_END, 2)}\text{ m/s}`)}, a mesma resposta que ΣF = <i>ma</i> deu, sem achar a aceleração nem o tempo. As barras fazem o balanço enquanto o caixote desliza: o trabalho do peso (positivo), o do atrito (negativo, mostrado pelo seu módulo) e a energia cinética que eles deixam.</p>
      <p>O princípio também vale para um sistema de partículas, se o trabalho das forças internas for contado. Para corpos ligados por um cabo inextensível esticado, esses trabalhos internos se cancelam em pares.</p>`,
    cam: cam('ramp', 19.5, { az: -3, dx: -0.3 }), lit: 'rBars', look: {}, scene: 'ramp',
    fig: "O balanço do trabalho",
  },
  {
    kicker: '3.3', title: "Potência e rendimento", sub: "a rapidez com que o trabalho é realizado",
    body: `
      <p class="lede"><b>Potência</b> é a taxa com que se realiza trabalho. Para uma força sobre uma partícula em movimento,</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = \mathbf F\cdot\mathbf v`)}</div>
      <p>medida em watts (1 W = 1 J/s). Uma máquina é classificada pela potência que consegue fornecer, não pelo trabalho: a mesma elevação feita devagar exige um motor menor.</p>
      <p>Um guincho ergue ${M.HOIST.m} kg a uma velocidade constante de ${M.HOIST.v} m/s. Com velocidade constante, a tração no cabo é igual ao peso, então a potência fornecida à carga é</p>
      <div class="eq">${tex(String.raw`\begin{gathered} P_{\text{out}} = Tv = mgv \\ = (${M.HOIST.m})(${M.G})(${M.HOIST.v}) = ${n(M.P_OUT, 0)}\text{ W} \end{gathered}`)}</div>
      <p>Nenhuma máquina entrega tudo o que recebe; o atrito e as perdas elétricas transformam parte em calor. O <b>rendimento</b> é ${tex.inline(String.raw`\varepsilon = P_{\text{out}}/P_{\text{in}}`)}. Para um motor com rendimento de ${g(M.HOIST.eff * 100)}%, ${tex.inline(String.raw`P_{\text{in}} = ${n(M.P_OUT, 0)}/${M.HOIST.eff} = ${n(M.P_IN / 1000, 2)}\text{ kW}`)}, e ${g((M.P_IN - M.P_OUT) / 1000, 2)} kW se perdem.</p>
      <p>A mesma fórmula dimensiona o motor de um carro: a ${M.CAR.v} m/s contra ${M.CAR.F} N de arrasto e resistência ao rolamento, manter a velocidade exige ${tex.inline(String.raw`Fv = ${n(M.P_CAR / 1000, 0)}\text{ kW}`)} nas rodas, cerca de 20 cavalos-vapor. Como o arrasto cresce com <i>v</i>², a potência para manter a velocidade cresce com <i>v</i>³.</p>`,
    cam: cam('hoist', 19.5, { az: 3, dx: -0.6 }), lit: 'hBars', look: {}, scene: 'hoist',
    fig: "Potência de entrada, potência de saída",
  },
  {
    kicker: '3.4', title: "Forças conservativas", sub: "trabalho que depende apenas dos extremos",
    body: `
      <p class="lede">O trabalho da gravidade entre dois pontos é −<i>W</i>Δ<i>y</i>, qualquer que seja a trajetória; o mesmo vale para uma mola, −½<i>k</i>(<i>s</i>₂² − <i>s</i>₁²). Forças como essas são <b>conservativas</b>, e cada uma tem uma <b>energia potencial</b> <i>V</i>, de modo que seu trabalho é ${tex.inline(String.raw`U_{1\to2} = V_1 - V_2`)}:</p>
      <div class="eq">${tex(String.raw`V_g = Wy \qquad V_e = \tfrac12 ks^2`)}</div>
      <p>A força é a inclinação do potencial, apontando morro abaixo: ${tex.inline(String.raw`\mathbf F = -\nabla V`)}. O atrito e o arrasto não são conservativos: seu trabalho depende da distância percorrida pelo corpo, e eles sempre retiram energia.</p>
      <p>Duas pistas sem atrito ligam A, a ${M.DROP.h} m de altura, a B, a ${M.DROP.w} m de distância horizontal na base. A gravidade realiza o mesmo trabalho em qualquer uma, então uma bola chega a B com a mesma velocidade nas duas:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_B = \sqrt{2gh} \\ = \sqrt{2(${M.G})(${M.DROP.h})} = ${n(M.V_DROP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>Mas não ao mesmo tempo. A pista reta leva ${g(M.LINE.T, 2)} s; a curva, que desce íngreme primeiro e ganha velocidade cedo, leva ${g(M.CYC.T, 2)} s. Sua forma é uma ciclóide, o caminho mais rápido entre dois pontos (a braquistócrona). A energia dá a velocidade; só as equações de movimento dão o tempo.</p>`,
    cam: cam('paths', 16.5, { az: -4 }), lit: 'cSpeed', look: {}, scene: 'paths',
    fig: "Mesma queda, mesma velocidade, tempos diferentes",
  },
  {
    kicker: '3.5', title: "Conservação da energia", sub: "T₁ + V₁ = T₂ + V₂",
    body: `
      <p class="lede">Quando toda força que realiza trabalho é conservativa, seu trabalho pode ser passado para o outro lado como energia potencial, e o que resta é uma lei de conservação:</p>
      <div class="eq">${tex(String.raw`T_1 + V_1 = T_2 + V_2`)}</div>
      <p>A mola de um lançador, <i>k</i> = ${M.LAU.k} N/m, é comprimida ${M.LAU.x} m contra um bloco de ${M.LAU.m} kg e liberada sobre uma pista lisa que curva para cima. Tudo começa como energia da mola:</p>
      <div class="eq">${tex(String.raw`V_e = \tfrac12(${M.LAU.k})(${M.LAU.x})^2 = ${n(M.LAU_E, 1)}\text{ J}`)}</div>
      <p>Ele deixa a mola a ${tex.inline(String.raw`\sqrt{2(${n(M.LAU_E)})/${M.LAU.m}} = ${n(M.LAU_V0, 2)}\text{ m/s}`)}. A ${M.LAU_Y} m de altura na pista, ${g(M.LAU.m * M.G * M.LAU_Y, 2)} J são gravitacionais, então</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \tfrac12(${M.LAU.m})v^2 = ${n(M.LAU_E)} - ${n(M.LAU.m * M.G * M.LAU_Y, 3)} \\ \Rightarrow\ v = ${n(M.LAU_VY, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>Ele sobe até que todos os ${g(M.LAU_E)} J sejam gravitacionais, a ${tex.inline(String.raw`h = ${n(M.LAU_E)}/(${M.LAU.m} \cdot ${M.G}) = ${n(M.LAU_H, 2)}\text{ m}`)}, depois desliza de volta e comprime a mola até onde ela começou. A forma da pista muda quanto dura a viagem, mas não a altura que o bloco atinge.</p>
      <p>Com atrito, escreva ${tex.inline(String.raw`T_1 + V_1 + U_{\text{nc}} = T_2 + V_2`)}, em que o trabalho não conservativo <i>U</i><sub>nc</sub> é negativo: a energia que vira calor.</p>`,
    cam: cam('launch', 21, { az: 3, dx: 0.8 }), lit: 'lBars', look: {}, scene: 'launch',
    fig: "Mola, gravidade, movimento: um só total",
  },
  {
    kicker: '3.6', title: "Energia e forças juntas: o loop", sub: "a que altura começar",
    body: `
      <p class="lede">A energia dá a velocidade em cada ponto; a equação na direção normal dá então a força que a pista precisa fornecer. Juntas, elas respondem a uma pergunta clássica: de que altura uma bola deve partir para completar um loop?</p>
      <p>No topo de um loop de raio <i>R</i>, a pista empurra para baixo com <i>N</i> e a gravidade puxa para baixo com <i>mg</i>; juntas elas devem fornecer <i>mv</i>²/<i>R</i>. A pista só pode empurrar, então <i>N</i> ≥ 0, e a menor velocidade possível da bola é</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg = \frac{mv_{\text{top}}^2}{R} \\ \Rightarrow\ v_{\text{top}} = \sqrt{gR} = ${n(M.V_TOP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>para <i>R</i> = ${M.LOOP.R} m. Energia da liberação (repouso, altura <i>h</i>) até o topo (altura 2<i>R</i>):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mgh = mg(2R) + \tfrac12 m(gR) \\ \Rightarrow\ h = 2.5R = ${n(M.H_MIN)}\text{ m} \end{gathered}`)}</div>
      <p>Qualquer altura menor e a bola sai da pista antes do topo. Na parte mais baixa ela está a ${g(M.V_BOT, 2)} m/s, e a pista deve empurrar para cima com</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N = mg + \frac{mv^2}{R} \\ = mg + 5mg = 6mg \end{gathered}`)}</div>
      <p>seis vezes o peso da bola, para qualquer loop e qualquer bola. (Uma bola real também rola, e parte de sua energia vai para o giro; o Capítulo 6 acrescenta isso de volta.)</p>`,
    cam: cam('loop', 22, { az: -2, dx: -0.4 }), lit: 'pNormal', look: {}, scene: 'loop',
    fig: "Justo o suficiente para completar o loop",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pen = s => M.penTh(P('open', s));
export const PLATES = {
  oPend: { text: `Um pêndulo de ${M.PEN.m} kg em um fio de ${M.PEN.L} m, oscilando a partir de ${M.PEN.deg}°.`, facts: s => [['angle', `${g(pen(s) * 180 / Math.PI, 1)}°`], ['height', `${g(M.PEN.L * (1 - Math.cos(pen(s))), 2)} m`]] },
  oVel: { text: "A velocidade do pêndulo, ao longo do seu arco.", facts: s => [['v', `${g(Math.sqrt(2 * Math.max(M.penT(pen(s)), 0) / M.PEN.m), 2)} m/s`]] },
  oBars: { text: "Energia cinética T, energia potencial V (zero na parte mais baixa) e sua soma.", facts: s => [['T', `${g(M.penT(pen(s)), 2)} J`], ['V', `${g(M.penV(pen(s)), 2)} J`], ["T + V", `${g(M.PEN_E, 2)} J`]] },
  wSpring: { text: `Uma mola de rigidez ${M.SPR.k} N/m. Sua força é ks, de volta ao comprimento livre.`, facts: s => [['s', `${g(M.sprS(P('work', s)), 3)} m`], ['F', `${g(M.SPR.k * M.sprS(P('work', s)), 1)} N`]] },
  wBlock: { text: "O bloco, puxado e solto de volta sobre um piso liso.", facts: () => [] },
  wLine: { text: "Força em função do alongamento: F = ks.", facts: () => [['slope', `${M.SPR.k} N/m`]] },
  wArea: { text: "A área sob a reta de s₁ até o alongamento atual: o trabalho realizado contra a mola até agora.", facts: s => { const sv = Math.max(M.sprS(P('work', s)), M.SPR.s1); return [['area', `${g(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2), 2)} J`]]; } },
  rCrate: { text: "O caixote, seu peso, a força normal (sem trabalho) e o atrito.", facts: s => [['s', `${g(M.rampS(P('ramp', s)), 2)} m`]] },
  rBars: { text: "Trabalho do peso (+), trabalho do atrito (−, desenhado pelo seu módulo) e a energia cinética que eles deixam.", facts: s => { const sd = M.rampS(P('ramp', s)), uw = M.U_W * sd / M.RAMP.d, uf = M.U_F * sd / M.RAMP.d; return [['U_W', `${g(uw, 1)} J`], ['U_f', `${g(uf, 1)} J`], ['T', `${g(uw + uf, 1)} J`]]; } },
  hMotor: { text: "O motor gira um tambor que enrola o cabo.", facts: () => [['P_in', `${g(M.P_IN / 1000, 2)} kW`], ['ε', `${M.HOIST.eff}`]] },
  hCrate: { text: `${M.HOIST.m} kg subindo com velocidade constante: a tração é igual ao peso.`, facts: () => [['T', `${g(M.HOIST.m * M.G, 0)} N`], ['v', `${M.HOIST.v} m/s`]] },
  hBars: { text: "Potência de entrada, potência na carga e a diferença perdida como calor.", facts: () => [['P_out', `${g(M.P_OUT / 1000, 2)} kW`], ['lost', `${g((M.P_IN - M.P_OUT) / 1000, 3)} kW`]] },
  cLine: { text: "Uma pista reta sem atrito de A a B.", facts: () => [['time', `${g(M.LINE.T, 3)} s`]] },
  cCurve: { text: "Uma ciclóide de A a B: íngreme no início, então ganha velocidade mais cedo.", facts: () => [['time', `${g(M.CYC.T, 3)} s`]] },
  cSpeed: { text: `Uma queda de ${M.DROP.h} m dá √(2gh) na base em qualquer pista sem atrito.`, facts: () => [['v_B', `${g(M.V_DROP, 2)} m/s`]] },
  lTrack: { text: "Uma pista lisa: plana, depois curvando para cima como y = (x − 2.5)²/2.5.", facts: () => [["topo alcançado", `${g(M.LAU_H, 2)} m`]] },
  lSpring: { text: `Uma mola de ${M.LAU.k} N/m, comprimida ${M.LAU.x} m.`, facts: () => [['stored', `${g(M.LAU_E)} J`]] },
  lBlock: { text: `O bloco de ${M.LAU.m} kg.`, facts: s => { const [x, y] = M.lauPos(P('launch', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.lauV([x, y]), 2)} m/s`]]; } },
  lBars: { text: "Energia da mola, energia gravitacional e energia cinética. Elas sempre somam os mesmos 40 J.", facts: s => { const [x, y] = M.lauPos(P('launch', s)), Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y; return [['V_e', `${g(Ve, 1)} J`], ['V_g', `${g(Vg, 1)} J`], ['T', `${g(Math.max(M.LAU_E - Ve - Vg, 0), 1)} J`]]; } },
  pTrack: { text: `Uma rampa que leva a um loop de raio ${M.LOOP.R} m.`, facts: () => [["altura inicial mínima", `${M.H_MIN} m`]] },
  pBall: { text: "Uma bola solta do repouso exatamente a 2.5R.", facts: s => { const [, y] = M.loopPos(P('loop', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.loopV([0, y]), 2)} m/s`]]; } },
  pNormal: { text: "No loop: a força da pista e o peso. No topo a força é zero; na parte mais baixa é 6mg.", facts: () => [["v no topo", `${g(M.V_TOP, 2)} m/s`], ["N na parte mais baixa", `${g(M.N_BOT, 1)} N (para 1 kg)`]] },
  pBars: { text: "Energia gravitacional e cinética ao longo do percurso.", facts: () => [['total', `${g(M.LOOP.m * M.G * M.H_MIN, 2)} J`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/workenergy.mjs
