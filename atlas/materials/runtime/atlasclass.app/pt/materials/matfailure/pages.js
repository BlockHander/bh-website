// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const S = M.SCH, G = M.GRIF, K = M.KX, CH = M.CHARPY, FT = M.FAT;
const hp100 = M.hallPetch(M.HP_D[0]), hp10 = M.hallPetch(M.HP_D[1]);
const steelKnee = M.lifeAt(M.SN.steel.limit, 'steel');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Endurecimento e falha", sub: "escorregamento, fratura, fadiga e fluência",
    body: `
      <p class="lede">Uma trinca de um milímetro pode derrubar uma placa projetada para muitas vezes a carga que ela recebe. Por quê?</p>
      <p>As linhas de força atravessam uma placa carregada como a água num canal. Uma trinca é um vão que elas não conseguem cruzar, então se aglomeram nas pontas (em vermelho), e a tensão ali sobe muito acima da tensão que a placa suporta no geral. A figura puxa uma placa com uma trinca afiada.</p>
      <p>Este capítulo tem duas metades. A primeira mostra como os metais se deformam plasticamente, por escorregamento, e as maneiras de dificultá-lo: grãos menores, ligas, trabalho a frio e como o calor desfaz o trabalho a frio. A segunda mostra como os materiais se rompem: a fratura e a tensão numa trinca, a tenacidade à fratura, os ensaios de impacto e a transição dúctil-frágil, a fadiga sob cargas repetidas e a fluência em alta temperatura.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'flow', look: {}, scene: 'crack',
    fig: "Linhas de força ao redor de uma trinca",
  },
  {
    kicker: '4.1', title: "Sistemas de escorregamento", sub: "os planos e as direções em que as discordâncias se movem",
    body: `
      <p class="lede">Um metal se deforma plasticamente por <b>escorregamento</b>: planos inteiros de átomos deslizando uns sobre os outros, uma discordância por vez (Capítulo 2). A figura puxa um monocristal e suas fatias deslizam ao longo de um plano inclinado.</p>
      <p>O escorregamento não ocorre em qualquer plano. Ele prefere os planos mais densamente empacotados e, dentro deles, as direções mais densamente empacotadas, onde os átomos dão o menor passo. Um plano junto com uma direção contida nele é um <b>sistema de escorregamento</b>.</p>
      <table class="data"><tr><th>estrutura</th><th>exemplos</th><th>plano</th><th>direção</th><th>sistemas</th></tr>
        ${M.SLIP.map(([s, ex, p, d, n]) => `<tr><td>${s}</td><td>${ex}</td><td>${p}</td><td>${d}</td><td>${n}</td></tr>`).join('')}</table>
      <p>Os metais CFC e CCC têm 12 ou mais sistemas de escorregamento (os CCC também escorregam em outros planos), então um grão em quase qualquer orientação tem um sistema pronto para escorregar: em geral são dúcteis. Os metais HC escorregam com facilidade apenas no plano basal, com 3 sistemas, e tendem a ser mais frágeis.</p>`,
    cam: { target: [SC.slip, 0, 0], az: 18, el: 10, dist: 30 }, lit: 'slipband', look: {}, scene: 'slip',
    fig: "Um monocristal escorregando",
  },
  {
    kicker: '4.2', title: "Tensão cisalhante resolvida", sub: "só a parte da carga ao longo do sistema de escorregamento empurra",
    body: `
      <p class="lede">Uma discordância se move sob cisalhamento, mas um ensaio de tração puxa a barra em linha reta. A parte dessa força que age como cisalhamento num sistema de escorregamento é a <b>tensão cisalhante resolvida</b>:</p>
      <div class="eq">${tex(String.raw`\tau_R = \sigma\cos\varphi\cos\lambda`)}</div>
      <p>φ é o ângulo entre a carga e a normal ao plano de escorregamento (vermelho), e λ o ângulo entre a carga e a direção de escorregamento (azul). O produto cos φ cos λ é o <b>fator de Schmid</b>; seu maior valor possível é ${f(M.SCHMID_MAX, 1)}, com φ = λ = 45°. O escorregamento começa quando τ<sub><i>R</i></sub> em algum sistema atinge a <b>tensão cisalhante crítica resolvida</b> τ<sub>crss</sub>, uma propriedade do metal.</p>
      <p><b>Exemplo.</b> Um cristal de ferro CCC é puxado ao longo de [010] com σ = ${S.sigma} MPa. O escorregamento ocorre no plano (110), na direção [1̄11], e τ<sub>crss</sub> = ${S.crss} MPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\cos\varphi &= \frac{(0,1,0)\cdot(1,1,0)}{1\cdot\sqrt2} = ${f(M.COS_PHI, 3)}\quad(\varphi = ${r0(M.PHI)}^\circ)\\ \cos\lambda &= \frac{(0,1,0)\cdot(-1,1,1)}{1\cdot\sqrt3} = ${f(M.COS_LAM, 3)}\quad(\lambda = ${f(M.LAM, 1)}^\circ)\\ \tau_R &= (${S.sigma})(${f(M.COS_PHI, 3)})(${f(M.COS_LAM, 3)}) = ${f(M.TAU_R, 1)}\ \text{MPa}\end{aligned}`)}</div>
      <p>Isso está abaixo de τ<sub>crss</sub>, então essa carga não faz o cristal escorregar. O escorregamento começa quando σ chega a τ<sub>crss</sub>/(cos φ cos λ) = ${f(M.SIGMA_Y, 1)} MPa, o limite de escoamento deste cristal.</p>`,
    cam: { target: [SC.slip + 0.6, 0.4, 0], az: 0, el: 6, dist: 27 }, lit: 'angles', look: { angles: 1 }, scene: 'slip',
    fig: "Os ângulos de Schmid φ e λ",
  },
  {
    kicker: '4.3', title: "Aumento de resistência pelo tamanho de grão", sub: "os contornos de grão detêm as discordâncias",
    body: `
      <p class="lede">A regra do engenheiro para tornar um metal mais resistente: dificultar o movimento das discordâncias. A primeira maneira é usar grãos menores.</p>
      <p>Uma discordância que chega a um contorno de grão encontra um cristal virado para outro lado: seu plano de escorregamento não continua do outro lado. As discordâncias se acumulam no contorno e, quanto mais contorno por volume, maior a tensão necessária para manter o escoamento plástico. Muitos metais seguem a <b>equação de Hall–Petch</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_y = \sigma_0 + k_y\,d^{-1/2}`)}</div>
      <p><i>d</i> é o diâmetro médio do grão, e σ<sub>0</sub> e <i>k<sub>y</sub></i> são constantes do metal. Para um latão hipotético com σ<sub>0</sub> = ${M.HP.s0} MPa e <i>k<sub>y</sub></i> = ${M.HP.ky} MPa·m<sup>½</sup>, refinar os grãos de ${M.HP_D[0] * 1e6} µm para ${M.HP_D[1] * 1e6} µm eleva o limite de escoamento de ${r0(hp100)} para ${r0(hp10)} MPa (pontos azuis).</p>
      <p>Ao contrário da maioria dos outros métodos de endurecimento, o refino de grão muitas vezes melhora também a tenacidade. Ele é obtido controlando a velocidade de solidificação e por deformação plástica seguida de tratamento térmico (4.5).</p>`,
    cam: { target: [SC.hp, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'hpline', look: {}, scene: 'hp',
    fig: "Limite de escoamento em função do tamanho de grão",
  },
  {
    kicker: '4.4', title: "Solução sólida e encruamento", sub: "ligas e trabalho a frio",
    body: `
      <p class="lede">Mais duas maneiras de bloquear as discordâncias: pôr átomos estranhos no caminho delas ou encher o metal de tantas discordâncias que elas se bloqueiem entre si.</p>
      <p><b>Endurecimento por solução sólida.</b> Um átomo de soluto de tamanho diferente deforma a rede ao redor (Capítulo 2). O campo de deformação de uma discordância se combina com o do soluto e diminui a energia, então os solutos se reúnem nas discordâncias e as prendem. Metais puros são quase sempre mais moles que suas ligas: adicionar níquel ao cobre aumenta tanto o limite de escoamento quanto o de resistência à tração.</p>
      <p>O <b>encruamento</b> (trabalho a frio) é o endurecimento que o ensaio de tração mostrou: deformação plástica a uma temperatura bem abaixo do ponto de fusão. A deformação multiplica as discordâncias, de cerca de 10<sup>${Math.log10(M.RHO.annealed)}</sup> mm de linha de discordância por mm<sup>3</sup> num metal recozido a cerca de 10<sup>${Math.log10(M.RHO.worked)}</sup> num metal muito trabalhado, e elas se emaranham (vermelho, depois dos rolos). A quantidade de trabalho a frio é medida pela variação da área:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{A_0 - A_d}{A_0}\times100`)}</div>
      <p><b>Exemplo.</b> Uma barra de cobre de ${M.CW.d0} mm de diâmetro é trefilada até ${M.CW.dd} mm. Para seções circulares, as áreas variam com o quadrado do diâmetro:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{${M.CW.d0}^2 - ${M.CW.dd}^2}{${M.CW.d0}^2}\times100 = ${f(M.CW_PCT, 1)}\%`)}</div>
      <p>O trabalho a frio dá resistência e dureza ao custo da ductilidade.</p>`,
    cam: { target: [SC.cold, 0, 0], az: 18, el: 16, dist: 34 }, lit: 'disloc', look: {}, scene: 'cold',
    fig: "A laminação a frio multiplica as discordâncias",
  },
  {
    kicker: '4.5', title: "Recuperação, recristalização e crescimento de grão", sub: "o calor desfaz o trabalho a frio",
    body: `
      <p class="lede">Aqueça um metal trabalhado a frio e a energia de deformação armazenada é liberada em três etapas.</p>
      <p><b>Recuperação.</b> Os átomos se difundem com mais facilidade, as discordâncias se rearranjam em configurações de menor energia e parte da tensão interna se alivia. Os grãos têm o mesmo aspecto; as condutividades elétrica e térmica voltam.</p>
      <p><b>Recristalização.</b> Novos grãos, livres de deformação, nucleiam dentro dos grãos deformados (vermelho na figura) e crescem até substituí-los. A resistência e a dureza voltam para perto dos valores do metal recozido e a ductilidade retorna. A <b>temperatura de recristalização</b> é aquela em que isso termina em cerca de uma hora, em geral de um terço à metade da temperatura de fusão em kelvins (cerca de 0.3 para metais puros, até 0.7 para algumas ligas):</p>
      <table class="data"><tr><th>metal</th><th><i>T<sub>R</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TRX.map(([n, tr, tm]) => `<tr><td>${n}</td><td>${tr < 0 ? '−' + -tr : tr}</td><td>${tm}</td></tr>`).join('')}</table>
      <p>O chumbo recristaliza abaixo da temperatura ambiente, então não dá para trabalhá-lo a frio na temperatura ambiente. Deformar acima de <i>T<sub>R</sub></i> é <b>trabalho a quente</b>: o metal permanece mole e dúctil o tempo todo.</p>
      <p><b>Crescimento de grão.</b> Mantidos quentes por mais tempo, os grãos grandes crescem à custa dos pequenos, para reduzir a área total de contornos de grão. Grãos maiores significam um metal mais fraco (4.3), por isso os tempos de recozimento são controlados.</p>`,
    cam: { target: [SC.anneal, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'newgrains', look: {}, scene: 'anneal',
    fig: "Novos grãos substituindo os trabalhados",
  },
  {
    kicker: '4.6', title: "Fratura", sub: "dúctil e frágil, e a tensão numa trinca",
    body: `
      <p class="lede">A <b>fratura</b> é a separação em pedaços sob tensão. Ela é de dois tipos: <b>dúctil</b>, com grande deformação plástica e crescimento lento da trinca, e <b>frágil</b>, com pouca deformação e uma trinca que corre rápido.</p>
      <p>A fratura dúctil dá aviso e absorve muito mais energia. Um metal dúctil forma uma estricção, pequenas cavidades se abrem dentro dela e se juntam numa trinca, e o último anel de metal cisalha a cerca de 45°: a fratura <b>taça-cone</b>. A fratura frágil atravessa os grãos (transgranular, ao longo de planos de clivagem) ou segue os contornos de grão (intergranular), com faces planas.</p>
      <p>As resistências à fratura medidas em materiais frágeis ficam muito abaixo do que as ligações atômicas permitiriam, porque todo material real tem pequenos defeitos. Na ponta de uma trinca elíptica de comprimento <i>a</i> (uma trinca de superfície, ou metade de uma interna) e raio de ponta ρ<sub><i>t</i></sub>, a tensão sobe para</p>
      <div class="eq">${tex(String.raw`\sigma_m = 2\sigma_0\left(\frac{a}{\rho_t}\right)^{1/2}`)}</div>
      <p>onde σ<sub>0</sub> é a tensão aplicada. Para uma trinca de superfície hipotética com ${G.a} mm de profundidade e raio de ponta de ${G.rho * 1000} µm sob ${G.s0} MPa, o <b>fator de concentração de tensão</b> é <i>K<sub>t</sub></i> = σ<sub><i>m</i></sub>/σ<sub>0</sub> = ${r0(M.KT)}: a ponta sente ${r0(M.SIGMA_TIP)} MPa. Num metal dúctil a ponta escoa e se arredonda, o que reduz a concentração; num material frágil isso não acontece.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'tips', look: {}, scene: 'crack',
    fig: "Tensão concentrada nas pontas da trinca",
  },
  {
    kicker: '4.7', title: "Tenacidade à fratura", sub: "que tamanho de trinca um material suporta",
    body: `
      <p class="lede">Toda estrutura tem trincas. A questão é se a trinca que ela tem vai crescer. A <b>tenacidade à fratura</b> responde.</p>
      <p>Uma trinca cresce quando a tensão perto da ponta passa de um nível crítico, o que dá uma combinação crítica de tensão e comprimento da trinca:</p>
      <div class="eq">${tex(String.raw`K_c = Y\sigma_c\sqrt{\pi a}`)}</div>
      <p><i>Y</i> é um número próximo de 1 que depende da geometria da trinca e da peça. Numa placa grossa o bastante para que o material na ponta não se contraia lateralmente (<b>deformação plana</b>), <i>K<sub>c</sub></i> atinge um valor mínimo, a <b>tenacidade à fratura em deformação plana</b> <i>K</i><sub>Ic</sub>, uma propriedade do material:</p>
      <table class="data"><tr><th>material</th><th><i>K</i><sub>Ic</sub> (MPa√m)</th></tr>
        ${M.KIC.map(([n, k]) => `<tr><td>${n}</td><td>${k}</td></tr>`).join('')}</table>
      <p><b>Exemplo.</b> Uma placa larga de uma liga de alumínio hipotética com <i>K</i><sub>Ic</sub> = ${K.Kic} MPa√m e σ<sub><i>y</i></sub> = ${K.sy} MPa é projetada para suportar ${r0(K.frac * 100)}% do seu limite de escoamento, ${f(K.s, 1)} MPa, com <i>Y</i> = ${K.Y}. A maior trinca de superfície que ela tolera:</p>
      <div class="eq">${tex(String.raw`a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2 = \frac{1}{\pi}\left(\frac{${K.Kic}}{${f(K.s, 1)}}\right)^2 = ${f(M.KX_A * 1000, 1)}\ \text{mm}`)}</div>
      <p>No gráfico, trincas à esquerda de <i>a<sub>c</sub></i> são seguras na tensão de projeto (azul); as mais longas crescem. A inspeção precisa encontrar qualquer trinca menor que isso.</p>`,
    cam: { target: [SC.kic, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'critical', look: {}, scene: 'kic',
    fig: "O comprimento crítico da trinca",
  },
  {
    kicker: '4.8', title: "Ensaio de impacto", sub: "o ensaio Charpy e a transição dúctil-frágil",
    body: `
      <p class="lede">Alguns aços que se dobram num ensaio de tração se estilhaçam quando atingidos num dia frio. Um ensaio de impacto detecta isso.</p>
      <p>No <b>ensaio Charpy</b>, um pêndulo pesado é solto de uma altura <i>h</i><sub>0</sub>, desce e quebra uma barra entalhada no fundo do arco. A energia que a barra absorve é a que o pêndulo perdeu: ele sobe só até <i>h<sub>f</sub></i>.</p>
      <div class="eq">${tex(String.raw`E = mg(h_0 - h_f)`)}</div>
      <p>Para um martelo hipotético de ${CH.m} kg solto de ${CH.h0} m que sobe até ${M.CH_HF} m depois da quebra, <i>E</i> = (${CH.m})(${CH.g})(${f(CH.h0 - M.CH_HF, 1)}) = ${r0(M.CH_E)} J.</p>
      <p>Repetir o ensaio em muitas temperaturas dá a curva à direita. Os metais CCC, entre eles os aços de baixa resistência, mostram uma <b>transição dúctil-frágil</b>: tenazes acima de uma faixa de temperatura e frágeis abaixo dela. Os metais CFC, como o alumínio e as ligas de cobre, continuam dúcteis e não mostram transição. Navios de aço soldado partiram-se ao meio em águas frias na Segunda Guerra Mundial porque o aço estava abaixo da sua temperatura de transição. As estruturas devem trabalhar acima dela.</p>`,
    cam: { target: [SC.charpy + 1.2, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'dbtt', look: {}, scene: 'charpy',
    fig: "O pêndulo de Charpy e a curva de transição",
  },
  {
    kicker: '4.9', title: "Fadiga", sub: "falha sob cargas repetidas",
    body: `
      <p class="lede">Dobre um clipe de papel para lá e para cá e ele quebra com uma carga que suportaria uma vez com facilidade. Isso é <b>fadiga</b>, causa de cerca de 90% das falhas em metais, muitas vezes sem aviso.</p>
      <p>Uma tensão flutuante é descrita por seu máximo e seu mínimo, dos quais saem a <b>tensão média</b>, a <b>faixa</b>, a <b>amplitude</b> e a <b>razão de tensão</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_m = \frac{\sigma_{max} + \sigma_{min}}{2},\quad \sigma_r = \sigma_{max} - \sigma_{min},\quad \sigma_a = \frac{\sigma_r}{2},\quad R = \frac{\sigma_{min}}{\sigma_{max}}`)}</div>
      <p>Para o ciclo hipotético da figura, σ<sub><i>max</i></sub> = ${FT.smax} MPa e σ<sub><i>min</i></sub> = ${FT.smin < 0 ? '−' + -FT.smin : FT.smin} MPa: σ<sub><i>m</i></sub> = ${FT.sm} MPa, σ<sub><i>r</i></sub> = ${FT.sr} MPa, σ<sub><i>a</i></sub> = ${FT.sa} MPa, <i>R</i> = ${f(FT.R, 1)}.</p>
      <p>Ensaios em muitas amplitudes dão a <b>curva S–N</b>: amplitude de tensão contra ciclos até a falha, em escala logarítmica. Os aços e o titânio se estabilizam num <b>limite de fadiga</b> (aqui ${M.SN.steel.limit} MPa, atingido perto de ${f(steelKnee / 1e6, 1)} milhões de ciclos): abaixo dele nunca falham por fadiga. As ligas de alumínio e de cobre não têm limite, então são citadas por uma <b>resistência à fadiga</b> numa vida definida, aqui ${r0(M.AL_S)} MPa a 10<sup>8</sup> ciclos. (As duas curvas são hipotéticas.)</p>
      <p>Uma trinca de fadiga começa num defeito da superfície ou num concentrador de tensão, cresce um pouco a cada ciclo, deixando marcas de praia e estrias, e então a seção restante se rompe rápido. Superfícies lisas, cantos arredondados e tensão superficial de compressão (jateamento com granalha) prolongam a vida em fadiga.</p>`,
    cam: { target: [SC.fatigue - 1.2, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'snsteel', look: {}, scene: 'fatigue',
    fig: "Um ciclo de tensão e duas curvas S–N",
  },
  {
    kicker: '4.10', title: "Fluência", sub: "alongamento lento sob carga constante em alta temperatura",
    body: `
      <p class="lede">Pás de turbina, tubos de vapor e peças de caldeira suportam cargas constantes em alta temperatura e se alongam lentamente. Essa deformação que depende do tempo é a <b>fluência</b>. Para os metais, ela importa acima de cerca de 0.4 da temperatura de fusão em kelvins.</p>
      <p>Mantenha uma barra quente sob carga constante e trace a deformação contra o tempo: é a <b>curva de fluência</b>. Depois de um alongamento elástico instantâneo vêm três estágios:</p>
      <p>Fluência <b>primária</b>: a taxa cai, porque o encruamento supera a recuperação. Fluência <b>secundária</b> (em regime estacionário): encruamento e recuperação se equilibram e a taxa é constante; é o estágio mais longo e sua inclinação, a <b>taxa de fluência em regime estacionário</b>, é o principal número de projeto para peças de longa vida. Fluência <b>terciária</b>: a taxa aumenta quando vazios se abrem, contornos de grão se separam ou a barra forma uma estricção, terminando na <b>ruptura</b>.</p>
      <p>Para a liga hipotética da figura, a taxa estacionária é ${f(M.CREEP.rate * 1e4, 1)} × 10<sup>−4</sup> por hora, e ela se rompe depois de cerca de ${r0(M.CREEP_TF)} horas. Aumentar a tensão ou a temperatura aumenta a taxa estacionária e encurta a vida até a ruptura. As ligas resistentes à fluência usam pontos de fusão altos, soluções sólidas, precipitados finos e grãos grandes ou monocristais (menos contornos de grão para deslizar).</p>`,
    cam: { target: [SC.creep - 0.3, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'creepcurve', look: {}, scene: 'creep',
    fig: "Um ensaio de fluência e sua curva",
  },
];

export const PLATES = {
  plate: { text: "Uma placa puxada pelas duas pontas. Longe da trinca, a tensão é a carga dividida pela área.", facts: () => [["tensão aplicada", 'σ₀']] },
  crackline: { text: "Uma trinca interna afiada, transversal à carga, com 2a de comprimento. As pontas são onde a tensão se concentra.", facts: () => [['length', '2a'], ["raio da ponta", 'ρ_t']] },
  flow: { text: "As linhas de força que passariam pela trinca precisam contorná-la, aglomerando-se nas pontas.", facts: () => [["K_t (4.6)", r0(M.KT)]] },
  far: { text: "Linhas de força longe da trinca, igualmente espaçadas: a tensão ali é apenas a tensão aplicada.", facts: () => [['stress', 'σ₀']] },
  load: { text: "A carga de tração sobre a placa.", facts: s => [['now', `${f(0.5 + 0.5 * M.sweep(M.U(s, 'crack'), 0, 1), 2)} × a carga total`]] },
  tips: { text: "As pontas da trinca, onde a tensão é maior. Para a trinca de 4.6, é 2(a/ρ_t)^½ vezes a tensão aplicada.", facts: () => [['a', `${G.a} mm`], ['ρ_t', `${G.rho * 1000} µm`], ["σ_m com σ₀ = " + G.s0 + ' MPa', `${r0(M.SIGMA_TIP)} MPa`]] },
  crystal: { text: "Um monocristal puxado ao longo do seu eixo. Ele se deforma por fatias que deslizam umas sobre as outras num conjunto de planos de escorregamento.", facts: s => [['slip', `${f(M.slipAt(M.U(s, 'slip')), 2)} do total`]] },
  slipband: { text: "A direção de escorregamento: cada fatia se move nesse sentido ao longo do seu plano de escorregamento, numa direção compacta.", facts: () => [['FCC', '{111}⟨110⟩'], ['BCC', '{110}⟨111⟩'], ['HCP', '{0001}⟨112̄0⟩']] },
  tension: { text: "A carga de tração ao longo do eixo do cristal.", facts: () => [["σ (4.2)", `${S.sigma} MPa`]] },
  angles: { text: "O eixo da carga (preto), a normal ao plano de escorregamento (vermelho) a φ dele, e a direção de escorregamento (azul) a λ.", facts: () => [['φ', `${r0(M.PHI)}°`], ['λ', `${f(M.LAM, 1)}°`], ["Fator de Schmid", f(M.SCHMID, 3)], ['τ_R', `${f(M.TAU_R, 1)} MPa`]] },
  hpline: { text: "A reta de Hall–Petch de um latão hipotético: o limite de escoamento aumenta com o inverso da raiz quadrada do tamanho de grão.", facts: s => { const x = M.hpDinv(M.U(s, 'hp')); return [['σ₀', `${M.HP.s0} MPa`], ['k_y', `${M.HP.ky} MPa·m^½`], ["d agora", `${r0(1e6 / x ** 2)} µm`], ["σ_y agora", `${r0(M.HP.s0 + M.HP.ky * x)} MPa`]]; } },
  hpmark: { text: "Dois tamanhos de grão do mesmo latão.", facts: () => [["100 µm", `${r0(hp100)} MPa`], ["10 µm", `${r0(hp10)} MPa`]] },
  rolls: { text: "Dois rolos comprimem a placa até ficar mais fina à temperatura ambiente: laminação a frio.", facts: () => [] },
  slab: { text: "A placa, antes e depois dos rolos. O volume permanece o mesmo, então ela fica mais comprida ao ficar mais fina.", facts: () => [["%CW do exemplo da barra", `${f(M.CW_PCT, 1)}%`]] },
  disloc: { text: "Discordâncias, poucas no metal recozido e muitas depois da laminação. Elas atrapalham umas às outras, então o metal trabalhado é mais difícil de deformar ainda mais.", facts: () => [['annealed', "~10⁵ mm/mm³"], ["muito trabalhado", "~10¹⁰ mm/mm³"]] },
  worked: { text: "Os grãos trabalhados a frio, achatados pela laminação e cheios de discordâncias.", facts: () => [] },
  newgrains: { text: "Novos grãos, livres de deformação, que nucleiam no metal trabalhado e crescem até substituí-lo. Se mantidos por mais tempo, eles engrossam.", facts: s => { const a = M.annealAt(M.U(s, 'anneal')); return [['stage', a.grow > 0.05 ? "crescimento de grão" : a.recrys > 0.98 ? 'recrystallized' : a.recrys > 0.02 ? 'recrystallizing' : 'cold-worked']]; } },
  kcurve: { text: "A tensão em que uma trinca de cada comprimento cresce, para a placa hipotética de 4.7.", facts: s => { const a = M.kicA(M.U(s, 'kic')); return [['K_Ic', `${K.Kic} MPa√m`], ["a agora", `${f(a * 1000, 1)} mm`], ["σ_c agora", `${r0(M.sigmaC(K.Kic, K.Y, a))} MPa`]]; } },
  design: { text: "A tensão de projeto, uma fração do limite de escoamento.", facts: () => [['σ_y', `${K.sy} MPa`], ['σ', `${f(K.s, 1)} MPa`]] },
  critical: { text: "O comprimento crítico da trinca: na tensão de projeto, uma trinca desse tamanho cresce.", facts: () => [['a_c', `${f(M.KX_A * 1000, 1)} mm`]] },
  pendulum: { text: "O pêndulo: solto de h₀, ele quebra o corpo de prova e sobe até h_f. A energia que perdeu foi para a quebra.", facts: () => [['m', `${CH.m} kg`], ['h₀', `${CH.h0} m`], ['h_f', `${M.CH_HF} m`], ['E', `${r0(M.CH_E)} J`]] },
  specimen: { text: "Uma barra quadrada com entalhe em V, apoiada em dois suportes e golpeada na face oposta ao entalhe.", facts: () => [] },
  dbtt: { text: "Energia de impacto contra temperatura para um aço CCC hipotético: alta e dúctil quando quente, baixa e frágil quando frio.", facts: s => { const tc = M.sweep(M.U(s, 'charpy'), -90, 90); return [["T agora", `${r0(tc)} °C`], ['energy', `${r0(M.dbtt(tc))} J`]]; } },
  fcc: { text: "Uma liga de alumínio CFC hipotética: absorve uma energia moderada em todas as temperaturas, sem transição.", facts: () => [] },
  snsteel: { text: "Amplitude de tensão contra ciclos até a falha para um aço hipotético. Abaixo do limite de fadiga, ele nunca falha por fadiga.", facts: () => [["limite de fadiga", `${M.SN.steel.limit} MPa`], ["atingido em", `${f(steelKnee / 1e6, 1)} × 10⁶ ciclos`]] },
  snal: { text: "Uma liga de alumínio hipotética: a curva continua descendo, então ela acaba falhando em qualquer amplitude de tensão.", facts: () => [["a 10⁸ ciclos", `${r0(M.AL_S)} MPa`]] },
  cycle: { text: "A tensão ao longo de três ciclos, entre um máximo de tração e um mínimo de compressão.", facts: () => [['σ_m', `${FT.sm} MPa`], ['σ_a', `${FT.sa} MPa`], ['R', f(FT.R, 1)]] },
  creepbar: { text: "Uma barra mantida em alta temperatura sob um peso suspenso. Ela continua se alongando sob carga constante.", facts: s => [['strain', f(M.creepE(M.creepT(M.U(s, 'creep'))), 3)]] },
  creepcurve: { text: "Deformação contra tempo para uma liga hipotética: um estágio primário rápido, um estágio secundário longo e reto, um estágio terciário, a ruptura.", facts: s => { const t = M.creepT(M.U(s, 'creep')); return [['t', `${r0(t)} h`], ['ε', f(M.creepE(t), 3)], ['rupture', `${r0(M.CREEP_TF)} h`]]; } },
  rate: { text: "A taxa de fluência em regime estacionário, a inclinação do estágio secundário.", facts: () => [['ε̇_s', `${f(M.CREEP.rate * 1e4, 1)} × 10⁻⁴ por hora`]] },
};
