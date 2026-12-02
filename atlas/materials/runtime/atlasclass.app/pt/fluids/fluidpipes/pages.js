// Chapter 6, page by page: dimensionless groups, models, and flow in pipes, laminar and turbulent, with the losses
// an engineer designs around. Text on the left page; on the right, the camera, the one lit thing and the readout.
// Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const S = M.SHIP, P = M.POI, T = M.TURB, N = M.MINOR;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Análise dimensional e escoamento em tubos ", sub: "laminar ou turbulento",
    body: `
      <p class="lede">Em 1883, Osborne Reynolds fez a água escoar de um tanque por um tubo de vidro e injetou nele um fino filete de corante. Em baixa velocidade, o filete corria reto pelo tubo como um fio. Mais rápido, ele oscilava. Mais rápido ainda, ele se desfazia e o tubo inteiro se colorava.</p>
      <p>Ele descobriu que o que decide isso não é só a velocidade, mas um único grupo adimensional, hoje chamado de <b>número de Reynolds</b>:</p>
      <div class="eq">${tex(String.raw`\text{Re} = \frac{\rho V D}{\mu} = \frac{VD}{\nu}`)}</div>
      <p>a razão entre as forças de inércia e as viscosas. Num tubo redondo, o escoamento costuma ser</p>
      <ul>
        <li><b>laminar</b> abaixo de Re ≈ ${big(M.DYE.lam)}: camadas lisas deslizando umas sobre as outras;</li>
        <li><b>de transição</b> de ${big(M.DYE.lam)} a ${big(M.DYE.turb)}: surtos de turbulência que vão e vêm;</li>
        <li><b>turbulento</b> acima de Re ≈ ${big(M.DYE.turb)}: vórtices caóticos que misturam tudo.</li>
      </ul>
      <p>Para a água neste tubo de ${f(M.DYE.D * 100, 0)} cm, Re = ${big(M.DYE.lam)} com apenas ${f(M.dyeV(M.DYE.lam) * 100, 1)} cm/s. Quase todos os escoamentos de água e de ar na engenharia são turbulentos.</p>`,
    cam: cam('reynolds', 1.7, { dx: -0.3, dy: 0.9, el: 8, az: -16 }), lit: 'dye', look: {}, scene: 'reynolds',
    fig: "O experimento do corante de Reynolds",
  },
  {
    kicker: '6.1', title: "Análise dimensional", sub: "o teorema Pi de Buckingham",
    body: `
      <p class="lede">A queda de pressão ao longo de um tubo depende de seis coisas: o diâmetro <i>D</i>, o comprimento ℓ, a rugosidade da parede ε, a velocidade média <i>V</i> e ρ e μ do fluido. Mapear Δ<i>p</i> em função das seis por experimentos exigiria milhões de ensaios.</p>
      <p>O <b>teorema Pi de Buckingham</b> reduz isso. Uma equação entre <i>k</i> variáveis construídas com <i>r</i> dimensões básicas pode ser reescrita entre <i>k</i> − <i>r</i> grupos adimensionais. Aqui <i>k</i> = ${M.PI.vars} (Δ<i>p</i> e as seis) e <i>r</i> = ${M.PI.dims} (massa, comprimento, tempo), então ${M.piGroups()} grupos:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta p}{\rho V^2} = \phi\!\left(\frac{\rho V D}{\mu},\ \frac{\ell}{D},\ \frac{\varepsilon}{D}\right)`)}</div>
      ${rows(['variable', 'dimensions'], [["Δp", "M L⁻¹ T⁻²"], ["D, ℓ, ε", 'L'], ['V', "L T⁻¹"], ['ρ', "M L⁻³"], ['μ', "M L⁻¹ T⁻¹"]])}
      <p>Para achar um grupo, escolha <i>r</i> variáveis repetentes (aqui ρ, <i>V</i>, <i>D</i>) e multiplique cada uma das outras variáveis por potências delas até que todas as dimensões se cancelem. Δ<i>p</i> vira Δ<i>p</i>/ρ<i>V</i>², μ vira Re e os comprimentos viram razões. E como Δ<i>p</i> deve crescer em proporção a ℓ num tubo longo, isso se reduz a uma função de dois grupos: o fator de atrito <i>f</i>(Re, ε/<i>D</i>), que o restante do capítulo determina.</p>`,
    cam: cam('pi', 1.45, { dy: 1.1, el: 8, az: -14 }), lit: 'vars', look: {}, scene: 'pi',
    fig: "Um tubo e do que Δp depende",
  },
  {
    kicker: '6.2', title: "Modelos e semelhança", sub: "testando um navio num tanque",
    body: `
      <p class="lede">Os grupos são o que torna possíveis os ensaios com modelos. Se todo grupo Pi do modelo for igual ao do protótipo, seus resultados se ampliam exatamente: <b>semelhança</b>. Isso exige a mesma forma (semelhança geométrica) e os mesmos números adimensionais.</p>
      <p>Para um navio, as ondas que ele produz são o que mais importa, e elas são governadas pelo <b>número de Froude</b>, a razão entre inércia e gravidade:</p>
      <div class="eq">${tex(String.raw`\text{Fr} = \frac{V}{\sqrt{g\ell}}`)}</div>
      <p>Um navio de ${S.L} m a ${S.V} m/s tem Fr = ${f(M.Fr(S.V, S.L), 3)}. Um modelo 1:${S.scale}, de ${f(M.modelL(), 0)} m de comprimento, o iguala a <i>V</i> = ${S.V}/√${S.scale} = ${f(M.modelVFr(), 2)} m/s. Desenhados do mesmo tamanho, os dois produzem o mesmo padrão de ondas: as ondas têm ${f(M.waveL(S.V), 0)} m e ${f(M.waveL(M.modelVFr()), 1)} m de comprimento, na mesma razão, 1:${S.scale}.</p>
      <p>Mas os números de Reynolds não coincidem: ${sci(M.shipRe(), 1)} para o navio, ${sci(M.modelRe(), 1)} para o modelo. Igualar Re na água exigiria o modelo a ${f(M.modelVRe(), 0)} m/s. As duas condições não podem ser atendidas ao mesmo tempo, então os arquitetos navais igualam Fr e corrigem o arrasto de atrito separadamente. A maioria dos ensaios com modelos convive com um compromisso desse tipo.</p>`,
    cam: cam('model', 1.55, { dy: 0.8, el: 22, az: -22 }), lit: 'shipmodel', look: {}, scene: 'model',
    fig: "Um navio e seu modelo, desenhados do mesmo tamanho",
  },
  {
    kicker: '6.3', title: "A região de entrada", sub: "até o escoamento ficar plenamente desenvolvido",
    body: `
      <p class="lede">A água entra num tubo vinda de um tanque com quase a mesma velocidade em toda a seção. Na parede ela precisa parar (não deslizamento), então uma <b>camada limite</b> de fluido freado cresce para dentro a partir da parede. O núcleo acelera para manter <i>Q</i> constante.</p>
      <p>Onde as camadas limites se encontram no meio, o perfil deixa de mudar: o escoamento é <b>plenamente desenvolvido</b>. A distância necessária, o <b>comprimento de entrada</b>, depende de Re:</p>
      <div class="eq">${tex(String.raw`\text{laminar:}\ \ \frac{\ell_e}{D} \approx 0.06\,\text{Re}`)}</div>
      <div class="eq">${tex(String.raw`\text{turbulent:}\ \ \frac{\ell_e}{D} \approx 4.4\,\text{Re}^{1/6}`)}</div>
      ${rows(["Re", 'flow', "ℓ_e / D"], [[1000, 'laminar'], [2000, 'laminar'], [1e4, 'turbulent'], [1e5, 'turbulent'], [1e6, 'turbulent']].map(([r, k]) => [big(r), k, f(k === 'laminar' ? M.entLam(r) : M.entTurb(r), 0)]))}
      <p>Uma entrada laminar pode ter mais de cem diâmetros de comprimento. Uma turbulenta tem de 20 a 45 diâmetros e quase não cresce com Re. Depois dela, num tubo reto, o perfil e o gradiente de pressão permanecem iguais: o caso que as próximas páginas resolvem.</p>`,
    cam: cam('entrance', 1.5, { dx: -0.1, dy: 1.0, el: 6, az: -10 }), lit: 'profiles', look: {}, scene: 'entrance',
    fig: "Escoamento se desenvolvendo a partir da entrada de um tubo",
  },
  {
    kicker: '6.4', title: "Escoamento laminar em tubos", sub: "Hagen–Poiseuille",
    body: `
      <p class="lede">No escoamento laminar plenamente desenvolvido, cada camada desliza com sua própria velocidade constante. Equilibre a pressão sobre um cilindro de fluido com o cisalhamento na sua lateral, e o perfil é uma parábola:</p>
      <div class="eq">${tex(String.raw`u(r) = 2V\left(1 - \frac{r^2}{R^2}\right)`)}</div>
      <p>O centro se move com o dobro da velocidade média. Integrando, obtém-se a vazão, a lei de <b>Hagen–Poiseuille</b>, e com ela o fator de atrito:</p>
      <div class="eq">${tex(String.raw`Q = \frac{\pi D^4\,\Delta p}{128\,\mu\,\ell}`)}</div>
      <div class="eq">${tex(String.raw`f = \frac{64}{\text{Re}}`)}</div>
      <p><i>Q</i> varia com <i>D</i>⁴: reduza o diâmetro de um tubo à metade e, com a mesma queda de pressão, escoa um dezesseis avos da vazão. É por isso que artérias estreitadas importam tanto.</p>
      <p>Óleo SAE 30 a ${P.V} m/s por um tubo de ${f(P.D * 100, 0)} cm e ${P.L} m de comprimento: Re = ${f(M.poiRe(), 1)}, laminar. Então <i>f</i> = 64/Re = ${f(M.poiF(), 3)} e Δ<i>p</i> = 32μℓ<i>V</i>/<i>D</i>² = ${f(M.poiDp() / 1000, 0)} kPa, ou uma perda de carga de ${f(M.poiHL(), 1)} m de óleo.</p>`,
    cam: cam('poiseuille', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'sheet', look: {}, scene: 'poiseuille',
    fig: "Escoamento laminar num tubo",
  },
  {
    kicker: '6.5', title: "Escoamento turbulento em tubos", sub: "a equação de Darcy–Weisbach",
    body: `
      <p class="lede">No escoamento turbulento, os vórtices levam fluido rápido em direção à parede e fluido lento para longe dela. Na média temporal, o perfil é muito mais achatado que uma parábola, com uma queda acentuada numa fina camada junto à parede. Um bom ajuste é a lei de potência 1/7, <i>u</i> ∝ (1 − <i>r</i>/<i>R</i>)<sup>1/7</sup>, cuja velocidade no centro é de apenas ${f(M.uTurb(0), 2)} <i>V</i>.</p>
      <p>O forte gradiente na parede significa cisalhamento alto e perdas altas. Seja qual for o regime, a perda de carga num tubo reto se escreve com o <b>fator de atrito de Darcy</b> <i>f</i>:</p>
      <div class="eq">${tex(String.raw`h_L = f\,\frac{\ell}{D}\,\frac{V^2}{2g}`)}</div>
      <p>Água a ${T.V} m/s num tubo de aço comercial de ${f(T.D * 100, 0)} cm (ε = ${f(T.eps * 1000, 3)} mm): Re = ${big(M.turbRe(), 0)}, ε/<i>D</i> = ${sci(T.eps / T.D, 1)}, e a equação de Colebrook (próxima página) dá <i>f</i> = ${f(M.turbF(), 4)}. Em ${T.L} m,</p>
      <div class="eq">${tex(String.raw`h_L = ${f(M.turbF(), 4)}\cdot\frac{${T.L}}{${T.D}}\cdot\frac{${T.V}^2}{2(9.81)} = ${f(M.turbHL(), 2)}\ \text{m}`)}</div>
      <p>uma queda de pressão de ${f(M.turbDp() / 1000, 1)} kPa. No escoamento turbulento, <i>h<sub>L</sub></i> cresce quase como <i>V</i>²; no laminar, apenas como <i>V</i>.</p>`,
    cam: cam('turbulent', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'tprof', look: {}, scene: 'turbulent',
    fig: "Escoamento turbulento num tubo",
  },
  {
    kicker: '6.6', title: "O diagrama de Moody", sub: "fator de atrito a partir de Re e da rugosidade",
    body: `
      <p class="lede">Para o escoamento turbulento não há fórmula exata para <i>f</i>. O ajuste padrão aos experimentos, de Colebrook (1939), é</p>
      <div class="eq">${tex(String.raw`\frac{1}{\sqrt f} = -2.0\log_{10}\!\left(\frac{\varepsilon/D}{3.7} + \frac{2.51}{\text{Re}\sqrt f}\right)`)}</div>
      <p>Ela tem <i>f</i> nos dois lados, então é resolvida por iteração ou lida no seu gráfico, o <b>diagrama de Moody</b> (1944). A fórmula de Haaland dá <i>f</i> diretamente, com erro de cerca de 2%: para o tubo de aço de 6.5, ela dá ${f(M.haaland(M.turbRe(), T.eps / T.D), 4)} contra ${f(M.turbF(), 4)}.</p>
      <p>O diagrama mostra três coisas. Em Re baixo, a reta laminar <i>f</i> = 64/Re. No escoamento turbulento, toda curva cai com Re, enquanto as saliências da parede ficam enterradas na fina subcamada viscosa. Em Re alto, essa camada se torna mais fina que as saliências, e <i>f</i> se estabiliza num valor constante definido apenas por ε/<i>D</i>: escoamento <b>totalmente rugoso</b>.</p>
      ${rows(['pipe', "ε (mm)"], M.ROUGH.map(([n, e]) => [n, f(e * 1000, 4).replace(/0+$/, '').replace(/\.$/, '')]))}`,
    cam: cam('moody', 1.75, { dx: 0.2, dy: 2.0, el: 2, az: -4 }), lit: 'curves', look: {}, scene: 'moody',
    fig: "O diagrama de Moody",
  },
  {
    kicker: '6.7', title: "Perdas localizadas", sub: "entradas, curvas, válvulas e saídas",
    body: `
      <p class="lede">Toda conexão agita o escoamento e desperdiça um pouco de energia, escrita como um <b>coeficiente de perda</b> <i>K</i> vezes a carga de velocidade:</p>
      <div class="eq">${tex(String.raw`h_L = K\,\frac{V^2}{2g}`)}</div>
      ${rows(['fitting', 'K'], N.K.filter(([n], i) => N.K.findIndex(x => x[0] === n) === i).map(([n, k]) => [n, f(k, 2)]))}
      <p>A saída perde uma carga de velocidade inteira: a energia cinética do jato se dissipa no tanque. Água a ${N.V} m/s (<i>V</i>²/2<i>g</i> = ${f(M.minorVh(), 3)} m) por ${N.L} m de tubo de aço de ${f(N.D * 100, 0)} cm (<i>f</i> = ${f(M.minorF(), 4)}):</p>
      <div class="eq">${tex(String.raw`h_L = \left(f\frac{\ell}{D} + \sum K\right)\frac{V^2}{2g}`)}</div>
      <div class="eq">${tex(String.raw`h_L = (${f(M.minorF() * N.L / N.D, 2)} + ${f(M.minorK(), 2)})(${f(M.minorVh(), 3)}) = ${f(M.minorTotal(), 2)}\ \text{m}`)}</div>
      <p>As conexões custam ${f(M.minorMinor(), 2)} m, ${f(M.minorMinor() / M.minorTotal() * 100, 0)}% do total. As perdas “localizadas” só são pequenas em tubos longos; num trecho curto cheio de conexões, como num edifício, elas podem dominar. Para que a gravidade impulsione ${f(M.minorQ() * 1000, 1)} L/s aqui, a superfície do tanque superior precisa estar ${f(M.minorTotal(), 2)} m acima da do inferior.</p>`,
    cam: cam('minor', 1.7, { dy: 1.2, el: 6, az: -10 }), lit: 'egl6', look: {}, scene: 'minor',
    fig: "Um tubo entre dois tanques",
  },
];

export const PLATES = {
  glass: { text: "O aparelho de Reynolds: água de um tanque em repouso para um tubo de vidro, com a velocidade ajustada por uma válvula a jusante.", facts: () => [['D', `${f(M.DYE.D * 100, 0)} cm`], ["ν (água, 20 °C)", `${sci(M.NU, 3)} m²/s`]] },
  dye: { text: "O filete de corante mostra o regime: um fio reto quando laminar, um fio ondulante na transição, uma nuvem quando turbulento.", facts: s => { const re = M.dyeRe(ph('reynolds', s)); return [["Re", big(re, 0)], ['V', `${f(M.dyeV(re) * 100, 1)} cm/s`], ['regime', M.regime(re)]]; } },
  vars: { text: "Tudo de que a queda de pressão pode depender: D, ℓ e ε do tubo; V do escoamento; ρ e μ do fluido.", facts: () => [["variáveis (com Δp)", `${M.PI.vars}`], ['dimensions', `${M.PI.dims}: M, L, T`], ["grupos Pi", `${M.piGroups()}`]] },
  taps: { text: "Dois piezômetros separados por ℓ: a diferença entre seus níveis de água é a carga perdida entre eles.", facts: () => [['Δp/ρV²', "φ(Re, ℓ/D, ε/D)"], ['h_L', "f (ℓ/D) V²/2g"]] },
  ship: { text: `O navio em tamanho real, desenhado na escala 1:${f(S.L / 2.4, 0)}.`, facts: () => [['length', `${S.L} m`], ['speed', `${S.V} m/s`], ["Fr", f(M.Fr(S.V, S.L), 3)], ["Re", sci(M.shipRe(), 1)]] },
  shipmodel: { text: "O modelo, desenhado na escala 1:2 para coincidir com o desenho do navio. Mesmo Fr, mesmas ondas; sua água também passa √20 vezes mais rápido neste desenho, então um filme dele é desacelerado por √20 para parecer correto.", facts: () => [['length', `${f(M.modelL(), 0)} m`], ["velocidade (Fr igualado)", `${f(M.modelVFr(), 2)} m/s`], ["Re", sci(M.modelRe(), 1)], ["velocidade para Re igual", `${f(M.modelVRe(), 0)} m/s`]] },
  epipe: { text: "Um tubo alimentado por um tanque: o escoamento entra com perfil plano e se desenvolve ao longo do tubo.", facts: () => [["Re", big(M.ENT.Re)], ['ℓ_e', `${M.entLam(M.ENT.Re)} D`]] },
  bl: { text: "Os limites das camadas limites (vermelho): dentro delas, o arrasto da parede freou o escoamento. Elas se encontram no comprimento de entrada.", facts: () => [["ℓ_e/D laminar", "0.06 Re"], ["ℓ_e/D turbulento", "4.4 Re^(1/6)"]] },
  profiles: { text: "Perfis de velocidade ao longo do tubo (esquemático): plano na entrada, depois uma camada lenta crescente junto à parede e, por fim, a parábola.", facts: () => [["na entrada", 'flat'], ["plenamente desenvolvido", "u_max = 2V"]] },
  lpipe: { text: "Óleo SAE 30 num tubo de 2 cm: viscoso o bastante para permanecer laminar.", facts: () => [["Re", f(M.poiRe(), 1)], ['Q', `${f(M.poiQ() * 1e6, 0)} cm³/s`], ["Δp em 10 m", `${f(M.poiDp() / 1000, 0)} kPa`]] },
  lprof: { text: "A parábola: zero na parede, o dobro da média no centro.", facts: s => { const Vm = M.poiVAt(ph('poiseuille', s)); return [['V', `${f(Vm, 2)} m/s`], ['u_max', `${f(2 * Vm, 2)} m/s`]]; } },
  sheet: { text: "Uma lâmina plana de corante, carregada pelo perfil parabólico: o centro dispara à frente, a borda fica parada.", facts: () => [["f = 64/Re", f(M.poiF(), 3)], ['h_L', `${f(M.poiHL(), 1)} m de óleo`]] },
  tpipe: { text: "Água a 2 m/s num tubo de aço comercial de 10 cm: claramente turbulento.", facts: () => [["Re", big(M.turbRe(), 0)], ['ε/D', sci(T.eps / T.D, 1)], ['f', f(M.turbF(), 4)]] },
  tprof: { text: "O perfil turbulento médio no tempo (azul), mais achatado que a parábola laminar (cinza) com a mesma velocidade média.", facts: () => [["u_max / V (lei 1/7)", f(M.uTurb(0), 3)], ["u_max / V (laminar)", '2']] },
  ghost: { text: "A parábola laminar com a mesma velocidade média, para comparação.", facts: () => [["u_max / V", '2']] },
  tdye: { text: "Uma lâmina de corante em escoamento turbulento: levada quase plana, com as bordas esfarrapadas por vórtices que a misturam por todo o tubo.", facts: () => [["h_L em 100 m", `${f(M.turbHL(), 2)} m`], ["Δp", `${f(M.turbDp() / 1000, 1)} kPa`]] },
  curves: { text: "f em função de Re (escala logarítmica) para tubos lisos e para ε/D de 0.0001 a 0.05, segundo Colebrook; a reta laminar à esquerda.", facts: () => [["liso, Re = 10⁵", f(M.colebrook(1e5, 0), 4)], ["ε/D = 0.001, Re = 10⁶", f(M.colebrook(1e6, 1e-3), 4)], ["ε/D = 0.05, totalmente rugoso", f(M.colebrook(1e8, 0.05), 4)]] },
  point: { text: "Um tubo com ε/D = 0.001: laminar no início, depois turbulento, com f caindo até o escoamento ficar totalmente rugoso.", facts: s => { const re = M.moodyRe(ph('moody', s)); return [["Re", sci(re, 2)], ['f', f(M.colebrook(re, 1e-3), 4)]]; } },
  tanks: { text: "A diferença entre as superfícies é a carga total perdida entre elas.", facts: () => [["Δz ", `${f(M.minorTotal(), 2)} m`], ['Q', `${f(M.minorQ() * 1000, 1)} L/s`]] },
  fittings: { text: "Uma entrada de aresta viva (K = 0.5), duas curvas (0.3 cada), uma válvula gaveta aberta (0.15) e a saída (1.0).", facts: () => [['ΣK', f(M.minorK(), 2)], ['V²/2g', `${f(M.minorVh(), 3)} m`], ["perdas localizadas", `${f(M.minorMinor(), 2)} m`]] },
  egl6: { text: "A EGL desce em degraus a cada conexão e em declive ao longo do tubo pelo atrito (desenhada na escala 0.6).", facts: () => [['friction', `${f(M.minorMajor(), 2)} m`], ['fittings', `${f(M.minorMinor(), 2)} m`], ['total', `${f(M.minorTotal(), 2)} m`]] },
};
