// The chapter, page by page (IB Chemistry Structure 2.4, from models to materials): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const S = k => M.SUBS.find(s => s.a + s.b === k);
const NaCl = S('NaCl'), AlCl = S('AlCl'), CuZn = S('CuZn');
const sol = k => M.SOLIDS.find(s => s.key === k);
const yes = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Dos modelos aos materiais", sub: "ligações em um triângulo, e o que elas constroem",
    body: `
      <p class="lede">As ligações iônica, covalente e metálica são modelos, limites idealizados. As substâncias reais ficam em algum ponto entre elas, e o lugar de uma substância explica como ela se comporta como material.</p>
      <p>A figura é um mapa desse espaço intermediário: o <b>triângulo de ligações</b>. O lugar de cada substância é encontrado a partir de dois números, a média das eletronegatividades dos seus elementos e a diferença entre elas. O marcador vermelho vai do sal ao latão.</p>
      <p>Este capítulo, para o IB Chemistry, lê o triângulo, relaciona as ligações às propriedades e depois trata de dois tipos de material construídos de propósito: as ligas, que misturam metais, e os polímeros, cadeias longas construídas a partir de moléculas pequenas, por adição e (HL) por condensação.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "O triângulo de ligações",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "O triângulo de ligações", sub: "um contínuo, não três caixas",
    body: `
      <p class="lede">As ligações são mais bem descritas como um contínuo. As ligações iônica, covalente e metálica são seus três limites, e a maioria das substâncias fica entre eles.</p>
      <ul><li><b>Iônica:</b> elétrons transferidos; uma rede de íons. Elementos com eletronegatividades muito diferentes: um metal e um não metal.</li>
      <li><b>Covalente:</b> elétrons compartilhados em pares entre átomos. Não metais, com eletronegatividades altas e semelhantes.</li>
      <li><b>Metálica:</b> elétrons deslocalizados em uma rede de cátions. Metais, com eletronegatividades baixas e semelhantes.</li></ul>
      <p>O <b>triângulo de ligações</b> (triângulo de van Arkel–Ketelaar) situa uma substância binária por duas coordenadas, ambas obtidas das eletronegatividades χ dos seus dois elementos:</p>
      <div class="eq">${tex(String.raw`\text{across: } \frac{\chi_a + \chi_b}{2} \qquad \text{up: } \Delta\chi = |\chi_a - \chi_b|`)}</div>
      <p>Seus vértices são os extremos. Embaixo à esquerda: o césio, o elemento menos eletronegativo (${f(M.TRI.lo, 1)}), ligação metálica pura. Embaixo à direita: o flúor, o mais eletronegativo (${f(M.TRI.hi, 1)}), ligação covalente pura no F<sub>2</sub>. No alto, o fluoreto de césio, a maior diferença possível (${f(M.TOP[1], 1)}), o mais iônico.</p>
      <p>Subindo, a ligação fica mais iônica; ao longo da base, vai de metálica a covalente. As regiões se misturam gradualmente: a ligação covalente polar ocupa a faixa do meio. As linhas da figura (iônica acima de Δχ ≈ ${f(M.ZONE.ionic, 1)}) são apenas um auxílio de leitura.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'triangle', look: {}, scene: 'tri',
    fig: "Três extremos, um mapa",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Localizando uma substância", sub: "duas eletronegatividades, um ponto",
    body: `
      <p class="lede">Para situar um composto binário, procure a eletronegatividade de cada elemento (o livreto de dados dá os valores com uma casa decimal) e depois calcule a média e a diferença.</p>
      <p><b>Exemplo.</b> Cloreto de sódio: χ(Na) = ${f(M.EN.Na, 1)}, χ(Cl) = ${f(M.EN.Cl, 1)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{average} &= \frac{${f(M.EN.Na, 1)} + ${f(M.EN.Cl, 1)}}{2} = ${f(NaCl.avg, 2)} \\ \Delta\chi &= ${f(M.EN.Cl, 1)} - ${f(M.EN.Na, 1)} = ${f(NaCl.d, 1)}\end{aligned}`)}</div>
      <p>Alto no triângulo: iônico.</p>
      <p><b>Exemplo.</b> Cloreto de alumínio: média (${f(M.EN.Al, 1)} + ${f(M.EN.Cl, 1)})/2 = ${f(AlCl.avg, 2)}, Δχ = ${f(AlCl.d, 1)}. Um metal e um não metal, mas fica na faixa covalente polar e, de fato, o AlCl<sub>3</sub> sublima a baixa temperatura e forma moléculas de Al<sub>2</sub>Cl<sub>6</sub>: comporta-se como uma substância covalente, não iônica.</p>
      <table class="data">
        <tr><th>substância</th><th>χ médio</th><th>Δχ</th><th>região</th></tr>
        ${M.SUBS.map(s => `<tr><td>${s.f}</td><td>${f(s.avg, 2)}</td><td>${f(s.d, 1)}</td><td>${s.zone}</td></tr>`).join('')}
      </table>
      <p>Para um elemento, a diferença é 0 e ele fica na aresta de baixo. Uma liga como o latão (${CuZn.f}) fica embaixo, à esquerda: média ${f(CuZn.avg, 2)}, Δχ ${f(CuZn.d, 1)}, metálica.</p>`,
    cam: { target: [ST.tri + 0.6, 1.0, 0], az: 0, el: 4, dist: 27 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "Média na horizontal, diferença na vertical",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Propriedades a partir das ligações", sub: "por que o sal funde e o cobre conduz",
    body: `
      <p class="lede">As propriedades de um material decorrem de suas ligações e estrutura: o que mantém as partículas unidas e se há algo nele livre para conduzir carga.</p>
      <table class="data">
        <tr><th>substância</th><th>ligação e estrutura</th><th>PF (°C)</th><th>conduz no estado sólido</th><th>no estado líquido</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.f}</td><td>${s.type}</td><td>${s.mp}</td><td>${yes(s.solid)}</td><td>${yes(s.liquid)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Covalente molecular</b> (I<sub>2</sub>): ligações fortes dentro de cada molécula, forças intermoleculares fracas entre elas. Baixo ponto de fusão, volátil; sem íons nem elétrons livres, portanto sem condução.</li>
      <li><b>Iônica</b> (NaCl): forte atração eletrostática por toda a rede. Alto ponto de fusão; quebradiça. Os íons não se movem no sólido, então só conduz fundida ou dissolvida.</li>
      <li><b>Metálica</b> (Cu): cátions em um mar de elétrons deslocalizados. Conduz no estado sólido e no líquido; maleável e dúctil.</li>
      <li><b>Covalente em rede</b> (SiO<sub>2</sub>): todo átomo preso por ligações covalentes fortes em uma única estrutura gigante. Ponto de fusão muito alto, dura, insolúvel, sem condução.</li></ul>
      <p>Na figura, os quatro são aquecidos juntos. O iodo funde primeiro, a ${sol('iodine').mp} °C, o cloreto de sódio a ${sol('salt').mp} °C (e sua lâmpada acende: os íons agora estão livres para se mover), o cobre a ${sol('copper').mp} °C (sua lâmpada já estava acesa desde o início) e o dióxido de silício só a ${sol('silica').mp} °C.</p>
      <p>Os materiais costumam ser escolhidos assim: uma posição no triângulo prevê as propriedades de que uma aplicação precisa.</p>`,
    cam: { target: [ST.props, 0.4, 0], az: 4, el: 10, dist: 38 }, lit: 'salt', look: {}, scene: 'props',
    fig: "Quatro sólidos aquecidos juntos",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Ligas metálicas", sub: "misturar metais para mudar suas propriedades",
    body: `
      <p class="lede">Uma <b>liga</b> é uma mistura de um metal com outros metais ou com não metais. A ligação metálica a mantém unida, com os elétrons deslocalizados e tudo, então ela ainda conduz; mas suas propriedades diferem das do metal puro.</p>
      <p>Em um metal puro, os cátions têm todos o mesmo tamanho, empacotados em camadas regulares. Uma força pode fazer uma camada deslizar sobre outra sem romper a ligação metálica: o metal é maleável e dúctil, mas mole.</p>
      <p>Átomos de tamanho diferente, em uma liga, distorcem as camadas. Uma camada não consegue mais deslizar suavemente sobre a seguinte: o mesmo empurrão a move só um pouco. Por isso, as ligas costumam ser <b>mais duras e mais resistentes</b> que o seu metal principal. Algumas também resistem mais à corrosão, e muitas fundem em uma faixa de temperaturas, muitas vezes menor que a do metal puro.</p>
      <table class="data">
        <tr><th>liga</th><th>composta de</th><th>usada para</th></tr>
        ${M.ALLOYS.map(a => `<tr><td>${a.name}</td><td>${a.of}</td><td>${a.use}</td></tr>`).join('')}
      </table>
      <p>Os átomos acrescentados podem tomar o lugar de alguns dos átomos do próprio metal (zinco, raio ${M.RAD.Zn} pm, no lugar do cobre, ${M.RAD.Cu} pm, no latão) ou, se forem muito menores, encaixar-se nos espaços entre eles (carbono, ${M.RAD.C} pm, entre átomos de ferro, ${M.RAD.Fe} pm, no aço). De qualquer modo, as camadas perdem a regularidade.</p>`,
    cam: { target: [ST.alloy, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'alloy', look: {}, scene: 'alloy',
    fig: "Camadas deslizam, camadas travam",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Polímeros", sub: "cadeias longas de unidades repetidas",
    body: `
      <p class="lede">Um <b>polímero</b> é uma molécula muito grande, uma macromolécula, construída a partir de muitas moléculas pequenas chamadas <b>monômeros</b>, unidas por ligações covalentes. A parte da cadeia que se repete é a <b>unidade repetida</b>.</p>
      <p>Os polímeros naturais incluem as proteínas (de aminoácidos), o amido e a celulose (de glicose) e o DNA. Os polímeros sintéticos, os plásticos, incluem o poli(eteno), o PVC, o náilon e os poliésteres.</p>
      <p>Uma amostra de polímero é uma mistura de cadeias de comprimentos diferentes, então a sua massa molecular relativa é uma média.</p>
      <p><b>Exemplo.</b> O poli(eteno) é feito de eteno, C<sub>2</sub>H<sub>4</sub>, <i>M</i><sub>r</sub> = ${f(M.M_ETHENE, 2)}. Uma cadeia com <i>M</i><sub>r</sub> = ${M.PE_MR.toLocaleString('en-US')} contém cerca de</p>
      <div class="eq">${tex(String.raw`n = \frac{${M.PE_MR}}{${f(M.M_ETHENE, 2)}} \approx ${(Math.round(M.PE_N / 100) * 100).toLocaleString('en-US').replace(',', '{,}')}\ \text{monomers}`)}</div>
      <p>Cadeias longas e emaranhadas, mantidas juntas por forças intermoleculares, dão aos plásticos suas propriedades úteis: baixa densidade, resistência, flexibilidade, resistência a produtos químicos e à corrosão, e isolamento elétrico.</p>
      <p>A mesma estabilidade é um problema: a maioria dos polímeros sintéticos não é biodegradável. Eles persistem por séculos em aterros e nos oceanos, e queimá-los pode liberar gases tóxicos. Reduzir o uso, reutilizá-los e reciclá-los (separados pelos códigos de identificação de resina) ajuda.</p>`,
    cam: { target: [ST.chain, 0, 0], az: 0, el: 8, dist: 26 }, lit: 'chainP', look: {}, scene: 'chain',
    fig: "Monômeros se unem em uma cadeia",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Polímeros de adição", sub: "os alcenos abrem suas ligações duplas",
    body: `
      <p class="lede">Monômeros com uma ligação dupla carbono–carbono podem se unir sem perder nenhum átomo. A ligação π de cada C=C se abre, e seus elétrons formam novas ligações σ com os monômeros vizinhos: a <b>polimerização por adição</b>.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CH}_2 \longrightarrow \text{–}[\text{CH}_2\text{–CH}_2]_n\text{–}`)}</div>
      <p>O polímero não contém ligações duplas C=C: a cadeia é mantida por ligações simples C–C, e todos os átomos dos monômeros continuam lá. Então a unidade repetida tem os mesmos átomos, e a mesma <i>M</i><sub>r</sub>, que o monômero.</p>
      <table class="data">
        <tr><th>monômero</th><th>substituinte X em CH<sub>2</sub>=CHX</th><th>polímero</th><th>usos</th></tr>
        ${M.MONOMERS.map(m => `<tr><td>${m.name}</td><td>${m.X}</td><td>${m.poly}</td><td>${m.use}</td></tr>`).join('')}
      </table>
      <p>Na figura, três moléculas de eteno (em cima) e três de cloroeteno (embaixo) polimerizam: cada ligação π (vermelha) se abre, a ligação C–C aumenta de ${f(1.34, 2)} Å para ${f(1.54, 2)} Å e novas ligações unem os monômeros.</p>`,
    cam: { target: [ST.add, 2.4, 0], az: 0, el: 6, dist: 19 }, lit: 'piBonds', look: {}, scene: 'add',
    fig: "O eteno polimeriza",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Unidades repetidas e monômeros", sub: "lendo um polímero de trás para frente",
    body: `
      <p class="lede">A unidade repetida de um polímero de adição tem dois átomos de carbono de comprimento, os dois que tinham a ligação dupla no monômero, com todos os seus substituintes. Ela é desenhada entre colchetes, com as ligações com o resto da cadeia cruzando os colchetes, e um índice <i>n</i>.</p>
      <p><b>Do monômero ao polímero.</b> Desenhe o monômero com a C=C na horizontal e os substituintes acima e abaixo. Transforme a ligação dupla em simples, acrescente uma ligação para fora em cada ponta e coloque entre colchetes.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CHCl} \longrightarrow \text{–}[\text{CH}_2\text{–CHCl}]_n\text{–}`)}</div>
      <p><b>Do polímero ao monômero.</b> Encontre um trecho de dois carbonos da cadeia principal que se repita, retire-o com seus substituintes e recoloque a ligação dupla entre os dois carbonos. Uma cadeia –CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH(CH<sub>3</sub>)– vem do propeno, CH<sub>2</sub>=CHCH<sub>3</sub>.</p>
      <p><b>Exemplo.</b> Uma amostra de PVC tem <i>M</i><sub>r</sub> médio de ${M.PVC_MR.toLocaleString('en-US')}. O cloroeteno, C<sub>2</sub>H<sub>3</sub>Cl, tem <i>M</i><sub>r</sub> = ${f(M.M_VC, 2)}, então cada cadeia contém em média ${M.PVC_MR.toLocaleString('en-US')}/${f(M.M_VC, 2)} = ${f(M.PVC_N, 0)} unidades repetidas.</p>
      <p>Substituintes diferentes dão propriedades diferentes: as ligações C–Cl polares do PVC atraem as cadeias vizinhas com mais força do que as cadeias do poli(eteno) se atraem entre si, então o PVC é mais duro e mais rígido.</p>`,
    cam: { target: [ST.add, -2.6, 0], az: 0, el: 6, dist: 19 }, lit: 'repeat', look: {}, scene: 'add',
    fig: "O cloroeteno polimeriza",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry HL", title: "Polímeros de condensação: poliésteres", sub: "cada ligação libera uma molécula pequena",
    body: `
      <p class="lede">Na <b>polimerização por condensação</b>, monômeros com dois grupos funcionais cada um se unem pelas pontas, e cada nova ligação libera uma molécula pequena, geralmente água (ou HCl, no caso de um cloreto de acila).</p>
      <p>Cada monômero precisa ter um grupo funcional nas <i>duas</i> pontas, para que a cadeia possa continuar crescendo nos dois sentidos.</p>
      <p>Um <b>poliéster</b> se forma a partir de um <b>ácido dicarboxílico</b> e de um <b>diol</b>. O –COOH do ácido e o –OH do álcool reagem: o ácido perde seu OH, o álcool perde seu H, e saem juntos como água, enquanto uma <b>ligação éster</b> –COO– une os monômeros.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{HO–R'–OH} \longrightarrow \text{–}[\text{OC–R–COO–R'–O}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Exemplo.</b> O PET, usado em garrafas de bebida e fibras de poliéster, é feito de ácido benzeno-1,4-dicarboxílico (<i>M</i><sub>r</sub> ${f(M.TPA, 2)}) e etano-1,2-diol (<i>M</i><sub>r</sub> ${f(M.DIOL, 2)}). Cada unidade repetida se forma com a perda de duas moléculas de água:</p>
      <div class="eq">${tex(String.raw`M_r(\text{unit}) = ${f(M.TPA, 2)} + ${f(M.DIOL, 2)} - 2(${f(M.M_WATER, 2)}) = ${f(M.PET_UNIT, 2)}`)}</div>
      <p>Ao contrário de um polímero de adição, a unidade repetida tem menos átomos do que os monômeros que a formaram.</p>`,
    cam: { target: [ST.cond, 1.6, 0], az: 0, el: 6, dist: 22 }, lit: 'water', look: {}, scene: 'cond',
    fig: "Uma ligação éster e água",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry HL", title: "Poliamidas e hidrólise", sub: "ligações amida, formadas e rompidas",
    body: `
      <p class="lede">Uma <b>poliamida</b> se forma a partir de um ácido dicarboxílico e de uma <b>diamina</b>. O –COOH e o –NH<sub>2</sub> reagem, perdendo água, e formam uma <b>ligação amida</b> –CONH–.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{H}_2\text{N–R'–NH}_2 \longrightarrow \text{–}[\text{OC–R–CONH–R'–NH}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Exemplo.</b> O náilon-6,6 é feito de ácido hexanodioico (<i>M</i><sub>r</sub> ${f(M.ADIPIC, 2)}) e hexano-1,6-diamina (<i>M</i><sub>r</sub> ${f(M.DIAMINE, 2)}); cada um tem seis átomos de carbono, daí o nome. Sua unidade repetida tem <i>M</i><sub>r</sub> = ${f(M.ADIPIC, 2)} + ${f(M.DIAMINE, 2)} − 2(${f(M.M_WATER, 2)}) = ${f(M.NYLON_UNIT, 2)}, então uma cadeia de <i>M</i><sub>r</sub> ${M.NYLON_MR.toLocaleString('en-US')} contém cerca de ${f(M.NYLON_N, 0)} delas.</p>
      <p>As ligações de hidrogênio entre o N–H de uma cadeia e o C=O da seguinte tornam as poliamidas resistentes: náilon para cordas e tecidos, Kevlar (com anéis de benzeno nas cadeias) para coletes de proteção.</p>
      <p>As proteínas são poliamidas naturais: aminoácidos unidos por ligações amida (peptídicas). O amido e a celulose são polímeros de condensação da glicose.</p>
      <p>A condensação pode ser revertida. A <b>hidrólise</b>, adição de água em cada ligação, geralmente com um ácido, uma base ou uma enzima, quebra um poliéster ou uma poliamida de volta em seus monômeros. A figura a executa no fim de cada ciclo. É assim que as proteínas são digeridas, e é por isso que os polímeros de condensação podem ser decompostos com mais facilidade que os polímeros de adição.</p>`,
    cam: { target: [ST.cond, -3.2, 0], az: 0, el: 6, dist: 22 }, lit: 'links', look: {}, scene: 'cond',
    fig: "Uma ligação amida, formada e hidrolisada",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now = s => M.triNow(M.tOf(s, 'tri'));
export const PLATES = {
  triangle: { text: "O triângulo de ligações de van Arkel–Ketelaar. Na horizontal: a eletronegatividade média dos dois elementos. Na vertical: a diferença entre elas.", facts: () => [["embaixo à esquerda", `Cs (χ ${f(M.TRI.lo, 1)}): metálico`], ["embaixo à direita", `F (χ ${f(M.TRI.hi, 1)}): covalente`], ['top', `CsF (Δχ ${f(M.TOP[1], 1)}): iônico`]] },
  ionicZone: { text: "Uma grande diferença de eletronegatividade: os elétrons são transferidos, formando íons em uma rede.", facts: () => [['roughly', `Δχ acima de ${f(M.ZONE.ionic, 1)}`]] },
  metalZone: { text: "Média baixa e diferença pequena: dois metais, ou um. Os elétrons são deslocalizados em uma rede de cátions.", facts: () => [['roughly', `média abaixo de ${f(M.ZONE.split, 1)}, Δχ abaixo de ${f(M.ZONE.cov, 1)}`]] },
  covZone: { text: "Média alta e diferença pequena: não metais compartilhando pares de elétrons.", facts: () => [['roughly', `média acima de ${f(M.ZONE.split, 1)}, Δχ abaixo de ${f(M.ZONE.cov, 1)}`]] },
  subs: { text: "Sete substâncias, cada uma situada pelos seus dois elementos.", facts: () => M.SUBS.map(s => [M.plain(s.f), `(${f(s.avg, 2)}, ${f(s.d, 1)}) ${s.zone}`]) },
  marker: { text: "A substância em que o marcador está agora.", facts: s => { const S = now(s); return [['substance', `${S.name}, ${M.plain(S.f)}`], ["χ médio", f(S.avg, 2)], ["Δχ", f(S.d, 1)], ['region', S.zone]]; } },
  ionModel: { text: "O limite iônico: cátions e ânions em uma rede, mantidos por atração eletrostática em todas as direções.", facts: () => [['example', "CsF, NaCl"]] },
  metalModel: { text: "O limite metálico: cátions em um mar de elétrons deslocalizados que não pertencem a nenhum átomo.", facts: () => [['example', "Cs, Na"]] },
  covModel: { text: "O limite covalente: um par de elétrons compartilhado igualmente entre dois átomos idênticos.", facts: () => [['example', "F₂, Cl₂"]] },
  plate: { text: "Uma chapa de aquecimento sob as quatro amostras, com a temperatura subindo e descendo.", facts: s => [['temperature', `${M.heatT(M.tOf(s, 'props')).toFixed(0)} °C`]] },
  ...Object.fromEntries(M.SOLIDS.map(S => [S.key, { text: `${S.name[0].toUpperCase()}${S.name.slice(1)}: ${S.type}. A lâmpada acende quando conduz.`, facts: s => { const T = M.heatT(M.tOf(s, 'props')); return [["ponto de fusão", `${S.mp} °C`], ['now', M.molten(S, T) > 0.5 ? 'liquid' : 'solid'], ["conduz agora", yes(M.conducts(S, T))]]; } }])),
  force: { text: "A mesma força nas camadas de cima das duas amostras.", facts: () => [] },
  pure: { text: "Um metal puro: cátions idênticos em camadas regulares. Quando empurradas, as camadas deslizam umas sobre as outras e a ligação metálica se refaz: maleável e dúctil.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy')).toFixed(2)} atom`]] },
  alloy: { text: "Uma liga: átomos de outro tamanho (azul) distorcem as camadas, então elas não deslizam com facilidade. Mais dura e mais resistente.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy'), M.ALLOY.jam).toFixed(2)} atom`]] },
  chainP: { text: "Um polímero: monômeros unidos em uma longa cadeia por ligações covalentes.", facts: s => { const n = M.chainN(M.tOf(s, 'chain')); return [["monômeros unidos", `${n}`], ["Mr (como poli(eteno))", `${(n * M.M_ETHENE).toFixed(0)}`]]; } },
  pool: { text: "Monômeros: moléculas pequenas (aqui o eteno, CH₂=CH₂) esperando para se juntar a uma cadeia.", facts: () => [["Mr do eteno", f(M.M_ETHENE, 2)]] },
  piBonds: { text: "A ligação π de cada ligação dupla C=C. Na polimerização por adição, ela se rompe e seus elétrons formam as novas ligações entre os monômeros.", facts: s => [["ligação π restante", `${(100 * M.piLeft(M.tOf(s, 'add'))).toFixed(0)}%`]] },
  newBonds: { text: "Novas ligações σ C–C unindo cada monômero ao seguinte.", facts: () => [["comprimento C–C", "1.54 Å"], ["comprimento C=C", "1.34 Å"]] },
  repeat: { text: "A unidade repetida: os dois carbonos de um monômero com seus substituintes, entre colchetes, com as ligações com a cadeia cruzando os colchetes.", facts: () => [['poly(ethene)', '–[CH₂–CH₂]ₙ–'], ['PVC', '–[CH₂–CHCl]ₙ–']] },
  pe: { text: "Eteno polimerizando em poli(eteno).", facts: () => [["Mr do monômero", f(M.M_ETHENE, 2)], ["Mr da unidade repetida", f(M.M_ETHENE, 2)]] },
  pvc: { text: "Cloroeteno (cloreto de vinila) polimerizando em PVC.", facts: () => [["Mr do monômero", f(M.M_VC, 2)], ["Mr da unidade repetida", f(M.M_VC, 2)]] },
  water: { text: "O OH do ácido e um H do álcool ou da amina saem juntos como uma molécula de água: uma condensação.", facts: s => [["água liberada", M.waterOut(M.tOf(s, 'cond')) > 0.3 ? 'yes' : "ainda não"], ["Mr da água", f(M.M_WATER, 2)]] },
  links: { text: "As ligações que a condensação forma: uma ligação éster –COO– em um poliéster, uma ligação amida –CONH– em uma poliamida. A hidrólise as rompe de novo.", facts: s => [['link', M.condU(M.tOf(s, 'cond')) > 0.95 ? 'formed' : "não formada"]] },
  ester: { text: "Um ácido dicarboxílico (cinza) e um diol (branco) formando uma ligação éster.", facts: () => [["Mr da unidade repetida do PET", f(M.PET_UNIT, 2)]] },
  amide: { text: "Um ácido dicarboxílico (cinza) e uma diamina (branco) formando uma ligação amida.", facts: () => [["Mr da unidade repetida do náilon-6,6", f(M.NYLON_UNIT, 2)]] },
};
