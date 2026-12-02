// Chapter 4, page by page: fluid in motion, described as a field, held together by conservation of mass, and
// traded between pressure, speed and height by Bernoulli. Text on the left page; on the right, the camera, the one
// lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const B = M.BERN, N = M.NOZ, J = M.JET, E = M.EGL;
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Campos de escoamento e Bernoulli ", sub: "o fluido em movimento",
    body: `
      <p class="lede">Um fluido em movimento não é um único objeto com uma única velocidade. Cada ponto dele tem a sua, então a mecânica dos fluidos descreve o escoamento como um <b>campo de velocidade</b>: uma velocidade em cada ponto e em cada instante.</p>
      <div class="eq">${tex(String.raw`\mathbf V(x, y, z, t) = u\,\hat{\mathbf i} + v\,\hat{\mathbf j} + w\,\hat{\mathbf k}`)}</div>
      <p>A figura mostra água escoando direto contra uma parede e desviando-se para os lados: <i>u</i> = <i>kx</i>, <i>v</i> = −<i>ky</i>, com <i>k</i> = ${M.K} s⁻¹. Na origem a velocidade é zero, um <b>ponto de estagnação</b>. Nada aqui depende do tempo, então o escoamento é <b>permanente</b>.</p>
      <p>Uma <b>linha de corrente</b> é uma linha tangente à velocidade em todos os pontos. Ao longo de uma delas, d<i>y</i>/d<i>x</i> = <i>v</i>/<i>u</i> = −<i>y</i>/<i>x</i>, que integrada resulta em</p>
      <div class="eq">${tex(String.raw`xy = \text{constant}`)}</div>
      <p>uma família de hipérboles. No escoamento permanente, as linhas de corrente também são as trajetórias das partículas: os pontos azuis seguem por elas, desaceleram perto da parede e disparam para os lados.</p>`,
    cam: cam('field', 2.2, { dy: 2.1, el: 4, az: -6 }), lit: 'flow', look: {}, scene: 'field',
    fig: "Escoamento em direção a uma parede",
  },
  {
    kicker: '4.1', title: "Acompanhando uma partícula", sub: "Visões lagrangiana e euleriana",
    body: `
      <p class="lede">Há duas maneiras de observar um escoamento. Seguir uma partícula e registrar o que acontece com ela (a visão <b>lagrangiana</b>), ou ficar parado num ponto e registrar o que passa (a visão <b>euleriana</b>). A mecânica dos fluidos usa quase sempre a segunda, porque o campo é o que se pode medir.</p>
      <p>A sonda em (2, 1) lê sempre a mesma velocidade: o escoamento é permanente. Mesmo assim, a partícula solta em (${M.P41.x0}, ${M.P41.y0}) desacelera a partir de ${f(Math.hypot(...M.vel(M.P41.x0, M.P41.y0)), 2)} m/s, faz a curva e acelera de novo. Ela acelera porque <i>se move</i> para lugares onde a velocidade é diferente. A aceleração de uma partícula é a <b>derivada material</b> do campo:</p>
      <div class="eq">${tex(String.raw`\mathbf a = \underbrace{\frac{\partial \mathbf V}{\partial t}}_{\text{local}} + \underbrace{u\frac{\partial \mathbf V}{\partial x} + v\frac{\partial \mathbf V}{\partial y} + w\frac{\partial \mathbf V}{\partial z}}_{\text{convective}}`)}</div>
      <p>Aqui a parte local é zero e a parte convectiva não é:</p>
      <div class="eq">${tex(String.raw`a_x = u\frac{\partial u}{\partial x} = k^2x`)}</div>
      <div class="eq">${tex(String.raw`a_y = v\frac{\partial v}{\partial y} = k^2y`)}</div>
      <p>Na sonda, |<b>a</b>| = <i>k</i>²√5 = ${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s². Escoamento permanente não significa escoamento sem aceleração.</p>`,
    cam: cam('accel', 1.9, { dx: 0.2, dy: 2.1, el: 4, az: -8 }), lit: 'particle', look: {}, scene: 'accel',
    fig: "Uma partícula e uma sonda",
  },
  {
    kicker: '4.2', title: "Conservação da massa ", sub: "o que entra sai",
    body: `
      <p class="lede">A massa não é criada nem destruída; assim, no escoamento permanente por um tubo, a massa que passa por cada seção a cada segundo é a mesma. Para um líquido, cuja massa específica não muda, a vazão em volume também é a mesma:</p>
      <div class="eq">${tex(String.raw`\dot m = \rho A_1V_1 = \rho A_2V_2`)}</div>
      <div class="eq">${tex(String.raw`Q = A_1V_1 = A_2V_2`)}</div>
      <p>em que <i>V</i> é a velocidade média na seção. A água entra no bocal a ${f(N.V1, 0)} m/s por um tubo de ${f(N.D1 * 100, 0)} cm:</p>
      <div class="eq">${tex(String.raw`Q = \tfrac{\pi}{4}(${N.D1})^2(${f(N.V1, 0)}) = ${f(M.nozQ() * 1000, 2)}\ \text{L/s}`)}</div>
      <div class="eq">${tex(String.raw`V_2 = V_1\left(\frac{D_1}{D_2}\right)^2 = ${f(M.nozV2(), 0)}\ \text{m/s}`)}</div>
      <p>Reduzir o diâmetro à metade reduz a área a um quarto, então a água precisa ir quatro vezes mais rápido. A vazão em massa é ρ<i>Q</i> = ${f(M.nozMdot(), 1)} kg/s, em todas as seções.</p>
      <p>Observe os pontos: cada fatia de água entre dois deles contém o mesmo volume, então as fatias se alongam ao entrar na extremidade estreita. É por isso que um polegar sobre a mangueira faz a água esguichar.</p>`,
    cam: cam('continuity', 1.25, { dy: 0.9, el: 10, az: -14 }), lit: 'nozzle', look: {}, scene: 'continuity',
    fig: "Água por um bocal",
  },
  {
    kicker: '4.3', title: "A equação de Bernoulli", sub: "pressão, velocidade e altura, trocadas entre si",
    body: `
      <p class="lede">Aplique a segunda lei de Newton a uma partícula que se move ao longo de uma linha de corrente, sem atrito: as únicas forças são a pressão e o peso. Integrando ao longo da linha de corrente, para escoamento permanente e incompressível,</p>
      <div class="eq">${tex(String.raw`p + \tfrac12\rho V^2 + \gamma z = \text{constant}`)}</div>
      <p>ao longo de uma linha de corrente. Dividido por γ, cada termo é uma altura, uma <b>carga</b>: a carga de pressão <i>p</i>/γ, a carga de velocidade <i>V</i>²/2<i>g</i> e a cota <i>z</i>. A soma deles, a carga total, permanece a mesma.</p>
      <p>O tubo se estreita de ${f(B.D1 * 100, 0)} cm para ${f(B.D2 * 100, 0)} cm enquanto sobe ${B.z2} m. Em 1, <i>p</i> = ${kPa(B.p1, 0)} e <i>V</i> = ${B.V1} m/s; a continuidade dá <i>V</i><sub>2</sub> = ${f(M.bernV2(), 0)} m/s, e Bernoulli dá</p>
      <div class="eq">${tex(String.raw`p_2 = p_1 + \tfrac12\rho\,(V_1^2 - V_2^2) - \gamma\,\Delta z`)}</div>
      <p>o que resulta em ${kPa(M.bernP2(), 1)}. Em termos de carga:</p>
      ${rows(['', 'z', 'p/γ', 'V²/2g', 'total'], [[1, 0, B.p1, B.V1], [2, B.z2, M.bernP2(), M.bernV2()]].map(([i, z, p, V]) => [`station ${i}`, `${f(z, 2)} m`, `${f(p / M.GAMMA, 2)} m`, `${f(V * V / (2 * M.G), 2)} m`, `${f(M.head(p, V, z), 2)} m`]))}
      <p>Dos ${f((B.p1 - M.bernP2()) / 1000, 1)} kPa que a pressão perde, ${f(M.GAMMA * B.z2 / 1000, 1)} kPa pagam a subida e ${f(M.RHO * (M.bernV2() ** 2 - B.V1 ** 2) / 2000, 1)} kPa pagam a velocidade. Bernoulli só vale tanto quanto suas hipóteses: escoamento permanente, incompressível, sem atrito, ao longo de uma só linha de corrente.</p>`,
    cam: cam('bernoulli', 2.1, { dx: 0.2, dy: 2.0, el: 6, az: -14 }), lit: 'heads', look: {}, scene: 'bernoulli',
    fig: "Um tubo que se estreita enquanto sobe",
  },
  {
    kicker: '4.4', title: "Pressão estática, dinâmica e de estagnação", sub: "medindo a velocidade com um tubo",
    body: `
      <p class="lede">Onde uma linha de corrente encontra o nariz de um corpo, o fluido para. Bernoulli entre um ponto a montante e esse ponto de estagnação, à mesma altura, dá</p>
      <div class="eq">${tex(String.raw`\underbrace{p_3}_{\text{stagnation}} = \underbrace{p}_{\text{static}} + \underbrace{\tfrac12\rho V^2}_{\text{dynamic}}`)}</div>
      <p>Um <b>tubo de Pitot estático</b> mede as duas: o orifício 3, no nariz, fica de frente para o escoamento e sente a pressão de estagnação; os orifícios 4, na lateral, são paralelos ao escoamento e sentem a pressão estática. A diferença entre elas dá a velocidade:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_3 - p_4)}{\rho}}`)}</div>
      <p>No ar a ${M.PITOT.V} m/s (ρ = ${M.RHO_AIR} kg/m³), ½ρ<i>V</i>² = ${f(M.dynP(M.PITOT.V), 0)} Pa, o que levanta um manômetro de água em ${f(M.manoH(M.PITOT.V) * 1000, 1)} mm. A leitura varia com <i>V</i>²: a ${f(M.PITOT.V / 2, 1)} m/s ela é um quarto da altura. Todo avião comercial leva tubos de Pitot para medir a velocidade.</p>
      ${rows(['airspeed', '½ρV²', "coluna de água"], [10, 20, 30].map(v => [`${v} m/s`, `${f(M.dynP(v), 0)} Pa`, `${f(M.manoH(v) * 1000, 1)} mm`]))}`,
    cam: cam('pitot', 1.15, { dx: 0.1, dy: 1.45, el: 6, az: -14 }), lit: 'pitot', look: {}, scene: 'pitot',
    fig: "Um tubo de Pitot estático numa corrente de ar",
  },
  {
    kicker: '4.5', title: "Jatos livres", sub: "Torricelli e a vena contracta",
    body: `
      <p class="lede">Água saindo de um tanque por um pequeno furo, ${J.h} m abaixo da superfície: tome uma linha de corrente da superfície (em repouso, à pressão atmosférica) até o jato (à pressão atmosférica). A pressão se cancela e a altura vira velocidade:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{2gh} = ${f(M.jetV(), 2)}\ \text{m/s}`)}</div>
      <p>a velocidade de uma pedra largada da mesma altura (Torricelli, 1643). Depois de sair, o jato fica à pressão atmosférica em toda parte, então cada gota é um projétil. De ${J.yh} m de altura ela cai por ${f(M.jetFlight(), 3)} s e atinge o solo a ${f(M.jetRange(), 2)} m de distância: 2√(<i>hy</i>).</p>
      <p>A vazão não é simplesmente a área do furo vezes <i>V</i>. As linhas de corrente não conseguem fazer uma curva brusca num furo de borda viva, então o jato continua se estreitando logo após o furo, até a <b>vena contracta</b>, com cerca de ${f(J.Cc * 100, 0)}% da área do furo. Com <i>A</i>√(2<i>gh</i>) = ${f(M.jetQideal() * 1000, 2)} L/s e <i>C<sub>c</sub></i> = ${J.Cc},</p>
      <div class="eq">${tex(String.raw`Q = C_c\,A\sqrt{2gh} = ${f(M.jetQ() * 1000, 2)}\ \text{L/s}`)}</div>`,
    cam: cam('jet', 1.9, { dx: 0.9, dy: 1.5, el: 6, az: -10 }), lit: 'jet', look: {}, scene: 'jet',
    fig: "Um jato saindo de um tanque",
  },
  {
    kicker: '4.6', title: "Medidores de vazão", sub: "o medidor Venturi",
    body: `
      <p class="lede">Estreite um tubo suavemente até uma garganta e abra-o de novo. A água acelera na garganta, então sua pressão cai. Meça a queda, e a continuidade mais Bernoulli dão a vazão, com β = <i>D</i><sub>2</sub>/<i>D</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`Q = A_2\sqrt{\frac{2(p_1 - p_2)}{\rho\,(1 - \beta^4)}}`)}</div>
      <p>Este medidor vai de ${f(M.VEN.D1 * 100, 0)} cm a uma garganta de ${f(M.VEN.D2 * 100, 1)} cm (β = ${f(M.beta(), 1)}). Uma queda de ${kPa(M.VEN.dp, 0)} significa</p>
      <div class="eq">${tex(String.raw`V_2 = \sqrt{\frac{2(${big(M.VEN.dp)})}{${M.RHO}(${f(1 - M.beta() ** 4, 4)})}} = ${f(M.venQ() / M.area(M.VEN.D2), 2)}\ \text{m/s}`)}</div>
      <p>na garganta, de modo que <i>Q</i> = <i>A</i><sub>2</sub><i>V</i><sub>2</sub> = ${f(M.venQ() * 1000, 1)} L/s. Um tubo em U de mercúrio ligado ao medidor mostra a queda como Δ<i>h</i> = (<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>)/[γ(SG<sub>Hg</sub> − 1)] = ${f(M.venHg(M.VEN.dp) * 1000, 0)} mm. A queda de pressão varia com <i>Q</i>², então metade da vazão marca um quarto da queda.</p>
      <p>Um medidor real lê um pouco a mais, porque o atrito é ignorado; um coeficiente de descarga próximo de 0.98 corrige isso. O difusor suave depois da garganta recupera a maior parte da pressão, e é por isso que um Venturi desperdiça bem menos energia que uma placa de orifício simples.</p>`,
    cam: cam('venturi', 1.4, { dy: 1.05, el: 8, az: -12 }), lit: 'venturi', look: {}, scene: 'venturi',
    fig: "Um medidor Venturi com tubo em U de mercúrio",
  },
  {
    kicker: '4.7', title: "Linhas de energia e piezométrica", sub: "Bernoulli desenhado como imagem",
    body: `
      <p class="lede">Trace a carga total ao longo de um tubo e você obtém a <b>linha de energia</b> (EGL). Deixe de fora a carga de velocidade e você obtém a <b>linha piezométrica</b> (HGL): a altura até onde a água subiria num tubo ligado ao tubo principal.</p>
      <div class="eq">${tex(String.raw`\text{EGL} = \frac p\gamma + \frac{V^2}{2g} + z`)}</div>
      <div class="eq">${tex(String.raw`\text{HGL} = \frac p\gamma + z`)}</div>
      <p>Sem atrito, a EGL é plana na superfície do reservatório, ${E.H} m. O bocal, ${f(E.H - E.z, 0)} m abaixo dela, define a velocidade: <i>V</i><sub>jato</sub> = √(2<i>g</i>·${f(E.H - E.z, 0)}) = ${f(M.eglVexit(), 2)} m/s, então no tubo de ${f(E.D * 100, 0)} cm, <i>V</i> = ${f(M.eglVpipe(), 2)} m/s e</p>
      <div class="eq">${tex(String.raw`\text{HGL} = ${E.H} - \frac{${f(M.eglVpipe(), 3)}^2}{2(9.81)} = ${f(M.hglPipe(), 2)}\ \text{m}`)}</div>
      <p>Os tubos ao longo do duto sobem todos até essa linha. Na saída do bocal a pressão é atmosférica, então a HGL cai até o próprio jato.</p>
      <p>Onde o tubo sobe acima da HGL, a pressão interna fica abaixo da atmosférica. Se subir o bastante, chega à pressão de vapor (${f(M.PV / 1000, 2)} kPa a 20 °C): a água ferve, a <b>cavitação</b>. Aqui isso exigiria uma elevação ${f(M.liftLimit(), 1)} m acima do plano de referência, ${f(M.liftLimit() - M.hglPipe(), 1)} m acima da HGL. O Capítulo 6 acrescenta o atrito, que inclina as duas linhas para baixo.</p>`,
    cam: cam('egl', 1.9, { dx: -0.2, dy: 1.4, el: 6, az: -12 }), lit: 'lines', look: {}, scene: 'egl',
    fig: "Um reservatório drenando por um bocal",
  },
];

export const PLATES = {
  flow: { text: "Linhas de corrente de u = kx, v = −ky: as hipérboles xy = C. Onde se aglomeram, o escoamento é rápido; perto do ponto de estagnação elas se afastam e ele desacelera.", facts: () => [['k', `${M.K} s⁻¹`], ["velocidade em (2, 1)", `${f(Math.hypot(...M.vel(2, 1)), 3)} m/s`], ["velocidade em (0, 0)", "0 (estagnação)"]] },
  vfield: { text: "Uma seta em cada ponto do campo: sua direção é a da velocidade e seu comprimento, a rapidez. O campo, e não uma partícula qualquer, é a descrição.", facts: () => [['u', 'kx'], ['v', '−ky'], ['speed', "k√(x² + y²)"]] },
  particle: { text: "A velocidade (azul) e a aceleração (vermelho) da partícula. Sua trajetória é uma linha de corrente, porque o escoamento é permanente.", facts: s => { const [x, y] = M.path(M.P41.x0, M.P41.y0, M.p41t(ph('accel', s))); return [['position', `(${f(x, 2)}, ${f(y, 2)})`], ['speed', `${f(Math.hypot(...M.vel(x, y)), 3)} m/s`], ['acceleration', `${f(Math.hypot(...M.accelAt(x, y)), 3)} m/s²`]]; } },
  probe: { text: "Um ponto fixo no campo. O que passa por ele muda de partícula para partícula, mas a leitura da velocidade nunca muda: ∂V/∂t = 0.", facts: () => [['velocity', `(${f(M.vel(2, 1)[0], 2)}, ${f(M.vel(2, 1)[1], 2)}) m/s`], ['∂V/∂t', '0'], ["a do que passa", `${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²`]] },
  nozzle: { text: "O mesmo volume por segundo em cada seção, então a velocidade varia com 1/D². A figura está desenhada 6 vezes maior que o real.", facts: () => [['Q', `${f(M.nozQ() * 1000, 2)} L/s`], ['V₁', `${f(N.V1, 1)} m/s`], ['V₂', `${f(M.nozV2(), 1)} m/s`], ['ṁ', `${f(M.nozMdot(), 2)} kg/s`]] },
  bpipe: { text: "O tubo sobe 3 m (desenhado em escala real) enquanto seu diâmetro (desenhado 3 vezes maior) cai pela metade. A velocidade aumenta 4 vezes; a pressão cai para pagar as duas coisas.", facts: () => [['V₁', `${B.V1} m/s`], ['V₂', `${f(M.bernV2(), 1)} m/s`], ['p₁', kPa(B.p1, 0)], ['p₂', kPa(M.bernP2(), 1)]] },
  heads: { text: "Cada barra empilha a cota (escura), a carga de pressão (papel) e a carga de velocidade (azul). As barras diferem, mas seus topos ficam sobre uma única linha vermelha.", facts: () => [["carga total em 1", `${f(M.head(B.p1, B.V1, 0), 2)} m`], ["carga total em 2", `${f(M.head(M.bernP2(), M.bernV2(), B.z2), 2)} m`], ["V²/2g em 2", `${f(M.bernV2() ** 2 / (2 * M.G), 2)} m`]] },
  pitot: { text: "O ar para no nariz (vermelho): sua pressão é a pressão estática mais ½ρV². Os orifícios laterais veem o ar deslizar, à pressão estática.", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [['airspeed', `${f(V, 1)} m/s`], ['½ρV²', `${f(M.dynP(V), 0)} Pa`], ["ρ do ar", `${M.RHO_AIR} kg/m³`]]; } },
  pmano: { text: "O manômetro está ligado aos orifícios 3 e 4. Sua água fica h mais alta do lado estático, com γh = p₃ − p₄. A coluna está desenhada 5 vezes maior.", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [["p₃ − p₄", `${f(M.dynP(V), 0)} Pa`], ['h', `${f(M.manoH(V) * 1000, 1)} mm`], ["V = √(2Δp/ρ)", `${f(M.speedFromDp(M.dynP(V)), 1)} m/s`]]; } },
  tankj: { text: "A superfície está em repouso e à pressão atmosférica. Sua carga total, h acima do furo, se converte toda em velocidade no furo.", facts: () => [["carga h", `${J.h} m`], ['hole', `${f(J.d * 100, 0)} cm`], ["altura do furo", `${J.yh} m`]] },
  jet: { text: "Um jato livre: pressão atmosférica por dentro e por fora, então só a gravidade age sobre cada gota e o jato é uma parábola.", facts: () => [['V', `${f(M.jetV(), 2)} m/s`], ["tempo de voo", `${f(M.jetFlight(), 3)} s`], ['range', `${f(M.jetRange(), 2)} m`], ["Q (C_c = 0.61)", `${f(M.jetQ() * 1000, 2)} L/s`]] },
  venturi: { text: "Uma contração suave até uma garganta e uma expansão lenta de volta. O escoamento acelera 4 vezes na garganta (β = 0.5); a pressão ali cai.", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [['Q', `${f(Q * 1000, 1)} L/s`], ['V₁', `${f(Q / M.area(M.VEN.D1), 2)} m/s`], ['V₂', `${f(Q / M.area(M.VEN.D2), 2)} m/s`], ["p₁ − p₂", kPa(M.venDp(Q), 1)]]; } },
  vmano: { text: "Mercúrio (escuro) sob a água: o ramo da garganta fica mais alto, porque a pressão na garganta é menor. Sua altura está desenhada 3 vezes maior.", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [["p₁ − p₂", kPa(M.venDp(Q), 1)], ["Δh do mercúrio", `${f(M.venHg(M.venDp(Q)) * 1000, 0)} mm`], ["SG do mercúrio", f(M.RHO_HG / M.RHO, 2)]]; } },
  epipe: { text: `Um tubo de ${f(E.D * 100, 0)} cm que termina num bocal de ${f(E.d * 100, 0)} cm. Os tubos ligados a ele são piezômetros: cada um se enche até a carga de pressão do tubo.`, facts: () => [["V no tubo", `${f(M.eglVpipe(), 2)} m/s`], ["V no bocal", `${f(M.eglVexit(), 2)} m/s`], ['Q', `${f(M.eglQ() * 1000, 1)} L/s`]] },
  lines: { text: "A EGL (vermelha) é a carga total; a HGL (azul) fica V²/2g abaixo dela. Onde o tubo acelera o escoamento, a distância entre elas aumenta.", facts: () => [['EGL', `${E.H} m`], ["HGL no tubo", `${f(M.hglPipe(), 2)} m`], ["carga de pressão no tubo", `${f(M.hglPipe() - E.z, 2)} m`], ["cavitação acima", `${f(M.liftLimit(), 1)} m`]] },
};
