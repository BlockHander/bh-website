// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KEYS.find(x => x.key === k);
const rng = k => { const [a, b] = M.rangeOf(M.KEYS.findIndex(x => x.key === k)); return `${a}–${b}`; };

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Elementos do design 2-D", sub: "as partes de que toda obra plana é feita",
    body: `
      <p class="lede">Uma obra 2-D existe numa superfície plana: uma folha de papel, uma tela, uma estampa, uma tela de computador, uma fotografia, uma diagramação. Tudo nela é construído a partir de uma curta lista de partes, os <b>elementos</b>.</p>
      <p>A figura constrói os primeiros do nada. Um <b>ponto</b> marca uma posição. Movido, deixa uma <b>linha</b>. Fechada, a linha delimita uma <b>forma</b>. Preenchida, a forma ganha um <b>valor</b>, um grau de claro ou escuro (aqui, o passo ${M.INTRO.valueStep} de uma escala de ${M.STEPS} passos). Os outros elementos seguem do mesmo modo: planos e camadas, forma sugerida, textura, espaço, opacidade e transparência, e tempo.</p>
      <p>No portfólio de AP 2-D Art and Design não há prova escrita. Os leitores avaliam as suas imagens, e uma coisa que procuram em cada uma é a <b>evidência visual de habilidades 2-D</b>: os elementos e princípios aplicados com controle e de propósito. Este capítulo trata dos elementos; o Capítulo 2 trata dos princípios que os organizam, e a cor tem um capítulo próprio.</p>
      <p>O objetivo do capítulo é um vocabulário de trabalho: ver cada elemento numa obra, nomeá-lo com exatidão e dizer o que ele faz ali, que é também o que os seus textos escritos e as críticas do seu professor vão pedir de você.</p>`,
    cam: { target: [ST.intro, 3.4, 0], az: -6, el: 8, dist: 34 }, lit: 'line0', look: {}, scene: 'intro',
    fig: "Ponto, linha, forma, valor",
  },
  {
    kicker: '1.1', title: "O que os leitores avaliam", sub: "as habilidades 2-D: elementos, princípios e quatro níveis",
    body: `
      <p class="lede">O College Board define as habilidades 2-D como “the application of two-dimensional elements and principles.” A lista dele é o vocabulário do curso inteiro.</p>
      <ul>
        <li><b>Elementos</b> (${M.ELEMENTS.length}): ${M.ELEMENTS.map(e => e.name).join(', ')}.</li>
        <li><b>Princípios</b> (${M.PRINCIPLES.length}): unidade, variedade, ritmo, movimento, proporção, escala, equilíbrio, ênfase, contraste, repetição, relação figura/fundo, conexão, justaposição, hierarquia.</li>
      </ul>
      <p>Os elementos são as partes; os princípios são o modo como as partes são organizadas. Uma linha diagonal é um elemento; o movimento que ela envia pela página é um princípio em ação.</p>
      <p>As duas seções do portfólio avaliam essas habilidades. Na Sustained Investigation (${pc(M.PORTFOLIO.si)} da nota, ${M.PORTFOLIO.siImages} imagens), elas são a linha D da rubrica, avaliada de 1 a 3; em Selected Works (${pc(M.PORTFOLIO.sw)}, ${M.PORTFOLIO.swWorks} trabalhos), são o critério B de uma nota holística única de 1 a 5. A rubrica descreve a habilidade em quatro palavras, e a sua lista de terminologia define cada uma:</p>
      ${tbl(['level', 'means'], M.LEVELS.map(l => [l.name, l.means]))}
      <p>As regras de decisão da linha D: se nenhum trabalho mostra habilidades boas (proficientes), 1 ponto; se alguns mostram habilidades boas, mas nenhum avançadas, 2 pontos; se alguns mostram habilidades avançadas, 3 pontos somente quando os trabalhos de toda a seção mostram uma variedade de habilidades de boas a avançadas, e 2 em caso contrário. A habilidade é julgada só pelas imagens: os leitores procuram a evidência visual, então ela precisa estar visível na obra, e não apenas descrita.</p>`,
    cam: { target: [ST.vocab + 3.2, 3.6, 0], az: -4, el: 6, dist: 62 }, lit: 'now', look: {}, scene: 'vocab',
    fig: "O vocabulário das habilidades 2-D",
  },
  {
    kicker: '1.2', title: "Ponto", sub: "uma posição; uma fileira de pontos; pontos reunidos em tom",
    body: `
      <p class="lede">Um <b>ponto</b> é o elemento mais simples: uma única posição no plano pictórico, em geral tornada visível como um pequeno ponto ou marca.</p>
      <p>Sozinho, um ponto é um foco. O lugar onde ele fica importa: perto do centro de um formato, parece assentado; perto de uma borda ou canto, puxa o olho para lá e cria tensão com a borda. O ponto vermelho da figura percorre o quadro para mostrar que a posição, e não o tamanho, é o que define um ponto.</p>
      <p>Os pontos também funcionam em grupos:</p>
      <ul>
        <li><b>Pontos em fileira</b> sugerem uma linha. Os ${M.ROW_N} pontos do quadro do meio nunca se tocam, mas o olho os une numa curva. Isso é uma linha implícita (página 1.3).</li>
        <li><b>Pontos reunidos</b> formam tom. No <b>pontilhado</b>, o valor vem da densidade dos pontos: quanto mais juntos, mais escura a área se lê. O quadro da direita se enche de ${M.STIP.n} pontos, esparsos à esquerda e densos à direita, e um gradiente do claro ao escuro aparece sem uma única marca cinza.</li>
      </ul>
      <p>A mesma ideia atravessa a impressão e as telas. Uma impressão em retícula (halftone) constrói uma imagem com pontos de tamanhos diferentes, e uma imagem digital é uma grade de pixels, cada um um ponto de um valor. Vistos de longe o suficiente, os pontos deixam de ser pontos e viram área, valor e textura.</p>`,
    cam: { target: [ST.point, 3.0, 0], az: -4, el: 6, dist: 46 }, lit: 'stipple', look: {}, scene: 'point',
    fig: "Um ponto, uma fileira, um tom",
  },
  {
    kicker: '1.3', title: "Reta", sub: "real, implícita, de contorno e de gesto",
    body: `
      <p class="lede">Uma <b>linha</b> é um ponto em movimento: um trajeto com comprimento e direção, muito mais comprida do que larga. As linhas descrevem bordas, conduzem o olho e carregam sentimento.</p>
      <ul>
        <li>Uma <b>linha real</b> está de fato ali: uma marca contínua de lápis, tinta, linha de costura, um traço vetorial, a borda de um corte.</li>
        <li>Uma <b>linha implícita</b> não é desenhada, mas lida. Traços com vãos, uma fileira de pontos, bordas de formas separadas que se alinham, ou a direção do olhar de uma figura ou de uma mão que aponta: o olho fecha os vãos e segue a linha mesmo assim. Na figura, os traços aparecem e depois surge aos poucos a linha que o olho completa.</li>
        <li>Uma <b>linha de contorno</b> segue as bordas de uma forma, externas e internas, devagar e com precisão. Um contorno cego é desenhado sem olhar para o papel; as linhas de contorno cruzado correm pela superfície para descrever a sua curvatura.</li>
        <li>Uma <b>linha de gesto</b> é rápida e solta. Capta movimento, peso e pose em vez de bordas exatas, muitas vezes em segundos.</li>
      </ul>
      <p>Os tipos podem se sobrepor: uma linha real também pode ser um contorno. No portfólio, o que conta é o controle: linhas escolhidas pelo que fazem, e fazendo-o de modo consistente ao longo dos trabalhos.</p>`,
    cam: { target: [ST.lines, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'implied', look: {}, scene: 'lines',
    fig: "Quatro tipos de linha",
  },
  {
    kicker: '1.3', title: "Espessura, qualidade e direção da linha", sub: "grossa e fina, lisa e irregular, plana e diagonal",
    body: `
      <p class="lede">Duas linhas pelo mesmo caminho podem dizer coisas diferentes. A espessura, a qualidade e a direção carregam a diferença.</p>
      <p>A <b>espessura da linha</b> é o quanto ela é grossa e escura. Com lápis, pincel ou caneta sensível à pressão, ela acompanha a pressão: na figura, a caneta pressiona de leve nas pontas e totalmente no meio, e o traço engrossa de uma meia-largura de ${M.W.min} para ${M.W.max} (as unidades da figura). A espessura variada pode sugerir luz e sombra (mais fina onde a luz atinge uma borda, mais pesada no lado da sombra e onde as formas se sobrepõem) e pode empurrar as linhas para a frente ou para trás.</p>
      <p>A <b>qualidade da linha</b> é o caráter dela: lisa ou irregular, contínua ou interrompida, confiante ou hesitante, mecânica ou feita à mão. Uma linha irregular se lê como tensa, uma lisa como calma.</p>
      <p>A <b>direção</b> carrega uma sensação própria:</p>
      ${tbl(['direction', "costuma ser lida como"], Object.entries(M.DIR))}
      <p>A linha vermelha da figura gira meia volta: horizontal, pelas diagonais, vertical e de volta. As diagonais são a razão de uma composição com formas inclinadas parecer ativa; o Capítulo 2 retoma isso como movimento.</p>`,
    cam: { target: [ST.weight, 2.4, 0], az: -4, el: 6, dist: 48 }, lit: 'stroke', look: {}, scene: 'weight',
    fig: "Pressão vira espessura",
  },
  {
    kicker: '1.4', title: "Forma", sub: "geométricas e orgânicas",
    body: `
      <p class="lede">Uma <b>forma</b> é uma área plana e fechada: tem altura e largura, mas não profundidade. Uma linha pode delimitá-la, ou uma mudança de valor, cor ou textura.</p>
      <ul>
        <li>As <b>formas geométricas</b> são regulares e mensuráveis: círculos, quadrados, triângulos, retângulos. Parecem feitas, ordenadas e precisas, e enchem logotipos, sinalização e arquitetura.</li>
        <li>As <b>formas orgânicas</b> são irregulares e de fluxo livre, como folhas, nuvens, poças ou corpos. Parecem naturais, suaves ou vivas.</li>
      </ul>
      <p>A figura solta um quadrado num contorno livre e o traz de volta. Nada muda além da borda, mas o caráter da forma muda por completo. As formas também podem ser <b>abstratas</b> (simplificadas a partir de algo real) ou <b>não objetivas</b> (baseadas em nada que se viu).</p>
      <p>Contrastar os dois tipos numa só obra é uma estratégia comum: uma moldura geométrica nítida em volta de formas orgânicas, ou uma forma orgânica numa grade de retângulos, onde a diferente vira o ponto focal.</p>`,
    cam: { target: [ST.shape, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'morph', look: {}, scene: 'shape',
    fig: "De geométrica a orgânica",
  },
  {
    kicker: '1.4', title: "Forma positiva e negativa", sub: "a forma e a forma em torno dela",
    body: `
      <p class="lede">Toda forma dentro de um formato faz duas formas: a <b>forma positiva</b> (a figura, a coisa) e a <b>forma negativa</b> (a área em torno dela, até as bordas).</p>
      <p>Na figura, a forma positiva vermelha se destaca do formato. O que sobra, em azul, não é vazio: é uma forma com uma borda própria, e essa borda é exatamente a da forma positiva. As duas sempre compartilham seus limites, então mudar uma muda a outra.</p>
      <p>Os bons designers moldam as áreas negativas de propósito. Se uma forma toca ou é cortada na borda do formato, o espaço negativo se divide em formas separadas; se a margem é uniforme demais, o espaço negativo fica sem graça. Uma boa conferência durante a revisão: semicerre os olhos, ou vire a obra de cabeça para baixo, e olhe só as formas negativas. São variadas e interessantes, ou são sobras?</p>
      <p>Quando positivo e negativo estão tão equilibrados que qualquer um pode ser lido como a figura, o resultado é uma relação figura/fundo ambígua, um dos princípios do Capítulo 2.</p>`,
    cam: { target: [ST.posneg + 2.4, 3.4, 0], az: -14, el: 10, dist: 40 }, lit: 'negative', look: {}, scene: 'posneg',
    fig: "Positiva destacada da negativa",
  },
  {
    kicker: '1.5', title: "Plano e camada", sub: "superfícies planas, empilhadas",
    body: `
      <p class="lede">Um <b>plano</b> é uma superfície plana. O mais importante é o <b>plano pictórico</b>, a superfície da própria obra; todos os outros planos de uma obra 2-D são mostrados nele ou construídos sobre ele.</p>
      <p>Uma <b>camada</b> é um plano sobre outro plano. A obra 2-D está cheia delas:</p>
      <ul>
        <li><b>Colagem</b>: papéis e fotografias colados um sobre o outro.</li>
        <li><b>Camadas digitais</b>: imagens, tipos e ajustes empilhados num programa de edição, cada um alterado sem mexer nos demais.</li>
        <li><b>Gravura</b>: uma cor ou matriz impressa sobre outra.</li>
        <li><b>Pintura</b>: veladuras e aguadas sobre uma base.</li>
      </ul>
      <p>A figura afasta ${M.LAYERS.length} planos e depois os achata. A ordem decide o que aparece: o plano da frente cobre o que está embaixo, e um buraco cortado no plano do meio deixa o plano de trás aparecer. Achatada, a pilha é uma só imagem, mas a ordem continua se lendo como perto e longe.</p>
      <p>A sua Sustained Investigation pode mostrar o processo assim: uma imagem de um trabalho antes e depois de uma camada ser acrescentada é evidência visual de prática e revisão.</p>`,
    cam: { target: [ST.layers, 3.2, 1.6], az: -38, el: 14, dist: 38 }, lit: 'middle', look: {}, scene: 'layers',
    fig: "Três planos, afastados",
  },
  {
    kicker: '1.6', title: "Forma tridimensional", sub: "volume sugerido numa superfície plana",
    body: `
      <p class="lede">Uma <b>forma tridimensional</b> tem três dimensões: altura, largura e profundidade. Uma obra 2-D não pode ter profundidade real, então ela <b>sugere</b> o volume, principalmente com o valor.</p>
      <p>A figura põe um círculo plano (uma forma) ao lado do mesmo círculo modelado com seis valores. O segundo se lê como uma esfera, mas é tão plano quanto o primeiro: arraste a figura para girá-la e veja.</p>
      ${tbl(['part', 'step', "onde ela cai"], [
        ['highlight', M.SPHERE.highlight, "o ponto mais brilhante, voltado para a luz"],
        ['light', M.SPHERE.light, "o lado voltado para a luz"],
        ['halftone', M.SPHERE.halftone, "onde a superfície se afasta"],
        ['core shadow', M.SPHERE['core shadow'], "a faixa mais escura da forma, onde ela se vira para longe"],
        ['reflected light', M.SPHERE['reflected light'], "luz rebatida do chão, na borda da sombra"],
        ['cast shadow', M.SPHERE['cast shadow'], "no chão, longe da luz"],
      ])}
      <p>Os passos estão numa escala de valor de 1 a ${M.STEPS} (página 1.7), escolhida para a figura. Dois deslizes comuns: deixar a luz refletida tão brilhante quanto o lado iluminado (ela pertence à sombra: aqui, o passo ${M.SPHERE['reflected light']}, mais claro que o ${M.SPHERE['core shadow']} da sombra própria, mas muito mais escuro que o ${M.SPHERE.light} da luz) e desenhar um contorno escuro em volta de tudo, o que achata a forma tridimensional de volta numa forma plana.</p>
      <p>À medida que a luz gira, todos os valores se movem com ela: o ponto de luz em direção à luz, a sombra projetada para longe. Uma luz consistente numa obra inteira é evidência visual de habilidade.</p>`,
    cam: { target: [ST.form, 3.2, 0], az: -4, el: 6, dist: 40 }, lit: 'sphere', look: {}, scene: 'form',
    fig: "Um círculo vira uma esfera",
  },
  {
    kicker: '1.7', title: "Valor e contraste de valor", sub: "a escala de valor; o contraste torna as coisas visíveis",
    body: `
      <p class="lede">O <b>valor</b> é o quanto algo é claro ou escuro, do branco ao preto. Toda cor também tem um valor (Capítulo 3), e é por isso que uma fotografia passada para tons de cinza continua legível.</p>
      <p>Uma <b>escala de valor</b> divide o intervalo em passos iguais. A da figura tem ${M.STEPS}: o passo 1 é branco, o passo ${M.STEPS} é preto, o passo ${(M.STEPS + 1) / 2} é o cinza do meio. Fazer uma à mão, com cada passo parecendo igualmente espaçado do seguinte, é um exercício padrão de controle.</p>
      <p>O <b>contraste de valor</b> é a diferença entre valores vizinhos. A figura fixa um quadrado no passo ${M.CONTRAST.fig} e varre o fundo sob ele de 1 a ${M.STEPS}. Em qualquer extremo da escala o quadrado fica mais nítido, com ${M.CONTRAST.fig - 1} passos de contraste; à medida que o fundo se aproxima do passo ${M.CONTRAST.fig}, a borda esmaece, e quando os dois coincidem o quadrado desaparece.</p>
      <ul>
        <li>O <b>alto contraste</b> (valores bem afastados) deixa as bordas nítidas e atrai o olho: o contraste mais forte de uma obra costuma ser o seu ponto focal.</li>
        <li>O <b>baixo contraste</b> (valores próximos) deixa as bordas suaves, silenciosas e atmosféricas, e permite que as formas se fundam.</li>
      </ul>
      <p>Uma conferência rápida para qualquer obra: fotografe-a em tons de cinza. Se as partes importantes não se destacam, os valores estão próximos demais, sejam quais forem as cores.</p>`,
    cam: { target: [ST.value, 3.6, 0], az: -4, el: 6, dist: 42 }, lit: 'ground', look: {}, scene: 'value',
    fig: "Uma figura, um fundo que varre",
  },
  {
    kicker: '1.7', title: "Tom alto, tom baixo, claro-escuro", sub: "a faixa de valores que uma obra usa",
    body: `
      <p class="lede">O <b>tom</b> de uma obra é a parte da escala de valor em que ela vive. O mesmo assunto num tom diferente dá outra sensação.</p>
      <ul>
        <li><b>Tom alto</b>: principalmente valores claros. Na figura, só os passos ${rng('high')}. Parece leve, brilhante, suave ou calmo.</li>
        <li><b>Tom baixo</b>: principalmente valores escuros, aqui os passos ${rng('low')}. Parece sombrio, misterioso ou íntimo.</li>
        <li><b>Claro-escuro</b> (do italiano “claro-escuro”): fortes contrastes de luz e sombra que modelam a forma de modo dramático, aqui a faixa inteira, os passos ${rng('chiaro')}, com a luz caindo do passo ${K('chiaro').tones.light} ao ${K('chiaro').tones['core shadow']} pela forma e um fundo escuro. A sua forma mais extrema, quase só escuridão com algumas áreas iluminadas, é chamada de tenebrismo, associado a Caravaggio.</li>
      </ul>
      <p>A figura mantém o arranjo da esfera e muda só os seus valores; o colchete vermelho marca os passos que cada tom usa.</p>
      <p>Escolher um tom é uma decisão sobre atmosfera e pode fazer parte de uma investigação: um aluno que investiga a memória pode manter uma série em tom alto e desbotado e depois passar ao tom baixo para as memórias mais difíceis de encarar. Escrever essa escolha é evidência de que uma habilidade serve à ideia.</p>`,
    cam: { target: [ST.key, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'bracket', look: {}, scene: 'key',
    fig: "Uma esfera, três tons",
  },
  {
    kicker: '1.8', title: "Textura", sub: "real, simulada e inventada",
    body: `
      <p class="lede">A <b>textura</b> é a qualidade de uma superfície: áspera, lisa, macia, granulada, escorregadia. Na obra 2-D, ela vem em três tipos.</p>
      ${tbl(['kind', "o que é", 'examples'], [
        ['actual', "fisicamente presente: pode ser sentida", "tinta grossa (empasto), colagem, areia na tinta, bordado, papel em relevo"],
        ['simulated', "desenhada ou fotografada para parecer uma superfície real", "veios de madeira desenhados a lápis, um pelo pintado, uma fotografia de ferrugem"],
        ['invented', "um padrão de marcas que não imita nenhuma superfície real", "hachuras, símbolos repetidos, um padrão digital"],
      ])}
      <p>A figura passa a ponta de um dedo pelos três painéis. Sobre a textura real, ela sobe e desce com as saliências; sobre as outras duas, fica nivelada, porque são planas. A textura simulada e a inventada são <b>visuais</b>: vistas, não sentidas.</p>
      <p>No portfólio, os leitores veem apenas uma imagem digital, então a textura real precisa ser fotografada para aparecer: uma luz de ângulo baixo sobre a superfície faz as partes elevadas ganharem relevo, e uma imagem de detalhe pode mostrá-la de perto. A textura também muda o valor: uma área áspera capta pequenas sombras e se lê mais escura que uma lisa do mesmo material.</p>`,
    cam: { target: [ST.texture, 2.6, 0], az: -8, el: 26, dist: 46 }, lit: 'tactual', look: {}, scene: 'texture',
    fig: "Sentida e vista",
  },
  {
    kicker: '1.9', title: "Espaço", sub: "positivo e negativo; raso e profundo; profundidade sugerida",
    body: `
      <p class="lede"><b>Espaço</b> é a área ao redor, entre e dentro das coisas. Na arte 2-D ele tem dois sentidos: o espaço plano da superfície e a ilusão de profundidade.</p>
      <p><b>Espaço positivo e negativo</b> funcionam como forma positiva e negativa (página 1.4): as áreas que as coisas ocupam e as áreas ao redor delas. Um espaço negativo generoso pode isolar e destacar um assunto; um espaço lotado pode parecer agitado ou tenso.</p>
      <p><b>Espaço raso e espaço profundo.</b> No espaço raso, tudo fica perto do plano da imagem, como formas em uma parede; no espaço profundo, a imagem parece se abrir para trás como uma janela. A figura move três formas entre os dois. Plano: um só tamanho, uma só linha de base, um só valor. Profundo: as formas usam quatro pistas de profundidade:</p>
      <ul>
        <li><b>Sobreposição</b>: uma forma que cobre outra parece estar na frente.</li>
        <li><b>Tamanho</b>: a mesma coisa desenhada menor parece mais distante.</li>
        <li><b>Posição</b>: mais alto no plano da imagem (mais perto do horizonte) parece mais distante.</li>
        <li><b>Valor e detalhe</b>: o que está longe é mais claro, tem menos contraste e menos detalhes (perspectiva atmosférica).</li>
      </ul>
      <p>Nenhuma dessas pistas é profundidade real; o espaço é <b>sugerido</b>. A perspectiva linear, a pista mais forte, tem páginas próprias no Capítulo 4.</p>`,
    cam: { target: [ST.space, 3.2, 0], az: -4, el: 6, dist: 38 }, lit: 'snear', look: {}, scene: 'space',
    fig: "Do raso ao profundo",
  },
  {
    kicker: '1.10', title: "Opacidade e transparência", sub: "o que um plano esconde e o que deixa passar",
    body: `
      <p class="lede"><b>Opacidade</b> é quanto um plano esconde o que está atrás dele; <b>transparência</b> é quanto ele deixa passar. É uma só escala vista de dois extremos: 100% opaco não é nada transparente.</p>
      <p>A figura leva um plano vermelho de ${pc(M.OP.max)} de opacidade a ${pc(M.OP.min)} e de volta. Opaco, ele simplesmente cobre o plano azul, e os dois parecem duas formas, uma na frente da outra. Transparente, a sobreposição aparece como uma <b>terceira forma</b>, com valor e cor próprios, e os dois planos parecem atravessar um ao outro.</p>
      <p>As camadas transparentes também se somam. À direita, folhas da mesma película colorida deixam passar ${pc(1 - M.FILM.a)} do que está atrás delas. Uma folha escurece o papel em ${pc(M.cover(1))}; onde duas se sobrepõem, ${pc(M.cover(2))} (e não ${pc(2 * M.FILM.a)}); onde três se sobrepõem, ${pc(M.cover(3))}. Cada folha deixa passar ${pc(1 - M.FILM.a)} do que chega a ela, então a luz que sobra é ${(1 - M.FILM.a).toFixed(1)} × ${(1 - M.FILM.a).toFixed(1)} × … e o escurecimento é 1 menos esse valor.</p>
      <p>Na prática: veladuras de aquarela, papel vegetal e papel de seda, a opacidade das camadas em programas digitais, dupla exposição na fotografia, tinta sobre acetato. Planos transparentes sobrepostos são um jeito de mostrar duas coisas ao mesmo tempo, ou uma coisa através de outra, o que muitas vezes combina com uma ideia sobre memória, identidade ou tempo.</p>`,
    cam: { target: [ST.trans, 3.2, 0], az: -4, el: 6, dist: 42 }, lit: 'frontop', look: {}, scene: 'trans',
    fig: "De opaco a transparente",
  },
  {
    kicker: '1.11', title: "Tempo", sub: "sequência, movimento sugerido, série",
    body: `
      <p class="lede">Uma imagem parada é um só instante, mas a arte 2-D ainda pode mostrar o <b>tempo</b>: mudança, ordem e movimento.</p>
      <ul>
        <li><b>Sequência</b>: quadros separados lidos em ordem, como nas histórias em quadrinhos, nos storyboards e nas sequências de fotos. O tempo passa nos intervalos entre os quadros. Na figura, o olhar lê ${M.FRAMES} quadros da esquerda para a direita, e uma bola sobe e desce ao longo deles. As fotografias de Eadweard Muybridge de um cavalo galopando (${M.MUYBRIDGE}) dividiram um só movimento em uma sequência.</li>
        <li><b>Movimento sugerido</b>: um só quadro sugere movimento, com imagens repetidas e esmaecidas (os ${M.GHOSTS} fantasmas atrás da bola), borrão, linhas de velocidade, diagonais ou uma figura flagrada no meio de um passo. <i>Nu descendo uma escada, n.º 2</i>, de Marcel Duchamp (${M.DUCHAMP}), sobrepõe muitas posições de uma mesma figura.</li>
        <li><b>Série</b>: várias obras feitas para serem vistas juntas, cada uma uma variação, de modo que a mudança entre elas passa a fazer parte do significado. Claude Monet pintou séries de palheiros em luzes e estações diferentes (1890–91).</li>
      </ul>
      <p>O tempo também faz parte do portfólio. Imagens estáticas de vídeo e animação são aceitas, e uma Sustained Investigation é, ela mesma, uma sequência no tempo: ${M.PORTFOLIO.siImages} imagens que mostram como uma indagação se desenvolveu por meio de prática, experimentação e revisão. A ordem em que você as apresenta conta essa história.</p>`,
    cam: { target: [ST.time, 3.0, 0], az: -4, el: 6, dist: 44 }, lit: 'playhead', look: {}, scene: 'time',
    fig: "Uma sequência e um quadro",
  },
];

const tones = s => { const c = M.cycle(s, 'key', M.KEYS.length); return M.KEYS[c.k]; };
export const PLATES = {
  point0: { text: "Um ponto: uma posição no plano da imagem. Em movimento, ele desenha uma linha.", facts: () => [['dimensions', "nenhuma: só uma posição"]] },
  line0: { text: "A linha que o ponto em movimento deixa. Fechada, ela delimita uma forma.", facts: s => [['now', M.introStage(M.U(s, 'intro'))]] },
  shape0: { text: "A forma que a linha fechada delimita, depois preenchida com um valor.", facts: () => [['value', `passo ${M.INTRO.valueStep} de ${M.STEPS}`]] },
  elements: { text: "Os treze elementos das habilidades 2-D do CED: as partes de que uma obra 2-D é feita.", facts: () => [['count', `${M.ELEMENTS.length}`], ['color', "tem capítulo próprio, o Capítulo 3"]] },
  principles: { text: "Os princípios: como os elementos são organizados. Capítulo 2.", facts: () => [['count', `${M.PRINCIPLES.length}`]] },
  now: { text: "Um elemento de cada vez, com o que ele é.", facts: s => { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return [[e.name, e.is]]; } },
  levels: { text: "As quatro palavras da rubrica para o nível de habilidade que a evidência visual mostra, como a terminologia as define.", facts: () => M.LEVELS.map(l => [l.name, l.means]) },
  lone: { text: "Um ponto isolado: sua posição, perto do centro ou perto de uma borda, cria tensão com o formato.", facts: s => { const [x, y] = M.pointAt(M.U(s, 'point')); return [["a partir do centro", `${Math.hypot(x, y).toFixed(1)} units`]]; } },
  row: { text: "Pontos em fileira: nunca se tocam, mas o olhar os une em uma linha sugerida.", facts: s => [['shown', `${M.rowShown(M.U(s, 'point'))} of ${M.ROW_N}`]] },
  stipple: { text: "Pontilhismo: pontos concentrados cuja densidade cria valor. Mais pontos, tom mais escuro.", facts: s => [['dots', `${M.stipShown(M.U(s, 'point'))} of ${M.STIP.n}`], ['density', "subindo da esquerda para a direita"]] },
  actual: { text: "Uma linha real: uma marca contínua, realmente desenhada.", facts: () => [['examples', "lápis, tinta, linha de costura, um traço vetorial"]] },
  implied: { text: "Uma linha sugerida: traços com intervalos. O olhar os fecha e lê uma só linha.", facts: () => [['also', "bordas alinhadas, uma fileira de pontos, um olhar"]] },
  contour: { text: "Uma linha de contorno: a borda de uma forma, seguida devagar e com precisão.", facts: () => [['variants', "contorno cego, contorno cruzado"]] },
  gesture: { text: "Uma linha de gesto: rápida e solta, para movimento, peso e pose.", facts: () => [['speed', "segundos, não minutos"]] },
  stroke: { text: "Um traço cuja espessura acompanha a pressão da caneta.", facts: s => { const x = M.penAt(M.U(s, 'weight')); return [['pressure', pc(M.pressure(x))], ['half-width', M.weightAt(x).toFixed(2)]]; } },
  pressure: { text: "Pressão ao longo do traço (os números da própria figura): leve nas pontas, total no meio.", facts: () => [["variação da meia-largura", `${M.W.min} to ${M.W.max}`]] },
  quality: { text: "Qualidade da linha: o caráter de uma linha, independente do seu trajeto.", facts: () => M.QUALITY.map((q, i) => [q, ["calma, fluida", "tensa, agitada", "hesitante, sugerida"][i]]) },
  dir: { text: "Uma linha girando meia volta, e o que cada direção tende a sugerir.", facts: s => { const a = M.angleAt(M.U(s, 'weight')); return [['angle', `${Math.round(a)}°`], [M.dirOf(a), M.DIR[M.dirOf(a)]]]; } },
  morph: { text: "Uma forma, de um quadrado (geométrica) a um contorno livre (orgânica). Só a borda muda.", facts: s => [['organic', pc(M.organicAt(M.U(s, 'shape')))]] },
  geo: { text: "Formas geométricas: regulares, mensuráveis, construídas.", facts: () => [['shapes', "círculo, triângulo, quadrado"]] },
  org: { text: "Formas orgânicas: irregulares e livres, como os seres vivos.", facts: () => [["lidas como", "naturais, suaves, vivas"]] },
  format: { text: "O formato: as bordas da obra. Dentro delas, tudo é positivo ou negativo.", facts: () => [["tamanho aqui", `${M.FORMAT.w} × ${M.FORMAT.h}`]] },
  positive: { text: "A forma positiva: a figura, aquilo que o olhar toma como assunto.", facts: s => [['now', M.liftAt(M.U(s, 'posneg')) > 0.5 ? "retirada" : "no lugar"]] },
  negative: { text: "A forma negativa: a área ao redor da positiva. Ela divide todas as bordas com a positiva.", facts: () => [["revise", "olhando só para ela: é interessante?"]] },
  back: { text: "O plano de fundo: o chão sobre o qual as outras camadas se apoiam.", facts: () => [['order', "1 de 3, o mais distante"]] },
  middle: { text: "O plano do meio: uma faixa com um furo, por onde o plano de fundo aparece.", facts: () => [['order', "2 de 3"]] },
  front: { text: "O plano da frente: o mais próximo, que cobre o que está embaixo dele.", facts: () => [['order', "3 de 3, o mais próximo"]] },
  flat: { text: "Um círculo: uma forma, um só valor chapado, sem volume.", facts: () => [['values', '1']] },
  sphere: { text: "O mesmo círculo modelado com seis valores: parece uma esfera, embora seja plano.", facts: () => M.PARTS.map(p => [p, `step ${M.SPHERE[p]}`]) },
  light: { text: "A luz: sua direção decide onde cada valor cai.", facts: s => [['from', `${Math.round(M.lightAt(M.U(s, 'form')))}° (90° é bem de cima)`]] },
  legend: { text: "Os seis valores usados para modelar a esfera, na escala de 1 a 9.", facts: () => M.PARTS.map(p => [p, `${M.SPHERE[p]}`]) },
  scale: { text: `Uma escala de valor com ${M.STEPS} passos iguais, do branco ao preto.`, facts: () => [["etapa 1", 'white'], [`step ${(M.STEPS + 1) / 2}`, "cinza médio"], [`step ${M.STEPS}`, 'black']] },
  ground: { text: "O fundo sob a figura, percorrendo a escala.", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  figure: { text: `A figura, fixa no passo ${M.CONTRAST.fig}. Sua visibilidade depende só do contraste com o fundo.`, facts: s => [['contrast', `${Math.abs(Math.round(M.groundAt(M.U(s, 'value'))) - M.CONTRAST.fig)} steps`]] },
  marker: { text: "Onde o fundo está agora na escala de valor.", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  keyground: { text: "O fundo: o valor do plano de fundo, definido pela chave.", facts: s => [['step', `${tones(s).tones.ground}`]] },
  keysphere: { text: "A mesma esfera modelada em cada chave: só os valores mudam.", facts: s => [['key', tones(s).name]] },
  keyscale: { text: "A escala de valor de onde a chave tira seus tons.", facts: () => [['steps', `1 a ${M.STEPS}`]] },
  bracket: { text: "A faixa de passos que esta chave usa.", facts: s => { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return [['key', M.KEYS[k].name], ['steps', `${a}–${b}`]]; } },
  tactual: { text: "Textura real: sulcos em relevo, que existem de fato. A ponta do dedo os sente.", facts: () => [['ridges', `${M.RIDGES}`], ['felt', 'yes']] },
  tsimulated: { text: "Textura simulada: veios de madeira, desenhados. Parece uma superfície, mas é plana.", facts: () => [['felt', "não: só visual"]] },
  tinvented: { text: "Textura inventada: um padrão de marcas que não imita nada real.", facts: () => [['felt', "não: só visual"]] },
  tip: { text: "Uma ponta de dedo passando pelos três painéis: ela só se ergue sobre a textura real.", facts: s => { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return [['over', M.TEXTURE[k].name]]; } },
  spaceplane: { text: "O plano da imagem. A área ao redor das formas é espaço negativo.", facts: () => [["pistas de profundidade", M.CUES.join(', ')]] },
  snear: { text: "A forma próxima: no espaço profundo, a maior, a mais baixa, a mais escura, e sobrepõe a do meio.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  smid: { text: "A forma do meio: coberta pela próxima, por isso parece estar atrás dela.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  sfar: { text: "A forma distante: a menor, a mais alta e a mais clara.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  horizon: { text: "Uma linha do horizonte: formas colocadas mais perto dela parecem mais distantes.", facts: () => [['cue', 'placement']] },
  behind: { text: "O plano de trás: opaco, sempre.", facts: () => [['opacity', '100%']] },
  frontop: { text: "O plano da frente: sua opacidade varia. Opaco, esconde a sobreposição; transparente, a sobreposição vira uma terceira forma.", facts: s => [['opacity', pc(M.opAt(M.U(s, 'trans')))]] },
  film: { text: `Folhas da mesma película colorida. Cada uma deixa passar ${pc(1 - M.FILM.a)} do que está atrás, então as sobreposições escurecem em 1 − ${(1 - M.FILM.a).toFixed(1)}ⁿ.`, facts: () => [1, 2, 3].map(k => [`${k} sheet${k > 1 ? 's' : ''}`, pc(M.cover(k))]) },
  frames: { text: `Uma sequência de ${M.FRAMES} quadros: um instante em cada um, lidos em ordem.`, facts: () => [["o tempo passa", "entre os quadros"]] },
  playhead: { text: "O quadro que está sendo lido agora.", facts: s => [['frame', `${M.cycle(s, 'time', M.FRAMES).k + 1} of ${M.FRAMES}`]] },
  motion: { text: "Movimento sugerido em um só quadro: a bola e onde ela estava há pouco.", facts: () => [['devices', "imagens repetidas, borrão, linhas de velocidade"]] },
  ghosts: { text: "Imagens repetidas e esmaecidas da bola: o olhar as lê como o trajeto dela.", facts: () => [['ghosts', `${M.GHOSTS}`]] },
};
