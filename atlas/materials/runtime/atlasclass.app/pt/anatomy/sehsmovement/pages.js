// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const range = r => `${r[0]}° a ${r[1]}°`;
const FX = [2, 4, 6, 8, 10];

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Movimento e alavancas", sub: "planos, articulações e as alavancas do corpo",
    body: `
      <p class="lede">Para descrever um movimento com precisão, todos precisam partir da mesma postura e usar as mesmas palavras. Essa postura é a <b>posição anatômica</b>: em pé, ereto, de frente, pés juntos, braços ao lado do corpo e <b>palmas voltadas para a frente</b>.</p> <p>Todo termo de direção descreve onde uma parte fica em relação a outra, como se o corpo estivesse nessa posição, seja qual for o que ele realmente esteja fazendo. Eles vêm em pares de opostos:</p> ${tbl(['term', 'means', 'example'], M.DIRS.map(d => [d.pair.join(' / '), d.is, d.ex]))} <p>Proximal e distal são usados para os membros; superior e inferior, para a cabeça e o tronco. Mais alguns pares:</p> ${tbl(['term', 'means'], M.MORE_DIRS)} <p>Este capítulo nomeia os planos em que o corpo se move, os movimentos em cada articulação e depois trata os ossos e os músculos como <b>alavancas</b>: um músculo puxa um osso, que gira em torno de uma articulação.</p>`,
    cam: { target: [ST.position, 4.8, 0], az: 28, el: 10, dist: 34 }, lit: 'dirs', look: {}, scene: 'position',
    fig: "Posição anatômica",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Planos e eixos", sub: "três cortes pelo corpo, e as linhas em torno das quais os movimentos giram",
    body: `
      <p class="lede">Três <b>planos</b> imaginários cortam o corpo em ângulos retos entre si. A maioria dos movimentos acontece em um deles, girando em torno de um <b>eixo</b> perpendicular a esse plano.</p> ${tbl(['plane', "divide o corpo em", 'axis', 'movements'], M.PLANES.map(p => [p.name, p.divides, p.axis, p.moves]))} <p>A figura mostra cada plano em sequência: braços levantados para a frente no plano <b>sagital</b>, girando em torno de um eixo lateral que passa pelos ombros; braços levantados para os lados no plano <b>frontal</b>, girando em torno de um eixo anteroposterior; o corpo inteiro girando no plano <b>transverso</b> em torno de um eixo vertical.</p> ${tbl(['plane', "exemplos esportivos"], M.PLANES.map(p => [p.name, p.ex]))} <p>Os movimentos esportivos reais costumam combinar planos: um saque de tênis usa os três. Analisar uma articulação de cada vez torna a tarefa mais simples.</p>`,
    cam: { target: [ST.planes, 4.8, 0], az: 36, el: 16, dist: 40 }, lit: 'axis', look: {}, scene: 'planes',
    fig: "Planos e eixos",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Flexão e extensão", sub: "dobrar e esticar, no plano sagital",
    body: `
      <p class="lede">A <b>flexão</b> diminui o ângulo em uma articulação; a <b>extensão</b> o aumenta, de volta à posição anatômica. As duas acontecem no plano sagital.</p> ${tbl(['term', 'means'], M.MOVES.filter(m => ["Flexão", "Extensão", "Dorsiflexão", "Flexão plantar"].includes(m.name)).map(m => [m.name, m.is]))} <p>A figura, vista de lado, percorre quatro articulações. Os ângulos são amplitudes típicas a partir da posição anatômica, não limites que todas as pessoas alcançam:</p> ${tbl(['movement', 'joint', "faixa típica"], M.SAGITTAL.map(j => [j.name, j.joint, j.key === 'ankle' ? `${-j.range[0]}° de flexão plantar a ${j.range[1]}° de dorsiflexão` : `0° a ${j.range[1]}° de flexão`]))} <p>No ombro, a flexão levanta o braço para a frente; no joelho, a flexão leva o calcanhar em direção ao glúteo. No tornozelo, as palavras mudam: levar o peito do pé em direção à canela é a <b>dorsiflexão</b>, e apontar os dedos, como ao ficar na ponta dos pés, é a <b>flexão plantar</b>.</p> <p>Um chute mostra o par em sequência: o joelho flexiona enquanto a perna vai para trás e depois estende enquanto ela passa para a frente.</p>`,
    cam: { target: [ST.flex, 4.8, 0], az: 0, el: 6, dist: 32 }, lit: 'flexbody', look: {}, scene: 'flex',
    fig: "Flexão e extensão",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Abdução, rotação e circundução", sub: "afastando-se da linha média, em torno de um eixo longo e em cone",
    body: `
      <p class="lede">Os movimentos no plano frontal afastam um membro da linha média do corpo ou o aproximam dela; a rotação gira uma parte em torno do seu próprio eixo longo.</p> ${tbl(['term', 'means'], M.MOVES.filter(m => ["Abdução", "Adução", "Rotação", "Circundução"].includes(m.name)).map(m => [m.name, m.is]))} <p>A figura, de frente:</p> ${tbl(['movement', "faixa típica"], M.FRONTAL.map(j => [j.name, j.key === 'neckrot' ? `cerca de ${j.range[1]}° para cada lado` : j.key === 'circum' ? "um círculo completo" : range(j.range)]))} <p>A <b>abdução</b> do ombro levanta o braço para o lado, como em um polichinelo; a <b>adução</b> o traz de volta. A rotação da cabeça é um giro no plano transverso em torno de um eixo vertical. A <b>circundução</b> não é uma direção nova: ela encadeia flexão, abdução, extensão e adução, de modo que a mão desenha um círculo e o braço varre um cone. Ela exige uma articulação esferoide, como o ombro ou o quadril, ou uma articulação que se move em dois planos.</p>`,
    cam: { target: [ST.abduct, 5.2, 0], az: 18, el: 10, dist: 34 }, lit: 'abbody', look: {}, scene: 'abduct',
    fig: "Abdução e circundução",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Mais termos de movimento", sub: "o antebraço, o pé e a cintura escapular",
    body: `
      <p class="lede">Algumas articulações têm movimentos próprios, com nomes próprios.</p> ${tbl(['movement', 'means'], M.OTHER.map(o => [o.name, o.is]))} <p>Na figura, o cotovelo está dobrado a 90° para que se veja o giro do antebraço. Com a palma para cima, o antebraço está em <b>supinação</b> (uma mão segurando sopa); com a palma para baixo, em <b>pronação</b>. O rádio rola sobre a ulna para isso, então é uma rotação no cotovelo e no punho, não no ombro.</p> <p>O pé faz <b>inversão</b> quando a planta gira para dentro, o movimento por trás da maioria das entorses de tornozelo, e <b>eversão</b> quando gira para fora. A cintura escapular é <b>elevada</b> ao encolher os ombros e <b>deprimida</b> quando desce.</p> ${tbl(['term', 'means'], M.MORE_MOVES)}`,
    cam: { target: [ST.other, 4.8, 0], az: 24, el: 14, dist: 32 }, lit: 'otbody', look: {}, scene: 'other',
    fig: "Pronação, inversão, elevação",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Analisando um movimento: o agachamento", sub: "articulação por articulação, fase por fase",
    body: `
      <p class="lede">Uma análise de movimento nomeia, para cada articulação e cada fase, o movimento, seu plano e os músculos que o produzem.</p> ${tbl(['joint', "descendo", "subindo", 'plane', "principais músculos"], M.SQUAT.map(j => [j.joint, j.down, j.up, j.plane, j.agonist]))} <p>Neste agachamento ilustrativo, a posição mais baixa tem ${M.SQ.hip}° de flexão do quadril, ${M.SQ.knee}° de flexão do joelho e ${M.SQ.ankle}° de dorsiflexão. As três articulações se movem no plano sagital, então uma vista lateral, como na figura, mostra o movimento inteiro.</p> <p>Na descida, os músculos que vão estender as articulações se alongam sob carga: uma contração <b>excêntrica</b> que controla a descida. Na subida, os mesmos músculos se encurtam: uma contração <b>concêntrica</b>. A gravidade faz a flexão; os extensores trabalham nas duas fases.</p> <p>Os braços vão para a frente (flexão do ombro) para manter o centro de massa sobre os pés enquanto o quadril vai para trás.</p>`,
    cam: { target: [ST.squat, 4.6, 0], az: 0, el: 6, dist: 32 }, lit: 'joints', look: {}, scene: 'squat',
    fig: "Um agachamento",
  },
  {
    kicker: "B.1.1 · IB SEHS HL", title: "Antropometria e design ergonômico", sub: "medir as pessoas para adaptar o equipamento a elas",
    body: `
      <p class="lede">A <b>antropometria</b> é a medição do tamanho e das proporções do corpo: estatura, comprimento dos membros, alcance, circunferências. A <b>ergonomia</b> usa essas medidas para projetar equipamentos, roupas e espaços que se ajustem às pessoas que os usam.</p> <p>As dimensões do corpo em uma população costumam seguir uma distribuição normal, por isso são dadas em <b>percentis</b>: o percentil 5 é o valor abaixo do qual ficam 5% das pessoas. Para uma população hipotética com estatura média de ${M.STAT.mean} cm e desvio padrão de ${M.STAT.sd} cm:</p> ${tbl(['percentile', ...M.PCTS.map(p => `${p}th`)], [['z', ...M.PCTS.map(p => f(M.Z[p], 3))], ["estatura (cm)", ...M.PCTS.map(p => f(M.statureAt(p), 1))]])} <div class="eq">${tex(String.raw`x = \mu + z\sigma = ${M.STAT.mean} + (${f(M.Z[95], 3)})(${M.STAT.sd}) = ${f(M.statureAt(95), 1)}\ \text{cm}`)}</div> <p>Os projetistas costumam mirar o <b>percentil 5 ao 95</b>, 90% dos usuários: uma porta é dimensionada para um usuário alto (altura livre), um controle ou uma prateleira para um baixo (alcance). Onde um tamanho não serve a todos, o projeto é feito <b>ajustável</b>, como o assento de um carro ou o apoio de pés de um remo ergométrico.</p> <p>No esporte, o selim de uma bicicleta é regulado pela altura da virilha do ciclista. Uma regra prática comum coloca o topo do selim a ${M.SEAT.k} × a entrepernas acima do centro do movimento central: para uma entreperna de ${M.SEAT.inseam} cm, ${M.SEAT.k} × ${M.SEAT.inseam} = ${f(M.SEAT_CM, 1)} cm. Os tamanhos de empunhadura de raquete, as formas de calçados e os equipamentos juvenis (tacos mais curtos, bolas menores, redes mais baixas) são outras escolhas antropométricas.</p>`,
    cam: { target: [ST.anthro - 1, 5.2, 0], az: 0, el: 6, dist: 64 }, lit: 'range', look: {}, scene: 'anthro',
    fig: "Cinco estaturas",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "As três classes de alavanca", sub: "fulcro, carga e esforço, em três ordens",
    body: `
      <p class="lede">Uma <b>alavanca</b> é uma barra rígida que gira em torno de um ponto fixo, o <b>fulcro</b>. Um <b>esforço</b> aplicado em um lugar move uma <b>carga</b> (a resistência) em outro. No corpo, os ossos são as barras, as articulações são os fulcros e os músculos fornecem o esforço; a carga é o peso da parte do corpo mais o que ela segura.</p> <p>O que fica no meio entre os três define a classe:</p> ${tbl(['class', 'arrangement', "no corpo", "fora do corpo"], M.CLASSES.map(c => [c.name, c.order, c.body, c.other]))} <p>Uma forma de lembrar: <b>${M.MNEMONIC}</b>.</p> <p>Na figura, cada alavanca balança em sequência em torno do seu fulcro: as setas vermelhas são esforços, as setas e os blocos azuis são cargas. A maioria das alavancas do corpo é de terceira classe, com o músculo preso perto da articulação.</p>`,
    cam: { target: [ST.classes, 6.4, 0], az: 0, el: 4, dist: 52 }, lit: 'first', look: {}, scene: 'classes',
    fig: "Três classes",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Vantagem mecânica", sub: "braço do esforço sobre braço da carga",
    body: `
      <p class="lede">Cada força gira a alavanca com um <b>momento</b>: a força × sua distância perpendicular ao fulcro. Essa distância é o <b>braço</b> da força: o <b>braço de esforço</b> para o esforço, o <b>braço de carga</b> para a carga. A alavanca fica em equilíbrio quando os dois momentos são iguais:</p> <div class="eq">${tex(String.raw`\text{effort} \times \text{effort arm} = \text{load} \times \text{load arm}`)}</div> <p>A <b>vantagem mecânica</b> compara os braços:</p> <div class="eq">${tex(String.raw`\text{MA} = \frac{\text{effort arm}}{\text{load arm}} = \frac{\text{load}}{\text{effort}}`)}</div> <p>Na figura, um fulcro desliza ao longo de uma barra de ${M.BEAM.len * M.BEAM.cm} cm com uma carga de ${M.BEAM.load} N em uma ponta:</p> ${tbl(["braço da carga (cm)", "braço do esforço (cm)", 'MA', "esforço (N)"], FX.map(x => [f(x * M.BEAM.cm), f((M.BEAM.len - x) * M.BEAM.cm), f(M.maAt(x), 2), f(M.effortAt(x), 1)]))} <p>Com VM acima de 1, um esforço pequeno move uma carga grande, mas o esforço precisa percorrer mais distância do que a carga. Com VM abaixo de 1, o esforço precisa ser maior do que a carga, mas a carga se move mais e mais rápido do que o ponto onde o esforço atua: um ganho em <b>velocidade e amplitude de movimento</b>. As alavancas de segunda classe têm sempre VM acima de 1, as de terceira classe sempre abaixo de 1, e as de primeira classe podem ter qualquer uma.</p>`,
    cam: { target: [ST.ma, 4.2, 0], az: 0, el: 8, dist: 46 }, lit: 'fulcrum', look: {}, scene: 'ma',
    fig: "Um fulcro deslizante",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Primeira classe: balançar a cabeça", sub: "o crânio equilibrado sobre o atlas",
    body: `
      <p class="lede">O crânio balança sobre a primeira vértebra, o atlas, na <b>articulação atlantoccipital</b>: o fulcro. O centro de massa da cabeça fica à frente dela, então o peso (a carga) tende a inclinar o rosto para baixo. Os extensores do pescoço puxam para baixo a parte de trás do crânio (o esforço) para mantê-lo erguido. Fulcro no meio: uma alavanca de primeira classe.</p> <p>Com medidas hipotéticas, mas realistas: uma cabeça de ${M.NECK.kg} kg cujo peso atua a ${M.NECK.load} cm à frente da articulação, e extensores atuando a ${M.NECK.effort} cm atrás dela.</p> <div class="eq">${tex(String.raw`W = mg = ${M.NECK.kg} \times ${M.G} = ${f(M.NECK_W, 1)}\ \text{N}`)}</div> <div class="eq">${tex(String.raw`E \times ${M.NECK.effort} = ${f(M.NECK_W, 1)} \times ${M.NECK.load} \;\Rightarrow\; E = ${f(M.NECK_E, 1)}\ \text{N}`)}</div> <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.NECK.effort}}{${M.NECK.load}} = ${f(M.NECK_MA)}`)}</div> <p>O tríceps estendendo o cotovelo é outra alavanca de primeira classe: a articulação do cotovelo fica entre a inserção do tríceps no olécrano e a carga na mão. Seu braço de esforço é curto, então sua VM é menor que 1.</p>`,
    cam: { target: [ST.neck, 2.6, 0], az: 0, el: 6, dist: 44 }, lit: 'extensors', look: {}, scene: 'neck',
    fig: "A cabeça sobre o pescoço",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Segunda classe: subir na ponta dos pés", sub: "o pé girando sobre a sua base",
    body: `
      <p class="lede">Na elevação de panturrilha, o pé gira sobre a <b>base dos dedos</b> (o fulcro). O peso do corpo atua para baixo através do tornozelo (a carga), e o gastrocnêmio e o sóleo puxam o calcanhar para cima pelo tendão de Aquiles (o esforço). A carga fica no meio: uma alavanca de segunda classe.</p> <p>Para um atleta hipotético de ${M.CALF.kg} kg sobre um pé, com o tornozelo a ${M.CALF.load} cm e a inserção do tendão de Aquiles a ${M.CALF.effort} cm atrás da base dos dedos:</p> <div class="eq">${tex(String.raw`W = ${M.CALF.kg} \times ${M.G} = ${f(M.CALF_W)}\ \text{N}`)}</div> <div class="eq">${tex(String.raw`E \times ${M.CALF.effort} = ${f(M.CALF_W)} \times ${M.CALF.load} \;\Rightarrow\; E = ${f(M.CALF_E, 1)}\ \text{N}`)}</div> <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CALF.effort}}{${M.CALF.load}} = ${f(M.CALF_MA, 2)}`)}</div> <p>O braço de esforço é sempre maior que o braço de carga, então a VM é maior que 1: os músculos da panturrilha levantam uma carga maior que a própria força. O preço é a distância: o calcanhar precisa subir mais do que o tornozelo.</p> <p>Este é o modelo simplificado dos livros didáticos; os biomecânicos também analisam o mesmo movimento com o tornozelo como fulcro, mas a versão usualmente ensinada o trata como de segunda classe.</p>`,
    cam: { target: [ST.calf, 3.2, 0], az: 0, el: 8, dist: 40 }, lit: 'calfmuscle', look: {}, scene: 'calf',
    fig: "Uma elevação de panturrilha",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Terceira classe: a rosca bíceps", sub: "uma força grande para velocidade e alcance",
    body: `
      <p class="lede">O cotovelo é o fulcro, o bíceps puxa o rádio logo abaixo dele (o esforço) e o peso na mão é a carga. O esforço fica no meio: uma alavanca de terceira classe, a mais comum no corpo.</p> <p>Com medidas hipotéticas, um halter de ${M.CURL.kg} kg segurado a ${M.CURL.load} cm do cotovelo, o bíceps inserido a ${M.CURL.effort} cm dele e o antebraço na horizontal:</p> <div class="eq">${tex(String.raw`W = ${M.CURL.kg} \times ${M.G} = ${f(M.CURL_W, 1)}\ \text{N}`)}</div> <div class="eq">${tex(String.raw`E \times ${M.CURL.effort} = ${f(M.CURL_W, 1)} \times ${M.CURL.load} \;\Rightarrow\; E = ${f(M.CURL_E)}\ \text{N}`)}</div> <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CURL.effort}}{${M.CURL.load}} = ${f(M.CURL_MA, 3)}`)}</div> <p>O bíceps puxa com ${f(M.CURL_E / M.CURL_W, 2)} vezes o peso do halter (ignorando o peso do próprio antebraço). A compensação está nos dois arcos da figura: quando o cotovelo flexiona de ${M.CURL_ANG[0]}° a ${M.CURL_ANG[1]}°, a mão percorre ${f(M.CURL_SPEED, 2)} vezes a distância da inserção, no mesmo tempo, e portanto se move ${f(M.CURL_SPEED, 2)} vezes mais rápido. Um pequeno encurtamento do músculo vira um longo e rápido arco da mão: o que um arremesso ou uma raquetada precisa.</p> <p>Os braços são distâncias perpendiculares, então mudam com o ângulo da articulação; estes números valem com o antebraço na horizontal e o bíceps puxando na vertical.</p>`,
    cam: { target: [ST.curl, 7, 0], az: 0, el: 6, dist: 58 }, lit: 'biceps', look: {}, scene: 'curl',
    fig: "Uma rosca bíceps",
  },
];

const pct = p => ({ text: `O percentil ${p} de uma distribuição hipotética de estatura.`, facts: () => [['stature', `${f(M.statureAt(p), 1)} cm`], ['z', f(M.Z[p], 3)]] });
export const PLATES = {
  posbody: { text: "A posição anatômica: a postura de referência para todo termo de direção e de movimento.", facts: () => [['palms', 'forward'], ['feet', "juntos, voltados para a frente"]] },
  dirs: { text: "Pares de termos de direção, lidos a partir da posição anatômica.", facts: () => M.DIRS.map(d => [d.pair.join(' / '), d.is]) },
  plbody: { text: "O corpo, movendo-se em um plano de cada vez.", facts: () => M.PLANES.map(p => [p.name, p.ex]) },
  sagittal: { text: "O plano sagital divide o corpo em esquerda e direita.", facts: () => [['axis', M.PLANES[0].axis], ['movements', M.PLANES[0].moves]] },
  frontal: { text: "O plano frontal divide o corpo em frente e costas.", facts: () => [['axis', M.PLANES[1].axis], ['movements', M.PLANES[1].moves]] },
  transverse: { text: "O plano transverso divide o corpo em parte superior e inferior.", facts: () => [['axis', M.PLANES[2].axis], ['movements', M.PLANES[2].moves]] },
  axis: { text: "O eixo em torno do qual um movimento gira, em ângulo reto com seu plano.", facts: () => M.PLANES.map(p => [p.name, p.axis]) },
  flexbody: { text: "Flexão e extensão, vistas de lado.", facts: s => { const t = M.flexAt(s); return [['joint', t.j.joint], ['movement', t.verb], ['angle', `${Math.round(Math.abs(t.ang))}°`]]; } },
  abbody: { text: "Abdução, adução, rotação e circundução, vistas de frente.", facts: s => { const t = M.abductAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  cone: { text: "Na circundução, a mão traça um círculo; o braço varre um cone.", facts: () => [['combines', "flexão, abdução, extensão, adução"]] },
  otbody: { text: "Movimentos com nomes próprios.", facts: s => { const t = M.otherAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  sqbody: { text: "Um agachamento visto de lado (ângulos ilustrativos).", facts: s => { const t = M.squatAt(s); return [['phase', t.down ? "descendo (excêntrica)" : "subindo (concêntrica)"]]; } },
  joints: { text: "Quadril, joelho e tornozelo: os três se movem no plano sagital.", facts: s => { const t = M.squatAt(s); return [["flexão do quadril", `${Math.round(t.hip)}°`], ["flexão do joelho", `${Math.round(t.knee)}°`], ['dorsiflexion', `${Math.round(t.ankle)}°`]]; } },
  p5: pct(5), p25: pct(25), p50: pct(50), p75: pct(75), p95: pct(95),
  range: { text: "A faixa de projeto usual: do percentil 5 ao 95.", facts: () => [['from', `${f(M.statureAt(5), 1)} cm`], ['to', `${f(M.statureAt(95), 1)} cm`], ['fits', "90% dos usuários"]] },
  ruler: { text: "Estatura em cm.", facts: () => [['mean', `${M.STAT.mean} cm`], ["desvio padrão", `${M.STAT.sd} cm`]] },
  first: { text: `Primeira classe: ${M.CLASSES[0].order}.`, facts: () => [["no corpo", M.CLASSES[0].body], ['MA', "acima ou abaixo de 1"]] },
  second: { text: `Segunda classe: ${M.CLASSES[1].order}.`, facts: () => [["no corpo", M.CLASSES[1].body], ['MA', "sempre acima de 1"]] },
  third: { text: `Terceira classe: ${M.CLASSES[2].order}.`, facts: () => [["no corpo", M.CLASSES[2].body], ['MA', "sempre abaixo de 1"]] },
  beam: { text: `Uma alavanca de ${M.BEAM.len * M.BEAM.cm} cm com uma carga de ${M.BEAM.load} N em uma ponta.`, facts: () => [['load', `${M.BEAM.load} N`]] },
  fulcrum: { text: "O fulcro, deslizando ao longo da barra.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["braço da carga", `${f(x * M.BEAM.cm)} cm`], ['MA', f(M.maAt(x), 2)]]; } },
  forces: { text: "O esforço necessário para equilibrar a carga.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['load', `${M.BEAM.load} N`], ['effort', `${f(M.effortAt(x), 1)} N`]]; } },
  arms: { text: "O braço de esforço (vermelho) e o braço de carga (azul), cada um a partir do fulcro.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["braço do esforço", `${f((M.BEAM.len - x) * M.BEAM.cm)} cm`], ["braço da carga", `${f(x * M.BEAM.cm)} cm`]]; } },
  skull: { text: "A cabeça: seu peso é a carga (hipotético).", facts: () => [['mass', `${M.NECK.kg} kg`], ['weight', `${f(M.NECK_W, 1)} N`]] },
  cervical: { text: "A articulação atlantoccipital, entre o crânio e o atlas: o fulcro.", facts: () => [['class', 'first']] },
  extensors: { text: "Os extensores do pescoço fornecem o esforço.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ["braço do esforço", `${M.NECK.effort} cm`]] },
  neckforces: { text: "Esforço e carga na cabeça.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ['load', `${f(M.NECK_W, 1)} N`]] },
  neckarms: { text: "Os braços de alavanca da cabeça.", facts: () => [["braço do esforço", `${M.NECK.effort} cm`], ["braço da carga", `${M.NECK.load} cm`], ['MA', f(M.NECK_MA)]] },
  calffoot: { text: "O pé como alavanca, girando sobre a base dos dedos.", facts: () => [["braço da carga", `${M.CALF.load} cm`], ['class', 'second']] },
  calfmuscle: { text: "Gastrocnêmio e sóleo, puxando pelo tendão de Aquiles.", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ["braço do esforço", `${M.CALF.effort} cm`]] },
  calfforces: { text: "Esforço e carga em uma elevação de panturrilha com um pé (hipotético).", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ['load', `${f(M.CALF_W)} N`]] },
  calfarms: { text: "Os braços de alavanca do pé.", facts: () => [["braço do esforço", `${M.CALF.effort} cm`], ["braço da carga", `${M.CALF.load} cm`], ['MA', f(M.CALF_MA, 2)]] },
  upperarm: { text: "O braço e o cotovelo: o fulcro.", facts: s => [["ângulo do cotovelo", `${Math.round(M.curlAt(M.U(s, 'curl')))}°`]] },
  forearm: { text: "O antebraço: a alavanca.", facts: () => [["braço da carga", `${M.CURL.load} cm`]] },
  dumbbell: { text: "O halter: a carga (hipotética).", facts: () => [['mass', `${M.CURL.kg} kg`], ['weight', `${f(M.CURL_W, 1)} N`]] },
  biceps: { text: "Bíceps braquial: o esforço, inserido perto do cotovelo.", facts: () => [["braço do esforço", `${M.CURL.effort} cm`], ['effort', `${f(M.CURL_E)} N`]] },
  curlforces: { text: "Esforço e carga com o antebraço na horizontal.", facts: () => [['effort', `${f(M.CURL_E)} N`], ['load', `${f(M.CURL_W, 1)} N`], ['MA', f(M.CURL_MA, 3)]] },
  paths: { text: "Os arcos traçados pela mão e pela inserção do bíceps.", facts: () => [["mão ÷ inserção", `${f(M.CURL_SPEED, 2)} ×`]] },
};
