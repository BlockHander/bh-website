// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design Course and Exam
// Description (effective Fall 2026) in its own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const [A, B, C, D] = M.ROWS, P1 = M.DRAFTS[0], P2 = M.DRAFTS[1], EX = M.PLAN[M.EX_I];
const rules = row => `<ul>${row.gates.map((g, i) => `<li>${g.q.replace(/ AND /g, ' <b>and</b> ')} Se não, <b>${g.no}</b>.${i === row.gates.length - 1 ? " Se sim, <b>3</b>." : ''}</li>`).join('')}</ul>`;
const fieldTable = `<table class="data"><tr><th>campo, para cada imagem</th><th>limite</th><th>imagem ${M.EX_I + 1} (hipotética)</th></tr>${M.FIELDS.map(([n, max]) => `<tr><td>${n}</td><td>${max} caracteres</td><td>${M.EX_LEN[n]}</td></tr>`).join('')}<tr><td>Size (altura × largura × profundidade)</td><td>em polegadas</td><td>${M.sizeStr(EX)}</td></tr></table>`;
const planTable = `<table class="data"><tr><th></th><th>imagem (hipotética)</th><th>tipo</th><th>tamanho</th></tr>${M.PLAN.map((p, i) => `<tr><td>${i + 1}</td><td>${p.what}</td><td>${p.kind}</td><td>${M.sizeStr(p)}</td></tr>`).join('')}</table>`;
const rowTable = `<table class="data"><tr><th>linha</th><th>critério</th><th>habilidades</th><th>peso</th><th>nota</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>${r.skills}</td><td>${pc(r.weight)}</td><td>1–3</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "The Sustained Investigation", sub: "prática, experimentação e revisão, com pontuação",
    body: `
      <p class="lede">A metade maior da sua nota de AP 3-D Art and Design é uma longa pesquisa feita em material: ${M.N_IMAGES} imagens, guiadas por uma pergunta que você mesmo escolheu.</p>
      ${q("Sustained Investigation is work united by a single guiding inquiry. It involves practice, experimentation, and revision using materials, processes, and ideas.", "CED, seção Sustained Investigation")}
      <p>Não há prova escrita. O portfólio tem duas seções: o <b>Sustained Investigation</b> vale ${pc(M.SHARE.si)} da nota total e o <b>Selected Works</b> ${pc(M.SHARE.sw)} (Capítulo 6). O Sustained Investigation pede ‘15 digital images of works of art and process documentation that demonstrate sustained investigation through practice, experimentation, and revision.’</p>
      <p>Na figura, as ${M.N_IMAGES} imagens de uma investigação inventada sobem uma de cada vez, e um fio vermelho, a investigação, passa por todas elas. Algumas são obras prontas, algumas são documentação do processo (cartões azuis: testes, esboços) e duas são detalhes em close.</p>
      <p>Este capítulo trata do que enviar e do que escrever para cada imagem; do que significam <b>prática</b>, <b>experimentação</b> e <b>revisão</b>; de como organizar a sequência das imagens; das duas propostas de escrita; das quatro linhas da rubrica e suas regras de decisão; e das regras sobre autoria e IA.</p>
      <p>O trabalho pode levar mais de um ano letivo: o CED diz que as obras do portfólio ‘may be produced in art classes or on the student’s own time and may cover a period of time longer than a single school year.’</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: -3, el: 4, dist: 84 }, lit: 'thread', look: {}, scene: 'wall',
    fig: "Quinze imagens, uma indagação",
  },
  {
    kicker: "SI", title: "O que enviar e o que escrever para cada imagem", sub: "15 imagens; materiais, processos, ferramentas digitais, tamanho, citação",
    body: `
      <p class="lede">No Sustained Investigation de AP 3-D Art and Design, os estudantes devem enviar ${M.N_IMAGES} imagens digitais que demonstrem:</p>
      <ul>
        <li>Investigação sustentada por meio de prática, experimentação e revisão</li>
        <li>Investigação sustentada de materiais, processos e ideias</li>
        <li>Síntese de materiais, processos e ideias</li>
        <li>Habilidades 3-D</li>
      </ul>
      <p>Para <b>cada imagem</b> você preenche cinco campos. Os limites de caracteres incluem espaços. A figura os preenche para a imagem ${M.EX_I + 1} da investigação inventada e mede a obra com três hastes vermelhas:</p>
      ${fieldTable}
      <p>Processes tem mais espaço: ${M.FIELDS[1][1]} caracteres aqui, contra ${M.SW_PROCESSES} no Selected Works. Use-o para dizer o que você fez e em que ordem, com números onde ajudarem (quantas unidades, que ângulo).</p>
      ${q("For images that document process or show detail, students should enter “N/A” for size … For digital and virtual work, students should enter the size of the intended visual display.", "CED, AP 3-D Art and Design Portfolio Exam")}
      <p>Se você usou material de origem preexistente, deve identificar e citar a fonte nos campos escritos adequados. O CED também pede que ‘Documentation should make clear the student’s role in developing, manipulating, and transforming materials and processes throughout the investigation.’</p>`,
    cam: { target: [ST.fields + 0.5, 3.8, 0], az: -8, el: 8, dist: 60 }, lit: 'card', look: {}, scene: 'fields',
    fig: "Cinco campos por imagem",
  },
  {
    kicker: '5.2', title: "Praticar", sub: "o mesmo material, processo ou ideia, de novo e de novo",
    body: `
      <p class="lede">The first of the three activities the whole section is scored on.</p>
      ${q("Practice is repeatedly using a material, process, or idea over a period of time. Practice should support learning and development.", 'CED')}
      <p>In the figure, a made-up student builds the same coil vessel ${M.WOB.length} times, ${M.COILS} coils each. The newest attempt is red. The coils wander less each time: about ±${M.WOB[0]} mm on the first attempt, ±${M.WOB[M.WOB.length - 1]} mm on the last.</p>
      <p>Practice in 3-D work looks like this: the same joint glued ten times until it holds, a run of cylinders thrown on the wheel, a weld bead laid over and over. On its own it can look like repetition. What makes it evidence is <b>visible change</b>: line the attempts up so a viewer can see the skill develop.</p>
      <p>The CED lists what practice, experimentation and revision can do: ‘Develop understanding of and skills using particular components’, ‘Lead to refinement, distillation, elaboration, and discovery’, and ‘Guide and further investigation, leading to discovery, transformation, and in-depth exploration’.</p>`,
    cam: { target: [ST.practice, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'attempt', look: {}, scene: 'practice',
    fig: "O mesmo vaso, cinco vezes",
  },
  {
    kicker: '5.3', title: "Experimentação", sub: "e se …?",
    body: `
      <p class="lede">A prática repete; a experimentação muda algo para descobrir o que acontece.</p>
      ${q("Experimentation is testing a material, process, or idea. An experiment can begin with a question as simple as <i>What if . . . ?</i> Experimenting involves trying something different. Results can be surprising, sparking new ways of thinking about and using components.", 'CED')}
      <p>Na figura, uma forma empilhada simples é testada de três modos, enquanto uma cópia azul, o controle, continua como estava:</p>
      <ul>${M.TESTS.map(t => `<li><b>${t.q}</b>${t.key === 'layer' ? " As camadas se afastam e a forma vira um conjunto de planos flutuantes." : t.key === 'void' ? " Um tampão desliza para fora e o espaço desocupado se abre através da massa." : ` Cada camada gira um pouco mais, até ${t.deg}° no topo, e o bloco vira uma torção.`}</li>`).join('')}</ul>
      <p>Mude uma coisa de cada vez quando puder, para saber o que causou o resultado, e guarde os testes mesmo quando falharem: um teste que falhou e levou a um novo rumo é uma forte evidência visual. Em obras 3-D, os experimentos testam materiais (a mesma forma em argila, arame, cartão), processos (entalhada em vez de construída) ou ideias (a mesma forma em escala humana).</p>`,
    cam: { target: [ST.experiment + 0.2, 2.6, 0], az: -6, el: 14, dist: 66 }, lit: 'tests', look: {}, scene: 'experiment',
    fig: "E se …?",
  },
  {
    kicker: '5.4', title: "Revisão", sub: "reunir o estado real e o estado desejado",
    body: `
      <p class="lede">Revision is the third activity: changing a work, or an idea, after looking hard at it.</p>
      ${q("Practice and experimentation often include revision to modify, clarify, or reimagine works and ideas. Revision can be spontaneous, quick changes made during the working process. Revision can be methodical, complex, substantial changes made after stopping to evaluate work. Revision is often based on bringing together actual and desired states of work. It can include consideration of relationships of materials, processes, and ideas.", 'CED')}
      <p>In the figure, the red stack is the <b>actual state</b> of a work: it leans. The blue ghost is the <b>desired state</b>: the same blocks balanced. First come three <b>spontaneous</b> revisions, small nudges made while working, each closing about ${pc(M.QUICK)} of the gap. Then the work stops to be evaluated, and one <b>methodical</b> revision, a substantial change, brings the two together.</p>
      <p>To show revision in the portfolio, show both states: the version before and the version after, or a process image of the change being made. The CED adds that ‘Feedback on practice, experimentation, and revision can provide insight about the effects of those activities’: a critique is often what starts a methodical revision.</p>`,
    cam: { target: [ST.revise, 3.2, 0], az: -8, el: 10, dist: 46 }, lit: 'actual', look: {}, scene: 'revise',
    fig: "Real, depois desejado",
  },
  {
    kicker: '5.5', title: "Como uma investigação se desenvolve em 15 imagens", sub: "sequência, documentação do processo e detalhes",
    body: `
      <p class="lede">The ${M.N_IMAGES} images are read together, so their order is part of the argument.</p>
      ${q("There is no required order; images should be presented to best demonstrate sustained investigation through practice, experimentation, and revision using materials, processes, and ideas.", "CED, informações adicionais sobre a seção Sustained Investigation")}
      <p>In the figure, the made-up investigation is laid out in the studio in the order it is submitted: ${M.COUNT.work} works, ${M.COUNT.process} process images (blue) and ${M.COUNT.detail} details (ink lenses). The column grows, twists, leans, is rebalanced and finally hangs from a single wire.</p>
      ${planTable}
      <ul>
        <li><b>Process documentation</b> ‘may include any studies or exploratory materials the student used, provided they clearly demonstrate the student’s authorship and development of ideas, materials, and processes.’ The rubric reads it with the same criteria as finished works.</li>
        <li><b>Details</b> ‘should be submitted only when it is important to see a close-up view of a work as evidence of practice, experimentation, and revision or of skillful synthesis of materials, processes, and ideas.’ Here: the creases, and where the column meets its base.</li>
      </ul>
      <p>The CED says documentation ‘should include visual evidence of practice, experimentation, and revision and of their effects.’ A sequence that shows cause and then effect (the load test, then the stronger column) does that.</p>`,
    cam: { target: [ST.path, 2.6, 0], az: -2, el: 16, dist: 100 }, lit: 'cursor', look: {}, scene: 'path',
    fig: "A investigação, em ordem",
  },
  {
    kicker: '5.6', title: "Proposta de escrita 1: a investigação", sub: `${M.PROMPT_MAX} caracteres, incluindo espaços`,
    body: `
      <p class="lede">The first of two written responses for the whole section. It feeds row A of the rubric.</p>
      ${q("Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes. (850 characters maximum, including spaces)", "CED, proposta de escrita 1")}
      <p>The rubric defines <b>inquiry</b> as ‘the intentional process of questioning to guide exploration and discovery over time’, and a <b>theme</b> as ‘the subject of a body of work’. A theme (‘nature’, ‘my family’) is not an inquiry. The made-up investigation’s inquiry is a question you can only answer by making things:</p>
      ${q(M.INQUIRY, "a investigação de exemplo (hipotética)")}
      <p>The CED suggests you ‘Reflect on the questions or inquiry that were initially formulated, and on how they changed as the sustained investigation took place’ and ‘Use clear, concise words to identify questions or inquiry that guided the work’. The CED notes the inquiry ‘is typically formulated at the beginning of portfolio development’ and based on ‘their own experiences and ideas’.</p>
      <p>In the figure (red meter, one block per ${M.CELL} characters): a first draft of ${P1.draft} characters is ${P1.draft - M.PROMPT_MAX} over the limit, and is cut to ${P1.final}.</p>`,
    cam: { target: [ST.writing, 3.6, 0], az: -4, el: 8, dist: 58 }, lit: 'prompt1', look: {}, scene: 'writing',
    fig: "Proposta 1, cortada para caber",
  },
  {
    kicker: '5.7', title: "Proposta de escrita 2: como ela se desenvolveu", sub: `${M.PROMPT_MAX} caracteres, incluindo espaços`,
    body: `
      <p class="lede">The second response explains the development the images show. It feeds row B.</p>
      ${q("Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use. (850 characters maximum, including spaces)", "CED, proposta de escrita 2")}
      <p>The CED gives a plan for it:</p>
      ${q("Consider writing about what was done, how it was done (practice, experimentation, and revision in relation to questions), and why it was done (to conduct a sustained investigation through art and design)", 'CED')}
      <ul>
        <li>Name the activity: which images are practice, which experiments, which revisions.</li>
        <li>Point at the images by number, so the writing and the visual evidence meet (‘Consider connections between the words within the description and visual evidence’).</li>
        <li>If you used digital tools or AI, say what you decided, not what the tool made.</li>
      </ul>
      <p>‘Responses are not evaluated for correct spelling, grammar, or punctuation.’ They are evaluated for whether they are related to the images and address the prompt.</p>
      <p>In the figure (blue meter): a draft of ${P2.draft} characters, ${P2.draft - M.PROMPT_MAX} over, revised to ${P2.final}.</p>`,
    cam: { target: [ST.writing, 3.0, 0], az: 4, el: 8, dist: 58 }, lit: 'prompt2', look: {}, scene: 'writing',
    fig: "Proposta 2, cortada para caber",
  },
  {
    kicker: "SI", title: "Linha A: Indagação", sub: `${pc(A.weight)} da seção; evidência escrita e visual`,
    body: `
      <p class="lede">A linha A pergunta se existe uma investigação de verdade e se ela aparece na obra.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Written evidence does not identify an inquiry.</td><td>Written evidence identifies an inquiry AND Visual evidence demonstrates exploration of the inquiry.</td><td>Written evidence identifies an inquiry, AND Visual evidence demonstrates the inquiry, AND The inquiry guides the development of the sustained investigation.</td></tr></table>
      <p>As regras de decisão, lidas em ordem depois da proposta 1:</p>
      ${rules(A)}
      ${q("Uma pergunta ou afirmação que apenas identifica um tema ou assunto não é uma indagação.", "CED, regras de decisão da linha A")}
      <p>Na figura, cada linha da rubrica é uma faixa de portões, um portão por regra de decisão. Um portfólio inventado (vermelho) percorre a faixa; no primeiro ‘não’, uma barra cai sobre o portão e o portfólio fica com a nota daquela regra. Três portfólios passam em sequência, terminando em 1, 2 e 3.</p>
      <p>‘Guides’ tem definição própria: ‘the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change’. A mudança visível, ao longo das imagens, é o que leva um 2 a um 3.</p>`,
    cam: { target: [ST.rubric, 8.8, 0], az: -3, el: 6, dist: 76 }, lit: 'rowA', look: {}, scene: 'rubric',
    fig: "Linha A: os portões",
  },
  {
    kicker: "SI", title: "Linha B: Practice, Experimentation, and Revision", sub: `${pc(B.weight)} da seção; evidência escrita e visual`,
    body: `
      <p class="lede">A linha B avalia o próprio desenvolvimento: as imagens, depois a proposta 2.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Visual evidence of practice, experimentation, and revision does not relate to a sustained investigation.</td><td>Visual and written evidence of practice, experimentation, and revision relates to a sustained investigation.</td><td>Visual evidence of practice, experimentation, and revision demonstrates development of the sustained investigation. AND Written evidence describes ways the sustained investigation developed through practice, experimentation, and revision.</td></tr></table>
      <p>As regras de decisão:</p>
      ${rules(B)}
      <p>Note que tanto a evidência visual quanto a escrita são verificadas duas vezes. Uma escrita que não se relaciona com a investigação mantém a linha em 1 mesmo com imagens fortes; e um 3 exige tanto imagens que mostrem desenvolvimento quanto uma escrita que o descreva.</p>
      <p>Desenvolvimento é ‘the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)’. Quinze boas obras que nunca mudam não o mostram.</p>`,
    cam: { target: [ST.rubric, 7.6, 0], az: -3, el: 6, dist: 76 }, lit: 'rowB', look: {}, scene: 'rubric',
    fig: "Linha B: os portões",
  },
  {
    kicker: "SI", title: "Linhas C e D: síntese e habilidades 3-D", sub: `${pc(C.weight)} e ${pc(D.weight)} da seção; evidência visual`,
    body: `
      <p class="lede">As duas últimas linhas são lidas a partir das imagens.</p>
      <p><b>Linha C: Materials, Processes, and Ideas.</b> 1: ‘Little to no evidence of visual relationships among materials, processes, and ideas.’ 2: ‘Visual relationships among materials, processes, and ideas are evident.’ 3: ‘Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.’</p>
      ${rules(C)}
      ${q("In this row, written evidence is not scored but reading student responses may inform the evidence of visual relationships.", "CED, regras de decisão da linha C")}
      <p><b>Síntese</b> é ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.’ No exemplo, o processo de dobra, o papel e a ideia de ausência de peso apontam todos para o mesmo lado.</p>
      <p><b>Linha D: habilidades 3-D.</b> 1: ‘Visual evidence of rudimentary and moderate’ skills; 2: ‘moderate and good’; 3: ‘good and advanced’. As palavras da própria rubrica: rudimentary é ‘emerging or undeveloped’, moderate ‘adequate’, good ‘proficient’, advanced ‘highly developed’.</p>
      ${rules(D)}
      <p>As habilidades 3-D são ‘the application of three-dimensional elements and principles’, a lista dos Capítulos 1 e 2. Na figura, as linhas C e D passam seus próprios portfólios por seus próprios portões.</p>`,
    cam: { target: [ST.rubric, 5.0, 0], az: -3, el: 6, dist: 76 }, lit: 'rowC', look: {}, scene: 'rubric',
    fig: "Linhas C e D",
  },
  {
    kicker: "SI", title: "As quatro linhas juntas", sub: "cada uma de 1 a 3, avaliada por si, depois ponderada",
    body: `
      <p class="lede">Quem avalia dá uma nota a cada linha separadamente; as quatro notas não precisam coincidir.</p>
      ${q("When applying the rubric, score each row independently using the rubric criteria, decision rules, and the preponderance of evidence.", "CED, rubrica do Sustained Investigation, notas gerais de avaliação")}
      <ul>
        <li>‘Portfolios may include both finished works and process documentation; evaluate all images using the same criteria.’</li>
        <li>‘Begin with score point 1 and apply decision rules as written.’</li>
        <li>‘Scores may differ across rows.’</li>
      </ul>
      <p>As linhas não pesam igual. ‘The final score for the Sustained Investigation section is calculated based on the relative weight of each of the four scoring criteria’:</p>
      ${rowTable}
      <p>As linhas B e C carregam ${pc(B.weight + C.weight)} entre as duas: desenvolvimento e síntese pesam mais do que a declaração da investigação ou a habilidade isoladas. Na figura, as quatro faixas correm ao mesmo tempo, e o mesmo portfólio pode cair em notas diferentes em linhas diferentes.</p>
      <p>O College Board não divulga como as notas das linhas e a nota do Selected Works viram a nota final do AP de 1 a 5, então nenhuma conversão é dada aqui.</p>`,
    cam: { target: [ST.rubric, 6.8, 0], az: 0, el: 4, dist: 82 }, lit: 'sheet', look: {}, scene: 'rubric',
    fig: "Quatro linhas, quatro notas",
  },
  {
    kicker: "SI", title: "Autoria e a política de IA", sub: "o que é permitido, o que não é e o que você deve citar",
    body: `
      <p class="lede">A partir do outono de 2026, a rubrica define onde a IA pode e não pode aparecer.</p>
      <p><b>Permitido</b>:</p>
      <ul>
        <li>‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).’</li>
        <li>‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’</li>
      </ul>
      <p><b>Não permitido</b>:</p>
      <ul>
        <li>‘Use of generative AI tools to create final submitted artwork is prohibited.’</li>
        <li>Recursos de IA generativa embutidos em programas de edição também são proibidos na obra final enviada: qualquer recurso que gere ou insira conteúdo novo conta como generativo.</li>
      </ul>
      <p>Na figura, uma ferramenta generativa (azul) visita cada etapa inicial e é barrada antes da obra final (vermelha), que é só do estudante.</p>
      <p><b>Cite e descreva.</b> ‘Any use of preexisting source material—including imagery generated by tools or systems—must be cited.’ As duas propostas perguntam como você usou IA; ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’ Se há imagem de IA generativa na obra final, os avaliadores ‘do not credit it as evidence and score only the student-authored portions of the images’; e ‘Process documentation alone does not establish authorship of the images’.</p>
      <p>Ao enviar, você declara:</p>
      ${q("Afirmo que todas as obras deste portfólio foram feitas por mim e que estas imagens representam com fidelidade o meu trabalho real.", "CED, AP Art and Design Student Artistic Integrity Agreement")}
      <p>A mesma obra não pode ser enviada a mais de um AP Art and Design Portfolio Exam, e usar ferramentas de IA generativa na obra final enviada é uma das violações pelas quais o College Board pode cancelar uma nota.</p>`,
    cam: { target: [ST.ai, 4.8, 0], az: -4, el: 10, dist: 74 }, lit: 'final', look: {}, scene: 'ai',
    fig: "IA no processo, não na obra",
  },
  {
    kicker: "SI", title: "O Sustained Investigation, numa página", sub: "o que fazer, escrever e conferir",
    body: `
      <p class="lede">${M.N_IMAGES} imagens, duas propostas de ${M.PROMPT_MAX} caracteres, quatro linhas: ${pc(M.SHARE.si)} do portfólio.</p>
      <ul>
        <li><b>A investigação</b>: uma pergunta sobre materiais, processos e ideias que só se responde fazendo; não um tema. Em geral definida no começo, refinada ao longo do caminho.</li>
        <li><b>Prática</b> (repetir), <b>experimentação</b> (e se …?), <b>revisão</b> (espontânea ou metódica, do real ao desejado): torne as três visíveis.</li>
        <li><b>As imagens</b>: obras e documentação do processo, na ordem que melhor mostra o desenvolvimento; detalhes só quando o close for evidência.</li>
        <li><b>Cada imagem</b>: materials ${M.FIELDS[0][1]}, processes ${M.FIELDS[1][1]}, digital tools ${M.FIELDS[2][1]}, citation ${M.FIELDS[3][1]} caracteres; tamanho a × l × p em polegadas, ou N/A para imagens de processo e de detalhe.</li>
        <li>A <b>proposta 1</b> identifica a investigação (linha A); a <b>proposta 2</b> descreve o desenvolvimento (linha B).</li>
        <li><b>A rubrica</b>: A ${pc(A.weight)}, B ${pc(B.weight)}, C ${pc(C.weight)}, D ${pc(D.weight)}; cada linha de 1 a 3, avaliada de forma independente a partir da nota 1.</li>
        <li><b>Autoria</b>: sem IA generativa na obra final; cite todo material preexistente, inclusive imagens de IA, e transforme-o de forma observável.</li>
      </ul>
      <p>O trabalho é enviado pelo AP Digital Portfolio, que abre em agosto de cada ano. Fotografe cada peça com boa luz, em foco, sobre fundo liso: o CED alerta que imagens ‘unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success’. O prazo de 2027 é ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: 3, el: 4, dist: 84 }, lit: 'images', look: {}, scene: 'wall',
    fig: "A investigação inteira",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wallK = s => M.wallCount(M.U(s, 'wall'));
const rub = (s, row) => { const { k, u } = M.rubAt(s); return M.tokenAt(row, k, u); };
const rowPlate = row => ({ text: `Linha ${row.key}, ${row.name}: um portão por regra de decisão. No primeiro ‘não’, o portfólio fica com a nota daquela regra; passando por todos os portões, 3.`, facts: s => { const t = rub(s, row); return [['weight', pc(row.weight)], ['skills', row.skills], ["este portfólio", t.drop > 0.9 ? `${t.sc}` : "percorrendo as regras"]]; } });
export const PLATES = {
  wall: { text: "A seção Sustained Investigation: 15 imagens digitais, lidas em conjunto.", facts: () => [['images', `${M.N_IMAGES}`], ["parte do portfólio", pc(M.SHARE.si)], ['prompts', `2, ${M.PROMPT_MAX} caracteres cada`]] },
  images: { text: "As imagens de uma investigação inventada: obras, documentação do processo (cartões azuis) e detalhes (lentes de tinta).", facts: s => [["até agora", `${wallK(s)} of ${M.N_IMAGES}`], ['works', `${M.COUNT.work}`], ['process', `${M.COUNT.process}`], ['details', `${M.COUNT.detail}`]] },
  thread: { text: "A investigação: uma pergunta orientadora que une a investigação, aqui desenhada como um fio que passa por todas as imagens.", facts: () => [["investigação (hipotética)", M.INQUIRY]] },
  work: { text: `Imagem ${M.EX_I + 1} do exemplo: ${EX.what}.`, facts: () => [['size', M.sizeStr(EX)], ['materials', M.EXAMPLE['Materials used']]] },
  size: { text: "Tamanho: altura × largura × profundidade, em polegadas. “N/A” para imagens de processo e de detalhe; para obras digitais ou virtuais, o tamanho da exibição pretendida.", facts: () => [["a × l × p", M.sizeStr(EX)]] },
  card: { text: "Os campos escritos de cada imagem, com seus limites (caracteres, incluindo espaços).", facts: s => { const w = M.fieldsU(M.U(s, 'fields')); return M.FIELDS.map(([n, max]) => [n, `${Math.round(M.EX_LEN[n] * w)} / ${max}`]); } },
  attempts: { text: "Tentativas anteriores do mesmo vaso acordelado: o registro da prática.", facts: () => [["oscilação, da primeira à última", M.WOB.map(w => `±${w}`).join(', ') + ' mm']] },
  attempt: { text: 'The attempt being built now. Practice is repeatedly using a material, process or idea over time.', facts: s => { const a = M.pracAt(M.U(s, 'practice')); return [['attempt', `${a.k + 1} of ${M.WOB.length}`], ['coils', `${a.coils} of ${M.COILS}`], ['wobble', `±${M.WOB[a.k]} mm`]]; } },
  control: { text: "O controle: a forma sem alteração, para que cada teste possa ser comparado com o ponto de partida.", facts: () => [['layers', '6']] },
  tests: { text: 'Three experiments, each testing one change.', facts: s => [['now', M.TESTS[M.testAt(s).k].q]] },
  actual: { text: 'The actual state of the work, being revised toward the desired state.', facts: s => { const u = M.U(s, 'revise'); return [['now', M.reviseStep(u)], ['gap', pc(M.gapOf(u))]]; } },
  desired: { text: "O estado desejado: o que a obra pretende ser. A revisão reúne o real e o desejado.", facts: () => [["mudança rápida", `cada uma fecha ${pc(M.QUICK)} da distância`]] },
  floor: { text: "A investigação de exemplo disposta na ordem em que suas imagens são enviadas. Não há ordem obrigatória.", facts: () => [['images', `${M.N_IMAGES}`]] },
  works: { text: "As obras: a coluna cresce, se torce, se inclina, é reequilibrada e por fim fica pendurada por um arame.", facts: () => [['works', `${M.COUNT.work}`], ['largest', M.sizeStr(M.PLAN[M.N_IMAGES - 1])]] },
  process: { text: "Documentação do processo: testes, esboços e estudos que mostram como a obra se desenvolveu e quem a fez.", facts: () => [['images', `${M.COUNT.process}`], ['size', 'N/A']] },
  details: { text: "Detalhes: closes, usados só onde a vista de perto é em si uma evidência.", facts: () => [['images', `${M.COUNT.detail}`], ['size', 'N/A']] },
  cursor: { text: "A imagem em vista agora, percorrendo a sequência.", facts: s => { const p = M.PLAN[M.pathAt(M.U(s, 'path'))]; return [['image', p.what], ['kind', p.kind], ['size', M.sizeStr(p)]]; } },
  prompt1: { text: "Proposta de escrita 1: identificar a investigação e como ela foi desenvolvida e refinada. Um bloco = 50 caracteres.", facts: s => [['now', `${M.charsAt(P1, M.U(s, 'writing'))} characters`], ["rascunho → final", `${P1.draft} → ${P1.final}`]] },
  prompt2: { text: "Proposta de escrita 2: como a investigação se desenvolveu por prática, experimentação e revisão.", facts: s => [['now', `${M.charsAt(P2, M.U(s, 'writing'))} characters`], ["rascunho → final", `${P2.draft} → ${P2.final}`]] },
  limit: { text: "O limite de cada proposta, espaços incluídos. Blocos de tinta além dele não caberiam.", facts: () => [['limit', `${M.PROMPT_MAX} characters`]] },
  sheet: { text: "A rubrica do Sustained Investigation: quatro linhas, cada uma avaliada de 1 a 3 de forma independente, ponderadas para dar a nota da seção.", facts: () => M.ROWS.map(r => [`${r.key} ${r.name}`, pc(r.weight)]) },
  rowA: rowPlate(A), rowB: rowPlate(B), rowC: rowPlate(C), rowD: rowPlate(D),
  stages: { text: "As etapas iniciais, em que a IA generativa pode ser usada (e deve ser citada e descrita).", facts: () => [['stages', M.STAGES.join(', ')]] },
  final: { text: "A obra final enviada: feita pelo estudante. A IA generativa não pode criá-la, nem por um recurso dentro de uma ferramenta de edição.", facts: () => [['attestation', "todas as obras feitas por mim"]] },
  barrier: { text: "A regra: é proibido usar ferramentas de IA generativa para criar a obra final enviada.", facts: () => [["se encontrada", "não é creditada; só as partes feitas pelo estudante são avaliadas"]] },
  genai: { text: "Uma ferramenta de IA generativa, visitando cada etapa inicial na sua vez.", facts: s => { const k = M.aiAt(s).k; return [['now', k < M.STAGES.length ? `${M.STAGES[k]}: permitida` : "obra final: não permitida"]]; } },
};
