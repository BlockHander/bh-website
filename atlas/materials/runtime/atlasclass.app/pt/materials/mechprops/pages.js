// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const E1 = M.EX1, E2 = M.EX2, S = M.ST, D = M.DES, H = M.HB;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Propriedades mecânicas", sub: "tensão, deformação e o ensaio de tração",
    body: `
      <p class="lede">Qual a rigidez de um material, quanta carga ele aguenta antes de dobrar de vez, quanta antes de quebrar e quanto ele se alonga no caminho? Um ensaio responde às quatro perguntas.</p>
      <p>Num <b>ensaio de tração</b>, uma barra redonda é presa nas duas pontas e puxada a uma taxa constante enquanto a máquina registra a força e o alongamento. A figura executa um: a barra se alonga de modo uniforme, depois se estreita num ponto, uma <b>estricção</b>, e rompe ali. Ao lado, o registro é traçado como uma <b>curva tensão–deformação</b> (vermelho).</p>
      <p>Este capítulo define tensão e deformação e depois lê a curva: a reta elástica e seu módulo, o estreitamento lateral do coeficiente de Poisson, o limite de escoamento e o limite de resistência à tração, a ductilidade, a resiliência e a tenacidade, a tensão real, a dureza e, por fim, como os projetistas transformam resultados de ensaio dispersos numa tensão de trabalho segura.</p>`,
    cam: { target: [SC.tensile + 1, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'sscurve', look: {}, scene: 'tensile',
    fig: "Um ensaio de tração",
  },
  {
    kicker: '3.1', title: "Tensão e deformação", sub: "carga por área, alongamento por comprimento",
    body: `
      <p class="lede">Uma barra grossa suporta mais que uma fina, e uma barra longa se alonga mais que uma curta sob a mesma carga. Eliminar o tamanho dá propriedades do próprio material.</p>
      <p>A <b>tensão de engenharia</b> é a força dividida pela seção transversal original, e a <b>deformação de engenharia</b> é a variação de comprimento dividida pelo comprimento original:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A_0},\qquad \varepsilon = \frac{l_i - l_0}{l_0} = \frac{\Delta l}{l_0}`)}</div>
      <p>A tensão é dada em pascals; 1 MPa = 10<sup>6</sup> N/m<sup>2</sup> = 1 N/mm<sup>2</sup>. A deformação não tem unidades; muitas vezes é dada em porcentagem.</p>
      <p>A figura mostra três maneiras de carregar um cubo. A <b>tração</b> o alonga; a <b>compressão</b> é o mesmo com a força invertida, uma tensão negativa. No <b>cisalhamento</b> (vermelho), as forças são paralelas às faces: a <b>tensão de cisalhamento</b> é τ = <i>F</i>/<i>A</i><sub>0</sub> sobre a face em que elas atuam, e a <b>deformação de cisalhamento</b> é γ = tan θ, a tangente do ângulo em que o cubo se inclina. Torcer um eixo (<b>torção</b>) também é cisalhamento.</p>`,
    cam: { target: [SC.loads, 0.4, 0], az: 8, el: 12, dist: 30 }, lit: 'shear', look: {}, scene: 'loads',
    fig: "Tração, compressão e cisalhamento",
  },
  {
    kicker: '3.2', title: "Deformação elástica", sub: "a lei de Hooke e o módulo",
    body: `
      <p class="lede">Para pequenas deformações, a maioria dos metais obedece à <b>lei de Hooke</b>: tensão proporcional à deformação, e a barra volta por completo ao descarregar.</p>
      <div class="eq">${tex(String.raw`\sigma = E\varepsilon`)}</div>
      <p><i>E</i> é o <b>módulo de elasticidade</b>, ou módulo de Young: a inclinação da reta elástica, a rigidez do material. Ele vem das ligações: quanto mais íngreme a curva força–separação em <i>r</i><sub>0</sub> (Capítulo 1), maior o <i>E</i>.</p>
      <table class="data"><tr><th>metal</th><th><i>E</i> (GPa)</th><th><i>G</i> (GPa)</th><th>ν</th></tr>
        ${M.MODULI.map(([n, e, g, nu]) => `<tr><td>${n}</td><td>${e}</td><td>${g}</td><td>${nu.toFixed(2)}</td></tr>`).join('')}</table>
      <p>A figura carrega barras de aço, cobre e alumínio com os mesmos ${M.ELAST.sigma} MPa: o alumínio, com um terço do módulo do aço, se alonga três vezes mais.</p>
      <p><b>Exemplo.</b> Uma barra de cobre de ${E1.L0} mm de comprimento é puxada até ${E1.sigma} MPa, dentro do seu regime elástico. Seu alongamento:</p>
      <div class="eq">${tex(String.raw`\Delta l = \frac{\sigma l_0}{E} = \frac{(${E1.sigma}\ \text{MPa})(${E1.L0}\ \text{mm})}{${E1.E}\times10^{3}\ \text{MPa}} = ${f(M.EX1_DL)}\ \text{mm}`)}</div>`,
    cam: { target: [SC.elastic + 1.5, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'e_aluminum', look: {}, scene: 'elastic',
    fig: "Três módulos sob uma mesma tensão",
  },
  {
    kicker: '3.3', title: "Coeficiente de Poisson", sub: "puxada, fica mais longa e mais fina",
    body: `
      <p class="lede">Alongue uma barra e ela se estreita. A razão entre a deformação lateral e a deformação longitudinal é o <b>coeficiente de Poisson</b>:</p>
      <div class="eq">${tex(String.raw`\nu = -\frac{\varepsilon_x}{\varepsilon_z}`)}</div>
      <p>O sinal de menos torna ν positivo: ε<sub><i>x</i></sub> é negativa na tração. A maioria dos metais tem ν entre cerca de 0.25 e 0.35. Para um material isotrópico, o módulo de cisalhamento sai de <i>E</i> e ν:</p>
      <div class="eq">${tex(String.raw`G = \frac{E}{2(1+\nu)}`)}</div>
      <p><b>Exemplo.</b> Um cilindro de latão de ${E2.d0} mm de diâmetro é puxado ao longo do eixo até o diâmetro diminuir ${f(-E2.dd * 1000, 1)} µm. Latão: ν = ${E2.nu}, <i>E</i> = ${E2.E} GPa. Que força?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\varepsilon_x &= \frac{${sciT(E2.dd, 2)}}{${E2.d0}} = ${sciT(E2.ex, 2)}\\ \varepsilon_z &= -\frac{\varepsilon_x}{\nu} = ${sciT(E2.ez, 3)}\\ \sigma &= E\varepsilon_z = (${E2.E}\times10^{3})(${sciT(E2.ez, 3)}) = ${f(E2.sigma, 1)}\ \text{MPa}\\ F &= \sigma\,\frac{\pi d_0^2}{4} = ${f(E2.F, 0)}\ \text{N}\end{aligned}`)}</div>
      <p>A figura desenha as deformações 200 vezes maiores que o real; em escala verdadeira a variação é invisível.</p>`,
    cam: { target: [SC.poisson, 0, 0], az: 16, el: 12, dist: 24 }, lit: 'lateral', look: {}, scene: 'poisson',
    fig: "Alongamento e estreitamento",
  },
  {
    kicker: '3.4', title: "Deformação plástica", sub: "limite de escoamento e limite de resistência à tração",
    body: `
      <p class="lede">Passado um ponto, a barra não volta mais. Essa deformação permanente, <b>plástica</b>, é o deslizamento de átomos para novos vizinhos, conduzido pelas discordâncias (Capítulo 2).</p>
      <p>A passagem do regime elástico para o plástico é gradual na maioria dos metais, então o <b>limite de escoamento</b> σ<sub><i>y</i></sub> é definido por convenção: trace uma reta de inclinação <i>E</i> partindo de ε = 0.002 (o <b>deslocamento de 0.2%</b>, em azul no detalhe à direita, que amplia o primeiro 1% de deformação) e veja onde ela cruza a curva. Para este aço hipotético, σ<sub><i>y</i></sub> = ${f(M.SY, 0)} MPa.</p>
      <p>À medida que a deformação plástica cresce, o metal fica mais resistente (<b>encruamento</b>, Capítulo 4), e a tensão continua subindo até um máximo, o <b>limite de resistência à tração</b>: aqui TS = ${f(M.SU, 0)} MPa em ε = ${f(M.EU)}. Ali a barra começa a formar a estricção. Todo o alongamento seguinte se concentra nela, a carga que ela suporta cai, e a barra rompe em ε = ${f(S.ef)}.</p>
      <p>O projeto usa o limite de escoamento: uma peça que escoa já falhou na sua função. O limite de resistência à tração é o máximo que uma estrutura suporta antes de começar a se desfazer.</p>`,
    cam: { target: [SC.curve + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'yield', look: {}, scene: 'curve',
    fig: "Lendo a curva tensão–deformação",
  },
  {
    kicker: '3.5', title: "Ductilidade, resiliência e tenacidade", sub: "até onde, e quanta energia",
    body: `
      <p class="lede">A <b>ductilidade</b> é quanta deformação plástica um material aguenta antes de romper. Ela é dada de duas maneiras:</p>
      <div class="eq">${tex(String.raw`\%\text{EL} = \frac{l_f - l_0}{l_0}\times100,\qquad \%\text{RA} = \frac{A_0 - A_f}{A_0}\times100`)}</div>
      <p>Para este aço, %EL = ${f(M.PCT_EL, 0)}% (a deformação plástica na fratura). Um corpo de prova de ${M.RA.d0} mm de diâmetro que rompe com uma estricção de ${f(M.RA.df, 1)} mm tem %RA = ${f(M.PCT_RA, 0)}%. Um material com menos de cerca de 5% de alongamento é chamado de <b>frágil</b>.</p>
      <p>A <b>resiliência</b> (vermelho, no detalhe) é a energia que um material absorve elasticamente e devolve ao descarregar, a área sob a parte elástica:</p>
      <div class="eq">${tex(String.raw`U_r = \frac{\sigma_y^2}{2E} = \frac{(${f(M.SY, 0)})^2}{2(${S.E / 1000}\times10^{3})} = ${f(M.RESIL, 3)}\ \text{MJ/m}^3`)}</div>
      <p>A <b>tenacidade</b> (azul) é a energia até a fratura, a área inteira sob a curva: ${f(M.TOUGH, 0)} MJ/m<sup>3</sup> para este aço. A cerâmica hipotética ao lado é quase tão resistente, mas rompe com quase nenhuma área sob a sua reta: ${f(M.BRITTLE_TOUGH, 2)} MJ/m<sup>3</sup>. Materiais tenazes precisam de resistência e de ductilidade.</p>`,
    cam: { target: [SC.areas + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'tough', look: {}, scene: 'areas',
    fig: "Resiliência e tenacidade como áreas",
  },
  {
    kicker: '3.6', title: "Tensão e deformação reais", sub: "a carga sobre a área que realmente existe",
    body: `
      <p class="lede">A tensão de engenharia divide pela área original. Depois da estricção, a área real é bem menor, então a curva descendente não significa que o metal esteja ficando mais fraco: é a estricção suportando a carga com cada vez menos metal.</p>
      <p>A <b>tensão real</b> usa a área instantânea <i>A<sub>i</sub></i>; a <b>deformação real</b> soma cada pequeno alongamento sobre o comprimento atual. Antes da estricção, com o volume conservado,</p>
      <div class="eq">${tex(String.raw`\sigma_T = \frac{F}{A_i} = \sigma(1+\varepsilon),\qquad \varepsilon_T = \ln\frac{l_i}{l_0} = \ln(1+\varepsilon)`)}</div>
      <p>A curva real (vermelho) continua subindo até a fratura. Na região plástica até a estricção, ela costuma ser ajustada pela <b>equação de Hollomon</b>,</p>
      <div class="eq">${tex(String.raw`\sigma_T = K\varepsilon_T^{\,n}`)}</div>
      <p>onde <i>n</i> é o <b>expoente de encruamento</b>. Este aço tem <i>K</i> = ${S.K} MPa e <i>n</i> = ${S.n}. A estricção começa onde ε<sub><i>T</i></sub> = <i>n</i>: no limite de resistência à tração, a tensão real é ${f(M.SUT, 0)} MPa, contra ${f(M.SU, 0)} MPa de engenharia.</p>`,
    cam: { target: [SC.true, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'truecurve', look: {}, scene: 'true',
    fig: "Tensão real e tensão de engenharia",
  },
  {
    kicker: '3.7', title: "Dureza", sub: "resistência a uma pequena marca",
    body: `
      <p class="lede">A <b>dureza</b> mede a resistência à deformação plástica localizada. Um penetrador duro é pressionado contra a superfície sob uma carga definida e mede-se o tamanho ou a profundidade da marca: quanto menor a marca, mais duro o material. O ensaio é rápido, barato e quase não destrutivo.</p>
      <p>No ensaio <b>Brinell</b>, uma esfera de ${H.D} mm é pressionada, em geral sob ${H.P} kg para aços, e mede-se o diâmetro <i>d</i> da marca:</p>
      <div class="eq">${tex(String.raw`\text{HB} = \frac{2P}{\pi D\left(D - \sqrt{D^2 - d^2}\right)}`)}</div>
      <p>com <i>P</i> em quilogramas e <i>D</i>, <i>d</i> em milímetros. Uma marca de ${f(H.d, 1)} mm dá HB = ${f(M.HB_VAL, 0)}.</p>
      <p>Os ensaios <b>Rockwell</b> leem a profundidade a partir de uma carga menor e uma maior em várias escalas (HRB, HRC); os ensaios de microdureza <b>Vickers</b> e <b>Knoop</b> usam uma pirâmide de diamante e cargas pequenas, para camadas finas ou grãos isolados.</p>
      <p>A dureza acompanha a resistência. Para a maioria dos aços, TS (MPa) ≈ ${M.TS_HB} × HB, então este aço teria um limite de resistência à tração perto de ${f(M.TS_HB * M.HB_VAL, 0)} MPa.</p>`,
    cam: { target: [SC.hardness, 1, 0], az: 18, el: 22, dist: 34 }, lit: 'dent', look: {}, scene: 'hardness',
    fig: "Um ensaio de dureza Brinell",
  },
  {
    kicker: '3.8', title: "Variabilidade e projeto", sub: "de ensaios dispersos a uma tensão de trabalho segura",
    body: `
      <p class="lede">Vinte ensaios de tração de um mesmo aço não dão um só número. Os corpos de prova diferem em detalhes mínimos, e as montagens de ensaio também. A figura mostra vinte resultados hipotéticos: média de ${f(M.TEST_MEAN, 0)} MPa, desvio padrão de ${f(M.TEST_SD, 0)} MPa.</p>
      <p>O projeto precisa prever essa dispersão, cargas maiores que o esperado e as consequências de uma falha. Faz isso com um <b>coeficiente de segurança</b> <i>N</i>, dividindo o limite de escoamento para obter uma <b>tensão de trabalho</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_w = \frac{\sigma_y}{N}`)}</div>
      <p><i>N</i> costuma ficar entre 1.2 e 4: menor quando cargas e materiais são bem conhecidos e o peso importa, maior quando uma falha seria cara ou perigosa.</p>
      <p><b>Exemplo.</b> Uma barra de aço com σ<sub><i>y</i></sub> = ${D.sy} MPa precisa suportar ${(D.F / 1000).toFixed(0)} kN de tração com <i>N</i> = ${D.N}. Seu diâmetro mínimo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_w &= \frac{${D.sy}}{${D.N}} = ${D.sw}\ \text{MPa}\\ d &= 2\sqrt{\frac{F}{\pi\sigma_w}} = 2\sqrt{\frac{${D.F}\ \text{N}}{\pi(${D.sw}\ \text{N/mm}^2)}} = ${f(D.d, 1)}\ \text{mm}\end{aligned}`)}</div>`,
    cam: { target: [SC.design, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'working', look: {}, scene: 'design',
    fig: "Dispersão dos ensaios e a tensão de trabalho",
  },
];

const r0 = x => x.toFixed(0);
export const PLATES = {
  specimen: { text: "Um corpo de prova de tração redondo: uma região útil estreita entre duas extremidades grossas presas nas garras. O volume permanece o mesmo enquanto ele se alonga, então ele se estreita.", facts: s => { const e = M.tensE(M.U(s, 'tensile')); return [['strain', f(e, 3)], ['necking', e > M.EU ? 'yes' : "ainda não"]]; } },
  pull: { text: "A força, puxando as duas garras em sentidos opostos a uma taxa constante.", facts: s => { const u = M.U(s, 'tensile'), e = M.tensE(u); return [['σ', M.broken(u) ? 'broken' : `${r0(M.sigmaEng(e))} MPa`]]; } },
  sscurve: { text: "O registro do ensaio: tensão de engenharia contra deformação de engenharia, traçada enquanto a barra se alonga.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ['TS', `${r0(M.SU)} MPa`], ["deformação na fratura", f(S.ef)]] },
  tension: { text: "Tração: forças puxando ao longo do eixo. O cubo se alonga e, mantendo o volume, se estreita.", facts: () => [['σ', "F/A₀ > 0"]] },
  compression: { text: "Compressão: forças empurrando ao longo do eixo. Tensão e deformação são negativas.", facts: () => [['σ', "F/A₀ < 0"]] },
  shear: { text: "Cisalhamento: forças iguais e opostas nas faces de cima e de baixo. O cubo se inclina por um ângulo θ.", facts: () => [['τ', 'F/A₀'], ['γ', "tg θ"]] },
  ...Object.fromEntries(M.ELAST.metals.map(n => [`e_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)} sob ${M.ELAST.sigma} MPa. A deformação é a tensão dividida pelo módulo.`, facts: () => [['E', `${M.mod(n)[1]} GPa`], ['ε', `${(M.elastStrain(n) * 1000).toFixed(2)} × 10⁻³`], ["alongamento de 1 m", `${(M.elastStrain(n) * 1000).toFixed(2)} mm`]] }])),
  cylinder: { text: "O cilindro de latão do exemplo. O fantasma é a forma original.", facts: () => [['ν', `${E2.nu}`], ['E', `${E2.E} GPa`]] },
  axial: { text: "A deformação longitudinal, ao longo da tração.", facts: () => [['ε_z', `${(E2.ez * 1e4).toFixed(2)} × 10⁻⁴`]] },
  lateral: { text: "A deformação lateral: o diâmetro diminui ν vezes a deformação axial.", facts: () => [['ε_x', `${(E2.ex * 1e4).toFixed(2)} × 10⁻⁴`]] },
  fullcurve: { text: "A curva tensão–deformação de engenharia de um aço de baixo carbono recozido hipotético: elástica, depois plástica com encruamento, depois estricção até a fratura.", facts: () => [['E', `${S.E / 1000} GPa`], ["K, n", `${S.K} MPa, ${S.n}`]] },
  yield: { text: "A construção do deslocamento de 0.2%, no primeiro 1% de deformação: uma reta de inclinação E a partir de ε = 0.002 corta a curva no limite de escoamento.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ["em ε", f(M.EY, 4)]] },
  uts: { text: "O limite de resistência à tração: a maior tensão de engenharia. A estricção começa aqui.", facts: () => [['TS', `${r0(M.SU)} MPa`], ["em ε", f(M.EU, 3)]] },
  fracture: { text: "A barra rompe na estricção.", facts: () => [['ε_f', f(S.ef)], ['%EL', `${r0(M.PCT_EL)}%`]] },
  tough: { text: "Tenacidade: energia absorvida por volume até a fratura, a área inteira sob a curva.", facts: () => [['toughness', `${r0(M.TOUGH)} MJ/m³`]] },
  resil: { text: "Resiliência: energia armazenada elasticamente por volume, recuperada ao descarregar.", facts: () => [['U_r', `${f(M.RESIL, 3)} MJ/m³`]] },
  brittle: { text: "Uma cerâmica frágil hipotética: resistente, rígida e elástica até a fratura.", facts: () => [['E', `${M.BRITTLE.E / 1000} GPa`], ['strength', `${M.BRITTLE.sf} MPa`], ['toughness', `${f(M.BRITTLE_TOUGH, 2)} MJ/m³`]] },
  eng: { text: "Tensão de engenharia, F/A₀: cai depois do limite de resistência à tração porque a estricção suporta a carga com menos área.", facts: () => [['max', `${r0(M.SU)} MPa`]] },
  truecurve: { text: "Tensão real, F/Aᵢ, contra deformação real: sobe o tempo todo. Depois da estricção, é desenhada como a lei de Hollomon prolongada.", facts: () => [['K', `${S.K} MPa`], ['n', `${S.n}`], ["σ_T na estricção", `${r0(M.SUT)} MPa`]] },
  block: { text: "O corpo de prova: sua superfície precisa ser plana e lisa para a marca poder ser medida.", facts: () => [] },
  indenter: { text: "Uma esfera de aço temperado ou de carboneto de tungstênio, pressionada sob carga fixa por um tempo definido.", facts: () => [['D', `${H.D} mm`], ['P', `${H.P} kg`]] },
  dent: { text: "A marca deixada, medida de lado a lado com um microscópio.", facts: () => [['d', `${H.d} mm`], ['HB', r0(M.HB_VAL)]] },
  tests: { text: "Vinte ensaios de limite de escoamento de um mesmo aço (resultados hipotéticos), empilhados em faixas de 10 MPa.", facts: () => [['mean', `${r0(M.TEST_MEAN)} MPa`], ["desv. padrão", `${r0(M.TEST_SD)} MPa`]] },
  mean: { text: "O limite de escoamento que o projeto usa.", facts: () => [['σ_y', `${D.sy} MPa`]] },
  rod: { text: "A barra a ser dimensionada.", facts: () => [['F', `${D.F / 1000} kN`], ['d', `${f(D.d, 1)} mm`]] },
  working: { text: "A tensão de trabalho: o limite de escoamento dividido pelo coeficiente de segurança.", facts: () => [['N', `${D.N}`], ['σ_w', `${D.sw} MPa`]] },
};
