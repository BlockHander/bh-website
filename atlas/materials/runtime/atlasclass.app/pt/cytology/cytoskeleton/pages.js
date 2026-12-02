// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "O citoesqueleto", sub: "filamentos, instabilidade dinâmica e motores",
    body: `
      <p class="lede">Uma célula tem um esqueleto, mas não um esqueleto fixo. Três tipos de filamentos proteicos são montados e desmontados continuamente, o que permite à célula manter sua forma, mudá-la, rastejar, dividir-se e transportar coisas de um lugar a outro.</p>
      <p>Dois deles, os filamentos de actina e os microtúbulos, são polares e dinâmicos, e proteínas motoras caminham sobre eles. O terceiro, os filamentos intermediários, são cordas que suportam tensão. Este capítulo monta cada um a partir de suas subunidades e depois coloca os motores sobre eles.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -18, el: 10, dist: 26 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "Três filamentos, em escala",
  },
  {
    kicker: '5.1', title: "Três filamentos", sub: "actina, filamentos intermediários, microtúbulos",
    body: `
      <p class="lede">Cada filamento é um polímero de um tipo de subunidade proteica, mantido por muitas ligações fracas, de modo que subunidades podem ser acrescentadas e perdidas nas pontas sem que o filamento se quebre no meio.</p>
      <table class="data">
        <tr><th>filamento</th><th>largura</th><th>subunidade</th><th>polar</th><th>motores</th></tr>
        ${M.FILAMENTS.map(x => `<tr><td>${x.name}</td><td>${x.d} nm</td><td>${x.sub}</td><td>${x.polar}</td><td>${x.motor}</td></tr>`).join('')}
      </table>
      <p>Os <b>filamentos de actina</b> são duas fitas de actina globular enroladas uma na outra, com ${M.ACTIN_RISE} nm por subunidade ao longo do filamento: cerca de ${big(M.ACTIN_PER_UM)} subunidades em um micrômetro. Eles formam o córtex sob a membrana plasmática, as microvilosidades, a borda de ataque de uma célula que rasteja e o anel contrátil que a divide.</p>
      <p>Os <b>microtúbulos</b> são tubos ocos de ${M.MT.pf} protofilamentos, cada um uma fila de dímeros de αβ-tubulina com ${M.MT.dimer} nm de comprimento. Um micrômetro contém ${M.MT.pf} × 1,000/${M.MT.dimer} = ${big(M.MT_PER_UM)} dímeros. Todos os dímeros apontam para o mesmo lado, com a β-tubulina voltada para a <b>extremidade positiva</b>, de modo que o tubo é polar. Eles irradiam do centrossomo, formam o fuso mitótico e são os trilhos do transporte de longa distância.</p>
      <p>Os <b>filamentos intermediários</b> são cordas de proteínas longas em super-hélice, escalonadas de modo que a corda não tem polaridade nem motores. São os mais resistentes: queratinas na pele e nos cabelos, neurofilamentos nos axônios e as laminas nucleares sob o envelope nuclear. Mutações na queratina 5 ou 14 fazem a pele da epidermólise bolhosa simples formar bolhas ao menor toque; mutações na lamina A causam a progeria.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "Actina, um filamento intermediário, um microtúbulo",
  },
  {
    kicker: '5.2', title: "Montagem da actina", sub: "concentração crítica e treadmilling",
    body: `
      <p class="lede">Uma extremidade de um filamento ganha subunidades a uma taxa proporcional à concentração de monômeros livres <i>c</i> e as perde a uma taxa constante. A diferença é a rapidez com que ela cresce:</p>
      <div class="eq">${tex(String.raw`\frac{dn}{dt} = k_{\text{on}}\,c - k_{\text{off}}, \qquad C_c = \frac{k_{\text{off}}}{k_{\text{on}}}`)}</div>
      <p>Acima da <b>concentração crítica</b> <i>C</i><sub>c</sub> a extremidade cresce; abaixo dela, encolhe. Para a actina-ATP (Pollard, 1986):</p>
      <table class="data">
        <tr><th>extremidade</th><th><i>k</i><sub>on</sub> (µM⁻¹ s⁻¹)</th><th><i>k</i><sub>off</sub> (s⁻¹)</th><th><i>C</i><sub>c</sub></th></tr>
        <tr><td>positiva (farpada)</td><td>${M.ENDS.plus.kon}</td><td>${M.ENDS.plus.koff}</td><td>${f(M.CC_PLUS, 2)} µM</td></tr>
        <tr><td>negativa (pontiaguda)</td><td>${M.ENDS.minus.kon}</td><td>${M.ENDS.minus.koff}</td><td>${f(M.CC_MINUS, 2)} µM</td></tr>
      </table>
      <p>As duas extremidades diferem porque uma subunidade hidrolisa seu ATP logo depois de se juntar ao filamento. Entre as duas concentrações críticas, a extremidade positiva cresce enquanto a negativa encolhe. Em uma concentração intermediária, o ganho iguala exatamente a perda, e o filamento mantém seu comprimento enquanto suas subunidades fluem por ele: o <b>treadmilling</b> (esteira rolante).</p>
      <div class="eq">${tex(String.raw`k^+_{\text{on}}c - k^+_{\text{off}} = k^-_{\text{off}} - k^-_{\text{on}}c \;\Rightarrow\; c = \frac{${M.ENDS.plus.koff} + ${M.ENDS.minus.koff}}{${M.ENDS.plus.kon} + ${M.ENDS.minus.kon}} = ${f(M.C_TREAD, 2)}\ \mu\text{M}`)}</div>
      <p>em que cada extremidade renova ${f(M.FLUX, 2)} subunidades por segundo. Nas células, proteínas conduzem esse processo: a profilina fornece monômeros às extremidades positivas, o complexo Arp2/3 inicia ramificações a 70°, as forminas constroem cabos longos e sem ramificações, a cofilina corta filamentos antigos com ADP e a proteína de capeamento bloqueia as extremidades positivas. Na frente de uma célula que rasteja, uma rede ramificada que polimeriza contra a membrana a empurra para a frente.</p>`,
    cam: { target: [ST.tread, 0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'treadmill', look: {}, scene: 'tread',
    fig: "A taxa de cada extremidade e o treadmilling",
  },
  {
    kicker: '5.3', title: "Instabilidade dinâmica", sub: "microtúbulos que crescem e colapsam",
    body: `
      <p class="lede">Um microtúbulo não se estabiliza em um comprimento constante. Ele cresce de modo regular por um tempo, depois encolhe de repente e depressa, e pode ser resgatado e crescer de novo. Tim Mitchison e Marc Kirschner deram a isso o nome de <b>instabilidade dinâmica</b> em 1984.</p>
      <p>O interruptor é o GTP. Os dímeros de tubulina se juntam carregando GTP e o hidrolisam logo depois. Enquanto o crescimento supera a hidrólise, a extremidade mantém uma <b>capa de GTP</b> e fica reta. Se a capa é perdida, a tubulina-GDP embaixo, que prefere se curvar, se solta para fora e o microtúbulo se desfaz: uma <b>catástrofe</b>. Recuperar a capa é um <b>resgate</b>.</p>
      <p>As taxas típicas em uma célula em interfase são da ordem de ${M.DYN.grow} µm/min crescendo e ${M.DYN.shrink} µm/min encolhendo (o registro da figura usa esses valores, inventados nos detalhes). Crescer a ${M.DYN.grow} µm/min acrescenta</p>
      <div class="eq">${tex(String.raw`\frac{${M.DYN.grow}\,000\ \text{nm/min}}{60\ \text{s/min} \times ${M.MT.dimer}\ \text{nm}} \times ${M.MT.pf} = ${big(M.DIMERS_S)}\ \text{dimers per second}`)}</div>
      <p>O acaso é o ponto central: os microtúbulos de um centrossomo exploram a célula em todas as direções e só sobrevivem onde algo estabiliza suas extremidades, como um cinetócoro durante a mitose. Vários medicamentos contra o câncer agem congelando ou bloqueando esse processo:</p>
      <table class="data">
        <tr><th>medicamento</th><th>ação</th><th>uso</th></tr>
        ${M.DRUGS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>As células em divisão são as mais atingidas, porque um fuso que não consegue mudar de comprimento não consegue separar os cromossomos.</p>`,
    cam: { target: [ST.dyn, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'lengthRecord', look: {}, scene: 'dyn',
    fig: "A vida de um microtúbulo",
  },
  {
    kicker: '5.4', title: "Proteínas motoras", sub: "cinesina, dineína e miosina",
    body: `
      <p class="lede">As proteínas motoras transformam ATP em passos ao longo de um filamento. Cada uma se liga ao seu trilho, muda de forma quando hidrolisa o ATP e se solta, de novo e de novo, sempre em uma só direção.</p>
      <table class="data">
        <tr><th>motor</th><th>trilho</th><th>direção</th><th>função</th></tr>
        <tr><td>cinesinas (a maioria)</td><td>microtúbulos</td><td>para a extremidade positiva</td><td>para fora ao longo dos axônios; o fuso</td></tr>
        <tr><td>dineínas</td><td>microtúbulos</td><td>para a extremidade negativa</td><td>de volta ao corpo celular; cílios</td></tr>
        <tr><td>miosinas</td><td>actina</td><td>(em geral) para a extremidade positiva</td><td>contração; transporte de vesículas</td></tr>
      </table>
      <p>A <b>cinesina-1</b> caminha passo a passo, alternando as mãos. Suas duas cabeças se revezam: a cabeça de trás balança para a frente, passando pela que está presa, 16 nm, enquanto a carga avança ${M.KIN.step} nm, exatamente um dímero de tubulina, para cada ATP. A cerca de ${M.KIN.speed} µm/s, isso dá</p>
      <div class="eq">${tex(String.raw`\frac{${M.KIN.speed * 1000}\ \text{nm/s}}{${M.KIN.step}\ \text{nm per step}} = ${M.STEPS_S}\ \text{steps (and ATP) per second}`)}</div>
      <p>Os motores importam mais nas células longas. O axônio de um neurônio motor da perna pode ter ${M.AXON.length / 1000} m de comprimento, e quase todas as suas proteínas são produzidas no corpo celular. O transporte axonal rápido por cinesina leva vesículas a cerca de ${M.AXON.fast} mm por dia: ${f(M.FAST_DAYS)} dias para percorrer todo o comprimento. O transporte lento de proteínas do citoesqueleto, cerca de ${M.AXON.slow} mm por dia, leva cerca de ${f(M.SLOW_YEARS)} anos.</p>
      <p>Uma única cinesina pode dar cerca de cem passos antes de se soltar, de modo que um só motor pode levar uma vesícula por micrômetros ao longo de um microtúbulo. A dineína, maior e menos regular, muitas vezes trabalha em equipe.</p>`,
    cam: { target: [ST.kin, 0.6, 0], az: -10, el: 8, dist: 25 }, lit: 'kinesin', look: {}, scene: 'kin',
    fig: "A cinesina caminhando para a extremidade positiva",
  },
  {
    kicker: '5.5', title: "Cílios", sub: "o axonema 9 + 2",
    body: `
      <p class="lede">Cílios e flagelos são chicotes de microtúbulos. Seu núcleo, o <b>axonema</b>, é o mesmo nos protistas, nos espermatozoides e nas vias aéreas: ${M.CIL.doublets} microtúbulos duplos em volta de um par central, o arranjo “9 + 2”.</p>
      <p>Cada duplo carrega fileiras de braços de <b>dineína axonemal</b> que caminham sobre o duplo vizinho em direção à sua extremidade negativa. Se os duplos fossem livres, deslizariam uns sobre os outros; ligados pela nexina e ancorados na base, não podem, e então o deslizamento se torna uma curvatura. Curvaturas alternadas de um lado e do outro formam o batimento: um golpe de força rígido e um golpe de recuperação curvado.</p>
      <p>Uma célula do revestimento das vias aéreas tem cerca de ${M.CILIA_PER_CELL} cílios batendo cerca de ${M.CIL.beat} vezes por segundo, em ondas, varrendo uma camada de muco com a poeira e as bactérias presas nela até a garganta.</p>
      <p>Na <b>discinesia ciliar primária</b> (síndrome de Kartagener), os braços de dineína são defeituosos. Os pacientes têm infecções crônicas dos seios da face e dos pulmões, os homens em geral são inférteis porque seus espermatozoides não conseguem nadar, e cerca de metade tem os órgãos do lado oposto, como em um espelho (situs inversus), porque os cílios do embrião inicial definem qual lado é o esquerdo.</p>
      <p>Quase toda célula humana também tem um único <b>cílio primário</b> (9 + 0, sem par central nem motores) que não bate, mas percebe: ele reúne receptores de sinais como o Hedgehog e, nos túbulos dos rins, percebe o fluxo. Defeitos nele causam a doença renal policística.</p>`,
    cam: { target: [ST.cil, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'axoneme', look: {}, scene: 'cil',
    fig: "O axonema e um batimento",
  },
];

export const PLATES = {
  actin: { text: "Duas fitas de subunidades de actina enroladas uma na outra, com a extremidade positiva (farpada) à direita.", facts: () => [['width', "7 nm"], ["por µm", `≈ ${big(M.ACTIN_PER_UM)} subunidades`]] },
  ifil: { text: "Oito tetrâmeros em super-hélice enrolados em uma corda: sem polaridade, sem motores, grande resistência à tração.", facts: () => [['width', "10 nm"], ['examples', "queratinas, vimentina, laminas"]] },
  mt: { text: "Treze protofilamentos de αβ-tubulina (α cinza, β branca) em volta de um núcleo oco, com a extremidade positiva à direita.", facts: () => [['width', "25 nm"], ['protofilaments', `${M.MT.pf}`], ["dímeros por µm", big(M.MT_PER_UM)]] },
  plusEnd: { text: "A taxa de crescimento da extremidade farpada em função da actina-ATP livre: rápida para entrar e sair, com baixa concentração crítica.", facts: () => [['k_on', `${M.ENDS.plus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.plus.koff} s⁻¹`], ["Cc", `${f(M.CC_PLUS, 2)} µM`]] },
  minusEnd: { text: "A extremidade pontiaguda: entrada mais lenta, concentração crítica mais alta.", facts: () => [['k_on', `${M.ENDS.minus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.minus.koff} s⁻¹`], ["Cc", `${f(M.CC_MINUS, 2)} µM`]] },
  treadmill: { text: "Na concentração de treadmilling, uma subunidade (vermelha, actina-ATP) se junta à extremidade positiva a cada vez que uma deixa a extremidade negativa: o filamento mantém seu comprimento e se move.", facts: () => [['concentration', `${f(M.C_TREAD, 2)} µM`], ['flux', `${f(M.FLUX, 2)} subunits/s`]] },
  centrosome: { text: "O centrossomo: um par de centríolos em uma nuvem de complexos em anel de γ-tubulina que iniciam os microtúbulos e prendem suas extremidades negativas.", facts: () => [['nucleator', "complexo em anel de γ-tubulina"]] },
  dynMT: { text: "Um microtúbulo crescendo com uma capa de GTP (vermelha); sem a capa, os protofilamentos se curvam para longe e ele encolhe depressa.", facts: s => { const u = M.phase(s.c, M.DYN.run); return [['state', M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : 'gone'], ['length', `${f(M.lengthAt(u), 2)} µm`]]; } },
  lengthRecord: { text: "Seu comprimento em uma só corrida: crescimento, uma catástrofe, encolhimento rápido, um resgate, crescimento e um colapso final.", facts: () => [['growth', `${M.DYN.grow} µm/min`], ['shrinkage', `${M.DYN.shrink} µm/min`]] },
  track: { text: "Um trilho de microtúbulo, com as linhas marcando cada dímero de tubulina de 8 nm.", facts: () => [["extremidade positiva", 'right']] },
  kinesin: { text: "Cinesina-1: duas cabeças unidas por uma haste em super-hélice; cada ATP move a cabeça de trás 16 nm e a carga 8 nm.", facts: s => [["passos dados", `${M.kinStepAt(s.c) % 8}`], ['speed', `${M.KIN.speed} µm/s`], ["passos por segundo", `${M.STEPS_S}`]] },
  cargoVes: { text: "Uma vesícula levada em direção à extremidade positiva, como no transporte axonal rápido.", facts: () => [["transporte rápido", `${M.AXON.fast} mm/day`], ["por um axônio de 1 m", `${f(M.FAST_DAYS)} days`]] },
  axoneme: { text: "Nove duplos (um túbulo A e um túbulo B) em volta de dois microtúbulos centrais, dentro da membrana ciliar.", facts: () => [['pattern', '9 + 2'], ["cílio primário", '9 + 0']] },
  dyneinArms: { text: "Braços de dineína externos e internos de cada duplo caminham sobre o seguinte; duplos ligados se curvam em vez de deslizar.", facts: () => [['direction', "para a extremidade negativa"]] },
  beat: { text: "Um cílio móvel: um golpe de força reto e depois um golpe de recuperação curvado, movendo o muco.", facts: () => [["batimentos por segundo", `≈ ${M.CIL.beat}`], ["cílios por célula das vias aéreas", `≈ ${M.CILIA_PER_CELL}`]] },
};
