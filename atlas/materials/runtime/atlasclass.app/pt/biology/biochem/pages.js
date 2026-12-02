// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const H2O = "H<sub>2</sub>O";
const capRows = M.CAP.radii.map(r => [r, M.capHeight(r)]);
const tEnd = M.HEAT.tEnd, TwEnd = M.temp(M.HEAT.cWater, tEnd), TeEnd = M.temp(M.HEAT.cEthanol, tEnd);
const qHeat = M.HEAT.P * tEnd;                                   // J delivered to each liquid
const maltose = M.polymerMass(2), hexa = M.polymerMass(M.POLY.n);
const fatG = M.STORE / M.ENERGY.fat, carbG = M.STORE / M.ENERGY.carb;
const CH = M.CHARGAFF;
const HB = M.HELIX.seq;
const elRow = el => M.CLASSES.map(C => `<td>${C.els.includes(el) ? (el === 'P' && C.key === 'lipid' ? '✓*' : '✓') : ''}</td>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Química da vida", sub: "as moléculas que fazem a vida funcionar",
    body: `
      <p class="lede">Um ser vivo é construído com poucos tipos de átomos, organizados em poucos tipos de moléculas grandes, tudo isso mergulhado em água.</p>
      <p>A figura mostra água líquida. Cada molécula tem um oxigênio (vermelho) e dois hidrogênios (brancos). As ligações azuis são <b>ligações de hidrogênio</b>: atrações fracas entre o hidrogênio de uma molécula e o oxigênio da seguinte. Elas se formam e se rompem o tempo todo enquanto as moléculas se agitam.</p>
      <p>Essas ligações explicam por que a água adere a si mesma e a superfícies, e por que ela resiste a mudanças de temperatura.</p>
      <p>Este capítulo começa pela água, depois passa pelos elementos da vida e pelas reações que unem moléculas pequenas em moléculas grandes. Termina com as quatro classes de macromoléculas biológicas: <b>carboidratos</b>, <b>lipídios</b>, <b>ácidos nucleicos</b> e <b>proteínas</b>. Em cada uma, a ordem e a forma das partes decidem o que a molécula faz.</p>`,
    cam: { target: [ST.water, 0, 0], az: 14, el: 10, dist: 24 }, lit: null, look: {}, scene: 'water',
    fig: "Água líquida",
  },
  {
    kicker: '1.1', title: "A água é polar", sub: "e as ligações de hidrogênio a mantêm unida",
    body: `
      <p class="lede">O oxigênio atrai os elétrons compartilhados com mais força que o hidrogênio. Esse compartilhamento desigual torna a água polar, e a polaridade gera as ligações de hidrogênio.</p>
      <p>Cada ligação O–H na água é uma <b>ligação covalente</b>: os átomos compartilham um par de elétrons. O oxigênio é mais <b>eletronegativo</b> (${M.EN.O} na escala de Pauling, contra ${M.EN.H} do hidrogênio), então os elétrons compartilhados passam mais tempo perto do oxigênio. A ligação é uma <b>ligação covalente polar</b>.</p>
      <p>O resultado é uma <b>carga parcial negativa</b> (δ−) no oxigênio e uma <b>carga parcial positiva</b> (δ+) em cada hidrogênio. A molécula é angular, com ${M.WATER.HOH}°, então as cargas não se anulam: a água é uma <b>molécula polar</b>.</p>
      <p>Uma <b>ligação de hidrogênio</b> é a atração entre um hidrogênio δ+ e um átomo δ− (oxigênio ou nitrogênio) de outra molécula, ou de outra parte da mesma molécula grande. Ela é muito mais fraca que uma ligação covalente. Cada molécula de água pode fazer ligações de hidrogênio com até quatro vizinhas; no líquido, as ligações duram apenas frações de nanossegundo e depois se refazem.</p>
      <table class="data">
        <tr><th></th>${M.HYDRIDES.map(h => `<td>${h.f}</td>`).join('')}</tr>
        <tr><th>massa molar (g/mol)</th>${M.HYDRIDES.map(h => `<td>${h.M}</td>`).join('')}</tr>
        <tr><th>ponto de ebulição (°C)</th>${M.HYDRIDES.map(h => `<td>${f1(h.bp)}</td>`).join('')}</tr>
      </table>
      <p>Moléculas de tamanho parecido, pontos de ebulição muito diferentes. A água ferve ${f1(M.HYDRIDES[0].bp - M.HYDRIDES[3].bp)} °C acima do metano porque a ebulição precisa romper suas ligações de hidrogênio. As ligações de hidrogênio também mantêm unidas as duas fitas do DNA e ajudam a dobrar as proteínas.</p>`,
    cam: { target: [ST.water, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'hbonds', look: {}, scene: 'water',
    fig: "Ligações de hidrogênio se formando e se rompendo",
  },
  {
    kicker: '1.1', title: "Coesão e adesão", sub: "a água puxa a água e também as superfícies",
    body: `
      <p class="lede">As ligações de hidrogênio entre moléculas de água vizinhas dão à água coesão, adesão e tensão superficial.</p>
      <p><b>Coesão</b> é a água aderindo à água: as ligações de hidrogênio mantêm as moléculas unidas. <b>Adesão</b> é a água aderindo a outra superfície polar ou carregada, como o vidro ou a parede celular de uma planta. <b>Tensão superficial</b> é a coesão na superfície: a camada superior de moléculas é puxada para dentro e para os lados, então a superfície age como uma película esticada. Ela sustenta um inseto patinador.</p>
      <p>Na figura, três tubos de vidro estão mergulhados na água. A adesão puxa a água para cima pelo vidro, curvando a superfície (o <b>menisco</b>); a coesão arrasta o resto da coluna atrás dela. Quanto mais estreito o tubo, mais parede há para cada grama de água, e mais alto a água sobe:</p>
      <table class="data">
        <tr><th>raio do tubo (mm)</th>${capRows.map(([r]) => `<td>${r}</td>`).join('')}</tr>
        <tr><th>altura da subida (mm)</th>${capRows.map(([, h]) => `<td>${f1(h)}</td>`).join('')}</tr>
      </table>
      <p>Se o raio cai pela metade, a altura dobra. Essa subida é a <b>capilaridade</b>.</p>
      <p><b>Em uma planta.</b> A água evapora das folhas, e a coluna de água no xilema é puxada para cima atrás dela. A coluna se mantém unida pela coesão e se prende às paredes do xilema pela adesão, de modo que uma árvore pode elevar água dezenas de metros sem bomba.</p>`,
    cam: { target: [ST.cap, 0.5, 0], az: 10, el: 8, dist: 27 }, lit: 'columns', look: {}, scene: 'cap',
    fig: "Ascensão capilar em três tubos",
  },
  {
    kicker: '1.1', title: "A água retém calor", sub: "alto calor específico, alto calor de vaporização",
    body: `
      <p class="lede">O calor precisa romper as ligações de hidrogênio antes de acelerar as moléculas de água. Por isso a água esquenta devagar e só evapora levando embora muito calor.</p>
      <p>O <b>calor específico</b> é a energia necessária para aquecer 1 g de uma substância em 1 °C. O da água é ${M.HEAT.cWater} J/(g·°C), alto para um líquido. Na figura, aquecedores iguais de ${M.HEAT.P} W funcionam por ${tEnd} s sob ${M.HEAT.m} g de água e ${M.HEAT.m} g de etanol, cada um começando a ${M.HEAT.T0} °C:</p>
      <table class="data">
        <tr><th></th><th>calor específico (J/(g·°C))</th><th>após ${tEnd} s (°C)</th></tr>
        <tr><td>água</td><td>${M.HEAT.cWater}</td><td>${f1(TwEnd)}</td></tr>
        <tr><td>etanol</td><td>${M.HEAT.cEthanol}</td><td>${f1(TeEnd)}</td></tr>
      </table>
      <p><b>Exemplo resolvido.</b> Cada líquido recebe ${M.HEAT.P} W × ${tEnd} s = ${qHeat} J. Para a água, Δ<i>T</i> = <i>q</i>/(<i>mc</i>) = ${qHeat}/(${M.HEAT.m} × ${M.HEAT.cWater}) = ${f1(TwEnd - M.HEAT.T0)} °C. O mesmo calor aquece o etanol em ${f1(TeEnd - M.HEAT.T0)} °C.</p>
      <p>Um calor específico alto permite que um organismo, um lago ou uma costa mantenha a temperatura estável enquanto o ar ao redor varia: parte da manutenção da <b>homeostase</b>.</p>
      <p>O <b>calor de vaporização</b> é a energia necessária para evaporar 1 g de líquido. O da água é ${M.VAP.water37} kJ/g à temperatura do corpo (o do etanol, ${M.VAP.ethanol} kJ/g). As moléculas que escapam levam esse calor consigo: é o <b>resfriamento evaporativo</b>. Se uma pessoa de ${M.BODY.mass} kg evapora ${M.BODY.sweat} g de suor, ele leva ${M.BODY.sweat} × ${M.VAP.water37} = ${Math.round(M.sweatHeat)} kJ, o suficiente para resfriar o corpo em cerca de ${f1(M.sweatCool)} °C.</p>`,
    cam: { target: [ST.heat - 0.2, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'heatWater', look: {}, scene: 'heat',
    fig: "O mesmo calor, dois líquidos",
  },
  {
    kicker: '1.2', title: "Os elementos da vida", sub: "átomos do ambiente, incorporados a novas moléculas",
    body: `
      <p class="lede">Um organismo constrói suas moléculas com átomos que absorve. Carbono, hidrogênio e oxigênio formam a maior parte de toda molécula biológica; nitrogênio, fósforo e enxofre entram em algumas classes e em outras não.</p>
      <table class="data">
        <tr><th></th>${M.CLASSES.map(C => `<th>${C.name.toLowerCase()}</th>`).join('')}</tr>
        ${M.ELEMS.map(el => `<tr><td>${el}</td>${elRow(el)}</tr>`).join('')}
      </table>
      <p>* O fósforo está nos <b>fosfolipídios</b>, os lipídios das membranas (cujas cabeças muitas vezes também têm nitrogênio); gorduras e esteroides têm só C, H e O.</p>
      <ul>
        <li>O <b>nitrogênio</b> está nas proteínas (todo aminoácido tem um grupo amina) e nos ácidos nucleicos (toda base).</li>
        <li>O <b>fósforo</b> está nos ácidos nucleicos (o fosfato de cada nucleotídeo) e nos fosfolipídios. Proteínas e carboidratos não têm.</li>
        <li>O <b>enxofre</b> está nas proteínas (nos grupos R de dois aminoácidos), mas não nos ácidos nucleicos.</li>
      </ul>
      <p>Essa diferença é uma ferramenta. Um marcador de enxofre radioativo marca as proteínas de uma célula e não o DNA; o fósforo radioativo marca o DNA e o RNA e não as proteínas.</p>
      <p>Os átomos vêm do ambiente: uma planta obtém carbono do CO<sub>2</sub>, hidrogênio e oxigênio da água, e nitrogênio, fósforo e enxofre de íons do solo. Um animal os obtém na comida. Em massa, um ser humano é ${M.BODY_PCT.slice(0, 4).map(([e, p]) => `${p}% ${e}`).join(', ')}.</p>`,
    cam: { target: [ST.elem, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'build', look: {}, scene: 'elem',
    fig: "Os elementos de cada classe",
  },
  {
    kicker: '1.3', title: "Construindo e quebrando polímeros", sub: "síntese por desidratação e hidrólise",
    body: `
      <p class="lede">As grandes moléculas biológicas são <b>polímeros</b>: cadeias de subunidades pequenas, os <b>monômeros</b>, unidas por ligações covalentes. Cada ligação se forma pela remoção de uma molécula de água e se rompe pela adição de uma.</p>
      <p><b>Síntese por desidratação.</b> Um grupo hidroxila (–OH) sai de um monômero e um hidrogênio sai do outro. Os dois monômeros se ligam por ligação covalente, e o OH e o H saem juntos como uma ${H2O}. Unir muitos monômeros assim é a <b>polimerização</b>.</p>
      <p>A <b>hidrólise</b> (“quebra pela água”) é o inverso. A água é adicionada na ligação entre dois monômeros: o H vai para um monômero, o OH para o outro, e a ligação covalente se rompe. A digestão é hidrólise.</p>
      <p>A figura mostra o mesmo filme para a frente (água sai) e para trás (água entra). Uma cadeia de <i>n</i> monômeros tem <i>n</i> − 1 ligações; portanto liberou <i>n</i> − 1 moléculas de água ao se formar e absorve <i>n</i> − 1 para se desfazer.</p>
      <p><b>Exemplo resolvido.</b> A glicose tem massa molar de ${M.MASS.glucose} g/mol; a água, ${M.MASS.water}. Duas glicoses unidas: 2 × ${M.MASS.glucose} − ${M.MASS.water} = ${f2(maltose)} g/mol. A cadeia de ${M.POLY.n} na figura: ${M.POLY.n} × ${M.MASS.glucose} − ${M.POLY.n - 1} × ${M.MASS.water} = ${f2(hexa)} g/mol.</p>
      <p>As células usam enzimas para acelerar as duas reações. Construir polímeros exige energia; a hidrólise a libera.</p>`,
    cam: { target: [ST.poly, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'released', look: {}, scene: 'poly',
    fig: "Água sai, água entra",
  },
  {
    kicker: '1.4', title: "Carboidratos", sub: "açúcares e cadeias de açúcares",
    body: `
      <p class="lede">Os <b>monossacarídeos</b>, açúcares simples como a glicose e a frutose, são os monômeros dos carboidratos. Ligações covalentes os unem em <b>polissacarídeos</b>, carboidratos complexos que podem ser lineares ou ramificados.</p>
      <p>Dois monossacarídeos formam um <b>dissacarídeo</b> (sacarose, lactose, maltose); centenas a milhares formam um polissacarídeo. Os carboidratos são feitos apenas de C, H e O.</p>
      <p>A forma segue a função:</p>
      <table class="data">
        <tr><th>polissacarídeo</th><th>forma</th><th>função</th></tr>
        <tr><td>celulose</td><td>linear</td><td>paredes celulares das plantas: as cadeias ficam lado a lado, unidas por ligações de hidrogênio em fibras resistentes</td></tr>
        <tr><td>amido</td><td>linear e ramificado</td><td>reserva de energia nas plantas</td></tr>
        <tr><td>glicogênio</td><td>muito ramificado</td><td>reserva de energia nos animais (fígado, músculo)</td></tr>
        <tr><td>quitina</td><td>linear</td><td>paredes celulares de fungos, exoesqueletos de insetos</td></tr>
      </table>
      <p>Na figura, as duas cadeias adicionam um açúcar por extremidade em crescimento a cada passo. A cadeia linear tem uma extremidade. A cadeia ramificada tem uma extremidade em cada ramo; assim, no mesmo tempo, ganha muito mais açúcares, e uma enzima pode retirá-los com a mesma rapidez. Por isso o glicogênio, muito ramificado, é a reserva a que o animal recorre com urgência.</p>
      <p>Até uma pequena mudança na forma como os monômeros se ligam muda a molécula: os humanos digerem amido, mas nenhuma enzima humana hidrolisa a celulose.</p>`,
    cam: { target: [ST.carb - 0.1, -0.3, 0], az: 0, el: 5, dist: 29 }, lit: 'branched', look: {}, scene: 'carb',
    fig: "Uma extremidade ou muitas",
  },
  {
    kicker: '1.5', title: "Gorduras saturadas e insaturadas", sub: "como uma dobra na cauda faz a gordura derreter",
    body: `
      <p class="lede">Os <b>lipídios</b> são moléculas em sua maioria apolares e <b>hidrofóbicas</b>: não se misturam com a água. O que um lipídio faz depende de como suas partes estão organizadas.</p>
      <p>Muitos lipídios são construídos a partir de <b>ácidos graxos</b>: longas cadeias de hidrocarboneto com um grupo carboxila em uma extremidade. Uma gordura (um <b>triglicerídeo</b>) é formada por três ácidos graxos unidos ao glicerol por síntese por desidratação.</p>
      <p>Um ácido graxo <b>saturado</b> tem só ligações simples entre seus carbonos: contém o máximo de hidrogênios possível e sua cadeia é reta. Um ácido graxo <b>insaturado</b> tem pelo menos uma ligação dupla carbono–carbono, que cria uma dobra na cadeia. Quanto mais ligações duplas, mais insaturado ele é.</p>
      <p>Cadeias retas se empacotam bem e se atraem ao longo de todo o comprimento; por isso as gorduras saturadas são sólidas à temperatura ambiente (manteiga, banha). Cadeias dobradas não se empacotam, então as gorduras insaturadas são líquidas (azeite). Quatro ácidos graxos de 18 carbonos:</p>
      <table class="data">
        <tr><th>ácido graxo</th><th>ligações C=C</th><th>ponto de fusão (°C)</th></tr>
        ${M.FATTY.map(F => `<tr><td>${F.name}</td><td>${F.db}</td><td>${f1(F.mp)}</td></tr>`).join('')}
      </table>
      <p>Quanto mais insaturado é um lipídio, mais líquido ele fica em dada temperatura. Membranas ricas em caudas insaturadas permanecem fluidas no frio.</p>`,
    cam: { target: [ST.fat + 1.2, 0.5, 0], az: 0, el: 5, dist: 34 }, lit: 'double', look: {}, scene: 'fat',
    fig: "Caudas retas se empacotam; caudas dobradas, não",
  },
  {
    kicker: '1.5', title: "O que os lipídios fazem", sub: "armazenam energia, sinalizam e constroem membranas",
    body: `
      <p class="lede">Gorduras, esteroides e fosfolipídios são todos lipídios, e cada um tem uma função diferente.</p>
      <p>As <b>gorduras</b> armazenam energia e apoiam o funcionamento da célula; sob a pele dos mamíferos, também isolam termicamente. Um grama de gordura fornece cerca de ${M.ENERGY.fat} kJ, mais que o dobro dos ${M.ENERGY.carb} kJ de um grama de carboidrato. Para armazenar ${M.STORE} kJ são necessários ${Math.round(fatG)} g de gordura, mas ${Math.round(carbG)} g de carboidrato.</p>
      <p>Os <b>esteroides</b> são lipídios formados por quatro anéis de carbono fundidos. Muitos são hormônios (testosterona, estrogênio, cortisol) que regulam o crescimento e o desenvolvimento, o metabolismo energético e a homeostase.</p>
      <p>O <b>colesterol</b> é um esteroide que fica entre as caudas das membranas das células animais (azul na figura) e lhes dá estabilidade estrutural.</p>
      <p>Um <b>fosfolipídio</b> tem duas caudas de ácido graxo e uma cabeça que carrega um grupo fosfato. A cabeça é polar, <b>hidrofílica</b>; as caudas são apolares, hidrofóbicas. Uma molécula com os dois tipos de extremidade é <b>anfipática</b>.</p>
      <p>Na água, os fosfolipídios se reúnem em uma <b>bicamada lipídica</b>: duas camadas, com as cabeças voltadas para a água de cada lado e as caudas escondidas no meio. A membrana plasmática de toda célula, e as membranas de suas organelas, é uma bicamada assim. Pequenas moléculas apolares podem atravessar seu interior; íons e grandes moléculas polares não.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 8, el: 6, dist: 31 }, lit: 'heads', look: {}, scene: 'bilayer',
    fig: "Uma bicamada de fosfolipídios",
  },
  {
    kicker: '1.6', title: "Ácidos nucleicos", sub: "uma fita de nucleotídeos, com duas extremidades diferentes",
    body: `
      <p class="lede">O DNA e o RNA armazenam informação biológica como uma sequência de monômeros chamados <b>nucleotídeos</b>.</p>
      <p>Todo nucleotídeo tem três partes:</p>
      <ul>
        <li>um <b>açúcar</b> de cinco carbonos: a <b>desoxirribose</b> no DNA e a <b>ribose</b> no RNA;</li>
        <li>um grupo <b>fosfato</b>;</li>
        <li>uma <b>base nitrogenada</b>: adenina (A), guanina (G), citosina (C) e timina (T) no DNA, ou uracila (U) no RNA.</li>
      </ul>
      <p>Ligações covalentes unem o fosfato de um nucleotídeo ao açúcar do seguinte, formando um <b>esqueleto açúcar–fosfato</b> com as bases voltadas para fora. A ordem das bases ao longo dele é a informação.</p>
      <p>A fita tem direção. Os carbonos dos açúcares são numerados, e as duas extremidades são diferentes: a <b>extremidade 5′</b> (“cinco linha”) tem um fosfato livre no carbono 5′ do açúcar; a <b>extremidade 3′</b> tem uma hidroxila livre no carbono 3′ do açúcar.</p>
      <p>Quando um ácido nucleico é sintetizado, cada novo nucleotídeo se liga à <b>extremidade 3′</b> da fita em crescimento, como na figura. Assim, as fitas sempre crescem no sentido 5′ → 3′, e a sequência é escrita nesse sentido: 5′-${M.STRAND.seq}-3′.</p>`,
    cam: { target: [ST.strand - 0.4, 0, 0], az: 10, el: 5, dist: 26 }, lit: 'incoming', look: {}, scene: 'strand',
    fig: "Uma fita cresce pela extremidade 3′",
  },
  {
    kicker: '1.6', title: "A dupla hélice", sub: "fitas antiparalelas, bases pareadas",
    body: `
      <p class="lede">O DNA são duas fitas enroladas em uma <b>dupla hélice</b>, que correm em sentidos opostos e são mantidas juntas por ligações de hidrogênio entre suas bases.</p>
      <p>As fitas são <b>antiparalelas</b>: uma segue 5′ → 3′ subindo pela hélice, a outra segue 5′ → 3′ descendo. Os esqueletos açúcar–fosfato ficam por fora; as bases se pareiam no meio.</p>
      <p>O pareamento é específico. A <b>adenina pareia com a timina</b> (A–T), por duas ligações de hidrogênio; a <b>guanina pareia com a citosina</b> (G–C), por três. Assim, cada fita determina a sequência da outra: elas são <b>complementares</b>. No RNA, a adenina pareia com a uracila (A–U).</p>
      <p>Como A sempre pareia com T e G com C, o DNA de fita dupla tem tanto A quanto T e tanto G quanto C. Chargaff mediu o DNA humano:</p>
      <table class="data">
        <tr><th>base</th><td>A</td><td>T</td><td>G</td><td>C</td></tr>
        <tr><th>% molar</th><td>${CH.A}</td><td>${CH.T}</td><td>${CH.G}</td><td>${CH.C}</td></tr>
      </table>
      <p><b>Exemplo resolvido.</b> Se uma amostra de DNA tem 30% de A, ela também tem 30% de T; os outros 40% são G e C em partes iguais, 20% cada.</p>
      <p>Os ${HB.length} pares da figura, ${HB}, são ${f1(M.gcPercent(HB))}% G–C, unidos por ${M.hbTotal(HB)} ligações de hidrogênio. Mais pares G–C significam mais ligações de hidrogênio e uma temperatura mais alta para separar as fitas.</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>açúcar</td><td>desoxirribose</td><td>ribose</td></tr>
        <tr><td>bases</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>fitas</td><td>geralmente duas</td><td>geralmente uma</td></tr>
      </table>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 23 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "A dupla hélice",
  },
  {
    kicker: '1.7', title: "Proteínas: cadeias de aminoácidos", sub: "ligações peptídicas e grupos R",
    body: `
      <p class="lede">Uma proteína é uma ou mais cadeias lineares de <b>aminoácidos</b>, unidos por <b>ligações peptídicas</b> covalentes. Uma cadeia é um <b>polipeptídio</b>.</p>
      <p>Todo aminoácido tem um carbono central ligado a quatro grupos: um hidrogênio, um <b>grupo amina</b> (–NH<sub>2</sub>), um <b>grupo carboxila</b> (–COOH) e um <b>grupo R</b> (cadeia lateral) variável. Os vinte aminoácidos diferem apenas nos grupos R.</p>
      <p>Uma ligação peptídica se forma por síntese por desidratação entre a carboxila de um aminoácido e a amina do seguinte, liberando uma ${H2O}. A cadeia tem uma <b>extremidade N-terminal</b> (uma amina livre) e uma <b>extremidade C-terminal</b> (uma carboxila livre), e cresce pela extremidade C-terminal, como na figura.</p>
      <p>Os grupos R se dividem em três tipos segundo a propriedade química:</p>
      <table class="data">
        <tr><th>grupo R</th><th>comportamento na água</th></tr>
        <tr><td>apolar (cinza)</td><td>hidrofóbico: agrupa-se longe da água</td></tr>
        <tr><td>polar (azul)</td><td>hidrofílico: faz ligações de hidrogênio com a água</td></tr>
        <tr><td>carregado, iônico (vermelho)</td><td>hidrofílico: atrai cargas opostas</td></tr>
      </table>
      <p>A forma como os grupos R interagem determina a forma, e portanto a função, de cada região da proteína.</p>
      <p><b>Exemplo resolvido.</b> Um polipeptídio de 300 aminoácidos tem 299 ligações peptídicas; com resíduos de cerca de ${M.RESIDUE.avg} dáltons em média, ele tem massa de cerca de 300 × ${M.RESIDUE.avg} = ${300 * M.RESIDUE.avg / 1000} kDa.</p>`,
    cam: { target: [ST.peptide + 0.4, -0.2, 0], az: 0, el: 5, dist: 31 }, lit: 'rgroups', look: {}, scene: 'peptide',
    fig: "Um polipeptídio cresce",
  },
  {
    kicker: '1.7', title: "Quatro níveis de estrutura das proteínas", sub: "primária, secundária, terciária, quaternária",
    body: `
      <p class="lede">A sequência de aminoácidos determina como a cadeia se dobra, e a forma dobrada determina o que a proteína faz.</p>
      <p>A <b>estrutura primária</b> é a sequência de aminoácidos, mantida por ligações peptídicas. Ela determina todos os níveis acima.</p>
      <p>A <b>estrutura secundária</b> é o dobramento local, mantido por ligações de hidrogênio entre átomos do <b>esqueleto</b> (não dos grupos R): espirais chamadas <b>α-hélices</b> e <b>folhas β pregueadas</b>.</p>
      <p>A <b>estrutura terciária</b> é a forma tridimensional de toda a cadeia, mantida por interações entre grupos R: ligações de hidrogênio, <b>interações hidrofóbicas</b> (grupos R apolares agrupados no interior, longe da água), ligações iônicas entre grupos R carregados e <b>pontes dissulfeto</b> covalentes entre duas cisteínas (em vermelho na figura).</p>
      <p>A <b>estrutura quaternária</b> é o arranjo de dois ou mais polipeptídios em uma só proteína. A hemoglobina tem quatro: duas cadeias α de ${M.HEMOGLOBIN.alpha} aminoácidos e duas cadeias β de ${M.HEMOGLOBIN.beta}.</p>
      <p>Os quatro níveis juntos dão à proteína sua função. Calor, pH extremo ou certas substâncias químicas rompem as ligações fracas dos níveis superiores, e a proteína se desdobra e deixa de funcionar: ela está <b>desnaturada</b>. As ligações peptídicas da estrutura primária permanecem.</p>
      <p>Mude um aminoácido e o dobramento pode mudar. Na hemoglobina da anemia falciforme, um único grupo R carregado é trocado por um apolar, e a proteína adere às vizinhas.</p>`,
    cam: { target: [ST.fold, 0.2, 0], az: 12, el: 8, dist: 30 }, lit: 'chainA', look: {}, scene: 'fold',
    fig: "Uma proteína se dobra e depois se desnatura",
  },
];

const W = M.WATER;
export const PLATES = {
  waters: { text: "Água líquida: moléculas se agitando e rodopiando, cada uma ligada por ligações de hidrogênio a algumas de suas vizinhas a cada instante.", facts: () => [["distância O–O", `cerca de ${W.OO} Å`], ["ligações de H por molécula", "até 4"]] },
  water: { text: "Uma molécula de água. Duas ligações covalentes polares O–H, formando um ângulo de 104.5°. O oxigênio puxa os elétrons compartilhados para si, e por isso tem carga parcial negativa, e cada hidrogênio, carga parcial positiva.", facts: () => [["ligação O–H", `${W.OH} Å`], ["ângulo H–O–H", `${W.HOH}°`], ["eletronegatividade de O, H", `${M.EN.O}, ${M.EN.H}`]] },
  hbonds: { text: "Ligações de hidrogênio: cada uma liga o hidrogênio δ+ de uma molécula ao oxigênio δ− de outra. São fracas e de curta duração, mas são tantas que juntas mantêm a água líquida unida.", facts: () => [["em vista agora", `${LIVE.hb}`], ["desenhada quando H···O é menor que", `${W.hbMax} Å`]] },
  dish: { text: "O reservatório. A água de cada tubo é contínua com ele.", facts: () => [] },
  tubes: { text: "O vidro é polar, por isso a água adere a ele. Quanto mais estreito o tubo, maior a quantidade de vidro por grama de água no interior.", facts: () => M.CAP.radii.map(r => [`raio ${r} mm`, `sobe ${f1(M.capHeight(r))} mm`]) },
  columns: { text: "A adesão puxa a água para cima pelo vidro na borda; a coesão puxa o resto da coluna atrás dela, até o peso da coluna equilibrar a força de tração.", facts: s => M.CAP.radii.map(r => [`r = ${r} mm`, `${f1(M.capHeight(r) * M.capRise(s.c))} mm`]) },
  heatWater: { text: "Água: 4.18 joules elevam 1 °C a temperatura de um grama. Grande parte do calor é usada para romper ligações de hidrogênio, e não para acelerar as moléculas, por isso a temperatura sobe devagar.", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ["calor fornecido", `${Math.round(M.HEAT.P * t)} J`], ['temperature', `${f1(M.temp(M.HEAT.cWater, t))} °C`]]; } },
  heatEthanol: { text: "Etanol: menos ligações de hidrogênio por molécula, calor específico menor. O mesmo calor o aquece cerca de 1.7 vez mais.", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ['temperature', `${f1(M.temp(M.HEAT.cEthanol, t))} °C`]]; } },
  tiles: { text: "Os seis elementos que compõem a maior parte da massa dos seres vivos. Cada um vem do ambiente: o carbono, do CO₂; o nitrogênio, o fósforo e o enxofre, de íons no solo ou na água, ou do alimento.", facts: () => M.BODY_PCT.map(([e, p]) => [`${e}, % da massa corporal`, `${p}`]) },
  build: { text: "Cada classe de macromoléculas usa seu próprio conjunto de elementos. Observe quais blocos enviam átomos: P somente para ácidos nucleicos e fosfolipídios, S somente para proteínas.", facts: s => { const C = M.CLASSES[M.elemClass(s.c)]; return [["sendo construído agora", C.name.toLowerCase()], ['elements', C.els.join(', ') + (C.note ? ` (${C.note})` : '')]]; } },
  monomers: { text: "Monômeros: as subunidades de que um polímero é construído. Cada um aqui tem um –OH em uma extremidade e um –H em um oxigênio na outra.", facts: s => [["na cadeia", `${M.polyJoined(s.c) + 1}`]] },
  released: { text: "Água. A síntese por desidratação retira um OH de um monômero e um H do seguinte: uma água para cada ligação formada. A hidrólise gasta uma água para cada ligação rompida.", facts: s => [['reaction', M.polyBuilding(s.c) ? "síntese por desidratação" : 'hydrolysis'], ['bonds', `${M.polyJoined(s.c)}`], ["água liberada até agora", `${M.polyJoined(s.c)}`]] },
  links: { text: "As ligações covalentes entre monômeros, cada uma por meio de um oxigênio. Formadas pela remoção de água, rompidas pela adição dela.", facts: s => [['bonds', `${M.polyJoined(s.c)}`]] },
  linear: { text: "Um polissacarídeo linear, como a celulose. Uma única extremidade em crescimento: um açúcar adicionado por etapa.", facts: () => [['sugars', `${LIVE.lin}`], ['ends', '1']] },
  branched: { text: "Um polissacarídeo ramificado, como o glicogênio. Toda ramificação tem uma extremidade, e toda extremidade pode ganhar ou perder um açúcar de imediato.", facts: () => [['sugars', `${LIVE.br}`], ['ends', `${LIVE.ends}`]] },
  saturated: { text: "Ácidos graxos saturados: só ligações simples, cadeias retas. Eles se empacotam bem, por isso as gorduras feitas deles são sólidas à temperatura ambiente.", facts: () => [["ligações C=C", '0'], ["o ácido esteárico derrete a", `${M.FATTY[0].mp} °C`]] },
  unsaturated: { text: "Ácidos graxos insaturados: cada um tem uma ligação dupla que dobra a cadeia. Eles não se empacotam, por isso a gordura continua líquida.", facts: () => [["ligações C=C", "1 cada"], ["o ácido oleico derrete a", `${M.FATTY[1].mp} °C`]] },
  double: { text: "Uma ligação dupla carbono–carbono cis. Ela não gira, então a cadeia permanece dobrada ali.", facts: () => [["dobra (desenhada)", `${M.KINK}°`]] },
  heads: { text: "As cabeças têm um grupo fosfato e são polares, por isso ficam voltadas para a água nos dois lados da membrana.", facts: () => [["por fosfolipídio", "uma cabeça, duas caudas"]] },
  tails: { text: "Duas caudas de ácido graxo por fosfolipídio, apolares. Escondidas da água no meio da bicamada. Caudas insaturadas dobradas mantêm a membrana fluida.", facts: () => [] },
  chol: { text: "Colesterol, um esteroide. Sua pequena hidroxila fica entre as cabeças; seus anéis rígidos, entre as caudas, dando estabilidade à membrana de uma célula animal.", facts: () => [] },
  bwater: { text: "Água nos dois lados: o citoplasma por dentro e o líquido por fora da célula.", facts: () => [] },
  phosphates: { text: "Os fosfatos ligam um açúcar ao outro: o carbono 3′ de um ao carbono 5′ do seguinte. Junto com os açúcares, formam o esqueleto.", facts: s => [["nucleotídeos adicionados", `${M.strandCycle(s.c)}`]] },
  sugars: { text: "Desoxirribose, um açúcar de cinco carbonos. Seu carbono 5′ tem o fosfato; seu carbono 3′ tem a hidroxila à qual o próximo nucleotídeo se liga.", facts: () => [["no RNA", 'ribose']] },
  bases: { text: "As bases carregam a informação: a sequência ao longo da fita.", facts: () => [["sequência (repetida)", `5′-${M.STRAND.seq}-3′`]] },
  incoming: { text: "O próximo nucleotídeo. Ele se liga à hidroxila 3′ livre no topo da fita, por isso a fita cresce no sentido 5′ → 3′.", facts: s => [["próxima base", M.STRAND.seq[(M.strandCycle(s.c) + 1) % 8]]] },
  strand1: { text: "Uma fita: um esqueleto de açúcar e fosfato com as bases voltadas para dentro, no sentido 5′ → 3′ ao longo da hélice.", facts: () => [['sequence', `5′-${HB}-3′`]] },
  strand2: { text: "A outra fita, complementar e antiparalela: 5′ → 3′ descendo pela hélice.", facts: () => [['sequence', `5′-${[...HB].reverse().map(b => M.PAIR[b]).join('')}-3′`]] },
  pairs: { text: "Pares de bases: A com T por duas ligações de hidrogênio (as esferas brancas), G com C por três.", facts: () => [["pares de bases", `${HB.length}`], ['G–C', `${f1(M.gcPercent(HB))}%`], ["ligações de hidrogênio", `${M.hbTotal(HB)}`], ["por volta", `${M.HELIX.perTurn} bp`]] },
  backbone: { text: "O esqueleto repete nitrogênio do grupo amino, carbono central e carbono do grupo carboxila. As ligações peptídicas (vermelhas) unem o carbono da carboxila de um aminoácido ao nitrogênio do seguinte.", facts: s => [["aminoácidos adicionados", `${M.peptideCycle(s.c)}`]] },
  rgroups: { text: "Os grupos R, um por aminoácido: o que torna cada um dos vinte diferente. Cinza apolar, azul polar, vermelho carregado.", facts: () => Object.entries(M.RCLASS).map(([k, v]) => [{ N: 'grey', P: 'blue', C: 'red' }[k], v]) },
  pwater: { text: "Cada ligação peptídica se forma por síntese por desidratação: uma molécula de água por ligação.", facts: () => [] },
  incomingAA: { text: "O próximo aminoácido. Seu grupo amino se liga à carboxila na extremidade C-terminal da cadeia.", facts: () => [] },
  chainA: { text: "Um polipeptídio. Sua sequência é a estrutura primária; ele se enrola e pregueia (secundária), dobra-se em uma única forma (terciária) e aqui se une a uma segunda cadeia (quaternária).", facts: s => [['now', M.FOLD.names[M.foldStage(s.c)]], ["aminoácidos", `${M.FOLD.n}`]] },
  chainB: { text: "Um segundo polipeptídio. Duas ou mais cadeias em uma proteína formam sua estrutura quaternária.", facts: () => [] },
  hbonds2: { text: "Ligações de hidrogênio entre átomos do esqueleto: a cada quatro aminoácidos na hélice e entre as duas fitas da folha. Elas formam a estrutura secundária.", facts: () => [] },
  disulfide: { text: "Uma ponte dissulfeto: ligação covalente entre os átomos de enxofre de dois grupos R de cisteína, um dos tipos de ligação que mantêm a estrutura terciária.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/biochem.mjs
