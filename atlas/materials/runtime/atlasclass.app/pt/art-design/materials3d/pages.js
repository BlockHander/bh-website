// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design CED's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = M.pc;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const fam = k => M.FAMILIES.find(f => f.key === k);
const famTable = `<table class="data"><tr><th>processo</th><th>o que faz</th></tr>${M.FAMILIES.map(f => `<tr><td>${f.name}</td><td>${f.verb}: ${f.what}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>junção</th><th>o que a sustenta</th><th>desmonta?</th></tr>${M.JOINTS.map(j => `<tr><td>${j.name}</td><td>${j.holds}</td><td>${j.apart === null ? 'depends' : j.apart ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
const handTable = `<table class="data"><tr><th>método</th><th>como</th></tr>${M.HAND.map(h => `<tr><td>${h.name}</td><td>${h.how}</td></tr>`).join('')}</table>`;
const fireTable = `<table class="data"><tr><th>etapa</th><th>estado da argila</th></tr>${M.FIRE_STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Materiais e processos", sub: "modelagem, entalhe, fundição e construção",
    body: `
      <p class="lede">Toda obra 3-D é feita de alguma coisa, de algum modo e sobre alguma coisa. O CED nomeia esses três componentes e os usa em todas as páginas do portfólio.</p>
      ${q(`${M.EK.materials} ${M.EK.processes} ${M.EK.ideas}`, 'CED')}
      <p>Na figura, quatro bancadas fazem uma forma de quatro modos diferentes. Quase todo processo escultórico pertence a uma destas famílias ou as combina:</p>
      ${famTable}
      <p>O portfólio aceita quase qualquer material: “Figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage, and 3-D fabric/fiber arts are among the possibilities for submission.” Este capítulo vai bancada por bancada: o que cada processo faz com um material, o que ele permite a uma forma e como nomeá-lo com precisão nos campos escritos, onde cada imagem do Selected Works pede <b>materials</b> (materiais; ${M.SW.materials} caracteres) e <b>processes</b> (processos; ${M.SW.processes}).</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 24, dist: 96 }, lit: 'cast', look: {}, scene: 'four',
    fig: "Quatro maneiras de fazer uma forma",
  },
  {
    kicker: '3.1', title: "Aditivo: modelagem", sub: "construir uma forma a partir de material macio",
    body: `
      <p class="lede">Um processo <b>aditivo</b> faz uma forma acrescentando material: pressionar argila, acumular cera, empilhar, amontoar.</p>
      <p>Na figura, ${M.ADD.n} pedaços de argila são pressionados um de cada vez, em anéis da base para cima, e cada um é achatado um pouco ao se juntar à massa. Isso é <b>modelagem</b>: trabalhar um material macio e plástico com as mãos e com ferramentas (alças, espátulas, estecas de madeira).</p>
      <ul>
        <li><b>Materiais de modelagem</b>: argila à base de água, argila à base de óleo (massa de modelar), que nunca seca, cera, papel machê, gesso aplicado sobre uma estrutura.</li>
        <li><b>Por que escolher</b>: você sempre pode acrescentar mais, tirar um pouco e mudar de ideia. A modelagem favorece a experimentação e a revisão: uma forma pode ser empurrada, cortada e refeita muitas vezes.</li>
        <li><b>O que ela deixa</b>: marcas de ferramenta e digitais são textura real. Mantenha-as ou alise-as de propósito.</li>
      </ul>
      <p>A modelagem costuma ser o primeiro passo de outro processo: um modelo de argila pode virar o <b>positivo</b> de um molde (veja a fundição, abaixo) ou uma maquete (um pequeno estudo) para uma obra grande em outro material.</p>`,
    cam: { target: [ST.add, 1.6, 0], az: -14, el: 16, dist: 24 }, lit: 'lumps', look: {}, scene: 'add',
    fig: "Construído pedaço por pedaço",
  },
  {
    kicker: '3.2', title: "Subtrativo: entalhe", sub: "retirar material até sobrar a forma",
    body: `
      <p class="lede">Um processo <b>subtrativo</b> faz uma forma retirando material: entalhar pedra ou madeira, cortar espuma, limar, desbastar, lixar.</p>
      <p>Na figura, um bloco de ${M.BLOCK_N} cubos representa a pedra. Quem entalha trabalha de fora para dentro, e cada lasca (vermelha) cai. A forma é o que sobra: ${M.KEPT} cubos. ${M.REMOVED} de ${M.BLOCK_N}, ${pc(M.REMOVED_SHARE)} do bloco, vão parar no chão.</p>
      <ul>
        <li><b>Materiais de entalhe</b>: pedra-sabão, alabastro, calcário, mármore; madeira; blocos de gesso; espuma; cera densa.</li>
        <li><b>Não dá para desfazer.</b> Um corte é permanente, por isso quem entalha planeja: desenhos em cada face do bloco, um modelo para copiar, o desbaste das grandes massas antes de qualquer detalhe.</li>
        <li><b>O bloco limita a forma.</b> A forma não pode ser maior que o bloco, e partes finas que se projetam quebram com facilidade, por isso a obra entalhada tende a uma massa compacta.</li>
        <li><b>Máquinas também entalham</b>: uma fresadora CNC retira material seguindo um trajeto no computador. Continua sendo subtrativo.</li>
      </ul>
      <p>Compare as duas bancadas: a modelagem favorece a revisão, o entalhe recompensa o planejamento. Ambos podem mostrar prática, experimentação e revisão num Sustained Investigation; o entalhe as mostra em testes em blocos de sobra e em desenhos antes do corte.</p>`,
    cam: { target: [ST.carve, 1.6, 0], az: -14, el: 16, dist: 26 }, lit: 'chips', look: {}, scene: 'carve',
    fig: "Tudo o que não é a forma",
  },
  {
    kicker: '3.3', title: "Construção e montagem", sub: "unir partes: fenda, lingueta, sobreposição, pino, cola, solda",
    body: `
      <p class="lede"><b>Construction</b> makes a form from separate parts joined together: cardboard planes, wood, wire, sheet metal, found things. How the parts join is part of the work: <b>connection</b> is one of the 3-D principles the CED lists.</p>
      <p>In the figure, six joints close and open on one bench. Red marks what does the joining.</p>
      ${jointTable}
      <ul>
        <li><b>Interlocking joints</b> (slot, tab) need no fasteners or glue, so planes can be assembled flat and taken apart again. Cardboard and laser-cut sheets often use them.</li>
        <li><b>Fastened joints</b> (pins, dowels, rivets, screws, bolts) can hold moving parts: in the figure, the upper bar can still swing on its pin.</li>
        <li><b>Bonded joints</b> (glue, welding, soldering) are permanent. Welding melts metal so the two parts fuse into one; it needs training and supervision.</li>
      </ul>
      <p>A joint can be hidden or shown. Exposed bolts, stitched seams or a visible weld bead are choices a viewer reads, and worth naming in the processes field.</p>`,
    cam: { target: [ST.joints, 0.9, 0], az: -10, el: 30, dist: 40 }, lit: 'slot', look: {}, scene: 'joints',
    fig: "Seis maneiras de unir duas partes",
  },
  {
    kicker: '3.4', title: "Fundição e moldes", sub: "positivo, negativo, vazamento, peça fundida",
    body: `
      <p class="lede">A <b>fundição</b> copia uma forma em outro material: faz-se um molde em volta de um original, e um líquido despejado nele endurece com a forma do original.</p>
      <p>Na figura, um <b>positivo</b> de argila (o original) está sobre a mesa. Duas metades de molde (azuis) se formam em volta dele: o molde é o <b>negativo</b>, um oco com a forma da peça. O molde se abre, o original sai e fica de lado, e o molde se fecha de novo sobre o oco vazio. O material líquido é despejado (vermelho), endurece, e o molde se abre sobre a <b>peça fundida</b>.</p>
      <ul>
        <li><b>Materiais de molde</b>: gesso, borracha de silicone, alginato; para metal, revestimento refratário ou areia.</li>
        <li><b>Materiais de fundição</b>: gesso, concreto, resina, cera, barbotina (argila líquida) e metais como bronze e alumínio, despejados fundidos numa fundição.</li>
        <li><b>Um molde de duas partes</b> deixa sair uma forma com curvas sem quebrar o molde; formas com reentrâncias profundas precisam de mais partes ou de um molde flexível.</li>
        <li><b>Um molde, muitas peças</b>: um molde reutilizável faz uma edição de cópias ou um conjunto de unidades repetidas para montar.</li>
        <li><b>Fundição por cera perdida</b>: um positivo de cera é coberto com revestimento refratário, a cera é derretida e o metal fundido preenche o espaço que ela deixou.</li>
      </ul>
      <p>A fundição transforma um material em outro: a ideia pode estar nessa mudança (uma coisa mole fundida em material duro, um objeto fundido em gelo que derrete).</p>`,
    cam: { target: [ST.cast - 1.6, 2.2, 0.6], az: -8, el: 14, dist: 40 }, lit: 'cast', look: {}, scene: 'cast',
    fig: "Positivo, negativo, peça fundida",
  },
  {
    kicker: '3.5', title: "Armação e estrutura", sub: "o que sustenta a massa",
    body: `
      <p class="lede">Uma <b>armação</b> é um esqueleto interno, em geral de arame, haste ou madeira sobre uma base, que sustenta um material mole enquanto você o modela.</p>
      <p>Na figura, o arame (vermelho) sobe da base, ramificando-se onde a forma vai se estender, e a argila (desenhada transparente) é pressionada por cima até enterrar o arame. Sem o arame, esses braços estendidos cederiam ou se quebrariam com o próprio peso.</p>
      <ul>
        <li><b>A massa precisa de apoio.</b> Um material mole só aguenta um alcance curto sozinho; uma armação permite que a forma se estenda, se incline ou se equilibre num ponto estreito.</li>
        <li><b>Materiais de armação</b>: arame de alumínio para armação (macio, fácil de dobrar), vergalhão de aço, madeira, tela de galinheiro, jornal amassado ou papel-alumínio para encher o interior e economizar material.</li>
        <li><b>A argila que vai ao forno</b> não pode ter armação de metal por dentro: construa oca, ou sobre uma armação removível e tire-a antes que a argila seque.</li>
        <li><b>Estrutura sem armação</b>: uma forma pode ficar em pé pela própria forma: dobras e nervuras enrijecem um plano, uma base larga baixa o centro de massa, triângulos impedem que uma moldura se deforme.</li>
      </ul>
      <p>A estrutura é uma habilidade 3-D por si só: os elementos do CED incluem <b>massa</b> e <b>espaço ocupado/desocupado</b>, e uma forma que se estende pelo espaço é um problema estrutural que você resolve.</p>`,
    cam: { target: [ST.armature, 2.2, 0], az: -16, el: 12, dist: 26 }, lit: 'armature', look: {}, scene: 'armature',
    fig: "Um esqueleto para a argila",
  },
  {
    kicker: '3.6', title: "Cerâmica: construir com argila", sub: "beliscado, acordelado, placas e torno",
    body: `
      <p class="lede">A cerâmica dá forma à argila e depois a queima para torná-la permanente. Quatro maneiras de construir uma forma:</p>
      ${handTable}
      <p>Na figura, ${M.COIL.n} cordões são empilhados numa torneta, alargando e depois estreitando para dar forma ao pote, e então alisados numa só parede, por dentro e por fora. Uma parede acordelada também pode ficar sem alisar, mostrando os cordões como textura e ritmo.</p>
      <ul>
        <li><b>Unir argila com argila</b>: risque as duas superfícies (arranhe-as) e passe barbotina (argila diluída em água), depois pressione uma contra a outra. Junções que não foram riscadas e com barbotina tendem a rachar quando a argila seca.</li>
        <li><b>Ponto de couro</b>: argila parcialmente seca, firme o bastante para manter a forma e ainda possível de entalhar, aparar e unir.</li>
        <li><b>Sovar</b> amassa a argila até uma consistência uniforme e tira as bolhas de ar antes de construir.</li>
        <li><b>Paredes uniformes</b>: partes grossas e finas secam e queimam em ritmos diferentes, por isso um bloco maciço é esvaziado até uma espessura uniforme antes da queima.</li>
      </ul>
      <p>A cerâmica combina processos: uma peça feita no torno pode ser cortada, alterada, entalhada, receber placas ou ser montada com outras.</p>`,
    cam: { target: [ST.coil, 2.3, 0], az: -12, el: 20, dist: 26 }, lit: 'coils', look: {}, scene: 'coil',
    fig: "Um pote acordelado",
  },
  {
    kicker: '3.7', title: "Cerâmica: secagem, queima e retração", sub: "cru, biscoito, esmalte; todo comprimento encolhe",
    body: `
      <p class="lede">A argila encolhe ao secar e de novo ao queimar, por isso a peça sai do forno menor do que você a fez.</p>
      ${fireTable}
      <p>Na figura, um pote passa pelas quatro etapas ao lado do contorno apagado do seu tamanho original. Ele encolhe <b>${pc(M.SHRINK)}</b> em todas as direções. ${pc(M.SHRINK)} é um total típico para uma argila de grés: cada massa cerâmica tem seu próprio valor, que o fornecedor informa, e ele varia com a argila e com a temperatura da queima.</p>
      <ul>
        <li><b>Todo comprimento</b> é multiplicado por 1 − ${M.SHRINK} = ${M.LIN}: um pote feito com ${M.POT.h} in de altura sai com ${f1(M.POT_FIRED)} in.</li>
        <li><b>O volume</b> varia com o cubo: ${M.LIN}<sup>3</sup> = ${f2(M.VOL)}, então o pote comporta cerca de ${pc(M.VOL_LOSS)} a menos.</li>
        <li><b>Para chegar a um tamanho</b>, divida: para terminar com ${M.TARGET} in, faça-o com ${M.TARGET} ÷ ${M.LIN} = ${f2(M.MAKE_AT)} in de altura, ainda úmido. (Não ${M.TARGET} × ${1 + M.SHRINK}, que dá ${f1(M.TARGET * (1 + M.SHRINK))} in úmido e um pote com menos de ${M.TARGET} in depois de queimado.)</li>
      </ul>
      <p>O tamanho no portfólio (altura × largura × profundidade, em polegadas) é o da peça pronta, depois da queima.</p>`,
    cam: { target: [ST.fire, 2.0, 0], az: -10, el: 12, dist: 26 }, lit: 'pot', look: {}, scene: 'fire',
    fig: "Todo comprimento encolhe",
  },
  {
    kicker: '3.8', title: "Fibra e escultura mole", sub: "tecer, dar nós, costurar, encher",
    body: `
      <p class="lede">Os processos com fibra constroem forma a partir de linha, fio, tecido, corda, papel ou feltro, materiais flexíveis que podem pender, cair em dobras, dobrar e esticar.</p>
      <p>Na figura, um tear de moldura mantém ${M.WEAVE.warp} fios de <b>urdidura</b> esticados (azul). A <b>trama</b> (vermelha) os cruza fileira por fileira, por cima de um e por baixo do seguinte, e cada nova fileira passa por baixo onde a anterior passou por cima, o que trava o tecido. ${M.WEAVE.rows} fileiras formam uma faixa de tecelagem.</p>
      <ul>
        <li><b>Processos com fibra</b>: tecelagem, nós e macramê, tricô e crochê, feltragem, espiral e cestaria, costura, acolchoado, tingimento.</li>
        <li><b>A escultura mole</b> costura tecido numa forma e a enche (enchimento, espuma, areia). Sua forma muda conforme é pendurada, empilhada ou manuseada.</li>
        <li><b>Elementos que a fibra torna visíveis</b>: <b>textura</b> real, <b>camada</b>, <b>opacidade e transparência</b> (um tecido aberto deixa passar a luz), <b>linha</b> no espaço (um fio é uma linha) e <b>tempo</b> quando se move ou cai.</li>
      </ul>
      <p>O CED lista “3-D fabric/fiber arts” entre os trabalhos que podem ser enviados. A gravidade é a armação de quem trabalha com fibra: como uma forma mole pende é uma decisão, então fotografe-a do jeito que você queria que ela pendesse.</p>`,
    cam: { target: [ST.fiber, 2.9, 0], az: -10, el: 8, dist: 30 }, lit: 'weft', look: {}, scene: 'fiber',
    fig: "Por cima, por baixo",
  },
  {
    kicker: '3.9', title: "Objetos encontrados e assemblage", sub: "coisas do dia a dia transformadas em obra",
    body: `
      <p class="lede">Uma <b>assemblage</b> é uma obra 3-D construída com objetos encontrados: coisas que não foram feitas como arte, coletadas e unidas numa forma nova.</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making. Researching materials, processes, and ideas that diverse thinkers and makers use can inform artists’ and designers’ selections.", 'CED')}
      <p>Na figura, ${M.FOUND.length} objetos estão espalhados no chão (uma ripa de caixote, uma lata, uma tampa, uma bola, um pedaço de cano, um funil, um anel de borracha). Um por um, eles sobem ao pedestal e se empilham numa só forma, e um arame vermelho amarra as junções.</p>
      <ul>
        <li><b>Um objeto encontrado traz significado junto</b>: para que servia, de onde veio, o quanto está gasto. Essa história vira parte da ideia.</li>
        <li><b>A transformação é o ponto.</b> Escolher, cortar, combinar, unir, pintar e posicionar transformam objetos em obra; o campo de processos deve dizer o que você fez com eles.</li>
        <li><b>O trabalho de outra pessoa não é objeto encontrado.</b> Qualquer uso de fotografias, imagens ou obras preexistentes deve ser creditado e “[e]xtend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>`,
    cam: { target: [ST.found, 1.8, 0], az: -10, el: 16, dist: 38 }, lit: 'objects', look: {}, scene: 'found',
    fig: "Encontrados, depois montados",
  },
  {
    kicker: '3.10', title: "Fabricação digital", sub: "impressão 3-D, corte a laser e o campo Digital Tools",
    body: `
      <p class="lede">A fabricação digital faz uma forma física a partir de um arquivo de computador. Pode ser aditiva (uma impressora 3-D) ou subtrativa (uma cortadora a laser, uma fresadora CNC).</p>
      <p>Na figura, o bico de uma impressora (azul) traça o contorno de cada camada em plástico derretido, e a forma sobe uma camada por vez. Com uma altura de camada comum de ${M.PRINT.layer} mm, uma peça de ${M.PRINT.h} mm de altura leva ${M.PRINT.h} ÷ ${M.PRINT.layer} = ${M.LAYERS} camadas; com ${M.PRINT.fine} mm, ${M.LAYERS_FINE}: camadas mais finas mostram menos degraus, mas a impressão demora mais. A figura desenha ${M.PRINT.drawn} fatias, cada uma representando ${M.PER_DRAWN} camadas.</p>
      <ul>
        <li><b>A impressão 3-D</b> (aqui, por filamento) derrete plástico como o PLA e constrói camadas; as linhas das camadas são uma textura que você pode manter, lixar ou cobrir de tinta.</li>
        <li><b>O corte a laser</b> corta folhas planas (papelão, compensado, acrílico) ao longo de linhas desenhadas; as partes são depois montadas, muitas vezes com encaixes de fenda e lingueta.</li>
        <li><b>O arquivo não é a obra.</b> O portfólio avalia o que você fez e fotografou: as decisões de modelagem, os testes, a montagem, o acabamento.</li>
      </ul>
      <p>Toda imagem tem um campo <b>Digital Tools</b> (${M.SW.digital} caracteres, nas duas seções): nomeie o software e as máquinas e o que você fez com eles (“modeled in CAD software; printed in PLA at ${M.PRINT.layer} mm layers; sanded and painted by hand”). Pela terminologia da rubrica, a IA não é um material: “AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.”</p>`,
    cam: { target: [ST.print, 1.8, 0], az: -12, el: 18, dist: 24 }, lit: 'layers', look: {}, scene: 'print',
    fig: "Camada por camada",
  },
  {
    kicker: '3.11', title: "Atributos inerentes e interpretados", sub: "o que um material é e o que ele significa",
    body: `
      <p class="lede">Escolher um material é escolher duas coisas ao mesmo tempo: suas propriedades físicas e suas associações.</p>
      ${q("Selecting materials, processes, and ideas to investigate may be intentional, based on experiences, interests, and availability of materials and tools. Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>Na figura, uma viga desgastada pelo tempo (vermelha) passa de uma pilha de madeira para um pedestal com uma etiqueta. Seus atributos <b>inerentes</b> vão com ela: ${M.INHERENT.join(', ')}. O que muda é como ela é lida (azul): madeira de construção na pilha, escultura no pedestal. O contexto mudou os atributos <b>interpretados</b>.</p>
      <ul>
        <li><b>Inerentes</b> (observáveis, físicos): peso, dureza, flexibilidade, transparência, cor, superfície, como recebe um corte ou uma solda.</li>
        <li><b>Interpretados</b> (determinados pelo contexto): com o que o material é associado, sua história, seu custo, o que significa numa cultura ou para um observador. O aço pode ser lido como indústria, o ouro como riqueza, o cobertor de uma criança como conforto.</li>
      </ul>
      ${q("Selecting one component to investigate can lead to questions about other components. For example, selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?", 'CED')}`,
    cam: { target: [ST.attr, 1.8, 0], az: -8, el: 12, dist: 38 }, lit: 'beam', look: {}, scene: 'attr',
    fig: "A mesma viga, lida de dois jeitos",
  },
  {
    kicker: '3.12', title: "Sem relação, com relação, sintetizado", sub: "como materiais, processos e ideias se unem",
    body: `
      <p class="lede">O objetivo das duas seções do portfólio é a <b>síntese</b>: uma obra em que o material, o processo e a ideia são uma só decisão.</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", 'CED')}
      <p>Na figura, os três componentes começam separados numa base: um material (o cubo), um processo (o poste azul), uma ideia (a esfera vermelha). Sem relação, apenas ficam lado a lado. Com relação, linhas os conectam. Sintetizados, eles se fundem numa só forma, em que nenhum pode ser retirado sem mudar os outros.</p>
      <p>A terminologia da rubrica define síntese como “the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.” Na rubrica do Selected Works, o critério C diz:</p>
      <table class="data"><tr><th>nota</th><th>relações visuais entre materiais, processos e ideias</th></tr>${M.RUBRIC_C.map((t, i) => `<tr><td>${i + 1}</td><td>${t}</td></tr>`).join('')}</table>
      <p>Um exemplo hipotético: uma obra sobre seca, feita de argila que não é queimada e deixada rachar ao secar. O material (argila crua), o processo (secar sem queimar) e a ideia (seca) são uma coisa só. A mesma ideia entalhada em espuma e pintada de marrom só tem relação.</p>`,
    cam: { target: [ST.synth, 1.4, 0], az: -10, el: 14, dist: 30 }, lit: 'links', look: {}, scene: 'synth',
    fig: "Três componentes, uma forma",
  },
  {
    kicker: '3.13', title: "Nomear materiais e processos", sub: "palavras específicas, dentro dos limites de caracteres; resumo",
    body: `
      <p class="lede">The written fields are scored with the images, so the words have to match what the work shows.</p>
      <p>The CED: “When identifying materials, processes, and ideas of a work of art or design in writing, it is important to:”</p>
      <ul><li>“Begin by carefully and methodically observing the work of art or design”</li><li>“Consider which components are used, as well as why and how they are used”</li><li>“Use clear, concise words to provide essential information about materials, processes, and ideas”</li></ul>
      <table class="data"><tr><th>field (characters, with spaces)</th><th>Selected Works</th><th>Sustained Investigation</th></tr>
        <tr><td>Materials</td><td>${M.SW.materials}</td><td>${M.SI.materials}</td></tr><tr><td>Processes</td><td>${M.SW.processes}</td><td>${M.SI.processes}</td></tr>
        <tr><td>Digital Tools</td><td>${M.SW.digital}</td><td>${M.SI.digital}</td></tr><tr><td>Ideas visually evident</td><td>${M.SW.ideas}</td><td>(in the two prompts)</td></tr></table>
      <ul>
        <li><b>Specific beats general</b>: “reclaimed cedar fence boards, steel wire” says more than “wood”; “coil-built, scored and slipped, pit-fired” says more than “ceramics”.</li>
        <li><b>Name the family and the step</b>: modeled, carved, cast (and in what mold), constructed (with what joint), fired (how).</li>
      </ul>
      <p>The chapter in one line each: modeling <b>adds</b>, carving <b>removes</b>, casting <b>replaces</b>, construction <b>joins</b>. Armatures hold mass up; clay shrinks (${pc(M.SHRINK)} is a typical total); fiber hangs; found objects bring their history; digital tools go in their own field. Choose for inherent and interpreted attributes, and aim for a work where material, process and idea are synthesized.</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 26, dist: 98 }, lit: 'form', look: {}, scene: 'four',
    fig: "Acrescenta, retira, replica, une",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const J = k => M.JOINTS.find(j => j.key === k);
const jf = k => () => [["é sustentada por", J(k).holds], ["desmonta", J(k).apart === null ? "depende da fixação" : J(k).apart ? 'yes' : 'no']];
export const PLATES = {
  addbase: { text: "Um suporte de modelagem: uma plataforma giratória, para trabalhar a forma de todos os lados.", facts: () => [['process', fam('add').name]] },
  lumps: { text: "Modelagem, um processo aditivo: material macio pressionado e trabalhado à mão.", facts: s => [["pedaços acrescentados", `${M.addCount(M.U(s, 'add'))} of ${M.ADD.n}`], ["pode ser revisada", "sim: acrescentar, retirar, remodelar"]] },
  carvebase: { text: "A bancada de entalhe.", facts: () => [['process', fam('carve').name]] },
  form: { text: "A forma: o que quem entalha mantém. Ela esteve dentro do bloco o tempo todo.", facts: () => [['kept', `${M.KEPT} de ${M.BLOCK_N} cubos`]] },
  block: { text: "O bloco, antes do entalhe: o máximo que a forma pode ser.", facts: () => [['cubes', `${M.BLOCK_N} (${M.CARVE.nx} × ${M.CARVE.ny} × ${M.CARVE.nz})`]] },
  chips: { text: "Subtrativo: material retirado, de fora para dentro. Um corte não pode ser desfeito.", facts: s => [['removed', `${M.carvedNow(M.U(s, 'carve'))} of ${M.REMOVED}`], ["parte do bloco", pc(M.REMOVED_SHARE)]] },
  castbase: { text: "A mesa de fundição.", facts: () => [['process', fam('cast').name]] },
  positive: { text: "O positivo: a forma original, aqui modelada em argila. O molde é feito em volta dela.", facts: () => [["também chamado", "o original, o modelo"]] },
  mold: { text: "O molde, o negativo: um oco com a forma do positivo, em duas metades para poder abrir.", facts: () => [["materiais de molde", "gesso, borracha de silicone, alginato"]] },
  cast: { text: "A peça fundida: o positivo de novo, em outro material.", facts: s => [['now', M.castStep(M.U(s, 'cast'))], ["materiais de fundição", "gesso, resina, concreto, cera, barbotina, metais"]] },
  jointbase: { text: "Seis junções numa bancada; o vermelho marca o que faz a união.", facts: () => [['joints', M.JOINTS.map(j => j.name.toLowerCase()).join(', ')]] },
  slot: { text: "Junção de fenda: duas fendas se encaixam, sem cola.", facts: jf('slot') },
  tab: { text: "Junção de lingueta: uma língua passa por uma fenda e dobra rente.", facts: jf('tab') },
  lap: { text: "Junção de sobreposição: duas partes se sobrepõem, e a sobreposição é fixada.", facts: jf('lap') },
  pin: { text: "Junção de pino: uma cavilha, rebite ou parafuso atravessa as duas partes; pode deixá-las girar.", facts: jf('pin') },
  glue: { text: "Junção colada: uma camada de adesivo une as faces.", facts: jf('glue') },
  weld: { text: "Solda: o metal é derretido na junção para que as partes se fundam.", facts: jf('weld') },
  armbase: { text: "A base à qual a armação é fixada.", facts: () => [['often', "compensado com um cano ou poste"]] },
  armature: { text: "A armação: um esqueleto de arame que sustenta a argila onde ela se estende.", facts: s => [['now', M.armStep(M.U(s, 'armature'))], ['materials', "arame para armação, haste, madeira, papel-alumínio, tela de galinheiro"]] },
  clay: { text: "A argila, desenhada transparente para mostrar o arame. Sua massa é o que a armação carrega.", facts: () => [['lumps', `${M.ARM.lumps}`]] },
  bat: { text: "Uma torneta: girada à mão para trabalhar o pote por todos os lados.", facts: () => [['not', "um torno de oleiro; ela não modela"]] },
  coils: { text: "Cordões: rolos de argila empilhados, riscados, com barbotina e unidos.", facts: s => [['coils', `${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`]] },
  wall: { text: "Os cordões alisados numa só parede, por dentro e por fora.", facts: () => [['methods', M.HAND.map(h => h.name.toLowerCase()).join(', ')]] },
  shelf: { text: "A prateleira do forno.", facts: () => [['firings', "biscoito, depois esmalte"]] },
  pot: { text: "Um pote em quatro etapas. Todo comprimento encolhe; o total aqui é um valor típico, não uma regra.", facts: s => { const st = M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))]; return [['stage', st.name], ['', st.what], ['made', `${M.POT.h} in`], ['fired', `${f1(M.POT_FIRED)} in (${pc(M.SHRINK)} menor)`]]; } },
  ghost: { text: "O contorno do pote como foi feito, para comparação.", facts: () => [["volume depois da queima", `${pc(M.VOL)} do original`]] },
  kiln: { text: "O forno, para as queimas de biscoito e de esmalte.", facts: () => [['bisque', "duro, poroso"], ['glaze', "camada vítrea, tamanho final"]] },
  loom: { text: "Um tear de moldura: mantém a urdidura esticada enquanto a trama é tecida.", facts: () => [["fios da urdidura", `${M.WEAVE.warp}`]] },
  warp: { text: "A urdidura: fios esticados no sentido do comprimento no tear.", facts: () => [['threads', `${M.WEAVE.warp}`]] },
  weft: { text: "A trama: cruza a urdidura, por cima de um fio e por baixo do seguinte, alternando a cada fileira.", facts: s => [['rows', `${M.rowsNow(M.U(s, 'fiber'))} of ${M.WEAVE.rows}`]] },
  foundfloor: { text: "O chão do ateliê, onde os objetos foram coletados.", facts: () => [['objects', `${M.FOUND.length}`]] },
  foundplinth: { text: "O pedestal sobre o qual a assemblage é construída.", facts: () => [['', "uma base separa um objeto para ser olhado"]] },
  objects: { text: "Objetos encontrados: coisas do dia a dia, feitas para outros fins, escolhidas pela forma e pela história.", facts: () => [['objects', M.FOUND.map(f => f.name.slice(2).toLowerCase()).join(', ')]] },
  binding: { text: "Arame amarrando as junções: numa assemblage, o jeito de unir as coisas faz parte do que você fez.", facts: () => [['joins', "arame, parafusos, cola, soldas"]] },
  bed: { text: "A mesa de impressão: a primeira camada gruda nela.", facts: () => [["altura da camada", `${M.PRINT.layer} mm`]] },
  layers: { text: "As camadas impressas, cada uma uma fatia fina da forma traçada pelo bico.", facts: s => [['layer', `${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}`], ["cada fatia desenhada", `${M.PER_DRAWN} layers`], ["a 0.1 mm", `${M.LAYERS_FINE} layers`]] },
  nozzle: { text: "O bico: deposita plástico derretido ao longo do trajeto de cada camada.", facts: () => [['material', "filamento de plástico, por ex. PLA"]] },
  attrfloor: { text: "O chão: um depósito de madeira à esquerda, uma galeria à direita.", facts: () => [['context', 'changes'], ["a viga", "não muda"]] },
  pile: { text: "Uma pilha de madeira: aqui a viga é lida como material de construção.", facts: () => [["lidas como", 'lumber']] },
  attrplinth: { text: "Um pedestal e uma etiqueta: um contexto que diz ao observador para olhar.", facts: () => [["lidas como", "uma escultura"]] },
  beam: { text: "Uma viga. Seus atributos inerentes são os mesmos em todo lugar; seus atributos interpretados mudam com o contexto.", facts: s => [['inherent', M.INHERENT.join(', ')], ['now', M.attrPlace(M.U(s, 'attr'))]] },
  synthbase: { text: "Uma obra, com seus três componentes.", facts: () => [['components', "materiais, processos, ideias"]] },
  material: { text: "Material: “physical substances that artists and designers use”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  process: { text: "Processo: “physical and conceptual activities … involved with making”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  idea: { text: "Ideia: “concepts used to make works of art and design”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  links: { text: "Relações visíveis entre os componentes; a síntese os integra num só resultado.", facts: s => { const k = M.synStage(M.U(s, 'synth')); return [['now', M.SYN[k].name], ['CED', M.SYN[k].text]]; } },
};
