// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const day = s => M.cycDay(s.c);

export const PAGES = [
  {
    kicker: "Capítulo 12", title: "Reprodução", sub: "produzindo novos organismos, de forma sexuada e assexuada",
    body: `
      <p class="lede">Todo organismo vivo descende de uma linhagem ininterrupta de ancestrais que conseguiram se reproduzir. Este capítulo trata de como.</p>
      <p>Na figura, espermatozoides (azul) nadam em direção a um óvulo (vermelho). Só um vai fertilizá-lo, e a célula resultante carrega um conjunto de cromossomos de cada genitor.</p>
      <p>O capítulo começa com o motivo de a reprodução sexuada precisar da <b>meiose</b>, depois passa aos sistemas reprodutores humanos, ao óvulo e ao espermatozoide e aos hormônios que comandam o <b>ciclo menstrual</b>. Em seguida, a fertilização e a FIV, e a mesma história nas plantas com flores: polinização, fertilização, sementes e germinação. Duas páginas HL encerram o capítulo: os hormônios da gravidez e a retroalimentação positiva que impulsiona o parto.</p>`,
    cam: { target: [ST.open + 0.3, 0.2, 0], az: 8, el: 10, dist: 30 }, lit: 'sperm', look: {}, scene: 'open',
    fig: "Espermatozoides nadando até um óvulo",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Reprodução sexuada e assexuada", sub: "um genitor ou dois",
    body: `
      <p class="lede">Na reprodução <b>assexuada</b>, um genitor produz descendentes por mitose, de modo que eles são geneticamente idênticos a ele e entre si: <b>clones</b>. Na reprodução <b>sexuada</b>, dois gametas se fundem, e os descendentes diferem dos dois genitores e entre si.</p>
      <table class="data">
        <tr><th></th><th>assexuada</th><th>sexuada</th></tr>
        <tr><td>genitores</td><td>um</td><td>geralmente dois</td></tr>
        <tr><td>divisão celular</td><td>mitose</td><td>meiose para produzir gametas</td></tr>
        <tr><td>descendentes</td><td>idênticos</td><td>geneticamente variados</td></tr>
        <tr><td>rapidez</td><td>rápida: todo indivíduo pode se reproduzir</td><td>mais lenta: precisa de um parceiro, e só metade tem descendentes diretamente</td></tr>
      </table>
      <p>A reprodução assexuada é rápida e não precisa de parceiro, e um organismo bem adaptado a um lugar estável transmite essa adaptação sem alteração. Exemplos: bactérias se dividindo, leveduras brotando, estolhos de morangueiro, pulgões no verão.</p>
      <p>A reprodução sexuada é mais lenta e mais cara, mas a <b>variação</b> que ela produz significa que alguns descendentes podem sobreviver a uma mudança no ambiente, como uma nova doença, que mataria uma população de clones. Essa é a explicação usual para ela ser tão comum.</p>`,
    cam: { target: [ST.modes + 0.25, 0.4, 0], az: 0, el: 8, dist: 35 }, lit: 'sexual', look: {}, scene: 'modes',
    fig: "Clones e uma nova mistura",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Meiose na reprodução sexuada", sub: "reduzindo o número de cromossomos à metade",
    body: `
      <p class="lede">Se duas células diploides simplesmente se fundissem, o número de cromossomos dobraria a cada geração. A <b>meiose</b> evita isso: ela reduz o número à metade, de modo que os gametas são <b>haploides</b> e a fertilização restaura o número diploide.</p>
      <div class="eq">${tex(String.raw`\underbrace{n}_{\text{egg}} + \underbrace{n}_{\text{sperm}} = \underbrace{2n}_{\text{zygote}}\qquad n = ${M.HUMAN.n}\ \text{in humans}`)}</div>
      <p>Na figura, uma célula com ${M.MEI.pairs} pares de <b>cromossomos homólogos</b> (vermelho da mãe, azul do pai) se divide duas vezes:</p>
      <ul>
        <li><b>Meiose I</b>: os homólogos se emparelham e trocam segmentos (<b>crossing-over</b>), e depois os pares se separam. Cada par se alinha de forma independente dos outros, então qual homólogo vai para qual célula é aleatório: <b>segregação independente</b>.</li>
        <li><b>Meiose II</b>: as cromátides-irmãs de cada cromossomo se separam, originando quatro células haploides.</li>
      </ul>
      <p>Só a segregação independente já dá 2<sup>n</sup> tipos de gameta. Para os humanos:</p>
      <div class="eq">${tex(String.raw`2^{${M.HUMAN.n}} = ${big(M.COMBOS).replace(/,/g, '{,}')}`)}</div>
      <p>e dois genitores podem produzir cerca de ${f(M.ZYGOTES / 1e13, 1)} × 10<sup>13</sup> zigotos diferentes, antes de o crossing-over acrescentar mais. A fertilização aleatória, ou seja, qual espermatozoide encontra qual óvulo, multiplica a variedade de novo.</p>`,
    cam: { target: [ST.meiosis, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "Meiose: dois pares de homólogos",
  },
  {
    kicker: "D3.1 · IB Biology", title: "O sistema reprodutor masculino", sub: "produzir espermatozoides e levá-los até o óvulo",
    body: `
      <p class="lede">O sistema masculino produz espermatozoides em números enormes, os guarda, acrescenta líquido a eles e os entrega ao sistema feminino.</p>
      <table class="data">
        <tr><th>parte</th><th>função</th></tr>
        <tr><td>testículo</td><td>produz espermatozoides por meiose em seus túbulos e secreta testosterona</td></tr>
        <tr><td>escroto</td><td>mantém os testículos fora do corpo, cerca de ${f(M.SCROTUM.body - M.SCROTUM.testes, 1)} °C mais frios, o que a produção de espermatozoides exige</td></tr>
        <tr><td>epidídimo</td><td>um tubo enrolado onde os espermatozoides amadurecem e são armazenados</td></tr>
        <tr><td>ducto deferente</td><td>leva os espermatozoides até a uretra na ejaculação</td></tr>
        <tr><td>vesícula seminal e próstata</td><td>acrescentam líquido: frutose para dar energia, muco e uma substância alcalina que neutraliza o ácido vaginal; espermatozoides mais líquido são o <b>sêmen</b></td></tr>
        <tr><td>uretra e pênis</td><td>levam o sêmen (e, em outros momentos, a urina) para fora do corpo</td></tr>
      </table>
      <p>Na figura, os espermatozoides saem de um testículo, passam pelo epidídimo e pelo ducto deferente, recebem líquido onde o ducto encontra a uretra e saem pelo pênis.</p>
      <p>A <b>testosterona</b>, produzida pelos testículos, inicia o desenvolvimento do sistema masculino antes do nascimento, causa as mudanças da puberdade e mantém a produção de espermatozoides.</p>`,
    cam: { target: [ST.male + 0.1, -0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'testis', look: {}, scene: 'male',
    fig: "O sistema reprodutor masculino",
  },
  {
    kicker: "D3.1 · IB Biology", title: "O sistema reprodutor feminino", sub: "óvulos e um lugar para o embrião se desenvolver",
    body: `
      <p class="lede">O sistema feminino libera óvulos, recebe espermatozoides e, se um óvulo é fertilizado, abriga e alimenta o embrião por nove meses.</p>
      <table class="data">
        <tr><th>parte</th><th>função</th></tr>
        <tr><td>ovário</td><td>os folículos amadurecem ali; um libera um óvulo a cada ciclo; secreta estradiol e progesterona</td></tr>
        <tr><td>tuba uterina</td><td>capta o óvulo e o leva até o útero por cílios e músculo; a fertilização acontece aqui</td></tr>
        <tr><td>útero</td><td>uma parede muscular espessa em volta de um revestimento, o <b>endométrio</b>, onde um embrião se implanta</td></tr>
        <tr><td>colo do útero</td><td>a parte inferior do útero; mantém o feto dentro até o parto</td></tr>
        <tr><td>vagina</td><td>recebe o pênis e os espermatozoides; o canal do parto</td></tr>
      </table>
      <p>Na figura, um folículo no ovário direito incha e se rompe (<b>ovulação</b>), o óvulo é levado para a tuba uterina e o que resta do folículo se torna o <b>corpo lúteo</b>.</p>
      <p>Uma menina nasce com todos os óvulos que terá na vida, cerca de um milhão, como células na metade da meiose. A ovulação, dos ${M.OVULATIONS.from} aos ${M.OVULATIONS.to} anos de idade mais ou menos, uma vez a cada ${M.CYCLE_DAYS} dias, libera no máximo:</p>
      <div class="eq">${tex(String.raw`\frac{(${M.OVULATIONS.to} - ${M.OVULATIONS.from}) \times 365.25}{${M.CYCLE_DAYS}} \approx ${M.LIFETIME_EGGS}\ \text{eggs}`)}</div>`,
    cam: { target: [ST.female, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'ovary', look: {}, scene: 'female',
    fig: "O sistema reprodutor feminino",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Óvulo e espermatozoide", sub: "dois gametas muito diferentes",
    body: `
      <p class="lede">Os dois gametas são haploides, mas foram feitos para funções opostas: o óvulo leva alimento e fica parado, o espermatozoide quase não leva nada e nada.</p>
      <table class="data">
        <tr><th></th><th>óvulo</th><th>espermatozoide</th></tr>
        <tr><td>tamanho</td><td>cerca de ${M.EGG.d} µm de diâmetro</td><td>cerca de ${M.SPERM.length} µm de comprimento, cabeça com ${M.SPERM.head[0]} µm</td></tr>
        <tr><td>quantidade</td><td>geralmente um por ciclo</td><td>dezenas de milhões em cada ejaculação</td></tr>
        <tr><td>movimento</td><td>movido pela tuba uterina</td><td>nada com seu flagelo</td></tr>
        <tr><td>características especiais</td><td>citoplasma com reservas de alimento, grânulos corticais, zona pelúcida, células foliculares</td><td>acrossomo com enzimas, peça intermediária com mitocôndrias, pouco citoplasma</td></tr>
      </table>
      <p>Trate o óvulo como uma esfera e a cabeça do espermatozoide como um elipsoide de ${M.SPERM.head[0]} × ${M.SPERM.head[1]} × ${M.SPERM.head[1]} µm:</p>
      <div class="eq">${tex(String.raw`\frac{V_{\text{egg}}}{V_{\text{head}}} = \frac{\tfrac43\pi(${M.EGG.d / 2})^3}{\tfrac43\pi(${M.SPERM.head[0] / 2})(${M.SPERM.head[1] / 2})^2} \approx ${big(M.VOL_RATIO).replace(/,/g, '{,}')}`)}</div>
      <p>Quase todo o citoplasma e as organelas do zigoto, inclusive as mitocôndrias, vêm, portanto, do óvulo. O espermatozoide contribui com seu núcleo e com o centríolo que organiza a primeira divisão.</p>`,
    cam: { target: [ST.gametes, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'acrosome', look: {}, scene: 'gametes',
    fig: "Um óvulo, e um espermatozoide em escala e ampliado",
  },
  {
    kicker: "D3.1 · IB Biology", title: "O ciclo menstrual", sub: "quatro hormônios, um ciclo",
    body: `
      <p class="lede">A cada ${M.CYCLE_DAYS} dias mais ou menos, o ovário amadurece e libera um óvulo, e o útero prepara seu revestimento para receber um embrião. Quatro hormônios coordenam os dois processos.</p>
      <table class="data">
        <tr><th>hormônio</th><th>origem</th><th>efeito</th></tr>
        ${M.HORMONES.map(([h, from, eff]) => `<tr><td>${h}</td><td>${from}</td><td>${eff}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>Menstruação</b> (dias 0–5): o endométrio é eliminado. O FSH está subindo.</li>
        <li><b>Fase folicular</b>: o FSH faz um folículo crescer; o folículo secreta estradiol, que reconstrói o endométrio.</li>
        <li><b>Ovulação</b> (por volta do dia ${M.OVULATION_DAY}): o estradiol alto desencadeia um pico de LH (e de FSH), e o folículo libera seu óvulo.</li>
        <li><b>Fase lútea</b>: o corpo lúteo secreta progesterona, que mantém o endométrio espesso. Se nenhum embrião se implanta, o corpo lúteo se degrada, a progesterona cai e a menstruação recomeça.</li>
      </ul>
      <p>As curvas da figura são níveis relativos, desenhados para ilustrar; os níveis reais variam de pessoa para pessoa e de ciclo para ciclo.</p>`,
    cam: { target: [ST.cycle, -0.4, 0], az: 0, el: 3, dist: 35 }, lit: 'lhc', look: {}, scene: 'cycle',
    fig: "Hormônios e endométrio ao longo de um ciclo",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Retroalimentação no ciclo menstrual", sub: "negativa, depois positiva, depois negativa",
    body: `
      <p class="lede">O ciclo se regula sozinho porque os hormônios do ovário retroalimentam a hipófise que controla o ovário.</p>
      <p>O hipotálamo secreta GnRH, que faz a hipófise anterior liberar FSH e LH. Eles chegam ao ovário pelo sangue.</p>
      <table class="data">
        <tr><th>dias</th><th>hormônio</th><th>retroalimentação</th><th>resultado</th></tr>
        <tr><td>0–11</td><td>estradiol (baixo)</td><td>negativa</td><td>o FSH é mantido baixo, então em geral só um folículo amadurece</td></tr>
        <tr><td>11–14</td><td>estradiol (alto)</td><td>positiva</td><td>o pico de LH e depois a ovulação</td></tr>
        <tr><td>14–28</td><td>progesterona</td><td>negativa</td><td>o FSH e o LH permanecem baixos: nenhum novo folículo enquanto o revestimento espera um embrião</td></tr>
      </table>
      <p>A <b>retroalimentação negativa</b> mantém um nível estável: um aumento causa uma resposta que o reduz. A <b>retroalimentação positiva</b> amplifica uma mudança, então produz eventos súbitos, como o pico de LH, e precisa ser encerrada por outra coisa; aqui, a própria ovulação.</p>
      <p>Quando o corpo lúteo morre, a progesterona cai, a inibição é removida, o FSH sobe e o ciclo seguinte começa.</p>`,
    cam: { target: [ST.feedback + 0.4, 0.0, 0], az: 0, el: 6, dist: 31 }, lit: 'feedbackarrow', look: {}, scene: 'feedback',
    fig: "Retroalimentação hormonal ao longo do ciclo",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Fecundação", sub: "um espermatozoide, um óvulo",
    body: `
      <p class="lede">A fertilização é a fusão de um espermatozoide com um óvulo. Nos humanos, acontece em uma tuba uterina, geralmente dentro de um dia da ovulação.</p>
      <table class="data">
        <tr><th>etapa</th><th></th></tr>
        ${M.FERT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Os espermatozoides se agrupam em volta do óvulo. Quando um se liga à zona pelúcida, seu <b>acrossomo</b> libera enzimas que digerem um caminho. A membrana do espermatozoide então se funde com a do óvulo, e seu núcleo entra.</p>
      <p>A <b>polispermia</b>, a entrada de um segundo espermatozoide, daria um zigoto com três conjuntos de cromossomos, que não consegue se desenvolver normalmente. A <b>reação cortical</b> a impede: os grânulos corticais liberam seu conteúdo por exocitose, e as enzimas deles alteram a zona pelúcida para que nenhum outro espermatozoide possa se ligar ou passar.</p>
      <p>O óvulo então completa a meiose II. Nos humanos, os dois núcleos não se fundem diretamente: suas membranas se desfazem e os dois conjuntos de cromossomos se juntam no fuso da primeira mitose, formando um zigoto diploide.</p>`,
    cam: { target: [ST.fert + 0.2, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'fzona', look: {}, scene: 'fert',
    fig: "Fertilização e reação cortical",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Fertilização in vitro", sub: "fertilização fora do corpo",
    body: `
      <p class="lede">A <b>FIV</b> trata a infertilidade reunindo óvulo e espermatozoide em uma placa ("in vitro", em vidro) e colocando um embrião no útero.</p>
      <ol>
        <li><b>Supressão</b>: um medicamento interrompe o ciclo da própria mulher, para que o momento possa ser controlado.</li>
        <li><b>Superovulação</b>: injeções de FSH fazem muitos folículos amadurecerem ao mesmo tempo; uma injeção de hCG (que age como o LH) finaliza o amadurecimento deles.</li>
        <li>Os óvulos são coletados dos folículos com uma agulha fina.</li>
        <li>Os óvulos são misturados com espermatozoides, ou um espermatozoide é injetado em cada óvulo (ICSI).</li>
        <li>Os embriões crescem em cultura por alguns dias; um, às vezes dois, é colocado no útero, com progesterona para sustentar o revestimento.</li>
      </ol>
      <p>Nem todo óvulo chega lá. Em um ciclo ilustrativo:</p>
      <table class="data">
        <tr><th>etapa</th><th>número</th></tr>
        ${M.IVF_STAGES.map(([s, n]) => `<tr><td>${s}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>Então ${M.IVF.fertilized} dos ${M.IVF.mature} óvulos maduros, ${Math.round(M.IVF.fertilized / M.IVF.mature * 100)}%, foram fertilizados, e metade deles chegou ao dia 5. Os embriões excedentes podem ser congelados para tentativas futuras.</p>`,
    cam: { target: [ST.ivf - 0.2, -0.5, 0], az: 0, el: 16, dist: 33 }, lit: 'ivfbars', look: {}, scene: 'ivf',
    fig: "Dos óvulos ao embrião em um ciclo de FIV",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Flores e polinização", sub: "reprodução sexuada nas plantas com flores",
    body: `
      <p class="lede">Uma flor é o órgão reprodutor de uma planta. A maioria tem as duas partes: os <b>estames</b> (masculinos), cada um uma antera sobre um filete, e um <b>carpelo</b> (feminino): estigma, estilete e ovário com seus óvulos.</p>
      <p>A <b>polinização</b> é a transferência do pólen de uma antera para um estigma, geralmente por insetos ou pelo vento. As flores polinizadas por insetos têm pétalas vistosas, perfume e néctar; as polinizadas pelo vento são pequenas e discretas, com estigmas plumosos e pólen leve produzido em enormes quantidades.</p>
      <p>Na figura, um grão de pólen (azul) de outra planta pousa no estigma (vermelho) e forma um <b>tubo polínico</b> descendo pelo estilete. O tubo leva o núcleo do gameta masculino até um óvulo, onde fertiliza o gameta feminino. O óvulo então se torna uma semente e o ovário, um fruto.</p>
      <p>A <b>autopolinização</b> (pólen sobre um estigma da mesma planta) é confiável, mas dá descendentes endogâmicos, com pouca variação. A <b>polinização cruzada</b> (pólen de outra planta) mistura os genes. Muitas plantas evitam a autopolinização: as anteras e o estigma amadurecem em épocas diferentes, as flores masculinas e femininas ficam em plantas separadas ou genes de <b>autoincompatibilidade</b> impedem o crescimento dos tubos polínicos em um estigma da mesma planta.</p>`,
    cam: { target: [ST.flower - 0.3, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'stigma', look: {}, scene: 'flower',
    fig: "Polinização e o tubo polínico",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Sementes: dispersão e germinação", sub: "do óvulo à plântula",
    body: `
      <p class="lede">Uma semente é uma planta embrionária com uma reserva de alimento, dentro de uma casca resistente, a <b>testa</b>. Ela pode esperar, dormente, até as condições serem favoráveis ao crescimento.</p>
      <p>A <b>dispersão</b> espalha as sementes para longe do genitor, para que as plântulas não compitam com ele nem entre si, e a espécie possa alcançar novos lugares. Os frutos são adaptados para isso: asas ou paraquedas para o vento (como na figura), ganchos que se prendem aos pelos, frutos carnudos que os animais comem e cujas sementes saem nas fezes, vagens que estouram.</p>
      <p>A <b>germinação</b> precisa de água, oxigênio e uma temperatura adequada (algumas sementes também precisam de luz, ou antes de um período de frio). A água é absorvida primeiro; ela ativa o embrião, que produz o hormônio giberelina, que desencadeia a produção de amilase. A amilase digere o amido dos cotilédones em maltose, que alimenta a respiração aeróbia e o crescimento. A <b>radícula</b> cresce primeiro, para baixo; depois a <b>plúmula</b> cresce para cima, rumo à luz, e as primeiras folhas se abrem.</p>
      <p>Exemplo resolvido: em um teste de uma turma, ${M.GERM.germinated} de ${M.GERM.sown} sementes germinaram.</p>
      <div class="eq">${tex(String.raw`\frac{${M.GERM.germinated}}{${M.GERM.sown}} \times 100 = ${f(M.GERM_PCT, 1)}\%`)}</div>`,
    cam: { target: [ST.seed + 0.3, 0.3, 0], az: 0, el: 6, dist: 33 }, lit: 'radicle', look: {}, scene: 'seed',
    fig: "Uma semente germinando; um fruto alado",
  },
  {
    kicker: "D3.1 · IB Biology HL", title: "Hormônios na gravidez", sub: "hCG, depois a placenta",
    body: `
      <p class="lede">Se um embrião se implanta, o corpo lúteo não pode morrer, ou a progesterona cairia e o endométrio, com o embrião, seria eliminado.</p>
      <p>O embrião evita isso: suas células externas secretam <b>hCG</b> (gonadotropina coriônica humana) a partir de cerca de uma semana após a fertilização. O hCG age como o LH e mantém o corpo lúteo secretando progesterona e estrogênio. O hCG passa para a urina, e é isso que um teste de gravidez detecta.</p>
      <p>O hCG atinge o pico por volta da semana ${M.PREG.hcgPeak} (contada a partir da última menstruação) e depois cai. Entre as semanas ${M.PREG.shift[0]}–${M.PREG.shift[1]}, a <b>placenta</b> assumiu a produção de progesterona e estrogênio, e o corpo lúteo não é mais necessário.</p>
      <ul>
        <li>A <b>progesterona</b> mantém o endométrio no lugar, impede a contração do músculo do útero e, com o estrogênio, inibe o FSH e o LH, de modo que nenhum outro óvulo é liberado.</li>
        <li>O <b>estrogênio</b> estimula o crescimento do músculo do útero e das glândulas mamárias nos seios e, perto do fim, torna o útero mais sensível à ocitocina.</li>
      </ul>
      <p>Os níveis da figura são relativos e ilustrativos.</p>`,
    cam: { target: [ST.preg, -0.2, 0], az: 0, el: 3, dist: 32 }, lit: 'hcgc', look: {}, scene: 'preg',
    fig: "Níveis hormonais ao longo de 40 semanas",
  },
  {
    kicker: "D3.1 · IB Biology HL", title: "Parto e retroalimentação positiva", sub: "ocitocina",
    body: `
      <p class="lede">O parto é impulsionado por <b>retroalimentação positiva</b>: cada contração do útero causa outra mais forte, até o bebê nascer.</p>
      <ol>
        <li>Perto do termo, o freio que a progesterona exerce sobre o útero enfraquece e o estrogênio o tornou sensível à ocitocina.</li>
        <li>A cabeça do feto pressiona o colo do útero, distendendo-o. Os receptores de estiramento ali enviam impulsos nervosos ao hipotálamo.</li>
        <li>A <b>hipófise posterior</b> libera <b>ocitocina</b> no sangue.</li>
        <li>A ocitocina faz o músculo liso da parede do útero se contrair, empurrando a cabeça com mais força contra o colo do útero.</li>
        <li>Mais estiramento produz mais ocitocina, e contrações mais fortes e mais frequentes.</li>
      </ol>
      <p>Na figura, cada rodada torna a contração ${M.BIRTH.gain} vezes mais forte (um número ilustrativo), então, depois de k rodadas, ela é ${M.BIRTH.gain}<sup>k</sup> vezes a primeira:</p>
      <div class="eq">${tex(String.raw`${M.BIRTH.gain}^{${M.BIRTH.rounds - 1}} = ${f(M.strength(M.BIRTH.rounds - 1), 2)}`)}</div>
      <p>A retroalimentação positiva não consegue manter nada estável; ela prossegue até que algo a encerre. Aqui, é o próprio nascimento: quando o bebê sai, o colo do útero deixa de ser distendido, os impulsos param e a ocitocina cai.</p>`,
    cam: { target: [ST.birth + 0.6, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'oxyt', look: {}, scene: 'birth',
    fig: "O ciclo de retroalimentação da ocitocina",
  },
];

const cyc = s => [['day', f(day(s), 0)], ['phase', M.phaseOf(day(s))]];
export const PLATES = {
  egg: { text: "O óvulo: uma célula haploide grande, com reservas de alimento, dentro da zona pelúcida.", facts: () => [['diameter', `cerca de ${M.EGG.d} µm`]] },
  sperm: { text: "Espermatozoides: células haploides pequenas que nadam com um flagelo que bate. Muitos chegam ao óvulo; um o fertiliza.", facts: () => [['length', `cerca de ${M.SPERM.length} µm`]] },
  asexual: { text: "Reprodução assexuada: um genitor se divide por mitose. Os descendentes carregam exatamente os seus cromossomos: clones.", facts: s => [['now', M.modeStep(s.c)]] },
  sexual: { text: "Reprodução sexuada: dois genitores, cada um dando um conjunto de cromossomos por meio de um gameta.", facts: s => [['now', M.modeStep(s.c)]] },
  gametes: { text: "Gametas: células haploides produzidas por meiose, com um conjunto de cromossomos cada.", facts: () => [] },
  offspring: { text: "O descendente: um conjunto de cada genitor, então não é igual a nenhum dos dois.", facts: () => [] },
  meicell: { text: "A célula se dividindo: uma célula diploide, depois duas células após a meiose I e quatro células haploides após a meiose II.", facts: s => [['now', M.meiStep(s.c)]] },
  homologs: { text: "Cromossomos: dois pares de homólogos, um longo e um curto, um de cada par vindo de cada genitor. Cada um tem duas cromátides-irmãs.", facts: s => [['now', M.meiStep(s.c)], ["tipos de gameta (n = 2)", `${M.combos(M.MEI.pairs)}`]] },
  bladder: { text: "A bexiga armazena urina. A uretra que sai dela é compartilhada com o sistema reprodutor.", facts: () => [] },
  scrotum: { text: "O escroto mantém os testículos fora da cavidade do corpo, um pouco mais frios que o corpo.", facts: () => [['testes', `cerca de ${M.SCROTUM.testes} °C`], ['body', `${M.SCROTUM.body} °C`]] },
  testis: { text: "Um testículo: os espermatozoides são produzidos por meiose em seus túbulos; células entre os túbulos secretam testosterona.", facts: () => [] },
  epididymis: { text: "O epidídimo: um tubo longo e enrolado onde os espermatozoides amadurecem, ganham a capacidade de nadar e são armazenados.", facts: () => [] },
  spermduct: { text: "O ducto deferente (vas deferens): um tubo muscular que leva os espermatozoides até a uretra na ejaculação.", facts: () => [] },
  vesicle: { text: "Uma vesícula seminal: secreta um líquido rico em frutose, que os espermatozoides usam na respiração.", facts: () => [] },
  prostate: { text: "A próstata: acrescenta um líquido alcalino que ajuda a neutralizar o ácido da vagina.", facts: () => [] },
  urethra: { text: "A uretra passa pelo pênis, levando o sêmen para fora do corpo.", facts: () => [] },
  msperm: { text: "Espermatozoides em seu trajeto: testículo, epidídimo, ducto deferente, uretra.", facts: () => [] },
  uterus: { text: "O útero: uma parede espessa de músculo liso em volta de um revestimento, o endométrio.", facts: () => [] },
  endometrium: { text: "O endométrio: um revestimento rico em vasos sanguíneos. Ele se espessa a cada ciclo e é eliminado na menstruação se nenhum embrião se implanta.", facts: () => [['thickness', `cerca de ${M.ENDO.low}–${M.ENDO.high} mm (ilustrativo)`]] },
  cervix: { text: "O colo do útero: um anel de músculo na parte inferior do útero.", facts: () => [] },
  vagina: { text: "A vagina: um tubo muscular do colo do útero até o exterior.", facts: () => [] },
  oviduct: { text: "Uma tuba uterina: suas fímbrias captam o óvulo; cílios e músculo o movem em direção ao útero. A fertilização acontece aqui.", facts: () => [] },
  ovary: { text: "Um ovário: um folículo amadurece e libera seu óvulo; o folículo então se torna o corpo lúteo.", facts: () => [["óvulos liberados ao longo da vida", `no máximo cerca de ${M.LIFETIME_EGGS}`]] },
  fegg: { text: "O óvulo, liberado na ovulação, descendo pela tuba uterina.", facts: () => [] },
  egg2: { text: "O óvulo: seu citoplasma contém reservas de alimento e a maior parte das organelas com que o embrião começa.", facts: () => [['diameter', `cerca de ${M.EGG.d} µm`], ["volume em relação à cabeça do espermatozoide", `cerca de ${big(M.VOL_RATIO)}×`]] },
  eggnuc: { text: "O núcleo haploide do óvulo: 23 cromossomos, um deles um X.", facts: () => [] },
  cortical: { text: "Grânulos corticais: vesículas sob a membrana. Na fertilização, liberam enzimas que endurecem a zona pelúcida.", facts: () => [] },
  zona: { text: "A zona pelúcida: uma camada de glicoproteínas à qual os espermatozoides precisam se ligar e que precisam digerir para atravessar.", facts: () => [] },
  corona: { text: "A corona radiata: células foliculares que ficam em volta do óvulo após a ovulação.", facts: () => [] },
  scalesperm: { text: "Um espermatozoide desenhado na mesma escala que o óvulo.", facts: () => [['length', `cerca de ${M.SPERM.length} µm`]] },
  spermhead: { text: "A cabeça do espermatozoide: um núcleo haploide com muito pouco citoplasma. 23 cromossomos, com um X ou um Y.", facts: () => [['head', `cerca de ${M.SPERM.head[0]} × ${M.SPERM.head[1]} µm`]] },
  acrosome: { text: "O acrossomo: uma grande vesícula de enzimas hidrolíticas sobre o núcleo, liberadas para digerir a zona pelúcida.", facts: () => [] },
  midpiece: { text: "A peça intermediária: uma espiral de mitocôndrias que produzem ATP para o flagelo por respiração aeróbia.", facts: () => [] },
  flagellum: { text: "A cauda (flagelo): microtúbulos que deslizam uns sobre os outros, fazendo-a bater e o espermatozoide nadar.", facts: () => [] },
  fshc: { text: "FSH: faz os folículos crescerem. O estradiol baixo o mantém baixo; ele sobe de novo quando a progesterona cai no fim do ciclo.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))]] },
  lhc: { text: "LH: baixo na maior parte do ciclo; um pico, causado pelo estradiol alto, desencadeia a ovulação e a formação do corpo lúteo.", facts: s => [...cyc(s), ['LH', f(M.lh(day(s)))]] },
  e2c: { text: "Estradiol: secretado pelo folículo em crescimento. Reconstrói o endométrio e, no seu pico, causa o pico de LH.", facts: s => [...cyc(s), ['estradiol', f(M.estradiol(day(s)))]] },
  progc: { text: "Progesterona: secretada pelo corpo lúteo. Mantém o endométrio espesso e mantém o FSH e o LH baixos.", facts: s => [...cyc(s), ['progesterone', f(M.progesterone(day(s)))]] },
  endo: { text: "O endométrio: eliminado na menstruação, reconstruído sob o estradiol, mantido espesso pela progesterona.", facts: s => [...cyc(s), ['thickness', `${f(M.endometrium(day(s)), 1)} mm`]] },
  today: { text: "O dia do ciclo mostrado, contado a partir do primeiro dia da menstruação.", facts: cyc },
  hypothalamus: { text: "O hipotálamo: secreta GnRH, que estimula a hipófise a liberar FSH e LH.", facts: () => [] },
  pituitary: { text: "A hipófise anterior: secreta FSH e LH. Suas quantidades são definidas pela retroalimentação do ovário.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  ovary2: { text: "O ovário: um folículo na primeira metade do ciclo, o corpo lúteo na segunda.", facts: cyc },
  uterus2: { text: "O útero: seu revestimento acompanha o estradiol e a progesterona.", facts: s => [['endometrium', `${f(M.endometrium(day(s)), 1)} mm`]] },
  fsharrows: { text: "GnRH do hipotálamo; FSH e LH da hipófise para o ovário. A espessura da seta acompanha o nível.", facts: s => [['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  feedbackarrow: { text: "Retroalimentação: os hormônios do ovário agem de volta sobre a hipófise, de forma negativa na maior parte do ciclo e positiva logo antes da ovulação.", facts: s => { const [h, k] = M.feedbackOf(day(s)); return [...cyc(s), ['hormone', h], ['feedback', k]]; } },
  fegg2: { text: "O óvulo: um oócito secundário, parado na meiose II até um espermatozoide entrar.", facts: s => [['now', M.fertStep(s.c)]] },
  fzona: { text: "A zona pelúcida: digerida pelas enzimas do acrossomo para deixar passar um espermatozoide, depois endurecida pela reação cortical.", facts: s => [['now', M.fertStep(s.c)]] },
  fsperm: { text: "Espermatozoides no óvulo. O primeiro a se fundir entra; os outros são mantidos de fora.", facts: s => [['now', M.fertStep(s.c)]] },
  acro: { text: "A reação acrossômica: o acrossomo libera suas enzimas sobre a zona pelúcida.", facts: () => [] },
  cgran: { text: "A reação cortical: os grânulos corticais liberam enzimas por exocitose que alteram a zona, impedindo a polispermia.", facts: () => [] },
  pronuclei: { text: "Os dois conjuntos haploides de cromossomos, um de cada gameta, se encontram: o zigoto é diploide.", facts: () => [['chromosomes', `${M.HUMAN.n} + ${M.HUMAN.n} = ${2 * M.HUMAN.n}`]] },
  dish2: { text: "Uma placa de cultura: óvulos e espermatozoides são reunidos fora do corpo.", facts: () => [] },
  ivfeggs: { text: "Óvulos, depois embriões. Em cada etapa, alguns são perdidos.", facts: s => { const [n, k] = M.IVF_STAGES[M.ivfStage(s.c)]; return [['stage', n], ['number', `${k}`]]; } },
  ivfbars: { text: "Quantos chegam a cada etapa em um ciclo de FIV ilustrativo.", facts: s => M.IVF_STAGES.map(([n, k]) => [n, `${k}`]) },
  petals: { text: "Pétalas: nas flores polinizadas por insetos, grandes e coloridas para atrair os insetos.", facts: () => [] },
  sepals: { text: "Sépalas: protegiam a flor quando ela era um botão.", facts: () => [] },
  fovary: { text: "O ovário: contém os óvulos. Após a fertilização, desenvolve-se no fruto.", facts: () => [] },
  ovules: { text: "Óvulos: cada um contém um gameta feminino. Um óvulo fertilizado se torna uma semente.", facts: s => [['now', M.flowerStep(s.c)]] },
  style: { text: "O estilete: sustenta o estigma; o tubo polínico cresce por ele.", facts: () => [] },
  stigma: { text: "O estigma: uma superfície pegajosa onde o pólen pousa e germina.", facts: s => [['now', M.flowerStep(s.c)]] },
  stamen: { text: "Estames: cada um uma antera, que produz pólen, sobre um filete.", facts: () => [] },
  other: { text: "Um estame de outra planta: o pólen dele dá polinização cruzada.", facts: () => [] },
  pollen: { text: "Um grão de pólen: contém o núcleo do gameta masculino.", facts: s => [['now', M.flowerStep(s.c)]] },
  ptube: { text: "O tubo polínico: cresce do grão pelo estilete até um óvulo, levando o gameta masculino.", facts: s => [['now', M.flowerStep(s.c)]] },
  soil: { text: "Solo: fornece água e ar (oxigênio) para a germinação.", facts: () => [] },
  testa: { text: "A testa: a casca da semente. Protege o embrião e se rompe quando a semente absorve água.", facts: s => [['now', M.seedStep(s.c)]] },
  cotyledons: { text: "Os cotilédones: folhas da semente que armazenam amido, digerido pela amilase para alimentar a plântula até ela poder fazer fotossíntese.", facts: s => [['now', M.seedStep(s.c)]] },
  radicle: { text: "A radícula: a raiz do embrião. Emerge primeiro e cresce para baixo, fixando a plântula e absorvendo água.", facts: s => [['now', M.seedStep(s.c)]] },
  plumule: { text: "A plúmula: o broto do embrião. Cresce para cima, rumo à luz, onde as primeiras folhas se abrem.", facts: s => [['now', M.seedStep(s.c)]] },
  water: { text: "A água é absorvida primeiro: reidrata as células e ativa as enzimas do embrião.", facts: () => [] },
  winged: { text: "Um fruto alado, girado pelo vento para longe do genitor: dispersão pelo vento.", facts: () => [] },
  shift: { text: "A placenta assume do corpo lúteo como fonte de progesterona e estrogênio.", facts: () => [['weeks', `${M.PREG.shift[0]}–${M.PREG.shift[1]}`]] },
  hcgc: { text: "hCG: secretado pelo embrião e depois pela placenta. Mantém o corpo lúteo vivo no início da gravidez. Os testes de gravidez o detectam.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["hCG (relativo)", f(M.hcg(w))]]; } },
  progpc: { text: "Progesterona: alta durante toda a gravidez. Mantém o endométrio e impede o útero de se contrair.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["progesterona (relativa)", f(M.progP(w))]]; } },
  estpc: { text: "Estrogênio: aumenta ao longo da gravidez. Faz o músculo do útero e os seios crescerem e prepara o útero para a ocitocina.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["estrogênio (relativo)", f(M.estrogenP(w))]]; } },
  brain: { text: "O hipotálamo: recebe impulsos nervosos do colo do útero e sinaliza à hipófise posterior.", facts: () => [] },
  pituitary2: { text: "A hipófise posterior: libera no sangue a ocitocina, produzida no hipotálamo.", facts: () => [] },
  uterus3: { text: "A parede do útero: músculo liso que se contrai em resposta à ocitocina.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ['strength', f(M.strength(M.birthRound(s.c)))]] },
  fetus: { text: "O feto, de cabeça para baixo. Cada contração empurra sua cabeça contra o colo do útero.", facts: () => [] },
  cervix2: { text: "O colo do útero: os receptores de estiramento aqui detectam a pressão da cabeça.", facts: () => [] },
  nerve: { text: "Impulsos nervosos dos receptores de estiramento ao hipotálamo: mais estiramento, mais impulsos.", facts: () => [] },
  oxyt: { text: "Ocitocina: levada pelo sangue ao útero, onde faz o músculo se contrair. Contrações mais fortes causam mais liberação: retroalimentação positiva.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ["força da contração", f(M.strength(M.birthRound(s.c)))]] },
  strength: { text: `Força da contração por rodada, ×${M.BIRTH.gain} a cada vez (ilustrativo).`, facts: () => Array.from({ length: M.BIRTH.rounds }, (_, k) => [`round ${k + 1}`, f(M.strength(k))]) },
};
export const PRACTICE = {};   // the paid questions are in problems/reproduction.mjs
