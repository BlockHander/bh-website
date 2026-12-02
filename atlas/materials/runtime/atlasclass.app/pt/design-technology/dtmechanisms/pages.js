// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, L = M.LEVER, Bl = M.BELL, S = M.SPUR, C = M.COMP, W = M.WORM, Rk = M.RACK, Bt = M.BELT, Bk = M.BIKE, Tk = M.TACKLE, Gb = M.GEARBOX, Cr = M.CAR;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Mecanismos", sub: "mudando movimento e força",
    body: `
<p class="lede">Um mecanismo recebe um movimento e uma força de entrada e os transforma na saída de que um produto precisa: mais rápida ou mais lenta, mais forte ou mais fraca, circular ou reta, para cá ou para lá.</p>
<p>Este capítulo começa pelos quatro tipos de <b>movimento</b>, depois passa ao mecanismo mais simples, a <b>alavanca</b>, e às ideias que todo mecanismo compartilha: a <b>vantagem mecânica</b>, a <b>razão de velocidades</b> e a <b>eficiência</b>.</p>
<p>Segue com as <b>articulações</b>, as <b>engrenagens</b> (de dentes retos, intermediária, composta, rosca sem-fim, cremalheira e pinhão, cônica), as <b>correias e correntes</b> e as <b>cames</b>, cada uma com um exemplo resolvido, e termina escolhendo um mecanismo para um produto.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 10, el: 14, dist: 54 }, lit: 'rotary', look: {}, scene: 'motion',
    fig: "Quatro tipos de movimento",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Tipos de movimento", sub: "linear, rotativo, alternativo, oscilante",
    body: `
${tbl(['motion', "o que é", 'examples'], M.MOTIONS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
<p>A maioria das máquinas recebe um tipo de movimento e entrega outro. Um motor elétrico dá movimento <b>rotativo</b>; um mecanismo pode transformá-lo no movimento <b>alternativo</b> da lâmina de uma serra tico-tico (uma manivela e um cursor), no movimento <b>linear</b> do vidro de um carro (uma cremalheira e um pinhão) ou no movimento <b>oscilante</b> de varredura de um limpador de para-brisa (uma manivela e um balancim).</p>
<p>Todo mecanismo também troca força por distância. Ele pode tornar a força de saída maior que a de entrada, mas só fazendo-a percorrer uma distância menor, de modo que o trabalho aplicado, força × distância, nunca é menor que o trabalho obtido.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 0, el: 8, dist: 50 }, lit: 'reciprocating', look: {}, scene: 'motion',
    fig: "Linear, rotativo, alternativo e oscilante",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Alavancas", sub: "vantagem mecânica e relação de velocidades",
    body: `
<p class="lede">Uma <b>alavanca</b> é uma barra rígida que gira em torno de um pivô, o <b>fulcro</b>. O <b>esforço</b> aplicado em um ponto move uma <b>carga</b> em outro.</p>
${tbl(['class', 'arrangement', 'examples'], M.CLASSES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
<p>Tomando os momentos em relação ao fulcro, esforço × a sua distância = carga × a sua distância. Um pé de cabra com ${L.a} m do lado do esforço e ${L.b} m do lado da carga levanta uma carga de ${L.load} N com</p>
<div class="eq">${tex(String.raw`E = \frac{${L.load}\times${L.b}}{${L.a}} = ${f(L.effort, 0)}\ \text{N}, \qquad \text{MA} = \frac{\text{load}}{\text{effort}} = \frac{${L.load}}{${f(L.effort, 0)}} = ${f(L.MA, 0)}`)}</div>
<p>A <b>vantagem mecânica</b> (VM) é a carga ÷ o esforço. A <b>razão de velocidades</b> (RV) é a distância percorrida pelo esforço ÷ a distância percorrida pela carga: aqui a ponta do esforço percorre ${f(L.MA, 0)} vezes mais, então RV = ${f(L.MA, 0)} também. Sem atrito, VM = RV; nos mecanismos reais, a VM é menor.</p>
<p>As alavancas de classe 2 têm sempre VM maior que 1. As de classe 3 têm VM menor que 1: abrem mão da força para ganhar distância e velocidade, como faz o seu antebraço.</p>`,
    cam: { target: [ST.lever + 1.6, 4.4, 0], az: 0, el: 8, dist: 44 }, lit: 'effort', look: {}, scene: 'lever',
    fig: "Uma alavanca de classe 1, com as classes 2 e 3",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Articulações", sub: "alavancas angulares e movimento paralelo",
    body: `
<p class="lede">Uma <b>articulação</b> é um conjunto de barras rígidas unidas por pivôs. Ela leva um movimento até onde ele é necessário e pode mudar a sua direção, o seu tamanho ou a sua força.</p>
${tbl(['linkage', "o que faz", 'examples'], M.LINKS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
<p>Uma <b>alavanca angular</b> (bell crank) é uma alavanca em forma de L com o pivô no canto. Na figura, o braço de entrada tem ${Bl.a} mm e o de saída ${Bl.b} mm. Um empurrão de ${Bl.F} N que se move ${Bl.x} mm dá</p>
<div class="eq">${tex(String.raw`F_\text{out} = ${Bl.F}\times\frac{${Bl.a}}{${Bl.b}} = ${f(Bl.Fout, 0)}\ \text{N}, \qquad x_\text{out} = ${Bl.x}\times\frac{${Bl.b}}{${Bl.a}} = ${f(Bl.xout, 0)}\ \text{mm}`)}</div>
<p>em ângulo reto com a entrada. O trabalho de entrada e o de saída são iguais, ${Bl.F} × ${Bl.x} = ${f(Bl.Fout, 0)} × ${f(Bl.xout, 0)} N mm, se o atrito for ignorado.</p>
<p>A <b>articulação em paralelogramo</b> da direita usa duas barras iguais com pivôs à mesma distância nas duas pontas: os quatro pivôs sempre formam um paralelogramo, então a bandeja fica na horizontal enquanto sai da caixa.</p>`,
    cam: { target: [ST.link, 3.4, 0], az: 0, el: 8, dist: 56 }, lit: 'bellcrank', look: {}, scene: 'link',
    fig: "Uma alavanca angular e uma articulação paralela",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Engrenagens", sub: "relação de velocidades, engrenagens intermediárias e torque",
    body: `
<p class="lede">As <b>engrenagens de dentes retos</b> são rodas dentadas em eixos paralelos. Os dentes engrenados não escorregam, então a transmissão é exata, e as duas engrenagens giram em sentidos opostos.</p>
<p>Cada dente da motora empurra um dente da movida, então as suas velocidades são inversamente proporcionais aos seus números de dentes:</p>
<div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on driven}}{\text{teeth on driver}} = \frac{${S.z2}}{${S.z1}} = ${f(S.VR, 0)}, \qquad n_\text{out} = \frac{${S.n1}}{${f(S.VR, 0)}} = ${r0(S.n2)}\ \text{rpm}`)}</div>
<p>A saída gira ${f(S.VR, 0)} vezes mais devagar e, ignorando o atrito, com ${f(S.VR, 0)} vezes o <b>torque</b> (força de giro): uma engrenagem pequena movendo uma grande reduz a velocidade para ganhar força; uma grande movendo uma pequena aumenta a velocidade.</p>
<p>A engrenagem de ${S.zi} dentes entre elas é uma <b>intermediária</b> (idler). Ela gira a ${r0(S.ni)} rpm, mas se cancela na razão (${S.zi}/${S.z1} × ${S.z2}/${S.zi} = ${S.z2}/${S.z1}). Serve para fazer a movida girar no <b>mesmo</b> sentido da motora, ou para vencer uma distância entre eixos.</p>`,
    cam: { target: [ST.gears + 1.2, 4.2, 0], az: 0, el: 6, dist: 52 }, lit: 'driven', look: {}, scene: 'gears',
    fig: "Uma engrenagem motora, uma intermediária e uma movida",
  },
  {
    kicker: "B3.3 · IB Design Technology HL", title: "Trens de engrenagens compostos", sub: "grandes relações em um espaço pequeno",
    body: `
<p class="lede">Um par de engrenagens de dentes retos raramente passa de cerca de 6:1 sem que a movida fique enorme. Um <b>trem composto</b> coloca duas engrenagens em um mesmo eixo para que as razões se multipliquem.</p>
<p>Na figura, o pinhão A do motor (${C.A} dentes) move B (${C.B} dentes). Fixa ao eixo de B está C (${C.C} dentes), que move D (${C.D} dentes). B e C giram juntas.</p>
<div class="eq">${tex(String.raw`\text{VR} = \frac{B}{A}\times\frac{D}{C} = \frac{${C.B}}{${C.A}}\times\frac{${C.D}}{${C.C}} = ${f(C.VR1, 0)}\times${f(C.VR2, 0)} = ${f(C.VR, 0)}`)}</div>
<div class="eq">${tex(String.raw`n_D = \frac{${C.n}\ \text{rpm}}{${f(C.VR, 0)}} = ${r0(C.nD)}\ \text{rpm}`)}</div>
<p>O eixo do meio gira a ${C.n} ÷ ${f(C.VR1, 0)} = ${r0(C.nB)} rpm. Um único par precisaria de uma engrenagem de ${C.A * C.VR} dentes para a mesma razão. Cada par engrenado inverte o sentido, então, depois de dois pares, D gira no mesmo sentido do motor. Relógios, batedeiras, parafusadeiras elétricas e caixas de câmbio são trens compostos.</p>`,
    cam: { target: [ST.compound + 1.5, 4.6, 0], az: 20, el: 10, dist: 54 }, lit: 'gBC', look: {}, scene: 'compound',
    fig: "Um trem composto de dois estágios",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Parafusos sem-fim, cremalheiras e engrenagens cônicas", sub: "engrenagens que mudam o eixo ou o movimento",
    body: `
${tbl(['gear', "o que faz", "usado em"], [
        ["<b>rosca sem-fim e coroa</b>", "uma rosca sem-fim, semelhante a um parafuso, move uma coroa em um eixo a 90°; uma enorme redução em um só estágio; em geral não pode ser acionada no sentido inverso (autotravante)", "tarraxas de violão, portões, talhas"],
        ["<b>cremalheira e pinhão</b>", "um pinhão girando contra uma barra dentada: rotativo ↔ linear", "a direção de um carro, uma furadeira de bancada, portões deslizantes"],
        ["<b>engrenagens cônicas</b>", "engrenagens em forma de cone em eixos que formam um ângulo, em geral 90°", "furadeiras manuais, o diferencial de um carro"],
      ])}
<p>Uma <b>rosca sem-fim</b> de uma entrada avança a coroa um dente por volta, então, com uma coroa de ${W.z} dentes</p>
<div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on wheel}}{\text{starts on worm}} = \frac{${W.z}}{${W.starts}} = ${W.VR}, \qquad ${W.n}\ \text{rpm} \to ${r0(W.nout)}\ \text{rpm}`)}</div>
<p>O preço é a eficiência: a rosca desliza sobre os dentes da coroa, então grande parte da entrada se perde em calor.</p>
<p>Uma <b>cremalheira e pinhão</b> move a cremalheira por uma circunferência do círculo primitivo do pinhão a cada volta. Um pinhão de ${Rk.z} dentes com módulo ${Rk.m} mm tem um diâmetro primitivo de ${Rk.z} × ${Rk.m} = ${Rk.d} mm:</p>
<div class="eq">${tex(String.raw`\text{travel per turn} = \pi d = \pi\times${Rk.d} = ${f(Rk.travel, 1)}\ \text{mm}`)}</div>`,
    cam: { target: [ST.special - 1, 3.8, 0], az: 14, el: 10, dist: 60 }, lit: 'worm', look: {}, scene: 'special',
    fig: "Uma rosca sem-fim com coroa, uma cremalheira com pinhão, um par de engrenagens cônicas",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Polias, correias e correntes", sub: "transmissões entre eixos distantes",
    body: `
<p class="lede">Uma <b>correia</b> liga duas polias em eixos a certa distância um do outro. As duas bordas se movem na velocidade da correia, então as suas velocidades de rotação são inversamente proporcionais aos seus diâmetros.</p>
<div class="eq">${tex(String.raw`\text{VR} = \frac{\text{driven diameter}}{\text{driver diameter}} = \frac{${Bt.d2}}{${Bt.d1}} = ${f(Bt.VR, 0)}, \qquad n_\text{out} = \frac{${Bt.n1}}{${f(Bt.VR, 0)}} = ${r0(Bt.n2)}\ \text{rpm}`)}</div>
<p>As correias são silenciosas, baratas, dispensam lubrificação e absorvem choques; uma correia plana ou em V pode <b>patinar</b> se for sobrecarregada, o que protege a máquina mas torna a razão inexata. Uma correia dentada (sincronizadora) não patina, então é usada onde os eixos precisam ficar em passo, como em uma impressora 3D.</p>
<p>Uma <b>corrente com rodas dentadas</b> funciona da mesma forma, com dentes, então também não patina. Em uma bicicleta, uma coroa de ${Bk.ring} dentes movendo uma catraca de ${Bk.sprocket} dentes faz a roda traseira girar ${f(Bk.turns, 0)} vezes por volta dos pedais; uma roda de ${Bk.wheel} m rola então</p>
<div class="eq">${tex(String.raw`${f(Bk.turns, 0)}\times\pi\times${Bk.wheel} = ${f(Bk.dist, 2)}\ \text{m per turn of the pedals}`)}</div>
<p>Aqui a razão é de <i>multiplicação</i>: velocidade ganha em troca de força perdida.</p>`,
    cam: { target: [ST.belt - 0.2, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'belt', look: {}, scene: 'belt',
    fig: "Uma transmissão por correia",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Cames e seguidores", sub: "movimento rotativo em uma subida e descida cronometradas",
    body: `
<p class="lede">Uma <b>came</b> é um disco com formato especial em um eixo giratório. Um <b>seguidor</b> apoiado na sua borda sobe e desce enquanto ela gira, transformando o movimento rotativo em movimento alternativo, com a cronometragem que o projetista desenhar.</p>
${tbl(['cam', "movimento do seguidor"], [["<b>excêntrica</b> (um círculo fora do centro)", "uma subida e uma descida suaves e contínuas"], ["<b>em pera</b>", "um longo <b>repouso</b> (sem movimento), depois uma subida e uma descida"], ["<b>em caracol (queda)</b>", "uma subida lenta e depois uma queda súbita; só pode girar em um sentido"], ["<b>em coração</b>", "uma subida e uma descida constantes, com velocidade constante"]])}
<p>A came em pera da figura tem um círculo de base de ${M.CAM.R0} mm e um ressalto que levanta um seguidor de <b>ponta de faca</b> ${M.CAM.lift} mm. O seu <b>gráfico de deslocamento</b> mostra a elevação do seguidor contra o ângulo da came: um repouso por 180°, uma subida em 90° e uma descida em 90°. Uma volta da came é um ciclo.</p>
<p>Os seguidores podem ser de <b>ponta de faca</b> (precisos, mas se desgastam depressa), de <b>rolete</b> (pouco atrito, para cames rápidas) ou <b>planos</b>. Eles são mantidos contra a came pela gravidade ou por uma mola. As cames comandam as válvulas do motor de um carro e acionam muitos autômatos e brinquedos.</p>`,
    cam: { target: [ST.cam + 1.5, 4.2, 0], az: 0, el: 6, dist: 54 }, lit: 'cam', look: {}, scene: 'cam',
    fig: "Um came em forma de pera e seu gráfico de deslocamento",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Eficiência", sub: "trabalho de saída sobre trabalho de entrada",
    body: `
<p class="lede">O atrito, a flexão e o deslizamento desperdiçam parte do trabalho aplicado a todo mecanismo, principalmente como calor. A <b>eficiência</b> é a fração que sai como trabalho útil:</p>
<div class="eq">${tex(String.raw`\eta = \frac{\text{useful work out}}{\text{work in}} = \frac{\text{MA}}{\text{VR}}`)}</div>
<p>O conjunto de polias da figura tem ${Tk.n} seções de corda sustentando a polia móvel, então RV = ${Tk.VR}. Ele levanta ${Tk.load} N com um esforço de ${Tk.effort} N:</p>
<div class="eq">${tex(String.raw`\text{MA} = \frac{${Tk.load}}{${Tk.effort}} = ${f(Tk.MA, 1)}, \qquad \eta = \frac{${f(Tk.MA, 1)}}{${Tk.VR}} = ${r0(Tk.eff * 100)}\%`)}</div>
<p>Levantar a carga ${Tk.h} m significa puxar ${f(Tk.n * Tk.h, 1)} m de corda: trabalho de entrada ${Tk.effort} × ${f(Tk.n * Tk.h, 1)} = ${r0(Tk.win)} J, trabalho útil de saída ${Tk.load} × ${Tk.h} = ${r0(Tk.wout)} J. Os outros ${r0(Tk.win - Tk.wout)} J aquecem os rolamentos das polias e a corda.</p>
<p>O mesmo vale para a potência: uma caixa de câmbio que recebe ${Gb.pin} W e entrega ${Gb.pout} W tem ${r0(Gb.eff * 100)}% de eficiência. A lubrificação, os rolamentos de esferas e menos estágios aumentam a eficiência.</p>`,
    cam: { target: [ST.eff - 0.5, 5, 0], az: 0, el: 6, dist: 52 }, lit: 'work', look: {}, scene: 'eff',
    fig: "Um sistema de polias e o seu trabalho",
  },
  {
    kicker: "B3.3 · IB Design Technology HL", title: "Escolhendo um mecanismo", sub: "a caixa de câmbio de um carrinho de brinquedo",
    body: `
<p class="lede">Escolher um mecanismo parte do movimento de que o produto precisa e do movimento disponível: o tipo de movimento, a velocidade e a força, a direção, o espaço, o custo, o ruído e a eficiência.</p>
<p>O pequeno motor de um carrinho de brinquedo gira a ${Cr.motor} rpm; as rodas devem girar a cerca de ${Cr.wheel} rpm. Ele precisa de</p>
<div class="eq">${tex(String.raw`\text{VR} = \frac{${Cr.motor}}{${Cr.wheel}} = ${f(Cr.VR, 0)}`)}</div>
${tbl(['option', 'for', 'against'], [
        [`<b>rosca sem-fim e coroa</b>, ${f(Cr.VR, 0)} dentes`, "um estágio, compacta, muda a transmissão em 90° até o eixo", `baixa eficiência (em torno de ${r0(Cr.worm * 100)}%, típica), esgota as pilhas`],
        [`<b>composta de dentes retos</b>, ${Cr.p}→${Cr.g1} e ${Cr.p}→${Cr.g2}`, `${Cr.VR1} × ${Cr.VR2} = ${f(Cr.VR1 * Cr.VR2, 0)}; cerca de ${r0(Cr.eff2 * 100)}% de eficiência (${r0(Cr.spur * 100)}% por estágio, típico)`, "mais peças; precisa de eixos paralelos"],
        ["<b>correia</b>", "silenciosa, barata, protege o motor patinando", `uma polia de ${f(Cr.VR, 0)}:1 seria grande demais`],
      ])}
<p>O trem composto vence em um brinquedo a pilha: dois estágios baratos, moldados, dão a razão e desperdiçam pouca energia. Uma rosca sem-fim serviria, em vez disso, a uma transmissão lenta e autotravante, como a porta de uma garagem ou um macaco, em que impedir a carga de voltar importa mais que a eficiência.</p>`,
    cam: { target: [ST.choose + 1.4, 4.4, 0], az: 14, el: 8, dist: 48 }, lit: 'stage2', look: {}, scene: 'choose',
    fig: "Uma caixa de câmbio de dois estágios movendo uma roda",
  },
];

const Lth = s => M.leverAt(M.U(s, 'lever'));
export const PLATES = {
  ...Object.fromEntries(M.MOTIONS.map(([n, d, e]) => [n, { text: `Movimento ${cap(n)}: ${d}.`, facts: () => [['examples', e]] }])),
  fulcrum: { text: "O fulcro: o ponto de apoio.", facts: () => [] },
  crowbar: { text: "Uma alavanca de classe 1: o fulcro entre o esforço e a carga.", facts: s => [['tilt', `${f(Lth(s) * 180 / Math.PI, 0)}°`], ["MA = VR", f(L.MA, 0)]] },
  lload: { text: "A carga, perto do fulcro.", facts: () => [['load', `${L.load} N`], ['arm', `${L.b} m`]] },
  effort: { text: "O esforço, longe do fulcro: um sexto da força, seis vezes a distância.", facts: () => [['effort', `${f(L.effort, 0)} N`], ['arm', `${L.a} m`]] },
  classes: { text: "Classe 2 (carga no meio) e classe 3 (esforço no meio).", facts: () => M.CLASSES.slice(1).map(([n, , e]) => [n, e]) },
  bellcrank: { text: "Uma alavanca angular: uma alavanca em forma de L. Ela muda o movimento em 90°.", facts: () => [['arms', `${Bl.a} mm, ${Bl.b} mm`], ['force', `× ${f(Bl.a / Bl.b, 1)}`], ['distance', `× ${f(Bl.b / Bl.a, 0)}`]] },
  bellin: { text: "O empurrão de entrada.", facts: () => [['force', `${Bl.F} N`], ['travel', `${Bl.x} mm`]] },
  bellout: { text: "A elevação de saída.", facts: () => [['force', `${f(Bl.Fout, 0)} N`], ['travel', `${f(Bl.xout, 0)} mm`]] },
  parallel: { text: "Uma articulação em paralelogramo: os quatro pivôs sempre formam um paralelogramo, então a bandeja fica na horizontal.", facts: () => [] },
  driver: { text: "A engrenagem motora, no eixo do motor.", facts: () => [['teeth', `${S.z1}`], ['speed', `${S.n1} rpm`]] },
  idler: { text: "Uma intermediária: ela inverte o sentido da engrenagem movida, mas não altera a razão.", facts: () => [['teeth', `${S.zi}`], ['speed', `${r0(S.ni)} rpm`]] },
  driven: { text: "A engrenagem movida: três vezes os dentes, um terço da velocidade.", facts: () => [['teeth', `${S.z2}`], ['speed', `${r0(S.n2)} rpm`], ['VR', f(S.VR, 0)]] },
  gframe: { text: "A estrutura que sustenta os eixos.", facts: () => [] },
  gA: { text: "Engrenagem A, o pinhão do motor.", facts: () => [['teeth', `${C.A}`], ['speed', `${C.n} rpm`]] },
  gBC: { text: "As engrenagens B e C compartilham um eixo, então giram juntas: as razões se multiplicam.", facts: () => [['B', `${C.B} teeth`], ['C', `${C.C} teeth`], ['speed', `${r0(C.nB)} rpm`]] },
  gD: { text: "Engrenagem D, a saída.", facts: () => [['teeth', `${C.D}`], ['speed', `${r0(C.nD)} rpm`], ['VR', f(C.VR, 0)]] },
  shafts: { text: "Eixos e o motor.", facts: () => [] },
  worm: { text: "Uma rosca sem-fim com coroa: um dente da coroa por volta de uma rosca de uma entrada.", facts: () => [['VR', `${W.VR}`], ['speed', `${W.n} → ${r0(W.nout)} rpm`]] },
  rack: { text: "Uma cremalheira com pinhão: o movimento rotativo vira linear.", facts: () => [["diâmetro primitivo", `${Rk.d} mm`], ["deslocamento por volta", `${f(Rk.travel, 1)} mm`]] },
  bevel: { text: "Um par cônico: duas engrenagens em cone mudam a transmissão em 90°.", facts: () => [['teeth', `${M.BEVEL.z} and ${M.BEVEL.z}`], ['VR', '1']] },
  pdriver: { text: "A polia motora pequena, no motor.", facts: () => [['diameter', `${Bt.d1} mm`], ['speed', `${Bt.n1} rpm`]] },
  pdriven: { text: "A polia movida grande.", facts: () => [['diameter', `${Bt.d2} mm`], ['speed', `${r0(Bt.n2)} rpm`]] },
  belt: { text: "A correia: uma só velocidade em toda a volta, então as duas bordas se movem igualmente rápido.", facts: () => [['VR', f(Bt.VR, 0)]] },
  cam: { text: "Uma came em pera: um repouso, depois uma subida e uma descida.", facts: s => [['angle', `${r0(360 * M.U(s, 'cam'))}°`]] },
  follower: { text: "Um seguidor de ponta de faca, guiado para se mover só para cima e para baixo.", facts: s => [['lift', `${f(M.camTop(2 * Math.PI * M.U(s, 'cam')), 1)} mm`]] },
  liftgraph: { text: "O gráfico de deslocamento: a elevação do seguidor contra o ângulo da came.", facts: () => [['dwell', '180°'], ['rise', '90°'], ['fall', '90°']] },
  upper: { text: "A polia fixa: duas polias penduradas na viga.", facts: () => [] },
  lower: { text: "A polia móvel e a sua carga, sustentadas por quatro seções de corda.", facts: s => [['lifted', `${f(Tk.h * M.hoistAt(M.U(s, 'eff')), 2)} m`]] },
  rope: { text: "Quatro seções dividem a carga, então a ponta livre se move quatro vezes mais que a carga: RV = 4.", facts: () => [['VR', `${Tk.VR}`]] },
  teffort: { text: "O esforço na ponta livre da corda.", facts: () => [['effort', `${Tk.effort} N`], ['MA', f(Tk.MA, 1)]] },
  work: { text: "Trabalho de entrada (esforço × distância puxada) contra trabalho útil de saída (carga × altura).", facts: s => { const w = M.hoistAt(M.U(s, 'eff')); return [['in', `${r0(Tk.win * w)} J`], ['out', `${r0(Tk.wout * w)} J`], ['efficiency', `${r0(Tk.eff * 100)}%`]]; } },
  motor: { text: "Um pequeno motor de corrente contínua com um pinhão de 10 dentes.", facts: () => [['speed', `${Cr.motor} rpm`]] },
  stage1: { text: "O primeiro estágio e o pinhão no mesmo eixo.", facts: () => [['VR', `${Cr.VR1}`], ['speed', `${r0(Cr.motor / Cr.VR1)} rpm`]] },
  stage2: { text: "O segundo estágio gira o eixo e as rodas.", facts: () => [['VR', `${Cr.VR2}`], ['overall', f(Cr.VR, 0)], ['speed', `${Cr.wheel} rpm`]] },
};
