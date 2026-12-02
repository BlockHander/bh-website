// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, F = M.FEA, P = M.PRINT, L = M.LASER;
const yes = b => (b ? "atende" : "<b>falha</b>");

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Processo de design e prototipagem", sub: "de um briefing a um modelo testado",
    body: `
<p class="lede">Nenhum designer acerta um produto na primeira vez. As ideias são desenhadas, modeladas, testadas com pessoas reais e alteradas, de novo e de novo, até funcionarem.</p>
<p>Este capítulo acompanha um produto do começo ao fim: um suporte de mesa para celular. O seu perfil lateral é uma base, um braço inclinado e um pequeno ressalto; o celular se apoia no braço, com a parte de baixo contra o ressalto.</p>
<p>Primeiro vêm os tipos de <b>protótipo</b> que um designer pode fazer, de um esboço rápido a um modelo funcional e a uma simulação em computador. Depois, o <b>processo de design</b> que os organiza: um briefing, uma especificação, ideias, desenvolvimento, testes e avaliação. Por fim, as habilidades de <b>modelagem</b>: desenhos ortográficos, isométricos e explodidos, e as máquinas de prototipagem rápida (impressoras 3D e cortadoras a laser) que transformam um arquivo CAD em um objeto em horas, pronto para o <b>teste com usuários</b>.</p>`,
    cam: { target: [ST.stand, 2.6, 0], az: 30, el: 18, dist: 52 }, lit: 'stand', look: {}, scene: 'stand',
    fig: "Um suporte para celular",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "Técnicas de prototipagem", sub: "da baixa à alta fidelidade",
    body: `
<p class="lede">Um <b>protótipo</b> é uma versão inicial de um projeto, feita para explorar ou testar uma ideia antes de fazer o produto de verdade. A sua <b>fidelidade</b> é o quanto ele se parece com o produto final, na aparência, na função ou nas duas.</p>
${tbl(['technique', "o que é", "bom para"], [["<b>esboço</b>", "desenho em 2D ou 3D à mão, muitas vezes anotado; miniaturas para explorar muitas ideias", "velocidade: ideias em minutos, compartilhadas com qualquer pessoa"], ["<b>CAD</b>", "desenhos em 2D e modelos sólidos ou de superfície em 3D em um computador", "geometria precisa, alterações fáceis, arquivos para a fabricação"], ["<b>modelo físico</b>", "papelão, espuma, argila, madeira ou uma impressão 3D, muitas vezes em escala", "forma, tamanho e sensação na mão"], ["<b>maquete em tamanho real</b> (mock-up)", "um modelo em tamanho real, muitas vezes de um espaço ou de uma interface, em que as pessoas podem entrar ou que podem usar", "verificar tamanho, alcance e disposição com usuários reais"]])}
<p>Os protótipos de <b>baixa fidelidade</b> (esboços, papelão) são rápidos e baratos, então muitas ideias podem ser tentadas e descartadas, e os usuários os criticam à vontade porque parecem inacabados. Os protótipos de <b>alta fidelidade</b> (uma impressão acabada, um modelo funcional) custam mais tempo e dinheiro, mas testam os detalhes: o ângulo exato, o acabamento, o clique de uma dobradiça. A fidelidade normalmente aumenta à medida que o projeto se desenvolve.</p>`,
    cam: { target: [ST.fidelity, 2.6, 0], az: 0, el: 16, dist: 80 }, lit: 'fidmark', look: {}, scene: 'fidelity',
    fig: "Quatro protótipos, com fidelidade crescente",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "Protótipos de aparência e funcionais", sub: "parece com, funciona como",
    body: `
<p class="lede">Os protótipos costumam responder a uma pergunta de cada vez: <i>como vai ser?</i> ou <i>vai funcionar?</i></p>
<p>Um <b>modelo de aparência</b> (modelo estético) parece com o produto, com cor, acabamento, proporções e marca, mas não funciona. É usado para avaliar a forma, colher reações dos usuários e em marketing e fotografia antes da produção. Um <b>protótipo funcional</b> (protótipo de trabalho) funciona como o produto, muitas vezes com aparência tosca, e é usado para testar mecanismos, resistência, ergonomia e montagem. Um modelo funcional inicial que só mostra que uma ideia pode funcionar é uma <b>prova de conceito</b>.</p>
<p>Só perto do fim do desenvolvimento os dois são combinados em um <b>protótipo de pré-produção</b> que parece e funciona como o produto, feito, sempre que possível, pelos processos reais.</p>
<p>Na figura, um modelo pintado do suporte está ao lado de um protótipo de papelão cujo braço é preso por um pino no pé. Os usuários testam ângulos de 50° a 80° com os seus próprios celulares; a maioria prefere cerca de 60° a 70°, o que vira um requisito na especificação.</p>`,
    cam: { target: [ST.looks, 2.4, 0], az: 18, el: 16, dist: 62 }, lit: 'hinge', look: {}, scene: 'looks',
    fig: "Modelo de aparência e protótipo funcional",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "Protótipos virtuais e MEF", sub: "testando um projeto que ainda não existe",
    body: `
<p class="lede">Um <b>protótipo virtual</b> é um modelo CAD submetido a testes simulados: se as peças se encaixam e se movem sem colidir, como um manequim humano digital alcança os controles, como o ar escoa ao redor e como as peças se dobram e sofrem tensão sob carga.</p>
<p>A <b>análise por elementos finitos</b> (FEA) divide o modelo em uma malha de pequenos <b>elementos</b> e resolve, para cada um, como ele se deforma sob as cargas e os apoios definidos pelo projetista. O resultado é um mapa de tensões e deflexões que mostra onde uma peça vai falhar primeiro, para que se acrescente material ali e se tire onde ele não faz nada.</p>
<p><b>Exemplo.</b> O braço do suporte cortado a laser são duas placas de acrílico de ${F.b / 2} mm (<i>b</i> = ${F.b} mm no total, <i>h</i> = ${F.h} mm de profundidade), com ${r0(F.L)} mm de comprimento, fixas na base. Um toque forte empurra ${F.F} N no topo. A tensão de flexão é maior na raiz:</p>
<div class="eq">${tex(String.raw`\sigma = \frac{M y}{I} = \frac{(${F.F})(${f(F.L, 1)})(${F.h / 2})}{${F.b}\times${F.h}^3/12} = ${f(F.sigma, 1)}\ \text{MPa}`)}</div>
<p>Em relação à resistência à tração do acrílico, de cerca de ${F.uts} MPa, isso dá um coeficiente de segurança de ${f(F.fos, 1)}. A ponta se deflete <i>FL</i><sup>3</sup>/3<i>EI</i> = ${f(F.defl, 2)} mm (<i>E</i> = ${F.E / 1000} GPa). Os elementos da figura são coloridos pela tensão: vermelhos na raiz, esmaecendo até nada na ponta.</p>
<p>Os protótipos virtuais são rápidos e baratos de alterar e testam coisas caras ou perigosas demais para tentar fisicamente. Mas são tão bons quanto os dados do material, as cargas e os apoios que se informam, então os seus resultados são confirmados com testes físicos.</p>`,
    cam: { target: [ST.fea, -0.4, 0], az: 10, el: 14, dist: 40 }, lit: 'mesh', look: {}, scene: 'fea',
    fig: "Uma viga em balanço com malha, sob carga",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "O processo de design", sub: "o diamante duplo",
    body: `
<p class="lede">Os processos de design são desenhados de muitas maneiras, mas a maioria alterna entre o pensamento <b>divergente</b> (abrir-se para muitas possibilidades) e o <b>convergente</b> (estreitar-se até a melhor). O <b>duplo diamante</b> (Design Council do Reino Unido, 2005) desenha isso duas vezes.</p>
${tbl(['stage', 'thinking', "o que acontece"], [["<b>Descobrir</b>", 'divergent', "pesquisar o problema e os usuários: observação, entrevistas, produtos existentes"], ["<b>Definir</b>", 'convergent', "dar sentido às descobertas; escrever o briefing do projeto"], ["<b>Desenvolver</b>", 'divergent', "gerar muitas ideias; esboçá-las, modelá-las e prototipá-las"], ["<b>Entregar</b>", 'convergent', "testar, refinar e escolher; produzir a solução final"]])}
<p>O primeiro diamante garante que a equipe resolva o <i>problema certo</i>; o segundo, que o resolva do <i>jeito certo</i>.</p>
<p>O processo é <b>iterativo</b>, não uma linha de mão única: os testes da última etapa muitas vezes mandam a equipe de volta a desenvolver de novo, ou até a descobrir que o problema não era o que pensava. As etapas pelas quais o designer passa (briefing → especificação → ideias → desenvolvimento → testes → avaliação) ficam dentro dele, e as próximas duas páginas as acompanham.</p>`,
    cam: { target: [ST.diamond, 0, 0], az: 0, el: 4, dist: 60 }, lit: 'ideas', look: {}, scene: 'diamond',
    fig: "O diamante duplo",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "Briefing e especificação", sub: "o que o projeto precisa fazer?",
    body: `
<p class="lede">Um <b>briefing de projeto</b> é um enunciado curto do problema: quem são os usuários, do que precisam, o contexto e as principais restrições. Uma <b>especificação de projeto</b> o transforma em uma lista de requisitos, todos <b>mensuráveis</b>, para que qualquer projeto possa ser testado contra ela.</p>
<p><b>Briefing.</b> Projetar um suporte de mesa que segure um celular em um ângulo de visão confortável para videochamadas, para estudantes que trabalham em casa.</p>
${tbl(['requirement', 'specification', "primeiro projeto", ''], M.SPEC.map(([a, b, c, ok]) => [a, b, c, yes(ok)]))}
<p>“Um ângulo confortável” não pode ser testado; “60° a 70° em relação à mesa” pode. Boas especificações cobrem função, usuários, ergonomia, tamanho, materiais, segurança, custo, meio ambiente e fabricação.</p>
<p><b>Testando o primeiro projeto.</b> Um celular de espessura <i>t</i> apoiado em um braço a θ = ${f(M.ARM.angle, 1)}° precisa de uma folga ao longo da base de <i>t</i>/sen θ, então uma folga de ${M.GAP} mm comporta celulares de até</p>
<div class="eq">${tex(String.raw`t_{\max} = ${M.GAP}\sin ${f(M.ARM.angle, 1)}^\circ = ${f(M.MAXT, 1)}\ \text{mm}`)}</div>
<p>o que reprova no requisito de 12 mm: um celular com capa grossa sobe sobre o ressalto. Mover o ressalto ${M.GAP2 - M.GAP} mm para a frente dá ${M.GAP2} sen ${f(M.ARM.angle, 1)}° = ${f(M.MAXT2, 1)} mm, e o projeto é alterado.</p>`,
    cam: { target: [ST.spec, 2.6, 0], az: 12, el: 12, dist: 50 }, lit: 'testphone', look: {}, scene: 'spec',
    fig: "Testando em relação à especificação",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "Ideias, desenvolvimento e avaliação", sub: "escolhendo entre conceitos",
    body: `
<p class="lede">Com uma especificação escrita, a equipe gera o máximo de ideias que puder, desenvolve as promissoras e escolhe entre elas com base em evidências, e não no gosto.</p>
<p><b>Geração de ideias</b>: brainstorming, esboço de miniaturas, SCAMPER (substituir, combinar, adaptar, modificar, pôr em outro uso, eliminar, inverter), um quadro morfológico de opções para cada função e o estudo de produtos existentes. O <b>desenvolvimento</b> refina as ideias escolhidas com desenhos, modelos e testes mais detalhados, definindo materiais, tamanhos e como será fabricado.</p>
<p>Uma <b>matriz de decisão ponderada</b> compara os conceitos com a especificação. Cada critério recebe um peso pela sua importância; cada conceito, uma nota de 0 a 5; as notas ponderadas são somadas:</p>
${tbl(['concept', ...M.CRIT.map(([c, w]) => `${c} (×${w})`), 'total'], M.CONCEPTS.map(([n, d, sc], j) => [`<b>${n}</b>: ${d}`, ...sc.map(String), `<b>${M.TOTALS[j]}</b>`]))}
<p>O conceito A, por exemplo: ${M.CONCEPTS[0][2].map((s, i) => `${s}×${M.CRIT[i][1]}`).join(' + ')} = ${M.TOTALS[0]} de ${M.MAXTOTAL}. ${M.CONCEPTS[M.BEST][0]} vence, mas por pouco: mudar um peso poderia mudar a resposta, então uma matriz apoia uma decisão, não a toma.</p>
<p>A <b>avaliação</b> julga o projeto final contra cada ponto da especificação, com evidências de testes e de usuários, e diz o que deve ser melhorado a seguir.</p>`,
    cam: { target: [ST.matrix - 0.6, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'winner', look: {}, scene: 'matrix',
    fig: "Uma matriz de decisão ponderada",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Desenho ortográfico e isométrico", sub: "desenhos a partir dos quais se pode fabricar",
    body: `
<p class="lede">Um desenho <b>ortográfico</b> mostra um objeto como um conjunto de vistas planas, cada uma olhando direto para uma face, de modo que todas as dimensões possam ser mostradas em verdadeira grandeza.</p>
<p>Imagine o objeto dentro de uma caixa de vidro. Olhar direto para cada face projeta o seu contorno no vidro: a <b>vista frontal</b> (elevação frontal), a <b>planta</b> (vista superior) e a <b>vista lateral</b> (elevação lateral). A caixa é desdobrada sobre o papel. Na <b>projeção no primeiro diedro</b> (usada em toda a Europa e em grande parte do mundo), o objeto fica entre o observador e cada plano, então a planta vai abaixo da vista frontal e a vista da esquerda vai para a direita (a figura projeta cada vista no plano atrás do objeto); na <b>projeção no terceiro diedro</b> (EUA), o plano fica entre os dois, então a planta vai acima. Um símbolo no desenho indica qual é.</p>
<p>Convenções: arestas ocultas em linhas tracejadas, linhas de centro em linhas traço-ponto, cotas em milímetros, uma legenda com a escala.</p>
<p>Um desenho <b>isométrico</b> é uma única vista pictórica: as arestas verticais continuam verticais e os outros dois eixos são desenhados a 30° da horizontal, com comprimentos verdadeiros nos três. Mostra a forma de relance, mas deforma os círculos em elipses e é mais difícil de cotar. O desenho em <b>perspectiva</b> parece ainda mais natural, com linhas que se encontram em pontos de fuga, mas nenhum comprimento é verdadeiro.</p>`,
    cam: { target: [ST.ortho - 1, -0.5, 0], az: 34, el: 24, dist: 58 }, lit: 'views', look: {}, scene: 'ortho',
    fig: "Vistas projetadas em uma caixa de vidro",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Vistas explodidas", sub: "como as peças se encaixam",
    body: `
<p class="lede">Uma <b>vista explodida</b> desenha um conjunto com as suas peças afastadas ao longo das direções em que se encaixam, para que cada peça e o seu lugar fiquem visíveis ao mesmo tempo.</p>
<p>As peças se movem ao longo de <b>linhas de centro</b> retas (linhas finas traço-ponto) que mostram o caminho de volta ao lugar; cada uma costuma ser numerada com um <b>balão</b> que corresponde a uma <b>lista de peças</b> (lista de materiais) com o nome, a quantidade e o material. As vistas explodidas aparecem em instruções de montagem, manuais de manutenção e em móveis de montagem em kit plano.</p>
<p>A figura explode a versão em kit plano do suporte: duas placas laterais de acrílico de ${M.LASER.sheet} mm cortadas a laser, três travessas de alumínio que entram em furos nelas e quatro pés de borracha.</p>
${tbl(['part', 'quantity', 'material'], [["placa lateral", 2, `${M.LASER.sheet} mm de acrílico`], ['crossbar', 3, "tubo de alumínio"], ['foot', 4, 'rubber']])}
<p>Os programas de CAD fazem vistas explodidas diretamente a partir do modelo da montagem e podem animar a sequência de montagem para as instruções ou conferir se cada peça consegue realmente chegar ao seu lugar.</p>`,
    cam: { target: [ST.explode, 2.4, 0], az: 40, el: 22, dist: 50 }, lit: 'sideL', look: {}, scene: 'explode',
    fig: "Uma vista explodida",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Impressão 3D", sub: "prototipagem rápida adicionando material",
    body: `
<p class="lede">A <b>prototipagem rápida</b> faz um modelo físico direto de um arquivo CAD, em horas, e não nas semanas de ferramental que uma peça de produção exige. A <b>impressão 3D</b> (manufatura aditiva) constrói a peça camada por camada.</p>
<p>O modelo CAD é exportado (por exemplo, como uma malha STL) e <b>fatiado</b> em finas camadas horizontais. Na <b>modelagem por deposição fundida</b> (FDM), a mais comum, um bico derrete um filamento de plástico (PLA, ABS, PETG) e desenha o contorno e o preenchimento de cada camada; a mesa ou o bico sobe então uma camada. A <b>estereolitografia</b> (SLA) cura uma resina líquida com luz para obter detalhes finos; a <b>sinterização seletiva a laser</b> (SLS) funde pó e dispensa suportes.</p>
<p><b>Exemplo.</b> O suporte impresso maciço em PLA, deitado de lado, de modo que a largura de ${M.WIDTH} mm seja a altura de construção:</p>
<div class="eq">${tex(String.raw`\begin{aligned}\text{layers} &= \frac{${M.WIDTH}\ \text{mm}}{${P.layer}\ \text{mm}} = ${P.layers}\\ V &= ${M.AREA}\ \text{mm}^2\times${M.WIDTH}\ \text{mm} = ${M.VOLUME}\ \text{mm}^3\\ t &= \frac{${M.VOLUME}}{${P.flow}\ \text{mm}^3/\text{s}} = ${P.time}\ \text{s} \approx ${f(P.time / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
<p>A sua massa é ${M.VOLUME} mm<sup>3</sup> × ${M.PLA * 1000} g/cm<sup>3</sup> = ${f(M.MASS, 0)} g. Imprimir com um preenchimento esparso, em vez de maciço, reduz o tempo e a massa. Deitado, ele não precisa de suportes, mas as suas camadas então correm transversalmente ao braço, onde as ligações entre camadas são mais fracas: a orientação é um compromisso entre tempo, suportes, acabamento e resistência.</p>
<p>Pontos fortes: formas complexas, sem ferramental, peças únicas baratas. Limites: lenta por peça, linhas de camada visíveis, mais fraca que as peças moldadas.</p>`,
    cam: { target: [ST.print, 1.6, 0], az: 24, el: 64, dist: 40 }, lit: 'nozzle', look: {}, scene: 'print',
    fig: "Imprimindo camada por camada",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Corte a laser", sub: "prototipagem rápida a partir de chapa",
    body: `
<p class="lede">Uma <b>cortadora a laser</b> segue um desenho vetorial 2D (por exemplo, um arquivo DXF ou SVG) com um feixe focalizado que derrete, queima ou vaporiza uma linha estreita em um material em chapa: acrílico, compensado, MDF, papelão, tecido. Ela é <b>subtrativa</b>: a peça é recortada da chapa.</p>
<p>As linhas podem ser <b>cortadas</b> por completo, <b>marcadas</b> ou <b>gravadas</b> com menos potência. As peças planas são unidas em formas 3D com abas e encaixes, juntas de dedos ou dobradiças vivas (um padrão de cortes que deixa a chapa dobrar).</p>
<p>O feixe remove uma faixa estreita, o <b>kerf</b> (largura de corte), aqui de cerca de ${L.kerf} mm. Para peças que precisam encaixar justo, as linhas do desenho são deslocadas pela metade do kerf, ${L.kerf / 2} mm, para que a peça saia no seu tamanho verdadeiro.</p>
<p><b>Exemplo.</b> O contorno de uma placa lateral tem ${f(M.PERIM, 0)} mm de comprimento. A ${L.speed} mm/s em acrílico de ${L.sheet} mm:</p>
<div class="eq">${tex(String.raw`t = \frac{${f(M.PERIM, 1)}\ \text{mm}}{${L.speed}\ \text{mm/s}} = ${f(L.time, 1)}\ \text{s}`)}</div>
<p>Pontos fortes: rápida, precisa e barata para peças planas; as bordas de acrílico saem polidas. Limites: só chapas planas, alguns materiais liberam fumaça tóxica (o PVC nunca deve ser cortado) e metais grossos ou refletivos exigem máquinas industriais.</p>`,
    cam: { target: [ST.laser, 0.8, 0], az: 20, el: 52, dist: 40 }, lit: 'laser', look: {}, scene: 'laser',
    fig: "Cortando uma placa lateral",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Testes com usuários e ensaios", sub: "pessoas reais, tarefas reais",
    body: `
<p class="lede">Um protótipo só é comprovado quando as pessoas a quem se destina o usam. O <b>teste com usuários</b> pede a usuários representativos que façam tarefas definidas com um protótipo enquanto o designer observa e mede.</p>
<p>Medidas típicas: se cada usuário conclui a tarefa (<b>taxa de sucesso</b>), quanto tempo leva, quantos erros comete e quão satisfeito fica (uma escala de avaliação ou uma entrevista depois). Os usuários “pensam em voz alta” durante o teste, para que o designer ouça o porquê. Um <b>teste de campo</b> vai além: os usuários levam o produto ao seu contexto real, por dias ou semanas, e relatam como ele se encaixa nas suas vidas. Os <b>testes de desempenho</b> sem usuários (um teste de queda, um teste de carga) e a <b>avaliação por especialistas</b> verificam o que os usuários não conseguem.</p>
<p><b>Exemplo.</b> Seis usuários (hipotéticos) montam o suporte com um celular em uma capa grossa. Tempos: ${M.TRIAL.map(([n, t]) => `${n} ${t === null ? "desistiu" : `${t} s`}`).join(', ')}. Taxa de sucesso ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%; tempo médio de quem teve sucesso (${M.DONE.map(t => t[1]).join(' + ')})/${M.DONE.length} = ${f(M.MEANT, 1)} s. P6 desistiu porque a capa grossa não descia além do ressalto: a mesma falha que o teste da especificação encontrou, agora confirmada por um usuário.</p>
<p>Testar em pessoas só é ético com consentimento informado, direito de parar, anonimato nos resultados e nenhum risco de dano.</p>`,
    cam: { target: [ST.testing, 4.6, 0], az: 0, el: 6, dist: 56 }, lit: 'times', look: {}, scene: 'testing',
    fig: "Seis usuários testam o suporte",
  },
];

export const PLATES = {
  stand: { text: "O suporte de celular: uma base, um braço inclinado e um ressalto, extrudado com 70 mm de largura.", facts: () => [["ângulo do braço", `${f(M.ARM.angle, 1)}°`], ['height', `${M.HEIGHT} mm`], ['footprint', `${M.SIDE[1][0]} × ${M.WIDTH} mm`]] },
  phone: { text: "Um celular, apoiado no braço com a parte de baixo contra o ressalto.", facts: () => [['size', `${M.PHONE.len} × ${M.PHONE.wide} × ${M.PHONE.t} mm`]] },
  sketch: { text: "Um esboço: o perfil a lápis. A menor fidelidade, e a mais rápida.", facts: () => [['fidelity', 'low']] },
  mockup: { text: "Uma maquete de papelão: dois lados de papelão e três tiras de papelão. O tamanho e a proporção podem ser avaliados com um celular de verdade.", facts: () => [['fidelity', 'low']] },
  foam: { text: "Um modelo de espuma: a forma verdadeira, esculpida, sem detalhes.", facts: () => [['fidelity', 'medium']] },
  printed: { text: "Uma impressão 3D em PLA: a geometria real e quase o material real.", facts: () => [['fidelity', 'high']] },
  fidmark: { text: "O protótipo em foco, de baixa a alta fidelidade.", facts: s => [['now', ['sketch', "maquete de papel-cartão", "modelo de espuma", "impressão 3D"][M.cycle(s, 'fidelity', 4).k]]] },
  appearance: { text: "Um modelo de aparência: pintado e acabado como o produto, com um celular falso. Não funciona.", facts: () => [] },
  functional: { text: "Um protótipo funcional em papelão: tosco, mas o seu braço se move, então o ângulo pode ser testado.", facts: () => [] },
  hinge: { text: "O braço, preso por um pino no pé, para que os usuários possam ajustar qualquer ângulo.", facts: s => [['angle', `${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°`]] },
  fixed: { text: "O apoio fixo: a raiz do braço, modelada como rígida.", facts: () => [] },
  mesh: { text: `O braço dividido em ${F.n} elementos, cada um colorido pela sua tensão de flexão. Deflexão desenhada 12 vezes maior que a real.`, facts: () => [["σ máx.", `${f(F.sigma, 1)} MPa`], ["fator de segurança", f(F.fos, 1)], ["deflexão da ponta", `${f(F.defl, 2)} mm`]] },
  load: { text: "A carga: um toque forte no topo do braço.", facts: () => [['F', `${F.F} N`], ["momento na raiz", `${r0(F.M)} N mm`]] },
  diamonds: { text: "O duplo diamante: descobrir, definir, desenvolver, entregar.", facts: () => [] },
  ideas: { text: "As opções da equipe: muitas enquanto diverge, poucas enquanto converge.", facts: s => { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')); return [['stage', ["Descobrir", "Definir", "Desenvolver", "Entregar"][Math.min(3, Math.floor(x * 4))]]]; } },
  specstand: { text: "O primeiro projeto, conforme especificado.", facts: () => [['angle', `${f(M.ARM.angle, 1)}°`], ['gap', `${M.GAP} mm`]] },
  testphone: { text: "Celulares de 6 mm a 13 mm de espessura são testados um a um. Além do limite da folga, o celular sobe sobre o ressalto.", facts: s => { const t = M.phoneT(M.U(s, 'spec')); return [['thickness', `${f(t, 1)} mm`], ['fits', t <= M.MAXT ? 'yes' : 'no']]; } },
  gap: { text: "A folga ao longo da base, entre o braço e o ressalto.", facts: () => [['gap', `${M.GAP} mm`], ["celular mais grosso", `${f(M.MAXT, 1)} mm`]] },
  ...Object.fromEntries(M.CRIT.map(([c, w], i) => [`crit_${c}`, { text: `${c[0].toUpperCase() + c.slice(1)}, com peso ×${w}: a nota de cada conceito, de 0 a 5, vezes o peso.`, facts: () => M.CONCEPTS.map(([n, , sc]) => [n, `${sc[i]} × ${w} = ${sc[i] * w}`]) }])),
  winner: { text: "O conceito com o maior total ponderado.", facts: () => M.CONCEPTS.map(([n], j) => [n, `${M.TOTALS[j]} / ${M.MAXTOTAL}`]) },
  solid: { text: "O suporte, dentro de uma caixa de vidro imaginária.", facts: () => [] },
  planes: { text: "Três planos da caixa de vidro: frontal, horizontal e lateral.", facts: () => [] },
  views: { text: "Cada vista é o objeto achatado ao longo de uma direção: vista frontal, planta e vista lateral (primeiro diedro).", facts: () => [] },
  sideL: { text: "Uma placa lateral, cortada a laser em acrílico.", facts: () => [['material', `${M.LASER.sheet} mm de acrílico`], ['quantity', '2']] },
  sideR: { text: "A outra placa lateral.", facts: () => [] },
  bars: { text: "Três travessas, empurradas para dentro de furos nas duas placas laterais.", facts: () => [['quantity', '3']] },
  feet: { text: "Pés de borracha sob as placas laterais.", facts: () => [['quantity', '4']] },
  centre: { text: "Linhas de centro: os caminhos que as peças fazem de volta ao lugar.", facts: () => [] },
  printer: { text: "Uma impressora FDM: uma mesa de impressão e um pórtico que carrega o cabeçote.", facts: () => [["altura da camada", `${P.layer} mm`]] },
  part: { text: `O suporte impresso de lado: ${P.layers} camadas, ${M.SHOWN} delas desenhadas.`, facts: s => [['progress', `${r0(100 * M.smooth(0.03, 0.85, M.U(s, 'print')))}%`], ['volume', `${M.VOLUME} mm³`], ["tempo, sólido", `${f(P.time / 3600, 1)} h`]] },
  nozzle: { text: "O bico percorre o contorno de cada camada e depois o preenche.", facts: () => [['flow', `${P.flow} mm³/s`]] },
  sheet: { text: "Uma chapa de acrílico na mesa da cortadora.", facts: () => [['thickness', `${L.sheet} mm`]] },
  cut: { text: "A linha de corte e a placa lateral que sai da chapa.", facts: s => [["cortado até agora", `${r0(M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')))} de ${r0(M.PERIM)} mm`], ['kerf', `${L.kerf} mm`]] },
  laser: { text: "O cabeçote do laser e o seu feixe, focalizado na superfície da chapa.", facts: () => [['speed', `${L.speed} mm/s`], ['time', `${f(L.time, 1)} s`]] },
  users: { text: "Seis usuários de teste (hipotéticos).", facts: () => [] },
  times: { text: "O tempo de cada usuário para montar o suporte. Vermelho: desistiu.", facts: () => [["taxa de sucesso", `${f(M.SUCCESS, 0)}%`], ["tempo médio", `${f(M.MEANT, 1)} s`]] },
};
