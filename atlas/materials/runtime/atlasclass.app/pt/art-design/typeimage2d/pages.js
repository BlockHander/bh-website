// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const neg = v => v < 0 ? `−${-v}` : `${v}`;
const G = k => M.ANAT.find(a => a.key === k);
const LV = k => M.LEVELS.find(l => l.key === k);
const SK = k => M.STAGES.find(s => s.key === k);
const rat = s => { const k = M.strokes(s.ratio, s.stress); return (k.thick / k.thin).toFixed(1); };
const f = j => `f/${M.F_MARK[j]}`, t = k => `${M.T_MARK[k]} s`;
const m1 = x => (x / 1000).toFixed(2);
const DZ = (fl, N) => M.dof(fl, N);
const [w300, h300] = M.printIn(300), [w150, h150] = M.printIn(150);
const loc = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Tipografia e imagem", sub: "formas de letras, diagramação, fotografia, imagens digitais, gravura",
    body: `
      <p class="lede">Um cartaz, uma capa de livro, uma fotografia, uma serigrafia: boa parte do design 2-D é feita de duas coisas, palavras e imagens, e das decisões que as colocam juntas numa superfície plana.</p>
      <p>A figura é um cartaz construído sobre uma grade. O título (vermelho) é a tipografia maior e mais pesada, então o olho do leitor (azul) pousa nele primeiro; salta para a imagem, depois para o subtítulo e então para o texto corrido. Cada parada é uma <b>fixação</b>, cada salto uma <b>sacada</b>. Tamanho, peso e posição decidem a ordem: essa ordem é a <b>hierarquia</b>, uma das habilidades 2-D que a rubrica do AP nomeia.</p>
      <p>Este capítulo trata dos materiais e processos por trás desse tipo de trabalho: como as letras são construídas e medidas, como a tipografia é classificada, dimensionada, espaçada e alinhada, o que a torna legível e de leitura fácil e como ela se encontra com as imagens; como a abertura, a velocidade do obturador e o ISO de uma câmera definem uma exposição e o que define a profundidade de campo; imagens raster e vetoriais, resolução, camadas e máscaras; e gravura e colagem.</p>
      <p>A descrição do curso do College Board lista “graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting, and printmaking” entre as possibilidades de um portfólio 2-D. Para cada imagem que você envia, também nomeia seus materiais (${M.FIELDS.materials} caracteres), processos e ferramentas digitais (${M.FIELDS.digital} caracteres), então conhecer os nomes exatos do que você fez importa.</p>`,
    cam: { target: [ST.poster + 1.4, 8, 0], az: -8, el: 2, dist: 48 }, lit: 'pHead', look: {}, scene: 'poster',
    fig: "Tipografia e imagem em uma grade",
  },
  {
    kicker: '5.1', title: "A anatomia de uma letra", sub: "linha de base, altura-x, altura das maiúsculas, ascendentes, descendentes, contraformas, serifas",
    body: `
      <p class="lede">Uma fonte é desenhada sobre um conjunto de linhas-guia horizontais, e suas letras compartilham partes que têm nome. Designers usam os nomes para comparar fontes, e você pode usá-los para descrever exatamente o que mudou.</p>
      <ul>
        <li><b>Linha de base</b>: a linha sobre a qual as letras se apoiam.</li>
        <li><b>Altura-x</b>: a altura das letras minúsculas sem ascendentes, medida no x.</li>
        <li><b>Altura das maiúsculas</b>: a altura de uma maiúscula de topo reto, como o H.</li>
        <li><b>Ascendente</b>: a parte de b, d, f, h, k, l que sobe acima da altura-x, muitas vezes um pouco além da altura das maiúsculas.</li>
        <li><b>Descendente</b>: a parte de g, j, p, q, y que desce abaixo da linha de base.</li>
        <li><b>Contraforma</b>: o espaço fechado, total ou parcialmente, por uma letra, como dentro do o, do d e do p.</li>
        <li><b>Serifa</b>: um traço curto de acabamento na ponta de um traço principal. Os traços verticais principais são as <b>hastes</b>; a horizontal do H é a sua <b>barra</b>; a parte redonda do d e do p é o <b>bojo</b>.</li>
      </ul>
      <p>As fontes medem tudo em frações do <b>em</b>, a altura do corpo da fonte. Na fonte inventada da figura, com ${loc(M.EM)} unidades por em, a altura das maiúsculas é ${M.MET.cap}, a altura-x ${M.MET.xh}, o ascendente ${M.MET.asc} e o descendente ${neg(M.MET.desc)}. Letras redondas como o o passam um pouco da linha de base e da altura-x (aqui por ${M.MET.over} unidades), um <b>overshoot</b> que impede que pareçam menores que as letras de topo reto.</p>
      <p>O tamanho em pontos de uma fonte mede o em, não uma letra qualquer. Por isso duas fontes no mesmo tamanho podem parecer de tamanhos diferentes: uma fonte com altura-x grande (aqui ${pc(M.XRATIO)} da altura das maiúsculas) parece maior, e continua legível em tamanho menor, do que outra cuja altura-x é metade da altura das maiúsculas.</p>`,
    cam: { target: [ST.anatomy + 0.6, 2.8, 0], az: -4, el: 4, dist: 86 }, lit: 'measure', look: {}, scene: 'anatomy',
    fig: "Letras sobre suas linhas-guia",
  },
  {
    kicker: '5.1', title: "Contraste de traço e eixo", sub: "grosso e fino, e o eixo das letras redondas",
    body: `
      <p class="lede">Olhe de perto para um o. Em muitas fontes, as laterais são grossas e o topo e a base são finos, como se fosse desenhado com uma pena larga. O quanto o traço muda é o <b>contraste</b>; o eixo que passa pelas partes mais finas é o <b>eixo de inclinação</b> (stress).</p>
      <p>O o e o l da figura passam por quatro estágios, com o traço grosso (azul) mantido enquanto o traço fino (vermelho) muda:</p>
      ${tbl(['stage', "grosso : fino", 'stress', 'example'], M.STAGES.map(s => [s.name, `cerca de ${rat(s)} : 1`, s.stress ? `${s.stress}° em relação à vertical` : 'upright', s.eg]))}
      <ul>
        <li><b>Traço uniforme</b>: traços de um só peso, sem contraste. A maioria das fontes sem serifa chega perto disso.</li>
        <li>As fontes <b>old style</b>, inspiradas na caligrafia a pena do Renascimento, têm contraste moderado e eixo <b>oblíquo</b>, inclinado para a esquerda, o ângulo que uma pena larga segurada em diagonal deixa.</li>
        <li>As fontes <b>transicionais</b> do século 18 aumentam o contraste e deixam o eixo quase vertical.</li>
        <li>As fontes <b>modernas</b> ou didones, por volta de 1800, vão ao extremo: traços finos como fios, traços grossos pesados, eixo vertical, serifas finas e retas.</li>
      </ul>
      <p>O contraste afeta o uso. Fontes de alto contraste brilham em tamanhos grandes, mas seus traços finos enfraquecem e se quebram quando pequenos ou na tela; fontes de baixo contraste se sustentam em tamanhos pequenos e à distância. As serifas acompanham os traços finos: tão finas quanto eles numa didone, ausentes numa sem serifa.</p>`,
    cam: { target: [ST.contrast - 0.2, 5.2, 0], az: -6, el: 4, dist: 40 }, lit: 'stress', look: {}, scene: 'contrast',
    fig: "Grosso, fino e o eixo",
  },
  {
    kicker: '5.2', title: "Classificando a tipografia", sub: "com serifa, sem serifa, serifa quadrada, cursiva, display; famílias e pesos",
    body: `
      <p class="lede">As fontes se dividem em poucas classes amplas pelo formato de seus traços. Nomear a classe diz a um leitor, a um cliente ou a um avaliador do AP qual é a voz da fonte antes de alguém ler uma palavra.</p>
      ${tbl(['class', "o que a marca", "por exemplo", "muito usada para"], M.CLASSES.map(c => [c.name, c.text, c.eg, c.use]))}
      <p>A figura mostra um n minúsculo em cada uma. Note como boa parte da diferença está em poucos lugares: as pontas dos traços (serifas com curva de ligação, serifas quadradas, nada), o contraste entre as hastes e o arco, e o ângulo e a ligação de uma cursiva.</p>
      <p>Uma <b>fonte</b> (typeface) é o desenho; uma <b>família</b> reúne suas versões: pesos como ${M.WEIGHTS.map(([n, w]) => `${n.toLowerCase()} (${w})`).join(', ')}, larguras (condensada, expandida) e itálicos. Trabalhar dentro de uma família, ou combinar duas que contrastam claramente (uma com serifa para o texto e uma sem serifa para os títulos, por exemplo), dá à diagramação <b>unidade</b> com <b>variedade</b> suficiente. Duas fontes quase iguais parecem um erro, não uma escolha.</p>
      <p>Um <b>font</b>, a rigor, é um estilo de uma fonte (Garamond Negrito Itálico); hoje as duas palavras costumam ser usadas como sinônimos.</p>`,
    cam: { target: [ST.classes, 3.4, 0], az: -3, el: 6, dist: 78 }, lit: 'pick', look: {}, scene: 'classes',
    fig: "Um n em cinco classes",
  },
  {
    kicker: '5.3', title: "Tamanho, peso e hierarquia", sub: "pontos e paicas; níveis que um leitor consegue ver",
    body: `
      <p class="lede">Um leitor percorre uma página em uma ordem, e quem a define é o designer. As ferramentas mais fortes são tamanho e peso: grande e pesado é lido primeiro, pequeno e leve por último.</p>
      <p>A tipografia é medida em <b>pontos</b>: ${M.PT_IN} por polegada, ${M.PT_PICA} por <b>paica</b> (então 6 paicas fazem uma polegada). O texto corrido impresso costuma ter de 9 a 12 pontos; um título pode ser qualquer tamanho maior.</p>
      <p>A página da figura começa com todos os níveis iguais: ${M.FLAT.pt} pt, peso regular. Nada diz ao leitor por onde começar. Então os níveis se separam:</p>
      ${tbl(['level', 'size', 'weight'], M.LEVELS.map(l => [l.name, `${l.pt} pt`, `${l.wt}${l.wt === 700 ? ' (bold)' : ' (regular)'}`]))}
      <p>O título tem ${LV('head').pt / LV('body').pt} vezes o tamanho do texto corrido, o subtítulo ${LV('sub').pt / LV('body').pt} vezes: degraus grandes o bastante para serem vistos como diferentes de propósito. Degraus muito próximos (12 e 13 pt) parecem um erro. Tamanho, peso, cor, posição e o espaço em volta de um elemento contribuem para sua posição na hierarquia, e podem trabalhar uns contra os outros: uma palavra vermelha pequena numa página cinza pode superar uma cinza grande.</p>
      <p>A <b>hierarquia</b> é uma das habilidades 2-D da rubrica do AP, e não vale só para texto. Qualquer composição tem uma ordem de leitura; num projeto com tipografia, os níveis do texto são o lugar onde você a constrói com mais deliberação.</p>`,
    cam: { target: [ST.hier, 6.2, 0], az: -6, el: 2, dist: 44 }, lit: 'head', look: {}, scene: 'hier',
    fig: "De plano a três níveis",
  },
  {
    kicker: '5.4', title: "Kerning, tracking e entrelinha", sub: "o espaço entre letras, entre palavras, entre linhas",
    body: `
      <p class="lede">A tipografia é tanto o espaço em volta das letras quanto as letras. Três controles o definem, e cada um resolve um problema diferente.</p>
      <ul>
        <li>O <b>kerning</b> ajusta o espaço entre um par específico de letras. Alguns pares, como ${M.KERN.pair}, To e LT, deixam um buraco no espaçamento padrão por causa de seus formatos. Na figura, o V se move ${neg(M.KERN.kern)} unidades (milésimos de em) para dentro do espaço do A, com o corpo sobrepondo o do A.</li>
        <li>O <b>tracking</b> (espaçamento entre letras) acrescenta ou remove o mesmo espaço entre todas as letras de um trecho de texto. A figura aplica tracking à palavra ${M.TRACK.word} de ${neg(M.TRACK.lo)} a +${M.TRACK.hi}. Fontes de destaque grandes costumam ficar melhores com tracking um pouco apertado; versaletes e linhas em caixa-alta em geral pedem tracking positivo.</li>
        <li>A <b>entrelinha</b> (leading, em inglês, nome que vem das tiras de chumbo, lead, colocadas entre as linhas de tipos de metal) é a distância de uma linha de base à seguinte. Escreve-se tamanho/entrelinha: ${M.LEAD.size}/${M.LEAD.steps[1]} é tipo de ${M.LEAD.size} pontos com ${M.LEAD.steps[1]} pontos de linha de base a linha de base. Muitos programas de diagramação usam como padrão ${pc(M.LEAD.auto)} do tamanho. ${M.LEAD.size}/${M.LEAD.steps[0]} é composto sólido; ${M.LEAD.size}/${M.LEAD.steps[2]} é aberto.</li>
      </ul>
      <p>Entrelinha de menos aperta as linhas e os ascendentes e descendentes colidem; demais, e as linhas se afastam em listras. Linhas mais longas pedem mais entrelinha para o olho achar o começo da próxima.</p>
      <p>Cada um desses é uma escolha sobre <b>espaço</b> e <b>ritmo</b>. Em uma resposta escrita, “I tightened the tracking of the title so it reads as one shape” descreve um processo; “I changed the font” não.</p>`,
    cam: { target: [ST.spacing + 0.6, 3.4, 0], az: -4, el: 4, dist: 80 }, lit: 'kernAmt', look: {}, scene: 'spacing',
    fig: "Kerning, tracking, entrelinha",
  },
  {
    kicker: '5.5', title: "Alinhamento e a grade de diagramação", sub: "margens, colunas e calhas; alinhado, centralizado, justificado",
    body: `
      <p class="lede">Uma grade é um conjunto de linhas invisíveis às quais todo elemento da página se encaixa. É por isso que uma revista bem projetada parece ordenada mesmo quando não há duas páginas iguais.</p>
      <p>A página da figura é tamanho carta dos EUA, ${M.PAGE.w} × ${M.PAGE.h} pontos, com margens de ${M.PAGE.margin} pontos e ${M.PAGE.cols} colunas separadas por <b>calhas</b> de ${M.PAGE.gutter} pontos. Cada coluna tem (${M.PAGE.w} − 2 × ${M.PAGE.margin} − ${M.PAGE.cols - 1} × ${M.PAGE.gutter}) ÷ ${M.PAGE.cols} = ${M.COL} pontos de largura. Um elemento pode ocupar qualquer número inteiro de colunas: a imagem ocupa quatro (${M.span(4)} pontos, com as calhas dentro), os blocos de texto duas ou três.</p>
      <p>Como tudo compartilha as mesmas bordas, as partes se relacionam mesmo quando estão longe: a grade dá <b>unidade</b> por meio da <b>repetição</b> e da <b>conexão</b>, e deixa espaço para a <b>variedade</b> no número de colunas que cada elemento ocupa. Quebrar a grade uma vez, de propósito, é um jeito de criar <b>ênfase</b>.</p>
      <p>Dentro de cada bloco o texto é alinhado de uma de quatro maneiras, mostradas em sequência:</p>
      ${tbl(['alignment', "o que faz"], M.ALIGN.map(a => [a.name, a.text]))}`,
    cam: { target: [ST.grid, 8.4, 0], az: -5, el: 2, dist: 54 }, lit: 'gText', look: {}, scene: 'grid',
    fig: "Seis colunas, quatro alinhamentos",
  },
  {
    kicker: '5.6', title: "Legibilidade e leiturabilidade", sub: "distinguir as letras; ler um texto com facilidade",
    body: `
      <p class="lede">As duas palavras costumam ser usadas como uma só, mas nomeiam coisas diferentes, que se resolvem em lugares diferentes.</p>
      <ul>
        <li>A <b>legibilidade</b> (legibility) é a facilidade com que um caractere se distingue de outro. Pertence ao desenho da fonte: uma altura-x generosa, contraformas abertas, formas distintas para os parecidos, como o I maiúsculo, o l minúsculo e o numeral 1, ou rn e m. Uma fonte de destaque pode ser marcante e ainda assim ilegível.</li>
        <li>A <b>leiturabilidade</b> (readability) é a facilidade com que um texto inteiro se lê, linha após linha. Pertence a como a tipografia é composta: tamanho, comprimento da linha, entrelinha, alinhamento e o contraste de valor entre o texto e o fundo.</li>
      </ul>
      <p>A figura reorganiza um parágrafo inventado de ${M.WORDS.length} palavras conforme o comprimento da linha, a <b>medida</b>, vai de ${M.MEASURE.min} a ${M.MEASURE.max} caracteres. Em ${M.MEASURE.min}, ele se quebra em ${M.flow(M.MEASURE.min).length} linhas curtas e o olho salta o tempo todo; em ${M.MEASURE.max}, são ${M.flow(M.MEASURE.max).length} linhas longas, e o olho perde o lugar na volta. <i>The Elements of Typographic Style</i> (1992), de Robert Bringhurst, indica de ${M.MEASURE.lo} a ${M.MEASURE.hi} caracteres como confortável para uma coluna só (azul) e ${M.MEASURE.ideal} como ideal.</p>
      <p>O contraste de valor importa tanto quanto: texto escuro sobre fundo claro se lê com mais facilidade; texto claro sobre escuro (<b>invertido</b>) precisa ser um pouco maior ou mais pesado; texto sobre uma foto movimentada perde a relação de <b>figura/fundo</b> e pode ficar ilegível. Uma fonte legível mal composta pode ser ilegível, e uma menos legível bem composta pode ser lida com facilidade.</p>`,
    cam: { target: [ST.read - 0.2, 4.4, 0], az: -5, el: 2, dist: 50 }, lit: 'mMark', look: {}, scene: 'read',
    fig: "Um parágrafo, muitas medidas",
  },
  {
    kicker: '5.7', title: "Texto e imagem juntos", sub: "legenda, sobreposição, contorno de texto, tipografia como imagem; justaposição",
    body: `
      <p class="lede">Quando palavras e uma imagem dividem uma superfície, cada uma muda o que a outra significa. O designer decide qual conduz, como elas se tocam e se concordam.</p>
      ${tbl(['relationship', "o que acontece"], M.MODES.map(m => [m.name, m.text]))}
      <p>A figura move um título, uma legenda, um bloco de texto e uma fotografia inventada pelas quatro maneiras. Na sobreposição, o texto fica sobre as colinas escuras; um <b>scrim</b>, uma faixa escura translúcida atrás dele, mantém o contraste de valor. No contorno de texto, as linhas encurtam ao lado da imagem, então texto e imagem formam uma só forma. Na última, duas letras ocupam o cartaz e a fotografia encolhe para caber na contraforma do o: a tipografia virou a imagem.</p>
      <p>As palavras também podem <b>ancorar</b> uma imagem, restringindo o que ela pode significar (termo do semiólogo Roland Barthes em “Retórica da imagem”, 1964): uma fotografia de uma rua vazia significa uma coisa com a legenda “Domingo de manhã” e outra com a legenda “Toque de recolher”. Ponha uma palavra contra uma imagem que a contradiz e o sentido nasce do choque: isso é <b>justaposição</b>, uma habilidade 2-D da rubrica do AP.</p>
      <p>Se a imagem ou as palavras não são suas, valem as regras de integridade artística do curso: qualquer fotografia, imagem ou obra preexistente deve ser citada e transformada de forma observável por meio da sua própria prática, experimentação e revisão.</p>`,
    cam: { target: [ST.textimg, 7.6, 0], az: -6, el: 2, dist: 50 }, lit: 'tHead', look: {}, scene: 'textimg',
    fig: "Quatro maneiras de as palavras encontrarem uma imagem",
  },
  {
    kicker: '5.8', title: "Exposição: abertura, velocidade do obturador, ISO", sub: "números f e stops; exposições equivalentes",
    body: `
      <p class="lede">Uma fotografia é luz registrada numa superfície plana. A quantidade de luz que o sensor (ou o filme) recebe é a <b>exposição</b>, e três ajustes a controlam.</p>
      <ul>
        <li><b>Abertura</b>: o orifício da lente. Seu <b>número f</b> <i>N</i> é a distância focal dividida pelo diâmetro do orifício: uma lente de 50 mm em f/2 tem abertura de 25 mm. Um número f maior é uma abertura menor. A luz admitida é proporcional à área da abertura, ou seja, a 1/<i>N</i>².</li>
        <li><b>Velocidade do obturador</b>: por quanto tempo o obturador fica aberto, em segundos. Velocidades rápidas congelam o movimento; as lentas o registram como borrão, um jeito de mostrar o <b>tempo</b> numa imagem parada.</li>
        <li><b>ISO</b>: o quanto o sinal do sensor é amplificado. Dobrar o ISO dobra o brilho para a mesma luz e acrescenta <b>ruído</b>, um granulado.</li>
      </ul>
      <p>Um <b>stop</b> (ou passo) é dobrar ou reduzir à metade a luz. Os números f de passo inteiro crescem por √2 porque isso reduz a área à metade: ${[3, 4, 5, 6, 7, 8].map(f).join(', ')}. As velocidades de obturador de passo inteiro caem pela metade: ${[9, 8, 7, 6, 5].map(t).join(', ')} (os números marcados são arredondados: ${M.T_MARK[7]} representa 1/128).</p>
      <p>Feche a abertura um passo e deixe o obturador aberto um passo a mais, e a luz é a mesma. A figura percorre exposições iguais, com a luz desenhada como um bloco vermelho cuja altura é a área da abertura, o comprimento é o tempo e a profundidade é o ISO, de modo que seu volume nunca muda:</p>
      ${tbl(['aperture', 'shutter', 'ISO'], M.EXPSEQ.map(([j, k, iso]) => [f(j), t(k), iso]))}
      <p>Cada uma é o valor de exposição ${M.EV(...M.EQUIV[0].slice(0, 2))} em ISO 100 (EV = log₂(<i>N</i>²/<i>t</i>); ${f(6)} em ${t(7)} dá ${M.evOf(8, 1 / 125).toFixed(2)} a partir dos números marcados). Qual escolher depende do que mais você quer: obturador rápido para congelar um dançarino, abertura pequena para profundidade, ISO baixo para uma imagem limpa. A regra do “sunny 16”: sob sol forte, f/16 com velocidade de obturador de 1/ISO.</p>`,
    cam: { target: [ST.exposure + 0.4, 4.0, 0], az: -16, el: 12, dist: 70 }, lit: 'prism', look: {}, scene: 'exposure',
    fig: "Exposições iguais",
  },
  {
    kicker: '5.8', title: "Profundidade de campo e distância focal", sub: "o que fica nítido e o quanto a lente enxerga",
    body: `
      <p class="lede">Uma lente focaliza com nitidez a uma distância. Pontos mais perto ou mais longe se espalham em pequenos círculos de desfoque no sensor; enquanto eles permanecem pequenos o bastante, ainda parecem nítidos. A faixa de distâncias que parecem nítidas é a <b>profundidade de campo</b>.</p>
      <p>Três coisas a definem: a abertura (um número f maior dá mais profundidade), a distância focal (uma lente mais longa dá menos) e a distância de focalização (mais perto dá menos). A figura focaliza um assunto (vermelho) a ${M.LENS.s / 1000} m, com postes a ${M.POSTS.map(p => p / 1000).join(', ')} m, e desenha o círculo de desfoque de cada um acima dele. Com um sensor full-frame e um limite de ${M.LENS.c} mm para “nítido”:</p>
      ${tbl(['lens', "nítido de", 'to'], M.DOFSEQ.filter((x, i, a) => a.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i).map(([fl, N]) => { const z = DZ(fl, N); return [`${fl} mm em f/${N}`, `${m1(z.near)} m`, z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]; }))}
      <p>Uma profundidade de campo rasa isola um assunto contra um fundo suave: um jeito de criar <b>ênfase</b> e uma relação clara de <b>figura/fundo</b>. Uma profundidade de campo grande mantém uma cena inteira legível, de perto e de longe.</p>
      <p>A <b>distância focal</b> também define o <b>ângulo de visão</b>. Em um quadro de 36 mm de largura, uma grande-angular de 24 mm vê ${M.aov(24).toFixed(1)}°, uma lente “normal” de 50 mm vê ${M.aov(50).toFixed(1)}° e uma teleobjetiva de 200 mm vê ${M.aov(200).toFixed(1)}°. Lentes longas parecem achatar a distância, empilhando perto e longe; as grande-angulares a exageram e, bem de perto, distorcem um rosto.</p>`,
    cam: { target: [ST.dof + 1.4, 2.8, 0], az: -12, el: 22, dist: 66 }, lit: 'zone', look: {}, scene: 'dof',
    fig: "Profundidade de campo",
  },
  {
    kicker: '5.9', title: "Imagens raster e vetoriais", sub: "pixels contra caminhos; o que acontece quando você as amplia",
    body: `
      <p class="lede">Uma imagem digital é armazenada de uma de duas maneiras, e a diferença decide o que você pode fazer com ela.</p>
      <ul>
        <li>Uma imagem <b>raster</b> (bitmap, ou matricial) é uma grade de <b>pixels</b>, cada um com uma cor. Fotografias, digitalizações e pinturas digitais são raster: JPEG, PNG, TIFF e as camadas de um arquivo do Photoshop. O disco da figura tem ${M.PX.n} × ${M.PX.n} = ${M.PX.n ** 2} pixels.</li>
        <li>Uma imagem <b>vetorial</b> é armazenada como geometria: <b>pontos de ancoragem</b> ligados por linhas retas ou curvas, cada curva moldada por <b>alças</b>, e preenchida ou contornada com cor. Logotipos, ícones, ilustrações e a própria tipografia (as letras de uma fonte são contornos) são vetoriais: SVG, arquivos do Illustrator e fontes.</li>
      </ul>
      <p>Amplie as duas para ${pc(M.ZOOM)}. A imagem raster não tem mais pixels que antes, então cada um cresce e a borda vira degraus. O círculo vetorial é redesenhado a partir dos seus quatro pontos de ancoragem no novo tamanho, tão nítido como sempre. (Quatro curvas cúbicas formam um círculo quase perfeito quando cada alça tem cerca de ${M.BEZ_K.toFixed(3)} do raio.)</p>
      <p>Por isso, uma arte que será impressa em muitos tamanhos, um logotipo ou um letreiramento, é melhor desenhada como vetor; tons contínuos, textura e detalhe fotográfico pedem raster. Muitos trabalhos combinam os dois: tipografia vetorial sobre uma fotografia raster.</p>`,
    cam: { target: [ST.raster, 4.0, 0], az: -4, el: 4, dist: 64 }, lit: 'vectorG', look: {}, scene: 'raster',
    fig: "Raster e vetor, ampliados",
  },
  {
    kicker: '5.9', title: "Resolução", sub: "pixels, pixels por polegada e o tamanho de uma impressão",
    body: `
      <p class="lede">Uma imagem raster tem um número fixo de pixels. O tamanho em que ela imprime depende do quanto você os compacta.</p>
      <p>As <b>dimensões em pixels</b> são a largura e a altura da imagem em pixels: o arquivo da figura tem ${loc(M.IMG.w)} × ${loc(M.IMG.h)}, ${M.MP} megapixels. A <b>resolução</b> para impressão é em <b>pixels por polegada (ppi)</b>, e</p>
      <p style="text-align:center">tamanho de impressão = pixels ÷ ppi.</p>
      ${tbl(['ppi', "tamanho de impressão (polegadas)"], M.PPI.map(p => [p, M.printIn(p).join(' × ')]))}
      <p>O mesmo arquivo gera uma impressão de ${w300} × ${h300} polegadas a 300 ppi, um padrão comum para impressões vistas de perto, ou de ${w150} × ${h150} polegadas a 150 ppi, com cada pixel com o dobro da largura. Reduza o ppi à metade e cada lado dobra, e a área cresce quatro vezes. A grade da figura marca blocos de ${M.CELL} × ${M.CELL} pixels; veja um (vermelho) crescer.</p>
      <p>Mudar só o ppi redimensiona a impressão sem mudar nenhum pixel. A <b>reamostragem</b> (aumento de amostragem) inventa pixels novos a partir dos vizinhos; não acrescenta detalhe, então uma imagem pequena ampliada assim fica borrada. Comece com pixels suficientes: fotografe seu trabalho na maior qualidade possível. A descrição do curso alerta que imagens “out of focus, lacking in contrast and detail, distorted, too light or dark” não ajudam, e aconselha terminar as edições “in the high-resolution file” e depois salvar uma cópia que atenda às especificações de envio.</p>
      <p>(<b>dpi</b>, pontos por polegada, descreve propriamente os pontos de tinta de uma impressora, mas costuma ser usado com o sentido de ppi.)</p>`,
    cam: { target: [ST.res - 0.4, 6.0, 0], az: -5, el: 4, dist: 56 }, lit: 'pxgrid', look: {}, scene: 'res',
    fig: "Um arquivo, quatro tamanhos de impressão",
  },
  {
    kicker: '5.9', title: "Camadas e máscaras", sub: "ordem de empilhamento, opacidade, transparência; ocultar sem apagar",
    body: `
      <p class="lede">Os programas de imagem digital montam uma imagem como uma pilha de <b>camadas</b>, como folhas de filme transparente. O que está em cima cobre o que está embaixo, exceto onde é transparente.</p>
      <p>A figura separa uma imagem de três camadas: um fundo na base, uma camada de foto e uma camada de texto por cima. Cada camada tem uma <b>opacidade</b>, de 100% (sólida) a 0% (invisível), e suas áreas vazias são <b>transparentes</b>, então as camadas de baixo aparecem. <b>Camada</b>, <b>opacidade</b> e <b>transparência</b> são todas habilidades 2-D da rubrica do AP.</p>
      <p>Uma <b>máscara de camada</b> é uma imagem em tons de cinza ligada a uma camada: o <b>branco revela</b> a camada, o <b>preto oculta</b>, e os cinzas revelam em parte (um cinza de 50% mostra a camada com metade da força). Na figura, a borda da máscara desliza e a foto desaparece onde a máscara fica preta, depois volta. A borda é <b>suavizada</b> (feathered), um gradiente suave em vez de um corte.</p>
      <p>O mascaramento é <b>não destrutivo</b>: os pixels ocultos continuam lá, então você pode repintar a máscara e trazê-los de volta. Apagar os elimina. Trabalhar assim facilita a revisão: guarde versões, teste uma ideia em sua própria camada e compare.</p>
      <p>Para cada imagem do seu portfólio há um campo Digital Tools (${M.FIELDS.digital} caracteres): “Photoshop: layer masks to blend two scans; curves adjustment” diz mais a um avaliador do que “edited digitally”. A descrição do curso também afirma que usar ferramentas de IA generativa na obra final enviada pode levar ao cancelamento da nota.</p>`,
    cam: { target: [ST.layers + 1.2, 4.2, 0], az: -34, el: 14, dist: 42 }, lit: 'maskL', look: {}, scene: 'layers',
    fig: "Uma pilha de camadas e uma máscara",
  },
  {
    kicker: '5.10', title: "Gravura, colagem e técnica mista", sub: "relevo, talho-doce, serigrafia; papel cortado e colado",
    body: `
      <p class="lede">A gravura cria uma imagem em uma <b>matriz</b> (um bloco, uma chapa ou uma tela) e a transfere para o papel, de modo que a mesma imagem pode ser tirada muitas vezes como uma <b>edição</b>. Os processos diferem em onde fica a tinta.</p>
      ${tbl(['process', "por exemplo", "onde está a tinta"], M.PROC.map(p => [p.name, p.ex, p.ink]))}
      <ul>
        <li><b>Relevo</b>: você corta o que deve ficar branco; um rolo (brayer) entinta a superfície elevada que sobra.</li>
        <li><b>Talho-doce</b> (intaglio): linhas são cortadas numa chapa de metal à mão (buril, ponta-seca) ou corroídas por ácido (água-forte). A tinta é empurrada para dentro delas, a superfície é limpa e uma prensa força papel úmido para dentro das linhas.</li>
        <li><b>Serigrafia</b>: um estêncil sobre uma tela fina de malha bloqueia a tinta; um rodo a empurra pelas áreas abertas. Cada cor costuma ter sua própria tela, impressa em registro.</li>
      </ul>
      <p>A figura executa os três ao mesmo tempo. Veja as impressões abaixo: as de relevo e de talho-doce são <b>imagens espelhadas</b> da matriz, porque o papel é posto de face para baixo sobre ela e virado, então as letras precisam ser cortadas ao contrário. Uma serigrafia não é invertida: o papel fica sob a tela, de face para cima. (A litografia, uma quarta família, imprime a partir de uma pedra ou chapa plana usando o modo como a gordura e a água se repelem.)</p>
      <p>A <b>colagem</b> cola materiais cortados ou rasgados (papéis, fotografias, tecido) sobre um fundo; Georges Braque e Pablo Picasso fizeram os primeiros <i>papiers collés</i> em 1912. A <b>técnica mista</b> combina processos em uma só obra: uma serigrafia sobre a qual se desenhou, uma colagem pintada por cima. A colagem se apoia em <b>camada</b>, <b>opacidade</b> e <b>justaposição</b>; e as imagens encontradas nela devem ser citadas e transformadas como qualquer obra preexistente.</p>`,
    cam: { target: [ST.print, 0.8, 0], az: -3, el: 20, dist: 82 }, lit: 'prints', look: {}, scene: 'print',
    fig: "Onde fica a tinta",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const anat = s => M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k];
const stage = s => M.contrastAt(M.U(s, 'contrast'));
const cls = s => M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k];
const lvl = (s, k) => M.levelNow(LV(k), M.hierAt(M.U(s, 'hier')));
const sp = s => { const u = M.U(s, 'spacing'); return { kern: Math.round(M.kernAt(u)), track: Math.round(M.trackAt(u)), lead: +M.leadAt(u).toFixed(1) }; };
const algn = s => { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return M.ALIGN[st.t < 0.5 ? st.k : st.next]; };
const meas = s => M.measureAt(M.U(s, 'read'));
const mode = s => { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7); return M.MODES[st.t < 0.5 ? st.k : st.next]; };
const ex = s => M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k];
const dq = s => M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k];
const ppi = s => M.PPI[M.resAt(M.U(s, 'res')).k];
const shown = s => { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return a / M.STRIPS; };
const letterP = (ch, text) => ({ text, facts: s => [["nomeando agora", anat(s).name.toLowerCase()]] });
export const PLATES = {
  pGrid: { text: "A grade do cartaz: seis colunas dentro das margens. Cada elemento começa e termina na borda de uma coluna.", facts: () => [['columns', '6']] },
  pImage: { text: "A imagem: uma fotografia inventada (céu, sol, colinas) que ocupa toda a largura.", facts: () => [['rank', "segundo, depois do título"]] },
  pHead: { text: "O título: a tipografia maior e mais pesada, na única cor forte, para ser lido primeiro.", facts: () => [['rank', 'first']] },
  pBody: { text: "O subtítulo e o texto corrido: os níveis inferiores da hierarquia, lidos por último.", facts: () => [['rank', "terceiro e quarto"]] },
  eye: { text: "Onde o olho do leitor pousa (uma fixação) antes de saltar (uma sacada) para a próxima coisa.", facts: s => [['path', "título → imagem → subtítulo → texto corrido"], ['stop', `${M.stepper(M.U(s, 'poster'), 5, 0.55).k + 1} de 5`]] },
  H: letterP('H', "Um H maiúsculo: duas hastes até a altura das maiúsculas, uma barra, quatro serifas com curva de ligação."),
  o: letterP('o', "Um o minúsculo: um bojo em volta de uma contraforma. Passa um pouco da linha de base e da altura-x para parecer tão alto quanto as letras de topo reto."),
  d: letterP('d', "Um d minúsculo: um bojo e uma haste cujo ascendente sobe acima da altura-x."),
  p: letterP('p', "Um p minúsculo: um bojo e uma haste cujo descendente desce abaixo da linha de base."),
  guides: { text: "As linhas-guia sobre as quais uma fonte é desenhada, em milésimos de em.", facts: () => M.GUIDES.map(g => [g.name, neg(g.y)]) },
  measure: { text: "A parte nomeada, medida a partir da linha de base ou iluminada onde está.", facts: s => [['part', anat(s).name], ["o que é", anat(s).text]] },
  oC: { text: "O o: laterais grossas, topo e base mais finos. O quanto mais finos é o contraste.", facts: s => { const c = stage(s), k = M.strokes(c.ratio, c.stress); return [["grosso : fino", `${(k.thick / k.thin).toFixed(1)} : 1`], ['stage', M.STAGES[c.k].name]]; } },
  stemC: { text: "Um l: uma haste, com serifas tão finas quanto os traços finos do o (nenhuma numa sem serifa de traço uniforme).", facts: s => [['serifs', stage(s).serif > 0.5 ? 'yes' : 'none']] },
  stress: { text: "O eixo de inclinação: a linha que passa pelas partes mais finas do o. Inclinado nas fontes old style, vertical nas modernas.", facts: s => [['stress', `${Math.round(stage(s).stress)}° em relação à vertical`]] },
  serif: { text: "Um n com serifa: serifas com curva de ligação (elas se abrem na haste) e contraste moderado.", facts: () => [['examples', M.CLASSES[0].eg]] },
  sans: { text: "Um n sem serifa: sem serifas, traços de peso quase igual.", facts: () => [['examples', M.CLASSES[1].eg]] },
  slab: { text: "Um n de serifa quadrada: serifas quadradas quase tão pesadas quanto as hastes.", facts: () => [['examples', M.CLASSES[2].eg]] },
  script: { text: "Um n cursivo: um traço inclinado e ligado, como se fosse escrito à mão.", facts: () => [['examples', M.CLASSES[3].eg]] },
  display: { text: "Um n display: uma fonte muito gorda, hastes enormes contra finos e serifas como fios. Feita para ser vista em tamanho grande.", facts: () => [['examples', M.CLASSES[4].eg]] },
  pick: { text: "A classe descrita.", facts: s => [['class', cls(s).name], ["usada para", cls(s).use]] },
  page: { text: "Uma página tamanho carta dos EUA, 8½ × 11 polegadas, com texto inventado representado por barras.", facts: () => [['inch', `${M.PT_IN} points`], ['pica', `${M.PT_PICA} points`]] },
  head: { text: "O título: o primeiro da hierarquia.", facts: s => [['size', `${Math.round(lvl(s, 'head').pt)} pt`], ['weight', `${Math.round(lvl(s, 'head').wt)}`]] },
  sub: { text: "O subtítulo: o segundo.", facts: s => [['size', `${Math.round(lvl(s, 'sub').pt)} pt`]] },
  body: { text: "O texto corrido: o nível de leitura, composto em tamanho confortável.", facts: () => [['size', `${LV('body').pt} pt`]] },
  cap: { text: "A legenda: o menor nível.", facts: s => [['size', `${Math.round(lvl(s, 'cap').pt)} pt`]] },
  kernRow: { text: `O par ${M.KERN.pair}: seus traços inclinados deixam uma cunha de espaço no espaçamento padrão.`, facts: s => [["kerning agora", `${neg(sp(s).kern)} / 1,000 em`]] },
  sorts: { text: "O corpo de cada letra: sua largura mais o espaço embutido de cada lado (suas sidebearings). O kerning permite que os corpos se sobreponham.", facts: () => [['em', `${loc(M.EM)} units`]] },
  kernAmt: { text: "O kern: espaço removido apenas entre um par.", facts: () => [["este par", `${neg(M.KERN.kern)} units`]] },
  trackRow: { text: `A palavra ${M.TRACK.word}, com tracking: o mesmo espaço acrescentado depois de cada letra.`, facts: s => [["tracking agora", `${neg(sp(s).track)}`]] },
  trackGap: { text: "O tracking: espaço igual entre todos os pares.", facts: () => [["extensão mostrada", `${neg(M.TRACK.lo)} a +${M.TRACK.hi}`]] },
  leadRow: { text: `Quatro linhas de tipo de ${M.LEAD.size} pontos.`, facts: s => [['set', `${M.LEAD.size}/${sp(s).lead}`]] },
  leadDim: { text: "A entrelinha: de linha de base a linha de base, em pontos.", facts: s => [['now', `${sp(s).lead} pt`], ['auto', `${pc(M.LEAD.auto)} do tamanho`]] },
  gPage: { text: `Uma página tamanho carta dos EUA, ${M.PAGE.w} × ${M.PAGE.h} pontos, dentro de margens de ${M.PAGE.margin} pontos.`, facts: () => [["área útil", `${M.PAGE.w - 2 * M.PAGE.margin} × ${M.PAGE.h - 2 * M.PAGE.margin} pt`]] },
  cols: { text: "As colunas (azul) e as calhas entre elas.", facts: () => [['column', `${M.COL} pt`], ['gutter', `${M.PAGE.gutter} pt`], ["4 colunas", `${M.span(4)} pt`]] },
  gImage: { text: "Uma imagem que ocupa quatro colunas: suas bordas se alinham com o texto ao lado e abaixo dela.", facts: () => [['width', `${M.span(4)} pt`]] },
  gHead: { text: "O título atravessando as seis colunas.", facts: () => [['width', `${M.span(6)} pt`]] },
  gText: { text: "Blocos de texto em duas e três colunas, alinhados em sequência.", facts: s => [['alignment', algn(s).name]] },
  rText: { text: `Um parágrafo inventado de ${M.WORDS.length} palavras, reorganizado conforme a medida.`, facts: s => [['lines', `${M.flow(meas(s)).length}`]] },
  ruler: { text: `Caracteres por linha. Azul: de ${M.MEASURE.lo} a ${M.MEASURE.hi}, confortável para uma coluna; ${M.MEASURE.ideal} ideal (Bringhurst, 1992).`, facts: () => [['comfortable', `${M.MEASURE.lo}–${M.MEASURE.hi}`]] },
  mMark: { text: "A medida: o comprimento da linha.", facts: s => [['now', `${meas(s)} characters`], ['comfortable?', M.inBand(meas(s)) ? 'yes' : 'no']] },
  tFrame: { text: "Um cartaz de 12 por 16 unidades: uma imagem e três tipos de texto, dispostos de quatro maneiras.", facts: s => [['now', mode(s).name]] },
  tImage: { text: "Uma fotografia inventada: céu, sol, duas colinas (a mais próxima escura).", facts: s => [['now', mode(s).name]] },
  tHead: { text: "O título, três palavras.", facts: s => [['relationship', mode(s).name], ["o que acontece", mode(s).text]] },
  tCaption: { text: "Uma legenda: duas linhas curtas ligadas à imagem.", facts: () => [['job', "ancora o significado"]] },
  tBody: { text: "Texto corrido: no contorno de texto, ele contorna a imagem.", facts: s => [['now', mode(s).name]] },
  scrim: { text: "Um scrim: uma faixa escura translúcida que mantém o texto legível sobre uma imagem movimentada.", facts: () => [['restores', "contraste de valor, figura/fundo"]] },
  tGlyphs: { text: "Tipografia como imagem: H e o grandes o bastante para serem a principal forma visual; a fotografia fica na contraforma do o.", facts: () => [['dominant', "as formas das letras"]] },
  aperture: { text: "A abertura: um orifício vermelho cujo diâmetro é a distância focal ÷ o número f.", facts: s => [['f-number', f(ex(s)[0])], ['area', "é proporcional a 1/N²"]] },
  prism: { text: "A luz recebida, desenhada como um bloco: a altura é a área da abertura, o comprimento é o tempo do obturador, a profundidade é o ISO.", facts: s => [['settings', `${f(ex(s)[0])}, ${t(ex(s)[1])}, ISO ${ex(s)[2]}`], ['exposure', `EV ${M.EV(ex(s)[0], ex(s)[1]) - Math.log2(ex(s)[2] / 100)} em ISO 100`]] },
  tile: { text: "Um trecho da fotografia: o mesmo brilho em cada ajuste mostrado.", facts: () => [['exposure', 'unchanged']] },
  noise: { text: "Ruído: granulado aleatório que cresce conforme o sinal é amplificado.", facts: s => [['ISO', `${ex(s)[2]}`]] },
  lensD: { text: "Uma câmera com sensor full-frame (36 × 24 mm), focada a 3 m.", facts: s => [['lens', `${dq(s)[0]} mm em f/${dq(s)[1]}`]] },
  ground: { text: "O chão, marcado em metros a partir da câmera.", facts: () => [['axis', `0 a ${M.DEPTH / 1000} m`]] },
  postsD: { text: "Postes a 1.5, 6 e 10 m, na frente e atrás do assunto.", facts: s => { const [fl, N] = dq(s); return M.POSTS.filter(p => p !== M.LENS.s).map(p => [`${p / 1000} m`, M.blur(fl, N, p) <= M.LENS.c ? "parece nítido" : 'blurred']); } },
  subject: { text: "O assunto, onde a lente está focada: seu círculo de desfoque é um ponto.", facts: () => [['distance', `${M.LENS.s / 1000} m`]] },
  zone: { text: `Profundidade de campo: as distâncias cujos círculos de desfoque ficam abaixo de ${M.LENS.c} mm.`, facts: s => { const [fl, N] = dq(s), z = DZ(fl, N); return [['near', `${m1(z.near)} m`], ['far', z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]]; } },
  discs: { text: "Círculos de desfoque: o quanto um ponto a cada distância se espalha no sensor (desenhado ampliado).", facts: s => { const [fl, N] = dq(s); return M.POSTS.map(p => [`${p / 1000} m`, `${M.blur(fl, N, p).toFixed(3)} mm`]); } },
  fan: { text: "O ângulo de visão ao longo da largura de 36 mm do quadro.", facts: s => [['lens', `${dq(s)[0]} mm`], ['angle', `${M.aov(dq(s)[0]).toFixed(1)}°`]] },
  rasterG: { text: `Um disco raster: ${M.PX.n} × ${M.PX.n} pixels, cada um de uma cor. Ampliados, os pixels só ficam maiores.`, facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['pixels', `${M.PX.n ** 2}`]] },
  vectorG: { text: "Um disco vetorial: um caminho fechado, preenchido. Ampliado, é redesenhado no novo tamanho.", facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['edge', "ainda suave"]] },
  anchors: { text: "Quatro pontos de ancoragem, cada um com duas alças que definem a direção da curva que passa por ele.", facts: () => [["comprimento da alça", `${M.BEZ_K.toFixed(3)} × raio`]] },
  printR: { text: `A impressão de um arquivo de ${loc(M.IMG.w)} × ${loc(M.IMG.h)} pixels (imagem inventada).`, facts: s => [['ppi', `${ppi(s)}`], ['print', `${M.printIn(ppi(s)).join(' × ')} in`]] },
  pxgrid: { text: `A grade de pixels, um quadrado a cada ${M.CELL} × ${M.CELL} pixels. Vermelho: um bloco, crescendo conforme o ppi cai.`, facts: s => [["um bloco", `${(M.CELL / ppi(s)).toFixed(2)} pol de largura`]] },
  ruler2: { text: "Uma régua em polegadas, no tamanho real da impressão.", facts: () => [['marks', "a cada 5 pol"]] },
  typeL: { text: "A camada de texto, por cima: o título, com espaço transparente em volta.", facts: () => [['opacity', '100%']] },
  photoL: { text: "A camada de foto, vista através da máscara.", facts: s => [['revealed', pc(shown(s))]] },
  bgL: { text: "A camada de fundo, na base da pilha.", facts: () => [['opacity', '100%']] },
  maskL: { text: "A máscara de camada: o branco revela a foto, o preto a oculta, o cinza em parte. Os pixels ocultos são mantidos, não apagados.", facts: s => [["foto revelada", pc(shown(s))]] },
  prints: { text: "As três impressões. Relevo e talho-doce são imagens espelhadas da matriz; a serigrafia é lida no mesmo sentido que seu estêncil.", facts: () => [['mirrored', "relevo, talho-doce"], ["não espelhada", "serigrafia"]] },
  relief: { text: "Um bloco de relevo: a superfície elevada recebe a tinta; as áreas cortadas imprimem como o branco do papel.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  intaglio: { text: "Uma chapa de talho-doce: a tinta fica nos sulcos gravados; a superfície limpa imprime branco.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  screen: { text: "Uma tela: um estêncil (azul) sobre a malha em um quadro; o rodo empurra a tinta pela malha aberta até o papel embaixo.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  collage: { text: "Colagem: papéis cortados, um papel de seda translúcido, colados sobrepostos sobre um fundo.", facts: () => [["construída a partir de", "camada, opacidade, justaposição"]] },
};
