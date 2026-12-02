// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course and
// Exam Description, effective Fall 2026), with the spaces its text extraction lost put back.
import * as M from './model.js';
import { ST } from './world.js';

const { pc } = M;
const n0 = n => n.toLocaleString('en-US');
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const EL = M.ELEMENTS, PR = M.PRINCIPLES, F = M.FRAME, SP = M.SPACE, LY = M.LAYER, TX = M.TEX;
const SPACE_MAX = M.voidShare(SP.wMax), RING = M.frameSection(0), BARS = M.frameSection(F.s / 2);
const elTable = `<table class="data"><tr><th></th><th>elemento</th><th>na figura</th></tr>${[
  "uma bola sobre um pedestal", "um arame desenhado no espaço", "um quadrado plano deitado", "uma folha fina em pé", "quatro tábuas empilhadas",
  "um cubo", "uma moldura aberta em volta de um espaço livre", "um bloco escuro e pesado", "um anel em volta do seu buraco", "relevos que dá para sentir",
  "um cubo azul", "quatro degraus, do claro ao escuro", "uma folha que esconde uma bola", "uma folha transparente que a mostra", "uma hélice que gira",
].map((d, i) => `<tr><td>${i + 1}</td><td>${EL[i]}</td><td>${d}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Elementos do design 3-D", sub: "ponto, linha, plano, forma, volume, massa e espaço",
    body: `
      <p class="lede">A drawing sits on a flat surface and is seen from one place. A sculpture stands in the same room as you: it has a back, it takes up space, and you have to move to see all of it.</p>
      <p>The CED names the parts of the visual language you are scored on in the 3-D portfolio:</p>
      ${q(`habilidades 3-D: a aplicação de elementos e princípios tridimensionais—${M.CED_3D}`, 'CED')}
      <p>Before the semicolon are the <b>elements</b> (${EL.length} of them), the raw parts a work is made of. After it are the <b>principles</b> (${PR.length}), the ways those parts are arranged; they are Chapter 2. Set the list beside the 2-D portfolio's and three elements are new: <b>${M.ADDED.join('</b>, <b>')}</b>. They are what 3-D adds: a form holds space, has weight, and has space around and through it.</p>
      <ul>
        <li><b>In the round</b>: a freestanding work, finished on every side, meant to be walked around.</li>
        <li><b>Relief</b>: forms raised from a background plane, seen from the front. In <b>high relief</b> they stand far out (half a cylinder, half a ball); in <b>low relief</b> (bas-relief) they barely rise.</li>
      </ul>
      <p>In the figure, a viewer (blue) walks all the way round a form in the round, and it changes at every step: the red ring is a hole from the side and a thin edge from the front. The second viewer can only pace in front of the relief. One photograph cannot show a form in the round, which is why the Selected Works asks for two views of each work.</p>`,
    cam: { target: [ST.round - 0.6, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'inround', look: {}, scene: 'round',
    fig: "Em vulto e em relevo",
  },
  {
    kicker: '1.1', title: "Ponto e linha", sub: "linhas reais, implícitas e de contorno; um arame desenhando no espaço",
    body: `
      <p class="lede">Um <b>ponto</b> é uma posição: onde uma linha começa, termina, vira ou encontra outra. Uma <b>linha</b> é um ponto que se moveu e, em 3-D, é uma coisa real: um arame, uma haste, uma aresta, um fio.</p>
      <ul>
        <li><b>Linha real</b>: uma linha física, como um arame dobrado, um graveto, um barbante ou uma haste soldada. Tem comprimento e quase nenhuma espessura, então marca o espaço sem preenchê-lo.</li>
        <li><b>Linha implícita</b>: uma linha que o olho do observador completa, unindo coisas separadas que se alinham (uma fileira de contas, um olhar, um gesto que aponta).</li>
        <li><b>Linha de contorno</b>: a borda onde uma forma se afasta de você. Ela se move quando você anda, porque a borda que você vê é uma parte diferente da superfície em cada lado.</li>
      </ul>
      <p>Na figura, um arame vermelho se desenha no espaço e depois é recolhido; pontos vermelhos marcam suas duas pontas. Na frente, ${M.LINE.beads} contas azuis em pinos nunca se tocam, mas você as lê como uma só linha ascendente: isso é linha implícita.</p>
      <p>Alexander Calder fez figuras de arame nas décadas de 1920 e 1930 que foram descritas como desenhos no espaço; em 1931, Marcel Duchamp deu o nome <i>mobile</i> às suas obras em movimento. No seu trabalho, tente dobrar um arame só numa forma sem cortá-lo e fotografe-o contra uma parede lisa para que a linha seja legível.</p>`,
    cam: { target: [ST.line, 2.4, 0], az: -10, el: 12, dist: 30 }, lit: 'wire', look: {}, scene: 'line',
    fig: "Uma linha desenhada no espaço",
  },
  {
    kicker: '1.2', title: "Forma plana e plano", sub: "uma folha plana curvada, dobrada e encaixada",
    body: `
      <p class="lede">Uma <b>forma plana</b> (shape) é uma área plana com contorno: um quadrado, uma folha, um recorte. Um <b>plano</b> é uma superfície plana no espaço, uma forma plana feita de algum material (papelão, chapa de metal, compensado, papel) que tem frente, verso e bordas.</p>
      <p>Um único plano deitado ainda é quase um desenho. Ele passa a ser 3-D quando você o transforma:</p>
      <ul>
        <li><b>Curve</b> o plano, e ele fica em pé sozinho e envolve espaço de um lado.</li>
        <li><b>Dobre</b> o plano ao longo de um vinco, e as duas metades se encontram num ângulo; cada dobra acrescenta uma aresta que se lê como linha.</li>
        <li><b>Faça encaixes</b> em dois planos (corte cada um até a metade, por lados opostos) e eles deslizam um no outro formando uma cruz que se sustenta sem cola.</li>
      </ul>
      <p>Na figura, uma folha curva está à esquerda; no meio, uma folha vermelha se dobra a ${M.FOLD.max}° ao longo do vinco e volta a ficar plana; à direita, o plano azul desce sobre o branco, encaixe contra encaixe. Um estudo de planos (papel dobrado, cartão com encaixes) é um jeito rápido e barato de testar uma forma antes de construí-la em grande escala.</p>`,
    cam: { target: [ST.plane, 1.8, 0], az: -20, el: 18, dist: 34 }, lit: 'fold', look: {}, scene: 'plane',
    fig: "Um plano curvado, dobrado e encaixado",
  },
  {
    kicker: '1.3', title: "Forma e volume", sub: "forma fechada e aberta, geométrica e orgânica",
    body: `
      <p class="lede">Uma <b>forma</b> é uma coisa tridimensional com altura, largura e profundidade. O <b>volume</b> é a quantidade de espaço que uma forma ocupa ou envolve.</p>
      <ul>
        <li><b>Forma fechada</b>: uma superfície externa contínua; o olho não vê para dentro nem através dela (um cubo, uma pedra).</li>
        <li><b>Forma aberta</b>: o espaço entra e passa por ela; é feita de arestas, hastes ou vãos (uma moldura, uma gaiola, um desenho de arame).</li>
        <li><b>Forma geométrica</b>: medida e regular: cubos, cilindros, cones, esferas.</li>
        <li><b>Forma orgânica</b>: irregular e fluida, como as coisas que cresceram: seixos, ossos, conchas.</li>
      </ul>
      <p>Na figura, três obras giram sobre seus pedestais: um cubo geométrico fechado, uma forma orgânica fechada e uma forma aberta de doze arestas. As três cabem na mesma caixa imaginária. O espaço vermelho preenche a aberta: um cubo de ${M.FORM.side} cm envolve ${M.FORM.side} × ${M.FORM.side} × ${M.FORM.side} = ${n0(M.FORM_VOL)} cm³, seja maciço ou só as arestas. O volume é o espaço definido; quanto dele é material é a massa, na próxima página.</p>`,
    cam: { target: [ST.form, 2, 0], az: -8, el: 16, dist: 40 }, lit: 'volume', look: {}, scene: 'form',
    fig: "Fechada, aberta e o volume envolvido",
  },
  {
    kicker: '1.4', title: "Massa", sub: "volume ocupado, densidade e peso percebido",
    body: `
      <p class="lede">A <b>massa</b> é quanto material sólido uma forma tem e o quanto ela parece pesada: seu volume ocupado. Duas obras podem envolver o mesmo volume e ter massas muito diferentes.</p>
      <p>Na figura, um bloco maciço (vermelho) e uma moldura (azul) têm o mesmo exterior: ${F.s} cm de cada lado. Um corte entra pela frente e volta, mostrando o que há dentro em cada profundidade. O maciço é material de ponta a ponta. A moldura são doze barras de ${F.t} cm de lado, ${n0(M.FRAME_VOL)} cm³ de material ao todo, só ${pc(M.FRAME_SHARE)} dos ${n0(M.FORM_VOL)} cm³ do maciço. Um corte pela face mostra um anel (${pc(RING)} do quadrado); um corte pelo meio mostra quatro pontas de barra (${pc(BARS)}).</p>
      <ul>
        <li><b>Peso real</b> depende do material: o mesmo bloco em espuma, madeira ou bronze.</li>
        <li><b>Peso percebido</b> é o que o olho lê: formas escuras, densas, fechadas e baixas parecem pesadas; as claras, abertas, elevadas ou furadas parecem leves, não importa quanto pesem.</li>
      </ul>
      <p>Ao escrever sobre uma obra, nomeie a massa que você quis: “um bloco denso e fechado que parece pesado” diz mais do que “um bloco”.</p>`,
    cam: { target: [ST.mass - 0.4, 2, 0], az: -24, el: 18, dist: 30 }, lit: 'solid', look: {}, scene: 'mass',
    fig: "O mesmo volume, massas diferentes",
  },
  {
    kicker: '1.5', title: "Espaço ocupado e desocupado", sub: "espaço positivo e negativo, vazios e aberturas",
    body: `
      <p class="lede">Uma obra 3-D tem dois tipos de espaço. O <b>espaço ocupado</b> (espaço positivo) é onde está o material. O <b>espaço desocupado</b> (espaço negativo) é o espaço em volta, entre e através dele, e também faz parte da obra.</p>
      <ul>
        <li>Um <b>vazio</b> é uma abertura que atravessa uma forma: o olho passa por ela e vê o que há atrás.</li>
        <li>Os espaços <b>entre</b> as partes (duas formas quase se tocando) e <b>em volta</b> de uma obra (sua silhueta contra a sala) são moldados pelo artista tanto quanto as partes sólidas.</li>
      </ul>
      <p>Na figura, um bloco de ${SP.side} cm abre um vazio quadrado que cresce até ${SP.wMax} cm de lado e volta a se fechar. No máximo, a abertura é ${SP.wMax} × ${SP.wMax} = ${SP.wMax * SP.wMax} cm² dos ${SP.side} × ${SP.side} = ${SP.side * SP.side} cm² da frente: ${pc(SPACE_MAX)} da frente desocupada, ${pc(1 - SPACE_MAX)} ocupada.</p>
      <p>Em 1931, Barbara Hepworth furou uma pequena escultura de lado a lado (<i>Pierced Form</i>); a forma furada se tornou central na sua obra e, mais tarde, na de Henry Moore. Experimente com um bloco de gesso ou de espuma: corte uma abertura e depois fotografe a obra do ângulo em que o vazio se alinha com o seu olho.</p>`,
    cam: { target: [ST.space, 2.6, 0], az: -16, el: 10, dist: 26 }, lit: 'unoccupied', look: {}, scene: 'space',
    fig: "Um vazio através de uma massa",
  },
  {
    kicker: '1.6', title: "Camada", sub: "seções empilhadas, partes sobrepostas",
    body: `
      <p class="lede">Uma <b>camada</b> é um nível de uma obra construída em níveis: uma fatia de papelão numa pilha, uma fiada de tijolos, uma folha posta sobre outra.</p>
      <ul>
        <li><b>Seções empilhadas</b>: recorte o contorno de cada fatia num material plano e empilhe; as bordas das fatias sobem pela forma como curvas de nível num mapa.</li>
        <li><b>Camadas sobrepostas</b>: planos ou folhas postos um na frente do outro, de modo que o observador olha através de um ou além dele, até o seguinte.</li>
        <li>A impressão 3D constrói uma forma do mesmo jeito, uma camada fina de cada vez.</li>
      </ul>
      <p>Na figura, ${LY.n} tábuas de ${LY.th} mm de espessura caem uma de cada vez (vermelhas enquanto caem) formando uma cúpula de ${LY.n} × ${LY.th} = ${M.LAYER_H} mm de altura. Seus raios diminuem de ${M.LAYER_R[0]} cm para ${M.LAYER_R[LY.n - 1]} cm, e as bordas em degraus mostram como a forma foi feita: as camadas são ao mesmo tempo a estrutura e a aparência.</p>`,
    cam: { target: [ST.layer, 2, 0], az: -10, el: 18, dist: 26 }, lit: 'layers', look: {}, scene: 'layer',
    fig: "Camadas empilhadas formando uma forma",
  },
  {
    kicker: '1.7', title: "Textura", sub: "real e implícita",
    body: `
      <p class="lede">A <b>textura</b> é a qualidade de uma superfície: áspera, lisa, estriada, macia, polida.</p>
      <ul>
        <li><b>Textura real</b> está fisicamente ali: dá para sentir com a ponta do dedo (sulcos entalhados, argila riscada, fibra tecida, ferrugem).</li>
        <li><b>Textura implícita</b> é só vista: uma superfície lisa pintada, impressa ou esmaltada para parecer texturizada.</li>
      </ul>
      <p>Na figura, um estilete (vermelho) percorre duas superfícies da mesma largura, ${TX.ridges} relevos em ${M.TEX_W} mm. À esquerda, relevos reais de ${TX.r} mm o levantam ${TX.r} mm e o soltam de novo; o traço acima (desenhado ${TX.trace}× mais alto) registra cada saliência. À direita, os mesmos relevos são só pintados, e o traço é reto: o olho lê uma textura que o dedo não encontra.</p>
      <p>A textura em 3-D também muda com a luz: a textura real projeta sombras minúsculas, por isso fotografe trabalhos texturizados com luz lateral, não de frente.</p>`,
    cam: { target: [ST.texture, 2, 0], az: -8, el: 24, dist: 28 }, lit: 'actual', look: {}, scene: 'texture',
    fig: "Textura sentida e textura vista",
  },
  {
    kicker: '1.8', title: "Cor e valor", sub: "cor local e valor quando a forma gira para a luz",
    body: `
      <p class="lede">A <b>cor</b> é o matiz (vermelho, azul), com a sua intensidade. O <b>valor</b> é o quanto ela é clara ou escura. Numa forma 3-D, o valor não é só pintado: a luz o produz.</p>
      <ul>
        <li><b>Cor local</b>: a cor do próprio material ou da tinta: argila vermelha, gesso branco, cobre verde.</li>
        <li>Uma face voltada para a luz é clara; uma face voltada para o outro lado é escura. Quando a forma gira, cada face percorre toda a sua gama de valores enquanto a cor local continua a mesma.</li>
      </ul>
      <p>Na figura, um cubo branco e um vermelho giram uma volta sob uma luz fixa (seta azul). A face A começa voltada para você, a ${M.faceOff(0)}° da luz, com ${pc(M.faceValue(0))} do seu valor mais claro; voltada em cheio para a luz, ela está no mais claro, e virada para o outro lado, no mais escuro. O cubo vermelho é vermelho o tempo todo: uma cor local, muitos valores. A escala de valores ao fundo vai do claro ao escuro em quatro degraus.</p>
      <p>Assim, as escolhas de cor em 3-D incluem a cor do próprio material, qualquer superfície que você acrescente (tinta, esmalte, pátina) e onde a luz vai incidir quando a obra for exposta e fotografada.</p>`,
    cam: { target: [ST.value, 1.8, 1], az: -6, el: 14, dist: 32 }, lit: 'redCube', look: {}, scene: 'value',
    fig: "Uma cor local, muitos valores",
  },
  {
    kicker: '1.9', title: "Opacidade e transparência", sub: "o que uma superfície esconde e o que ela mostra",
    body: `
      <p class="lede">A <b>opacidade</b> é o quanto um material bloqueia a luz e a visão. Um material <b>opaco</b> (madeira, argila, metal) esconde o que está atrás; um <b>translúcido</b> (acrílico fosco, papel de seda, tecido fino) deixa a luz passar, mas borra o que está atrás; um <b>transparente</b> (vidro liso, acrílico transparente, água) deixa ver através dele.</p>
      <p>Na figura, as paredes de uma caixa passam de totalmente opacas a ${pc(M.OPA.lo)} opacas e voltam. Uma forma vermelha lá dentro fica escondida, depois entrevista, depois bem visível. Nada na forma muda: só o que a superfície em volta revela.</p>
      <ul>
        <li>Camadas transparentes e translúcidas deixam o observador ver várias profundidades ao mesmo tempo e deixam a luz passar e colorir o espaço.</li>
        <li>Uma pele opaca pode guardar um segredo do interior, e uma única abertura nela (um vazio, uma janela) decide o que se vê.</li>
      </ul>
      <p>Ao fotografar um trabalho translúcido, ilumine por trás ou de lado para que a luz que o atravessa apareça.</p>`,
    cam: { target: [ST.opacity, 2, 0], az: -14, el: 14, dist: 26 }, lit: 'walls', look: {}, scene: 'opacity',
    fig: "De opaco a transparente",
  },
  {
    kicker: '1.10', title: "Tempo", sub: "obra cinética, efêmera e performática; o percurso do observador",
    body: `
      <p class="lede">O <b>tempo</b> é o elemento que o trabalho 3-D usa com mais naturalidade, porque o observador o encontra ao longo do tempo.</p>
      <ul>
        <li>A obra <b>cinética</b> se move: pelo ar, pela água, por um motor ou por um toque. Na figura, uma hélice vermelha dá uma volta a cada ${M.TIME.vane} s.</li>
        <li>A obra <b>efêmera</b> é feita para mudar ou desaparecer: gelo, areia, folhas, comida, uma linha de giz na chuva. Na figura, um bloco de gelo derrete até restar só ${pc(1 - M.TIME.melt)}. Andy Goldsworthy faz obras ao ar livre com gelo, folhas e pedra que derretem, voam ou apodrecem; muitas sobrevivem só em suas fotografias.</li>
        <li><b>Performance e instalação</b> se desenrolam enquanto o observador está presente, e o percurso dele por elas faz parte da obra.</li>
        <li>Até uma obra parada leva tempo para ser vista: a volta em torno de uma obra em vulto (a abertura) é uma sequência de vistas.</li>
      </ul>
      <p>O CED aceita imagens estáticas extraídas de vídeos ou filmes para o trabalho 3-D. Para uma obra que se move ou derrete, escolha as imagens que mostram a mudança: um antes e um depois, ou a obra em dois pontos do movimento.</p>`,
    cam: { target: [ST.time - 0.4, 2.6, 0], az: -8, el: 12, dist: 34 }, lit: 'vane', look: {}, scene: 'time',
    fig: "Uma obra que se move, uma obra que derrete",
  },
  {
    kicker: '1.11', title: "Os quinze elementos e onde eles são avaliados", sub: "evidência visual de habilidades 3-D",
    body: `
      <p class="lede">The ${EL.length} elements the CED lists, each as a small work. In the figure each in turn steps up on a red plinth.</p>
      ${elTable}
      <p>The elements are not a checklist to tick in one work: they are the vocabulary for describing and making decisions. They are scored as visual evidence of 3-D skills, in row D of the Sustained Investigation and criterion B of the Selected Works:</p>
      ${q("Visual evidence of rudimentary and moderate 2-D/3-D/Drawing skills. · Visual evidence of moderate and good 2-D/3-D/Drawing skills. · Visual evidence of good and advanced 2-D/3-D/Drawing skills.", "Sustained Investigation, linha D, pontos 1 · 2 · 3")}
      <p>The CED lists what making skilled work includes: selecting specific skills to develop, developing them through practice, experimentation and revision, and identifying them in a work with visual evidence from the work. In practice: name the element you are working on (“the void”, “the layers”), make it visible, and show it in your images.</p>`,
    cam: { target: [ST.sampler, 0.6, 0.4], az: -4, el: 38, dist: 46 }, lit: 'elements', look: {}, scene: 'sampler',
    fig: "Os quinze elementos",
  },
];

const deg = s => Math.round(M.faceAz(M.clk(s, 'value')));
export const PLATES = {
  gallery: { text: "O chão da sala: a obra o divide com o observador.", facts: () => [['viewers', '2']] },
  relief: { text: "Um relevo: formas que saem de um plano de fundo, feitas para serem vistas de frente. O alto-relevo se projeta bastante; o baixo-relevo mal se eleva.", facts: () => [["visto de", "frente"], ['back', "preso ao plano"]] },
  inround: { text: "Uma forma em vulto: independente e acabada de todos os lados. De lado, o anel é um buraco; de frente, uma borda fina.", facts: s => [["observador a", `${Math.round(M.viewAz(M.U(s, 'round')))}°`]] },
  viewer: { text: "Os observadores: um dá a volta inteira na obra em vulto; o outro só pode andar na frente do relevo.", facts: s => [['walk', `${Math.round(M.viewAz(M.U(s, 'round')))}° de 360°`], ["uma volta", `${M.RUN.round} s`]] },
  wire: { text: "Uma linha real: um arame com comprimento e quase nenhuma espessura, que marca o espaço sem preenchê-lo.", facts: s => { const l = M.lineU(M.U(s, 'line')); return [['drawn', pc(l.head - l.tail)]]; } },
  points: { text: "Pontos: onde a linha começa e onde está sua ponta agora.", facts: () => [['points', '2']] },
  beads: { text: "Uma linha implícita: contas separadas que se alinham, unidas pelo olho.", facts: () => [['beads', `${M.LINE.beads}`], ['touching', 'none']] },
  bent: { text: "Um plano curvado: curvo, ele fica em pé sozinho e guarda espaço no lado interno.", facts: () => [['joins', 'none']] },
  fold: { text: "Um plano dobrado: um vinco, duas metades que se encontram num ângulo. O vinco se lê como linha.", facts: s => [['fold', `${Math.round(M.foldDeg(M.U(s, 'plane')))}°`], ['most', `${M.FOLD.max}°`]] },
  slot: { text: "Planos com encaixe: cada um cortado até a metade por bordas opostas, de modo que deslizam um no outro formando uma cruz sem cola.", facts: s => [['engaged', pc(M.slotU(M.U(s, 'plane')))]] },
  closed: { text: "Formas fechadas: uma superfície externa contínua. O cubo é geométrico; a forma de seixo é orgânica.", facts: () => [['size', `${M.FORM.side} cm`]] },
  frame: { text: "Uma forma aberta: doze arestas e nenhuma face; o espaço passa por ela.", facts: () => [['edges', '12']] },
  volume: { text: "Volume: o espaço que a forma aberta envolve, o mesmo do cubo maciço.", facts: s => [['filled', `${n0(Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))))} cm³`], ['whole', `${n0(M.FORM_VOL)} cm³`]] },
  section: { text: "O corte: entra pela face da frente e mostra o que há dentro de cada bloco naquela profundidade.", facts: s => { const z = M.cutZ(M.clk(s, 'mass')); return [['depth', `${Math.round(z)} cm`], ['solid', "100% de material"], ['frame', pc(M.frameSection(z))]]; } },
  solid: { text: "Um bloco maciço: material de ponta a ponta. Toda massa.", facts: () => [['material', `${n0(M.FORM_VOL)} cm³`]] },
  lattice: { text: "Uma moldura de barras quadradas: o mesmo tamanho externo, um décimo da massa.", facts: () => [['bars', `12, ${F.t} cm de lado`], ['material', `${n0(M.FRAME_VOL)} cm³`], ["do maciço", pc(M.FRAME_SHARE)]] },
  occupied: { text: "Espaço ocupado: onde está o material do bloco.", facts: s => [['occupied', pc(1 - M.voidShare(M.voidW(M.U(s, 'space'))))]] },
  unoccupied: { text: "Espaço desocupado: o vazio através do bloco, parte da forma mesmo sem nada ali.", facts: s => { const w = M.voidW(M.U(s, 'space')); return [['opening', `${w.toFixed(1)} cm de lado`], ["da frente", pc(M.voidShare(w))]]; } },
  layers: { text: "Camadas: tábuas cortadas em círculos cada vez menores e empilhadas; suas bordas em degraus mostram como a forma foi feita.", facts: s => { const k = M.layersDown(M.U(s, 'layer')); return [['placed', `${k} of ${LY.n}`], ['height', `${k * LY.th} mm`]]; } },
  stylus: { text: "O estilete, como uma ponta de dedo: só sobe onde a superfície realmente sobe. O traço acima registra sua altura.", facts: s => { const x = M.stylusX(M.clk(s, 'texture')); return [['along', `${Math.round(x)} mm`], ['height', `${M.texH(x).toFixed(1)} mm`]]; } },
  actual: { text: "Textura real: relevos de verdade que dá para sentir.", facts: () => [['ridges', `${TX.ridges}`], ['each', `${TX.r} mm de altura`]] },
  implied: { text: "Textura implícita: os mesmos relevos, só pintados. A superfície é lisa.", facts: () => [['height', "0 mm"]] },
  scale: { text: "Uma escala de valores: do claro ao escuro em quatro degraus.", facts: () => [['steps', '4']] },
  whiteCube: { text: "Um cubo branco: sem matiz, então só o valor muda quando ele gira.", facts: s => [['turned', `${deg(s)}°`], ["face A", pc(M.faceValue(deg(s)))]] },
  redCube: { text: "Um cubo vermelho: sua cor local é vermelha em todas as faces; o valor de cada face muda conforme ela se volta para a luz ou se afasta dela.", facts: s => [['turned', `${deg(s)}°`], ["face A em relação à luz", `${M.faceOff(deg(s))}°`], ["valor da face A", pc(M.faceValue(deg(s)))]] },
  light: { text: "A luz: fixa, vinda da frente à esquerda. Cada face é iluminada conforme o quanto está voltada para ela.", facts: () => [['moves', 'never']] },
  inner: { text: "A forma interna: nunca muda. Só as paredes em volta mudam.", facts: () => [['parts', "um tambor e uma bola"]] },
  walls: { text: "As paredes: um só material cuja opacidade muda, de opaco a translúcido e a quase transparente.", facts: s => { const o = M.wallOpacity(M.clk(s, 'opacity')); return [['opacity', pc(o)], ['', M.opaWord(o)]]; } },
  vane: { text: "Uma obra cinética: uma hélice num pivô, girando.", facts: () => [["uma volta", `${M.TIME.vane} s`]] },
  ice: { text: "Uma obra efêmera: um bloco de gelo derretendo na sua bandeja.", facts: s => [['left', pc(M.iceLeft(M.U(s, 'time')))]] },
  elements: { text: 'The fifteen elements, in the CED’s order, each as a small work.', facts: s => [['now', `${M.sampleAt(s) + 1}. ${EL[M.sampleAt(s)]}`]] },
};
