// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course
// and Exam Description, effective Fall 2026). The CED lists the principles without defining them: the one-line
// meanings here are the book's, in the ordinary studio sense.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const n0 = n => Math.round(n).toLocaleString('en-US');
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const Q = M.MAQ, K = Q.k, BIG = M.scaled(K), MB = M.MOB, T = M.TIP;
const sumTable = `<table class="data"><tr><th>princípio</th><th>o que é</th><th>como aparece em 3-D</th></tr>${M.PRINCIPLES.map(p => `<tr><td><b>${p.name}</b></td><td>${p.gloss}</td><td>${p.how}</td></tr>`).join('')}</table>`;
const scaleTable = `<table class="data"><tr><th></th><th>maquete</th><th>×${K}</th><th>fator</th></tr><tr><td>altura</td><td>${n0(100 * Q.h)} cm</td><td>${f1(BIG.h)} m</td><td>×${K}</td></tr><tr><td>superfície</td><td>${M.MAQ_AREA.toFixed(3)} m²</td><td>${f1(BIG.area)} m²</td><td>×${K * K}</td></tr><tr><td>volume, peso</td><td>${Q.kg} kg</td><td>${n0(BIG.kg)} kg</td><td>×${n0(K ** 3)}</td></tr></table>`;
const comAt = L => f1(M.comX(L)), MIDL = (T.from + M.TIP_L) / 2;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Princípios do design 3-D", sub: "unidade, ritmo, equilíbrio, escala e hierarquia",
    body: `
      <p class="lede">Os elementos são aquilo de que uma escultura é feita: linhas, planos, formas, massas, espaços. Os princípios são o modo como essas partes são organizadas, e a organização é ao que o observador realmente responde.</p>
      <p>Na figura, as mesmas ${M.COMPOSE.parts} formas estão espalhadas num pedestal e depois se juntam numa composição: ${M.COMPOSE.cubes} cubos em fila (repetição), um plano posto sobre eles com uma esfera na ponta (equilíbrio) e uma coluna vermelha alta para onde o olho vai primeiro (ênfase). Nada foi acrescentado. Só a organização mudou.</p>
      <p>O CED nomeia os elementos e os princípios numa só lista, como as habilidades que um portfólio 3-D mostra:</p>
      ${q(`habilidades 3-D: a aplicação de elementos e princípios tridimensionais—${M.CED_LIST}`, 'CED')}
      <p>Os treze depois do ponto e vírgula são os princípios, e este capítulo os toma um a um: unidade e variedade, ritmo e repetição, movimento, proporção, escala, equilíbrio (visual e físico), ênfase e contraste, conexão, justaposição e hierarquia.</p>
      <p>Eles contam. No Sustained Investigation, a linha D (habilidades 2-D/3-D/Drawing) vale ${pc(M.ROW_D.weight)} da seção e, no Selected Works, o critério B pede evidência visual de habilidades 3-D. Não há prova escrita de vocabulário: a evidência está na obra e nas fotografias dela.</p>`,
    cam: { target: [ST.compose, 2.0, 0], az: -14, el: 16, dist: 44 }, lit: 'col', look: {}, scene: 'compose',
    fig: "As mesmas formas, organizadas",
  },
  {
    kicker: '2.1', title: "Unidade e variedade", sub: "um todo, vivo de diferença",
    body: `
      <p class="lede">A <b>unidade</b> é a sensação de que as partes pertencem a uma só obra. A <b>variedade</b> é a diferença que mantém essa obra interessante. Elas se puxam em sentidos opostos, e uma boa peça sustenta as duas.</p>
      <p>A figura percorre um ciclo por três estados, com ${M.UNITY.n} unidades numa grade:</p>
      <ul>
        <li><b>Unidade sem variedade:</b> nove blocos idênticos. Ordenado e sem graça: o olho absorve tudo de uma vez e vai embora.</li>
        <li><b>Unidade com variedade:</b> as alturas mudam e as unidades giram, uma (vermelha) mais que todas, mas mantêm a grade, o material e uma tampa azul em comum. A tampa é o que as une.</li>
        <li><b>Variedade sem unidade:</b> as unidades se espalham e as tampas escorregam. Nada é compartilhado, então nada as mantém juntas.</li>
      </ul>
      <p>Maneiras de construir unidade em 3-D: um só material ou tratamento de superfície em toda a obra, uma forma ou módulo repetido, uma junção constante, uma cor em comum, uma grade ou um eixo. Maneiras de acrescentar variedade: mude tamanho, ângulo, espaçamento, forma, textura ou cor em um desses, mantendo os outros.</p>
      <p>No ateliê: se uma peça parece sem graça, mude uma propriedade de algumas partes. Se parece caótica, faça as partes compartilharem mais uma coisa.</p>`,
    cam: { target: [ST.unity, 1.6, 0], az: -20, el: 28, dist: 42 }, lit: 'caps', look: {}, scene: 'unity',
    fig: "Nove unidades: iguais, variadas, espalhadas",
  },
  {
    kicker: '2.2', title: "Ritmo e repetição", sub: "unidades, intervalos e a batida entre eles",
    body: `
      <p class="lede">A <b>repetição</b> é usar o mesmo elemento de novo. O <b>ritmo</b> é o que a repetição faz com o tempo: quando o olho passa de unidade em unidade, sente uma batida, definida pelos intervalos.</p>
      <p>Na figura, ${M.FINS} aletas estão sobre uma laje. A aleta vermelha é a batida, percorrendo a fileira como o seu olho; as barras azuis no chão são os intervalos. As mesmas aletas formam três ritmos:</p>
      <ul>
        <li><b>Regular:</b> ${M.RHYTHMS[0].text}. Calmo e constante, como uma colunata ou uma cerca.</li>
        <li><b>Alternado:</b> ${M.RHYTHMS[1].text}: uma aleta alta, depois uma baixa, com um vão curto, depois um longo.</li>
        <li><b>Progressivo:</b> ${M.RHYTHMS[2].text}, de ${f1(M.RHYTHMS[2].h(0))} a ${f1(M.RHYTHMS[2].h(M.FINS - 1))} unidades de altura, com os vãos também aumentando. A batida acelera ou cresce e leva o olho numa só direção.</li>
      </ul>
      <p>Em 3-D os intervalos são espaço vazio de verdade, então o ritmo trata tanto do espaço desocupado entre as unidades quanto das próprias unidades. Ao passar por uma fileira de formas, o observador sente o ritmo também no tempo.</p>
      <p>A repetição também é um método de trabalho: módulos fundidos num só molde, a mesma junção usada do começo ao fim, uma só tira dobrada de cinquenta jeitos. Ela constrói unidade a baixo custo, e as variações dentro dela se tornam o interesse.</p>`,
    cam: { target: [ST.rhythm, 1.4, 0], az: -18, el: 16, dist: 44 }, lit: 'beat', look: {}, scene: 'rhythm',
    fig: "Doze aletas, três ritmos",
  },
  {
    kicker: '2.3', title: "Movimento", sub: "real e implícita",
    body: `
      <p class="lede">A escultura pode se mover de dois modos: a própria obra pode se mover, ou pode fazer o olho do observador se mover.</p>
      <ul>
        <li><b>Movimento real:</b> as partes se movem fisicamente, impulsionadas por ar, água, um motor, o toque do observador ou a gravidade. A obra que se move é chamada <b>cinética</b>. Na figura, a hélice vermelha gira em seu eixo, uma volta a cada ${M.VANE_T} segundos.</li>
        <li><b>Movimento implícito:</b> a obra está parada, mas suas linhas, bordas e sequências conduzem o olho por um trajeto. Na figura, a rampa azul em espiral dá ${M.SPIRAL.turns} voltas numa coluna; o ponto azul é o seu olho subindo por ela.</li>
      </ul>
      <p>O movimento implícito vem de diagonais e curvas (mais do que de verticais e horizontais), de uma sequência de formas que muda passo a passo (um ritmo progressivo), de formas que se inclinam ou parecem flagradas no meio de um gesto e de um trajeto que espirala ou envolve, de modo que o observador precisa andar em volta para segui-lo.</p>
      <p>O movimento em 3-D sempre inclui o do próprio observador: uma obra em vulto é vista andando, e cada passo muda o que se vê. É uma das razões pelas quais o Selected Works 3-D pede duas vistas de cada obra.</p>`,
    cam: { target: [ST.movement, 2.6, 0], az: -10, el: 14, dist: 40 }, lit: 'vane', look: {}, scene: 'movement',
    fig: "Uma hélice que gira, uma espiral que conduz",
  },
  {
    kicker: '2.4', title: "Proporção", sub: "partes medidas umas contra as outras e contra o todo",
    body: `
      <p class="lede">A <b>proporção</b> é a relação entre tamanhos dentro de uma obra: a altura de uma parte em relação à sua largura, uma cabeça em relação a um corpo, uma base em relação ao que ela carrega.</p>
      <p>Na figura, um bloco vermelho mantém a largura (chame-a de 1) enquanto sua altura percorre quatro razões, ao lado de um cubo azul de mesma largura:</p>
      <ul>
        ${M.RATIOS.map(r => `<li><b>${r.name}</b>: altura ${f2(r.r)} × a largura.</li>`).join('')}
      </ul>
      <p>O mesmo bloco é lido de modo diferente em cada razão: um cubo é estável e inerte; um bloco com o dobro da altura em relação à largura se ergue; com o triplo, vira um pilar esbelto. A <b>proporção áurea</b>, (1 + √5) ÷ 2 ≈ ${f2(M.PHI)}, é uma proporção que designers usam e discutem há muito tempo; é uma escolha, não uma regra.</p>
      <p>Em 3-D, a proporção tem três dimensões: uma forma pode ser alta e fina de frente e larga de lado. Confira a proporção em mais de uma vista.</p>
      <p>A proporção exagerada ou distorcida também é uma ferramenta: ampliar uma parte (mãos, uma alça, uma base) faz dela o assunto.</p>`,
    cam: { target: [ST.proportion, 2.4, 0], az: -16, el: 14, dist: 34 }, lit: 'block', look: {}, scene: 'proportion',
    fig: "Uma largura, quatro alturas",
  },
  {
    kicker: '2.5', title: "Balança", sub: "tamanho em relação ao corpo e a lei quadrado-cubo",
    body: `
      <p class="lede">A <b>escala</b> é o tamanho em relação a outra coisa e, na escultura, essa outra coisa costuma ser o corpo humano. A proporção está dentro da obra; a escala é a obra diante do observador.</p>
      <p>Uma peça que você segura na mão, uma ao lado da qual você fica e uma por baixo da qual você passa são experiências diferentes, mesmo com as mesmas proporções. Na figura, um observador de ${M.HUMAN} m fica ao lado da obra.</p>
      <p><b>Da maquete ao monumento.</b> Uma <b>maquete</b> é um modelo pequeno de uma obra planejada. Ampliá-la multiplica suas dimensões de modo desigual: os comprimentos pelo fator de escala <i>k</i>, as superfícies por <i>k</i>², o volume (e, no mesmo material, o peso) por <i>k</i>³. Essa é a <b>lei quadrado-cubo</b>. A figura amplia por ×${K} uma maquete maciça inventada de ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm que pesa ${Q.kg} kg:</p>
      ${scaleTable}
      <p>Então ${K} vezes mais alta significa ${K * K} vezes mais superfície para lixar, pintar ou patinar e ${n0(K ** 3)} vezes o peso para sustentar. Uma perna fina que sustenta a maquete não sustentará o monumento: o peso cresce ${n0(K ** 3)}, enquanto a seção da perna, que faz a sustentação, cresce só ${K * K}. Obras grandes são esvaziadas, construídas sobre uma armação ou reprojetadas, em vez de simplesmente ampliadas.</p>`,
    cam: { target: [ST.scale, 3.2, 0], az: -12, el: 10, dist: 36 }, lit: 'maq', look: {}, scene: 'scale',
    fig: "Uma maquete ampliada ×10",
  },
  {
    kicker: '2.6', title: "Equilíbrio visual", sub: "simétrico, assimétrico e radial",
    body: `
      <p class="lede">O <b>equilíbrio</b> é a sensação de equilíbrio entre as partes: nenhum lado parece mais pesado que o outro. Em 3-D ele é visual e físico; esta página trata do visual.</p>
      <p>Na figura, as mesmas sete formas se reorganizam em torno de um eixo azul:</p>
      <ul>
        <li>Equilíbrio <b>simétrico</b> (formal): ${M.BAL[0].text}. Estável, calmo, formal.</li>
        <li>Equilíbrio <b>assimétrico</b> (informal): ${M.BAL[1].text}. Aqui a grande forma vermelha fica perto do eixo de um lado e várias formas pequenas ficam mais longe do outro: um peso grande perto do centro equilibra pesos pequenos longe dele, como numa gangorra.</li>
        <li>Equilíbrio <b>radial</b>: ${M.BAL[2].text}, como raios ou pétalas. Em vulto, ele é lido igual de muitos lados.</li>
      </ul>
      <p>O <b>peso visual</b> não é só tamanho. Uma parte parece mais pesada se é mais escura, mais saturada, mais densa, mais texturizada, mais complexa ou isolada. Uma forma vermelha pequena pode equilibrar uma grande e pálida.</p>
      <p>Uma escultura tem um equilíbrio de cada lado. Gire a obra (ou ande em volta dela) e confira cada vista.</p>`,
    cam: { target: [ST.balance, 1.6, 0], az: -10, el: 30, dist: 50 }, lit: 'lead', look: {}, scene: 'balance',
    fig: "Sete formas, três equilíbrios",
  },
  {
    kicker: '2.7', title: "Equilíbrio físico: o móbile", sub: "peso vezes distância, dos dois lados",
    body: `
      <p class="lede">Uma escultura suspensa fica em equilíbrio quando o efeito de giro do peso de um lado é igual ao do outro. Cada efeito de giro (um <b>torque</b>) é o peso × a distância do ponto de suspensão.</p>
      <p>Na figura (pesos inventados), um peso azul de ${MB.m1} g pende a ${MB.d1} cm à esquerda do pivô. O peso vermelho de ${MB.m2} g começa a ${MB.from} cm à direita e desliza para fora:</p>
      <ul>
        <li>esquerda: ${MB.m1} g × ${MB.d1} cm = ${n0(M.torque(MB.m1, MB.d1))} g·cm;</li>
        <li>direita a ${MB.from} cm: ${MB.m2} g × ${MB.from} cm = ${n0(M.torque(MB.m2, MB.from))} g·cm, pouco demais, e a barra pende para a esquerda;</li>
        <li>direita a ${n0(M.MOB_BAL)} cm: ${MB.m2} × ${n0(M.MOB_BAL)} = ${n0(M.torque(MB.m2, M.MOB_BAL))} g·cm, e a barra fica nivelada.</li>
      </ul>
      <p>A regra: <i>m</i>₁<i>d</i>₁ = <i>m</i>₂<i>d</i>₂, então o ponto de equilíbrio é <i>d</i>₂ = <i>m</i>₁<i>d</i>₁ ÷ <i>m</i>₂. Uma parte leve precisa ficar mais longe; uma parte três vezes mais leve fica três vezes mais longe. Um móbile de vários níveis é equilibrado de baixo para cima: cada barra de baixo, com tudo o que pende dela, vira um só peso na barra de cima.</p>
      <p>O equilíbrio físico também é o equilíbrio assimétrico levado ao pé da letra: o móbile da figura é desigual e nivelado.</p>`,
    cam: { target: [ST.mobile + 0.8, 4.2, 0], az: 0, el: 6, dist: 38 }, lit: 'm2', look: {}, scene: 'mobile',
    fig: "Torques iguais, a barra nivelada",
  },
  {
    kicker: '2.8', title: "Centro de massa sobre a base", sub: "por que uma obra de pé fica de pé, ou tomba",
    body: `
      <p class="lede">Uma escultura independente fica de pé enquanto seu <b>centro de massa</b>, o ponto em que se pode considerar que todo o seu peso age, estiver acima da base. Quando passa da borda da base, a obra tomba.</p>
      <p>Na figura (massas inventadas), um poste de ${T.post} kg fica sobre uma base de ${2 * T.edge} cm de largura, centrado nela. Um braço vermelho, de ${T.perCm} kg por cm, cresce para a direita a partir do topo. O ponto azul é o centro de massa, com um fio de prumo até o chão. Sua distância à linha central é a média das posições das partes ponderada pelas massas:</p>
      <p style="text-align:center"><i>x</i> = (${T.post} × 0 + ${T.perCm}<i>L</i> × <i>L</i>/2) ÷ (${T.post} + ${T.perCm}<i>L</i>)</p>
      <ul>
        <li>braço de ${T.from} cm: <i>x</i> = ${comAt(T.from)} cm, bem dentro da borda de ${T.edge} cm;</li>
        <li>braço de ${n0(MIDL)} cm: <i>x</i> = ${comAt(MIDL)} cm, ainda de pé;</li>
        <li>braço de ${n0(M.TIP_L)} cm: <i>x</i> = ${comAt(M.TIP_L)} cm, exatamente sobre a borda. Mais comprido e tomba.</li>
      </ul>
      <p>Soluções de ateliê, todas elas levam o centro de massa de volta para cima da base ou alargam a base sob ele: uma base mais larga ou mais pesada, um contrapeso do lado oposto, um material mais pesado embaixo e um mais leve em cima, uma ancoragem escondida parafusada no chão.</p>
      <p>Um balanço que parece impossível é um efeito visual forte justamente porque os observadores sentem onde está o peso.</p>`,
    cam: { target: [ST.tip + 1.0, 2.4, 0], az: -8, el: 8, dist: 34 }, lit: 'com', look: {}, scene: 'tip',
    fig: "O centro de massa chega à borda",
  },
  {
    kicker: '2.9', title: "Ênfase e contraste", sub: "o ponto focal e o que o produz",
    body: `
      <p class="lede">A <b>ênfase</b> torna uma parte dominante: o ponto focal para onde o olho vai primeiro. O <b>contraste</b> é uma forte diferença entre partes e é o jeito mais comum de criar ênfase.</p>
      <p>Na figura, ${M.FIELD.n * M.FIELD.n} cubos idênticos não dão ao olho onde pousar. Então um cubo muda, um contraste de cada vez:</p>
      <ul>
        <li><b>cor</b>: ele fica vermelho e já é o ponto focal;</li>
        <li><b>tamanho</b>: ele cresce ×${M.SIZE_K};</li>
        <li><b>forma</b>: ele vira uma esfera entre cubos.</li>
      </ul>
      <p>Cada contraste acrescentado reforça a ênfase. Outros contrastes em 3-D: valor (claro e escuro), textura (polido e áspero), material (vidro e pedra), opacidade e transparência, massa e vazio, quietude e movimento. A posição também cria ênfase: a parte mais alta, mais central ou mais isolada atrai o olho.</p>
      <p>Um ponto focal é claro; vários concorrentes se anulam. Decida o que o observador deve ver primeiro e deixe todo o resto apoiá-lo.</p>`,
    cam: { target: [ST.emphasis, 0.8, 0], az: -18, el: 38, dist: 42 }, lit: 'focal', look: {}, scene: 'emphasis',
    fig: "Um cubo entre vinte e cinco",
  },
  {
    kicker: '2.10', title: "Conexão", sub: "como as partes se unem e se relacionam",
    body: `
      <p class="lede">A <b>conexão</b> é o modo como as partes de uma obra se unem ou se relacionam: fisicamente, onde se encontram, e visualmente, onde o olho as liga.</p>
      <p>Na figura, uma barra e um bloco azul se relacionam de quatro maneiras, uma de cada vez; o vermelho marca a conexão:</p>
      <ul>
        ${M.JOINS.map(j => `<li><b>${j.name}</b>: ${j.text}.</li>`).join('')}
      </ul>
      <p>Cada uma diz uma coisa diferente. Um vão com bordas alinhadas é tenso e leve; o contato é um encontro; a penetração faz de duas formas uma só; uma ponte acrescenta um terceiro elemento que pode ele mesmo carregar significado.</p>
      <p>A junção faz parte da obra. Uma solda visível, uma amarração, um pino ou um encaixe é uma decisão que o observador lê; uma junção escondida faz as partes parecerem ter crescido juntas. As rubricas avaliam uma ideia relacionada, ‘Visual Relationships: connections between the visual components included in a student’s works of art and design’ (CED, terminologia da rubrica), que no seu nível mais forte chamam de síntese.</p>
      <p>Como as junções são feitas na prática (fendas, linguetas, sobreposições, pinos, cola, soldas) está no Capítulo 3.</p>`,
    cam: { target: [ST.connect, 1.6, 0], az: -16, el: 16, dist: 38 }, lit: 'joint', look: {}, scene: 'connect',
    fig: "Alinhadas, em contato, penetrando, ligadas por uma ponte",
  },
  {
    kicker: '2.11', title: "Justaposição", sub: "coisas diferentes, lado a lado",
    body: `
      <p class="lede">A <b>justaposição</b> é pôr coisas diferentes uma ao lado da outra para que a própria diferença se torne o assunto. Cada uma torna a outra mais visível.</p>
      <p>Na figura, um cubo vermelho fica ao lado, um de cada vez, de:</p>
      <ul>
        ${M.PAIRS.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}
      </ul>
      <p>Dois cubos dizem pouco um ao outro. Um cubo ao lado de uma massa mole faz o cubo parecer mais duro e a massa mais mole. Se o cubo for pequeno, a massa parece maior do que é.</p>
      <p>Justaposições comuns em obras 3-D: geométrico e orgânico, áspero e polido, pesado e leve, natural e fabricado, velho e novo, um objeto encontrado e um feito, um material mole numa forma dura. A justaposição difere do contraste na ênfase: o contraste faz uma parte se destacar; a justaposição põe duas coisas em conversa, e o significado vem do par.</p>`,
    cam: { target: [ST.juxta, 1.8, 0], az: -10, el: 12, dist: 38 }, lit: 'geo', look: {}, scene: 'juxta',
    fig: "O que fica ao lado do quê",
  },
  {
    kicker: '2.12', title: "Hierarquia", sub: "uma ordem de importância",
    body: `
      <p class="lede">A <b>hierarquia</b> ordena as partes: qual o observador vê primeiro, segundo e por último. A ênfase escolhe um ponto focal; a hierarquia ordena tudo.</p>
      <p>Na figura, três níveis sobem na ordem em que o olho os lê:</p>
      <ul>
        ${M.LEVELS.map(l => `<li><b>${l.name}</b> (${l.n}): ${l.text}.</li>`).join('')}
      </ul>
      <p>As ferramentas da hierarquia são os outros princípios: escala (maior vale mais), posição (mais alta, central, elevada num degrau, mais perto da frente), contraste (a forma vermelha), isolamento e detalhe (a parte mais trabalhada vale mais). O degrau sob a forma dominante funciona como um pequeno pedestal: elevar algo diz que ele importa.</p>
      <p>Confira a hierarquia de uma obra perguntando a um colega onde ele olhou primeiro, segundo e terceiro. Se a resposta não for a ordem que você pretendia, mude o tamanho, a posição ou o contraste das partes.</p>`,
    cam: { target: [ST.hierarchy, 2.0, 0], az: -14, el: 18, dist: 42 }, lit: 'dominant', look: {}, scene: 'hierarchy',
    fig: "Dominante, subdominante, subordinada",
  },
  {
    kicker: '2.13', title: "Os treze princípios, como evidência", sub: "o que a linha D e o critério B procuram",
    body: `
      <p class="lede">Os princípios são um vocabulário para decisões. O portfólio avalia as decisões, como evidência visual na obra.</p>
      ${sumTable}
      ${q("Making work that shows visual evidence of skills is a goal of the AP 2-D Art and Design, AP 3-D Art and Design, and AP Drawing portfolios.", 'CED')}
      <p>A linha D do Sustained Investigation, ${pc(M.ROW_D.weight)} da seção, usa estas regras de decisão:</p>
      ${q("Does the visual evidence include some works with good (proficient) skills? If no, award 1 point. If yes, move to criteria for score point 2. Does the visual evidence include some works with advanced (highly developed) skills? If no, award 2 points. If yes, move to criteria for score point 3. Does the visual evidence across all works include a range of good to advanced skills? If no, award 2 points. If yes, award 3 points.", "CED, rubrica do Sustained Investigation, linha D")}
      <p>A figura ilumina cada princípio na sua vez. No ateliê, escolha alguns para reforçar de propósito em cada peça e fotografe a obra para que a evidência apareça.</p>`,
    cam: { target: [ST.summary, 1.2, 0], az: -8, el: 26, dist: 40 }, lit: 'current', look: {}, scene: 'summary',
    fig: "Treze princípios",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const unity = s => M.unityStep(M.U(s, 'unity'));
const rh = s => M.RHYTHMS[M.rhythmAt(s).k];
const k = s => M.scaleK(M.U(s, 'scale'));
const d2 = s => M.mobD(M.U(s, 'mobile'));
const L = s => M.armL(M.U(s, 'tip'));
export const PLATES = {
  plinth0: { text: "O pedestal: o chão em que a obra está e parte da apresentação dela.", facts: () => [["formas sobre ele", `${M.COMPOSE.parts}`]] },
  col: { text: "A coluna: a mais alta, vermelha, numa ponta. Ênfase, por tamanho, cor e posição ao mesmo tempo.", facts: () => [['principle', 'emphasis']] },
  cubes: { text: "Três cubos iguais com espaçamento igual: repetição e ritmo regular.", facts: () => [['units', `${M.COMPOSE.cubes}`], ['principle', 'repetition']] },
  plane: { text: "Um plano apoiado sobre os cubos, carregando a esfera: o equilíbrio da composição.", facts: () => [['principle', 'balance']] },
  ball: { text: "A esfera: uma forma redonda entre formas retas e um peso na ponta do plano.", facts: () => [['principle', "equilíbrio, contraste"]] },
  units: { text: "Nove unidades numa só grade. Suas alturas e ângulos variam; a grade as mantém juntas até ser rompida.", facts: s => [['now', unity(s)], ['units', `${M.UNITY.n}`]] },
  accent: { text: "A unidade mais variada: a mais alta e a mais girada. A variedade é mais forte aqui.", facts: () => [['height', `${f1(Math.max(...M.UNITY.h))} (base ${f1(M.UNITY.base)})`]] },
  caps: { text: "A tampa em comum: um elemento que toda unidade tem. Enquanto ela fica, as unidades variadas ainda são lidas como uma só obra.", facts: s => [['now', unity(s)]] },
  fins: { text: "Doze aletas: uma unidade, repetida. Suas alturas e intervalos definem o ritmo.", facts: s => [['rhythm', rh(s).name], ['', rh(s).text]] },
  beat: { text: "A batida: onde o olho está ao percorrer a fileira.", facts: s => [['rhythm', rh(s).name]] },
  intervals: { text: "Os intervalos: os espaços vazios entre as unidades, tão parte do ritmo quanto as aletas.", facts: s => { const l = M.LAYOUTS[M.rhythmAt(s).k]; return [["primeiro vão", f2(l[1].x - l[0].x)], ["último vão", f2(l[M.FINS - 1].x - l[M.FINS - 2].x)]]; } },
  vane: { text: `A hélice: movimento real. A obra cinética se move fisicamente, aqui uma volta a cada ${M.VANE_T} segundos.`, facts: () => [["uma volta", `${M.VANE_T} s`], ['kind', "real (cinético)"]] },
  spiral: { text: "A rampa em espiral: movimento implícito. Nada se move, mas a curva leva o olho para cima e em volta.", facts: () => [['turns', `${M.SPIRAL.turns}`], ['kind', 'implied']] },
  block: { text: "O bloco: uma largura, quatro alturas. A proporção é a razão, não o tamanho.", facts: s => [["altura : largura", `${f2(M.propAt(s).r)} : 1`]] },
  ref: { text: "Um cubo de mesma largura: a referência 1 : 1.", facts: () => [['ratio', '1 : 1']] },
  maq: { text: "A maquete ampliada. O comprimento cresce por k, a superfície por k², o volume e o peso por k³.", facts: s => { const S = M.scaled(k(s)); return [['k', f1(k(s))], ['height', `${f2(S.h)} m`], ['surface', `${f2(S.area)} m²`], ['weight', `${n0(S.kg)} kg`]]; } },
  orig: { text: `A maquete: um estudo maciço inventado, ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm.`, facts: () => [['height', `${n0(100 * Q.h)} cm`], ['weight', `${Q.kg} kg`]] },
  viewer: { text: "Um observador: o corpo contra o qual toda obra é medida.", facts: () => [['height', `${M.HUMAN} m`]] },
  forms: { text: "Seis formas menores, reorganizadas em torno do eixo.", facts: s => [['now', M.BAL[M.balAt(s).k].name]] },
  lead: { text: "A maior forma: a parte de aparência mais pesada, que as outras equilibram.", facts: s => [['now', M.BAL[M.balAt(s).k].name], ['', M.BAL[M.balAt(s).k].text]] },
  axis: { text: "O eixo de equilíbrio: a linha em torno da qual os pesos visuais se equilibram.", facts: () => [['kinds', "simétrico, assimétrico, radial"]] },
  beam: { text: "A barra pende de um só pivô. Ela fica nivelada quando os torques dos dois lados são iguais.", facts: s => [['left', `${n0(M.torque(MB.m1, MB.d1))} g·cm`], ['right', `${n0(M.torque(MB.m2, d2(s)))} g·cm`]] },
  m1: { text: `O peso fixo, um peso inventado de ${MB.m1} g a ${MB.d1} cm.`, facts: () => [['torque', `${MB.m1} × ${MB.d1} = ${n0(M.torque(MB.m1, MB.d1))} g·cm`]] },
  m2: { text: "O peso deslizante: mais leve, por isso precisa pender mais longe.", facts: s => [['distance', `${f1(d2(s))} cm`], ['torque', `${n0(M.torque(MB.m2, d2(s)))} g·cm`], ["equilibra a", `${n0(M.MOB_BAL)} cm`]] },
  post: { text: "O poste e sua base. A borda da base é o limite que o centro de massa não deve ultrapassar.", facts: () => [['post', `${T.post} kg`], ["borda da base", `${T.edge} cm do centro`]] },
  arm: { text: "O braço, crescendo para fora e levando consigo o centro de massa.", facts: s => [['length', `${f1(L(s))} cm`], ['mass', `${f2(T.perCm * L(s))} kg`]] },
  com: { text: "O centro de massa, com seu fio de prumo. Sobre a base, a obra fica de pé; além da borda, tomba.", facts: s => [["do centro", `${f1(M.comX(L(s)))} cm`], ['edge', `${T.edge} cm`], ["tomba além de", `${n0(M.TIP_L)} cm de braço`]] },
  field: { text: "O campo: cubos idênticos, sem contraste, sem ponto focal.", facts: () => [['cubes', `${M.FIELD.n * M.FIELD.n}`]] },
  focal: { text: "O ponto focal: o único cubo que difere, por cor, depois por tamanho, depois por forma.", facts: s => [['now', M.emphStep(M.U(s, 'emphasis'))]] },
  partA: { text: "A barra: a parte que se move ao encontro do bloco.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name]] },
  partB: { text: "O bloco: a segunda parte.", facts: () => [["maneiras de se relacionar", `${M.JOINS.length}`]] },
  joint: { text: "A conexão: uma junção onde as partes se tocam ou se penetram, um vão onde há uma ponte.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name], ['', M.JOINS[M.joinAt(s).k].text]] },
  geo: { text: "O cubo: geométrico. Ao lado de uma massa orgânica, parece mais duro e mais exato.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  organic: { text: "A massa orgânica: irregular e arredondada, o oposto do cubo.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  dominant: { text: "A forma dominante: a maior, elevada, central e vermelha. Vista primeiro.", facts: () => [['level', "1 de 3"]] },
  subdominant: { text: "As formas subdominantes: de tamanho médio, ao lado da dominante. Vistas em segundo lugar.", facts: () => [['level', "2 de 3"], ['forms', `${M.LEVELS[1].n}`]] },
  subordinate: { text: "As formas subordinadas: pequenas, baixas, nas bordas. Vistas por último.", facts: () => [['level', "3 de 3"], ['forms', `${M.LEVELS[2].n}`]] },
  pedestals: { text: "Os treze princípios na ordem do CED.", facts: () => [['principles', `${M.PRINCIPLES.length}`]] },
  current: { text: "O princípio iluminado agora.", facts: s => { const p = M.PRINCIPLES[M.sumAt(s).k]; return [['principle', p.name], ["o que é", p.gloss], ["em 3-D", p.how]]; } },
};
