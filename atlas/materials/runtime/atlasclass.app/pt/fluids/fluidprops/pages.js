// Chapter 1, page by page: what a fluid is and the properties that describe one. Text and charts on the left page;
// on the right, the camera, the one lit thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.0 });
const flat = (k, dist, dy = 1.7) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.0 });
const C = M.COUETTE, W20 = M.muWater(20), A20 = M.muAir(20);
const ph = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Propriedades dos fluidos ", sub: "o que faz de um fluido um fluido",
    body: `
      <p class="lede">Empurre de lado o topo de um bloco de gel e ele se inclina até um ângulo e para. Empurre do mesmo modo uma camada de água e ela nunca para: continua se deformando enquanto você empurrar. Essa é a definição. Um <b>fluido</b> é uma substância que se deforma continuamente sob uma tensão de cisalhamento, por menor que seja.</p>
      <p>Líquidos e gases são fluidos. Um líquido mantém seu volume e forma uma superfície livre; um gás se expande para preencher o recipiente. Nenhum dos dois resiste ao cisalhamento ficando parado, e é por isso que um fluido em repouso não tem nenhuma tensão de cisalhamento, apenas pressão.</p>
      <p>A mecânica dos fluidos trata o fluido como um <b>meio contínuo</b>: campos suaves de massa específica, pressão e velocidade definidos em cada ponto, embora o fluido seja feito de moléculas. Um micrômetro cúbico de ar contém cerca de 2.5 × 10<sup>7</sup> moléculas, então as médias são estáveis em qualquer escala que interesse a um engenheiro.</p>
      <p>Este capítulo é a ficha técnica do fluido: quão pesado ele é (massa específica), quão difícil é cisalhá-lo (viscosidade), quão difícil é comprimi-lo (módulo de compressibilidade), como sua superfície puxa (tensão superficial) e quando ele ferve (pressão de vapor).</p>`,
    cam: cam('shear', 3.4, { dy: 0.25, el: 12 }), lit: 'fluid', look: {}, scene: 'shear',
    fig: "O mesmo cisalhamento num sólido e num fluido",
  },
  {
    kicker: '1.1', title: "Massa específica e peso específico", sub: "massa e peso por volume",
    body: `
      <p class="lede">A <b>massa específica</b> de um fluido é sua massa por volume, ρ = <i>m</i>/<i>V</i>. Seu <b>peso específico</b> é seu peso por volume, e sua <b>densidade relativa</b> compara sua massa específica com a da água a 4 °C:</p>
      <div class="eq">${tex(String.raw`\gamma = \rho g \qquad SG = \frac{\rho}{\rho_{\text{water, 4 °C}}}`)}</div>
      ${rows(["20 °C", "ρ (kg/m³)", "γ (N/m³)", 'SG'], M.FLUIDS.map(x => [x.name, big(x.rho, x.rho < 10 ? 3 : 0), big(x.gamma, x.gamma < 100 ? 1 : 0), f(x.SG, x.SG < 0.01 ? 4 : 3)]))}
      <p>Um litro de mercúrio tem massa de ${f(M.fluid('mercury').mass, 2)} kg; um litro de ar, ${f(M.fluid('air').mass * 1000, 2)} g. Os líquidos quase não mudam de massa específica com a pressão, então na maioria dos problemas com líquidos ρ é constante. A massa específica de um gás segue a lei dos gases ideais, ρ = <i>p</i>/(<i>RT</i>), com <i>R</i> = ${M.R_AIR} J/(kg·K) para o ar.</p>
      <p>O peso específico é o número com que a hidrostática trabalha: a pressão sob uma coluna de fluido cresce γ a cada metro de profundidade.</p>`,
    cam: cam('density', 1.3, { dy: 0.12, el: 14 }), lit: 'cubes', look: {}, scene: 'density',
    fig: "Um litro de cada um de seis fluidos",
  },
  {
    kicker: '1.2', title: "Viscosidade", sub: "resistência a ser cisalhado",
    body: `
      <p class="lede">O óleo preenche uma folga de ${f(C.h * 1000, 0)} mm entre uma placa fixa e uma placa puxada a <i>U</i> = ${f(C.U, 1)} m/s. O óleo em contato com cada placa se move com ela (a <b>condição de não deslizamento</b>), e entre elas a velocidade cresce linearmente, <i>u</i> = <i>Uy</i>/<i>h</i>.</p>
      <p>A força necessária é proporcional à taxa com que o óleo é cisalhado, <i>du</i>/<i>dy</i>. A constante é a <b>viscosidade dinâmica</b> μ (Pa·s):</p>
      <div class="eq">${tex(String.raw`\tau = \mu \frac{du}{dy} = \mu \frac{U}{h}`)}</div>
      <p>Para o óleo SAE 30 a 20 °C, μ = ${f(C.mu, 2)} Pa·s, então τ = ${f(C.mu, 2)} × ${f(C.U, 1)} / ${f(C.h, 3)} = ${f(M.couetteTau(), 0)} Pa. Numa placa de ${f(C.A, 1)} m², isso é uma força de ${f(M.couetteF(), 1)} N, e puxar a ${f(C.U, 1)} m/s converte ${f(M.couettePower(), 0)} W em calor no óleo.</p>
      <p>A linha vermelha de corante, desenhada reta através da folga, se inclina e continua se inclinando: o ângulo do óleo cresce a <i>U</i>/<i>h</i> por segundo. A viscosidade define a tensão para uma taxa de deformação, não para uma quantidade dela.</p>`,
    cam: cam('couette', 4.0, { dy: 0.45, el: 12 }), lit: 'profile', look: {}, scene: 'couette',
    fig: "Óleo cisalhado entre duas placas",
  },
  {
    kicker: '1.3', title: "Viscosidade e temperatura", sub: "os líquidos ficam menos viscosos; os gases, mais",
    body: `
      <p class="lede">Aqueça a água de 0 a 100 °C e sua viscosidade cai por um fator de ${f(M.muWater(0) / M.muWater(100), 1)}. Aqueça o ar do mesmo modo e sua viscosidade sobe ${f((M.muAir(100) / M.muAir(0) - 1) * 100, 0)}%. As duas coisas têm causas diferentes.</p>
      <p>Num líquido, as moléculas estão muito próximas e a coesão entre elas resiste ao deslizamento; o calor a afrouxa. Num gás, a resistência vem das moléculas que levam quantidade de movimento de uma camada para a seguinte; o calor as faz mover-se mais rápido e transportar mais.</p>
      ${rows(["T (°C)", "μ da água (Pa·s)", "μ do ar (Pa·s)", "ν da água (m²/s)", "ν do ar (m²/s)"], [0, 20, 60, 100].map(T => [T, sci(M.muWater(T)), sci(M.muAir(T)), sci(M.nuWater(T)), sci(M.nuAir(T))]))}
      <p>A razão μ/ρ aparece com tanta frequência que tem nome próprio, <b>viscosidade cinemática</b> ν (m²/s). O μ do ar é cerca de 55 vezes menor que o da água, mas o ar é cerca de 830 vezes menos denso, então o ν do ar é cerca de 15 vezes <i>maior</i>.</p>
      <p class="hintline">Água pela equação de Vogel e ar pela lei de Sutherland, ambos com erro de cerca de 2% em relação às tabelas.</p>`,
    cam: flat('temp', 6.0), lit: 'muW', look: {}, scene: 'temp',
    fig: "μ em função da temperatura, em relação ao valor a 20 °C",
  },
  {
    kicker: '1.4', title: "Fluidos newtonianos e não newtonianos", sub: "quando a viscosidade não é constante",
    body: `
      <p class="lede">Um <b>fluido newtoniano</b> tem uma única viscosidade: dobre a taxa de cisalhamento e a tensão dobra. Água, ar, gasolina e óleos são newtonianos, e todos os resultados deste livro supõem isso.</p>
      <p>Muitos fluidos do dia a dia não são. Sua <b>viscosidade aparente</b>, τ dividida por <i>du</i>/<i>dy</i> (a inclinação da reta vermelha desde a origem), muda com a taxa:</p>
      <ul>
        <li><b>Pseudoplástico</b> (afina com o cisalhamento): quanto mais rápido é cisalhado, mais fino fica. Tinta, ketchup, sangue.</li>
        <li><b>Dilatante</b> (engrossa com o cisalhamento): quanto mais rápido é cisalhado, mais grosso fica. Amido de milho na água.</li>
        <li><b>Plástico de Bingham</b>: não escoa até que a tensão ultrapasse uma tensão de escoamento τ<sub>y</sub>, e então escoa como um fluido newtoniano. Pasta de dente, maionese.</li>
      </ul>
      <p>Um modelo comum para os dois primeiros é a lei de potência τ = <i>K</i>(<i>du</i>/<i>dy</i>)<sup><i>n</i></sup>: <i>n</i> &lt; 1 afina, <i>n</i> &gt; 1 engrossa, <i>n</i> = 1 é newtoniano com μ = <i>K</i>.</p>
      <p class="hintline">As quatro curvas são hipotéticas, com constantes de valores redondos.</p>`,
    cam: flat('rheo', 6.0), lit: 'nonnewton', look: {}, scene: 'rheo',
    fig: "Tensão de cisalhamento em função da taxa de cisalhamento",
  },
  {
    kicker: '1.5', title: "Compressibilidade", sub: "quão difícil é comprimir",
    body: `
      <p class="lede">Empurre uma coluna de fluido para baixo com uma pressão extra <i>dp</i> e seu volume diminui de <i>dV</i>. O <b>módulo de compressibilidade volumétrica</b> é a pressão necessária por variação relativa de volume:</p>
      <div class="eq">${tex(String.raw`E_v = -\frac{dp}{dV/V}`)}</div>
      <p>O da água é ${f(M.EV_WATER / 1e9, 1)} GPa. Uma atmosfera a mais (${f(M.BULK.dp / 1000, 1)} kPa) a comprime em ${f(M.waterStrain() * 1e6, 0)} partes por milhão. O mesmo empurrão sobre o ar (mantido a temperatura constante) reduz seu volume à metade: para um gás ideal a temperatura constante, <i>E<sub>v</sub></i> = <i>p</i>.</p>
      <p>É por isso que os líquidos são tratados como <b>incompressíveis</b>. Os gases também podem ser, desde que se movam devagar em comparação com o som: abaixo de um número de Mach de cerca de 0.3, sua massa específica varia menos de cerca de 5%.</p>
      <p>O módulo de compressibilidade também determina a velocidade do som, ${tex.inline(String.raw`c = \sqrt{E_v/\rho}`)}: ${f(M.cWater(), 0)} m/s na água. Para um gás ideal ela é ${tex.inline(String.raw`c = \sqrt{kRT}`)}, ${f(M.cAir(20), 0)} m/s no ar a 20 °C (<i>k</i> = ${M.K_AIR}).</p>`,
    cam: cam('bulk', 2.8, { dy: 0.6, el: 10 }), lit: 'acol', look: {}, scene: 'bulk',
    fig: "O mesmo empurrão na água e no ar",
  },
  {
    kicker: '1.6', title: "Tensão superficial", sub: "a tração ao longo da superfície de um líquido",
    body: `
      <p class="lede">As moléculas na superfície de um líquido têm vizinhas só de um lado, então a superfície se comporta como uma película esticada. A tração ao longo dela, por comprimento de borda, é a <b>tensão superficial</b> σ (N/m): ${M.SIGMA_W} N/m para a água em contato com o ar a 20 °C.</p>
      <p>Ela aumenta a pressão dentro de uma gota em Δ<i>p</i> = 2σ/<i>R</i> (${f(M.dropDp(0.001), 0)} Pa numa gota de chuva de 1 mm) e faz a água subir por um tubo de vidro estreito. Equilibre a tração da superfície em torno da borda, 2π<i>R</i>σ cos θ, com o peso da coluna elevada, γπ<i>R</i>²<i>h</i>:</p>
      <div class="eq">${tex(String.raw`h = \frac{2\sigma\cos\theta}{\gamma R}`)}</div>
      ${rows(["raio do tubo", "0.5 mm", "1 mm", "2 mm"], [["a água sobe", ...M.RADII.map(R => `${f(M.rise(R) * 1000, 1)} mm`)]])}
      <p>Reduza o raio à metade e a subida dobra. A água molha o vidro limpo (ângulo de contato θ ≈ 0°). O mercúrio não molha (θ ≈ ${M.THETA_HG}°), então cos θ é negativo e o mercúrio é empurrado ${f(-M.hgRise(0.001) * 1000, 1)} mm <i>para baixo</i> num tubo de 1 mm.</p>
      <p class="hintline">Fora de escala: raios desenhados 60 vezes maiores, alturas 40 vezes maiores.</p>`,
    cam: cam('capillary', 3.2, { dy: 0.9, dx: -0.1, el: 8 }), lit: 'tubes', look: {}, scene: 'capillary',
    fig: "Ascensão capilar em três tubos",
  },
  {
    kicker: '1.7', title: "Pressão de vapor", sub: "ebulição e cavitação",
    body: `
      <p class="lede">As moléculas escapam da superfície de um líquido até que o vapor acima empurre de volta tão forte quanto elas saem. Essa pressão é a <b>pressão de vapor</b> <i>p<sub>v</sub></i>, e ela sobe muito com a temperatura: ${f(M.pVap(20) / 1000, 2)} kPa para a água a 20 °C, ${f(M.pVap(60) / 1000, 1)} kPa a 60 °C, ${f(M.pVap(100) / 1000, 1)} kPa a 100 °C.</p>
      <p>Um líquido <b>ferve</b> quando a pressão sobre ele cai até sua pressão de vapor. Ao nível do mar isso ocorre a 100 °C. A cerca de 1600 m, onde a pressão do ar é de cerca de ${f(M.DENVER / 1000, 0)} kPa, a água ferve a ${f(M.boilAt(M.DENVER), 0)} °C.</p>
      <p>A ebulição não precisa de calor, só de baixa pressão. Num escoamento rápido a pressão pode cair abaixo de <i>p<sub>v</sub></i> (o Capítulo 4 mostra por quê), e bolhas de vapor se formam em água fria e depois colapsam violentamente onde a pressão se recupera. Isso é a <b>cavitação</b>: ela corrói hélices de navios e rotores de bombas, e limita o quão baixa pode ser qualquer pressão num escoamento de líquido.</p>
      <div class="charts">${chart({ x0: 0, x1: 100, y0: 0.5, y1: 120, logy: true, xlabel: "T (°C)", ylabel: "p_v (kPa), escala logarítmica", label: "Pressão de vapor da água em escala logarítmica em função da temperatura: quase uma reta", h: 140,
        series: [{ pts: sample(T => M.pVap(T) / 1000, 0, 100) }], ticksY: [[1, '1'], [10, '10'], [100, '100']], ticksX: [[0, '0'], [50, '50'], [100, '100']] })}</div>
      <p class="hintline">Pela equação de Antoine para a água, com erro de cerca de 0.5% em relação às tabelas de vapor de 1 a 100 °C.</p>`,
    cam: flat('vapor', 6.0), lit: 'pv', look: {}, scene: 'vapor',
    fig: "Pressão de vapor da água em função da temperatura",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  solid: { text: "Um bloco de gel macio colado a duas placas. A tensão de cisalhamento τ o inclina até um ângulo γ = τ/G, em que G é seu módulo de cisalhamento, e ele para aí. Retire o empurrão e ele volta.", facts: () => [["tensão de cisalhamento τ", `${M.SHEAR.tau} Pa`], ["módulo de cisalhamento G", `${M.SHEAR.Gs} Pa`], ['angle', `${f(M.solidAngle() * 180 / Math.PI, 1)}°, mantido`]] },
  fluid: { text: "Uma camada de fluido sob a mesma tensão. A placa continua se movendo, e a linha de corante continua se inclinando: o fluido se deforma a uma taxa, não por uma quantidade. Retire o empurrão e o corante fica onde chegou.", facts: s => { const t = M.shearTime(ph('shear', s)); return [["tempo de cisalhamento", `${f(t, 1)} s`], ["deslocamento do topo", `${f(M.SHEAR.U * t * 100, 0)} cm`], ['angle', `${f(M.fluidAngle(t) * 180 / Math.PI, 0)}°, crescendo`]]; } },
  cubes: { text: "Cada cubo é um litro, com 10 cm de lado. Sua massa em quilogramas é sua massa específica em kg/m³ dividida por 1000; seu peso é γ × 0.001 m³.", facts: () => M.FLUIDS.map(x => [x.name, `${x.mass < 0.01 ? `${f(x.mass * 1000, 2)} g` : `${f(x.mass, 3)} kg`} · ${f(x.mass * M.G, 2)} N`]) },
  plates: { text: "As placas. Cada uma arrasta o óleo, e o óleo a arrasta de volta com τ = μU/h. A força F sobre a placa superior equilibra esse arrasto, então a placa se move com velocidade constante.", facts: () => [['U', `${f(C.U, 1)} m/s`], ["folga h", `${f(C.h * 1000, 0)} mm`], ["τ = μU/h", `${f(M.couetteTau(), 0)} Pa`], ["F = τA", `${f(M.couetteF(), 1)} N`]] },
  profile: { text: "O óleo. Sem deslizamento em nenhuma das placas, então a velocidade vai de 0 embaixo a U em cima, em linha reta. Cada camada é cisalhada à mesma taxa, du/dy = U/h.", facts: () => [["du/dy = U/h", `${f(C.U / C.h, 0)} s⁻¹`], ["μ (SAE 30, 20 °C)", `${C.mu} Pa·s`], ["u no meio da folga", `${f(M.couetteU(C.h / 2), 1)} m/s`]] },
  muW: { text: "A viscosidade da água cai cerca de 2% a cada grau perto da temperatura ambiente, e por um fator de seis do congelamento à ebulição.", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muWater(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muWater(T) / W20, 2)]]; } },
  muA: { text: "A viscosidade do ar aumenta com a temperatura, aproximadamente como a raiz quadrada da temperatura absoluta em temperaturas altas (lei de Sutherland).", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muAir(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muAir(T) / A20, 2)]]; } },
  newton: { text: "Um fluido newtoniano: uma reta que passa pela origem. Sua inclinação é a viscosidade, a mesma em qualquer taxa de cisalhamento.", facts: s => { const r = M.rateAt(ph('rheo', s)); return [['du/dy', `${f(r, 1)} s⁻¹`], ['τ', `${f(M.tauNewton(r), 1)} Pa`], ['μ', `${M.RHEO.newton} Pa·s`]]; } },
  nonnewton: { text: "As curvas não newtonianas. A reta vermelha da origem até o ponto pseudoplástico tem a viscosidade aparente como inclinação; veja-a cair à medida que a taxa aumenta.", facts: s => { const r = Math.max(M.rateAt(ph('rheo', s)), 0.1); return [['du/dy', `${f(r, 1)} s⁻¹`], ["pseudoplástico: τ/(du/dy)", `${f(M.apparent(M.tauThin, r), 2)} Pa·s`], ["dilatante: τ/(du/dy)", `${f(M.apparent(M.tauThick, r), 2)} Pa·s`], ["Tensão de escoamento de Bingham τ_y", `${M.RHEO.bingham.ty} Pa`]]; } },
  wcol: { text: "Um metro de água. A pressão extra o encurta em ΔV/V = Δp/E_v, alguns centésimos de milímetro: pequeno demais para ver.", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["pressão extra", `${f(p / 1000, 1)} kPa`], ['ΔV/V', `${f(M.waterStrain(p) * 1e6, 1)} × 10⁻⁶`], ["mais curto em", `${f(M.waterStrain(p) * 1000, 3)} mm`]]; } },
  acol: { text: "Um metro de ar a 1 atm. Mantida a temperatura constante, pV é constante, então dobrar a pressão reduz o volume à metade.", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["pressão extra", `${f(p / 1000, 1)} kPa`], ["V/V₀ = p₀/p", f(M.airRatio(p), 3)], ["E_v = p", `${f((M.P_ATM + p) / 1000, 0)} kPa`]]; } },
  tubes: { text: "Três tubos de vidro limpos na água. A superfície puxa para cima ao redor da borda com 2πRσ; a coluna para onde seu peso γπR²h iguala essa força, então h ∝ 1/R.", facts: () => M.RADII.map(R => [`R = ${f(R * 1000, 1)} mm`, `${f(M.rise(R) * 1000, 1)} mm`]) },
  hg: { text: `Mercúrio num tubo de vidro de 1 mm. Seu ângulo de contato é de cerca de ${M.THETA_HG}°, então a superfície puxa para baixo e a coluna fica abaixo do nível externo.`, facts: () => [['σ', `${M.SIGMA_HG} N/m`], ['γ', `${big(M.RHO_HG * M.G)} N/m³`], ['h', `${f(M.hgRise(0.001) * 1000, 1)} mm`]] },
  pv: { text: "A curva é onde a água e seu vapor coexistem. Abaixo dela (pressão maior), a água permanece líquida; reduza a pressão até a curva e ela ferve.", facts: s => { const T = M.vapTempAt(ph('vapor', s)); return [['T', `${f(T, 0)} °C`], ['p_v', `${f(M.pVap(T) / 1000, 2)} kPa`], ["ferve a 84 kPa", `${f(M.boilAt(M.DENVER), 1)} °C`]]; } },
};
