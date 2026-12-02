// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const f = M.f;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sq = M.SQUARES.map(q => f(q.s, 3));
const neg = M.NEG.gap.map(g => pc(M.posShare(g)));
const view = k => M.VIEWS.find(v => v.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Composição e espaço", sub: "o plano pictórico, sua estrutura, o caminho do olhar e a ilusão de profundidade",
    body: `
      <p class="lede">A composição é o arranjo de tudo o que está dentro das bordas de uma obra: onde cada coisa fica, o seu tamanho, o que se deixa vazio e a ordem em que o olhar do espectador encontra tudo isso.</p>
      <p>A figura mostra a decisão básica. Um <b>plano pictórico</b> plano (${M.PLANE.w} × ${M.PLANE.h}, um formato 3:2) contém um <b>ponto focal</b> vermelho e um horizonte. O ponto focal vai do centro exato a cada um dos quatro lugares onde as linhas que dividem o plano em terços se cruzam, e o horizonte o acompanha. Nada mais muda, mas cada arranjo dá uma sensação diferente: parada ou inquieta, cheia ou aberta.</p>
      <p><b>Espaço</b> quer dizer duas coisas na obra 2-D. É a área real do plano pictórico, dividida entre as formas e o espaço ao redor delas (a <b>relação figura/fundo</b>). E é a <i>ilusão</i> de profundidade: uma superfície plana feita para parecer que se abre para a distância.</p>
      <p>Este capítulo segue essa ordem: o plano pictórico, seu formato e recorte; as estruturas que o organizam (terços, proporção áurea, grades de layout); o peso visual e o caminho do olhar; o espaço negativo; depois os indícios que criam profundidade, perspectiva linear, escorço e ponto de vista; e, por fim, as miniaturas, onde as composições são planejadas.</p>
      <p>O portfólio de AP 2-D Art and Design não tem prova escrita. A composição é avaliada como parte das <b>habilidades 2-D</b>: a linha D da rubrica da Sustained Investigation e o critério B da nota de Selected Works. A lista de habilidades 2-D do College Board cita espaço, plano, equilíbrio, movimento, ênfase, proporção, escala, hierarquia e a relação figura/fundo, e este capítulo usa todos eles.</p>`,
    cam: { target: [ST.thirds, 4.4, 0], az: -8, el: 10, dist: 52 }, lit: 'focal', look: {}, scene: 'thirds',
    fig: "Um ponto focal encontra o seu lugar",
  },
  {
    kicker: '4.1', title: "O plano pictórico e o seu formato", sub: "a superfície plana, sua forma e sua proporção",
    body: `
      <p class="lede">Toda obra 2-D começa como uma superfície plana com bordas: papel, tela, uma estampa, uma tela de computador. Essa superfície é o <b>plano pictórico</b>, e as suas bordas são as primeiras linhas da composição.</p>
      <p>Há duas maneiras de pensar nele, e os artistas usam as duas. Como <b>superfície plana</b>, é um campo a dividir com formas, linhas e planos, e tudo nele se relaciona com as bordas. Como <b>janela</b>, é um vidro pelo qual olhamos para um espaço imaginado; Leon Battista Alberti descreveu a pintura como uma janela aberta em <i>Da Pintura</i> (1435).</p>
      <p>O <b>formato</b> é a forma e o tamanho do plano pictórico. A sua <b>proporção</b> é a largura em relação à altura, muitas vezes escrita como razão (3:2) ou como decimal (largura ÷ altura). A figura mantém uma área e muda a forma:</p>
      ${tbl(['format', "largura ÷ altura", "encontrado em"], M.FORMATS.map(F => [F.name, f(M.ratioOf(F), 3), F.where]))}
      <ul>
        <li>Um formato <b>horizontal</b> (paisagem) enfatiza a largura: panoramas, calma, movimento de um lado a outro.</li>
        <li>Um formato <b>vertical</b> (retrato) enfatiza a altura: uma figura em pé, uma torre, uma queda de cima para baixo.</li>
        <li>Um <b>quadrado</b> puxa para o centro e para a quietude, já que nenhuma direção domina.</li>
      </ul>
      <p>O papel ISO é 1:√2 para que uma folha cortada ao meio tenha a mesma forma: metade do A4 é A5. Escolha o formato antes de compor, porque as mesmas formas arranjadas para um formato largo raramente sobrevivem espremidas num formato alto.</p>`,
    cam: { target: [ST.format, 4.8, 0], az: -6, el: 8, dist: 50 }, lit: 'format', look: {}, scene: 'format',
    fig: "Uma área, cinco formatos",
  },
  {
    kicker: '4.2', title: "Recorte e enquadramento", sub: "escolher as bordas e o que elas cortam",
    body: `
      <p class="lede">Um <b>recorte</b> decide o que está na imagem e o que fica de fora. Mover as bordas muda o tamanho do assunto, o seu lugar e aquilo de que ele parece tratar, sem mudar o assunto em si.</p>
      <p>A figura recorta um mesmo campo de ${M.FIELD.w} × ${M.FIELD.h} de quatro modos. No campo inteiro, o assunto vermelho ocupa ${pc(M.subjShare(M.CROPS[0]))} da imagem e é uma forma entre muitas. Um quadrado fechado de ${M.CROPS[1].w} × ${M.CROPS[1].h} faz com que ocupe ${pc(M.subjShare(M.CROPS[1]))} da imagem: não há dúvida sobre o que ela trata. Um recorte vertical de ${M.CROPS[2].w} × ${M.CROPS[2].h} (4:5) o coloca no cruzamento de duas linhas de terços. O último recorte passa a borda direto pelo assunto.</p>
      <ul>
        <li>Um <b>recorte fechado</b> aumenta a ênfase, a escala e a intimidade, e pode tornar difícil reconhecer uma coisa familiar. Um <b>recorte aberto</b> dá contexto e espaço.</li>
        <li>Uma composição <b>fechada</b> mantém tudo dentro das bordas. Uma composição <b>aberta</b> deixa as formas saírem por elas, sugerindo que a imagem continua além do quadro.</li>
        <li>Um recorte que atravessa uma forma cria tensão. Feito de propósito, é uma escolha forte; feito por acidente (uma cabeça cortada no queixo, uma forma que apenas roça a borda numa <b>tangência</b>), parece um erro.</li>
      </ul>
      <p><b>Enquadrar</b> é arranjar as coisas dentro das bordas, incluindo molduras dentro da imagem, como uma porta, uma janela ou um vão entre formas, que cercam o assunto e apontam para ele.</p>
      <p>O recorte funciona em qualquer meio: um cartão de visor erguido ao desenhar de observação, o quadro da câmera ou um recorte no software. O recorte também muda o formato, então a decisão do tópico 4.1 é tomada de novo.</p>`,
    cam: { target: [ST.crop, 5.2, 0], az: -6, el: 8, dist: 58 }, lit: 'cropFrame', look: {}, scene: 'crop',
    fig: "Quatro imagens em um campo",
  },
  {
    kicker: '4.3', title: "A regra dos terços", sub: "uma grade de nove e os seus quatro cruzamentos",
    body: `
      <p class="lede">Divida o plano pictórico em terços com duas linhas verticais e duas horizontais. A <b>regra dos terços</b> sugere pôr o ponto focal perto de um dos quatro cruzamentos, e o horizonte numa das linhas, em vez de no meio.</p>
      <p>No plano de ${M.PLANE.w} × ${M.PLANE.h} da figura, as linhas caem a ${f(M.PLANE.w / 3, 0)} e ${f(2 * M.PLANE.w / 3, 0)} na horizontal e a ${f(M.PLANE.h / 3, 2)} e ${f(2 * M.PLANE.h / 3, 2)} na vertical. Cada cruzamento divide as duas direções em partes desiguais, uma para duas. Um ponto focal centralizado e um horizonte pelo meio dividem o plano em metades iguais: simétrico e parado. Fora do centro, a maior parte do espaço se torna ativa, e o olho tem para onde viajar.</p>
      <p>O nome vem de <i>Remarks on Rural Scenery</i> (1797), de John Thomas Smith, mas é uma orientação, não uma lei. Centralizar também é uma escolha: para formalidade, simetria, confronto ou um assunto que encara direto o espectador. Os leitores não avaliam um portfólio verificando os terços; eles procuram decisões que claramente sirvam à obra.</p>
      <p>Use-a como ponto de partida. Posicione o ponto focal e depois avalie o equilíbrio, o espaço que sobra e o caminho que o olho segue, que as próximas páginas tratam um de cada vez.</p>`,
    cam: { target: [ST.thirds, 4.2, 0], az: -4, el: 6, dist: 44 }, lit: 'thirdsGrid', look: {}, scene: 'thirds',
    fig: "Terços e os quatro cruzamentos",
  },
  {
    kicker: '4.4', title: "A proporção áurea", sub: "φ ≈ 1.618: o que é e o que não é",
    body: `
      <p class="lede">Divida uma linha de modo que o todo esteja para a parte maior assim como a parte maior está para a menor. A razão que faz isso é a <b>proporção áurea</b>, φ (fi) = (1 + √5) ÷ 2 = ${f(M.PHI, 6)}…</p>
      <p>Euclides descreveu essa divisão, como a “razão extrema e média”, nos <i>Elementos</i>, por volta de 300 a.C. Os seus números estão ligados: 1 ÷ φ = φ − 1 = ${f(1 / M.PHI, 3)}, e φ² = φ + 1 = ${f(M.PHI ** 2, 3)}. Um <b>retângulo áureo</b> tem lados na razão φ. Corte um quadrado numa ponta e o pedaço que sobra é de novo um retângulo áureo, o que a figura faz ${M.GOLD.n} vezes: a partir do lado curto ${sq[0]}, os quadrados são ${sq.slice(1, 5).join(', ')} e assim por diante, e cada retângulo restante continua ${f(M.PHI, 3)} para 1.</p>
      <p>As razões entre <b>números de Fibonacci</b> vizinhos (${M.FIB.join(', ')}…) se aproximam de φ: 8 ÷ 5 = ${f(8 / 5, 3)}, 13 ÷ 8 = ${f(13 / 8, 3)}, 21 ÷ 13 = ${f(21 / 13, 3)}.</p>
      <p>A <b>seção áurea</b> de uma largura cai a ${f(M.GOLDEN_CUT, 3)} do caminho (${f(1 - M.GOLDEN_CUT, 3)} do outro lado), perto da linha de dois terços, em ${f(2 / 3, 3)}. Uma “grade fi” é uma grade de terços puxada levemente para o centro. Alguns designers a usaram de propósito: Le Corbusier construiu sobre ela o seu sistema de proporções Modulor (1948).</p>
      <p>Cuidado com os mitos. As afirmações de que o Partenon, a Grande Pirâmide, a <i>Mona Lisa</i> ou a concha do náutilo são construídos sobre φ não resistem a medições cuidadosas; a maioria depende de escolher quais pontos medir. Experimentos desde o de Gustav Fechner, na década de 1870, não mostraram de forma confiável que as pessoas prefiram retângulos áureos. É um sistema de proporção entre outros (o √2 do papel, razões simples como 2:3), não uma fórmula para a beleza.</p>`,
    cam: { target: [ST.golden, 4.6, 0], az: -4, el: 6, dist: 46 }, lit: 'squares', look: {}, scene: 'golden',
    fig: "Retângulos áureos dentro de retângulos áureos",
  },
  {
    kicker: '4.5', title: "Grades de layout", sub: "margens, colunas, calhas e linhas",
    body: `
      <p class="lede">Uma <b>grade</b> é um conjunto de guias invisíveis que dividem o plano pictórico em partes regulares. Os elementos postos nela compartilham bordas e larguras, e assim uma página, um cartaz ou uma série de obras se mantém coesa.</p>
      <ul>
        <li><b>Margens</b>: o espaço entre a borda da página e a área útil onde vai o conteúdo.</li>
        <li><b>Colunas</b>: divisões verticais da área útil. As <b>linhas</b> a dividem na horizontal; colunas e linhas juntas formam <b>módulos</b>.</li>
        <li><b>Calhas</b>: os vãos entre colunas e linhas.</li>
      </ul>
      <p>A grade da figura é uma página de ${M.PAGE.w} × ${M.PAGE.h} in com margens de ${M.PAGE.m} in, deixando uma área útil de ${M.LIVE.w} × ${M.LIVE.h} in. Quatro colunas com calhas de ${M.PAGE.gut} in medem cada uma (${M.LIVE.w} − 3 × ${M.PAGE.gut}) ÷ 4 = ${M.COL} in de largura; cinco linhas medem cada uma ${M.ROW} in de altura. Um bloco que ocupa <i>n</i> colunas tem <i>n</i> larguras de coluna mais <i>n</i> − 1 calhas: duas colunas ${M.spanW(2)} in, três ${M.spanW(3)} in, as quatro ${M.spanW(4)} in.</p>
      <p>Os mesmos seis blocos se encaixam em três layouts. Cada um começa e termina na borda de uma coluna, então imagem, título e texto ficam alinhados por mais que se movam. Esse alinhamento cria <b>unidade</b>; as diferenças de tamanho ao longo da grade criam <b>hierarquia</b>, dizendo ao espectador o que ler primeiro.</p>
      <p><i>Grid Systems in Graphic Design</i> (1981), de Josef Müller-Brockmann, apresentou o método aos designers. Uma grade também é útil fora do layout: uma série modular de fotografias, quadros numa sequência ou a estrutura subjacente de um pintor. Quebrar a grade uma vez, de propósito, é um jeito forte de dar ênfase a um elemento.</p>`,
    cam: { target: [ST.grid + 0.6, 4.8, 0], az: -4, el: 6, dist: 46 }, lit: 'img', look: {}, scene: 'grid',
    fig: "Uma grade, três layouts",
  },
  {
    kicker: '4.6', title: "Peso visual", sub: "o que faz uma parte da imagem parecer pesada",
    body: `
      <p class="lede">Algumas partes de uma composição puxam o olhar mais do que outras e parecem mais pesadas. Essa atração é o <b>peso visual</b>, e equilibrá-lo é o que impede a composição de parecer que vai tombar.</p>
      <p>O peso cresce com:</p>
      <ul>
        <li><b>Tamanho</b>: uma forma maior pesa mais.</li>
        <li><b>Valor e contraste</b>: uma forma escura sobre fundo claro (ou clara sobre escuro) pesa mais que uma forma de valor próximo ao do fundo.</li>
        <li><b>Cor</b>: cores saturadas e quentes pesam mais que as opacas e frias (capítulo 3).</li>
        <li><b>Isolamento</b>: uma forma sozinha pesa mais que a mesma forma no meio de uma multidão.</li>
        <li><b>Posição</b>: formas longe do centro e no alto da imagem pesam mais.</li>
        <li><b>Detalhe e textura</b>: uma área movimentada pesa mais que uma lisa; rostos e palavras atraem o olho primeiro.</li>
      </ul>
      <p>A figura transforma isso numa regra prática hipotética: peso = área × um fator de valor (${M.VW.light} para claro, ${M.VW.dark} para escuro), e o seu efeito de giro = peso × distância ao centro, como numa gangorra. O quadrado grande e claro (lado ${M.LEFT.side}, peso ${M.weightOf(M.LEFT)}) fica a ${M.LEFT.d} do centro: ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}. O quadrado pequeno e escuro (lado ${M.RIGHT.side}, peso ${M.weightOf(M.RIGHT)}) só o equilibra a ${f(M.D_EVEN, 2)} do centro, já que ${M.weightOf(M.RIGHT)} × ${f(M.D_EVEN, 2)} = ${M.MOM_L}.</p>
      <p>Ninguém mede o peso assim; o olho o julga. Mas a ideia é real: uma forma pequena, escura e isolada, bem afastada, pode equilibrar uma grande e clara perto do meio. Isso é o equilíbrio assimétrico, que o capítulo 2 coloca ao lado da simetria e do equilíbrio radial.</p>`,
    cam: { target: [ST.weight, 4.4, 0], az: -4, el: 6, dist: 48 }, lit: 'dense', look: {}, scene: 'weight',
    fig: "Peso contra distância",
  },
  {
    kicker: '4.7', title: "O caminho do olhar", sub: "entrada, ponto focal e movimento por uma composição",
    body: `
      <p class="lede">O espectador não absorve uma imagem toda de uma vez. O olho pousa em algum lugar, em geral o ponto de maior ênfase, e depois passa de uma área à seguinte. Projetar esse percurso é projetar o <b>movimento</b>.</p>
      <p>O caminho do olhar da figura é um percurso provável para a sua imagem, parada por parada:</p>
      <ol>${M.STOPS.map(q => `<li><b>${q.name[0].toUpperCase() + q.name.slice(1)}</b>: ${q.why}.</li>`).join('')}</ol>
      <p>Da fileira, o caminho volta ao ponto focal, de modo que o olho circula dentro da imagem em vez de sair dela.</p>
      <p>O que move o olho:</p>
      <ul>
        <li><b>Contraste</b>: o olho vai primeiro à diferença mais forte de valor, cor, tamanho ou detalhe.</li>
        <li><b>Linhas e bordas</b>, reais ou <b>implícitas</b>: uma linha de visão, um gesto que aponta, bordas que se alinham.</li>
        <li>As <b>diagonais</b> parecem ativas e levam o olho ao longo do seu comprimento; horizontais e verticais parecem estáveis.</li>
        <li>A <b>repetição</b> cria um ritmo que o olho segue.</li>
        <li><b>Hierarquia</b>: um primeiro, um segundo e um terceiro claros, para o olho saber aonde ir em seguida.</li>
      </ul>
      <p>Atenção às saídas. Uma linha forte que corre direto para um canto leva o olho para fora da imagem; uma forma perto da borda que se volta para dentro o devolve. Estudos de rastreamento ocular em telas com muito texto mostram que os leitores de idiomas escritos da esquerda para a direita tendem a começar pelo canto superior esquerdo, então, onde o texto importa, essa é a entrada natural.</p>`,
    cam: { target: [ST.path, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'eyepath', look: {}, scene: 'path',
    fig: "Um percurso para o olho",
  },
  {
    kicker: '4.8', title: "Espaço negativo", sub: "a relação figura/fundo; o espaço como forma",
    body: `
      <p class="lede">Cada parte do plano pictórico é <b>espaço positivo</b> (as formas, a figura) ou <b>espaço negativo</b> (o espaço em torno e entre elas, o fundo). O espaço negativo não é sobra: tem formas próprias, e essas formas fazem parte da composição.</p>
      <p>A figura põe quatro quadrados escuros nos cantos de um plano de ${M.NEG.side} × ${M.NEG.side}. Olhe para os quadrados e o espaço é só fundo; olhe para o espaço e ele vira uma cruz. À medida que o vão aumenta de ${M.NEG.gap[0]} para ${M.NEG.gap[1]}, a parte do plano ocupada pelos quadrados cai de ${neg[0]} para ${neg[1]}, e a cruz cresce de uma fresta até virar a forma mais forte.</p>
      <ul>
        <li><b>Relação figura/fundo</b>: como as formas positivas e negativas se relacionam. Quando as duas se leem como formas, a relação é <b>ambígua</b> e pode se inverter, como na figura do vaso ou dois rostos publicada pelo psicólogo Edgar Rubin em 1915.</li>
        <li>O espaço negativo <b>ativo</b> tem uma forma deliberada e faz trabalho: separa, enquadra ou aponta. O espaço negativo <b>passivo</b> é o que sobra depois que as formas são postas.</li>
        <li><b>Espaço para olhar ou se mover</b>: deixar mais espaço à frente de um assunto que olha ou se desloca numa direção dá a ele para onde ir.</li>
      </ul>
      <p><i>Composition</i> (1899), de Arthur Wesley Dow, ensinou a ideia japonesa de <b>notan</b>, o equilíbrio entre massas claras e escuras, como exercício básico disso. Desenhar as formas negativas em vez do objeto também é um modo padrão de acertar as proporções, já que uma forma desconhecida é desenhada como é vista, não como se supõe que seja.</p>`,
    cam: { target: [ST.negative - 0.8, 5.6, 0], az: -4, el: 6, dist: 48 }, lit: 'cross', look: {}, scene: 'negative',
    fig: "O espaço entre é uma forma",
  },
  {
    kicker: '4.9', title: "Sobreposição, tamanho e posição", sub: "fazer uma superfície plana parecer funda",
    body: `
      <p class="lede">O plano pictórico é plano, mas alguns indícios fazem com que ele se leia como espaço profundo. Cada um é algo que o olho já usa para julgar a distância no mundo.</p>
      <p>A figura começa com cinco formas idênticas lado a lado e depois acrescenta os indícios um de cada vez:</p>
      <ul>
        <li><b>Sobreposição</b>: uma forma que cobre parte de outra está na frente dela. É o indício isolado mais forte e funciona mesmo sem mais nada.</li>
        <li><b>Tamanho relativo</b>: de coisas idênticas, a menor parece mais distante. Aqui cada forma tem ${f(M.DEPTH.shrink, 2)} do tamanho da anterior, então a quinta tem ${f(M.scaleOf(M.DEPTH.n - 1), 2)} do tamanho da primeira.</li>
        <li><b>Posição vertical</b>: no chão, as coisas mais distantes ficam mais altas na imagem, mais perto do horizonte. (Acima da altura dos olhos isso se inverte: nuvens mais distantes ficam mais baixas, mais perto do horizonte.)</li>
      </ul>
      <p>Mais dois indícios contam a mesma história: o <b>detalhe e a textura</b> ficam mais finos e mais densos com a distância, e a <b>perspectiva atmosférica</b>, o último indício que a figura acrescenta, é o assunto da próxima página.</p>
      <p>Juntos, eles dividem uma imagem em <b>primeiro plano</b>, <b>plano médio</b> e <b>fundo</b>. Poucos indícios dão um <b>espaço raso</b>, como camadas de papel bem juntas; muitos dão um <b>espaço profundo</b>. Nenhum é melhor. Planos achatados e sobrepostos também são uma habilidade 2-D (plano e camada estão ambos na lista do College Board), e indícios que se contradizem, como uma forma pequena sobrepondo uma grande, podem criar ambiguidade de propósito.</p>`,
    cam: { target: [ST.depth, 4.6, 0], az: -4, el: 6, dist: 56 }, lit: 'shapes5', look: {}, scene: 'depth',
    fig: "Indícios de profundidade acrescentados um a um",
  },
  {
    kicker: '4.10', title: "Perspectiva atmosférica", sub: "distância em valor, contraste e cor",
    body: `
      <p class="lede">O ar não é perfeitamente limpo. A umidade e a poeira dispersam a luz, então, quanto mais longe está uma coisa, mais ar há entre ela e o olho, e mais ela desbota. Essa é a <b>perspectiva</b> <b>atmosférica</b> (ou <b>aérea</b>).</p>
      <p>Com a distância, as coisas ficam:</p>
      <ul>
        <li><b>Mais claras em valor</b> e <b>com menos contraste</b>: os escuros sobem em direção ao valor do céu.</li>
        <li><b>Com menos detalhes</b> e bordas mais suaves.</li>
        <li><b>Menos saturadas</b> e <b>mais frias</b>, deslocando-se para o azul.</li>
      </ul>
      <p>Na figura, cada forma tem a mesma tinta, mais desbotada quanto mais ao fundo está: a mais distante, em ${pc(M.hazeOf(M.DEPTH.n - 1))}. Com a sobreposição, o tamanho e a posição já definidos, a névoa completa a profundidade. Leonardo da Vinci descreveu o efeito em suas anotações sobre pintura, e os paisagistas o usam desde então.</p>
      <p>Funciona em qualquer meio. Num desenho, pressione mais e mantenha as bordas nítidas na frente, mais leves e suaves atrás. Numa fotografia, a neblina ou a bruma fazem isso; no trabalho digital, camadas com <b>opacidade</b> menor ou cobertas por um plano claro e <b>transparente</b>. Invertê-la (distância escura e nítida atrás de um primeiro plano claro) achata o espaço ou o torna estranho, o que também pode ser o objetivo.</p>`,
    cam: { target: [ST.depth - 2.4, 4, 0], az: -4, el: 6, dist: 40 }, lit: 'far', look: {}, scene: 'depth',
    fig: "Mais pálido com a distância",
  },
  {
    kicker: '4.11', title: "Perspectiva linear: um ponto", sub: "linha do horizonte, ponto de fuga, ortogonais",
    body: `
      <p class="lede">A <b>perspectiva linear</b> é um sistema geométrico para desenhar a profundidade: linhas paralelas que se afastam do espectador são desenhadas convergindo, até se encontrarem num <b>ponto de fuga</b> na <b>linha do horizonte</b>.</p>
      <p>Filippo Brunelleschi a demonstrou em Florença no início de 1400, e Alberti registrou o método por escrito em 1435. Seus termos:</p>
      <ul>
        <li><b>Linha do horizonte</b>: a <b>altura dos olhos</b> do espectador. É onde o horizonte estaria, visível ou não.</li>
        <li><b>Ponto de fuga</b> (PF): onde as linhas paralelas que se afastam se encontram, no horizonte.</li>
        <li><b>Ortogonais</b>: as linhas que se afastam, desenhadas em direção ao PF. As arestas horizontais e verticais paralelas ao plano pictórico continuam horizontais e verticais.</li>
      </ul>
      <p>Na <b>perspectiva de um ponto</b>, o objeto está de frente para nós, então a sua face frontal é desenhada na forma verdadeira e toda aresta que vai para trás corre para um só PF. A caixa da figura mantém uma face frontal de ${M.ONE.box[0]} × ${M.ONE.box[1]} enquanto circula o PF; a face de trás é a da frente reduzida em ${M.ONE.k} do caminho em direção ao PF.</p>
      <p>Onde ela fica em relação à altura dos olhos decide o que aparece. <b>Abaixo</b> do horizonte olhamos de cima para ela e vemos o topo; <b>acima</b>, vemos a parte de baixo; <b>no</b> horizonte, nenhuma das duas. À esquerda do PF aparece o seu lado direito, à direita o seu lado esquerdo. Corredores, estradas e salas vistos de frente ao longo do seu comprimento são cenas de um ponto.</p>`,
    cam: { target: [ST.onept, 4.6, 0], az: -4, el: 6, dist: 50 }, lit: 'orth1', look: {}, scene: 'onept',
    fig: "Um ponto de fuga",
  },
  {
    kicker: '4.11', title: "Perspectiva linear: dois pontos", sub: "um canto voltado para o espectador",
    body: `
      <p class="lede">Gire a caixa de modo que um canto aponte para o espectador, e nenhuma face fique de frente para o plano pictórico. Agora as suas arestas horizontais correm para trás em duas direções, cada uma para o seu ponto de fuga na mesma linha do horizonte: <b>perspectiva de dois pontos</b>.</p>
      <p>Para construí-la, como faz a figura:</p>
      <ol>
        <li>Desenhe a linha do horizonte e dois pontos de fuga nela (aqui a ${2 * M.TWO.vp} unidades de distância).</li>
        <li>Desenhe a <b>aresta principal</b>, o canto vertical mais próximo do espectador (${M.TWO.edge} unidades de altura).</li>
        <li>Trace linhas do topo e da base dela até cada ponto de fuga.</li>
        <li>Escolha onde os lados terminam e desenhe as arestas verticais de trás entre essas linhas.</li>
        <li>De cada aresta de trás, trace linhas até o ponto de fuga <i>oposto</i>. Onde elas se cruzam fica o canto distante do topo (ou da base).</li>
      </ol>
      <p>As arestas verticais continuam verticais. Valem as mesmas regras de um ponto: abaixo da altura dos olhos aparece o topo, acima dela a parte de baixo. Pontos de fuga bem afastados dão uma visão calma e natural; muito próximos, exageram a profundidade e distorcem a caixa.</p>
      <p>Vistas de muito acima ou muito abaixo, as verticais de um objeto alto também convergem, para um terceiro ponto de fuga acima ou abaixo da imagem: a <b>perspectiva de três pontos</b>, a visão do tópico 4.13. A perspectiva é uma ferramenta para convencer com o espaço, mas muitas obras 2-D fortes a dobram ou a ignoram, achatando o espaço ou misturando pontos de vista de propósito.</p>`,
    cam: { target: [ST.twopt, 4.6, 0], az: -4, el: 6, dist: 54 }, lit: 'vp2', look: {}, scene: 'twopt',
    fig: "Dois pontos de fuga",
  },
  {
    kicker: '4.12', title: "Escorço", sub: "comprimento perdido para a profundidade",
    body: `
      <p class="lede">Uma forma que aponta para o espectador ou se afasta dele parece mais curta que o seu comprimento verdadeiro, e a ponta mais próxima parece maior. Desenhar isso é o <b>escorço</b>.</p>
      <p>A figura inclina um cartão para trás a partir da vertical. Ignorando a convergência da perspectiva, um comprimento inclinado θ para longe do plano pictórico é desenhado com cos θ do seu tamanho: a 60°, o cartão de ${M.CARD.h} unidades é desenhado com ${f(M.CARD.h * M.shortOf(60), 0)} unidades de altura (cos 60° = ${f(M.shortOf(60), 2)}); a ${M.CARD.tilt[1]}°, com ${f(M.CARD.h * M.shortOf(M.CARD.tilt[1]), 2)} (× ${f(M.shortOf(M.CARD.tilt[1]), 2)}). A sua largura, que não se inclina, permanece a mesma. O círculo nele vira uma <b>elipse</b> cujo eixo menor é cos θ do eixo maior.</p>
      <ul>
        <li>Um braço apontado para o espectador: a mão se agiganta, o antebraço quase desaparece e as formas se <b>sobrepõem</b>.</li>
        <li>Um tampo de mesa visto de uma cadeira: muito mais fundo na realidade do que no papel.</li>
        <li>O topo de um copo ou de uma roda virada: uma elipse, mais achatada quanto mais perto da altura dos olhos.</li>
      </ul>
      <p>O erro comum é desenhar o que se sabe (um braço é comprido) em vez do que se vê. A <b>medição visual</b> ajuda: segure um lápis com o braço esticado, meça uma parte contra outra e transfira a comparação. O escorço exagerado, com a parte próxima ainda maior, é um jeito de fazer uma forma saltar em direção ao espectador.</p>`,
    cam: { target: [ST.fore, 4.6, 0], az: -14, el: 12, dist: 48 }, lit: 'drawn', look: {}, scene: 'fore',
    fig: "Inclinado para longe, desenhado mais curto",
  },
  {
    kicker: '4.13', title: "Ponto de vista", sub: "altura dos olhos, vista de cima e vista de baixo",
    body: `
      <p class="lede">Onde o espectador está é uma decisão de composição. Suba ou baixe o olho e o horizonte se move, aparecem outras faces das coisas e o caráter do assunto muda.</p>
      <p>A figura mantém um bloco de ${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m e move o olho; a folha ao lado é a imagem que esse olho faria.</p>
      <ul>
        <li><b>Altura dos olhos</b> (${view('level').eye} m, um adulto em pé): comum e neutra. O horizonte cruza o bloco exatamente a ${view('level').eye} m, porque tudo que está na altura do olho fica na linha do horizonte. Pela mesma razão, em terreno plano, as cabeças de adultos em pé da mesma altura do espectador se alinham ao longo do horizonte, perto ou longe.</li>
        <li><b>Vista de cima</b> (olho de pássaro, ${view('bird').eye} m): de cima. O topo aparece, o horizonte fica alto ou sai da imagem, e o assunto pode parecer pequeno, mapeado ou vulnerável.</li>
        <li><b>Vista de baixo</b> (olho de minhoca, ${view('worm').eye} m): perto do chão. O horizonte fica baixo, o bloco se agiganta e as arestas verticais começam a convergir para cima. O assunto parece monumental ou ameaçador.</li>
      </ul>
      <p>Um ponto de vista inesperado é um dos modos mais simples de renovar um assunto familiar. Experimentar um assunto de vários pontos de vista é uma forma direta de <b>experimentação</b>, e uma série de obras pode girar em torno de como o ponto de vista muda o significado.</p>`,
    cam: { target: [ST.view - 1.8, 4.4, 0], az: -6, el: 8, dist: 66 }, lit: 'eye', look: {}, scene: 'view',
    fig: "Três alturas do olho",
  },
  {
    kicker: '4.14', title: "Miniaturas e estudos", sub: "planejar uma composição antes de fazê-la",
    body: `
      <p class="lede">As composições raramente saem certas na primeira vez. As <b>miniaturas</b> são esboços pequenos e rápidos das grandes formas de uma composição, feitos para comparar opções antes de se decidir por uma.</p>
      <p>A figura testa ${M.THUMBS.length} arranjos das mesmas três coisas (um assunto, uma barra escura e um horizonte) e depois desenvolve cada um, em sequência, no tamanho de um estudo:</p>
      <ol>${M.THUMBS.map(t => `<li>${t.name}</li>`).join('')}</ol>
      <ul>
        <li>Desenhe as miniaturas na <b>mesma proporção</b> da obra final, com o quadro desenhado primeiro, ou o plano não se transfere.</li>
        <li>Mantenha-as pequenas e simples: formas grandes e três ou quatro valores, sem detalhes. O objetivo é a estrutura.</li>
        <li>Mude uma coisa de cada vez: o recorte, o ponto de vista, o horizonte, o tamanho do assunto, o padrão de claros e escuros.</li>
      </ul>
      <p>Um <b>estudo de composição</b> leva a miniatura mais forte adiante: maior, com o valor resolvido, às vezes com cor, nos materiais da peça final. Os estudos mostram problemas enquanto ainda é barato corrigi-los.</p>
      <p>Isso é <b>prática, experimentação e revisão</b> no sentido do College Board, e pode ser mostrado. As 15 imagens da Sustained Investigation podem incluir detalhes e imagens de processo, então uma página de miniaturas ao lado da obra pronta é evidência visual de como a composição foi encontrada.</p>`,
    cam: { target: [ST.thumbs - 0.6, 5, 0], az: -4, el: 6, dist: 64 }, lit: 'pick', look: {}, scene: 'thumbs',
    fig: "Seis planos e um estudo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const foc = s => { const q = M.cycle(s, 'thirds', M.FOCAL.length); return M.FOCAL[q.go > 0.5 ? q.next : q.k]; };
const fmt = s => { const q = M.cycle(s, 'format', M.FORMATS.length, 0.7); return M.FORMATS[q.go > 0.5 ? q.next : q.k]; };
const crop = s => { const q = M.cycle(s, 'crop', M.CROPS.length); return M.CROPS[q.go > 0.5 ? q.next : q.k]; };
const gold = s => M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k];
const lay = s => { const q = M.cycle(s, 'grid', M.LAYOUTS.length, 0.7); return M.LAYOUTS[q.go > 0.5 ? q.next : q.k]; };
const dW = s => M.dAt(M.clk(s, 'weight'));
const stop = s => { const p = M.pathAt(M.clk(s, 'path')); return M.STOPS[p.move > 0.5 ? p.next : p.k]; };
const gap = s => M.gapAt(M.clk(s, 'negative'));
const cues = s => { const on = M.cuesAt(M.U(s, 'depth')); return M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name).join(', ') || 'none'; };
const one = s => { const c = M.oneAt(M.clk(s, 'onept')); return M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); };
const two = s => { const c = M.twoAt(M.clk(s, 'twopt')); return c.y + M.TWO.edge < M.TWO.hz ? 'top' : c.y > M.TWO.hz ? 'underside' : "nem o topo nem a parte de baixo"; };
const tilt = s => M.tiltOf(M.clk(s, 'fore'));
const vw = s => { const v = M.viewAt(s); return { ...v, name: M.VIEWS[v.go > 0.5 ? v.next : v.k].name }; };
const thumb = s => { const q = M.thumbAt(s); return q.go > 0.5 ? q.next : q.k; };
const shows = o => ['top', 'bottom', 'left', 'right'].filter(k => o[k]).map(k => k === 'bottom' ? 'underside' : `${k}${k === 'top' ? '' : ' side'}`).join(' and ') || "só a frente";
export const PLATES = {
  plane: { text: "O plano pictórico: a superfície plana da obra. Aqui, um retângulo 3:2, o formato de um quadro de filme de 35 mm.", facts: () => [['size', `${M.PLANE.w} × ${M.PLANE.h}`], ["proporção", f(M.PLANE.w / M.PLANE.h, 2)]] },
  horizon: { text: "A linha do horizonte: onde o chão encontra o céu. Pelo meio, divide o plano ao meio; sobre uma linha de terço, dá mais espaço ao céu ou ao chão.", facts: s => [['height', `${f(M.horizonOf(foc(s)), 2)} da altura`]] },
  thirdsGrid: { text: "A grade de terços: duas linhas verticais e duas horizontais que dividem o plano em nove partes iguais. Os quatro cruzamentos são os lugares usuais para um ponto focal.", facts: () => [["verticais em", `${f(M.PLANE.w / 3, 0)} e ${f(2 * M.PLANE.w / 3, 0)} na horizontal`], ["horizontais em", `${f(M.PLANE.h / 3, 2)} e ${f(2 * M.PLANE.h / 3, 2)} na vertical`]] },
  focal: { text: "O ponto focal: a área de maior ênfase, onde o olho pousa primeiro. Movê-lo muda o equilíbrio e o espaço da imagem inteira.", facts: s => { const p = foc(s); return [["agora em", p.name], ['effect', p.note]]; } },
  format: { text: "O formato: a forma e o tamanho do plano pictórico. A sua proporção é largura ÷ altura.", facts: s => { const F = fmt(s), z = M.sizeOf(F); return [['format', F.name], ["largura ÷ altura", f(M.ratioOf(F), 3)], ["desenhado em", `${f(z.w, 2)} × ${f(z.h, 2)}`]]; } },
  ghosts: { text: "Os cinco formatos padrão traçados com a mesma área, de modo que só a forma muda.", facts: () => [['area', `${M.FMT_AREA} unidades quadradas cada`]] },
  subject: { text: "Um assunto no centro de cada formato. Num formato largo, domina o espaço ao lado; num formato alto, o espaço acima e abaixo.", facts: s => [['format', fmt(s).name]] },
  field: { text: "O campo: tudo o que o artista poderia incluir, antes de qualquer recorte.", facts: () => [['size', `${M.FIELD.w} × ${M.FIELD.h}`]] },
  subjectC: { text: "O assunto: um disco, que nunca se move. Só o recorte muda o quanto ele parece grande e central.", facts: s => [["parte do recorte", pc(M.subjShare(crop(s)))]] },
  cropFrame: { text: "O recorte: o quadro que decide o que está na imagem. Tudo fora dele é cortado.", facts: s => { const C = crop(s); return [['crop', C.name], ['size', `${C.w} × ${C.h}`], ["o assunto preenche", pc(M.subjShare(C))], ['effect', C.note]]; } },
  gold: { text: "Um retângulo áureo: o lado maior é φ ≈ 1.618 vezes o lado menor.", facts: () => [['sides', `${f(M.PHI * M.GOLD.h, 3)} × ${M.GOLD.h}`], ['φ', f(M.PHI, 6)]] },
  squares: { text: "Quadrados cortados em sequência do retângulo áureo. O lado de cada quadrado é o lado menor do retângulo de onde foi cortado; cada um tem 1 ÷ φ do tamanho do anterior.", facts: s => { const q = gold(s); return [["lado do quadrado", f(q.s, 3)], ["diminui em", `× ${f(1 / M.PHI, 3)} a cada vez`]]; } },
  rest: { text: "O retângulo que sobra depois de cada corte: áureo de novo, porque φ − 1 = 1 ÷ φ.", facts: s => { const r = gold(s).rest; return [['sides', `${f(Math.max(r.w, r.h), 3)} × ${f(Math.min(r.w, r.h), 3)}`], ['ratio', f(Math.max(r.w, r.h) / Math.min(r.w, r.h), 3)]]; } },
  thirdsLine: { text: "A seção áurea da largura (vermelho, 0.618 na horizontal) contra a linha de dois terços (cinza, 0.667): próximas, mas não iguais.", facts: () => [["seção áurea", f(M.GOLDEN_CUT, 3)], ["dois terços", f(2 / 3, 3)], ['difference', `${f((2 / 3 - M.GOLDEN_CUT) * M.PHI * M.GOLD.h, 2)} unidades neste retângulo`]] },
  page: { text: "Uma página em tamanho carta com margens iguais em volta.", facts: () => [['page', `${M.PAGE.w} × ${M.PAGE.h} pol`], ['margins', `${M.PAGE.m} in`], ["área útil", `${M.LIVE.w} × ${M.LIVE.h} pol`]] },
  columns: { text: "A grade: quatro colunas e cinco linhas dentro das margens, separadas por calhas. Colunas e linhas juntas formam módulos.", facts: () => [['column', `${M.COL} in`], ['row', `${M.ROW} in`], ['gutter', `${M.PAGE.gut} in`]] },
  img: { text: "O bloco de imagem: sempre com um número inteiro de colunas e linhas de largura, para se alinhar ao texto qualquer que seja o layout.", facts: s => { const L = lay(s), [, cs, , rs] = L.img; return [['layout', L.name], ['spans', `${cs} colunas × ${rs} linhas`], ['size', `${M.spanW(cs)} × ${M.spanH(rs)} pol`]]; } },
  blocks: { text: "Os blocos de título e texto: cada um começa e termina na grade, o que mantém as bordas alinhadas.", facts: s => [["o título ocupa", `${lay(s).head[1]} column${lay(s).head[1] > 1 ? 's' : ''}`]] },
  fulcrum: { text: "O centro do plano pictórico: o peso visual gira em torno dele, como numa gangorra.", facts: () => [] },
  wplane: { text: "O plano pictórico, equilibrado sobre o seu centro. Ele pende para o lado cujo peso × distância é maior (uma regra prática hipotética).", facts: s => [['left', f(M.MOM_L, 1)], ['right', f(M.weightOf(M.RIGHT) * dW(s), 1)]] },
  heavy: { text: "Um quadrado grande e claro: grande, mas de valor próximo ao do fundo e perto do centro.", facts: () => [['area', `${M.LEFT.side ** 2}`], ["fator de valor", `${M.LEFT.value}`], ['distance', `${M.LEFT.d}`], ["peso × distância", `${M.MOM_L}`]] },
  dense: { text: "Um quadrado pequeno e escuro: um quarto da área, mas escuro contra o fundo pálido. Longe o bastante, equilibra o grande.", facts: s => [['area', `${M.RIGHT.side ** 2}`], ["fator de valor", `${M.RIGHT.value}`], ["distância agora", f(dW(s), 2)], ["equilibra a", f(M.D_EVEN, 2)]] },
  pplane: { text: "Um plano pictórico composto para mover o olho em círculo. O bloco claro no canto inferior direito é discreto: o percurso o ignora.", facts: () => [] },
  focal2: { text: "O ponto focal: o contraste mais forte da imagem e a primeira parada.", facts: () => [['stop', '1']] },
  diag: { text: "Uma linha diagonal: ativa e direcional, conduz o olho do ponto focal para baixo, à esquerda.", facts: () => [['stop', '2']] },
  bar: { text: "Uma barra escura e alta perto da borda esquerda: prende o olho antes que ele saia e o volta para cima.", facts: () => [['stop', '3']] },
  row: { text: "Três discos repetidos: a repetição cria um ritmo que leva o olho de um lado a outro e de volta ao início.", facts: () => [['stop', '4']] },
  eyepath: { text: "O caminho do olhar: um percurso provável, do ponto focal pela imagem e de volta. Um caminho fechado mantém o olho dentro do quadro.", facts: s => { const q = stop(s); return [['now', q.name], ['why', q.why]]; } },
  negplane: { text: "O plano pictórico: cada parte dele é forma positiva ou espaço negativo.", facts: () => [['size', `${M.NEG.side} × ${M.NEG.side}`]] },
  shapes: { text: "As formas positivas: quatro quadrados escuros nos cantos.", facts: s => [['side', f(M.squareOf(gap(s)), 2)], ["parte do plano", pc(M.posShare(gap(s)))]] },
  cross: { text: "O espaço negativo: o vão entre os quadrados, que se lê como uma cruz depois que você o observa.", facts: s => [['width', f(gap(s), 2)], ["parte do plano", pc(1 - M.posShare(gap(s)))]] },
  depthPlane: { text: "Um plano pictórico plano com um chão abaixo do horizonte. A profundidade é pura ilusão.", facts: () => [] },
  horizon2: { text: "O horizonte: as formas no chão ficam mais altas, mais perto dele, quanto mais distantes devem parecer.", facts: () => [] },
  shapes5: { text: "Formas idênticas. Só os indícios de sobreposição, tamanho, posição e névoa fazem algumas parecerem mais distantes.", facts: s => [["indícios ligados:", cues(s)], ["passo de tamanho", `× ${M.DEPTH.shrink}`]] },
  far: { text: "A forma mais distante: a menor, a mais alta, atrás das outras e a mais pálida.", facts: () => [['size', `${f(M.scaleOf(M.DEPTH.n - 1), 2)} da mais próxima`], ['faded', pc(M.hazeOf(M.DEPTH.n - 1))]] },
  onePlane: { text: "O plano pictórico: a caixa é desenhada nele, plana.", facts: () => [] },
  horizon1: { text: "A linha do horizonte, na altura dos olhos do espectador. Acima dela vemos as partes de baixo; abaixo, os topos.", facts: () => [['height', `${M.ONE.hz}`]] },
  vp1: { text: "O ponto de fuga: onde se encontram todas as arestas que correm direto para trás, a partir do espectador.", facts: () => [['on', "a linha do horizonte"]] },
  orth1: { text: "Ortogonais: as linhas que se afastam, desenhadas de cada canto da face frontal até o ponto de fuga.", facts: () => [["todas se encontram em", "o ponto de fuga"]] },
  box1: { text: "A caixa em perspectiva de um ponto: a face frontal mantém a forma verdadeira; a face de trás é a da frente reduzida em direção ao ponto de fuga.", facts: s => [["face frontal", `${M.ONE.box[0]} × ${M.ONE.box[1]}`], ["escala da face de trás", `${M.ONE.k}`], ["vemos", shows(one(s))]] },
  twoPlane: { text: "O plano pictórico do desenho de dois pontos.", facts: () => [] },
  horizon3: { text: "A linha do horizonte na altura dos olhos: os dois pontos de fuga ficam nela.", facts: () => [['height', `${M.TWO.hz}`]] },
  vp2: { text: "Dois pontos de fuga: um para cada conjunto de arestas horizontais da caixa.", facts: () => [['apart', `${2 * M.TWO.vp} units`]] },
  lines2: { text: "Linhas de construção das arestas da caixa até os pontos de fuga. O canto distante fica onde se cruzam as linhas para pontos de fuga opostos.", facts: () => [] },
  box2: { text: "A caixa de quina: as arestas verticais continuam verticais; as horizontais se afastam para dois pontos de fuga.", facts: s => [["aresta principal", `${M.TWO.edge} units`], ["vemos", `dois lados e o ${two(s)}`]] },
  table: { text: "O tampo da mesa em que o cartão está em pé.", facts: () => [] },
  card: { text: "O cartão, articulado na borda de baixo e inclinando-se para trás, para longe do plano pictórico.", facts: s => [["altura verdadeira", `${M.CARD.h}`], ['tipped', `${Math.round(tilt(s))}°`]] },
  drawn: { text: "O desenho do cartão: a altura dele encolhe para cos θ da altura verdadeira; a largura não muda; o círculo vira uma elipse.", facts: s => [["altura desenhada", f(M.CARD.h * M.shortOf(tilt(s)), 2)], ["cos θ", f(M.shortOf(tilt(s)), 2)]] },
  ruler: { text: "A altura verdadeira (cinza) contra a altura desenhada (vermelho).", facts: s => [['true', `${M.CARD.h}`], ['drawn', f(M.CARD.h * M.shortOf(tilt(s)), 2)]] },
  ground5: { text: "Terreno plano, compartilhado pelo olho e pelo bloco.", facts: () => [] },
  block: { text: "Um bloco, girado de modo que dois dos seus lados fiquem voltados para o olho.", facts: () => [['size', `${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m`]] },
  eye: { text: "O olho: a sua altura decide o ponto de vista. Ele fica sempre à mesma distância do centro do bloco e olha para ele.", facts: s => { const v = vw(s); return [["altura do olho", `${f(v.eye, 1)} m`], ['view', v.name]]; } },
  level: { text: "Altura dos olhos: uma linha horizontal a partir do olho. No desenho, é a linha do horizonte.", facts: s => [['height', `${f(vw(s).eye, 1)} m`]] },
  drawing: { text: "A imagem que esse olho faria, projetando cada canto do bloco em direção ao olho sobre o plano pictórico.", facts: s => [['view', vw(s).name]] },
  thumbsA: { text: "Seis miniaturas: o mesmo assunto, barra e horizonte arranjados de seis jeitos.", facts: () => [['format', "3:2, igual ao estudo"]] },
  pick: { text: "A miniatura em avaliação. Cada uma é testada em tamanho maior antes de se escolher uma.", facts: s => [['thumbnail', `${thumb(s) + 1} of ${M.THUMBS.length}`], ['plan', M.THUMBS[thumb(s)].name]] },
  study: { text: "O estudo de composição: o plano desenvolvido em tamanho maior, para que o seu equilíbrio e o seu espaço possam ser julgados.", facts: s => [["da miniatura", `${thumb(s) + 1}`]] },
};
