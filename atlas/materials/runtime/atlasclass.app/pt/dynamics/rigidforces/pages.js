// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const [SP, DI, HO] = M.SHAPES;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Cinética plana de um corpo rígido", sub: "forças, momentos e o movimento que eles causam",
    body: `
      <p class="lede">Deixe uma esfera maciça, um disco maciço e um aro partirem juntos do topo de um plano inclinado. Quaisquer que sejam suas massas e tamanhos, eles chegam à base sempre na mesma ordem: a esfera, depois o disco, depois o aro.</p>
      <p>O Capítulo 2 diria que os três aceleram a <i>g</i> sen θ. Isso vale para um bloco deslizando sem atrito, mas um corpo que rola também precisa ser posto a girar, e o quanto isso custa depende de onde está sua massa. O <b>momento de inércia de massa</b> <i>I</i> mede isso: o aro tem toda a massa na borda, então, para a mesma massa e o mesmo raio, é o mais difícil de pôr a girar.</p>
      <p>Este capítulo acrescenta uma equação de momentos a ΣF = <i>ma</i>. Para um plano de ${M.RACE.deg}° e ${M.RACE.L} m, um corpo com ${tex.inline(String.raw`I = k\,mr^2`)} desce rolando com ${tex.inline(String.raw`a = \dfrac{g\sin\theta}{1 + k}`)} (a página 6.4 mostra por quê). As acelerações e os tempos até a base:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{sphere, } k = \tfrac25&: \ ${n(SP.a, 2)}\text{ m/s}^2,\ ${n(SP.t, 2)}\text{ s} \\ \text{disk, } k = \tfrac12&: \ ${n(DI.a, 2)}\text{ m/s}^2,\ ${n(DI.t, 2)}\text{ s} \\ \text{hoop, } k = 1&: \ ${n(HO.a, 2)}\text{ m/s}^2,\ ${n(HO.t, 2)}\text{ s} \end{aligned}`)}</div>
      <p>A massa e o raio se cancelam; só a forma conta. Um bloco deslizando sem atrito venceria os três, em ${n(M.T_SLIDE, 2)} s.</p>`,
    cam: cam('open', 21, { az: -3, el: 4 }), lit: 'oHoop', look: {}, scene: 'open',
    fig: "O aro sempre perde",
  },
  {
    kicker: '6.1', title: "Momento de inércia de massa", sub: "como a massa resiste a girar",
    body: `
      <p class="lede">Na rotação, o momento de inércia faz o papel que a massa faz no movimento em linha reta. Cada pedaço de massa conta pelo quadrado de sua distância ao eixo:</p>
      <div class="eq">${tex(String.raw`I = \int r^2\,dm`)}</div>
      <p>medido em kg·m². Alguns casos que aparecem sempre, cada um em relação a um eixo pelo centro de massa G: uma barra delgada, ${tex.inline(String.raw`\tfrac1{12}mL^2`)}; um disco ou cilindro maciço, ${tex.inline(String.raw`\tfrac12 mr^2`)}; um aro ou anel fino, ${tex.inline(String.raw`mr^2`)}; uma esfera maciça, ${tex.inline(String.raw`\tfrac25 mr^2`)}.</p>
      <p>Em relação a qualquer eixo paralelo a uma distância <i>d</i> de G, o <b>teorema dos eixos paralelos</b> dá</p>
      <div class="eq">${tex(String.raw`I = I_G + md^2`)}</div>
      <p>Uma barra de ${M.ROD.m} kg e ${M.ROD.L} m de comprimento tem ${tex.inline(String.raw`I_G = \tfrac1{12}(${M.ROD.m})(${M.ROD.L})^2 = ${n(M.I_G, 2)}\text{ kg}\cdot\text{m}^2`)}. Em relação à sua extremidade, ${tex.inline(String.raw`I_O = ${n(M.I_G, 2)} + ${M.ROD.m}(${M.ROD.L / 2})^2 = ${n(M.I_END, 2)}\text{ kg}\cdot\text{m}^2`)}, quatro vezes mais. O mesmo momento de ${M.TORQUE} N·m acelera a primeira a ${g(M.AL_G)} rad/s² e a segunda a apenas ${g(M.AL_END)} rad/s²: na figura, a barra em torno do meio dá quatro voltas enquanto a outra dá uma.</p>`,
    cam: cam('inertia', 20, { el: 4 }), lit: 'iMoment', look: {}, scene: 'inertia',
    fig: "Mesmo momento, um quarto do giro",
  },
  {
    kicker: '6.2', title: "Translação", sub: "mover-se sem girar",
    body: `
      <p class="lede">Um corpo rígido em movimento plano obedece a três equações: duas para seu centro de massa e uma para sua rotação,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_x = m(a_G)_x \\ \sum F_y = m(a_G)_y \\ \sum M_G = I_G\,\alpha \end{gathered}`)}</div>
      <p>Quando ele apenas se translada, α = 0, então os momentos em relação a G devem se equilibrar. Essa única condição define como a carga se divide entre os apoios.</p>
      <p>Um armário de ${M.CAB.m} kg, com ${M.CAB.w} m de largura e ${M.CAB.h} m de altura e G no meio, viaja em um caminhão que acelera a ${M.CAB.a} m/s². O atrito nos pés deve fornecer a ele ${tex.inline(String.raw`ma = ${M.F_CAB}\text{ N}`)} para a frente, ao nível do piso, ${M.CAB.h / 2} m abaixo de G. Com ${tex.inline(String.raw`N_r + N_f = mg`)} e os momentos em relação a G,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (N_r - N_f)\,\tfrac{${M.CAB.w}}{2} = ${M.F_CAB}\,(${M.CAB.h / 2}) \\ N_r = ${n(M.N_REAR, 2)}\text{ N}, \quad N_f = ${n(M.N_FRONT, 2)}\text{ N} \end{gathered}`)}</div>
      <p>O pé traseiro suporta cerca de quatro vezes o que suporta o dianteiro. Em ${tex.inline(String.raw`a = g\,w/h = ${n(M.A_TIP, 2)}\text{ m/s}^2`)} a força do pé dianteiro chega a zero e o armário tomba para trás, desde que o atrito (μ acima de ${n(M.MU_MIN, 3)} a 2 m/s²) o impeça de deslizar antes.</p>`,
    cam: cam('tip', 20, { az: 2, el: 4 }), lit: 'tFeet', look: {}, scene: 'tip',
    fig: "O pé traseiro suporta a carga",
  },
  {
    kicker: '6.3', title: "Rotação em torno de um eixo fixo", sub: "girando em torno de um pino",
    body: `
      <p class="lede">Um corpo que gira em torno de um pino fixo O tem seu centro de massa sobre um círculo, de modo que ${tex.inline(String.raw`(a_G)_t = \alpha r_G`)} e ${tex.inline(String.raw`(a_G)_n = \omega^2 r_G`)}. Tomar momentos em relação ao pino tira de cena sua força desconhecida:</p>
      <div class="eq">${tex(String.raw`\sum M_O = I_O\,\alpha`)}</div>
      <p>A barra da página 6.1 está presa por um pino em uma extremidade e é solta da horizontal. Na liberação, ω = 0, e seu peso atua a ${M.ROD.L / 2} m do pino:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac13 mL^2\,\alpha \\ \alpha = \frac{3g}{2L} = ${n(M.AL0, 2)}\text{ rad/s}^2 \end{gathered}`)}</div>
      <p>Assim G começa a descer com ${tex.inline(String.raw`\alpha L/2 = ${n(M.AG0, 2)}\text{ m/s}^2`)}, menos que <i>g</i>: o pino ainda sustenta a barra, com ${tex.inline(String.raw`mg - ma_G = ${n(M.A_T0, 2)}\text{ N}`)}, um quarto de seu peso. (A extremidade livre começa a descer com 1.5<i>g</i>, mais rápido que uma bola solta.)</p>
      <p>Durante a oscilação, as mesmas duas equações dão a força do pino em cada ângulo θ abaixo da horizontal: ${tex.inline(String.raw`\tfrac14 mg\cos\theta`)} transversal à barra e ${tex.inline(String.raw`\tfrac52 mg\sin\theta`)} ao longo dela, em direção ao pino.</p>`,
    cam: cam('pinned', 17, { dx: -1.4, el: 4 }), lit: 'pPin', look: {}, scene: 'pinned',
    fig: "O pino segura um quarto",
  },
  {
    kicker: '6.4', title: "Movimento plano geral", sub: "rolamento, e quando há deslizamento",
    body: `
      <p class="lede">Um corpo que se move e gira ao mesmo tempo precisa das três equações, mais um vínculo cinemático entre a<sub>G</sub> e α. Para rolamento sem deslizamento, esse vínculo é ${tex.inline(String.raw`a_G = \alpha r`)}.</p>
      <p>Um disco de ${M.DK.m} kg e raio ${M.DK.r} m rola a partir do repouso por um plano de ${M.DK.deg}°. Ao longo do plano, e momentos em relação a G (só o atrito <i>F</i> tem um):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\sin\theta - F = m a_G \\ F r = \tfrac12 m r^2\,\alpha \\ a_G = \tfrac23 g\sin\theta = ${n(M.A_DK, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>com α = ${n(M.AL_DK, 1)} rad/s², atrito ${tex.inline(String.raw`F = \tfrac13 mg\sin\theta = ${n(M.F_DK, 2)}\text{ N}`)} plano acima e ${tex.inline(String.raw`N = mg\cos\theta = ${n(M.N_DK, 2)}\text{ N}`)}. O atrito não realiza trabalho aqui (o ponto de contato não desliza), mas sem ele o disco não poderia girar de modo algum.</p>
      <p>A resposta só vale se o piso puder fornecer esse atrito: ${tex.inline(String.raw`F \le \mu_s N`)}, então μ<sub>s</sub> deve ser pelo menos ${tex.inline(String.raw`\tfrac13\tan\theta = ${n(M.MU_DK, 3)}`)}. Em um plano mais escorregadio, ele desliza enquanto gira. Então <i>F</i> = μ<sub>k</sub><i>N</i> e o vínculo de rolamento deixa de valer: com μ<sub>k</sub> = ${M.MU_SL}, ${tex.inline(String.raw`a_G = ${n(M.A_SL, 2)}\text{ m/s}^2`)}, mas α é só ${n(M.AL_SL, 2)} rad/s².</p>`,
    cam: cam('incline', 19, { az: -2, el: 4 }), lit: 'dFric', look: {}, scene: 'incline',
    fig: "O atrito o faz girar",
  },
  {
    kicker: '6.5', title: "Trabalho e energia", sub: "energia no movimento e na rotação",
    body: `
      <p class="lede">A energia cinética de um corpo rígido tem uma parte para o movimento do seu centro e uma parte para sua rotação:</p>
      <div class="eq">${tex(String.raw`T = \tfrac12 m v_G^2 + \tfrac12 I_G\,\omega^2`)}</div>
      <p>Para rotação em torno de um pino fixo O, as duas se combinam em ${tex.inline(String.raw`T = \tfrac12 I_O\,\omega^2`)}. Com isso, o ${tex.inline(String.raw`T_1 + V_1 = T_2 + V_2`)} do Capítulo 3 funciona para corpos como funcionava para partículas, e geralmente é o caminho mais rápido até uma velocidade.</p>
      <p>A barra com pino de novo, descendo da horizontal até a vertical. G desce ${M.ROD.L / 2} m:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac12\left(\tfrac13 mL^2\right)\omega^2 \\ \omega = \sqrt{\frac{3g}{L}} = ${n(M.W_BOT, 2)}\text{ rad/s} \end{gathered}`)}</div>
      <p>Os ${n(M.T_BOT, 2)} J de energia cinética na parte mais baixa são toda a energia potencial cedida. Agora a força do pino pode vir de ΣF = <i>ma</i><sub>G</sub>: G se move em um círculo com ${tex.inline(String.raw`\omega^2 L/2`)} em direção ao pino, então o pino puxa para cima com ${tex.inline(String.raw`mg + m\omega^2 L/2 = ${n(M.A_BOT, 2)}\text{ N}`)}, duas vezes e meia o peso. Sem atrito no pino, a barra oscila até a outra horizontal e volta, para sempre.</p>`,
    cam: cam('pinned', 21, { dx: 0.6, el: 4 }), lit: 'pBars', look: {}, scene: 'pinned',
    fig: "T e V se trocam, o total se mantém",
  },
  {
    kicker: '6.6', title: "Impulso e quantidade de movimento", sub: "momento angular em torno de um pino",
    body: `
      <p class="lede">Para um corpo rígido, a quantidade de movimento linear é ${tex.inline(String.raw`m\mathbf v_G`)} e o momento angular em relação a G é ${tex.inline(String.raw`I_G\,\omega`)}. Em relação a um pino fixo O, é ${tex.inline(String.raw`I_O\,\omega`)}. Os impulsos os alteram como no Capítulo 4:</p>
      <div class="eq">${tex(String.raw`I_O\,\omega_1 + \sum\int M_O\,dt = I_O\,\omega_2`)}</div>
      <p>Em uma pancada súbita, o impulso do pino é desconhecido, mas não tem momento em relação ao pino. Assim, o momento angular em relação ao pino se conserva durante o impacto, mesmo que a quantidade de movimento linear não se conserve.</p>
      <p>Uma bola de ${M.HIT.m} kg a ${M.HIT.v} m/s atinge a extremidade da barra pendurada e fica grudada. Em relação ao pino:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.HIT.m}(${M.HIT.v})(${M.ROD.L}) = \left(${n(M.I_END, 2)} + ${M.HIT.m}(${M.ROD.L})^2\right)\omega \\ \omega = \frac{${n(M.H_HIT, 2)}}{${n(M.I_HIT, 3)}} = ${n(M.W_HIT, 3)}\text{ rad/s} \end{gathered}`)}</div>
      <p>A energia depois a leva até ${n(M.PHI_HIT * 180 / Math.PI, 1)}°. O pino deu um impulso de ${n(M.J_PIN, 2)} N·s ao longo da direção da pancada durante o golpe. Se o golpe for a ${tex.inline(String.raw`\tfrac23 L = ${M.X_PERC}\text{ m}`)} abaixo do pino, o <b>centro de percussão</b>, o pino não sente nada: o ponto ideal de um taco ou do cabo de um martelo.</p>`,
    cam: cam('strike', 19, { el: 4 }), lit: 'sSwing', look: {}, scene: 'strike',
    fig: "Conservado em torno do pino",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pin = s => M.pinTh(P('pinned', s));

export const PLATES = {
  oSphere: { text: "Uma esfera maciça: a menor parte de sua massa longe do centro.", facts: () => [['a', `${g(SP.a, 3)} m/s²`], ['time', `${g(SP.t, 2)} s`]] },
  oDisk: { text: "Um disco maciço.", facts: () => [['a', `${g(DI.a, 3)} m/s²`], ['time', `${g(DI.t, 2)} s`]] },
  oHoop: { text: "Um aro: toda a massa na borda, de modo que a maior parte de sua energia vai para o giro.", facts: () => [['a', `${g(HO.a, 3)} m/s²`], ['time', `${g(HO.t, 2)} s`]] },
  oFinish: { text: `${M.RACE.L} m plano abaixo, em uma rampa de ${M.RACE.deg}°.`, facts: s => [['t', `${g(M.raceT(P('open', s)), 2)} s`]] },
  iMid: { text: "A barra girando em torno do seu ponto médio.", facts: s => [['α', `${g(M.AL_G)} rad/s²`], ['ω', `${g(M.inW(M.AL_G, P('inertia', s)), 2)} rad/s`]] },
  iEnd: { text: "A mesma barra girando em torno da extremidade: I = I_G + m(L/2)².", facts: s => [['α', `${g(M.AL_END)} rad/s²`], ['ω', `${g(M.inW(M.AL_END, P('inertia', s)), 2)} rad/s`]] },
  iMoment: { text: "O mesmo momento em cada barra, depois invertido para levar as duas de volta ao repouso.", facts: () => [['M', `${M.TORQUE} N·m`]] },
  tTruck: { text: "A carroceria do caminhão, acelerando. A estrada rola para trás cada vez mais rápido.", facts: s => [['a', `${M.tipOn(P('tip', s)) ? M.CAB.a : 0} m/s²`]] },
  tCab: { text: "O armário, carregado sem deslizar nem tombar.", facts: () => [["extremidades a", `${g(M.A_TIP, 2)} m/s²`]] },
  tFeet: { text: "A força do piso e o atrito em cada pé. Só o total do atrito é fixo (ma), não como ele se divide.", facts: s => { const a = M.tipOn(P('tip', s)) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return [["N traseira", `${g(nr, 1)} N`], ["N dianteira", `${g(M.CAB.m * M.G - nr, 1)} N`]]; } },
  tKin: { text: "O peso em G, e ma: a soma das forças.", facts: () => [['W', `${g(M.CAB.m * M.G, 1)} N`], ['ma', `${M.F_CAB} N`]] },
  pRod: { text: `A barra de ${M.ROD.m} kg e ${M.ROD.L} m, oscilando em um pino sem atrito.`, facts: s => { const th = pin(s); return [["θ abaixo da horizontal", `${g(th * 180 / Math.PI, 1)}°`], ['ω', `${g(M.pinW(th), 2)} rad/s`], ['α', `${g(M.pinAl(th), 2)} rad/s²`]]; } },
  pPin: { text: "A força do pino sobre a barra: ¼mg cos θ transversal a ela, 2.5mg sen θ ao longo dela.", facts: s => { const th = pin(s); return [['across', `${g(M.pinAt(th), 2)} N`], ['along', `${g(M.pinAn(th), 2)} N`]]; } },
  pBars: { text: "Energia cinética ½I_Oω², energia potencial a partir do ponto mais baixo de G, e sua soma.", facts: s => { const T = 0.5 * M.I_END * M.pinW(pin(s)) ** 2; return [['T', `${g(T, 2)} J`], ['V', `${g(M.T_BOT - T, 2)} J`]]; } },
  dDisk: { text: `Um disco de ${M.DK.m} kg e raio ${M.DK.r} m, rolando sem deslizar.`, facts: s => { const t = M.dkT(P('incline', s)); return [['v_G', `${g(M.A_DK * t, 2)} m/s`], ['ω', `${g(M.A_DK * t / M.DK.r, 2)} rad/s`]]; } },
  dForces: { text: "O peso, em G, e a força normal, perpendicular ao plano e passando por G.", facts: () => [['W', `${g(M.DK.m * M.G, 1)} N`], ['N', `${g(M.N_DK, 2)} N`]] },
  dFric: { text: "Atrito no contato, plano acima (desenhado três vezes mais longo). Só ele faz o disco girar.", facts: () => [['F', `${g(M.F_DK, 2)} N`], ["exige μ ≥", `${g(M.MU_DK, 3)}`]] },
  dAcc: { text: "A aceleração do centro, plano abaixo.", facts: () => [['a_G', `${g(M.A_DK, 2)} m/s²`], ['α', `${g(M.AL_DK, 1)} rad/s²`]] },
  sRod: { text: `A barra de ${M.ROD.m} kg, pendurada em um pino.`, facts: () => [['I_O', `${g(M.I_END, 2)} kg·m²`]] },
  sBall: { text: `Uma bola de ${M.HIT.m} kg a ${M.HIT.v} m/s. Seu momento angular em relação ao pino é mvd.`, facts: () => [['H_O', `${g(M.H_HIT, 2)} kg·m²/s`]] },
  sSwing: { text: "A barra e a bola após o choque, e a altura a que oscilam.", facts: () => [["ω logo após", `${g(M.W_HIT, 3)} rad/s`], ["oscila até", `${g(M.PHI_HIT * 180 / Math.PI, 1)}°`]] },
  sPerc: { text: "O centro de percussão, a dois terços do caminho para baixo. Uma pancada aqui deixa o pino sem carga.", facts: () => [["abaixo do pino", `${M.X_PERC} m`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidforces.mjs
