// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const C = M.CMP, Bd = M.BEND, I = M.ION;
const neg = x => (x < 0 ? '−' + -x : '' + x);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Cerâmicas, polímeros e compósitos", sub: "além dos metais",
    body: `
      <p class="lede">Uma vara de pescar é de vidro, mas se dobra ao meio sem quebrar. O segredo é um compósito: fibras de vidro (vermelho) em um plástico.</p>
      <p>Os metais são apenas uma das principais classes de materiais. As <b>cerâmicas</b> (óxidos, nitretos, carbetos, vidro) são compostos de metais e não metais, mantidos por ligações iônicas e covalentes: duras, rígidas, resistentes ao calor e frágeis. Os <b>polímeros</b> (plásticos e borrachas) são longas cadeias de átomos de carbono: leves, fáceis de moldar e macios em comparação com os metais. Os <b>compósitos</b> combinam dois materiais para obter propriedades que nenhum dos dois tem sozinho.</p>
      <p>Este capítulo trata de cada um por vez: como os íons se empacotam em um cristal cerâmico e por que as cerâmicas quebram do jeito que quebram; o que é uma cadeia polimérica, como sua estrutura decide se ela funde e como os polímeros se comportam sob carga; e como a rigidez de um compósito de fibras decorre de suas partes.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'fiber', look: {}, scene: 'fibers',
    fig: "Um compósito de fibra de vidro",
  },
  {
    kicker: '6.1', title: "Estruturas cristalinas das cerâmicas", sub: "balanço de cargas e a razão entre raios",
    body: `
      <p class="lede">Um cristal cerâmico é formado por íons: <b>cátions</b> positivos (em geral o metal, e menores) e <b>ânions</b> negativos. Duas coisas decidem como eles se empacotam.</p>
      <p>Primeiro, o cristal precisa ser eletricamente neutro: o NaCl tem um Na<sup>+</sup> para cada Cl<sup>−</sup>, o CaF<sub>2</sub> um Ca<sup>2+</sup> para cada dois F<sup>−</sup>. Segundo, os tamanhos. Um cátion é estável quando toca todos os ânions ao redor, e o número de ânions que podem cercá-lo, seu <b>número de coordenação</b>, depende da razão entre os raios <i>r</i><sub>C</sub>/<i>r</i><sub>A</sub>:</p>
      <table class="data"><tr><th><i>r</i><sub>C</sub>/<i>r</i><sub>A</sub></th><th>coordenação</th><th>geometria</th></tr>
        ${M.CN_RULES.map(([a, b, n, g]) => `<tr><td>${a === 0 ? '< ' + b.toFixed(3) : a.toFixed(3) + '–' + b.toFixed(3)}</td><td>${n}</td><td>${g}</td></tr>`).join('')}</table>
      <p>Para o cloreto de sódio, ${I['Na⁺']}/${I['Cl⁻']} = ${f(M.R_NACL, 3)}: cada Na<sup>+</sup> fica em um octaedro de seis Cl<sup>−</sup>, a estrutura do <b>sal-gema</b> (à esquerda na figura; MgO e FeO a compartilham). O césio é maior: ${I['Cs⁺']}/${I['Cl⁻']} = ${f(M.R_CSCL, 3)}, coordenação 8, e o CsCl adota um arranjo cúbico simples de Cl<sup>−</sup> com o Cs<sup>+</sup> no centro (à direita).</p>
      <p>A densidade decorre da célula. No sal-gema, os íons se tocam ao longo da aresta do cubo, de modo que <i>a</i> = 2(<i>r</i><sub>Na</sub> + <i>r</i><sub>Cl</sub>) = ${f(M.NACL_A, 3)} nm, e cada célula contém quatro unidades de NaCl:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{n'(A_C + A_A)}{V_C N_A} = \frac{4(${M.A_NA} + ${M.A_CL})}{(${f(M.NACL_A, 3)}\times10^{-7}\ \text{cm})^3(6.022\times10^{23})} = ${f(M.NACL_RHO)}\ \text{g/cm}^3`)}</div>
      <p>O valor medido é ${M.NACL_RHO_MEAS} g/cm<sup>3</sup>.</p>`,
    cam: { target: [SC.ionic + 0.4, 0, 0], az: 24, el: 14, dist: 34 }, lit: 'naclcation', look: {}, scene: 'ionic',
    fig: "Sal-gema e cloreto de césio",
  },
  {
    kicker: '6.2', title: "Comportamento mecânico das cerâmicas", sub: "fortes, rígidas e frágeis",
    body: `
      <p class="lede">Na temperatura ambiente, as cerâmicas quase sempre se quebram antes de se deformar plasticamente. Nos cristais iônicos, poucos sistemas de deslizamento funcionam, porque o deslizamento colocaria íons de mesma carga lado a lado.</p>
      <p>Ensaios de tração em cerâmicas são difíceis de fazer (elas quebram nas garras, e qualquer desalinhamento as flexiona), por isso a resistência é medida em <b>flexão</b>. Uma barra de seção retangular repousa sobre dois apoios e é carregada no meio até quebrar. A face inferior é esticada (vermelho), e a trinca começa ali, em um defeito. A <b>resistência à flexão</b> é</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3F_fL}{2bd^2}`)}</div>
      <p><b>Exemplo.</b> Uma barra hipotética de alumina, com <i>b</i> = ${Bd.b} mm de largura e <i>d</i> = ${Bd.d} mm de altura, sobre apoios separados por ${Bd.L} mm, quebra com ${Bd.F} N:</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3(${Bd.F})(${Bd.L})}{2(${Bd.b})(${Bd.d})^2} = ${r0(M.BEND_S)}\ \text{MPa}`)}</div>
      <p>As resistências medidas variam muito, porque cada corpo de prova quebra em seu pior defeito. As cerâmicas são cerca de dez vezes mais resistentes à compressão do que à tração: a compressão fecha as trincas em vez de abri-las.</p>
      <p>Os poros também são defeitos, e reduzem a rigidez. Para a alumina (<i>E</i><sub>0</sub> = ${M.POR.E0} GPa) com uma fração <i>P</i> = ${M.POR.P} de poros, <i>E</i> = <i>E</i><sub>0</sub>(1 − 1.9<i>P</i> + 0.9<i>P</i><sup>2</sup>) = ${r0(M.POR_E)} GPa.</p>`,
    cam: { target: [SC.flex, 0.6, 0], az: 14, el: 12, dist: 30 }, lit: 'tensionface', look: {}, scene: 'flex',
    fig: "Um ensaio de flexão em três pontos",
  },
  {
    kicker: '6.3', title: "Moléculas de polímero", sub: "unidades de repetição e massa molecular",
    body: `
      <p class="lede">Um polímero é uma molécula formada por milhares de pequenas unidades idênticas em uma cadeia. O polietileno, o plástico mais comum, é o etileno, C<sub>2</sub>H<sub>4</sub>, unido ponta a ponta.</p>
      <p>Cada carbono se liga covalentemente a dois carbonos da cadeia e a dois hidrogênios. A menor parte que se repete na cadeia é a <b>unidade de repetição</b> (vermelho), —CH<sub>2</sub>—CH<sub>2</sub>— no polietileno. Troque um hidrogênio por cloro e a cadeia é o poli(cloreto de vinila), PVC; troque os quatro por flúor e ela é o Teflon, PTFE.</p>
      <p>As cadeias de uma amostra não têm todas o mesmo comprimento, então a massa molecular é uma média. A <b>média numérica</b> pondera cada faixa de tamanho pelo número de cadeias nela; a <b>média ponderal</b>, pela massa nela:</p>
      <div class="eq">${tex(String.raw`\bar M_n = \sum x_i M_i,\qquad \bar M_w = \sum w_i M_i`)}</div>
      <p>Para a distribuição de uma amostra em sete faixas, essas médias dão ${r0(M.MN)} e ${r0(M.MWW)} g/mol. O <b>grau de polimerização</b> é o número médio de unidades de repetição em uma cadeia:</p>
      <div class="eq">${tex(String.raw`DP = \frac{\bar M_n}{m}`)}</div>
      <p><b>Exemplo.</b> Um polietileno hipotético com <i>M̄<sub>n</sub></i> = ${M.PE_MN.toLocaleString('en-US')} g/mol. A unidade de repetição é 2(${M.AW.C}) + 4(${M.AW.H}) = ${f(M.MER.polyethylene)} g/mol, então <i>DP</i> = ${r0(M.PE_DP)}. Cadeias mais longas se emaranham mais, o que eleva o ponto de fusão e a resistência.</p>`,
    cam: { target: [SC.chain - 0.4, 0, 0], az: 0, el: 18, dist: 32 }, lit: 'mer', look: {}, scene: 'chain',
    fig: "Uma cadeia de polietileno",
  },
  {
    kicker: '6.4', title: "Estrutura molecular", sub: "termoplásticos e termorrígidos",
    body: `
      <p class="lede">Aquilo a que as cadeias estão ligadas importa tanto quanto aquilo de que são feitas.</p>
      <ul><li>As cadeias <b>lineares</b> estão unidas só ponta a ponta. As vizinhas são mantidas por forças de van der Waals fracas e por ligações de hidrogênio, então podem deslizar (a figura as agita).</li>
        <li>As cadeias <b>ramificadas</b> têm cadeias laterais que as mantêm afastadas, reduzindo a densidade: o polietileno de baixa densidade é ramificado, o de alta densidade é quase linear.</li>
        <li>As cadeias <b>reticuladas</b> estão presas às vizinhas por ligações covalentes (vermelho). A borracha é reticulada com enxofre quando é <b>vulcanizada</b>.</li>
        <li>Os polímeros <b>em rede</b> têm unidades com três ou mais ligações ativas e formam uma só teia 3D, como as resinas epóxi e o fenol-formaldeído.</li></ul>
      <p>Isso separa os polímeros pela resposta ao calor. Os <b>termoplásticos</b> (lineares ou ramificados) amolecem quando aquecidos e endurecem quando resfriados, várias vezes, então podem ser moldados e reciclados. Os <b>termorrígidos</b> (muito reticulados ou em rede) ficam definitivamente fixados ao curar: aquecê-los não os amolece, e calor demais rompe as ligações e os carboniza. Os termorrígidos são em geral mais duros, mais resistentes e mais estáveis em temperatura.</p>`,
    cam: { target: [SC.structures, 0, 0], az: 0, el: 8, dist: 44 }, lit: 'crosslinked', look: {}, scene: 'structures',
    fig: "Lineares, ramificados, reticulados e em rede",
  },
  {
    kicker: '6.5', title: "Cristalinidade, fusão e transição vítrea", sub: "T_g and T_m",
    body: `
      <p class="lede">As cadeias poliméricas podem se alinhar e se dobrar em cristais ordenados, mas uma cadeia longa e emaranhada raramente consegue isso em todos os pontos. A maioria dos polímeros é <b>semicristalina</b>: regiões cristalinas dentro de uma região amorfa.</p>
      <p>Cadeias lineares com grupos laterais pequenos e regulares cristalizam com mais facilidade; cadeias ramificadas, reticuladas ou irregulares, com menos. Mais cristalinidade significa maior densidade, rigidez e resistência.</p>
      <p>Aqueça um polímero e observe seu <b>volume específico</b> (volume por grama). Um cristal funde a uma <b>temperatura de fusão</b> <i>T<sub>m</sub></i>, com um salto. Um polímero amorfo não tem salto; em sua <b>temperatura de transição vítrea</b> <i>T<sub>g</sub></i>, a inclinação muda quando ele passa de um vidro rígido a um sólido borrachoso. Um polímero semicristalino (vermelho) mostra os dois. (As curvas são hipotéticas.)</p>
      <table class="data"><tr><th>polímero</th><th><i>T<sub>g</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TGM.map(([n, g, m]) => `<tr><td>${n}</td><td>${neg(g)}</td><td>${m}</td></tr>`).join('')}</table>
      <p>É por isso que o polietileno é flexível na temperatura ambiente (acima de sua <i>T<sub>g</sub></i>) e o poliestireno é vítreo e frágil (abaixo dela). Cadeias rígidas, grupos laterais volumosos e grupos polares elevam as duas temperaturas.</p>`,
    cam: { target: [SC.polyT, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'semi', look: {}, scene: 'polyT',
    fig: "Volume específico em função da temperatura",
  },
  {
    kicker: '6.6', title: "Comportamento mecânico dos polímeros", sub: "frágil, plástico e elastomérico",
    body: `
      <p class="lede">Os polímeros são ensaiados como os metais, mas suas curvas têm três formas, e todas mudam muito com a temperatura e com a velocidade com que são puxados.</p>
      <ul><li>Os polímeros <b>frágeis</b> (azul) se comportam como cerâmicas: quase lineares até a fratura.</li>
        <li>Os polímeros <b>plásticos</b> (vermelho) escoam e depois formam um pescoço. Em um metal, o pescoço continua estreitando; em um polímero, as cadeias no pescoço se alinham e o reforçam, então o pescoço se espalha ao longo do corpo de prova, e a tensão volta a subir antes da fratura.</li>
        <li>Os <b>elastômeros</b> (preto) são cadeias levemente reticuladas acima de sua <i>T<sub>g</sub></i>. Puxar desenrola as cadeias; as ligações cruzadas as puxam de volta. Eles se esticam várias vezes o seu comprimento e se recuperam.</li></ul>
      <p>Os módulos dos polímeros vão de cerca de 7 MPa a 4 GPa (metais: 48 a 410 GPa) e as resistências à tração de cerca de 10 a 100 MPa. Aquecer um polímero, ou puxá-lo mais devagar, reduz seu módulo e sua resistência e aumenta sua ductilidade. (As três curvas são hipotéticas.)</p>`,
    cam: { target: [SC.pss, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'plastic', look: {}, scene: 'pss',
    fig: "Três tipos de curva tensão–deformação de polímeros",
  },
  {
    kicker: '6.7', title: "Compósitos reforçados com fibras", sub: "a regra das misturas",
    body: `
      <p class="lede">Um <b>compósito</b> é a combinação de dois ou mais materiais: uma <b>matriz</b> contínua e uma <b>fase dispersa</b> dentro dela. O concreto é brita no cimento; a fibra de vidro é feita de fibras de vidro em um polímero.</p>
      <p>Puxe um compósito ao longo de fibras contínuas e alinhadas e as fibras e a matriz se esticam juntas (<b>isodeformação</b>). Cada uma suporta tensão em proporção ao seu módulo, e o módulo do compósito é a média ponderada pelo volume, a <b>regra das misturas</b>:</p>
      <div class="eq">${tex(String.raw`E_{cl} = E_mV_m + E_fV_f`)}</div>
      <p><b>Exemplo.</b> Fibras de vidro (<i>E<sub>f</sub></i> = ${C.Ef} GPa) a ${C.Vf * 100} vol% em poliéster (<i>E<sub>m</sub></i> = ${C.Em} GPa):</p>
      <div class="eq">${tex(String.raw`E_{cl} = (${C.Em})(${C.Vm.toFixed(1)}) + (${C.Ef})(${C.Vf}) = ${f(M.E_CL, 1)}\ \text{GPa},\qquad \frac{F_f}{F_m} = \frac{E_fV_f}{E_mV_m} = ${f(M.LOAD_RATIO, 1)}`)}</div>
      <p>As fibras suportam ${f(M.LOAD_RATIO, 1)} vezes a carga da matriz. Puxado na direção transversal às fibras, ambos suportam a mesma tensão (<b>isotensão</b>) e o módulo é bem menor:</p>
      <div class="eq">${tex(String.raw`E_{ct} = \frac{E_mE_f}{V_mE_f + V_fE_m} = ${f(M.E_CT)}\ \text{GPa}`)}</div>
      <p>As duas retas do gráfico limitam o módulo para qualquer direção de carga. Os compósitos de fibras alinhadas são muito rígidos em um sentido e fracos no outro, por isso as peças são feitas de camadas dispostas em ângulos diferentes.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'upper', look: {}, scene: 'fibers',
    fig: "Módulos longitudinal e transversal",
  },
  {
    kicker: '6.8', title: "Comprimento das fibras e a matriz", sub: "por que as fibras precisam ser longas o bastante",
    body: `
      <p class="lede">A carga chega à fibra pela matriz, por cisalhamento ao longo da superfície da fibra. Perto de cada ponta da fibra, não há comprimento suficiente para acumular a tensão total.</p>
      <p>Uma fibra só atinge sua resistência total se for mais longa que um <b>comprimento crítico</b>:</p>
      <div class="eq">${tex(String.raw`l_c = \frac{\sigma_f^*d}{2\tau_c}`)}</div>
      <p>σ<sub><i>f</i></sub>* é a resistência da fibra, <i>d</i> seu diâmetro e τ<sub><i>c</i></sub> a resistência ao cisalhamento da ligação entre a fibra e a matriz (ou da matriz, se for menor). Para uma fibra de vidro hipotética com σ<sub><i>f</i></sub>* = ${M.LC.sf} MPa e <i>d</i> = ${M.LC.d * 1000} µm em uma matriz com τ<sub><i>c</i></sub> = ${M.LC.tau} MPa,</p>
      <div class="eq">${tex(String.raw`l_c = \frac{(${M.LC.sf})(${M.LC.d})}{2(${M.LC.tau})} = ${f(M.LC_L, 3)}\ \text{mm}`)}</div>
      <p>Fibras bem mais longas que <i>l<sub>c</sub></i> (mais de cerca de 15 vezes) contam como <b>contínuas</b> e suportam quase toda a sua parte; as bem mais curtas mal reforçam. Dentro de um compósito, a matriz também une as fibras, protege suas superfícies de arranhões que iniciariam trincas e impede que uma trinca em uma fibra avance para a seguinte.</p>
      <p>Escolher entre todas essas classes é uma troca: metais pela tenacidade, cerâmicas pela dureza e pelo calor, polímeros pela leveza e facilidade de moldar, e compósitos para obter mais de uma coisa.</p>`,
    cam: { target: [SC.fibers - 5.2, 0, 0], az: 30, el: 18, dist: 20 }, lit: 'matrix', look: {}, scene: 'fibers',
    fig: "A matriz transmite a carga às fibras",
  },
];

export const PLATES = {
  nacl: { text: "Sal-gema: ânions Cl⁻ (papel) em uma rede cúbica de faces centradas, Na⁺ nos interstícios octaédricos entre eles.", facts: () => [['a', `${f(M.NACL_A, 3)} nm`], ["NaCl por célula", '4'], ['ρ', `${f(M.NACL_RHO)} g/cm³`]] },
  naclcation: { text: "Íons de sódio: cada um toca seis íons cloreto, nos vértices de um octaedro.", facts: () => [['r_Na⁺', `${I['Na⁺']} nm`], ['r_C/r_A', f(M.R_NACL, 3)], ['coordination', '6']] },
  cscl: { text: "Cloreto de césio: Cl⁻ nos vértices de um cubo, Cs⁺ em seu centro. Não é CCC: os dois sítios abrigam íons diferentes.", facts: () => [['a', `${f(M.CSCL_A, 3)} nm`]] },
  csclcation: { text: "O íon césio: grande o bastante para tocar oito íons cloreto.", facts: () => [['r_Cs⁺', `${I['Cs⁺']} nm`], ['r_C/r_A', f(M.R_CSCL, 3)], ['coordination', '8']] },
  bar: { text: "Uma barra cerâmica retangular, carregada em flexão em três pontos.", facts: () => [['b', `${Bd.b} mm`], ['d', `${Bd.d} mm`]] },
  supports: { text: "Dois roletes sob a barra, separados por um vão L.", facts: () => [['L', `${Bd.L} mm`]] },
  bendload: { text: "A carga, aplicada para baixo no meio do vão.", facts: () => [["F na fratura", `${Bd.F} N`]] },
  tensionface: { text: "A face inferior, em tração. A tensão é maior aqui, no meio do vão, e a trinca começa em um defeito nesta face.", facts: () => [['σ_fs', `${r0(M.BEND_S)} MPa`]] },
  carbons: { text: "A cadeia principal de carbono, em zigue-zague: o ângulo C–C–C é de cerca de 109°.", facts: () => [['C', `${M.AW.C} g/mol`]] },
  hydrogens: { text: "Dois átomos de hidrogênio em cada carbono.", facts: () => [['H', `${M.AW.H} g/mol`]] },
  mer: { text: "Uma unidade de repetição do polietileno: dois carbonos e quatro hidrogênios.", facts: () => [['m', `${f(M.MER.polyethylene)} g/mol`], ["DP com 100 000 g/mol", r0(M.PE_DP)]] },
  linear: { text: "Cadeias lineares: só forças fracas entre elas.", facts: () => [['examples', "PEAD, PVC, náilon"]] },
  branched: { text: "Cadeias ramificadas: ramos laterais impedem que se empacotem bem juntas.", facts: () => [['example', 'LDPE']] },
  crosslinked: { text: "Cadeias reticuladas: ligações covalentes (vermelho) entre as vizinhas impedem que deslizem.", facts: () => [['example', "borracha vulcanizada"]] },
  network: { text: "Uma rede: cada unidade ligada em três dimensões.", facts: () => [['examples', "resinas epóxi, fenólicas"]] },
  amorphous: { text: "Um polímero amorfo: sem salto de fusão, só uma mudança de inclinação na transição vítrea.", facts: () => [['T_g', `${M.SV.tg} °C`]] },
  semi: { text: "Um polímero semicristalino: uma quebra em T_g e depois um salto gradual em torno de T_m, conforme seus cristais fundem. Hipotético.", facts: s => { const t = M.polyTAt(M.U(s, 'polyT')); return [['T', `${r0(t)} °C`], ['v', `${f(M.vSemi(t), 3)} cm³/g`], ['state', t < M.SV.tg ? 'glassy' : t < M.SV.tm - 15 ? "borrachoso, parcialmente cristalino" : t < M.SV.tm + 15 ? 'melting' : 'liquid']]; } },
  crystalline: { text: "Um polímero totalmente cristalino idealizado: um salto abrupto no ponto de fusão.", facts: () => [['T_m', `${M.SV.tm} °C`]] },
  brittle: { text: "Um polímero frágil: rígido, quase linear, quebra com poucos por cento de deformação. Hipotético.", facts: () => [['fracture', `${M.PSS.brittle.at(-1)[1]} MPa com ${M.PSS.brittle.at(-1)[0] * 100}%`]] },
  plastic: { text: "Um polímero plástico: escoa, forma pescoço, o pescoço se espalha conforme as cadeias se alinham e então ele quebra. Hipotético.", facts: () => [['yield', `${M.PSS.plastic[2][1]} MPa`], ["deformação na fratura", `${M.PSS.plastic.at(-1)[0] * 100}%`]] },
  elastomer: { text: "Um elastômero: macio e elástico, se recupera quando solto. Hipotético.", facts: () => [["deformação na fratura", `${M.PSS.elastomer.at(-1)[0] * 100}%`]] },
  matrix: { text: "A matriz: mantém as fibras no lugar, transmite a carga a elas por cisalhamento e as protege.", facts: () => [['E_m', `${C.Em} GPa`], ['V_m', C.Vm.toFixed(1)]] },
  fiber: { text: "Fibras de vidro contínuas e alinhadas: muito mais rígidas e resistentes que a matriz.", facts: () => [['E_f', `${C.Ef} GPa`], ['V_f', `${C.Vf}`], ["l_c (6.8)", `${f(M.LC_L, 3)} mm`]] },
  fload: { text: "A carga, ao longo das fibras e depois na direção transversal a elas.", facts: s => [['now', M.fiberAt(M.U(s, 'fibers')).trans > 0.5 ? 'transverse' : 'longitudinal']] },
  upper: { text: "Módulo longitudinal: a regra das misturas. Fibras e matriz dividem a deformação.", facts: () => [["E_cl com V_f = 0.4", `${f(M.E_CL, 1)} GPa`], ['F_f/F_m', f(M.LOAD_RATIO, 1)]] },
  lower: { text: "Módulo transversal: fibras e matriz dividem a tensão, e a matriz macia domina.", facts: () => [["E_ct com V_f = 0.4", `${f(M.E_CT)} GPa`]] },
};
