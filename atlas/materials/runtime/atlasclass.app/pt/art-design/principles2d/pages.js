// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const F = k => M.FORMATS.find(f => f.key === k);
const lvl = (s, key) => M.PORTS[M.cycle(s, key, M.PORTS.length).k];

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Princípios do design 2-D", sub: "como os elementos são organizados e como quem vê os lê",
    body: `
      <p class="lede">Point, line, shape, value and color are what a design is made of. The principles are how they are put together: what the eye sees first, what holds the parts together, where the eye travels next.</p>
      <p>The figure takes six shapes and arranges them. Scattered, they are only elements: nothing leads, nothing groups. Arranged, one red disc becomes the <b>focal point</b>, three small squares make a <b>rhythm</b>, and the blocks fall into a <b>hierarchy</b> of sizes. Nothing new was added. Only the arrangement changed.</p>
      <p>The CED lists the principles a 2-D portfolio is judged on: unity, variety, rhythm, movement, proportion, scale, balance, emphasis, contrast, repetition, figure/ground relationship, connection, juxtaposition and hierarchy. This chapter takes them in turn, and ends with how the Gestalt grouping rules explain why viewers read a design the way they do.</p>
      <p>The portfolio has no written exam. Readers look for <b>visual evidence</b> of these skills in your images. The 2-D skills row (row D) is ${M.SI_WEIGHT.D}% of the Sustained Investigation score, and skills are one of the three things the Selected Works score weighs. Naming a principle in your writing earns nothing if the image doesn’t show it.</p>`,
    cam: { target: [ST.open, 0.4, 0], az: -8, el: 8, dist: 34 }, lit: 'focalO', look: {}, scene: 'open',
    fig: "Seis formas, arranjadas",
  },
  {
    kicker: '2.1', title: "Unidade e variedade", sub: "o que mantém um design unido e o que o mantém vivo",
    body: `
      <p class="lede">Unidade é a sensação de que todas as partes pertencem a um só conjunto. Variedade é a diferença que prende o olhar. Um bom projeto precisa dos dois.</p>
      <p>A figura começa com ${M.UNI_N} ladrilhos idênticos: perfeitamente unificados, e monótonos. Varie ${M.UNI_FEW} deles em tamanho, ângulo e valor e a grade ganha vida, ainda lida como um só grupo. Varie todos os ${M.UNI_N} e a grade se desfaz. (O ponto em que uma coisa vira a outra é um julgamento, não um número; os rótulos da figura são ilustrativos.)</p>
      <p>Formas de construir <b>unidade</b>:</p>
      <ul>
        <li><b>Repetição</b> de uma forma, cor, valor, linha ou textura.</li>
        <li><b>Proximidade</b>: colocar as partes perto umas das outras para que se agrupem.</li>
        <li><b>Continuidade</b>: uma linha ou borda que leva de uma parte à seguinte.</li>
        <li><b>Uma paleta limitada</b>, um material em comum ou uma marca consistente.</li>
        <li><b>Alinhamento</b>: partes que compartilham uma borda ou um eixo.</li>
      </ul>
      <p>Formas de acrescentar <b>variedade</b>: mude tamanho, forma, valor, cor, textura, direção ou espaçamento, pouco ou muito. O caminho mais comum é um sistema unificador forte com algumas rupturas controladas.</p>
      <p>A unidade também funciona na escala de um portfólio. Em uma Sustained Investigation, as ${M.SI_IMAGES} imagens devem ser lidas como uma única investigação. Uma abordagem em comum ou um motivo recorrente as conecta, e cada nova obra ainda varia algo que você está investigando.</p>`,
    cam: { target: [ST.unity, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'tilesU', look: {}, scene: 'unity',
    fig: "Como ladrilhos, alguns variados",
  },
  {
    kicker: '2.2', title: "Equilíbrio simétrico e radial", sub: "um espelho em torno de um eixo; repetições em volta de um centro",
    body: `
      <p class="lede">Equilíbrio é a sensação de que o peso visual de um projeto está bem distribuído, de modo que ele parece estável e não prestes a tombar.</p>
      <p><b>Equilíbrio simétrico</b> (equilíbrio formal): uma metade espelha a outra em relação a um eixo central (figura da esquerda). Cada forma tem um gêmeo à mesma distância do eixo, do outro lado. Passa uma impressão de calma, estabilidade, formalidade e ordem. Também pode parecer estático. A <b>simetria aproximada</b> mantém a estrutura espelhada, mas deixa os dois lados diferirem nos detalhes, o que suaviza a rigidez.</p>
      <p><b>Equilíbrio radial</b>: as partes se repetem em torno de um ponto central (figura da direita, ${M.RADIAL.n} repetições a ${M.RAD_STEP}° umas das outras), como raios, pétalas ou uma rosácea de catedral. O centro vira um forte ponto focal, e as repetições em giro sugerem movimento ao redor dele.</p>
      <p>Os dois são fáceis de fazer e de ler, o que também é a sua fraqueza: um portfólio só de composições centradas e espelhadas pode mostrar pouca variedade. Use a simetria quando a estabilidade ou a solenidade forem o ponto do trabalho.</p>`,
    cam: { target: [ST.sym, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'radialS', look: {}, scene: 'sym',
    fig: "Espelhado e girando em torno de um centro",
  },
  {
    kicker: '2.2', title: "Equilíbrio assimétrico", sub: "partes desiguais, pesadas uma contra a outra",
    body: `
      <p class="lede">Um projeto assimétrico equilibra coisas diferentes: uma área grande e calma de um lado contra uma pequena e intensa do outro. Pense na linha central da imagem como o ponto de apoio de uma balança.</p>
      <p>Na figura, o bloco cinza grande tem área ${M.BAL_BIG} e fica ${M.BAL.bd} unidade à esquerda do centro. O quadrado vermelho pequeno tem área ${M.BAL_SMALL}. Conforme ele desliza para a direita, a balança responde. Perto do centro ele é leve demais, e a balança pende para a esquerda. A ${M.BAL_D} unidades de distância, ${M.BAL_SMALL} × ${M.BAL_D} é igual a ${M.BAL_BIG} × ${M.BAL.bd}, e a balança fica nivelada. Mais longe, pende para a direita. Como numa gangorra, um peso pequeno longe do centro equilibra um grande perto dele.</p>
      <p>A figura conta o peso só pela área. Em um projeto real, muitas coisas somam <b>peso visual</b>:</p>
      <ul>
        <li><b>Tamanho</b>: maior é mais pesado.</li>
        <li><b>Valor e cor</b>: áreas escuras, saturadas ou quentes pesam mais que as claras, opacas ou frias.</li>
        <li><b>Isolamento</b>: uma forma sozinha no espaço vazio pesa mais que uma na multidão.</li>
        <li><b>Textura e detalhe</b>: áreas movimentadas pesam mais que as lisas.</li>
        <li><b>Posição</b>: formas longe do centro ou no alto da imagem pesam mais.</li>
        <li><b>Interesse</b>: um rosto, uma palavra ou qualquer coisa que atraia a atenção.</li>
      </ul>
      <p>Por isso o quadrado vermelho é mais pesado do que sua área sugere. Na prática, o equilíbrio é julgado a olho. O equilíbrio assimétrico é informal e dinâmico, e em geral prende a atenção por mais tempo que a simetria.</p>`,
    cam: { target: [ST.beam, 1.4, 0], az: -6, el: 8, dist: 38 }, lit: 'beamB', look: {}, scene: 'beam',
    fig: "A balança responde ao peso que se move",
  },
  {
    kicker: '2.3', title: "Ênfase e ponto focal", sub: "o que o olho vê primeiro e como isso é conseguido",
    body: `
      <p class="lede">A ênfase dá domínio a uma parte para que o espectador saiba aonde olhar. O <b>ponto focal</b> é essa parte. Sem um, o olho vaga e nada parece importante.</p>
      <p>A figura pega um campo de ${M.EMPH.cols * M.EMPH.rows} pontos iguais e faz do mesmo ponto o ponto focal de quatro maneiras:</p>
      <ul>
        <li><b>Contraste</b>: a única coisa diferente: ${M.METHODS[0].how}. Contraste de valor, tamanho, forma, textura ou direção funciona do mesmo jeito.</li>
        <li><b>Tamanho</b>: ${M.METHODS[1].how}.</li>
        <li><b>Isolamento</b>: separado do grupo, ele se destaca mesmo parecendo igual.</li>
        <li><b>Convergência</b>: linhas, bordas ou olhares que apontam para ele levam o olho até lá.</li>
      </ul>
      <p>A posição também importa: um ponto focal um pouco fora do centro costuma ser mais forte que um no centro exato. Um projeto pode ter acentos <b>secundários</b>, mas eles precisam continuar subordinados. Vários pontos focais iguais competem entre si, e o resultado parece não ter nenhum.</p>
      <p>A ênfase também funciona por subordinação: para deixar uma coisa mais forte, deixe o resto mais discreto. Reduza o contraste dele, simplifique, empurre para trás.</p>`,
    cam: { target: [ST.emph, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'focalE', look: {}, scene: 'emph',
    fig: "Um ponto, feito para se destacar",
  },
  {
    kicker: '2.4', title: "Contraste", sub: "diferença, e quanta",
    body: `
      <p class="lede">Contraste é o grau de diferença entre as partes. O contraste alto faz as coisas se separarem, se destacarem e serem lidas de longe. O contraste baixo as faz se fundirem, recuarem e parecerem calmas.</p>
      <p>A figura coloca dois ladrilhos lado a lado e abre quatro tipos de diferença, do baixo ao alto:</p>
      ${tbl(["contraste de", 'low', 'high'], M.CONTRASTS.map(c => [c.name, c.low, c.high]))}
      <p>Outros contrastes funcionam do mesmo modo: textura (liso contra áspero), direção (vertical contra diagonal), borda (dura contra suave), temperatura (quente contra fria) e densidade (cheio contra vazio).</p>
      <p>O que o contraste faz:</p>
      <ul>
        <li><b>Cria ênfase</b>: a parte mais contrastante vira o ponto focal.</li>
        <li><b>Define a legibilidade</b>: textos e figuras são lidos quando seu valor contrasta com o fundo.</li>
        <li><b>Define o clima</b>: um forte contraste de valor é dramático; valores próximos são calmos, enevoados ou suaves.</li>
      </ul>
      <p>O contraste precisa de uma base. Se tudo contrasta com tudo, nada se destaca. Escolha um ou dois contrastes principais e mantenha o resto do projeto coerente.</p>`,
    cam: { target: [ST.contrast, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'pairC', look: {}, scene: 'contrast',
    fig: "Um par, quatro diferenças",
  },
  {
    kicker: '2.5', title: "Repetição e padrão", sub: "um motivo usado de novo e repetido em um sistema",
    body: `
      <p class="lede">Repetição é usar de novo o mesmo elemento: uma forma, uma cor, uma linha, uma marca. Um padrão é a repetição organizada em um sistema previsível.</p>
      <p>A figura começa com um <b>motivo</b>, um quadrado claro com um ponto escuro no canto. Repetido ao longo de uma fileira, é <b>repetição</b>. Repetido em linhas e colunas, ${M.PAT.cols} × ${M.PAT.rows} = ${M.PAT_N} unidades, é um <b>padrão</b>: o espectador consegue prever onde cai a próxima unidade. Então uma unidade gira e seu ponto fica vermelho. Essa <b>quebra do padrão</b> vira na hora o ponto focal, porque o padrão ensinou ao olho o que esperar.</p>
      <p>O que a repetição faz:</p>
      <ul>
        <li><b>Unifica</b>: partes repetidas parecem pertencer umas às outras, mesmo entre obras separadas.</li>
        <li><b>Cria ritmo e movimento</b>: o olho avança de uma repetição para a seguinte (na próxima página).</li>
        <li><b>Prepara a ênfase</b>: uma quebra, uma omissão ou uma mudança se destaca diante dela.</li>
      </ul>
      <p>Os padrões podem ser montados numa grade (repetição reta), deslocados meia unidade por linha (meia-queda ou tijolo), espelhados ou girados. Repetição ininterrupta demais é monótona, então a maioria dos projetos varia a escala, a cor ou o espaçamento do padrão.</p>`,
    cam: { target: [ST.pattern, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'breakP', look: {}, scene: 'pattern',
    fig: "Um motivo, um padrão, uma quebra",
  },
  {
    kicker: '2.5', title: "Ritmo", sub: "regular, alternado e progressivo",
    body: `
      <p class="lede">Ritmo é repetição com batida: o tempo dos elementos repetidos e os intervalos entre eles, que o olho sente ao percorrer a imagem.</p>
      <p>As três fileiras da figura, cada uma com ${M.RHY.n} barras, mostram os três tipos que o curso nomeia. A linha vermelha é a batida avançando por elas.</p>
      <ul>
        <li><b>Ritmo regular</b>: ${M.RHYTHMS[0].how}. Constante, como uma marcha ou uma cerca, e previsível.</li>
        <li><b>Ritmo alternado</b>: ${M.RHYTHMS[1].how}. Dois ou mais motivos em uma ordem que se repete (A B A B), como listras de duas cores ou uma parede de tijolos.</li>
        <li><b>Ritmo progressivo</b>: ${M.RHYTHMS[2].how}. Uma mudança regular de tamanho, valor, cor ou espaçamento de uma repetição para a seguinte, como degraus ou ondas que se espalham na água. Cria direção e, muitas vezes, sensação de crescimento, aproximação ou profundidade.</li>
      </ul>
      <p>Alguns textos nomeiam outros ritmos: <b>fluido</b> (curvas repetidas, como ondas) e <b>aleatório</b> (repetições em intervalos irregulares, como folhas no chão).</p>
      <p>O ritmo também acontece ao longo de um portfólio. A sequência das imagens da sua Sustained Investigation pode se repetir, alternar ou progredir: um motivo que fica mais ousado, uma paleta que muda passo a passo.</p>`,
    cam: { target: [ST.rhythm, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'progressive', look: {}, scene: 'rhythm',
    fig: "Três ritmos, uma batida",
  },
  {
    kicker: '2.6', title: "Movimento", sub: "dirigir o olhar e a aparência de movimento",
    body: `
      <p class="lede">Movimento é o caminho que o olho do espectador percorre em uma obra, e também a ilusão de movimento dentro dela.</p>
      <p>A figura segue um só caminho. O olho ${M.STOPS[0].say}, ${M.STOPS[1].say}, ${M.STOPS[2].say}, ${M.STOPS[3].say}, ${M.STOPS[4].say}, ${M.STOPS[5].say}. Um bom caminho mantém o olho dentro do quadro e o traz de volta ao que importa. Um caminho que sai pela borda, como uma diagonal apontando para fora do canto, deixa a atenção escapar.</p>
      <p>O que dirige o olhar:</p>
      <ul>
        <li><b>Linhas e bordas</b>, reais ou sugeridas: uma diagonal, uma fileira de formas, um olhar, uma mão apontando.</li>
        <li><b>Contraste e ênfase</b>: o olho vai primeiro ao contraste mais forte, depois ao seguinte.</li>
        <li><b>Repetição e ritmo</b>: o olho avança de repetição em repetição.</li>
        <li><b>Diagonais</b> parecem ativas; horizontais e verticais parecem estáveis.</li>
        <li><b>Hábitos de leitura</b>: quem está acostumado a ler da esquerda para a direita costuma entrar pela esquerda.</li>
      </ul>
      <p>A ilusão de movimento vem do borrão, de uma figura repetida em posições sucessivas, de poses diagonais, de linhas que ficam atrás de uma forma ou de uma sequência de quadros. Quando o <b>tempo</b> faz parte da obra (animação, uma sequência de imagens), o movimento é real, não sugerido.</p>`,
    cam: { target: [ST.move, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'pathM', look: {}, scene: 'move',
    fig: "O caminho do olhar",
  },
  {
    kicker: '2.7', title: "Proporção e escala", sub: "parte contra parte e tamanho contra o corpo",
    body: `
      <p class="lede"><b>Proporção</b> é o tamanho das partes comparado entre si e com o todo. <b>Escala</b> é o tamanho comparado com um padrão, em geral o corpo humano ou o tamanho esperado de uma coisa.</p>
      <p>Proporção: a figura da esquerda mantém a mesma altura, mas muda quantas cabeças de altura ela tem. Desenhada com cerca de ${M.PROP.adult} cabeças de altura, parece um adulto; com cerca de ${M.PROP.child}, uma criança pequena. Nada mudou na altura, só a razão entre cabeça e corpo. Designers usam a proporção do mesmo jeito: a razão entre uma margem e um bloco, entre uma área clara e uma escura, entre a largura e a altura de uma forma. A proporção exagerada é um recurso da caricatura, da ilustração de moda e da distorção expressiva.</p>
      <p>Escala: a mesma imagem pode ser um cartão-postal de ${F('postcard').h} × ${F('postcard').w} pol, um cartaz de ${F('poster').h} × ${F('poster').w} pol ou um mural de ${F('mural').h} × ${F('mural').w} pol. Ao lado de um espectador de ${M.VIEWER} pol, o cartão-postal cabe na mão, o cartaz fica de frente para a pessoa e o mural envolve o corpo. A escala também funciona dentro de uma imagem. Um objeto comum feito enorme, ou uma figura minúscula num espaço vasto, muda o que a obra significa.</p>
      <p>Na tela, todas as imagens do portfólio parecem ter mais ou menos o mesmo tamanho, então os avaliadores dependem do que você informa. O CED pede o tamanho de cada obra como altura × largura × profundidade em polegadas. Para trabalhos digitais ou virtuais, informe o tamanho da exibição prevista. Para imagens de processo ou de detalhe, escreva “N/A”.</p>`,
    cam: { target: [ST.scale + 3, 2.6, 0], az: -6, el: 8, dist: 64 }, lit: 'figureP', look: {}, scene: 'scale',
    fig: "Cabeças de altura; formatos ao lado de um espectador",
  },
  {
    kicker: '2.8', title: "Relação figura/fundo", sub: "estável, reversível e ambígua",
    body: `
      <p class="lede">O olho separa uma imagem em <b>figura</b> (forma positiva, a coisa) e <b>fundo</b> (espaço negativo, aquilo em que ela se apoia). O psicólogo dinamarquês Edgar Rubin descreveu essa separação em 1915. O quanto um projeto resolve isso com clareza é uma escolha.</p>
      ${tbl(['kind', "o que acontece"], M.FG_KINDS.map(f => [f.name, f.how]))}
      <ul>
        <li><b>Estável</b> (esquerda): uma forma pequena, escura e fechada sobre um campo claro e grande é vista como figura sempre. A maior parte da comunicação gráfica clara funciona assim.</li>
        <li><b>Reversível</b> (meio): duas áreas do mesmo tamanho dividem uma borda. O olho toma uma como figura, depois a outra, alternando. Na figura, cada metade avança por sua vez. Muitos logotipos escondem uma segunda forma no espaço negativo desse jeito.</li>
        <li><b>Ambígua</b> (direita): figura e fundo se misturam e não se resolvem. Aqui um disco é claro onde está sobre o escuro e escuro onde está sobre o claro, então pertence aos dois fundos ao mesmo tempo.</li>
      </ul>
      <p>O que tende a ser lido como figura: áreas menores, formas fechadas, formas convexas, a área de baixo ou da frente, a área de maior contraste ou mais detalhada e formas familiares. Projetar o espaço negativo de propósito (e não deixá-lo como sobra) é um sinal de habilidade que o avaliador consegue ver.</p>`,
    cam: { target: [ST.fg, 0, 0], az: -6, el: 8, dist: 48 }, lit: 'reversF', look: {}, scene: 'fg',
    fig: "Estável, reversível, ambígua",
  },
  {
    kicker: '2.9', title: "Conexão e justaposição", sub: "o que liga as partes e o que significa colocá-las juntas",
    body: `
      <p class="lede"><b>Conexão</b> é tudo que liga visualmente partes ou obras: uma linha, cor, forma, motivo, material ou borda em comum que leva de uma à outra. <b>Justaposição</b> é colocar coisas lado a lado, muitas vezes coisas que contrastam, para que o próprio par crie significado.</p>
      <p>A figura coloca duas obras lado a lado. À esquerda, ${M.JUX.n * M.JUX.n} quadrados numa grade rígida. À direita, os mesmos ${M.JUX.n * M.JUX.n} quadrados em queda. Sozinha, cada uma é só um padrão. <b>Justapostas</b>, elas fazem uma comparação que nenhuma faz sozinha: ordem e desordem, antes e depois, controle e a sua perda. A linha vermelha que atravessa as duas é a <b>conexão</b>. Mesmo com um intervalo entre as obras, ela diz ao espectador que elas pertencem juntas.</p>
      <p>A justaposição pode juntar:</p>
      <ul>
        <li><b>Formas</b> contrastantes: geométrica contra orgânica, pontiaguda contra macia, grande contra pequena.</li>
        <li><b>Imagens ou ideias</b> contrastantes: natural e fabricado, velho e novo, público e privado.</li>
        <li><b>Materiais ou escalas</b> inesperados: algo posto onde não pertence, como na colagem e na imagem surrealista.</li>
      </ul>
      <p>No portfólio, as duas funcionam entre imagens. As conexões deixam os avaliadores ver como as obras de uma Sustained Investigation se relacionam. Uma justaposição deliberada, como um díptico ou um par de antes e depois, pode carregar uma ideia que cada imagem só insinua.</p>`,
    cam: { target: [ST.juxt, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'lineJ', look: {}, scene: 'juxt',
    fig: "Ordem ao lado da desordem, uma linha atravessando as duas",
  },
  {
    kicker: '2.10', title: "Hierarquia", sub: "primeiro, segundo e último",
    body: `
      <p class="lede">A hierarquia ordena as partes de um projeto por importância, para que o espectador as leia na ordem pretendida. É a ênfase organizada em níveis.</p>
      <p>A figura começa com nove blocos iguais: nenhuma parte lidera, e o olho não tem por onde começar. Então eles são ordenados:</p>
      ${tbl(['level', "assim feito por"], M.LEVELS.map((l, i) => [`${i + 1} · ${l.name}`, l.by]))}
      <p>Cada nível se acende em vermelho por vez, na ordem em que o olho os percorre.</p>
      <p>As ferramentas da hierarquia são os outros princípios: <b>escala</b> (o maior é lido primeiro), <b>contraste de valor</b> (o escuro sobre o claro é lido primeiro), <b>cor</b> (um acento saturado salta para a frente), <b>posição</b> (no alto e à esquerda, para quem lê da esquerda para a direita), <b>isolamento</b> (espaço em volta de uma parte a promove) e <b>agrupamento</b> (as partes de um nível compartilham uma aparência).</p>
      <p>Um bom teste: semicerre os olhos diante do seu projeto. Os níveis que sobrevivem ao borrão são os que realmente lideram. Se tudo sobrevive, ou nada sobrevive, ainda não há hierarquia. A hierarquia importa mais no design gráfico, na diagramação e no design de informação, mas é igualmente real numa pintura: o tema principal, as formas de apoio e o fundo.</p>`,
    cam: { target: [ST.hier, 0.2, 0], az: -6, el: 8, dist: 32 }, lit: 'blocksH', look: {}, scene: 'hier',
    fig: "Nove blocos, ordenados",
  },
  {
    kicker: '2.11', title: "Agrupamento da Gestalt: proximidade e semelhança", sub: "por que o olho vê grupos, e não partes",
    body: `
      <p class="lede">Os espectadores não veem um projeto como uma lista de marcas separadas. Eles veem conjuntos. Os psicólogos alemães da Gestalt do início dos anos 1900, entre eles Max Wertheimer, descreveram as regras que o olho usa para agrupar. Elas explicam por que os princípios funcionam.</p>
      <p>A figura tem ${M.GRP.n} × ${M.GRP.n} pontos idênticos, igualmente espaçados. Ela é lida como uma grade, sem favorecer linhas nem colunas. Então:</p>
      <ul>
        <li><b>Proximidade</b>: coisas próximas são vistas como um grupo. Aproxime as colunas em pares e os mesmos ${M.GRP.n * M.GRP.n} pontos passam a ser lidos como ${M.GRP.n / 2} colunas duplas. O espaço é uma ferramenta de agrupamento: aperte-o dentro de um grupo e alargue-o entre os grupos.</li>
        <li><b>Semelhança</b>: coisas parecidas (cor, valor, forma, tamanho, textura) são vistas como um grupo. Pinte de vermelho uma linha sim, outra não, e a grade é lida como linhas, embora o espaçamento nunca tenha mudado.</li>
      </ul>
      <p>Essas regras se combinam e podem ser postas umas contra as outras. Quando proximidade e semelhança discordam, qual vence depende da força de cada indício. Designers as usam para fazer partes se pertencerem (unidade), para fazer uma parte sair do seu grupo (ênfase por isolamento ou por ser diferente) e para fazer uma diagramação ser lida em blocos claros (hierarquia).</p>`,
    cam: { target: [ST.group, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'redG', look: {}, scene: 'group',
    fig: "Os mesmos pontos, agrupados de dois modos",
  },
  {
    kicker: '2.11', title: "Agrupamento da Gestalt: fechamento e continuidade", sub: "o olho completa e o olho segue",
    body: `
      <p class="lede">O olho também preenche o que falta e segue o que flui. Mais duas regras da Gestalt descrevem isso.</p>
      <ul>
        <li><b>Fechamento</b> (esquerda): o olho completa uma forma familiar a partir de informação incompleta. O círculo de ${M.CLO.n} traços ainda é lido como círculo quando os traços cobrem só ${Math.round(100 * M.CLO.min)}% dele. Designers deixam lacunas de propósito: um contorno só sugerido envolve o espectador, e uma forma implícita nas bordas ao redor pode ser mais forte que uma desenhada.</li>
        <li><b>Continuidade</b> (direita): o olho segue uma linha ou curva na direção em que ela vai, mesmo através de coisas que a interrompem. A curva vermelha passa por trás de uma forma, mas o olho vê uma linha, não dois pedaços. Duas linhas que se cruzam são lidas como duas linhas contínuas, não como quatro segmentos que se encontram.</li>
      </ul>
      <p>A continuidade é como uma composição dirige o olhar. Uma borda alinhada com outra, um olhar ou uma fileira de formas que aponta para algum lugar levam a atenção do espectador junto (movimento, 2.6). O fechamento permite que um projeto diga mais com menos, e está por trás de grande parte da força do recorte e da forma implícita.</p>
      <p>Outras ideias da Gestalt costumam ser ensinadas junto com essas: <b>região comum</b> (coisas dentro de um mesmo limite se agrupam), <b>figura/fundo</b> (2.8) e <b>destino comum</b> (coisas que se movem juntas se agrupam).</p>`,
    cam: { target: [ST.closure, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'dashesC', look: {}, scene: 'closure',
    fig: "Completado e continuado",
  },
  {
    kicker: '2.12', title: "Os princípios no portfólio", sub: "evidência visual de habilidades 2-D e como ela é pontuada",
    body: `
      <p class="lede">No portfólio, os princípios são pontuados como <b>habilidades 2-D</b>: a aplicação dos elementos e princípios que um avaliador consegue ver nas suas imagens.</p>
      <p><b>Sustained Investigation</b> (${M.SI_SHARE}% da nota do portfólio): a linha D, habilidades 2-D, é pontuada de 1 a 3 nas ${M.SI_IMAGES} imagens e vale ${M.SI_WEIGHT.D}% da seção (as linhas A, B, C, D pesam ${M.SI_WEIGHT.A}%, ${M.SI_WEIGHT.B}%, ${M.SI_WEIGHT.C}%, ${M.SI_WEIGHT.D}%). As diretrizes de pontuação fazem três perguntas, em ordem:</p>
      <ol>
        <li>A evidência visual inclui algumas obras com habilidades <b>boas</b> (proficientes)? Se não: 1.</li>
        <li>Inclui algumas obras com habilidades <b>avançadas</b> (muito desenvolvidas)? Se não: 2.</li>
        <li>A evidência visual em <b>todas</b> as obras inclui uma gama de habilidades de boas a avançadas? Se não: 2. Se sim: 3.</li>
      </ol>
      <p>A figura pontua quatro portfólios hipotéticos. O portfólio C tem obras avançadas, mas também mais fracas, então para no 2. Só o D, de bom a avançado do começo ao fim, ganha 3. Toda imagem conta, inclusive as de processo.</p>
      <p><b>Selected Works</b> (${M.SW_SHARE}%): uma única nota holística de 1 a 5 sobre a evidência escrita, as habilidades e a síntese. As habilidades são descritas ali como rudimentares (2), moderadas (3), boas (4) e avançadas (5).</p>
      <p>Escrever sobre princípios vai no campo <b>Processes</b> (Selected Works ${M.FIELDS.processesSW} caracteres, Sustained Investigation ${M.FIELDS.processesSI}). Nomeie a escolha específica: “cropped the figure so the negative space forms a second shape” mostra uma habilidade. “Used balance and contrast” é só um rótulo.</p>`,
    cam: { target: [ST.rowd + 0.4, 0.3, 0], az: -6, el: 8, dist: 52 }, lit: 'rulesD', look: {}, scene: 'rowd',
    fig: "Linha D, decidida",
  },
];

const uniU = s => M.U(s, 'unity'), balDs = s => M.balD(M.U(s, 'beam')), em = s => M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k];
const ct = s => M.CONTRASTS[M.cycle(s, 'contrast', M.CONTRASTS.length).k];
export const PLATES = {
  frameO: { text: "O plano da imagem: a superfície plana em que o projeto se apoia. Suas bordas fazem parte do projeto: cada forma é colocada em relação a elas.", facts: () => [['format', `${M.FRAME_O.w} × ${M.FRAME_O.h} (retrato)`]] },
  shapesO: { text: "Cinco formas cinza: um bloco grande, um bloco médio, três quadrados pequenos. As mesmas formas, espalhadas ou arranjadas.", facts: s => [['now', M.openW(M.U(s, 'open')) > 0.5 ? 'arranged' : 'scattered']] },
  focalO: { text: "O disco vermelho: o contraste mais forte do projeto. Arranjado, ele vira o ponto focal para o qual as outras formas conduzem.", facts: () => [["ênfase por", "cor, tamanho e isolamento"]] },
  frameU: { text: "Uma folha com vinte ladrilhos em uma grade.", facts: () => [['grid', `${M.UNI.cols} × ${M.UNI.rows}`]] },
  tilesU: { text: "Como ladrilhos numa grade: repetição e alinhamento os unificam; os variados (tamanho, ângulo, valor) acrescentam variedade.", facts: s => [['varied', `${M.uniK(uniU(s))} of ${M.UNI_N}`], ["é lido como", M.uniZone(M.uniK(uniU(s)))]] },
  scaleU: { text: "Uma escala da monotonia (tudo igual) ao caos (tudo diferente). A maioria dos bons projetos fica perto do lado unificado, com variedade controlada.", facts: s => [['now', M.uniZone(M.uniK(uniU(s)))]] },
  symS: { text: "Equilíbrio simétrico (formal): a metade esquerda espelha a direita em relação a um eixo vertical.", facts: () => [['feels', "estável, formal, calmo"]] },
  pairs: { text: "Pares espelhados: cada forma combinada com seu gêmeo à mesma distância do eixo. Movendo-se juntas, elas continuam em equilíbrio.", facts: () => [['pairs', "3, mais uma forma no eixo"]] },
  radialS: { text: "Equilíbrio radial: uma unidade repetida em torno de um centro, girando.", facts: () => [['repeats', `${M.RADIAL.n}`], ["entre as repetições", `${M.RAD_STEP}°`]] },
  centre: { text: "O centro de um projeto radial: todas as repetições apontam para ele, então ele vira o ponto focal.", facts: () => [["ênfase por", 'convergence']] },
  frameB: { text: "O plano da imagem. Sua linha central vertical funciona como ponto de apoio: o peso à esquerda dela faz o projeto pender para a esquerda.", facts: () => [['fulcrum', "a linha central"]] },
  bigB: { text: "O bloco cinza grande: um peso grande e calmo perto do centro.", facts: () => [['area', `${M.BAL_BIG}`], ['distance', `${M.BAL.bd}`], ['moment', `${M.BAL_ML}`]] },
  smallB: { text: "O quadrado vermelho pequeno: um peso pequeno que desliza para fora até equilibrar o bloco.", facts: s => [['area', `${M.BAL_SMALL}`], ['distance', balDs(s).toFixed(1)], ['moment', M.balMR(balDs(s)).toFixed(1)]] },
  beamB: { text: "A balança: peso visual × distância do centro em cada lado. Fica nivelada quando os dois são iguais (aqui o peso é contado só pela área).", facts: s => [['left', `${M.BAL_ML}`], ['right', M.balMR(balDs(s)).toFixed(1)], ['beam', M.balSay(balDs(s))]] },
  frameE: { text: "Um campo de pontos iguais no plano da imagem.", facts: () => [['dots', `${M.EMPH.cols * M.EMPH.rows}`]] },
  fieldE: { text: "O campo: os pontos que continuam iguais, o fundo contra o qual um se destaca.", facts: s => [["mais discreto por", em(s).key === 'isolation' ? "se juntarem" : "continuarem iguais"]] },
  focalE: { text: "O ponto focal: o único ponto feito para dominar.", facts: s => [["ênfase por", em(s).name], ['how', em(s).how]] },
  leadsE: { text: "Linhas convergentes: linhas reais ou sugeridas que apontam todas para um mesmo lugar levam o olho até lá.", facts: () => [['lines', "4, a partir dos cantos"]] },
  frameC: { text: "Duas formas lado a lado no plano da imagem.", facts: () => [["tipos mostrados", `${M.CONTRASTS.length}`]] },
  pairC: { text: "O par de ladrilhos: o contraste é o tamanho da diferença entre eles.", facts: s => [["contraste de", ct(s).name], ['low', ct(s).low], ['high', ct(s).high]] },
  frameP: { text: "O plano da imagem, preenchido unidade por unidade.", facts: () => [['units', `${M.PAT_N}`]] },
  motifP: { text: "O motivo: a unidade que se repete. Um ponto fora do centro do quadrado dá a ele uma direção, então uma unidade girada se nota.", facts: () => [['parts', "um quadrado claro, um ponto escuro"]] },
  patternP: { text: "O padrão: o motivo repetido em um sistema previsível de linhas e colunas.", facts: s => [['now', M.patSay(M.U(s, 'pattern'))]] },
  breakP: { text: "A quebra: uma unidade girada 90° e colorida. Diante de um padrão regular, ela é o ponto focal.", facts: () => [['at', `coluna ${M.PAT.brk[0] + 1}, linha ${M.PAT.brk[1] + 1}`]] },
  frameR: { text: "Três fileiras de barras no plano da imagem.", facts: () => [["barras por fileira", `${M.RHY.n}`]] },
  regular: { text: "Ritmo regular: um elemento em um intervalo, de novo e de novo.", facts: () => [['height', `${M.RHY.reg}`]] },
  alternating: { text: "Ritmo alternado: dois elementos se revezando numa ordem fixa.", facts: () => [['heights', `${M.RHY.alt[0]}, ${M.RHY.alt[1]}, ${M.RHY.alt[0]}, ${M.RHY.alt[1]} …`]] },
  progressive: { text: "Ritmo progressivo: cada repetição muda pelo mesmo passo, criando uma direção.", facts: () => [['from', `${M.rhyH(2, 0)}`], ['to', `${M.rhyH(2, M.RHY.n - 1).toFixed(2)}`], ['step', `${M.RHY.dp}`]] },
  beatR: { text: "A batida: o olho passando de barra em barra. O intervalo entre as repetições é o andamento do ritmo.", facts: () => [["passagens por ciclo", `${M.BEATS}`]] },
  frameM: { text: "Uma composição vertical projetada para dirigir o olhar.", facts: () => [['format', `${M.MOVE.w} × ${M.MOVE.h}`]] },
  layoutM: { text: "A diagonal conduz desde o canto inferior esquerdo; as duas formas secundárias passam o olho adiante e de volta.", facts: () => [['diagonal', "ativa, conduz o olho para dentro"]] },
  focalM: { text: "O ponto focal: onde o caminho termina e para onde volta.", facts: () => [['visited', "duas vezes por ciclo"]] },
  pathM: { text: "O caminho do olho pela composição: entrada, ponto focal, formas secundárias, de volta ao ponto focal.", facts: s => [['now', `o olhar ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`]] },
  figureP: { text: "Uma figura de altura fixa, cuja proporção muda com o tamanho da cabeça em relação ao corpo.", facts: s => [["cabeças de altura", M.headsAt(M.U(s, 'scale')).toFixed(1)], ['adult', `about ${M.PROP.adult}`], ['toddler', `about ${M.PROP.child}`]] },
  headsP: { text: "Alturas de cabeça marcadas ao lado: a cabeça usada como unidade para medir o todo.", facts: s => [['heads', M.headsAt(M.U(s, 'scale')).toFixed(1)]] },
  formatsS: { text: "A mesma imagem em três tamanhos. A escala muda como o espectador encontra a obra: na mão, de frente ou ao redor.", facts: () => M.FORMATS.map(f => [f.name, `${f.h} × ${f.w} pol`]) },
  viewerS: { text: "Um espectador: a escala padrão é medida em relação a ele.", facts: () => [['height', `${M.VIEWER} in`]] },
  stableF: { text: "Estável: uma forma pequena, escura e fechada sobre um fundo claro e grande. É vista como figura sempre.", facts: () => [['figure', "o disco"], ['ground', "a folha"]] },
  reversF: { text: "Reversível: duas metades de área igual numa borda em comum. Cada uma pode ser vista como a figura, por vez, mas não as duas ao mesmo tempo.", facts: s => [["figura agora", `a metade ${M.fgSide(M.U(s, 'fg'))}`]] },
  ambigF: { text: "Ambígua: um disco claro sobre o fundo escuro e escuro sobre o claro, então pertence aos dois e figura e fundo não se resolvem.", facts: () => [['figure', 'unsettled']] },
  orderJ: { text: "A primeira obra: uma grade rígida de quadrados.", facts: () => [['squares', `${M.JUX.n * M.JUX.n}`]] },
  chaosJ: { text: "A segunda obra: os mesmos quadrados, em queda. Ao lado da grade, ela é lida como desordem.", facts: s => [['scattered', `${Math.round(100 * M.juxW(M.U(s, 'juxt')))}%`]] },
  lineJ: { text: "A linha de conexão: um elemento levado pelas duas obras, para que sejam lidas como um par ou uma série.", facts: () => [["conecta por", "uma linha e uma cor em comum"]] },
  frameH: { text: "Uma página com nove blocos.", facts: () => [['blocks', `${M.BLOCKS.length}`]] },
  blocksH: { text: "Os blocos, ordenados em níveis por tamanho, valor e posição.", facts: s => { const l = M.hierLevel(M.U(s, 'hier')); return l < 0 ? [['levels', `${M.LEVELS.length}`]] : [['reading', `nível ${l + 1}: ${M.LEVELS[l].name}`], ['because', M.LEVELS[l].by]]; } },
  frameG: { text: "Um campo de pontos idênticos, igualmente espaçados.", facts: () => [['dots', `${M.GRP.n * M.GRP.n}`]] },
  dotsG: { text: "Os pontos. Aproximados em pares de colunas, eles se agrupam por proximidade.", facts: s => [["agrupamento por", M.grpPhase(M.U(s, 'group'))]] },
  redG: { text: "Pontos vermelhos numa linha sim, outra não: iguais na cor, eles se agrupam por semelhança.", facts: () => [["linhas vermelhas", `${M.GRP.n / 2} of ${M.GRP.n}`]] },
  dashesC: { text: "Fechamento: um círculo de traços que o olho completa. A linha tênue é o que o olho fornece.", facts: s => [['dashes', `${M.CLO.n}`], ['covered', `${Math.round(100 * M.cloCover(M.U(s, 'closure')))}%`]] },
  curveC: { text: "Continuidade: uma linha suave que o olho segue através da forma que esconde parte dela.", facts: () => [["vista como", "uma linha"]] },
  blockC: { text: "A forma que cobre. Onde quer que deslize, a linha atrás dela continua sendo lida como contínua.", facts: () => [['hides', "parte da linha"]] },
  worksD: { text: "Quinze imagens, cada barra é a habilidade que um avaliador vê nela (hipotético). Cinza: rudimentar ou moderada. Azul: boa. Vermelho: avançada.", facts: s => [4, 3, 2, 1].map(l => [M.SKILL[l], `${M.count(lvl(s, 'rowd').levels, l)}`]) },
  rulesD: { text: "As regras de decisão da linha D: três perguntas feitas em ordem, parando no primeiro não.", facts: s => [['portfolio', lvl(s, 'rowd').key], ['score', `${M.rowD(lvl(s, 'rowd').levels)} de 3`]] },
  scoreD: { text: "Onde as perguntas param e a nota que dão.", facts: s => [['score', `${M.rowD(lvl(s, 'rowd').levels)}`]] },
};
