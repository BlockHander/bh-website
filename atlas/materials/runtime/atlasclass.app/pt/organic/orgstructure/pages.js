// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const H = k => M.HYB.find(h => h.key === k);
const B = k => M.BP.find(b => b.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Estrutura e ligações", sub: "o carbono, desenhado de quatro formas",
    body: `
      <p class="lede">A química orgânica é a química dos compostos de carbono. O carbono faz quatro ligações, com ele mesmo tão facilmente quanto com qualquer outro átomo, e assim constrói cadeias, ramificações e anéis de qualquer tamanho.</p>
      <p>A maior parte de uma molécula é um esqueleto de carbono e hidrogênio que faz pouca coisa. A parte reativa é o <b>grupo funcional</b>: uma ligação dupla, um oxigênio, um nitrogênio, um halogênio. Moléculas com o mesmo grupo reagem do mesmo jeito, então o curso é organizado por grupo.</p>
      <p>A figura percorre ${M.GROUPS.length} moléculas pequenas, cada uma com seu grupo na nuvem vermelha.</p>
      <p>Este capítulo trata de como as moléculas orgânicas são desenhadas, de por que as ligações do carbono apontam como apontam, da carga formal e da ressonância (o primeiro uso das setas curvas), dos grupos funcionais e das forças entre moléculas que definem os pontos de ebulição.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: 12, el: 8, dist: 22 }, lit: 'group', look: {}, scene: 'groups',
    fig: "Grupos funcionais, uma molécula de cada vez",
  },
  {
    kicker: '1.1', title: "Desenhando moléculas orgânicas", sub: "Lewis, condensada e esquelética",
    body: `
      <p class="lede">As moléculas orgânicas são grandes demais para desenhar todos os átomos toda vez. Os químicos desenham o esqueleto de carbono e deixam o leitor completar os hidrogênios.</p>
      <p>A molécula é o pentan-1-ol, ${M.PENTANOL.formula}. Três jeitos de desenhá-la:</p>
      <ul>
        <li><b>Estrutura de Lewis</b>: todos os átomos, todas as ligações, todos os pares isolados.</li>
        <li><b>Fórmula condensada</b>: ${M.PENTANOL.condensed}. Cada carbono é escrito com seus hidrogênios, da esquerda para a direita.</li>
        <li><b>Estrutura esquelética (de linhas de ligação)</b>: uma linha em zigue-zague. Cada vértice e cada ponta de linha é um carbono. Os hidrogênios ligados ao carbono não são desenhados; cada carbono tem quantos precisar para fazer quatro ligações. Átomos diferentes de C e H, e o H ligado a eles, são sempre desenhados.</li>
      </ul>
      <p>O zigue-zague não é só uma convenção de desenho: é a forma real. Cada carbono é tetraédrico, 109.5°, então uma cadeia esticada corre em zigue-zague, o que a figura mostra enquanto as bolas somem.</p>
      <p><b>Lendo uma estrutura esquelética.</b> Um vértice com duas linhas é um CH<sub>2</sub>, uma ponta de linha é um CH<sub>3</sub>, três linhas se encontram em um CH, quatro em um C sem hidrogênios.</p>`,
    cam: { target: [ST.draw, 0.2, 0], az: 0, el: 12, dist: 28 }, lit: 'chain', look: {}, scene: 'draw',
    fig: "Pentan-1-ol, em bolas e varetas e esquelético",
  },
  {
    kicker: '1.2', title: "Hibridização e geometria", sub: "sp³, sp², sp",
    body: `
      <p class="lede">O carbono tem dois tipos de orbital de valência, 2s e 2p, mas as quatro ligações do metano são idênticas e apontam para os vértices de um tetraedro. Os orbitais se misturam: eles <b>se hibridizam</b>.</p>
      <p>Um carbono com quatro grupos ao redor usa quatro orbitais <b>sp³</b>, separados por 109.5°. Com três grupos, usa três orbitais <b>sp²</b> em um plano, separados por 120°, e mantém um orbital p em ângulo reto com o plano. Com dois grupos, dois orbitais <b>sp</b>, separados por 180°, e dois orbitais p.</p>
      <p>Os orbitais híbridos se sobrepõem frontalmente e formam <b>ligações σ</b>. Os orbitais p que sobram em átomos vizinhos se sobrepõem lado a lado e formam <b>ligações π</b> (lóbulos azuis e vermelhos). Uma ligação dupla é uma σ e uma π; uma tripla, uma σ e duas π.</p>
      <table class="data">
        <tr><th>molécula</th><th>carbono</th><th>geometria, ângulo</th><th>ligação C–C</th><th>comprimento (pm)</th><th>energia (kJ/mol)</th></tr>
        ${M.HYB.map(h => `<tr><td>${h.name}</td><td>${h.hyb}</td><td>${h.shape}, ${h.angle}</td><td>${h.bond}</td><td>${h.len}</td><td>${h.E}</td></tr>`).join('')}
      </table>
      <p>Mais ligações entre os mesmos dois carbonos: mais curtas e mais fortes. Uma ligação π, porém, é mais fraca que uma ligação σ: ${H('ethene').E} − ${H('ethane').E} = ${H('ethene').E - H('ethane').E} kJ/mol, menos do que mais uma ligação σ acrescentaria. Os elétrons π expostos são o que a maioria das reações dos alcenos ataca.</p>
      <p>Os carbonos do etano giram livremente em torno de sua ligação σ. Girar o eteno quebraria a sobreposição π, então sua ligação dupla o mantém plano.</p>`,
    cam: { target: [ST.hyb, 0, 0], az: 14, el: 12, dist: 32 }, lit: 'pi1', look: {}, scene: 'hyb',
    fig: "Ligações simples, duplas e triplas",
  },
  {
    kicker: '1.3', title: "Carga formal e ressonância", sub: "as primeiras setas curvas",
    body: `
      <p class="lede">Algumas moléculas não podem ser desenhadas com uma única estrutura de Lewis. As duas ligações C–O do acetato têm o mesmo comprimento, ${M.ACETATE_CO.real} pm, entre o de uma ligação simples C–O (${M.ACETATE_CO.single} pm em um álcool) e o de uma ligação dupla C=O (${M.ACETATE_CO.double} pm em uma cetona).</p>
      <p>A <b>carga formal</b> faz a contabilidade dos elétrons:</p>
      <div class="eq">${tex(String.raw`\text{FC} = \text{valence electrons} - \text{lone-pair electrons} - \text{bonds}`)}</div>
      <p>O oxigênio de ligação simples no acetato: 6 − 6 − 1 = ${sgn(M.FC.Osingle)}. O de ligação dupla: 6 − 4 − 2 = ${sgn(M.FC.Odouble)}. Padrões que vale conhecer: carbono com três ligações e sem par isolado é ${sgn(M.FC.Ccation)} (um carbocátion); nitrogênio com quatro ligações é ${sgn(M.FC.Nammonium)}; oxigênio com uma ligação e três pares isolados é ${sgn(M.FC.Osingle)}.</p>
      <p>As <b>estruturas de ressonância</b> diferem apenas em onde estão os elétrons; os átomos não se movem. Uma <b>seta curva</b> mostra um par de elétrons se movendo: ela parte de um par isolado ou de uma ligação e aponta para onde o par vai parar. Na figura, um par isolado do oxigênio de baixo vira uma ligação π, e a antiga ligação π vira um par isolado no oxigênio de cima.</p>
      <p>O íon real não é nenhuma das estruturas. Ele é o <b>híbrido de ressonância</b>: cada ligação C–O vale 1½ ligação, e cada oxigênio leva metade da carga. Espalhar uma carga por mais átomos diminui a energia: a ressonância estabiliza, tema de todos os capítulos seguintes.</p>`,
    cam: { target: [ST.res, 0.3, 0], az: 0, el: 8, dist: 18 }, lit: 'arrows', look: {}, scene: 'res',
    fig: "As duas estruturas de ressonância do acetato",
  },
  {
    kicker: '1.4', title: "Grupos funcionais", sub: "o que uma molécula faz e seu nome",
    body: `
      <p class="lede">Um grupo funcional é um conjunto de átomos que se comporta do mesmo jeito, qualquer que seja o esqueleto que o carregue. Aprenda os grupos e uma molécula que você nunca viu será quase toda familiar.</p>
      <table class="data">
        <tr><th>grupo</th><th>átomos</th><th>exemplo</th></tr>
        ${M.GROUPS.map(G => `<tr><td>${G.group}</td><td>${G.formula}</td><td>${G.name}</td></tr>`).join('')}
      </table>
      <p>Três coisas a notar:</p>
      <ul>
        <li>A <b>carbonila</b>, C=O, está em cinco deles: aldeídos, cetonas, ácidos carboxílicos, ésteres e amidas. O que mais estiver no carbono carbonílico decide qual.</li>
        <li>Um <b>álcool</b> tem OH em um carbono sp³. OH em um anel de benzeno é um fenol; OH em um carbono carbonílico é um ácido carboxílico. Cada um se comporta de um jeito.</li>
        <li>Álcoois e haletos de alquila são classificados pelo seu carbono: <b>primário</b> (1°, ligado a um outro carbono), <b>secundário</b> (2°, dois) ou <b>terciário</b> (3°, três).</li>
      </ul>
      <p>Nos nomes IUPAC, o grupo define o sufixo: -ol, -al, -ona, ácido -oico, -oato, -amida, -nitrila, -amina. Etan<b>ol</b>, etan<b>al</b>, propan<b>ona</b>.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: -10, el: 10, dist: 20 }, lit: 'molecule', look: {}, scene: 'groups',
    fig: "Doze grupos funcionais",
  },
  {
    kicker: '1.5', title: "Forças entre moléculas", sub: "por que um álcool ferve tão alto",
    body: `
      <p class="lede">Estas cinco moléculas têm quase a mesma massa molar, ${B('pentane').M} ou ${B('butanol').M} g/mol. Seus pontos de ebulição variam em mais de ${Math.floor((B('butanol').bp - B('neopentane').bp) / 10) * 10} °C.</p>
      <ul>
        <li>As forças de <b>dispersão de London</b> atuam entre todas as moléculas e crescem com a área de contato. O pentano (${B('pentane').bp} °C) é comprido e toca seus vizinhos ao longo de todo o comprimento; o 2,2-dimetilpropano (${B('neopentane').bp} °C), com a mesma fórmula, é uma bola compacta.</li>
        <li>As forças <b>dipolo–dipolo</b> se somam a elas nas moléculas polares. As ligações C–O do éter dietílico são polares, mas ele ferve a ${B('ether').bp} °C, perto do pentano: ele não consegue fazer ligação de hidrogênio consigo mesmo.</li>
        <li>As <b>ligações de hidrogênio</b> se formam entre um H ligado a O, N ou F e um par isolado de outro O, N ou F. O butan-1-ol, isômero de um éter, ferve a ${B('butanol').bp} °C: ${(B('butanol').bp - B('ether').bp).toFixed(1)} °C acima, só por causa de sua O–H.</li>
      </ul>
      <p>As mesmas forças decidem a solubilidade: “semelhante dissolve semelhante”. Álcoois e ácidos pequenos se misturam com a água por ligações de hidrogênio; uma longa cauda de hidrocarboneto não. Em uma cadeia linear, cada CH<sub>2</sub> a mais eleva o ponto de ebulição em cerca de 30 °C e reduz a solubilidade em água.</p>`,
    cam: { target: [ST.ims, 1.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'ims',
    fig: "Pontos de ebulição de cinco isômeros e quase isômeros",
  },
];

export const PLATES = {
  molecule: { text: "Uma molécula pequena com um grupo funcional. O resto é um esqueleto de carbono com hidrogênios, que praticamente só acompanha.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['molecule', G.name], ['group', G.group]]; } },
  group: { text: "O grupo funcional: os átomos cujas ligações são polares ou fracas (π), e por isso é onde as reações acontecem.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['group', G.group], ['atoms', G.formula]]; } },
  chain: { text: "O pentan-1-ol desenhado por inteiro e depois como estrutura esquelética: os carbonos viram vértices e os hidrogênios ligados ao carbono ficam subentendidos.", facts: () => [['formula', M.PENTANOL.formula], ['condensed', M.PENTANOL.condensed], ['carbons', `${M.PENTANOL.C}`]] },
  oh: { text: "O grupo hidroxila. Os heteroátomos (que não são C nem H) e os hidrogênios ligados a eles são sempre escritos.", facts: () => [['group', "álcool, −OH"], ["carbono em que está", "primário (1°)"]] },
  ethane: { text: "Etano: dois carbonos sp³ unidos por uma ligação σ. O grupo metila da direita gira livremente em torno dela.", facts: () => [['C–C', `${H('ethane').len} pm, ${H('ethane').E} kJ/mol`], ['angle', H('ethane').angle]] },
  ethene: { text: "Eteno: dois carbonos sp², todos os seis átomos em um só plano.", facts: () => [['C=C', `${H('ethene').len} pm, ${H('ethene').E} kJ/mol`], ['angle', H('ethene').angle]] },
  ethyne: { text: "Etino: dois carbonos sp em linha reta.", facts: () => [['C≡C', `${H('ethyne').len} pm, ${H('ethyne').E} kJ/mol`], ['angle', H('ethyne').angle]] },
  pi1: { text: "A ligação π do eteno: um orbital p em cada carbono, sobrepostos lado a lado acima e abaixo do plano molecular. Torcer a molécula os separaria.", facts: () => [["ligações σ", '5'], ["Ligações π", '1']] },
  pi2: { text: "As duas ligações π do etino, em ângulo reto entre si, envolvem o eixo C–C em um cilindro de densidade eletrônica.", facts: () => [["ligações σ", '3'], ["Ligações π", '2']] },
  acetate: { text: "O íon acetato, a base conjugada do ácido acético. Seus dois oxigênios são equivalentes no íon real.", facts: s => { const o = M.coOrders(M.tOf(s, 'res')); return [["ordens de ligação C–O", o.map(x => x.toFixed(2)).join(' and ')], ["C–O medida", `${M.ACETATE_CO.real} pm, ambas`]]; } },
  charge: { text: "A carga −1. Em cada estrutura de ressonância ela fica no oxigênio de ligação simples; no híbrido, metade em cada um.", facts: () => [["O de ligação simples", `6 − 6 − 1 = ${sgn(M.FC.Osingle)}`], ["O de ligação dupla", `6 − 4 − 2 = ${sgn(M.FC.Odouble)}`]] },
  arrows: { text: "Duas setas curvas: um par isolado do oxigênio carregado vira uma ligação π C=O, e a antiga ligação π vira um par isolado no outro oxigênio. Os átomos ficam parados; só os elétrons se movem.", facts: () => [['tail', "onde o par começa: um par isolado ou uma ligação"], ['head', "onde o par vai parar"]] },
  bars: { text: "Pontos de ebulição normais a 1 atm. Os três isômeros C₅H₁₂ diferem apenas na forma; os dois últimos são isômeros, C₄H₁₀O.", facts: () => M.BP.map(b => [b.name, `${b.bp} °C`]) },
  this: { text: "A molécula mostrada acima do gráfico e seu ponto de ebulição.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['molecule', b.name], ["ponto de ebulição", `${b.bp} °C`], ['why', b.why]]; } },
  mols: { text: "Cada molécula por vez: ramificada, linear, polar sem O–H e com O–H.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['formula', b.f], ["massa molar", `${b.M} g/mol`]]; } },
};
