// The chapter, page by page (AP Physics 2, Unit 9: thermodynamics): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 0) => (x > 1e-9 ? '+' : '') + f(x, n);                           // with its sign either way
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 5.74 × 10⁻²³ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const L = x => `${x.toFixed(1)} L`;
const P = M.PIST, PR = Object.fromEntries(M.PROC.map(p => [p.key, p]));

export const PAGES = [
  {
    kicker: "Capítulo 16", title: "Termodinâmica", sub: "gases, calor e entropia",
    body: `
      <p class="lede">Um gás é uma multidão de átomos voando em linhas retas e batendo uns nos outros e nas paredes. Tudo o que um gás faz, da força que exerce sobre um êmbolo ao modo como esquenta e esfria, vem desse movimento.</p>
      <p>No cilindro, o calor flui para um gás sob um êmbolo com peso. Seus átomos aceleram, o gás se expande e levanta o peso, e no gráfico seu estado desliza ao longo de uma linha de pressão constante. Parte do calor foi para o movimento dos átomos; o resto saiu de novo como trabalho realizado para levantar o êmbolo.</p>
      <p>Este capítulo constrói a termodinâmica a partir dos átomos: de onde vêm a pressão e a temperatura, a lei dos gases ideais, como o calor flui, a contabilidade de calor e trabalho da primeira lei, o calor específico e a condução, e por que o calor só flui em um sentido.</p>`,
    cam: { target: [ST.piston - 0.6, 0.3, 0], az: 10, el: 9, dist: 42 }, lit: 'pvPath', look: {}, scene: 'piston',
    fig: "Calor entra, trabalho sai",
  },
  {
    kicker: '16.1', title: "Teoria cinética da pressão", sub: "um empurrão a cada batida",
    body: `
      <p class="lede">Os átomos de um gás se movem em todas as direções ao mesmo tempo. Cada vez que um bate em uma parede, ele ricocheteia e a parede sente um pequeno empurrão. A pressão de um gás são bilhões desses empurrões, a cada instante.</p>
      <p>Tome um átomo de massa <i>m</i> batendo de frente em uma parede com velocidade <i>v</i><sub><i>x</i></sub> e voltando em linha reta, uma colisão elástica. Seu momento linear perpendicular à parede se inverte, de +<i>mv</i><sub><i>x</i></sub> para −<i>mv</i><sub><i>x</i></sub>. O momento linear se conserva, então a parede ganha o que o átomo perdeu:</p>
      <div class="eq">${tex(String.raw`\Delta p_\text{wall} = 2mv_x`)}</div>
      <p>A força sobre a parede é o momento linear que ela ganha por unidade de tempo, somado sobre todos os átomos que batem nela. Distribuída pela área da parede, essa é a pressão:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>Átomos mais rápidos dão a cada empurrão mais momento linear <i>e</i> batem com mais frequência, então a pressão sobe com a velocidade. Mais átomos na caixa significa mais batidas, e também mais pressão.</p>
      <p>A pressão não existe só nas paredes. Uma superfície colocada em qualquer lugar do gás é atingida dos dois lados, então a pressão existe em todo o gás.</p>
      <p><b>Exemplo.</b> Um átomo de argônio (<i>m</i> = ${sci(M.M_AR)} kg) a ${f(M.V_KIN, 0)} m/s bate de frente em uma parede. Ele entrega à parede</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta p &= 2(${tsci(M.M_AR)})(${f(M.V_KIN, 0)}) \\ &= ${tsci(M.DP_KIN)}\ \text{kg}\cdot\text{m/s}\end{aligned}`)}</div>
      <p>O átomo acompanhado na figura bate na parede da direita ${M.KIN_HITS} vezes a cada volta; os outros átomos somam seus próprios empurrões, menores para os mais lentos.</p>`,
    cam: { target: [ST.kin - 1.0, -0.1, 0], az: 18, el: 12, dist: 25 }, lit: 'wall', look: {}, scene: 'kin',
    fig: "Átomos batendo em uma parede",
  },
  {
    kicker: '16.2', title: "Teoria cinética da temperatura", sub: "a energia cinética média dos átomos",
    body: `
      <p class="lede">A temperatura mede a rapidez com que os átomos de um gás se movem. Mais exatamente, a temperatura absoluta <i>T</i> é proporcional à energia cinética média dos átomos:</p>
      <div class="eq">${tex(String.raw`K_\text{avg} = \tfrac{3}{2}k_BT = \tfrac{1}{2}mv_\text{rms}^2`)}</div>
      <p><i>k</i><sub>B</sub> = ${sci(M.KB)} J/K é a constante de Boltzmann, e <i>T</i> está em kelvin. <i>v</i><sub>rms</sub>, a <b>velocidade quadrática média</b>, é a raiz quadrada da média de <i>v</i><sup>2</sup>: a velocidade que teria um átomo com a energia cinética média.</p>
      <p><b>Exemplo.</b> Argônio a ${M.MB.T1} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_\text{avg} &= \tfrac{3}{2}(${tsci(M.KB)})(${M.MB.T1}) \\ &= ${tsci(M.kAvg(M.MB.T1))}\ \text{J} \\ v_\text{rms} &= \sqrt{\frac{2K_\text{avg}}{m}} \\ &= \sqrt{\frac{2(${tsci(M.kAvg(M.MB.T1))})}{${tsci(M.M_AR)}}} \\ &= ${f(M.vrms(M.MB.T1), 0)}\ \text{m/s}\end{aligned}`)}</div>
      <p>Nenhum átomo mantém uma só velocidade por muito tempo: as colisões trocam energia entre todos o tempo todo. Em cada instante as velocidades se distribuem segundo a <b>distribuição de Maxwell–Boltzmann</b>: poucos átomos quase parados, a maioria perto do meio, uma longa cauda de átomos rápidos.</p>
      <p>Aqueça o gás e a curva inteira se desloca para velocidades maiores. Seu pico se move para a direita e diminui, e ela se alarga. A área sob ela, o número de átomos, continua a mesma. A ${M.MB.hi} K, três vezes ${M.MB.T1} K, <i>v</i><sub>rms</sub> é √3 vezes maior: ${f(M.vrms(M.MB.hi), 0)} m/s.</p>
      <p>Em uma mesma temperatura todo gás tem a mesma <i>K</i><sub>avg</sub>, então átomos mais leves se movem mais rápido: a <i>v</i><sub>rms</sub> do hélio é ${f(M.RMS_HE, 2)} vezes a do argônio, já que os átomos de argônio têm dez vezes mais massa.</p>`,
    cam: { target: [ST.mb - 0.5, -0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'mbHot', look: {}, scene: 'mb',
    fig: "A distribuição das velocidades",
  },
  {
    kicker: '16.3', title: "A lei dos gases ideais", sub: "PV = nRT",
    body: `
      <p class="lede">Um <b>gás ideal</b> é o modelo mais simples de um gás, e os gases reais o seguem de perto, a menos que sejam muito densos ou estejam quase frios o bastante para condensar. Ele supõe que</p>
      <ul><li>os átomos se movem em direções aleatórias com uma distribuição de velocidades;</li><li>o volume dos próprios átomos é desprezível perto do volume do gás;</li><li>as colisões, entre eles e com as paredes, são elásticas;</li><li>os átomos exercem forças uns sobre os outros apenas durante as colisões.</li></ul>
      <p>Para um gás assim, pressão, volume e temperatura se relacionam pela <b>lei dos gases ideais</b>:</p>
      <div class="eq">${tex(String.raw`PV = nRT = Nk_BT`)}</div>
      <p><i>n</i> é a quantidade em mols e <i>R</i> = ${M.R} J/(mol·K); ou <i>N</i> é o número de átomos e <i>k</i><sub>B</sub> é a constante de Boltzmann. (<i>N</i> = <i>nN</i><sub>A</sub>, e <i>R</i> = <i>N</i><sub>A</sub><i>k</i><sub>B</sub>.) <i>P</i> em pascals, <i>V</i> em m³ e <i>T</i> em kelvin.</p>
      <p><b>Exemplo.</b> ${f(M.LAW.n, 3)} mol de gás enche uma caixa rígida de ${L(M.LAW.V)} (${f(M.LAW.V / 1000, 4)} m³) a 0 °C = ${M.K0} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} = \frac{(${f(M.LAW.n, 3)})(${M.R})(${M.K0})}{${f(M.LAW.V / 1000, 4)}} \\ &= ${tsci(M.lawP(0))}\ \text{Pa}\end{aligned}`)}</div>
      <p>Mantenha o volume fixo e aqueça o gás: a pressão sobe em proporção à temperatura absoluta, ${f(M.lawP(0) / 1000)} kPa a 0 °C e ${f(M.lawP(100) / 1000)} kPa a 100 °C. Traçados contra <i>T</i> em °C, os pontos ficam sobre uma reta. Prolongue-a para temperaturas menores e ela chega à pressão zero em −${M.K0} °C, e o mesmo vale para a reta de qualquer outra quantidade de qualquer gás. Essa temperatura é o <b>zero absoluto</b>, 0 K, onde a energia cinética dos átomos seria zero.</p>`,
    cam: { target: [ST.law - 2.0, -0.3, 0], az: 6, el: 6, dist: 39 }, lit: 'zero', look: {}, scene: 'law',
    fig: "Pressão contra temperatura",
  },
  {
    kicker: '16.4', title: "Transferência de energia térmica e equilíbrio", sub: "do mais quente para o mais frio, até as temperaturas se igualarem",
    body: `
      <p class="lede">Quando dois objetos a temperaturas diferentes estão em contato térmico, a energia passa do mais quente para o mais frio. A energia transferida desse modo, por causa de uma diferença de temperatura, é <b>calor</b>, <i>Q</i>.</p>
      <p>Isso pode ocorrer de três maneiras:</p>
      <ul><li><b>Condução:</b> átomos em contato colidem e, em média, os mais rápidos cedem energia aos mais lentos. Sólidos, em uma superfície de contato.</li><li><b>Convecção:</b> um fluido quente se move, levando sua energia consigo, como o ar quente que sobe de um aquecedor.</li><li><b>Radiação:</b> ondas eletromagnéticas levam a energia, sem precisar de material no meio. A luz do Sol aquecendo a Terra.</li></ul>
      <p>O calor flui espontaneamente do quente para o frio, e nunca no sentido contrário por conta própria. Os átomos trocam energia nos dois sentidos o tempo todo; mas há incomparavelmente mais maneiras de a energia ficar repartida por igual do que de ficar concentrada no objeto mais quente, então a repartição igual é de longe o estado mais provável.</p>
      <p>Quando as temperaturas são iguais, os dois objetos estão em <b>equilíbrio térmico</b>. A energia ainda passa de um lado para o outro nas colisões, mas igualmente nos dois sentidos: não há transferência <i>líquida</i>, e as duas temperaturas se mantêm.</p>
      <p><b>Exemplo.</b> Dois blocos do mesmo metal e da mesma massa, a ${M.EQ.TA} °C e ${M.EQ.TB} °C, são colocados em contato. Cada grau que um perde, o outro ganha, então eles se encontram no meio, a ${M.T_EQ} °C. O calor flui mais rápido no começo, quando a diferença é maior, e desacelera conforme as temperaturas se aproximam.</p>`,
    cam: { target: [ST.equil + 0.4, -0.5, 0], az: 8, el: 8, dist: 34 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "Dois blocos chegam a uma só temperatura",
  },
  {
    kicker: '16.5', title: "A primeira lei da termodinâmica", sub: "ΔU = Q + W",
    body: `
      <p class="lede">A <b>energia interna</b> <i>U</i> de um sistema é a energia cinética e potencial total de seus átomos e moléculas. Os átomos de um gás ideal não exercem forças uns sobre os outros entre as colisões, então ele não tem energia potencial interna; para um gás ideal monoatômico</p>
      <div class="eq">${tex(String.raw`U = \tfrac{3}{2}nRT = \tfrac{3}{2}Nk_BT`)}</div>
      <p>Há duas maneiras de mudar a energia interna de um gás: aquecê-lo ou realizar trabalho sobre ele. Essa é a <b>primeira lei da termodinâmica</b>, a conservação da energia:</p>
      <div class="eq">${tex(String.raw`\Delta U = Q + W`)}</div>
      <p><i>Q</i> é a energia transferida <i>para</i> o gás por aquecimento (negativa se sai dele). <i>W</i> é o trabalho realizado <i>sobre</i> o gás. A pressão constante (ou média),</p>
      <div class="eq">${tex(String.raw`W = -P\,\Delta V`)}</div>
      <p>Quando o gás se expande, ele empurra o êmbolo para fora e realiza trabalho sobre a vizinhança, então o trabalho realizado sobre ele é negativo. Comprima-o e <i>W</i> é positivo.</p>
      <p><b>Exemplo.</b> ${f(P.n, 3)} mol de gás sob um êmbolo com peso permanece a ${f(P.P / 1000, 0)} kPa enquanto é aquecido de ${L(P.VA)} a ${L(P.VB)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W &= -(${tsci(P.P, 2)})(${f((P.VB - P.VA) / 1000, 4)}) = ${t(M.W_AB, 0)}\ \text{J} \\ \Delta U &= \tfrac{3}{2}nR\Delta T = \tfrac{3}{2}P\Delta V \\ &= ${t(M.DU_AB, 0)}\ \text{J} \\ Q &= \Delta U - W = ${t(M.DU_AB, 0)} + ${t(-M.W_AB, 0)} \\ &= ${t(M.Q_AB, 0)}\ \text{J}\end{aligned}`)}</div>
      <p>Dos ${f(M.Q_AB, 0)} J de calor, ${f(M.DU_AB, 0)} J ficam no gás como átomos mais rápidos (sua temperatura sobe de ${f(M.T_A, 0)} K para ${f(M.T_B, 0)} K) e ${f(-M.W_AB, 0)} J saem como trabalho para levantar o peso. Resfrie-o de volta até A e todos os termos mudam de sinal.</p>`,
    cam: { target: [ST.piston - 3.7, -0.6, 0], az: 12, el: 8, dist: 25 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "Calor, trabalho e energia interna",
  },
  {
    kicker: '16.6', title: "Processos em um diagrama PV", sub: "a área sob o caminho é o trabalho",
    body: `
      <p class="lede">O estado de um gás é um ponto em um gráfico de pressão contra volume; um processo é um caminho de um ponto a outro. O módulo do trabalho é a área sob o caminho:</p>
      <div class="eq">${tex(String.raw`|W| = \text{area under the } P\text{–}V \text{ curve}`)}</div>
      <p>Movendo-se para a direita (expandindo), o trabalho realizado sobre o gás é negativo; para a esquerda (comprimindo), positivo. As curvas de temperatura constante, as <b>isotermas</b>, são hipérboles, <i>PV</i> = constante; isotermas mais distantes da origem são mais quentes. Como <i>U</i> = (3/2)<i>PV</i> para um gás monoatômico, ΔU pode ser lido nos pontos extremos.</p>
      <p>Quatro processos a partir do estado A (${f(M.PV.PA, 0)} kPa, ${L(M.PV.VA)}):</p>
      <table class="data">
        <tr><th>processo</th><th>mantido fixo</th><th><i>W</i> (J)</th><th>Δ<i>U</i> (J)</th><th><i>Q</i> (J)</th></tr>
        ${M.PROC.map(p => `<tr><td>${p.name}</td><td>${{ isobaric: "<i>P</i>", isothermal: "<i>T</i>", adiabatic: "<i>Q</i> = 0", isochoric: "<i>V</i>" }[p.key]}</td><td>${f(p.W, 0)}</td><td>${f(p.dU, 0)}</td><td>${f(p.Q, 0)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Isobárico</b> (pressão constante): um caminho horizontal; <i>W</i> = −<i>P</i>Δ<i>V</i> = −(${f(M.PV.PA, 0)} kPa)(${f((M.PV.VB - M.PV.VA) / 1000, 3)} m³).</li>
      <li><b>Isovolumétrico</b> (volume constante): um caminho vertical sem área, então <i>W</i> = 0 e Δ<i>U</i> = <i>Q</i>.</li>
      <li><b>Isotérmico</b> (temperatura constante): ao longo de uma isoterma, então Δ<i>U</i> = 0 e <i>Q</i> = −<i>W</i>: cada joule de trabalho realizado entra como calor.</li>
      <li><b>Adiabático</b> (sem calor, <i>Q</i> = 0): Δ<i>U</i> = <i>W</i>. Ao se expandir, o gás realiza trabalho à custa da própria energia interna e esfria, então seu caminho desce mais íngreme que a isoterma.</li></ul>
      <p>Os mesmos estados inicial e final podem ser ligados por caminhos diferentes, com <i>W</i> e <i>Q</i> diferentes; Δ<i>U</i> depende apenas dos estados extremos.</p>`,
    cam: { target: [ST.pv - 0.3, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pvNow', look: {}, scene: 'pv',
    fig: "Quatro processos a partir de um estado",
  },
  {
    kicker: '16.7', title: "Calor específico e condutividade térmica", sub: "quanto calor o aquece, com que rapidez o calor passa",
    body: `
      <p class="lede">O calor necessário para mudar a temperatura de um objeto é proporcional à sua massa e à variação de temperatura:</p>
      <div class="eq">${tex(String.raw`Q = mc\,\Delta T`)}</div>
      <p><i>c</i>, o <b>calor específico</b>, é a energia para aquecer 1 kg em 1 K (ou 1 °C). É uma propriedade do material, a mesma para qualquer amostra dele; aqui se considera que não muda com a temperatura.</p>
      <table class="data">
        <tr><th>material</th>${Object.keys(M.C_SP).map(k => `<td>${k}</td>`).join('')}</tr>
        <tr><th><i>c</i> (J/(kg·K))</th>${Object.values(M.C_SP).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p><b>Exemplo.</b> ${f(M.HEAT.Q / 1000, 1)} kJ vão para ${f(M.HEAT.m, 3)} kg de cada, água e alumínio: a água sobe Δ<i>T</i> = ${f(M.HEAT.Q, 0)}/((${f(M.HEAT.m, 3)})(${M.C_SP.water})) = ${f(M.heatDT(M.HEAT.Q, 'water'))} K, o alumínio ${f(M.heatDT(M.HEAT.Q, 'aluminum'))} K. O grande calor específico da água é o motivo de ela esquentar e esfriar devagar.</p>
      <p>O calor se conduz por uma placa ou barra a uma taxa determinada pelo material e pela forma:</p>
      <div class="eq">${tex(String.raw`\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L}`)}</div>
      <p><i>A</i> é a área da seção transversal, <i>L</i> o comprimento que o calor percorre, Δ<i>T</i> a diferença de temperatura ao longo dele e <i>k</i> a <b>condutividade térmica</b> do material: cobre ${M.K_TH.copper}, alumínio ${M.K_TH.aluminum}, vidro ${f(M.K_TH.glass, 2)}, madeira ${f(M.K_TH.wood, 2)} W/(m·K).</p>
      <p><b>Exemplo.</b> Uma barra de cobre com <i>A</i> = ${sci(M.ROD.A, 1)} m² e <i>L</i> = ${f(M.ROD.L, 2)} m liga ${M.ROD.TH} °C a ${M.ROD.TC} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{Q}{\Delta t} &= \frac{(${M.ROD.k})(${tsci(M.ROD.A, 1)})(${M.ROD.TH - M.ROD.TC})}{${f(M.ROD.L, 2)}} \\ &= ${f(M.ROD_RATE)}\ \text{W}\end{aligned}`)}</div>
      <p>A mesma barra de vidro passaria apenas ${f(M.ROD_GLASS, 4)} W. Dobre a área e a taxa dobra; dobre o comprimento e ela cai pela metade.</p>`,
    cam: { target: [ST.cond - 1.3, -0.4, 0], az: 6, el: 8, dist: 34 }, lit: 'rod', look: {}, scene: 'cond',
    fig: "Mesmo calor, aumentos desiguais; calor ao longo de uma barra",
  },
  {
    kicker: '16.8', title: "Entropia e a segunda lei da termodinâmica", sub: "a energia se espalha e continua espalhada",
    body: `
      <p class="lede">Levante a divisória e o gás se espalha pela metade vazia da caixa. Nada o empurra para lá: os átomos simplesmente se movem, e há muito mais maneiras de ${M.ENT.n} átomos estarem espalhados pela caixa toda do que reunidos em uma só metade. A chance de encontrar todos os ${M.ENT.n} de volta na metade esquerda ao mesmo tempo é (½)<sup>${M.ENT.n}</sup>, cerca de ${sci(M.ALL_LEFT, 0)}.</p>
      <p>A <b>entropia</b> mede o quanto a energia de um sistema está espalhada, entre seus átomos e pelo espaço. É uma função de estado: depende apenas do estado do sistema, não de como ele chegou lá. Um sistema deixado por conta própria caminha para o estado de maior entropia, que é o equilíbrio.</p>
      <p>A <b>segunda lei da termodinâmica</b>: a entropia total de um sistema isolado nunca diminui. Em um processo irreversível, como o gás se espalhando, o calor fluindo do quente para o frio ou o atrito, ela aumenta. Só permanece constante em um processo reversível ideal.</p>
      <p>É por isso que o calor flui sozinho do quente para o frio. A energia espalhada pelos dois objetos tem mais entropia que a energia concentrada no objeto quente.</p>
      <p>A entropia de um sistema que <i>não</i> é isolado pode diminuir, desde que a entropia da vizinhança aumente pelo menos o mesmo tanto. A água congelando em um freezer perde entropia; o calor do freezer, liberado na cozinha, aumenta a da cozinha em mais.</p>`,
    cam: { target: [ST.entropy - 1.5, -0.2, 0], az: 10, el: 10, dist: 27 }, lit: 'sbar', look: {}, scene: 'entropy',
    fig: "Um gás se espalha pelo vácuo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`, J = x => `${f(x, 0)} J`;
export const PLATES = {
  gasbox: { text: `Argônio a ${M.KIN.T} K. Cada átomo se move em linha reta até bater em uma parede (ou, em um gás real, em outro átomo) e ricocheteia elasticamente.`, facts: () => [['temperature', K(M.KIN.T)], ['v_rms', `${f(M.V_KIN, 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.KIN.T))} J`]] },
  tracer: { text: "Um átomo, acompanhado. Entre as batidas sua velocidade (azul) é constante; em uma parede a componente perpendicular a ela se inverte e as outras não mudam.", facts: s => { const g = M.KIN_GAS[0], l = M.kinLaps(s.c); return [["movendo-se em x", M.going(g, l) > 0 ? "em direção à parede direita" : "em direção à parede esquerda"], ["batidas na parede direita por volta", `${M.KIN_HITS}`]]; } },
  wall: { text: "Cada batida inverte o momento linear do átomo perpendicular à parede, então a parede ganha 2mvₓ. A força é o momento linear ganho por segundo em todas as batidas; a pressão é essa força por unidade de área.", facts: () => [["empurrão de uma batida frontal", `${sci(M.DP_KIN)} kg·m/s`], ['P', 'F⊥/A']] },
  mbCold: { text: `As velocidades dos átomos de argônio a ${M.MB.T1} K. A altura da curva é quantos átomos têm cada velocidade; a área sob ela é o número de átomos.`, facts: () => [["velocidade mais provável", `${f(M.vPeak(M.MB.T1), 0)} m/s`], ['v_rms', `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  mbHot: { text: "O mesmo gás a uma temperatura que sobe e desce. Mais quente: o pico se move para velocidades maiores e diminui, e a curva se alarga. A área, o número de átomos, não muda.", facts: s => [['T', K(M.mbT(s.c))], ['v_rms', `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.mbT(s.c)))} J`]] },
  vrms: { text: "A velocidade quadrática média: a velocidade de um átomo com a energia cinética média. Ela varia com √T, então quadruplicar a temperatura a dobra.", facts: s => [["v_rms agora", `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ["a 300 K", `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  rigid: { text: `${M.LAW.n.toFixed(3)} mol de gás, ${f(M.LAW_N / 1e23, 2)} × 10²³ átomos, em uma caixa que não pode mudar de tamanho. Aquecê-lo acelera seus átomos, e eles batem nas paredes com mais força e mais vezes.`, facts: s => [['T', `${M.lawT(s.c).toFixed(0)} °C = ${(M.lawT(s.c) + M.K0).toFixed(0)} K`], ['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  pushes: { text: "A força do gás sobre cada parede, a mesma por metro quadrado em todas as direções. A volume constante, ela é proporcional à temperatura absoluta.", facts: s => [['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  ptLine: { text: `Pressão contra temperatura para ${M.LAW.n.toFixed(3)} mol em ${L(M.LAW.V)}, medida entre 0 °C e 100 °C. Uma reta.`, facts: () => [["a 0 °C", `${f(M.lawP(0) / 1000)} kPa`], ["a 100 °C", `${f(M.lawP(100) / 1000)} kPa`]] },
  ptLine2: { text: `Metade do gás na mesma caixa: metade da pressão em cada temperatura. Inclinação diferente, o mesmo zero.`, facts: () => [["a 0 °C", `${f(M.lawP(0, M.LAW.n2) / 1000)} kPa`], ["a 100 °C", `${f(M.lawP(100, M.LAW.n2) / 1000)} kPa`]] },
  zero: { text: "As duas retas, prolongadas, chegam à pressão zero na mesma temperatura, −273 °C. Qualquer gás faz isso. Esse é o zero absoluto, 0 K, o zero da escala kelvin.", facts: () => [["zero absoluto", `−${M.K0} °C = 0 K`]] },
  blockA: { text: `O bloco mais quente. Seus átomos vibram em torno de posições fixas, com mais força que os do bloco B; no contato, passam energia aos átomos de B.`, facts: s => [['temperature', `${f(M.tA(s.c))} °C`]] },
  blockB: { text: "O bloco mais frio, do mesmo metal e da mesma massa que A. Ele ganha exatamente a energia que A perde.", facts: s => [['temperature', `${f(M.tB(s.c))} °C`]] },
  flow: { text: "O fluxo líquido de energia, do mais quente para o mais frio. É maior quando as temperaturas diferem mais e para quando são iguais: equilíbrio térmico.", facts: s => [["A − B", `${f(M.tA(s.c) - M.tB(s.c))} °C`], ["fluxo líquido", M.tA(s.c) - M.tB(s.c) > 0.5 ? "A → B" : "nenhum: equilíbrio"]] },
  tgraph: { text: "As duas temperaturas contra o tempo. Elas se aproximam depressa no começo e depois mais devagar, chegando à mesma temperatura final.", facts: s => [['A', `${f(M.tA(s.c))} °C`], ['B', `${f(M.tB(s.c))} °C`], ['final', `${M.T_EQ} °C`]] },
  cylinder: { text: `${P.n.toFixed(3)} mol de um gás ideal monoatômico. Sua energia interna é apenas a energia cinética de seus átomos, U = (3/2)nRT, então sobe e desce com a temperatura.`, facts: s => [['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))], ['U', J(1.5 * P.n * M.R * M.pistT(s.c))]] },
  piston: { text: `Um êmbolo livre sob um peso. O que quer que o gás faça, o peso mantém sua pressão em ${f(P.P / 1000, 0)} kPa: o processo é isobárico.`, facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))]] },
  heatQ: { text: "Calor entrando no gás enquanto ele se expande de A para B; calor saindo enquanto é comprimido de volta.", facts: s => [["Q a partir de A", J(M.pistQ(M.pistV(s.c)))]] },
  bars: { text: "A primeira lei, a partir do estado A: o calor que entra (Q) mais o trabalho realizado sobre o gás (W) é a variação da sua energia interna (ΔU). Ao se expandir, W é negativo: o gás realiza trabalho levantando o peso.", facts: s => { const v = M.pistV(s.c); return [['Q', J(M.pistQ(v))], ['W', J(M.pistW(v))], ["ΔU = Q + W", J(M.pistDU(v))]]; } },
  pvPath: { text: "O estado do gás, em um gráfico de pressão contra volume. A pressão constante ele se move ao longo de uma linha horizontal, cruzando isotermas mais quentes à medida que se expande.", facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))]] },
  work: { text: "A área sob o caminho: o módulo do trabalho, PΔV. Ao se expandir, o trabalho realizado sobre o gás é negativo.", facts: s => [['W', J(M.pistW(M.pistV(s.c)))]] },
  isobaric: { text: "Pressão constante. O gás se expande e esquenta: o calor que entra é o aumento de U mais o trabalho que o gás realiza.", facts: () => [['W', J(PR.isobaric.W)], ['ΔU', J(PR.isobaric.dU)], ['Q', J(PR.isobaric.Q)]] },
  isothermal: { text: "Temperatura constante, ao longo de uma isoterma PV = constante. U não muda, então o calor que entra é igual ao trabalho que o gás realiza.", facts: () => [['W', J(PR.isothermal.W)], ['ΔU', "0 J"], ['Q', J(PR.isothermal.Q)]] },
  adiabatic: { text: "Sem entrada nem saída de calor. O gás realiza seu trabalho à custa da própria energia interna, então esfria: o caminho cai abaixo da isoterma.", facts: () => [['W', J(PR.adiabatic.W)], ['ΔU', J(PR.adiabatic.dU)], ['Q', "0 J"]] },
  isochoric: { text: "Volume constante: um caminho vertical, sem área, sem trabalho. Todo joule de calor entra ou sai de U.", facts: () => [['W', "0 J"], ["ΔU = Q", J(PR.isochoric.dU)]] },
  pvNow: { text: "O processo em andamento e a área sob o seu caminho: o módulo do trabalho. Ele parte de A e depois volta pelo mesmo caminho, o processo inverso, em que todos os sinais mudam.", facts: s => { const p = M.PROC[M.pvStage(s.c)], u = M.pvU(s.c); return [['process', p.name], ["W até agora", J(M.pvWork(p, u))], ["W no total", J(p.W)]]; } },
  water: { text: `${M.HEAT.m.toFixed(3)} kg de água. Seu calor específico é grande, então o mesmo calor a aquece menos.`, facts: s => [["Q entrando", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'water'))} K`], ['c', `${M.C_SP.water} J/(kg·K)`]] },
  alum: { text: `${M.HEAT.m.toFixed(3)} kg de alumínio. O mesmo calor que aqueceu a água o aquece ${f(M.C_SP.water / M.C_SP.aluminum, 2)} vezes mais.`, facts: s => [["Q entrando", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'aluminum'))} K`], ['c', `${M.C_SP.aluminum} J/(kg·K)`]] },
  hot: { text: `Um reservatório mantido a ${M.ROD.TH} °C: fornece calor sem esfriar.`, facts: () => [['T', `${M.ROD.TH} °C`]] },
  cold: { text: `Um reservatório mantido a ${M.ROD.TC} °C: recebe calor sem esquentar.`, facts: () => [['T', `${M.ROD.TC} °C`]] },
  rod: { text: "O calor se conduz ao longo da barra, de átomo em átomo, da extremidade quente para a fria. Em regime estacionário, a mesma energia passa por cada seção transversal a cada segundo.", facts: () => [["Q/Δt = kAΔT/L", `${f(M.ROD_RATE)} W`], ["k (cobre)", `${M.ROD.k} W/(m·K)`], ["em vidro, em vez disso", `${f(M.ROD_GLASS, 4)} W`]] },
  gradient: { text: "A temperatura ao longo da barra cai em linha reta do quente para o frio. Quanto mais íngreme a queda (ΔT maior, L menor), mais rápido o calor flui.", facts: () => [['ΔT/L', `${f((M.ROD.TH - M.ROD.TC) / M.ROD.L, 0)} K/m`]] },
  expand: { text: `${M.ENT.n} átomos. Sem a divisória, nada os impede de atravessar; eles se espalham pela caixa toda e continuam espalhados.`, facts: s => [["na metade esquerda", `${M.entLeft(s.c)}`], ["na metade direita", `${M.ENT.n - M.entLeft(s.c)}`]] },
  partition: { text: "Levantá-la não realiza trabalho sobre o gás nem acrescenta calor. A expansão acontece sozinha: um processo irreversível.", facts: () => [] },
  sbar: { text: "A entropia do gás aumenta conforme ele se espalha e fica no máximo, o equilíbrio. A caixa é isolada, então ela nunca pode voltar a cair.", facts: s => [['spread', `${(100 * M.entSpread(s.c)).toFixed(0)}%`], ["chance de todos voltarem à esquerda", `${sci(M.ALL_LEFT, 0)}`]] },
};
