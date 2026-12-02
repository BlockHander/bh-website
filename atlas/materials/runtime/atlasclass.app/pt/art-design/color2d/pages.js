// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const r = x => Math.round(x);
const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Ls = "<i>L</i>*";
const S = k => M.SCHEMES.find(x => x.key === k);
const names = k => S(k).at.map(M.hue).join(', ');
const step = L => M.stepAt(L).toFixed(1);
const dims = s => M.dimsAt(M.U(s, 'dims'));
const mixD = s => M.mixD(M.U(s, 'mix'));

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Cor", sub: "matiz, valor, saturação, mistura e interação",
    body: `
      <p class="lede">A cor costuma ser a primeira coisa que o observador percebe e a mais difícil de controlar, porque uma cor nunca é vista sozinha: ela muda com a luz, com a superfície em que está e com todas as cores ao lado.</p>
      <p>Qualquer cor pode ser descrita por três qualidades separadas. Seu <b>matiz</b> é a família da cor, uma posição no círculo cromático. Seu <b>valor</b> é o quanto ela é clara ou escura. Sua <b>saturação</b> (também chamada de intensidade ou croma) é o quanto ela é pura ou acinzentada. A figura muda uma qualidade de cada vez. Primeiro o matiz percorre o círculo, do vermelho ao azul. Depois o azul desbota até um cinza do mesmo valor. Por fim, o vermelho é clareado com branco e escurecido com preto. Observe os três ponteiros: só um se mexe por vez.</p>
      <p>A figura pinta cada matiz do círculo na sua própria cor. Tons claros, tons escuros e tons acinzentados são desenhados como películas transparentes sobre uma peça (branca, cinza ou preta), então cada um é uma mistura de verdade.</p>
      <p>O capítulo trata das três dimensões da cor; do círculo cromático e das relações desenhadas nele; de tintas clareadas, escurecidas e acinzentadas; da mistura de luz e da mistura de tinta; do quente e do frio; de como as cores mudam umas às outras (Josef Albers, <i>Interaction of Color</i>, 1963); do valor dentro da cor; da cor para dar ênfase, unidade e clima; e da cor na tela em comparação com a impressa.</p>
      <p>A cor é uma das habilidades de 2-D da rubrica do AP, junto com linha, forma, valor, ênfase, contraste e as demais. Não há prova escrita. Os avaliadores julgam a cor nas suas imagens: na linha D da rubrica da Investigação Sustentada e como parte da nota única dos Trabalhos Selecionados. O documento do curso dá este exemplo de como descrever uma habilidade: focar na cor dentro de um design gráfico, “usando palavras para descrever como o uso hábil da cor enfatiza formas que são parte integrante da ideia do design”.</p>`,
    cam: { target: [ST.dims - 0.4, 2.6, 0], az: -6, el: 6, dist: 50 }, lit: 'swatch', look: {}, scene: 'dims',
    fig: "Uma cor, três marcadores",
  },
  {
    kicker: '3.1', title: "Matiz, valor e saturação", sub: "três dimensões separadas de toda cor",
    body: `
      <p class="lede">Uma cor não é uma qualidade só. São três, e cada uma pode mudar enquanto as outras duas ficam paradas.</p>
      <ul>
        <li><b>Matiz</b>: a família da cor, como vermelho, azul-esverdeado ou amarelo-alaranjado, e sua posição no círculo. Branco, preto e os cinzas não têm matiz. São <b>neutros</b> (acromáticos).</li>
        <li><b>Valor</b>: o quanto é clara ou escura. Uma <b>escala de valor</b> vai em degraus do preto ao branco; a da figura tem ${M.STEPS}. Cada matiz tem um valor próprio. Um amarelo puro é claro e um violeta puro é escuro.</li>
        <li><b>Saturação</b>, também chamada de <b>intensidade</b> ou <b>croma</b>: o quanto a cor é viva, do matiz puro até um cinza do mesmo valor. Uma cor de baixa saturação é suave, apagada ou acinzentada.</li>
      </ul>
      <p>A figura mede suas próprias cores na escala de luminosidade de 0 a 100 (${Ls}, 0 é preto, 100 é branco). Seu vermelho é ${Ls} ${r(M.L.red)} e seu azul é ${Ls} ${r(M.L.blue)}. Os dois ficam entre os degraus 4 e 5 (${step(M.L.red)} e ${step(M.L.blue)}). São matizes diferentes com valor quase igual, então o ponteiro de valor termina onde começou enquanto o matiz vai de um ao outro. No caminho ele desce um pouco, porque os violetas entre eles são mais escuros (o violeta é ${Ls} ${r(M.L.violet)}). Quando o azul é drenado até virar cinza, o ponteiro de valor também fica parado: o cinza é ${Ls} ${r(M.L.grey)}.</p>
      <p>Na tinta, as dimensões são mais difíceis de separar. Acrescentar branco aumenta o valor, mas também diminui a saturação. Para diminuir só a saturação, misture um cinza do mesmo valor ou um pouco do complementar do matiz. O sistema de cores de Albert Munsell (1905) dá nome a cada cor por estas três coordenadas: matiz, valor e croma.</p>
      <p>No seu texto, nomeie a dimensão que você mudou. “Diminuí a saturação do fundo para a figura vermelha se destacar” é evidência de uma habilidade. “Usei cores fortes” não é.</p>`,
    cam: { target: [ST.dims - 0.4, 2.0, 0], az: -4, el: 8, dist: 48 }, lit: 'hueDial', look: {}, scene: 'dims',
    fig: "Matiz, valor, saturação",
  },
  {
    kicker: '3.2', title: "O círculo cromático", sub: "matizes primários, secundários e terciários",
    body: `
      <p class="lede">O círculo cromático dobra o espectro num círculo, de modo que cada matiz fica entre os dois dos quais pode ser misturado. Isaac Newton desenhou o primeiro círculo de cores em <i>Opticks</i> (1704).</p>
      <p>O círculo do pintor, o que se usa nas aulas de arte, tem ${M.N} matizes:</p>
      <ul>
        <li><b>Primárias</b>: ${M.ofOrder(0).map(M.hue).join(', ')}. Nesse modelo tradicional, elas não podem ser misturadas a partir de outros matizes, e todas as outras são misturadas a partir delas. Ficam igualmente espaçadas, a um terço do círculo uma da outra.</li>
        <li><b>Secundárias</b>: ${M.ofOrder(1).map(i => `${M.hue(i)} (${M.parents(i).map(M.hue).join(' + ')})`).join(', ')}. Cada uma é misturada de duas primárias e fica na metade do caminho entre elas.</li>
        <li><b>Terciárias</b>: ${M.ofOrder(2).map(M.hue).join(', ')}. Cada uma mistura uma primária com a secundária ao lado, e seu nome põe a primária primeiro.</li>
      </ul>
      <p>A figura ergue cada ordem por vez. As linhas de tinta ligam cada matiz aos dois dos quais ele é misturado.</p>
      <p>A luz e a impressão usam outras primárias: vermelho, verde e azul para a luz, e ciano, magenta e amarelo para a tinta (tópico 3.5). Por isso o círculo de cores de um programa digital é organizado de outro jeito. Nele, o oposto do vermelho é o ciano, não o verde. Use o círculo do seu meio e diga qual é quando escrever sobre um esquema de cores.</p>`,
    cam: { target: [ST.wheel, 1.6, 0], az: -4, el: 10, dist: 54 }, lit: 'wheel', look: {}, scene: 'wheel',
    fig: "Primárias, secundárias, terciárias",
  },
  {
    kicker: '3.3', title: "Esquemas de contraste", sub: "complementar, complementar dividido e triádico",
    body: `
      <p class="lede">Um esquema de cores é uma escolha de posições no círculo. A forma que essas posições desenham, uma linha, um triângulo estreito ou um triângulo regular, indica o quanto os matizes vão contrastar.</p>
      <ul>
        <li><b>Complementar</b>: dois matizes diretamente opostos, a ${M.steps(...S('comp').at)} passos (${M.steps(...S('comp').at) * M.DEG}°) um do outro: ${names('comp')}; azul e laranja; amarelo e violeta. É o contraste de matiz mais forte. Lado a lado, os complementares fazem um ao outro parecer mais intenso. Misturados na tinta, eles se anulam em direção a um cinza ou marrom.</li>
        <li><b>Complementar dividido</b>: um matiz e os dois matizes de cada lado do seu complementar: ${names('split')}. Mantém a maior parte do contraste com menos tensão.</li>
        <li><b>Triádico</b>: três matizes igualmente espaçados, a ${M.steps(S('triad').at[0], S('triad').at[1])} passos (${M.steps(S('triad').at[0], S('triad').at[1]) * M.DEG}°) um do outro: ${names('triad')}, que são as primárias, ou laranja, verde e violeta. É vivo e equilibrado.</li>
      </ul>
      <p>A figura parte do vermelho em todos os esquemas e desenha a forma de cada um. Gire a forma e a mesma relação vale para qualquer matiz de partida.</p>
      <p>Um esquema é um plano, não uma garantia. Quantidades iguais de dois complementares em plena saturação disputam a atenção. A maioria dos bons designs deixa um matiz dominar, usa os outros em áreas menores e varia o valor e a saturação. Esse uso da <b>proporção</b> é o que os leitores percebem como habilidade.</p>`,
    cam: { target: [ST.scheme + 0.6, 1.6, 0], az: -4, el: 10, dist: 56 }, lit: 'scheme', look: { near: 0 }, scene: 'scheme',
    fig: "Opostos e igualmente espaçados",
  },
  {
    kicker: '3.3', title: "Esquemas próximos", sub: "análogo e monocromático",
    body: `
      <p class="lede">A abordagem oposta escolhe matizes próximos no círculo. Esses esquemas unificam uma obra com facilidade, mas precisam de contraste de valor para continuar legíveis.</p>
      <ul>
        <li><b>Análogo</b>: de dois a quatro vizinhos no círculo, como ${names('analog')}. Esses matizes têm um “pai” em comum, por isso ficam juntos com calma. Os esquemas análogos são comuns em paisagens (verdes, amarelo-esverdeados, azul-esverdeados) e em designs que devem parecer unificados.</li>
        <li><b>Monocromático</b>: um matiz com seus tons claros, tons escuros e tons acinzentados, como a escada de vermelhos da figura. A unidade já vem embutida. O contraste precisa vir do valor, da saturação, da textura e da escala.</li>
      </ul>
      <p>Um esquema <b>acromático</b> não usa matiz nenhum: preto, branco e cinzas. Um esquema neutro com um acento, um design cinza com um único vermelho, combina a calma de um esquema próximo com um forte ponto focal (tópico 3.9).</p>
      <p>Os esquemas próximos falham de um jeito previsível. Se todos os matizes têm o mesmo valor, as formas se fundem e, de longe ou numa imagem pequena de portfólio, a obra se lê como uma área chapada. Confira em tons de cinza (tópico 3.8).</p>`,
    cam: { target: [ST.scheme + 1.6, 1.6, 0], az: -4, el: 10, dist: 60 }, lit: 'scheme', look: { near: 1 }, scene: 'scheme',
    fig: "Vizinhos e um só matiz",
  },
  {
    kicker: '3.4', title: "Tons claros, tons escuros e tons acinzentados", sub: "um matiz com branco, preto ou cinza",
    body: `
      <p class="lede">Cada matiz tem uma família inteira de cores, feitas misturando um neutro.</p>
      ${tbl(['add', 'name', "o que muda", `${Ls} do vermelho, 0% → ${pc(M.AMOUNTS.at(-1))} acrescentado`], M.MIXES.map((m, i) => [m.adds, m.name.toLowerCase().replace(/s$/, ''), m.does, `${r(M.MIX_L[i][0])} → ${r(M.MIX_L[i].at(-1))}`]))}
      <ul>
        <li>Um <b>tom claro</b> (tint) é um matiz mais branco: mais claro e mais suave. Os tons pastel são tons claros.</li>
        <li>Um <b>tom escuro</b> (shade) é um matiz mais preto: mais escuro. O preto pode matar um matiz, então muitos pintores escurecem uma cor com o seu complementar ou com um vizinho mais escuro.</li>
        <li>Um <b>tom acinzentado</b> (tone) é um matiz mais cinza: mais opaco. Se o cinza tem o mesmo valor do matiz, como o cinza da figura combina com o seu vermelho, só a saturação muda. A fileira de tons acinzentados mantém a sua ${Ls} perto de ${r(M.L.red)} de ponta a ponta.</li>
      </ul>
      <p>A figura destaca um ladrilho de cada vez em cada fileira e mostra a sua claridade.</p>
      <p>Na tela, os controles HSB (matiz, saturação, brilho) fazem o mesmo trabalho. Diminuir a saturação com brilho total faz um tom claro. Diminuir o brilho faz um tom escuro. Diminuir a saturação com brilho médio faz um tom acinzentado.</p>
      <p>Uma paleta feita de um ou dois matizes e seus tons claros, tons escuros e tons acinzentados parece intencional. Cores espremidas direto do tubo muitas vezes parecem vir de obras diferentes.</p>`,
    cam: { target: [ST.tts - 0.6, 1.2, 0], az: -6, el: 10, dist: 52 }, lit: 'tones', look: {}, scene: 'tts',
    fig: "Vermelho com branco, preto, cinza",
  },
  {
    kicker: '3.5', title: "Misturar luz, misturar tinta", sub: "aditiva (RGB) e subtrativa (CMY + K)",
    body: `
      <p class="lede">As cores se misturam de dois modos opostos, conforme você está somando luz ou tirando luz.</p>
      <p>A <b>mistura aditiva</b> é a mistura de luz. Comece no escuro e some luz colorida: vermelho, verde e azul são as primárias. ${M.ADD.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} e ${M.ADD.names[(i + 1) % 3]} dão ${M.ADD.pairs[i]}`).join('; ')}. Os três juntos dão branco. Cada pixel de uma tela é formado por três luzinhas, vermelha, verde e azul.</p>
      <p>A <b>mistura subtrativa</b> é a mistura de pigmento, corante ou tinta. Comece com papel branco, que reflete toda a luz. Cada tinta absorve, ou subtrai, uma parte dela: o ciano absorve o vermelho, o magenta absorve o verde e o amarelo absorve o azul. ${M.SUB.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} e ${M.SUB.names[(i + 1) % 3]} dão ${M.SUB.pairs[i]}`).join('; ')}. Os três juntos deveriam dar preto. Na prática, dão um marrom-escuro barrento, então as gráficas acrescentam tinta preta, chamada de <b>K</b> (de “key”). Isso dá o <b>CMYK</b>.</p>
      <p>Na figura, as três luzes realmente se somam sobre o preto e as três tintas realmente se multiplicam sobre o branco, então cada sobreposição mostra a cor que produz.</p>
      <p>O círculo vermelho–amarelo–azul do pintor é um modelo subtrativo simplificado. Todo pigmento absorve alguma luz, então cada um que entra na mistura a deixa mais apagada e mais escura. Uma mistura de muitas tintas acaba virando lama.</p>`,
    cam: { target: [ST.mix, 1.4, 0], az: -4, el: 8, dist: 52 }, lit: 'additive', look: {}, scene: 'mix',
    fig: "A luz soma, a tinta subtrai",
  },
  {
    kicker: '3.6', title: "Quente e frio", sub: "temperatura da cor; avançar e recuar",
    body: `
      <p class="lede">Os matizes parecem quentes ou frios, e essa sensação muda o quão longe eles parecem estar.</p>
      <ul>
        <li>Os matizes <b>quentes</b> são os vermelhos, laranjas e amarelos: as cores do fogo e do sol.</li>
        <li>Os matizes <b>frios</b> são os azuis, verdes e violetas: as cores da água, da sombra e da distância.</li>
      </ul>
      <p>A temperatura é relativa. Um vermelho-violeta parece frio ao lado do laranja e quente ao lado do azul, e até um cinza tende ao quente ou ao frio conforme os vizinhos.</p>
      <p>Cores quentes, saturadas e de alto contraste tendem a <b>avançar</b>: parecem sair do plano pictórico em direção ao espectador. Cores frias e suaves, com valor próximo ao do entorno, tendem a <b>recuar</b>. Os paisagistas usam isso como <b>perspectiva atmosférica</b>: as colinas distantes são pintadas mais azuladas, mais claras e menos saturadas que as próximas. Na figura, todas as amostras estão, de fato, no plano pictórico. Os fantasmas mostram onde cada uma parece estar.</p>
      <p>A temperatura também define a atmosfera. As paletas quentes costumam ser lidas como enérgicas, urgentes ou íntimas; as frias, como calmas, distantes ou geladas. São tendências, não regras. O contexto, o valor e a saturação podem invertê-las.</p>`,
    cam: { target: [ST.temp, 2.2, 0], az: -38, el: 14, dist: 56 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "Quente avança, frio recua",
  },
  {
    kicker: '3.7', title: "A cor é relativa", sub: "contraste simultâneo",
    body: `
      <p class="lede">A mesma tinta pode parecer duas cores diferentes. Toda cor é vista contra as vizinhas, e elas a modificam.</p>
      <p>Josef Albers, que lecionou na Bauhaus, no Black Mountain College e em Yale, construiu o seu curso de cor sobre isso. Em <i>Interaction of Color</i> (1963), ele defendeu que quase nunca vemos uma cor como ela é fisicamente, e ensinava por meio de exercícios com folhas de papel colorido, não por regras. A figura repete o seu exercício mais famoso: um cinza (${Ls} ${r(M.ALB_L[0][0])}) sobre preto e sobre branco. Sobre o preto ele parece mais claro. Sobre o branco parece mais escuro. A ponte do mesmo cinza que desliza entre os dois prova que é uma cor só.</p>
      <p>Esse é o <b>contraste simultâneo</b>, descrito pelo químico Michel-Eugène Chevreul em 1839. Uma cor empurra a vizinha para o oposto de si mesma:</p>
      <ul>
        <li>no valor: um fundo escuro faz a cor parecer mais clara, e um fundo claro a faz parecer mais escura;</li>
        <li>no matiz: um cinza sobre fundo vermelho ganha um leve tom esverdeado, o complementar do vermelho;</li>
        <li>na saturação: uma cor suave parece mais brilhante entre cinzas e mais opaca entre cores vivas.</li>
      </ul>
      <p>Por isso, julgue a cor onde ela será vista, ao lado das vizinhas. Uma amostra misturada na paleta e avaliada ali vai parecer diferente na obra.</p>`,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'inners', look: { two: 0 }, scene: 'albers',
    fig: "Um cinza, dois fundos",
  },
  {
    kicker: '3.7', title: "Duas cores que parecem uma", sub: "O exercício de Albers ao contrário",
    body: `
      <p class="lede">Se um fundo pode fazer uma cor parecer duas, ele também pode fazer duas cores parecerem uma.</p>
      <p>Aqui os quadradinhos são cinzas diferentes. O da esquerda é mais escuro (${Ls} ${r(M.ALB_L[1][0])}) e o da direita é mais claro (${Ls} ${r(M.ALB_L[1][1])}). O mais escuro está sobre o preto, que o clareia. O mais claro está sobre o branco, que o escurece. Cada um é empurrado para o meio, e os dois parecem próximos. Só a ponte, uma faixa de cada cinza unida pelas bordas, mostra o quanto eles estão distantes.</p>
      <p>Os alunos de Albers faziam exercícios assim com papel colorido: uma cor feita para parecer duas, duas feitas para parecer uma, papéis opacos arranjados para parecerem transparentes. As habilidades 2D da rubrica incluem <b>opacidade</b> e <b>transparência</b>, e as duas podem ser construídas só com cor chapada.</p>
      <p>Um efeito parecido é a <b>mistura óptica</b>. Pequenas marcas de duas cores postas lado a lado se misturam no olho à distância, como os pontos de uma imagem impressa.</p>
      <p>O que isso significa para a revisão: quando uma cor “parece errada”, a solução costuma ser mudar a vizinha, não a própria cor.</p>`,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'bridge', look: { two: 1 }, scene: 'albers',
    fig: "Dois cinzas, um aspecto",
  },
  {
    kicker: '3.8', title: "Valor na cor", sub: "conferindo uma paleta em tons de cinza",
    body: `
      <p class="lede">O matiz atrai a atenção, mas o valor faz a maior parte do trabalho. Um design se lê, à distância e numa fotografia pequena, pelos seus claros e escuros.</p>
      <p>A figura confere duas paletas hipotéticas passando-as para tons de cinza, do jeito que uma fotocópia em preto e branco as mostraria.</p>
      ${tbl(['palette', "cores e seus " + Ls, 'spread'], [['before', M.BEFORE.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.BEFORE))], ['after', M.AFTER.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.AFTER))]])}
      <p>A primeira paleta tem três cores bem diferentes que quase desaparecem num só cinza: elas ficam a apenas ${r(M.spread(M.BEFORE))} pontos de distância em claridade. Onde um vermelho e um azul de mesmo valor se encontram, a borda parece vibrar, porque o olho vê a mudança de matiz, mas não encontra borda no valor. A paleta revisada mantém os matizes e espalha os valores a ${r(M.spread(M.AFTER))} pontos de distância. Agora as formas se sustentam também em tons de cinza.</p>
      <p>Para conferir uma paleta, fotografe a obra no modo preto e branco, dessature uma cópia num programa de edição ou semicerre os olhos até os matizes sumirem. Se a imagem se desfaz, o problema é o valor, não o matiz. Planeje primeiro a estrutura de valores (a escala de nove passos do tópico 3.1 é a ferramenta) e só então escolha os matizes que se encaixam.</p>`,
    cam: { target: [ST.grey, 1.8, 0], az: -4, el: 6, dist: 46 }, lit: 'before', look: {}, scene: 'grey',
    fig: "Paletas e depois os seus cinzas",
  },
  {
    kicker: '3.9', title: "Cor para dar ênfase", sub: "um acento entre neutros",
    body: `
      <p class="lede">O olho vai primeiro ao lugar de maior contraste. A cor é a maneira mais rápida de criar esse lugar.</p>
      <p>Na figura, nove formas compartilham um cinza, e um único vermelho saturado passa de forma em forma. Onde quer que ele vá, torna-se o <b>ponto focal</b>. A forma e o tamanho dele não mudam. Só a cor muda.</p>
      <p>Jeitos de criar ênfase com a cor:</p>
      <ul>
        <li><b>saturação</b>: uma cor intensa entre cores suaves;</li>
        <li><b>matiz</b>: um complementar posto contra um campo do seu oposto, como um pequeno laranja num design azul;</li>
        <li><b>temperatura</b>: um acento quente num design frio (que também avança);</li>
        <li><b>valor</b>: o contraste mais forte entre claro e escuro posto no ponto focal.</li>
      </ul>
      <p>A ênfase depende da <b>proporção</b>. Uma pequena área de cor intensa se sustenta contra uma grande área de cor suave. Se você der área demais ao acento, ele vira o campo. No design gráfico, a cor também define a <b>hierarquia</b>: uma cor para os títulos, outra para os links, uma terceira para os avisos, usadas sempre do mesmo modo.</p>
      <p>Descreva com evidência visual: o que está enfatizado, por qual dimensão da cor e contra o quê.</p>`,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'accent', look: { uni: 0 }, scene: 'emph',
    fig: "Um acento, o ponto focal",
  },
  {
    kicker: '3.9', title: "Cor para unidade e atmosfera", sub: "uma paleta limitada, repetida",
    body: `
      <p class="lede">Repetir uma cor liga as partes de uma obra. A paleta geral define a sua atmosfera.</p>
      <p>Nesta página, as nove formas adotam uma só família de matizes, azuis em ${M.UNITY.length} valores diferentes, e o acento vermelho continua. O azul repetido dá <b>unidade</b>. Os valores variados dão <b>variedade</b> dentro dela. O vermelho ainda conduz o olhar, agora com mais força, porque é o único matiz quente num design frio.</p>
      <ul>
        <li><b>Paleta limitada</b>: poucas cores, mais seus tons claros, tons escuros e tons acinzentados, usadas na obra inteira.</li>
        <li><b>Repetição</b>: cada cor importante aparece em mais de um lugar, e o olho viaja entre elas (isso é <b>ritmo</b> e <b>movimento</b>).</li>
        <li><b>Uma mistura compartilhada</b>: um pouco de uma cor misturada a todas as outras as aproxima.</li>
      </ul>
      <p>A <b>atmosfera</b> vem das três dimensões juntas. Matizes frios, baixa saturação e valores próximos passam calma ou melancolia. Matizes quentes, alta saturação e forte contraste de valor passam energia ou tensão. Os significados também dependem da cultura e do contexto: o branco é usado em casamentos em algumas culturas e no luto em outras.</p>
      <p>Ao longo de uma Sustained Investigation, a paleta pode ser um dos fios que fazem 15 imagens se lerem como uma só investigação, e uma mudança deliberada de paleta é evidência visível de experimentação e revisão.</p>`,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'layout', look: { uni: 1 }, scene: 'emph',
    fig: "Uma família de matizes, um acento",
  },
  {
    kicker: '3.10', title: "Tela e impressão", sub: "RGB, CMYK e gama",
    body: `
      <p class="lede">Uma cor na tela e a mesma cor no papel são feitas de jeitos opostos, e não têm o mesmo alcance.</p>
      <ul>
        <li>As <b>telas</b> misturam luz (aditivo, RGB). Cada pixel define vermelho, verde e azul, cada um com um de ${M.LEVELS} níveis no padrão de 8 bits: ${M.LEVELS}<sup>3</sup> = ${M.COMBOS.toLocaleString('en-US')} combinações. As cores costumam ser escritas em hexadecimal, com dois dígitos para cada um de vermelho, verde e azul.</li>
        <li>A <b>impressão</b> mistura tinta (subtrativo, CMYK). Minúsculos pontos de ciano, magenta, amarelo e preto, num padrão chamado <b>retícula</b> (halftone), se misturam no olho.</li>
      </ul>
      <p>A <b>gama</b> de um dispositivo é o alcance de cores que ele consegue reproduzir. A figura esquemática desenha todas as cores que podemos ver como o contorno externo. Dentro dele está o triângulo das cores que as luzes RGB de uma tela conseguem misturar e, dentro desse, a região menor que uma impressora CMYK consegue imprimir. O ponto vermelho é uma cor de tela. Enquanto está dentro da região de impressão, imprime como se vê. Quando sai dela, a impressora precisa substituí-lo pela cor mais próxima que consegue fazer, e as cores vivas de tela saem mais opacas.</p>
      <p>Na prática, converta cedo para CMYK um arquivo destinado à impressão e visualize-o com prova de cor digital ou um aviso de gama. Espere que azuis, verdes e laranjas brilhantes percam um pouco de intensidade.</p>
      <p>No portfólio, o caminho é o inverso. Os leitores avaliam as imagens em telas, então fotografe cada trabalho com luz uniforme e corrija a imagem até a cor coincidir com a do trabalho.</p>`,
    cam: { target: [ST.gamut, 1.6, 0], az: -4, el: 6, dist: 40 }, lit: 'cmyk', look: {}, scene: 'gamut',
    fig: "O que imprime, do que se vê",
  },
];

const sch = () => [...M.FAR, ...M.NEAR].map(k => M.SCHEMES[k]);
export const PLATES = {
  swatch: { text: "A amostra: uma peça cinza com películas dos matizes do vermelho ao azul, e de branco e preto, por cima. Toda cor do ciclo é uma mistura de verdade dessas.", facts: s => { const d = dims(s); return [['hue', d.sat < 0.02 ? "nenhum (cinza)" : d.name], ['lightness', `L* ${r(d.L)}`], ['saturation', pc(d.sat)]]; } },
  hueDial: { text: "Matiz: a família da cor, como uma posição no círculo.", facts: s => [["apontando para", dims(s).name], ["mudando agora", dims(s).phase]] },
  valueScale: { text: `Valor: uma escala de ${M.STEPS} passos do quase preto ao branco, feita de películas de tinta sobre papel branco.`, facts: s => [["amostra no passo", M.stepAt(dims(s).L).toFixed(1)], ["etapa 1", `L* ${r(M.STEP_L[0])}`], [`step ${M.STEPS}`, `L* ${r(M.STEP_L[M.STEPS - 1])}`]] },
  satStrip: { text: "Saturação: o matiz atual desbotando até um cinza do seu próprio valor. O cinza sob as películas é misturado para igualar o matiz em luminosidade.", facts: s => [['now', pc(dims(s).sat)], ['hue', dims(s).name], ['grey', `L* ${r(dims(s).hueL)}`]] },
  wheel: { text: `O círculo do pintor: ${M.N} matizes, com o amarelo no alto.`, facts: s => { const k = M.cycle(s, 'wheel', 3).k; return [['lifted', `${M.ORDERS[k]} hues`], ["eles são", M.ofOrder(k).map(M.hue).join(', ')]]; } },
  mixlines: { text: "Cada linha liga um matiz a um dos dois a partir dos quais ele é misturado.", facts: () => M.ofOrder(1).map(i => [M.hue(i), M.parents(i).map(M.hue).join(' + ')]) },
  wheel2: { text: "O mesmo círculo. Um esquema é um conjunto de posições nele, por isso funciona do mesmo jeito a partir de qualquer matiz.", facts: () => [["passos em volta", `${M.N}, ${M.DEG}° cada`]] },
  scheme: { text: "A forma do esquema: uma linha pelo centro, um triângulo estreito, um triângulo regular, um arco curto ou uma única posição.", facts: () => sch().map(x => [x.name, x.at.map(M.hue).join(', ')]) },
  tints: { text: "Tons claros: vermelho com branco acrescentado, mais claro e mais suave a cada passo.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} de branco`, `L* ${r(M.MIX_L[0][j])}`]) },
  shades: { text: "Tons escuros: vermelho com preto acrescentado, mais escuro a cada passo.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} de preto`, `L* ${r(M.MIX_L[1][j])}`]) },
  tones: { text: "Tons acinzentados: vermelho com um cinza do seu próprio valor acrescentado. A saturação cai enquanto o valor quase não se move.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} de cinza`, `L* ${r(M.MIX_L[2][j])}`]) },
  additive: { text: "Luz vermelha, verde e azul sobre o preto. Onde se sobrepõem, elas se somam: mais claro, rumo ao branco.", facts: s => [['overlapping', M.allOn(mixD(s)) ? "os três" : M.pairOn(mixD(s)) ? "em pares" : "ainda não"], ...M.ADD.pairs.map((p, i) => [`${M.ADD.names[i]} + ${M.ADD.names[(i + 1) % 3]}`, p]), ["os três", M.ADD.all]] },
  subtractive: { text: "Tinta ciano, magenta e amarela sobre o branco. Cada uma absorve parte da luz; juntas absorvem mais: mais escuro, rumo ao preto.", facts: () => [["o ciano absorve", 'red'], ["o magenta absorve", 'green'], ["o amarelo absorve", 'blue'], ...M.SUB.pairs.map((p, i) => [`${M.SUB.names[i]} + ${M.SUB.names[(i + 1) % 3]}`, p]), ["os três", M.SUB.all]] },
  plane: { text: "O plano pictórico: a superfície plana em que as amostras realmente estão.", facts: () => [["profundidade real", 'none']] },
  warm: { text: "Amostras quentes (laranja, vermelho) e os fantasmas mostrando onde parecem estar: na frente do plano.", facts: s => [["parece vir para a frente", `${(M.TEMP.depth * M.tempU(M.U(s, 'temp'))).toFixed(1)} unidades (uma ilustração)`]] },
  cool: { text: "Amostras frias (um azul pálido, um azul) e seus fantasmas atrás do plano.", facts: () => [["tende a", 'recede']] },
  grounds: { text: "Dois fundos: preto à esquerda, branco à direita.", facts: () => [['black', `L* ${r(M.L.ink)}`], ['white', `L* ${r(M.L.paper)}`]] },
  inners: { text: "Os quadradinhos. Na primeira página são um só cinza; na segunda, dois cinzas diferentes.", facts: () => [["um cinza", `L* ${r(M.ALB_L[0][0])}`], ["dois cinzas", `L* ${r(M.ALB_L[1][0])} e ${r(M.ALB_L[1][1])}`]] },
  bridge: { text: "A ponte: uma faixa da mesma tinta de cada quadrado, unida através dos fundos. Mostra o que o olho esconde.", facts: s => [['now', M.bridgeU(M.U(s, 'albers')) > 0.5 ? 'joined' : 'apart']] },
  before: { text: "Uma paleta de três matizes com valor quase igual (hipotética). Em tons de cinza, ela desmorona.", facts: () => M.BEFORE.map(p => [p.name, `L* ${r(p.L)}`]) },
  after: { text: "Os mesmos matizes, revisados: o azul dividido num tom escuro profundo e num tom claro pálido (hipotético).", facts: () => M.AFTER.map(p => [p.name, `L* ${r(p.L)}`]) },
  scan: { text: "Um filtro de tons de cinza passando pelas paletas: ele mantém o valor de cada cor e descarta o matiz e a saturação.", facts: () => [["antes: diferença", `${r(M.spread(M.BEFORE))}`], ["depois: diferença", `${r(M.spread(M.AFTER))}`]] },
  layout: { text: "Nove formas numa página. Cinza numa página; na seguinte, uma família de azuis em nove valores.", facts: () => [["películas azuis", M.UNITY.map(pc).join(', ')]] },
  accent: { text: "O acento: a única cor quente saturada, por isso o olho vai primeiro a ela.", facts: s => [["agora em", `forma ${M.ACCENT[M.cycle(s, 'emph', M.ACCENT.length).k] + 1} de ${M.SHAPES.length}`]] },
  visible: { text: "Todas as cores que uma pessoa consegue ver, como um contorno (esquemático, não medido).", facts: () => [['contains', "as duas gamas"]] },
  rgb: { text: "A gama da tela: as cores que suas luzes vermelha, verde e azul conseguem misturar. Os cantos são as três primárias.", facts: () => [["combinações, 8 bits", M.COMBOS.toLocaleString('en-US')]] },
  cmyk: { text: "A gama de impressão: o que as tintas ciano, magenta, amarela e preta conseguem imprimir. É menor que a da tela (esquemático).", facts: s => [["o ponto vermelho", M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? "dentro: imprime como se vê" : "fora: passa para a cor imprimível mais próxima"]] },
  swatchDot: { text: "Uma cor na tela, vagando em ciclo. O ponto cinza é como ela seria impressa.", facts: s => [["em RGB", M.inside(M.RGB, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no'], ["em CMYK", M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no']] },
};
