// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.STAT, P = M.POP, R = M.RAMP, B = M.BODYMM;
const th = p => `${p}<sup>º</sup>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Design para as pessoas", sub: "ergonomia, pesquisa e design inclusivo",
    body: `
<p class="lede">Todo produto é usado por um corpo e uma mente. Projete uma porta, uma cadeira ou uma chaleira para a pessoa “média” e ela não servirá bem a quase ninguém: as pessoas vêm em uma variedade de tamanhos, forças, habilidades e gostos.</p>
<p>A figura alinha sete homens de uma população hipotética, do percentil ${th(1)} ao percentil ${th(99)} de estatura: ${r0(M.pct(1, S))} mm a ${r0(M.pct(99, S))} mm. As linhas vermelhas marcam os percentis ${th(5)} e ${th(95)}, a faixa para a qual a maioria dos projetos é feita.</p>
<p>A <b>ergonomia</b> (ou fatores humanos) é o estudo de como as pessoas interagem com produtos, sistemas e ambientes, e o projeto deles para se adequarem às pessoas. Ela se baseia em três tipos de dados: <b>antropométricos</b> (tamanho do corpo), <b>fisiológicos</b> (como o corpo funciona: força, fadiga, conforto) e <b>psicológicos</b> (como as pessoas percebem, pensam e sentem).</p>
<p>Este capítulo trata da ergonomia, depois de como os designers descobrem o que os usuários precisam (entrevistas, observação, questionários, personas e mapas de empatia), do processo de design centrado no usuário, do design inclusivo e, no HL, do que faz de um produto um prazer, e não apenas algo utilizável.</p>`,
    cam: { target: [ST.crowd, 3.3, 0], az: 0, el: 6, dist: 44 }, lit: 'range', look: {}, scene: 'crowd',
    fig: "As pessoas têm uma variedade de tamanhos",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Antropometria", sub: "dados estáticos e dinâmicos",
    body: `
<p class="lede">A <b>antropometria</b> é a medição do tamanho e das proporções do corpo humano, para que os produtos possam ser dimensionados para as pessoas que os usarão.</p>
<p>Os <b>dados estáticos (estruturais)</b> são medidos em um corpo parado em uma postura padrão: estatura, altura do olho, altura do ombro, altura do cotovelo, altura sentado, altura poplítea (do chão até a parte de baixo da coxa, atrás do joelho), comprimento da mão, perímetro da cabeça. Os <b>dados dinâmicos (funcionais)</b> são medidos enquanto o corpo se move ou trabalha: alcance, preensão, amplitude de movimento de uma articulação, espaço necessário para se ajoelhar ou virar.</p>
${tbl(['dimension', 'kind', "homem do percentil 50 (mm)"], [['stature', 'static', r0(B.stature)], ["altura do olho", 'static', r0(B.eye)], ["altura do ombro", 'static', r0(B.shoulder)], ["altura do cotovelo", 'static', r0(B.elbow)], ["alcance vertical da pegada", 'dynamic', r0(B.reachUp)]])}
<p>Os valores são calculados a partir das proporções típicas do corpo (altura do olho cerca de 0.936 da estatura, ombro 0.818), então são estimativas: as pesquisas reais medem cada dimensão diretamente. O arco vermelho na figura é um <b>envelope de alcance</b>: onde a mão pode chegar com o braço esticado. Acima da cabeça, a mão alcança a altura do ombro mais o comprimento do braço, ${r0(B.shoulder)} + ${r0(B.arm)} = ${r0(B.reachUp)} mm.</p>
<p>Os <b>dados primários</b> são medidos pelo designer em usuários reais; os <b>dados secundários</b> vêm de tabelas publicadas. Seja como for, os dados precisam corresponder à <b>população de usuários</b>: idade, sexo, nacionalidade e até a década importam (as pessoas ficaram mais altas ao longo do último século), e roupas, sapatos e postura acrescentam folgas.</p>`,
    cam: { target: [ST.measure + 0.6, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'reach', look: {}, scene: 'measure',
    fig: "Dados estáticos e dinâmicos",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Percentis", sub: "onde um valor se situa em sua população",
    body: `
<p class="lede">A maioria das dimensões do corpo é aproximadamente de <b>distribuição normal</b>: muitas pessoas perto da média, cada vez menos em direção aos extremos, em uma curva simétrica em forma de sino.</p>
<p>O <b>percentil <i>p</i></b> é o valor abaixo do qual está <i>p</i>% da população. O percentil ${th(50)} é a mediana, que, em uma distribuição normal, é a média. Qualquer percentil decorre da média μ e do desvio padrão σ:</p>
<div class="eq">${tex(String.raw`x_p = \mu + z\,\sigma`)}</div>
<p>em que <i>z</i> é lido em tabelas da normal: <i>z</i> = −${f(M.Z95, 3)} para o percentil ${th(5)} e +${f(M.Z95, 3)} para o ${th(95)}, então a faixa do ${th(5)} ao ${th(95)} cobre os 90% do meio das pessoas.</p>
<p><b>Exemplo.</b> Estatura de uma população hipotética de homens adultos: μ = ${S.mu} mm, σ = ${S.sd} mm.</p>
<div class="eq">${tex(String.raw`\begin{aligned}x_{5} &= ${S.mu} - ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P5, 0)}\ \text{mm}\\ x_{95} &= ${S.mu} + ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P95, 0)}\ \text{mm}\end{aligned}`)}</div>
<p>No sentido inverso: uma porta de ${M.DOOR} mm de altura deixa passar homens até <i>z</i> = (${M.DOOR} − ${S.mu})/${S.sd} = ${f(M.DOOR_Z, 2)}, o percentil ${f(M.DOOR_RANK, 1)}, antes de qualquer folga para sapatos, chapéus ou o balanço de um passo.</p>
<p>Os percentis não se somam: um homem no percentil ${th(95)} de estatura não está no ${th(95)} em todas as dimensões, então um projeto é conferido dimensão por dimensão, nunca construído a partir de uma “pessoa do percentil ${th(95)}”.</p>`,
    cam: { target: [ST.curve - 1.6, 1, 0], az: 0, el: 4, dist: 50 }, lit: 'band', look: {}, scene: 'curve',
    fig: "Uma curva normal de estatura",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Projetando para uma faixa de pessoas", sub: "folga, alcance e ajustabilidade",
    body: `
<p class="lede">O percentil que um designer escolhe depende do que dá errado nos extremos.</p>
${tbl(["o projeto deve…", "projetar para", 'examples'], [["dar <b>folga</b>", `o grande: ${th(95)} (ou ${th(99)} onde a segurança importa)`, "portas, comprimento de camas, escotilhas de emergência, espaços de rastejar"], ["ficar ao <b>alcance</b>", `o pequeno: ${th(5)} (ou ${th(1)})`, "altura de prateleiras, comandos, paradas de emergência"], ["<b>servir a todos</b>", `ajustar do ${th(5)} ao ${th(95)}`, "cadeiras de escritório, bancos de carro, selins de bicicleta, escrivaninhas"]])}
<p>Um produto que precisa servir a uma população mista de homens e mulheres toma o seu percentil ${th(5)} do grupo menor e o seu ${th(95)} do maior, então a faixa é mais larga que a de qualquer um dos dois sozinhos.</p>
<p><b>Exemplo.</b> Uma cadeira de escritório para adultos cuja altura poplítea (hipotética) tem μ = ${P.mu} mm, σ = ${P.sd} mm. O assento não deve ser mais alto que a altura poplítea, mais uma folga de ${M.SHOE} mm para o sapato:</p>
<div class="eq">${tex(String.raw`\begin{aligned}\text{lowest} &= ${P.mu} - ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_LO, 0)}\ \text{mm}\\ \text{highest} &= ${P.mu} + ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_HI, 0)}\ \text{mm}\end{aligned}`)}</div>
<p>A coluna a gás precisa de cerca de ${f(M.SEAT_RANGE, 0)} mm de curso. Um assento fixo de ${M.FIXED} mm de altura deixaria os ${f(M.FIXED_SHORT, 0)}% de usuários com altura poplítea abaixo de ${M.FIXED - M.SHOE} mm com os pés fora do chão e com a borda da frente do assento pressionando as coxas.</p>`,
    cam: { target: [ST.seat - 0.4, 3.3, 0], az: 12, el: 8, dist: 36 }, lit: 'seatpan', look: {}, scene: 'seat',
    fig: "Um assento que serve do percentil 5 ao percentil 95",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Fatores fisiológicos", sub: "conforto, fadiga e postura",
    body: `
<p class="lede">Os <b>fatores fisiológicos</b> tratam de como o corpo funciona: a sua força, resistência, postura, temperatura, sentidos e como se cansa. Os projetos que os ignoram causam desconforto, fadiga e, ao longo de meses, lesões.</p>
<p>Os músculos que mantêm uma postura parada (trabalho <b>estático</b>) se cansam mais depressa que os músculos em movimento (trabalho <b>dinâmico</b>), porque um músculo contraído de modo contínuo comprime o seu próprio suprimento de sangue. Por isso um bom projeto evita cargas estáticas longas, ângulos desconfortáveis das articulações e movimentos repetitivos, e mantém as forças dentro do que os usuários mais fracos conseguem exercer.</p>
<p><b>Exemplo.</b> Os olhos de um usuário sentado estão a ${r0(M.DESK.eye)} mm do chão. Olhando para a tela de um notebook centrada a ${M.SCREENS[0].c} mm de altura e a ${M.SCREENS[0].d} mm de distância, a linha de visão desce</p>
<div class="eq">${tex(String.raw`\theta = \tan^{-1}\frac{${r0(M.DESK.eye)} - ${M.SCREENS[0].c}}{${M.SCREENS[0].d}} = ${f(M.GAZE.laptop, 1)}^\circ`)}</div>
<p>Os olhos olham para baixo cerca de ${M.EYE_ROLL}° com conforto; o pescoço se curva nos outros ${f(M.bow(M.GAZE.laptop), 1)}°. Modelando a cabeça de ${M.HEAD.m} kg como se girasse em torno de um pivô, com o seu centro de massa ${M.HEAD.d} m acima dele, os músculos do pescoço precisam sustentar um momento de <i>mgd</i> sen θ = ${M.HEAD.m} × ${M.HEAD.g} × ${M.HEAD.d} × sen ${f(M.bow(M.GAZE.laptop), 1)}° = ${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m, o dia inteiro. Um monitor em um braço, centrado a ${M.SCREENS[1].c} mm de altura e a ${M.SCREENS[1].d} mm de distância, leva o olhar a ${f(M.GAZE.monitor, 1)}°: sem curvar o pescoço.</p>
<p>O ambiente também conta: a audição é danificada pela exposição prolongada a ruídos acima de cerca de ${M.NOISE.limit} dB(A) em um dia de ${M.NOISE.hours} horas, e o conforto depende da temperatura, da umidade e da luz.</p>`,
    cam: { target: [ST.posture + 1.6, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'sight', look: {}, scene: 'posture',
    fig: "Elevando a tela",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Fatores psicológicos e humanos", sub: "percepção, mapeamento e erro",
    body: `
<p class="lede">Os <b>fatores psicológicos</b> tratam de como as pessoas percebem e respondem: à luz, ao som, ao cheiro, ao sabor, à textura, à temperatura e à cor, e ao estresse, ao estado de alerta e à expectativa.</p>
<p>A percepção difere entre as pessoas e as situações, então os dados psicológicos costumam ser <b>qualitativos</b> ou coletados em escalas: <b>nominal</b> (categorias: vermelho, verde), <b>ordinal</b> (em ordem: mais quente, mais frio), <b>intervalar</b> (passos iguais, sem zero verdadeiro: °C) e <b>de razão</b> (com zero verdadeiro: massa, iluminância em lux). Um alarme precisa ser ouvido acima do ruído de fundo; uma cor quente é lida como “quente”; um painel confuso atrasa um usuário estressado.</p>
<p>Os <b>fatores humanos</b> tratam da interação como um todo. As pessoas cometem <b>lapsos</b> (a intenção certa, a ação errada) e <b>enganos</b> (a intenção errada), e um bom projeto torna os dois menos prováveis: <b>retorno</b> claro (um clique, uma luz), <b>affordances</b> (uma alça que diz “puxe”), <b>restrições</b> (um plugue que encaixa de um só jeito) e <b>mapeamento</b> natural.</p>
<p>A figura mostra o mapeamento. Com quatro botões em fileira, os dois da esquerda comandam as bocas da esquerda, mas qual é a de trás e qual a da frente? O usuário precisa ler um rótulo ou chutar, e um chute sob estresse acende a boca errada. Dispostos como as próprias bocas, os botões não precisam de rótulo nenhum.</p>`,
    cam: { target: [ST.mapping, 0, 0.7], az: 0, el: 50, dist: 26 }, lit: 'knobs', look: {}, scene: 'mapping',
    fig: "Mapeamento natural em um fogão",
  },
  {
    kicker: "A2.1 · IB Design Technology", title: "Métodos de pesquisa com usuários", sub: "entrevistas, observação e questionários",
    body: `
<p class="lede">A pesquisa centrada no usuário descobre quem são os usuários, do que precisam e o que dá errado para eles hoje, antes de qualquer coisa ser projetada.</p>
${tbl(['method', 'data', 'strengths', 'limitations'], [["<b>entrevista</b>: um usuário, perguntas abertas ou definidas", "principalmente qualitativa", "profundidade; permite aprofundar uma resposta", "poucos usuários; tempo; o entrevistador pode induzir"], ["<b>observação</b>: assistir aos usuários em contexto", "qualitativa, com algumas contagens", "mostra o que as pessoas fazem, não o que dizem", "ser observado muda o comportamento; não dá os motivos"], ["<b>questionário</b>: um formulário para muitos", "principalmente quantitativa", "muitos usuários, barata, fácil de analisar", "as perguntas fechadas perdem o inesperado; baixa taxa de resposta"], ["<b>grupo focal</b>: uma discussão guiada", 'qualitative', "as ideias se constroem umas sobre as outras", "as vozes mais altas dominam"]])}
<p>Os métodos são muitas vezes combinados: observe e entreviste alguns usuários para encontrar os problemas, depois pesquise com muitos para ver quão disseminado é cada um. A <b>ética</b> vale para todos: consentimento informado, anonimato, direito de desistir.</p>
<p><b>Exemplo.</b> ${M.N} usuários avaliam “A chaleira é fácil de servir” de 1 (discordo totalmente) a 5 (concordo totalmente), uma <b>escala Likert</b>: ${M.COUNTS.map((c, i) => `${c} chose ${i + 1}`).join(', ')}. A média é (${M.COUNTS.map((c, i) => `${c}×${i + 1}`).join(' + ')})/${M.N} = ${f(M.MEAN, 3)}; a mediana e a moda são ambas ${M.MEDIAN}; ${r0(M.AGREE)}% concordam. As respostas Likert são ordinais, então a mediana é o resumo mais seguro: a distância de 1 a 2 não precisa ser igual à de 4 a 5.</p>`,
    cam: { target: [ST.survey - 0.6, 0.7, 0], az: 0, el: 4, dist: 38 }, lit: 'answers', look: {}, scene: 'survey',
    fig: "Um questionário de escala Likert",
  },
  {
    kicker: "A2.1 · IB Design Technology", title: "Personas e mapas de empatia", sub: "transformando a pesquisa em uma pessoa",
    body: `
<p class="lede">A pesquisa produz pilhas de citações, contagens e anotações. Uma <b>persona</b> e um <b>mapa de empatia</b> as transformam em algo para o qual uma equipe pode projetar.</p>
<p>Uma <b>persona</b> é um usuário fictício, mas baseado em pesquisa, que representa um grupo: um nome, uma idade, uma foto, um contexto, objetivos e frustrações. Aqui: ${M.PERSONA.name}, ${M.PERSONA.age}, ${M.PERSONA.about}, cujo objetivo é ${M.PERSONA.goal}. Uma equipe pergunta “${M.PERSONA.name} conseguiria usar isto?” em vez de projetar para si mesma. Uma persona que não se baseia em dados é só um estereótipo.</p>
<p>Um <b>mapa de empatia</b> organiza o que se aprendeu sobre um usuário (ou persona) em quatro quadrantes:</p>
${tbl(['quadrant', "o que entra nele", "da pesquisa sobre chaleiras"], M.QUADS.map(q => [q, { says: "citações das entrevistas", thinks: "crenças e preocupações, muitas vezes não ditas", does: "ações vistas na observação", feels: 'emotions' }[q], M.NOTES.filter(n => n[0] === q).map(n => n[1]).join('; ')]))}
<p>O valor está nas lacunas entre os quadrantes: ${M.PERSONA.name} diz que se vira, mas desliza a chaleira em vez de levantá-la e tem medo de se escaldar. Essa lacuna é uma oportunidade de projeto.</p>`,
    cam: { target: [ST.empathy, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'persona', look: {}, scene: 'empathy',
    fig: "Um mapa de empatia",
  },
  {
    kicker: "B1.1 · IB Design Technology", title: "Design centrado no usuário", sub: "usuários envolvidos em todas as etapas",
    body: `
<p class="lede">O <b>design centrado no usuário</b> (DCU) é uma abordagem em que as necessidades, as habilidades e o contexto dos usuários conduzem cada decisão, e os usuários participam do início ao fim, não só no final.</p>
<p>A norma internacional sobre ele (ISO 9241-210) nomeia quatro atividades, repetidas em um ciclo:</p>
${tbl(['activity', "o que acontece"], M.UCD.map(([a, b]) => [a, b]))}
<p>Seus princípios: o projeto se baseia em uma compreensão explícita dos usuários, das tarefas e dos ambientes; os usuários participam o tempo todo; o projeto é conduzido e refinado pela avaliação com usuários; o processo é <b>iterativo</b>; ele trata de toda a experiência do usuário; e a equipe reúne várias disciplinas.</p>
<p>O objetivo é a <b>usabilidade</b>: o grau em que um produto pode ser usado por usuários específicos para alcançar objetivos específicos com <b>eficácia</b> (eles conseguem fazer?), <b>eficiência</b> (quanto esforço e tempo?) e <b>satisfação</b> (o que sentem a respeito?).</p>
<p>Na figura, a cada volta a avaliação descobre que usuários com pouca firmeza nas mãos ainda têm dificuldade, e o cabo da chaleira fica mais grosso. A iteração para quando os requisitos são atendidos, não quando os designers gostam do resultado.</p>`,
    cam: { target: [ST.ucd, 0, 0], az: 0, el: 4, dist: 54 }, lit: 'token', look: {}, scene: 'ucd',
    fig: "O ciclo do design centrado no usuário",
  },
  {
    kicker: "C1.2 · IB Design Technology", title: "Design inclusivo", sub: "utilizável pelo maior número possível de pessoas",
    body: `
<p class="lede">O <b>design inclusivo</b> torna produtos e ambientes comuns utilizáveis pelo maior número de pessoas que for razoavelmente possível, seja qual for a idade, a habilidade ou a situação, sem necessidade de adaptação especial.</p>
<p>Ele difere de projetar <i>para</i> a deficiência (um produto especializado para um grupo, muitas vezes com aparência médica) e de acrescentar uma <b>tecnologia assistiva</b> depois. A deficiência pode ser permanente (um braço), temporária (um braço quebrado) ou situacional (um pai segurando um bebê), então projetar para os extremos ajuda todos. Os <b>sete princípios do design universal</b> (Mace e colegas, 1997):</p>
${tbl(['principle', 'meaning'], M.UD.map(([a, b]) => [a, b]))}
<p>A <b>acessibilidade</b> é a parte mensurável: se uma pessoa com uma dada deficiência consegue usar o produto, muitas vezes definida por lei e por normas.</p>
<p><b>Exemplo.</b> Uma rampa com a inclinação máxima usual de 1 : ${R.slope} até um patamar a ${R.rise} mm de altura precisa de um comprimento horizontal de ${R.rise} × ${R.slope} = ${R.run} mm, uma inclinação de tg<sup>−1</sup>(1/${R.slope}) = ${f(R.angle, 2)}°, e uma superfície de ${r0(R.length)} mm de comprimento. Os ${R.steps} degraus ao lado são mais curtos, mas excluem os cadeirantes, e a rampa serve também a carrinhos de bebê, carrinhos de carga e pernas cansadas.</p>`,
    cam: { target: [ST.ramp, 1.2, 0], az: 22, el: 20, dist: 56 }, lit: 'ramp', look: {}, scene: 'ramp',
    fig: "Uma rampa e degraus",
  },
  {
    kicker: "C1.3 · IB Design Technology HL", title: "Além da usabilidade", sub: "prazer e emoção",
    body: `
<p class="lede">Um produto pode funcionar e ser fácil de usar e ainda assim não ser querido. A <b>hierarquia das necessidades do usuário</b> de Patrick Jordan (2000) põe a <b>funcionalidade</b> na base, a <b>usabilidade</b> acima dela e o <b>prazer</b> no topo: quando um produto funciona e é utilizável, as pessoas querem que ele seja um prazer.</p>
<p>Jordan descreveu <b>quatro prazeres</b> que um produto pode dar, aqui para uma chaleira:</p>
${tbl(['pleasure', 'from', "uma chaleira que o proporciona"], M.PLEASURES.map(([a, b, c]) => [`<b>prazer ${a}</b>`, b, c]))}
<p>O <b>design emocional</b> de Donald Norman (2004) descreve três níveis em que as pessoas respondem: <b>visceral</b> (reações instantâneas à aparência, ao toque e ao som), <b>comportamental</b> (a experiência de uso) e <b>reflexivo</b> (significado, autoimagem, lembranças). O mesmo produto pode encantar em um nível e irritar em outro.</p>
<p>O prazer é subjetivo e depende da cultura, da idade e da personalidade, então é pesquisado com usuários: escalas de avaliação da resposta emocional, entrevistas sobre apego e observação do que as pessoas guardam, consertam e exibem. Produtos a que as pessoas são apegadas duram mais, o que liga o prazer à sustentabilidade.</p>`,
    cam: { target: [ST.pleasure, 3.0, 0], az: 0, el: 20, dist: 38 }, lit: 'pleasure', look: {}, scene: 'pleasure',
    fig: "A hierarquia de Jordan e os quatro prazeres",
  },
];

const pf = s => M.pct(M.seatP(M.U(s, 'seat')), P);
export const PLATES = {
  row: { text: "Sete homens de uma população hipotética, nos percentis 1, 5, 25, 50, 75, 95 e 99 de estatura. Os dois mais apagados estão fora da faixa de 5 a 95.", facts: () => M.ROW.map(p => [`${p}th`, `${r0(M.pct(p, S))} mm`]) },
  range: { text: "Do percentil 5 ao 95: os 90% do meio da população, a faixa para a qual a maioria dos produtos é projetada.", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`]] },
  stature: { text: "Estatura: a distância vertical do chão ao topo da cabeça, em pé, ereto, descalço.", facts: s => { const p = M.ROW[M.cycle(s, 'crowd', M.ROW.length).k]; return [['percentile', `${p}th`], ['stature', `${r0(M.pct(p, S))} mm`]]; } },
  body: { text: "Um homem do percentil 50 da mesma população, com as proporções dos manuais de antropometria.", facts: () => [['stature', `${r0(B.stature)} mm`]] },
  static: { text: "Dados estáticos: medidos em um corpo parado em uma postura padrão.", facts: () => [["altura do olho", `${r0(B.eye)} mm`], ["altura do ombro", `${r0(B.shoulder)} mm`], ["altura do cotovelo", `${r0(B.elbow)} mm`]] },
  reach: { text: "Dados dinâmicos: o envelope de alcance de um braço esticado balançando para a frente e para cima a partir do ombro.", facts: s => [["altura da pegada agora", `${r0(M.gripAt(M.armAngle(M.U(s, 'measure'))))} mm`], ["alcance vertical da pegada", `${r0(B.reachUp)} mm`]] },
  normal: { text: "A estatura da população como uma curva normal: a altura da curva é a parcela de homens em cada faixa de 10 mm.", facts: () => [['mean', `${S.mu} mm`], ["desvio padrão", `${S.sd} mm`]] },
  band: { text: "Do percentil 5 ao 95, sombreado: 90% da área sob a curva.", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`], ['z', `±${f(M.Z95, 3)}`]] },
  marker: { text: "Um percentil percorrendo a população: a estatura abaixo da qual estão p% dos homens.", facts: s => { const p = M.sweep(M.U(s, 'curve'), 1.5, 98.5), x = M.pct(p, S); return [['percentile', `${f(p, 0)}th`], ['stature', `${r0(x)} mm`], ['z', f((x - S.mu) / S.sd, 2)]]; } },
  man: { text: "Um homem tão alto quanto o marcador, entre as linhas dos percentis 5 e 95 na maior parte do tempo.", facts: s => [['stature', `${r0(M.pct(M.sweep(M.U(s, 'curve'), 1.5, 98.5), S))} mm`]] },
  chair: { text: "A base e a coluna de gás externa, fixas.", facts: () => [] },
  seatpan: { text: "O assento e o encosto, levantados e abaixados na coluna a gás para servir ao usuário.", facts: s => [["altura do assento", `${r0(pf(s) + M.SHOE)} mm (com sapatos)`], ['range', `${r0(M.SEAT_LO)}–${r0(M.SEAT_HI)} mm`]] },
  user: { text: "Usuários do percentil 5 ao 95 de altura poplítea se sentam um de cada vez.", facts: s => [['percentile', `${f(M.seatP(M.U(s, 'seat')), 0)}th`], ["altura poplítea", `${r0(pf(s))} mm`]] },
  limits: { text: "As alturas poplíteas dos percentis 5 e 95: as extremidades do ajuste, antes da folga do sapato.", facts: () => [['5th', `${r0(M.POP5)} mm`], ['95th', `${r0(M.POP95)} mm`], ['travel', `${r0(M.SEAT_RANGE)} mm`]] },
  workstation: { text: "Uma mesa e uma cadeira em alturas comuns.", facts: () => [['seat', `${M.DESK.seat} mm`], ['desk', `${M.DESK.desk} mm`]] },
  sitter: { text: "Um homem do percentil 50, sentado. A cabeça dele se curva quando a tela está baixa demais só para os olhos.", facts: () => [["altura dos olhos, sentado", `${r0(M.DESK.eye)} mm`]] },
  screen: { text: "A tela: um notebook sobre a mesa e depois um monitor levantado em um braço.", facts: () => M.SCREENS.map(s => [s.name, `${s.c} mm de altura, ${s.d} mm de distância`]) },
  sight: { text: "A linha de visão e a horizontal a partir da qual é medida.", facts: () => [['laptop', `${f(M.GAZE.laptop, 1)}° abaixo`], ['monitor', `${f(M.GAZE.monitor, 1)}° abaixo`], ["momento no pescoço, notebook", `${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m`]] },
  hob: { text: "Um fogão com quatro bocas em quadrado.", facts: () => [] },
  knobs: { text: "Quatro botões: primeiro em fileira, depois dispostos em um quadrado que corresponde às bocas (mapeamento natural).", facts: s => [['layout', M.U(s, 'mapping') < 0.46 || M.U(s, 'mapping') > 0.96 ? "fileira: precisa de etiquetas" : "mapeado: autoexplicativo"]] },
  link: { text: "Qual boca o botão giratório controla.", facts: () => [] },
  answers: { text: `As respostas a um item Likert, chegando uma a uma (pesquisa hipotética com ${M.N} usuários).`, facts: s => { const c = M.countsAt(M.arrived(M.U(s, 'survey'))); return c.map((n, i) => [`${i + 1}: ${M.LIKERT[i]}`, `${n}`]); } },
  mean: { text: "A média das respostas até agora. Para dados ordinais, a mediana é mais segura.", facts: () => [['mean', f(M.MEAN, 3)], ['median', `${M.MEDIAN}`], ['mode', `${M.MODE}`]] },
  map: { text: "Um mapa de empatia: diz, pensa, faz e sente, em volta do usuário.", facts: () => [] },
  persona: { text: `${M.PERSONA.name}, a persona: fictícia, mas construída a partir da pesquisa.`, facts: () => [['age', `${M.PERSONA.age}`], ['about', M.PERSONA.about], ['goal', M.PERSONA.goal]] },
  notes: { text: "Anotações de entrevistas e de observação, cada uma colocada em um quadrante.", facts: () => M.QUADS.map(q => [q, `${M.NOTES.filter(n => n[0] === q).length} notes`]) },
  loop: { text: "As quatro atividades do design centrado no usuário (ISO 9241-210), como um ciclo.", facts: () => M.UCD.map(([a], i) => [`${i + 1}`, a]) },
  token: { text: "Onde está a equipe de design no ciclo.", facts: s => { const { k, u } = M.cycle(s, 'ucd', M.LAPS); return [['iteration', `${k + 1} of ${M.LAPS}`], ['activity', M.UCD[Math.min(3, Math.floor(u * 4))][0]]]; } },
  product: { text: "A chaleira que está sendo projetada. O seu cabo engrossa depois de cada avaliação (desenhado exagerado).", facts: () => [] },
  ground: { text: "O chão e um patamar acima dele.", facts: () => [['rise', `${R.rise} mm`]] },
  ramp: { text: `Uma rampa de 1 : ${R.slope}, a inclinação máxima usual para cadeirantes.`, facts: () => [['run', `${R.run} mm`], ['angle', `${f(R.angle, 2)}°`], ['length', `${r0(R.length)} mm`]] },
  steps: { text: "Degraus até o mesmo patamar: mais curtos, mas excluem os cadeirantes.", facts: () => [['risers', `${R.steps} × ${R.step} mm`]] },
  wheelchair: { text: "Um cadeirante, subindo a rampa e voltando.", facts: () => [] },
  need0: { text: "Funcionalidade: o produto faz aquilo para que serve.", facts: () => [] },
  need1: { text: "Usabilidade: eficaz, eficiente e satisfatório de usar.", facts: () => [] },
  pleasure: { text: "Prazer: o topo da hierarquia de Jordan, alcançado só depois de atendidos os dois de baixo.", facts: () => [] },
  four: { text: "Os quatro prazeres de Jordan, um de cada vez.", facts: s => { const p = M.PLEASURES[M.cycle(s, 'pleasure', 4).k]; return [[`${p[0]}-pleasure`, p[1]], ['example', p[2]]]; } },
};
