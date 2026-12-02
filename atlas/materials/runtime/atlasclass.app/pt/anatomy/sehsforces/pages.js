// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const jump = s => M.jumpAt(M.U(s, 'third'));
const sprintT = s => M.sprintT(M.U(s, 'sprint'));
const SHOE_LABEL = `jogador de ${M.SHOE.m} kg`;
const shotT = s => M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight'));

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Forças no esporte", sub: "escalares e vetores; distância e deslocamento",
    body: `
<p class="lede">Todo movimento no esporte é um corpo ou um objeto sendo empurrado e puxado. A biomecânica descreve esse movimento com algumas grandezas, e a primeira coisa a saber sobre cada uma é se ela tem direção.</p>
<ul>
<li>Uma <b>grandeza escalar</b> tem só tamanho: distância, rapidez, massa, tempo, energia.</li>
<li>Uma <b>grandeza vetorial</b> tem tamanho e direção: deslocamento, velocidade, aceleração, força, quantidade de movimento. Ela é desenhada como uma seta.</li>
</ul>
<p>A <b>distância</b> é o comprimento do caminho percorrido. O <b>deslocamento</b> é a variação de posição em linha reta, do início ao fim, com a sua direção.</p>
<p>Na figura, um ponta (visto de cima, hipotético) corre ${M.LEGS[0][0]} m para leste, ${M.LEGS[1][1]} m para norte e ${-M.LEGS[2][0]} m para oeste em ${M.RUN_S} s. A distância é ${M.LEG_LEN.join(' + ')} = ${M.DIST} m, mas os trechos para leste e para oeste se anulam, então o deslocamento é de ${M.DISP} m para norte.</p>
<div class="eq">${tex(String.raw`\text{speed} = \frac{\text{distance}}{\text{time}} = \frac{${M.DIST}}{${M.RUN_S}} = ${f(M.SPEED_AVG, 1)}\ \text{m/s} \qquad \text{velocity} = \frac{\text{displacement}}{\text{time}} = \frac{${M.DISP}}{${M.RUN_S}} = ${f(M.VEL_AVG, 1)}\ \text{m/s north}`)}</div>
<p>Uma volta em uma pista de ${M.LAP} m é uma distância de ${M.LAP} m e um deslocamento nulo, então a velocidade média na volta é zero, por mais rápido que tenha sido corrida. Os vetores se somam cabeça com cauda: a seta vermelha do deslocamento é a soma das setas dos três trechos.</p>`,
    cam: { target: [ST.vectors - 1.9, 4.2, 0], az: -6, el: 8, dist: 50 }, lit: 'displacement', look: {}, scene: 'vectors',
    fig: "Distância e deslocamento",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Deslocamento, velocidade, aceleração: os 100 m", sub: "parciais, um gráfico de velocidade contra tempo e quando um velocista deixa de acelerar",
    body: `
<p class="lede">Uma corrida de 100 m é uma aula inteira de cinemática. O velocista parte do repouso, acelera forte e passa a segunda metade da prova com velocidade quase constante.</p>
<p>A <b>velocidade</b> é a taxa de variação do deslocamento; a <b>aceleração</b> é a taxa de variação da velocidade (m/s²). Em um gráfico de velocidade contra tempo, a inclinação é a aceleração e a área sob a reta é o deslocamento.</p>
<p>A figura modela um velocista de elite hipotético com a curva exponencial padrão de sprint, com velocidade máxima de ${M.SPRINT.vmax} m/s. O tempo de cada 10 m, calculado a partir desse modelo:</p>
${tbl(['to', "tempo (s)", "parcial de 10 m (s)", "velocidade média (m/s)"], M.SPLITS.map(s => [`${s.x} m`, f(s.t, 2), f(s.split, 2), f(s.vbar, 2)]))}
<p>Os primeiros 10 m levam ${f(M.SPLITS[0].split, 2)} s; cada 10 m seguinte leva menos, até que as parciais se estabilizem perto de ${f(M.SPLITS[9].split, 2)} s. Some um tempo de reação de ${M.SPRINT.react} s aos ${f(M.T100, 2)} s de corrida e o tempo desde o tiro é de ${f(M.TIME100, 2)} s.</p>
<p>A aceleração é maior na largada (${f(M.A0, 1)} m/s² aqui), e é por isso que a fase de impulsão a partir dos blocos importa tanto; por volta de 50–60 m, ela é quase zero. Os velocistas reais então <i>desaceleram</i> um pouco perto do fim, e o vencedor costuma ser quem desacelera menos.</p>`,
    cam: { target: [ST.sprint, 4.4, 0], az: -6, el: 8, dist: 62 }, lit: 'velocity', look: {}, scene: 'sprint',
    fig: "Uma corrida de 100 m",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Primeira e segunda leis de Newton", sub: "inércia; F = ma na largada de um sprint",
    body: `
<p class="lede">As leis de Newton ligam a força e o movimento. As duas primeiras dizem quando a velocidade de um atleta muda e em quanto.</p>
<p><b>Primeira lei (inércia).</b> Um corpo permanece em repouso, ou em movimento retilíneo com velocidade constante, a menos que uma força desequilibrada (resultante) aja sobre ele. Uma bola na marca do pênalti fica ali até ser chutada; um velocista na velocidade máxima não precisa de força resultante para a frente para continuar, só do bastante para equilibrar as resistências.</p>
<p><b>Segunda lei.</b> A aceleração de um corpo é proporcional à força resultante sobre ele e tem a mesma direção:</p>
<div class="eq">${tex(String.raw`F_{\text{net}} = ma`)}</div>
<p>A figura é um diagrama de corpo livre da velocista saindo dos blocos. O peso (${f(M.W_SPRINT)} N) e a reação normal da pista se equilibram na vertical, então não há aceleração vertical. Na horizontal, o atrito da pista sobre as sapatilhas está desequilibrado. Com massa de ${M.SPRINT.m} kg e a aceleração inicial do modelo de ${f(M.A0, 2)} m/s²:</p>
<div class="eq">${tex(String.raw`F = ma = ${M.SPRINT.m} \times ${f(M.A0, 2)} = ${f(M.F_START)}\ \text{N}`)}</div>
<p>À medida que ela acelera, a força resultante cai: ${f(M.F_1S)} N depois de ${M.T_1S} s, ${f(M.F_4S)} N depois de ${M.T_4S} s. A sua velocidade (azul) continua subindo, mas cada vez mais devagar. Uma atleta mais pesada precisa de uma força maior para a mesma aceleração: isso é a inércia, medida pela massa.</p>`,
    cam: { target: [ST.newton - 3.4, 3.4, 0], az: -6, el: 8, dist: 46 }, lit: 'netforce', look: {}, scene: 'newton',
    fig: "Diagrama de corpo livre de uma largada de sprint",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "A terceira lei de Newton e a força de reação do solo", sub: "ação e reação em um salto",
    body: `
<p class="lede">Um atleta só consegue acelerar empurrando algo que o empurra de volta. O que empurra de volta é, em geral, o chão.</p>
<p><b>Terceira lei.</b> Quando um corpo A exerce uma força sobre um corpo B, B exerce sobre A uma força igual e oposta. As duas forças agem sobre corpos <i>diferentes</i>, então nunca se anulam.</p>
<p>Na figura, a saltadora empurra o chão para baixo (azul); o chão a empurra para cima com a mesma força, a <b>força de reação do solo (GRF)</b> (vermelha). Parada, a GRF é igual ao seu peso, ${f(M.J_W)} N, e a força resultante é zero.</p>
<p>Para saltar, ela empurra com mais força. Com uma GRF média hipotética de ${M.JUMP.F} N por ${M.JUMP.push} s:</p>
<div class="eq">${tex(String.raw`F_{\text{net}} = ${M.JUMP.F} - ${f(M.J_W)} = ${f(M.J_NET)}\ \text{N} \qquad a = \frac{${f(M.J_NET)}}{${M.JUMP.m}} = ${f(M.J_A, 2)}\ \text{m/s}^2`)}</div>
<div class="eq">${tex(String.raw`v = at = ${f(M.J_A, 2)} \times ${M.JUMP.push} = ${f(M.J_V, 2)}\ \text{m/s} \qquad h = \frac{v^2}{2g} = ${f(M.J_H, 2)}\ \text{m}`)}</div>
<p>A Terra também sente o empurrão dela, mas a sua massa é tão grande que a sua aceleração é imensurável. A mesma lei move um nadador (empurrando a água para trás), um remador (a pá na água) e uma velocista (empurrando a pista para trás e para baixo, o que a empurra para a frente e para cima).</p>`,
    cam: { target: [ST.third - 0.4, 4.0, 0], az: -8, el: 8, dist: 40 }, lit: 'grf', look: {}, scene: 'third',
    fig: "Ação e reação em um salto",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Quantidade de movimento e impulso", sub: "uma aterrissagem macia, uma aterrissagem rígida e um tackle (bloqueio)",
    body: `
<p class="lede">A quantidade de movimento é a massa em movimento, e mudá-la exige uma força agindo durante um tempo. A duração desse tempo decide quão grande a força precisa ser.</p>
<div class="eq">${tex(String.raw`p = mv \qquad \text{impulse} = F\,\Delta t = \Delta p`)}</div>
<p>A <b>quantidade de movimento</b> (kg m/s) é um vetor. O <b>impulso</b> (N s) é a área sob um gráfico de força contra tempo e é igual à variação da quantidade de movimento.</p>
<p><b>Aterrissagem.</b> Uma atleta de ${M.DROP.m} kg desce de uma caixa de ${M.DROP.h} m e cai a ${f(M.L_V, 2)} m/s, com ${f(M.L_P)} kg m/s de quantidade de movimento a eliminar. O impulso é o mesmo, seja como for que ela aterrisse, mas a força não é:</p>
${tbl(['landing', "tempo para parar", "força extra média"], [["rígida, pernas esticadas", `${M.DROP.stiff} s`, `${f(M.F_STIFF)} N`], ["suave, joelhos e quadris flexionando", `${M.DROP.soft} s`, `${f(M.F_SOFT)} N`]])}
<p>Na figura, as duas curvas de força contra tempo delimitam a mesma área; dobrar as articulações a distribui por um tempo ${f(M.DROP.soft / M.DROP.stiff, 2)} vezes maior, então a força é ${f(M.DROP.soft / M.DROP.stiff, 2)} vezes menor. A mesma ideia explica os colchões de queda, as luvas acolchoadas e “ceder” com as mãos ao pegar uma bola. (Essas forças se somam ao peso do corpo.)</p>
<p><b>Um tackle.</b> Em uma colisão, a quantidade de movimento total se conserva. Um atacante de ${M.TACKLE.m1} kg correndo a ${M.TACKLE.v1} m/s encontra um zagueiro de ${M.TACKLE.m2} kg correndo a ${-M.TACKLE.v2} m/s em sentido contrário, e eles seguem juntos:</p>
<div class="eq">${tex(String.raw`v = \frac{${M.TACKLE.m1}\times${M.TACKLE.v1} + ${M.TACKLE.m2}\times(${M.TACKLE.v2})}{${M.TACKLE.m1}+${M.TACKLE.m2}} = \frac{${M.T_P1} - ${-M.T_P2}}{${M.TACKLE.m1 + M.TACKLE.m2}} = ${f(M.T_V, 2)}\ \text{m/s}`)}</div>
<p>A dupla continua se movendo no sentido do atacante: o lado com mais quantidade de movimento vence a colisão.</p>`,
    cam: { target: [ST.landing, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'soft', look: {}, scene: 'landing',
    fig: "O mesmo impulso, dois pousos",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Lançamento de projéteis", sub: "o voo de um arremesso de peso",
    body: `
<p class="lede">Depois que o peso sai da mão, o atleta não pode mais mudar a sua trajetória. Só a gravidade (a resistência do ar é minúscula para um peso pesado) decide onde ele cai.</p>
<p>Trate a velocidade de lançamento como duas partes independentes:</p>
<ul>
<li><b>Horizontal</b>: não há força horizontal, então a velocidade horizontal permanece constante (primeira lei). Os pontos da figura, em intervalos de tempo iguais, ficam igualmente espaçados na horizontal.</li>
<li><b>Vertical</b>: a gravidade acelera o peso para baixo a ${M.G} m/s² o tempo todo (segunda lei), então ele desacelera na subida, para de subir no topo e acelera na descida.</li>
</ul>
<p>Um arremesso hipotético a ${M.SHOT.v} m/s e ${M.SHOT.deg}°, lançado a ${M.SHOT.h} m de altura:</p>
<div class="eq">${tex(String.raw`v_x = ${M.SHOT.v}\cos${M.SHOT.deg}^\circ = ${f(M.S_VX, 2)}\ \text{m/s} \qquad v_y = ${M.SHOT.v}\sin${M.SHOT.deg}^\circ = ${f(M.S_VY, 2)}\ \text{m/s}`)}</div>
<p>Ele sobe por ${f(M.S_VY, 2)} / ${M.G} = ${f(M.S_TUP, 2)} s até um pico de ${f(M.S_TOP, 2)} m e cai depois de ${f(M.S_T, 2)} s no total (resolvendo ${M.SHOT.h} + ${f(M.S_VY, 2)}<i>t</i> − ½ × ${M.G}<i>t</i>² = 0). O alcance é a velocidade horizontal vezes o tempo de voo:</p>
<div class="eq">${tex(String.raw`R = v_x\,t = ${f(M.S_VX, 2)} \times ${f(M.S_T, 2)} = ${f(M.S_R, 2)}\ \text{m}`)}</div>
<p>A trajetória é uma <b>parábola</b>. O centro de massa de um saltador em distância, uma bola arremessada ou chutada e um mergulhador seguem uma, desde que a resistência do ar seja pequena.</p>`,
    cam: { target: [ST.flight, 3.0, 0], az: -6, el: 6, dist: 58 }, lit: 'gravity', look: {}, scene: 'flight',
    fig: "O voo de um arremesso",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Velocidade, ângulo e altura de lançamento", sub: "o que decide a distância que um projétil alcança",
    body: `
<p class="lede">Três coisas no instante do lançamento decidem o alcance de um projétil: a sua velocidade, o seu ângulo e a sua altura. A velocidade é o que mais importa.</p>
<p>Mudando um fator de cada vez a partir do arremesso da página anterior (${M.SHOT.v} m/s, ${M.SHOT.deg}°, ${M.SHOT.h} m):</p>
${tbl(['release', "velocidade (m/s)", 'angle', "altura (m)", "alcance (m)"], M.CASES.map(c => [c.name, f(c.v, 1), `${c.deg}°`, f(c.h, 1), f(c.R, 2)]))}
<ul>
<li><b>Velocidade</b>: o alcance cresce aproximadamente com o quadrado da velocidade, então 1 m/s a mais acrescenta ${f(M.CASES[1].R - M.CASES[0].R, 2)} m. É por isso que os arremessadores treinam a potência.</li>
<li><b>Ângulo</b>: lançado e caindo à mesma altura, o melhor ângulo é 45°. Lançado acima do ponto de queda, o melhor ângulo é <i>menor</i> que 45°: para este arremesso, é ${f(M.S_OPT, 1)}°, dando ${f(M.S_OPT_R, 2)} m. Na prática, os arremessadores de peso lançam mais perto de 37°, porque conseguem empurrar mais depressa em um ângulo mais plano.</li>
<li><b>Altura</b>: um lançamento mais alto alonga o voo; os arremessadores altos ganham um pouco.</li>
</ul>
<p>Um saltador em distância decola a cerca de 18–22°, bem abaixo de 45°: na velocidade de decolagem (aqui, hipotética, ${M.LONG.v} m/s), ele não consegue gerar muita velocidade vertical no breve contato do pé, então mantém a velocidade horizontal. Com uma decolagem a ${M.LONG.deg}° e queda no mesmo nível, o centro de massa percorre ${f(M.LONG_R, 2)} m no ar; o salto medido soma as distâncias à frente da tábua e atrás da marca da aterrissagem.</p>`,
    cam: { target: [ST.release, 4.0, 0], az: -6, el: 6, dist: 58 }, lit: 'angle', look: {}, scene: 'release',
    fig: "Alcance em função do ângulo de lançamento",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Centro de massa", sub: "o ponto de equilíbrio; o salto Fosbury flop",
    body: `
<p class="lede">O centro de massa é o ponto em que toda a massa de um corpo pode ser tratada como concentrada. A gravidade age através dele e, em voo, ele segue uma parábola, façam o que fizerem os membros.</p>
<p>Em pé, o centro de massa de uma pessoa fica aproximadamente na altura dos quadris, cerca de 55% da sua altura, logo à frente do sacro. Ele se move sempre que o corpo muda de forma e pode ficar <i>fora</i> do corpo, como acontece em uma posição carpada ou em arco. As massas dos segmentos, como parte da massa corporal (aproximadas), são:</p>
${tbl(['segment', "parcela da massa corporal"], M.SEG.map(([n, x]) => [n, `${Math.round(100 * x)}%`]))}
<p><b>O Fosbury flop.</b> Um saltador em altura passa a barra de cabeça, de costas para a barra, e depois se arqueia. A cabeça, os braços e as pernas ficam abaixo da barra dos dois lados, então o centro de massa pode passar <i>por baixo</i> da barra enquanto cada parte do corpo passa por cima dela. Na figura, modelando o corpo arqueado como um arco, o centro de massa fica ${f(M.COM_BELOW * 100)} cm abaixo de uma barra de ${M.FLOP.bar} m na passagem. O saltador transpõe uma barra mais alta do que o seu centro de massa jamais alcança.</p>
<p><b>Estabilidade.</b> Um corpo é mais estável quando o centro de massa é baixo e fica sobre uma base de apoio larga: um lutador se agacha e alarga a posição; um velocista na posição “prontos” põe o centro de massa bem à frente, perto da borda da base, para cair para a frente na corrida.</p>`,
    cam: { target: [ST.com - 2, 3.4, 0], az: -14, el: 10, dist: 44 }, lit: 'center', look: {}, scene: 'com',
    fig: "O centro de massa sob a barra",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Colisões e o coeficiente de restituição", sub: "quão saltitante é uma bola, e por que isso importa",
    body: `
<p class="lede">Quando uma bola bate no chão, em uma raquete ou em um taco, parte da sua energia cinética se perde como calor, som e deformação. O coeficiente de restituição, <i>e</i>, mede quanto quique sobra.</p>
<div class="eq">${tex(String.raw`e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} \qquad \text{dropped on a fixed surface: } e = \sqrt{\frac{h_{\text{bounce}}}{h_{\text{drop}}}}`)}</div>
<p>O <i>e</i> vai de 0 (perfeitamente inelástico: os corpos ficam grudados, como em um tackle) a 1 (perfeitamente elástico: nenhuma energia perdida). As regras do tênis testam as bolas largando-as de ${M.ITF.drop} cm sobre concreto; elas devem quicar entre ${M.ITF.lo} e ${M.ITF.hi} cm, ou seja, <i>e</i> entre ${f(M.E_LO, 2)} e ${f(M.E_HI, 2)}. A bola da figura quica ${M.BALL.bounce} cm:</p>
<div class="eq">${tex(String.raw`e = \sqrt{\frac{${M.BALL.bounce}}{${M.BALL.drop}}} = ${f(M.E_BALL, 2)} \qquad v_{\text{in}} = ${f(M.V_IN, 2)}\ \text{m/s} \rightarrow v_{\text{out}} = ${f(M.V_OUT, 2)}\ \text{m/s}`)}</div>
<p>Cada quique alcança <i>e</i>² = ${f(M.E_BALL ** 2, 2)} da altura anterior: ${M.BALL.drop}, depois ${[1, 2, 3].map(n => f(M.heightN(n))).join(', ')} cm.</p>
<p>O <i>e</i> depende das duas superfícies, da velocidade do impacto e da temperatura. Uma bola de squash é aquecida antes do jogo porque uma fria quase não quica; as quadras de saibro dão um quique mais lento e mais alto que a grama; e as cordas de uma raquete, o “ponto doce” de um taco e o miolo de uma bola de golfe são todos projetados em torno de quanta energia devolvem.</p>`,
    cam: { target: [ST.bounce - 0.5, 2.6, 0], az: -6, el: 6, dist: 58 }, lit: 'tennis', look: {}, scene: 'bounce',
    fig: "Os quiques de uma bola de tênis",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Atrito", sub: "estático e cinético; aderência e deslize",
    body: `
<p class="lede">O atrito é a força entre duas superfícies que se opõe ao deslizamento de uma sobre a outra. Um atleta precisa dele para se impulsionar, e às vezes quer o menor possível.</p>
<p>O atrito estático iguala a força que tenta deslizar as superfícies, até um limite; quando elas deslizam, o atrito cinético é aproximadamente constante e um pouco menor:</p>
<div class="eq">${tex(String.raw`F_{\text{static}} \le \mu_s R \qquad F_{\text{kinetic}} = \mu_k R`)}</div>
<p>em que <i>R</i> é a reação normal e μ o coeficiente de atrito das duas superfícies. Na figura, uma atleta empurra um trenó de treino de ${M.SLED.m} kg (coeficientes hipotéticos μ<sub>e</sub> = ${M.SLED.us}, μ<sub>c</sub> = ${M.SLED.uk}). <i>R</i> = ${M.SLED.m} × ${M.G} = ${f(M.SLED_R)} N, então:</p>
<ul>
<li>O trenó não se move até o empurrão chegar a μ<sub>e</sub><i>R</i> = ${f(M.F_SMAX)} N: o atrito estático cresce com o empurrão.</li>
<li>Quando ele desliza, o atrito cai para μ<sub>c</sub><i>R</i> = ${f(M.F_K)} N. Para mantê-lo em movimento com velocidade constante, ela precisa só desse tanto de empurrão (a primeira lei: sem força resultante, sem aceleração).</li>
</ul>
<p>O atrito depende das superfícies e de quão fortemente são pressionadas uma contra a outra, não da área de contato. O esporte o molda nos dois sentidos: chuteiras com travas, cravos, magnésio e solas de borracha aumentam o μ para dar aderência (${SHOE_LABEL}, em uma quadra seca com μ<sub>e</sub> = ${M.SHOE.us}, pode empurrar de lado com até ${f(M.SHOE_F)} N antes de escorregar), enquanto os esquis são encerados, o gelo do curling é varrido e as lâminas de bobsled são polidas para diminuí-lo.</p>`,
    cam: { target: [ST.friction, 3.6, 0], az: -6, el: 8, dist: 56 }, lit: 'fric', look: {}, scene: 'friction',
    fig: "Atrito em um trenó",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Trabalho, energia e potência", sub: "de onde vem a energia de um salto",
    body: `
<p class="lede">O trabalho é realizado quando uma força move algo ao longo da sua direção; a potência é a rapidez com que o trabalho é feito. O esporte explosivo é uma questão de potência.</p>
<div class="eq">${tex(String.raw`W = Fd \qquad E_k = \tfrac12 mv^2 \qquad E_p = mgh \qquad P = \frac{W}{t} = Fv`)}</div>
<p>Tome o salto agachado da página da terceira lei: ${M.JUMP.m} kg, ${M.JUMP.F} N de força de reação do solo por ${M.JUMP.push} s. Os quadris sobem ${f(M.J_D, 3)} m durante o impulso, então:</p>
<div class="eq">${tex(String.raw`W = ${M.JUMP.F} \times ${f(M.J_D, 3)} = ${f(M.W_PUSH)}\ \text{J} = \underbrace{${f(M.KE_TO)}\ \text{J}}_{E_k\ \text{at take-off}} + \underbrace{${f(M.PE_PUSH)}\ \text{J}}_{E_p\ \text{gained in the push}}`)}</div>
<p>No ar, a energia cinética se transforma em energia potencial, levando-a mais ${f(M.J_H, 2)} m para cima. A potência média do impulso é ${f(M.W_PUSH)} J / ${M.JUMP.push} s = ${f(M.P_AVG)} W e, na decolagem (<i>Fv</i>), chega a ${f(M.P_PEAK)} W. O mesmo trabalho feito na metade do tempo dobraria a potência: é por isso que o treino pliométrico e o de levantamento olímpico buscam aplicar a força <i>depressa</i>.</p>
<p>A energia se conserva, mas muda de forma. Um saltador com vara corre a cerca de ${M.VAULT.v} m/s; se toda essa energia cinética virasse altura, ela levantaria o centro de massa ${f(M.VAULT_H, 1)} m (v²/2g). Some a altura do centro de massa na decolagem e o impulso no alto da vara, e é por isso que os saltadores passam cerca de 6 m.</p>`,
    cam: { target: [ST.work, 3.6, 0], az: -6, el: 8, dist: 46 }, lit: 'workdone', look: {}, scene: 'work',
    fig: "Energia em um salto",
  },
  {
    kicker: "B.2.2 · IB SEHS", title: "Mecânica dos fluidos: arrasto", sub: "o ar e a água resistem ao movimento, cada vez mais com a velocidade",
    body: `
      <p class="lede">O ar e a água são fluidos, e tudo o que se move através deles encontra resistência. Essa resistência, o arrasto, é a principal força contra a qual um ciclista, nadador ou esquiador trabalha em alta velocidade.</p> <p>O arrasto atua em sentido oposto ao movimento. Ele aparece de três formas:</p> <ul> <li><b>Arrasto de superfície (atrito da pele)</b>: o fluido roçando ao longo da superfície; reduzido por trajes lisos, pele raspada e toucas de natação.</li> <li><b>Arrasto de forma (de pressão)</b>: uma esteira de baixa pressão atrás do corpo; reduzido por uma forma <b>aerodinâmica</b> e uma pequena área frontal.</li> <li><b>Arrasto de onda</b>: na natação, a energia gasta para fazer ondas na superfície; reduzido nadando mais fundo após a saída ou a virada.</li> </ul> <div class="eq">${tex(String.raw`F_D = \tfrac12 \rho v^2 C_D A`)}</div> <p>ρ é a densidade do fluido (ar ${M.RHO} kg/m³; a água, cerca de 800 vezes mais), <i>v</i> a velocidade em relação ao fluido, <i>C</i><sub>D</sub> o coeficiente de arrasto (forma) e <i>A</i> a área frontal. O arrasto cresce com o <b>quadrado</b> da velocidade. Para um ciclista hipotético a ${M.V_RIDE} m/s:</p> ${tbl(['position', "C<sub>D</sub>A (m²)", "arrasto (N)", "potência contra o arrasto (W)"], [['upright', M.CDA.upright, f(M.D_UP, 1), f(M.P_UP)], ['tucked', M.CDA.tuck, f(M.D_TUCK, 1), f(M.P_TUCK)]])} <p>A potência necessária é o arrasto × a velocidade, então ela cresce com o <b>cubo</b> da velocidade. Encolher o corpo economiza ${f(M.P_UP - M.P_TUCK)} W aqui, e por isso os ciclistas se agacham, usam macacões justos e pedalam em grupo: o <b>vácuo</b> (drafting) na esteira de outro ciclista reduz bastante o arrasto.</p>`,
    cam: { target: [ST.drag + 0.5, 3.0, 0], az: -6, el: 8, dist: 66 }, lit: 'dragf', look: {}, scene: 'drag',
    fig: "Arrasto sobre um ciclista",
  },
  {
    kicker: "B.2.2 · IB SEHS HL", title: "Empuxo, sustentação e o efeito Magnus", sub: "flutuar, voar e curvar a bola",
    body: `
      <p class="lede">Um fluido também pode empurrar um corpo para o lado e para cima. É assim que nadadores flutuam, discos planam e bolas com efeito fazem curva.</p> <p><b>Empuxo.</b> Um corpo em um fluido é empurrado para cima com uma força igual ao peso do fluido que ele desloca (princípio de Arquimedes). Pulmões cheios de ar fazem o nadador flutuar mais alto. A força de empuxo atua no <b>centro de empuxo</b> (no peito), o peso atua no centro de massa (perto do quadril), então as pernas tendem a afundar e o corpo gira: uma razão para um batimento de pernas forte.</p> <p><b>A sustentação</b> atua em ângulo reto com o escoamento. Um disco ou dardo mantido em um <b>ângulo de ataque</b> desvia o ar para baixo e é empurrado para cima (terceira lei), alongando seu voo; saltadores de esqui abrem os esquis em V pelo mesmo motivo. A sustentação segue a mesma forma do arrasto, ½ρ<i>v</i>²<i>C</i><sub>L</sub><i>A</i>.</p> <p><b>O efeito Magnus.</b> Uma bola em rotação arrasta o ar consigo, então o escoamento que sai da bola é desviado para um lado e a bola é empurrada para o outro (terceira lei). A bola é empurrada para o lado em que sua superfície se move no mesmo sentido do ar que passa. O efeito de topspin faz uma bola de tênis cair; o de backspin faz uma bola de golfe subir; o efeito lateral faz uma cobrança de falta fazer curva.</p> <p>Na figura (vista de cima, números hipotéticos), uma bola de ${M.KICK.m} kg é chutada a ${M.KICK.v} m/s com efeito lateral. Tomando <i>C</i><sub>L</sub> = ${M.KICK.cl}:</p> <div class="eq">${tex(String.raw`F = \tfrac12 \rho C_L A v^2 = \tfrac12 \times ${M.RHO} \times ${M.KICK.cl} \times ${f(M.K_A, 4)} \times ${M.KICK.v}^2 = ${f(M.K_F, 2)}\ \text{N} \qquad a = \frac{F}{m} = ${f(M.K_ACC, 1)}\ \text{m/s}^2`)}</div> <p>Nos ${f(M.K_T, 1)} s que a bola leva para percorrer ${M.KICK.dist} m, isso a desvia ½<i>at</i>² = ${f(M.K_BEND, 1)} m: chutada para fora da barreira, ela volta em curva para o alvo, onde, sem efeito, teria errado.</p>`,
    cam: { target: [ST.magnus - 0.5, 4.4, 0], az: -4, el: 8, dist: 56 }, lit: 'magnusf', look: {}, scene: 'magnus',
    fig: "O efeito Magnus em uma cobrança de falta",
  },
  {
    kicker: "B.2.3 · IB SEHS", title: "Análise do movimento", sub: "fases, análise de vídeo e plataformas de força",
    body: `
      <p class="lede">Biomecânicos dividem uma habilidade em fases, medem cada uma e comparam o atleta com um modelo de boa técnica. Duas ferramentas fazem a maior parte das medições: o vídeo e as plataformas de força.</p> <p><b>Fases.</b> A maioria das habilidades se divide em <b>preparação</b> (balanço para trás, corrida de aproximação, o agachamento antes de um salto), <b>execução</b> (a ação em si) e <b>recuperação</b> (finalização do movimento, aterrissagem). Analisá-las separadamente mostra onde a força é produzida e onde é perdida.</p> <p><b>A análise de vídeo</b> filma o movimento, muitas vezes com marcadores nas articulações, e mede ângulos, deslocamentos e velocidades quadro a quadro. A taxa de quadros a limita: a ${M.FPS[0]} quadros por segundo, um velocista a ${M.SPRINT.vmax} m/s se move ${f(100 * M.FRAME_MOVE[0])} cm entre os quadros; a ${M.FPS[1]} quadros por segundo, ${f(100 * M.FRAME_MOVE[1], 1)} cm. Uma câmera fornece dados bidimensionais, em um plano; várias fornecem dados tridimensionais.</p> <p><b>As plataformas de força</b> medem a força de reação do solo muitas vezes por segundo. A figura é um salto com contramovimento de uma atleta hipotética de ${M.CMJ.m} kg, com a força em pesos corporais:</p> ${tbl(['phase', "de (s)", "até (s)"], M.PHASES.map(p => [p.name, f(p.from, 2), f(p.to, 2)]))} <p>Abaixo da linha do peso corporal, ela acelera para baixo; acima dela, para cima. Somar (F − W) × Δt desde o início dá o impulso líquido, e dividir pela massa dá a velocidade de decolagem: ${f(M.CMJ_V, 2)} m/s, então a altura do salto é ${f(M.CMJ_V, 2)}² / (2 × ${M.G}) = ${f(100 * M.CMJ_H)} cm e o voo dura ${f(M.CMJ_FT, 2)} s. A força máxima foi ${f(M.PEAK_BW, 1)} vezes o peso corporal.</p> <p>Os treinadores usam os mesmos dados para identificar assimetria entre as pernas, acompanhar a fadiga e avaliar se o atleta está pronto para voltar de uma lesão.</p>`,
    cam: { target: [ST.analysis + 1.5, 2.8, 0], az: -6, el: 8, dist: 60 }, lit: 'trace', look: {}, scene: 'analysis',
    fig: "Um registro de plataforma de força",
  },
];

const jf = s => [['phase', jump(s).name], ['force', `${f(jump(s).F)} N`]];
export const PLATES = {
  legs: { text: "Cada trecho da corrida é um vetor: um módulo e uma direção. Somados de ponta a cauda, eles dão o deslocamento.", facts: () => M.LEGS.map(([x, y], i) => [`leg ${i + 1}`, `${Math.abs(x || y)} m ${x > 0 ? 'east' : x < 0 ? 'west' : 'north'}`]) },
  distance: { text: "Distância: o comprimento do caminho, uma grandeza escalar.", facts: () => [["percurso todo", `${M.DIST} m`], ["velocidade média", `${f(M.SPEED_AVG, 1)} m/s`]] },
  displacement: { text: "Deslocamento: do início ao fim em linha reta, uma grandeza vetorial.", facts: () => [["percurso todo", `${M.DISP} m para o norte`], ["velocidade média", `${f(M.VEL_AVG, 1)} m/s para o norte`]] },
  runner: { text: "O ponta, visto de cima (hipotético).", facts: () => [['time', `${M.RUN_S} s`]] },
  lane: { text: "A pista de 100 m, marcada a cada 10 m; os tempos parciais aparecem à medida que cada marca é passada.", facts: () => [["primeiros 10 m", `${f(M.SPLITS[0].split, 2)} s`], ["últimos 10 m", `${f(M.SPLITS[9].split, 2)} s`]] },
  sprinter: { text: "Um velocista de elite hipotético: v = vmax(1 − e^(−t/τ)).", facts: s => [['time', `${f(Math.min(sprintT(s), M.T100), 2)} s`], ['position', `${f(Math.min(M.xAt(sprintT(s)), 100), 1)} m`]] },
  velocity: { text: "Velocidade em função do tempo: a inclinação é a aceleração, a área é a distância percorrida.", facts: s => [['velocity', `${f(M.vAt(sprintT(s)), 2)} m/s`], ['acceleration', `${f(M.aAt(sprintT(s)), 2)} m/s²`]] },
  ground: { text: "A pista empurra para cima (reação normal) e para a frente (atrito nas sapatilhas de pregos).", facts: () => [["reação normal", `${f(M.W_SPRINT)} N`]] },
  athlete: { text: `O velocista, ${M.SPRINT.m} kg.`, facts: () => [['weight', `${f(M.W_SPRINT)} N`], ['inertia', "definida pela sua massa"]] },
  netforce: { text: "A força resultante para a frente. F = ma: ela diminui conforme ela se aproxima da velocidade máxima.", facts: () => [["no início", `${f(M.F_START)} N`], [`após ${M.T_1S} s`, `${f(M.F_1S)} N`], [`após ${M.T_4S} s`, `${f(M.F_4S)} N`]] },
  weightreaction: { text: "O peso e a reação normal: equilibrados, então não há aceleração vertical.", facts: () => [['each', `${f(M.W_SPRINT)} N`]] },
  vel: { text: "Sua velocidade, crescendo enquanto uma força resultante atua.", facts: () => [["velocidade máxima", `${M.SPRINT.vmax} m/s`]] },
  floor: { text: "O solo: ele empurra o atleta de volta exatamente com a mesma intensidade com que o atleta o empurra.", facts: jf },
  jumper: { text: `Um atleta de ${M.JUMP.m} kg fazendo um salto agachado (números hipotéticos).`, facts: () => [['weight', `${f(M.J_W)} N`], ["altura do salto", `${f(M.J_H, 2)} m`]] },
  grf: { text: "Força de reação do solo: o solo sobre o atleta. Acima do peso corporal, ele acelera para cima.", facts: s => [['now', `${f(jump(s).F)} N`], ['net', `${f(jump(s).F - (jump(s).F > 0 ? M.J_W : 0))} N`]] },
  onground: { text: "O empurrão do atleta no solo: igual e oposto à força de reação do solo, atuando sobre o solo.", facts: s => [['now', `${f(jump(s).F)} N, para baixo`]] },
  jweight: { text: "Peso: a atração da Terra sobre o atleta, constante.", facts: () => [['weight', `${f(M.J_W)} N`]] },
  stiff: { text: "Uma aterrissagem rígida para o corpo em pouco tempo, então a força é grande.", facts: () => [['time', `${M.DROP.stiff} s`], ["força extra média", `${f(M.F_STIFF)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  soft: { text: "Uma aterrissagem suave flexiona as articulações, distribuindo o mesmo impulso por mais tempo.", facts: () => [['time', `${M.DROP.soft} s`], ["força extra média", `${f(M.F_SOFT)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  thrower: { text: "O arremessador: todo o voo do peso é definido no momento do lançamento.", facts: () => [['speed', `${M.SHOT.v} m/s`], ['angle', `${M.SHOT.deg}°`], ['height', `${M.SHOT.h} m`]] },
  path: { text: "A trajetória do voo, uma parábola. Pontos em tempos iguais ficam igualmente espaçados na horizontal.", facts: () => [['range', `${f(M.S_R, 2)} m`], ["tempo de voo", `${f(M.S_T, 2)} s`], ['peak', `${f(M.S_TOP, 2)} m`]] },
  shot: { text: `O peso de ${M.SHOT.m} kg.`, facts: s => { const p = M.shotAt(shotT(s)); return [['time', `${f(shotT(s), 2)} s`], ['position', `${f(p.x, 1)} m na horizontal, ${f(Math.max(p.y, 0), 1)} m na vertical`]]; } },
  svel: { text: "A velocidade e suas componentes horizontal e vertical.", facts: s => { const p = M.shotAt(shotT(s)); return [['horizontal', `${f(p.vx, 2)} m/s (constante)`], ['vertical', `${f(p.vy, 2)} m/s`]]; } },
  gravity: { text: "O peso, a única força durante o voo: ele muda a velocidade vertical em 9.81 m/s a cada segundo.", facts: () => [['weight', `${f(M.SHOT.m * M.G, 1)} N`], ['acceleration', `${M.G} m/s² para baixo`]] },
  ghosts: { text: "O mesmo arremesso lançado a 30° e a 45°.", facts: () => [['30°', `${f(M.rangeOf(M.SHOT.v, 30, M.SHOT.h), 2)} m`], ['45°', `${f(M.rangeOf(M.SHOT.v, 45, M.SHOT.h), 2)} m`]] },
  optimum: { text: "Lançado acima do solo, o melhor ângulo fica abaixo de 45°.", facts: () => [['optimum', `${f(M.S_OPT, 1)}°`], ['range', `${f(M.S_OPT_R, 2)} m`]] },
  angle: { text: "O ângulo de lançamento variando; velocidade e altura mantidas.", facts: s => { const d = M.sweepDeg(M.U(s, 'release')); return [['angle', `${f(d)}°`], ['range', `${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m`]]; } },
  bar: { text: "A barra, vista de ponta.", facts: () => [['height', `${M.FLOP.bar} m`]] },
  arch: { text: "O corpo arqueado: cabeça e pernas ficam abaixo do sarrafo, de cada lado.", facts: () => [["modelado como", "um arco"]] },
  center: { text: "O centro de massa: ele segue uma parábola durante o voo e aqui passa por baixo do sarrafo.", facts: () => [["na passagem", `${f(M.COM_Y, 2)} m acima`], ["abaixo da barra em", `${f(M.COM_BELOW * 100)} cm`]] },
  stander: { text: "Em pé, o centro de massa fica perto do quadril.", facts: () => [['about', "55% da altura"]] },
  ruler: { text: "O teste de rebote para bolas de tênis: solta sobre o concreto, medida até a parte de baixo da bola.", facts: () => [['drop', `${M.ITF.drop} cm`], ["quique permitido", `${M.ITF.lo}–${M.ITF.hi} cm`]] },
  tennis: { text: "A bola: cada quique devolve apenas parte da sua velocidade.", facts: () => [['e', f(M.E_BALL, 2)], ["velocidade de entrada, de saída", `${f(M.V_IN, 2)}, ${f(M.V_OUT, 2)} m/s`]] },
  heights: { text: "Altura em função do tempo: cada quique alcança e² do anterior.", facts: () => [1, 2, 3].map(n => [`bounce ${n}`, `${f(M.heightN(n))} cm`]) },
  turf: { text: "A superfície; junto com a base do trenó, ela define μ.", facts: () => [['μs', `${M.SLED.us}`], ['μk', `${M.SLED.uk}`]] },
  sled: { text: `Um trenó de ${M.SLED.m} kg.`, facts: () => [["reação normal", `${f(M.SLED_R)} N`]] },
  push: { text: "O empurrão do atleta.", facts: s => [['now', `${f(M.pushAt(M.U(s, 'friction')))} N`]] },
  fric: { text: "Atrito: igual ao empurrão enquanto é estático, depois o valor cinético durante o deslizamento.", facts: s => [['now', `${f(M.frictionAt(M.U(s, 'friction')))} N`], ['state', M.slipAt(M.U(s, 'friction')) ? 'kinetic' : 'static']] },
  limits: { text: "O limite estático e o atrito cinético.", facts: () => [["μs R", `${f(M.F_SMAX)} N`], ["μk R", `${f(M.F_K)} N`]] },
  wjumper: { text: "O salto agachado da página da terceira lei.", facts: () => [["velocidade de decolagem", `${f(M.J_V, 2)} m/s`], ["distância de impulsão", `${f(M.J_D, 3)} m`]] },
  workdone: { text: "Trabalho realizado pela força de reação do solo: força × distância.", facts: () => [['work', `${f(M.W_PUSH)} J`], ["potência média", `${f(M.P_AVG)} W`]] },
  ke: { text: "Energia cinética: ½mv².", facts: () => [["na decolagem", `${f(M.KE_TO)} J`]] },
  pe: { text: "Energia potencial ganha desde o ponto mais baixo do agachamento: mgh.", facts: () => [["na decolagem", `${f(M.PE_PUSH)} J`], ["no ponto mais alto", `${f(M.PE_PUSH + M.PE_TOP)} J`]] },
  cyclist: { text: "O ciclista agachado: menor área frontal, C<sub>D</sub>A menor.", facts: () => [["C<sub>D</sub>A", `${M.CDA.tuck} m²`]] },
  bike: { text: "A bicicleta; as rodas e os pedais giram conforme a velocidade.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  dragf: { text: "Arrasto, agachado: ½ρv²C<sub>D</sub>A. Dobrar a velocidade o quadruplica.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['speed', `${f(v, 1)} m/s`], ['drag', `${f(M.dragOf(M.CDA.tuck, v), 1)} N`], ['power', `${f(M.dragOf(M.CDA.tuck, v) * v)} W`]]; } },
  upright: { text: "O mesmo ciclista sentado ereto.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['drag', `${f(M.dragOf(M.CDA.upright, v), 1)} N`]]; } },
  speed: { text: "Velocidade: a velocidade através do ar parado.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  wall: { text: "A barreira defensiva.", facts: () => [['distance', `${M.WALL} m`], ["a bola passa por ela", `${f(-M.K_WALL_Y, 1)} m para o lado`]] },
  goal: { text: "A boca do gol.", facts: () => [['width', `${2 * M.GOAL_HALF} m`]] },
  straight: { text: "Sem efeito, a bola voaria em linha reta na direção do lançamento.", facts: () => [["fora do alvo por", `${f(M.K_BEND, 1)} m do centro`]] },
  kick: { text: "A bola girando e sua trajetória curva.", facts: () => [['speed', `${M.KICK.v} m/s`], ['bend', `${f(M.K_BEND, 1)} m`]] },
  magnusf: { text: "A força de Magnus, em ângulo reto com a trajetória, voltada para o lado cuja superfície se move junto com o ar que passa.", facts: () => [['force', `${f(M.K_F, 2)} N`], ["aceleração lateral", `${f(M.K_ACC, 1)} m/s²`]] },
  kvel: { text: "A velocidade da bola.", facts: () => [['speed', `${M.KICK.v} m/s`]] },
  plate: { text: "Uma plataforma de força: extensômetros ou sensores piezoelétricos sob uma placa rígida.", facts: () => [['measures', "força de reação do solo"]] },
  cmjumper: { text: `Um atleta de ${M.CMJ.m} kg, salto com contramovimento (registro hipotético).`, facts: () => [["altura do salto", `${f(100 * M.CMJ_H)} cm`]] },
  trace: { text: "Força em função do tempo. A área acima do peso corporal, menos a área abaixo, é o impulso líquido.", facts: () => [["velocidade de decolagem", `${f(M.CMJ_V, 2)} m/s`], ["tempo de voo", `${f(M.CMJ_FT, 2)} s`], ['peak', `${f(M.PEAK_BW, 1)} × peso corporal`]] },
  bodyweight: { text: "A linha do peso corporal.", facts: () => [["peso corporal", `${f(M.CMJ_W)} N`]] },
};
