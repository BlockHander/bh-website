// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, three significant figures
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const G = M.GAS, E4 = M.EX4, D = M.DALTON, E7 = M.EX7, CHR = M.CHROM, BE = M.BEER;
const [pA, pB] = CHR.spots.map(s => s.rf * CHR.front);
const zmin = (() => { let z = 9, p = 0; for (let P = 5; P <= 800; P += 5) { const v = M.zAtP(M.REAL.gases.CO2, P); if (v < z) { z = v; p = P; } } return [z, p]; })();
const lam = M.EX11.nm * 1e-9;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Propriedades de substâncias e misturas", sub: "as forças entre as partículas",
    body: `
      <p class="lede">A água ferve a 100 °C; o sulfeto de hidrogênio, uma molécula mais pesada e de mesma forma, ferve a ${f(M.BP[4].bp, 0)} °C. A diferença não está nas ligações dentro das moléculas, mas nas atrações entre elas.</p>
      <p>A figura é água líquida. Cada molécula gira; as ligações vermelhas são <b>ligações de hidrogênio</b>, que se formam e se rompem quando hidrogênios de uma molécula se voltam para o oxigênio da seguinte. Essas atrações mantêm o líquido unido.</p>
      <p>Este capítulo nomeia as forças entre as partículas e as ordena, depois as acompanha nas propriedades que elas determinam: se um sólido funde a 114 °C ou a 3550 °C, como um gás pressiona o recipiente e quando ele deixa de obedecer a <i>PV</i> = <i>nRT</i>, o que dissolve em quê e como as misturas são separadas. Termina com a luz: como as moléculas a absorvem e como a absorbância mede a concentração.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: 24, el: 16, dist: 17 }, lit: 'hbond', look: {}, scene: 'ifm',
    fig: "Água líquida",
  },
  {
    kicker: '3.1', title: "Forças intermoleculares", sub: "as atrações entre moléculas",
    body: `
      <p class="lede">Uma <b>força intermolecular</b> é uma atração entre partículas separadas. Todas são coulombianas: cargas parciais ou totais de uma partícula atraem cargas opostas de outra. São muito mais fracas que as ligações covalentes dentro das moléculas, e por isso ferver a água produz vapor, e não hidrogênio e oxigênio.</p>
      <p>As <b>forças de dispersão de London</b> atuam entre todas as moléculas. Os elétrons se deslocam por um instante e formam um dipolo temporário, que induz outro na molécula vizinha. Elas aumentam com o número de elétrons (uma nuvem eletrônica maior e mais <b>polarizável</b>) e com a área de contato entre as moléculas.</p>
      <p>As <b>forças dipolo–dipolo</b> se somam a essas entre moléculas polares: a extremidade δ+ de uma atrai a extremidade δ− da seguinte. A <b>ligação de hidrogênio</b> é o caso mais forte: um H ligado a N, O ou F é atraído por um par isolado de um N, O ou F de outra molécula. Um íon atrai a extremidade de carga oposta de uma molécula polar: é a força <b>íon–dipolo</b>.</p>
      <table class="data">
        <tr><th></th><th>elétrons</th><th>força mais forte</th><th>p.e. (°C)</th></tr>
        ${M.BP.map(r => `<tr><td>${r.f}</td><td>${r.e}</td><td>${r.force}</td><td>${f(r.bp, 1)}</td></tr>`).join('')}
      </table>
      <p>Descendo pelos halogênios, só atua a dispersão, e ela cresce com o número de elétrons. A água tem o menor número de elétrons da tabela, mas ferve a ${f(M.BP[5].bp - M.BP[4].bp, 0)} °C acima do H<sub>2</sub>S: ligações de hidrogênio. Os isômeros ${M.ISOMERS[0].f} (p.e. ${f(M.ISOMERS[0].bp, 0)} °C) e ${M.ISOMERS[1].f} (${f(M.ISOMERS[1].bp, 1)} °C) têm os mesmos elétrons; só o etanol tem um O–H para fazer ligação de hidrogênio.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: -12, el: 8, dist: 14 }, lit: 'dipole', look: {}, scene: 'ifm',
    fig: "Dipolos e ligações de hidrogênio",
  },
  {
    kicker: '3.2', title: "Propriedades dos sólidos", sub: "o que mantém as partículas unidas decide como o sólido se comporta",
    body: `
      <p class="lede">As propriedades de um sólido decorrem do que são suas partículas e do que as mantém no lugar.</p>
      <table class="data">
        <tr><th>sólido</th><th>partículas</th><th>mantidas por</th><th>exemplo, p.f.</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.name}</td><td>${s.particles}</td><td>${s.force}</td><td>${s.ex}, ${s.key === 'network' ? '≈' : ''}${s.mp} °C</td></tr>`).join('')}
      </table>
      <p>Os <b>sólidos iônicos</b> são duros e quebradiços: deslocar uma camada põe cargas iguais lado a lado, e elas se repelem. Só conduzem eletricidade quando fundidos ou dissolvidos, quando os íons podem se mover.</p>
      <p>Os <b>sólidos covalentes em rede</b> (diamante, SiO<sub>2</sub>) são uma única molécula gigante. Fundir significa romper ligações covalentes, então os pontos de fusão são muito altos. A grafita é a exceção que conduz: seus elétrons são deslocalizados em cada camada.</p>
      <p>Os <b>sólidos moleculares</b> fundem a temperaturas baixas, porque a fusão vence apenas forças intermoleculares. Os <b>sólidos metálicos</b> conduzem no estado sólido e são maleáveis: seus elétrons de valência são deslocalizados, livres para se mover, e os cátions podem deslizar sem romper a ligação.</p>
      <p>A maioria deles é <b>cristalina</b>, com partículas em uma rede repetitiva. Um sólido <b>amorfo</b>, como o vidro, não tem ordem de longo alcance.</p>`,
    cam: { target: [ST.solid, 0.2, 0], az: 0, el: 12, dist: 40 }, lit: 'electrons', look: {}, scene: 'solid',
    fig: "Quatro tipos de sólido",
  },
  {
    kicker: '3.3', title: "Sólidos, líquidos e gases", sub: "as mesmas partículas, mais ou menos firmemente unidas",
    body: `
      <p class="lede">As três fases diferem quanto à proximidade das partículas e à liberdade com que se movem. A figura mostra as mesmas partículas nas três fases.</p>
      <p>Em um <b>sólido</b>, as partículas se tocam e ficam em posições fixas, vibrando em torno delas. Em um <b>líquido</b>, elas ainda se tocam, então um líquido é quase tão denso quanto seu sólido, mas deslizam umas sobre as outras: um líquido escoa e toma a forma do recipiente. Em um <b>gás</b>, as partículas estão muito afastadas e se movem em linha reta entre as colisões, então um gás preenche o recipiente e é fácil de comprimir.</p>
      <p>A fase em que uma substância está a certa temperatura depende de como suas forças intermoleculares se comparam com a energia cinética das partículas. Fusão e ebulição fornecem energia para vencer as atrações; a temperatura se mantém constante enquanto a mudança de fase acontece.</p>
      <p>Quanto mais fracas as forças, mais facilmente as moléculas escapam do líquido: maior <b>pressão de vapor</b> e menor ponto de ebulição. Essa é a tabela da última página lida de outro jeito.</p>
    `,
    cam: { target: [ST.phase, 0.1, 0], az: 0, el: 14, dist: 34 }, lit: 'gasbox', look: {}, scene: 'phase',
    fig: "Sólido, líquido, gás",
  },
  {
    kicker: '3.4', title: "A lei dos gases ideais", sub: "pressão, volume, temperatura e quantidade de matéria",
    body: `
      <p class="lede">A pressão de um gás é a força das colisões de suas partículas com as paredes, por unidade de área. Para um gás ideal, ela depende da quantidade, da temperatura e do volume em uma só equação:</p>
      <div class="eq">${tex(String.raw`PV = nRT,\qquad R = ${M.R}\ \tfrac{\text{L}\cdot\text{atm}}{\text{mol}\cdot\text{K}}`)}</div>
      <p><i>T</i> deve estar em kelvins. Na figura, ${G.n.toFixed(4)} mol de gás está sob um êmbolo. Reduza o volume à metade a temperatura constante e as partículas atingem as paredes com o dobro da frequência: a pressão dobra. Aqueça o gás a volume constante e elas colidem com mais força e mais vezes: <i>P</i> aumenta em proporção a <i>T</i>.</p>
      <p><b>Exemplo.</b> ${E4.n.toFixed(3)} mol de gás a ${E4.t} °C em ${E4.V.toFixed(2)} L:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} \\ &= \frac{(${E4.n.toFixed(3)})(${M.R})(${(E4.t + 273.15).toFixed(2)})}{${E4.V.toFixed(2)}} \\ &= ${M.EX4P.toFixed(3)}\ \text{atm}\end{aligned}`)}</div>
      <p>Em uma mistura, cada gás se comporta como se estivesse sozinho. <b>Lei de Dalton</b>: a pressão total é a soma das <b>pressões parciais</b>, e cada uma é a sua fração em mols vezes a pressão total, <i>P</i><sub>A</sub> = <i>X</i><sub>A</sub><i>P</i><sub>total</sub>. Com ${D.gases.map(([g, n]) => `${n.toFixed(3)} mol ${g}`).join(', ')} a ${D.P.toFixed(2)} atm no total, <i>X</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN).toFixed(3)} e <i>P</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN * D.P).toFixed(2)} atm.</p>`,
    cam: { target: [ST.piston, 0.3, 0], az: 18, el: 14, dist: 22 }, lit: 'gas', look: {}, scene: 'piston',
    fig: "Um gás sob um êmbolo",
  },
  {
    kicker: '3.5', title: "Teoria cinética molecular", sub: "temperatura é a energia cinética média",
    body: `
      <p class="lede">A <b>teoria cinética molecular</b> explica as leis dos gases com um modelo: partículas de tamanho desprezível, em movimento aleatório constante, que colidem elasticamente e não têm atrações entre si.</p>
      <p>As partículas de um gás não têm todas a mesma velocidade. A <b>distribuição de Maxwell–Boltzmann</b> mostra que fração tem cada velocidade. O ponto-chave: a energia cinética média das partículas é proporcional à temperatura em kelvins.</p>
      <div class="eq">${tex(String.raw`KE = \tfrac12 mv^2, \qquad \overline{KE} \propto T`)}</div>
      <p>Aqueça o gás e a curva se espalha para a direita e se achata: mais moléculas rápidas e uma velocidade mais provável maior (vermelho: N<sub>2</sub> de 300 K a ${M.MB.T[1]} K, com o pico indo de ${M.vPeak(M.MB.M, 300).toFixed(0)} a ${M.vPeak(M.MB.M, M.MB.T[1]).toFixed(0)} m/s). A área sob cada curva permanece a mesma: ela representa todas as moléculas.</p>
      <p>A uma mesma temperatura, todos os gases têm a mesma energia cinética média. Partículas mais leves precisam então se mover mais rápido: o He a 300 K (azul) tem pico em ${M.vPeak(M.MB.He, 300).toFixed(0)} m/s, o N<sub>2</sub> em ${M.vPeak(M.MB.M, 300).toFixed(0)} m/s, com uma dispersão maior.</p>`,
    cam: { target: [ST.mb, 0.2, 0], az: -4, el: 4, dist: 28 }, lit: 'hot', look: {}, scene: 'mb',
    fig: "Velocidades em um gás",
  },
  {
    kicker: '3.6', title: "Desvio do comportamento ideal", sub: "quando o tamanho das partículas e as atrações aparecem",
    body: `
      <p class="lede">Partículas reais ocupam espaço e se atraem. A lei dos gases ideais ignora os dois efeitos e funciona bem quando nenhum deles importa: a baixa pressão e alta temperatura.</p>
      <p>A figura mostra <i>PV</i>/<i>nRT</i>, que vale exatamente 1 para um gás ideal. Dois efeitos afastam esse valor:</p>
      <p><b>Atrações</b>, a pressão moderada e baixa temperatura, quando as partículas estão próximas e lentas o bastante para se puxarem. Elas suavizam as colisões com as paredes, então a pressão real é <i>menor</i> que a ideal e <i>PV</i>/<i>nRT</i> cai abaixo de 1. O CO<sub>2</sub> a ${M.REAL.T} K chega a ${f(zmin[0])} perto de ${zmin[1]} atm.</p>
      <p><b>Volume das partículas</b>, a alta pressão, quando elas ocupam uma parte real do recipiente. O espaço disponível para se mover é menor que <i>V</i>, então o volume real é <i>maior</i> que o ideal e <i>PV</i>/<i>nRT</i> sobe acima de 1.</p>
      <p>Gases com forças intermoleculares mais fortes (moléculas maiores, mais polarizáveis ou polares) se desviam mais. O He, com quase nenhuma atração, mostra apenas o efeito do volume.</p>
      <p>As curvas vêm da equação de van der Waals; o exame AP pede o raciocínio, não esse cálculo.</p>`,
    cam: { target: [ST.real, 0.1, 0], az: -4, el: 4, dist: 28 }, lit: 'co2', look: {}, scene: 'real',
    fig: "Gases reais: PV/nRT em função de P",
  },
  {
    kicker: '3.7–3.8', title: "Soluções e suas partículas", sub: "molaridade e como é uma solução vista de perto",
    body: `
      <p class="lede">Uma <b>solução</b> é uma mistura homogênea: a mesma composição em toda parte, com partículas pequenas demais para sedimentar ou serem filtradas. A substância em maior quantidade é o <b>solvente</b>; a que está dissolvida nele é o <b>soluto</b>.</p>
      <p>A <b>molaridade</b> é a quantidade de matéria de soluto, em mols, por litro de solução:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}M &= \frac{\text{mol solute}}{\text{L solution}} \\ &= \frac{${E7.g.toFixed(3)}\ \text{g} \div ${M.NACL.toFixed(2)}\ \text{g/mol}}{${(E7.mL / 1000).toFixed(4)}\ \text{L}} \\ &= ${M.EX7M.toFixed(3)}\ M\end{aligned}`)}</div>
      <p>O NaCl se separa em íons ao se dissolver, então esta solução tem ${M.EX7M.toFixed(3)} <i>M</i> de Na<sup>+</sup> e ${M.EX7M.toFixed(3)} <i>M</i> de Cl<sup>−</sup>. Diluir ${M.DIL.V1.toFixed(1)} mL dela até ${M.DIL.V2.toFixed(1)} mL mantém a quantidade de soluto: <i>M</i><sub>1</sub><i>V</i><sub>1</sub> = <i>M</i><sub>2</sub><i>V</i><sub>2</sub> dá ${M.DILM.toFixed(3)} <i>M</i>.</p>
      <p>Um desenho de partículas de uma solução precisa acertar duas coisas. A <b>proporção</b>: CaCl<sub>2</sub>(<i>aq</i>) tem dois Cl<sup>−</sup> para cada Ca<sup>2+</sup>, e nenhuma unidade de CaCl<sub>2</sub>. A <b>orientação</b>: a água volta o oxigênio parcialmente negativo para um cátion e o hidrogênio parcialmente positivo para um ânion. Essas atrações íon–dipolo é que mantêm cada íon em sua camada de água, como na figura.</p>`,
    cam: { target: [ST.soln, 0, 0], az: 10, el: 10, dist: 25 }, lit: 'cation', look: {}, scene: 'soln',
    fig: "NaCl em água",
  },
  {
    kicker: '3.9', title: "Separação de misturas", sub: "cromatografia e destilação",
    body: `
      <p class="lede">Os componentes de uma mistura podem ser separados pelas diferenças em suas forças intermoleculares.</p>
      <p>Na <b>cromatografia em papel</b>, um solvente, a <b>fase móvel</b>, sobe pelo papel, a <b>fase estacionária</b>, carregando a mistura aplicada na linha de base. Cada componente passa um tempo preso ao papel e um tempo se movendo com o solvente; o que é mais atraído pelo papel se move menos. Cada um é medido pelo seu <b>fator de retenção</b>:</p>
      <div class="eq">${tex(String.raw`R_f = \frac{\text{spot's distance}}{\text{solvent front's distance}}`)}</div>
      <p>Aqui a frente do solvente avançou ${CHR.front.toFixed(1)} cm, a mancha A ${pA.toFixed(1)} cm e a mancha B ${pB.toFixed(1)} cm: <i>R</i><sub>f</sub> = ${(pA / CHR.front).toFixed(2)} e ${(pB / CHR.front).toFixed(2)}. B é retida com mais força pelo papel. A substância A pura, corrida ao lado, sobe até a mesma altura que o A da mistura, o que a identifica. A cromatografia em coluna funciona do mesmo modo, com uma coluna empacotada no lugar do papel.</p>
      <p>A <b>destilação</b> separa líquidos pelo ponto de ebulição. Quando aquecida, uma mistura de ${M.DISTIL[0][0]} (p.e. ${M.DISTIL[0][1]} °C) e ${M.DISTIL[1][0]} (p.e. ${M.DISTIL[1][1].toFixed(0)} °C) produz um vapor mais rico em etanol, o componente com forças intermoleculares mais fracas; condensado, ele é coletado à parte.</p>
      <p>A filtração não consegue separar uma solução: as partículas do soluto passam por qualquer filtro.</p>
    `,
    cam: { target: [ST.chrom, 0.2, 0], az: 14, el: 6, dist: 36 }, lit: 'spotB', look: {}, scene: 'chrom',
    fig: "Um cromatograma se desenvolvendo",
  },
  {
    kicker: '3.10', title: "Solubilidade", sub: "semelhante dissolve semelhante",
    body: `
      <p class="lede">Uma substância se dissolve bem em um solvente quando as atrações que ela pode formar com o solvente são comparáveis às que ela rompe.</p>
      <p>Dissolver rompe atrações soluto–soluto e solvente–solvente, e forma atrações soluto–solvente. Se as novas forem muito mais fracas, o soluto não se dissolve.</p>
      <p>Na figura, água e hexano são agitados com iodo e sal e deixados em repouso. Água e hexano não se misturam: as moléculas de água se mantêm unidas por ligações de hidrogênio, e o hexano não consegue substituí-las. O hexano, menos denso, flutua.</p>
      <p>O I<sub>2</sub>, apolar, acaba no hexano, onde as forças de dispersão com o hexano substituem as que ele tinha com outras moléculas de I<sub>2</sub>. Na<sup>+</sup> e Cl<sup>−</sup> ficam na água, onde as forças íon–dipolo podem compensar o rompimento do retículo; o hexano não tem dipolos para oferecer a eles.</p>
      <p>A regra: <b>semelhante dissolve semelhante</b>. Solutos polares e iônicos se dissolvem em solventes polares, e os apolares em apolares. O etanol se mistura com a água em todas as proporções porque pode fazer ligações de hidrogênio com ela.</p>`,
    cam: { target: [ST.solub, -0.2, 0], az: 16, el: 12, dist: 20 }, lit: 'iodine', look: {}, scene: 'solub',
    fig: "Agitado e depois em repouso",
  },
  {
    kicker: '3.11–3.12', title: "Luz, espectros e fótons", sub: "o que cada tipo de luz faz com uma molécula",
    body: `
      <p class="lede">A luz vem em <b>fótons</b>, cada um com uma energia definida pela sua frequência. Uma molécula só absorve um fóton se essa energia corresponder a uma mudança que ela pode fazer.</p>
      <table class="data">
        <tr><th>região</th><th>comprimento de onda</th><th>excita</th></tr>
        <tr><td>micro-ondas</td><td>1 mm–1 m</td><td>rotações moleculares</td></tr>
        <tr><td>infravermelho</td><td>700 nm–1 mm</td><td>vibrações moleculares</td></tr>
        <tr><td>visível, ultravioleta</td><td>10–700 nm</td><td>transições eletrônicas</td></tr>
      </table>
      <p>O comprimento de onda e a frequência estão ligados pela velocidade da luz, e a energia acompanha a frequência:</p>
      <div class="eq">${tex(String.raw`c = \lambda\nu,\qquad E = h\nu = \frac{hc}{\lambda}`)}</div>
      <p><b>Exemplo.</b> Luz verde, λ = ${M.EX11.nm} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\nu &= \frac{c}{\lambda} = \frac{${sciT(M.C, 4)}}{${sciT(lam)}} \\ &= ${sciT(M.nu(lam))}\ \text{s}^{-1}\\ E &= h\nu = (${sciT(M.H, 4)})(${sciT(M.nu(lam))}) \\ &= ${sciT(M.EX11E)}\ \text{J}\end{aligned}`)}</div>
      <p>Por mol de fótons, ${sci(M.EX11E)} J × ${sci(M.NA, 4)} mol<sup>−1</sup> = ${M.EX11kJ.toFixed(0)} kJ/mol, da ordem de grandeza de uma energia de ligação: por isso a luz UV pode romper ligações.</p>
      <p>Menor comprimento de onda significa maior frequência e mais energia por fóton. O <b>efeito fotoelétrico</b> mostra que a luz entrega energia em pacotes, um fóton para um elétron: abaixo de uma frequência limite, nenhum elétron sai de um metal, por mais intensa que seja a luz.</p>`,
    cam: { target: [ST.spec + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'wave', look: {}, scene: 'spec',
    fig: "O espectro e o que ele excita",
  },
  {
    kicker: '3.13', title: "A lei de Beer–Lambert", sub: "a absorbância mede a concentração",
    body: `
      <p class="lede">Faça luz de um só comprimento de onda atravessar uma solução e parte dela é absorvida. A <b>absorbância</b> <i>A</i> é proporcional à concentração da espécie que absorve:</p>
      <div class="eq">${tex(String.raw`A = \varepsilon b c`)}</div>
      <p><i>b</i> é o caminho óptico através da cubeta (cm), <i>c</i> a concentração em quantidade de matéria e ε a <b>absortividade molar</b> (M<sup>−1</sup> cm<sup>−1</sup>), uma propriedade da substância naquele comprimento de onda. O comprimento de onda escolhido costuma ser o de absorbância máxima, λ<sub>max</sub>, onde uma mudança em <i>c</i> altera mais o valor de <i>A</i>.</p>
      <p>Para encontrar uma incógnita, meça padrões de concentração conhecida e faça o gráfico de <i>A</i> contra <i>c</i>: uma reta que passa pela origem, com inclinação ε<i>b</i>. Aqui ε = ${sci(BE.eps)} M<sup>−1</sup> cm<sup>−1</sup> e <i>b</i> = ${BE.b.toFixed(2)} cm.</p>
      <table class="data">
        <tr><th><i>c</i> (10<sup>−5</sup> M)</th>${BE.stds.map(c => `<td>${(c * 1e5).toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>A</i></th>${BE.stds.map(c => `<td>${M.absorb(c).toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>Uma amostra desconhecida tem <i>A</i> = ${BE.unk.toFixed(3)}, então <i>c</i> = ${BE.unk.toFixed(3)} ÷ (${sci(BE.eps)} × ${BE.b.toFixed(2)}) = ${sci(M.UNKC)} M.</p>
      <p>Qualquer outra coisa que absorva ou espalhe luz, como impressões digitais na cubeta, aumenta <i>A</i> e, com isso, a concentração calculada a partir dele.</p>`,
    cam: { target: [ST.beer - 0.6, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'calib', look: {}, scene: 'beer',
    fig: "Absorbância em função da concentração",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n0 = x => x.toFixed(0);
export const PLATES = {
  water: { text: "Moléculas de água: angulares, com um oxigênio δ− e dois hidrogênios δ+. No líquido, elas rolam e deslizam, mas permanecem em contato.", facts: () => [["ligação O–H", `${M.WATER.oh} Å`], ["ângulo H–O–H", `${M.WATER.angle}°`], ['b.p.', "100.0 °C"]] },
  dipole: { text: "Uma molécula de água. O oxigênio é mais eletronegativo, então a densidade eletrônica se desloca para ele: δ− no O, δ+ em cada H. A forma angular impede que os dipolos se cancelem: a molécula é polar.", facts: () => [['δ−', "O, com dois pares de elétrons isolados"], ['δ+', "cada H"]] },
  hbond: { text: "Uma ligação de hidrogênio: um H ligado a um O é atraído por um par isolado no O de outra molécula. Cada uma dura apenas um instante no líquido; sempre há muitas.", facts: s => [["ligações de hidrogênio agora", `${M.hbonds(s.c).length / 3}`], ["desenhada quando H···O é menor que", `${M.WATER.cut} Å`]] },
  ionic: { text: "Cloreto de sódio: Na⁺ (azul) e Cl⁻ (branco) alternados em um retículo cúbico, cada íon cercado por seis do outro tipo. Atrações de Coulomb fortes: alto ponto de fusão, quebradiço.", facts: () => [['m.p.', "801 °C"], ['conducts', "somente fundido ou dissolvido"]] },
  network: { text: "Diamante: cada carbono ligado covalentemente a outros quatro, por todo o cristal. Fundir exigiria romper ligações covalentes.", facts: () => [['m.p.', "≈ 3550 °C"], ['conducts', 'no']] },
  molecular: { text: "Iodo sólido: moléculas de I₂ mantidas no lugar apenas por forças de dispersão. As ligações I–I permanecem intactas quando ele funde.", facts: () => [['m.p.', "114 °C"], ['conducts', 'no']] },
  metallic: { text: "Cobre: um retículo de cátions. As camadas podem deslizar sem romper a ligação, por isso os metais são maleáveis e dúcteis.", facts: () => [['m.p.', "1085 °C"], ['conducts', "sim, no estado sólido"]] },
  electrons: { text: "Os elétrons de valência não pertencem a nenhum átomo. Deslocalizados e móveis, eles conduzem corrente e mantêm os cátions unidos.", facts: () => [['carriers', 'electrons'], ['bonding', 'metallic']] },
  solidbox: { text: "Um sólido: as partículas se tocam e mantêm suas posições, vibrando em torno delas. Forma fixa, volume fixo.", facts: () => [['spacing', 'touching'], ['motion', 'vibration']] },
  liquidbox: { text: "Um líquido: as partículas ainda se tocam, quase tão próximas quanto no sólido, mas passam umas pelas outras. Volume fixo, sem forma fixa.", facts: () => [['spacing', 'touching'], ['motion', "deslizando, rolando"]] },
  gasbox: { text: "Um gás: partículas muito afastadas, movendo-se em linha reta até colidirem entre si ou com uma parede. Ele preenche o recipiente e é facilmente comprimido.", facts: () => [['spacing', "distantes entre si"], ['motion', "voo livre"]] },
  cylinder: { text: `O cilindro contém ${G.n.toFixed(4)} mol de gás: n é fixo, então P depende apenas de T e V.`, facts: () => [['n', `${G.n.toFixed(4)} mol`]] },
  piston: { text: "O êmbolo define o volume. Empurrá-lo a T constante aperta as partículas: mais colisões por segundo em cada centímetro quadrado.", facts: s => [['V', `${M.gasV(s.c).toFixed(3)} L`]] },
  gas: { text: "O gás. Cada colisão com uma parede é um pequeno empurrão; a pressão é a força total deles por área. As partículas ficam mais rápidas quando T aumenta.", facts: s => { const V_ = M.gasV(s.c), T = M.gasT(s.c); return [['V', `${V_.toFixed(3)} L`], ['T', `${n0(T)} K`], ["P = nRT/V", `${M.gasP(G.n, T, V_).toFixed(3)} atm`]]; } },
  cold: { text: "Nitrogênio a 300 K. O pico é a velocidade mais provável; a longa cauda à direita representa as poucas moléculas muito rápidas.", facts: () => [["velocidade mais provável", `${n0(M.vPeak(M.MB.M, 300))} m/s`], ["EC média", `${sci(M.keAvg(300))} J`]] },
  hot: { text: "O mesmo nitrogênio, aquecido. A curva se achata e se desloca para a direita: mais moléculas em alta velocidade, e a energia cinética média é proporcional a T.", facts: s => { const T = M.mbT(s.c); return [['T', `${n0(T)} K`], ["velocidade mais provável", `${n0(M.vPeak(M.MB.M, T))} m/s`], ["EC média", `${sci(M.keAvg(T))} J`]]; } },
  light: { text: "Hélio a 300 K: a mesma energia cinética média do nitrogênio, transportada por partículas sete vezes mais leves e, portanto, mais rápidas.", facts: () => [["massa molar", `${M.MB.He} g/mol`], ["velocidade mais provável", `${n0(M.vPeak(M.MB.He, 300))} m/s`]] },
  ideal: { text: "Um gás ideal: PV/nRT = 1 em qualquer pressão.", facts: () => [['PV/nRT', '1']] },
  co2: { text: "CO₂: polarizável, com fortes forças de dispersão. As atrações vencem primeiro e Z diminui; em alta pressão, o volume das próprias moléculas vence e Z aumenta.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.CO2, p), 3)]]; } },
  he: { text: "Hélio: dois elétrons, quase nenhuma atração. Só aparece o volume dos seus átomos, e Z sobe de forma contínua acima de 1.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.He, p), 3)]]; } },
  cation: { text: "Um íon sódio na água, com os oxigênios voltados para ele: a extremidade δ− de cada água virada para o íon positivo. Atração íon–dipolo.", facts: () => [['ion', 'Na⁺'], ["a água se volta para ele com", "O (δ−)"]] },
  anion: { text: "Um íon cloreto na água, com cada vizinha apontando um hidrogênio para ele: a extremidade δ+ voltada para o íon negativo.", facts: () => [['ion', 'Cl⁻'], ["a água se volta para ele com", "H (δ+)"]] },
  solvent: { text: `O solvente. Em ${E7.mL.toFixed(1)} mL de solução contendo ${M.EX7mol.toFixed(4)} mol de NaCl, a concentração é ${M.EX7M.toFixed(3)} M.`, facts: () => [['[Na⁺]', `${M.EX7M.toFixed(3)} M`], ['[Cl⁻]', `${M.EX7M.toFixed(3)} M`]] },
  beaker: { text: "A fase móvel, subindo por capilaridade. A frente do solvente marca até onde ela chegou.", facts: s => [['front', `${M.chromFront(s.c).toFixed(2)} cm`]] },
  strip: { text: "A fase estacionária: papel de cromatografia, de celulose polar. A linha de base a lápis marca onde a mistura foi aplicada.", facts: () => [['baseline', "acima do nível do solvente"]] },
  spotA: { text: "Componente A: retido com menos força pelo papel, ele acompanha o solvente.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[0].rf * fr).toFixed(2)} cm`], ['R_f', '0.75']]; } },
  spotB: { text: "Componente B: atraído com mais força pelo papel, ele fica para trás.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[1].rf * fr).toFixed(2)} cm`], ['R_f', '0.30']]; } },
  stdA: { text: "A puro na sua própria faixa: o mesmo R_f da mancha A da mistura, então A está na mistura.", facts: () => [['R_f', '0.75']] },
  waterlayer: { text: "Água: polar, com ligações de hidrogênio, densidade 1.00 g/mL. Ela fica separada do hexano.", facts: () => [['IMFs', "ligações de H, dipolo, dispersão"]] },
  hexane: { text: "Hexano, C₆H₁₄: apolar, densidade 0.66 g/mL, por isso flutua na água.", facts: () => [['IMFs', "somente dispersão"]] },
  iodine: { text: "I₂: apolar. As atrações de dispersão com o hexano são parecidas com as que ele tinha no sólido; com a água, elas não conseguem substituir as ligações de hidrogênio da água.", facts: s => [['settled', `${(100 * M.solubU(s.c)).toFixed(0)} %`]] },
  ions: { text: "Na⁺ e Cl⁻: mantidos na água por forças íon–dipolo. O hexano, sem dipolos, não consegue compensar a retirada deles do retículo.", facts: () => [['solvent', 'water']] },
  spectrum: { text: "O espectro eletromagnético em escala logarítmica de comprimento de onda. Cada passo para a esquerda tem dez vezes a frequência e dez vezes a energia por fóton.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['region', M.region(M.specLog(s.c)).name]]; } },
  wave: { text: "A luz, com seu comprimento de onda percorrendo o espectro (desenhado em escala comprimida). E = hc/λ.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['ν', `${sci(M.nu(l))} s⁻¹`], ["E por fóton", `${sci(M.Ephoton(l))} J`]]; } },
  molecule: { text: "O HCl respondendo à luz: micro-ondas o fazem girar, o infravermelho faz a ligação vibrar, o visível e o UV promovem um elétron.", facts: s => [['now', M.region(M.specLog(s.c)).does]] },
  cuvette: { text: `A solução em uma cubeta, com caminho óptico de ${BE.b.toFixed(2)} cm. Mais escura significa mais concentrada, com mais luz absorvida.`, facts: s => { const c = M.beerC(s.c); return [['c', `${sci(c)} M`], ['A', M.absorb(c).toFixed(3)]]; } },
  beam: { text: "A luz da lâmpada entra, a luz transmitida sai. A fração transmitida é 10^(−A).", facts: s => { const A = M.absorb(M.beerC(s.c)); return [['A', A.toFixed(3)], ["% transmitida", `${(100 * M.transmit(A)).toFixed(1)} %`]]; } },
  calib: { text: "Cinco padrões e a reta que passa por eles: A = εbc, uma reta pela origem com inclinação εb.", facts: () => [["inclinação εb", `${sci(BE.eps * BE.b)} M⁻¹`], ['standards', `${BE.stds.length}`]] },
  unknown: { text: "A incógnita: leia sua absorbância até a reta e desça até a concentração, ou divida por εb.", facts: () => [['A', BE.unk.toFixed(3)], ['c', `${sci(M.UNKC)} M`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/substances.mjs
