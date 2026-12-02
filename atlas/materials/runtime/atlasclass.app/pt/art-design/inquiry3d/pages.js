// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the College Board's own words (AP Art and Design
// Course and Exam Description, effective Fall 2026). Students, works, questions and viewers are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const P = M.PATH, Q = M.QS, T = M.QS[M.TOP];
const rankTable = `<table class="data"><tr><th>posição</th><th>pergunta</th><th>notas</th><th>total</th></tr>${M.ORDER.map((i, r) => `<tr><td>${r + 1}</td><td>${Q[i].q}</td><td>${Q[i].r.join(' + ')}</td><td>${Q[i].pot}</td></tr>`).join('')}</table>`;
const pathTable = `<table class="data"><tr><th>obra</th><th>abertura</th><th>a pergunta que ela levantou</th></tr>${P.map((w, k) => `<tr><td>${k + 1}</td><td>${pc(M.removed(w.v))}</td><td>${w.q}</td></tr>`).join('')}</table>`;
const tradTable = `<table class="data"><tr><th>tradição</th><th>como é feita</th><th>a obra do estudante</th></tr>${M.TRAD.map(d => `<tr><td>${d.name}</td><td>${d.how}</td><td>${d.rel}: ${d.why}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Investigação e pesquisa", sub: "perguntas, documentação, contexto e tradições",
    body: `
      <p class="lede">Todo portfólio 3-D do AP começa com algo sobre o qual o estudante se pergunta. O College Board chama esse questionamento de <b>inquiry</b> (investigação) e o trabalho que ele move de <b>sustained investigation</b> (investigação sustentada).</p>
      ${q(`Inquiry: ${M.TERMS.inquiry}`, "CED, AP Art and Design Rubric Terminology")}
      <p>A figura mostra uma linha de investigação de um estudante hipotético. A primeira obra é um bloco maciço e uma pergunta: e se ele fosse aberto? Cada resposta levanta uma nova pergunta, e cada nova obra abre mais o bloco, de ${pc(M.removed(P[0].v))} a ${pc(M.removed(P[P.length - 1].v))} da sua face. O fio vermelho é a investigação: ele passa por todas as obras e as une numa só investigação.</p>
      <p>Este capítulo é a Big Idea 1, <b>Investigate materials, processes, and ideas</b> (investigar materiais, processos e ideias), com o início da Big Idea 2: como as experiências viram perguntas documentadas; por que um tema não é uma investigação; como gerar e ordenar perguntas; como uma investigação orienta a prática, a experimentação e a revisão; como o contexto molda a interpretação; como relacionar uma obra com tradições da arte e do design; como escolher materiais, processos e ideias; e como avaliar uma obra com retorno de outras pessoas.</p>
      <p>Nada disso é uma prova escrita. É assim que se faz o Sustained Investigation (${M.SI.images} imagens), e a linha A da sua rubrica, Inquiry, o avalia.</p>`,
    cam: { target: [ST.path, 1.6, 0], az: -50, el: 16, dist: 54 }, lit: 'thread', look: {}, scene: 'path',
    fig: "Uma investigação em seis obras",
  },
  {
    kicker: '4.1', title: "Experiências despertam perguntas", sub: "o que informa por que, como e o que artistas fazem",
    body: `
      <p class="lede">Uma investigação começa antes de qualquer fazer: com algo que aconteceu com você, observado de perto o bastante para se perguntar sobre isso.</p>
      ${q("An experience is an event or occurrence. Experiences include interacting with actual surroundings; imagining abstract and fictional concepts; communication; and research. Reflecting on experiences often sparks questions and inspires investigation.", 'CED')}
      <p>Na figura, a forma vermelha é a experiência: ${M.EXPERIENCE}. Segurá-la levanta perguntas em que um escultor pode trabalhar: por que um buraco faz uma pedra pesada parecer mais leve? E se um bloco fosse desgastado até abrir, de propósito? Perguntas como essas são onde a linha de investigação da abertura começou.</p>
      <ul>
        <li><b>O entorno real</b>: uma caminhada, um prédio por onde você passa todo dia, um utensílio de cozinha, o jeito como sua avó dobra um pano.</li>
        <li><b>Imaginação</b>: uma criatura, um lugar que não pode existir, uma ideia abstrata como peso ou ausência.</li>
        <li><b>Comunicação</b>: uma conversa, uma história, uma mensagem, uma crítica.</li>
        <li><b>Pesquisa</b>: leitura, uma visita ao museu, uma conversa com um especialista de outra área.</li>
      </ul>
      <p>O CED é claro sobre a origem: os estudantes ‘should formulate their inquiry based on their own experiences and ideas.’ Uma investigação tomada de uma lista de propostas não tem experiência por trás, e isso costuma aparecer.</p>`,
    cam: { target: [ST.doc, 1.8, 0.4], az: -10, el: 16, dist: 38 }, lit: 'experience', look: {}, scene: 'doc',
    fig: "Uma experiência",
  },
  {
    kicker: '4.2', title: "Documentação", sub: "registrar informações para que se tornem um recurso",
    body: `
      <p class="lede">Uma experiência que você não registra se apaga. Documentá-la a transforma em material ao qual você pode voltar, que pode comparar e em que pode se basear.</p>
      ${q("Documentation is recording information. Documentation takes many formats, including images (e.g., drawings, photos, diagrams, videos), samples of materials, models, verbal description, and sound.", 'CED')}
      <p>Na figura, a pedra é documentada de ${M.FORMATS.length} maneiras, uma depois da outra (azul): ${M.FORMATS.join(', ')}. Depois, os registros se juntam numa só pilha. O CED repete uma frase para cada tipo de documentação: ela ‘becomes a resource for the artist/designer’ e ‘can be shared with viewers; it can be presented as a work and/or as part of a sustained investigation.’</p>
      <p>Para quem estuda 3-D isso é prático: uma maquete rápida de argila registra uma forma melhor do que um esboço; uma foto da pedra de três lados registra sua profundidade; uma amostra da superfície desgastada registra sua textura. A documentação do processo pode estar entre as ${M.SI.images} imagens do Sustained Investigation.</p>
      <p>Mais três termos do mesmo objetivo de aprendizagem:</p>
      ${q("Viewers are people who look at a work of art or design (the artist or designer who made the work is also a viewer).", 'CED')}
      ${q("Interpretation is understanding based on personal experiences and perspectives.", 'CED')}
      ${q("Feedback is information about how someone responds to a work of art or design.", 'CED')}`,
    cam: { target: [ST.doc, 1.4, 0], az: 12, el: 24, dist: 46 }, lit: 'docs', look: {}, scene: 'doc',
    fig: "Seis maneiras de registrar",
  },
  {
    kicker: "SI", title: "Uma investigação, não um tema", sub: "a primeira regra de decisão da linha A",
    body: `
      <p class="lede">A forma mais comum de perder pontos na linha A é nomear um assunto em vez de fazer uma pergunta que leve à descoberta.</p>
      ${q(`Does the written evidence identify an inquiry by describing discovery and exploration? (${M.NOT_INQUIRY})`, "Rubrica do Sustained Investigation, linha A, regras de decisão")}
      <p>Se a resposta for não, a linha A vale 1 ponto, qualquer que seja a aparência da obra. Os termos da rubrica deixam a linha clara: um <b>theme</b> (tema) é ‘${M.TERMS.theme}’; <b>exploration</b> (exploração) é ‘${M.TERMS.exploration}’.</p>
      <p>Na figura (as duas fileiras são hipotéticas), a fileira azul é um tema, ‘${M.THEME.name}’: ${M.THEME.works.join(', ')}. Cada obra trata de equilíbrio, mas nenhuma vem da anterior; dá para embaralhar. A fileira vermelha é uma investigação: ‘${M.INQ.q}’ Cada obra a responde apoiando-se em menos, de ${pc(M.INQ.contact[0])} da base a ${pc(M.INQ.contact[M.INQ.contact.length - 1])}, e cada uma se inclina mais que a anterior. A ordem importa, porque cada obra é o que o estudante aprendeu com a anterior.</p>
      <ul>
        <li>Tema: ‘Minha investigação é sobre a natureza.’ Investigação: ‘Como uma forma feita de folhas pode manter seu formato enquanto elas secam?’</li>
        <li>Tema: ‘Identidade.’ Investigação: ‘E se um retrato fosse feito só de objetos que uma pessoa carrega todo dia?’</li>
      </ul>
      <p>A primeira proposta da linha A, palavra por palavra (máximo de ${M.SI.prompt} caracteres, contando espaços):</p>
      ${q(M.PROMPT1, "Sustained Investigation, proposta de escrita 1")}`,
    cam: { target: [ST.theme, 1.6, 0], az: -6, el: 30, dist: 56 }, lit: 'inquiryrow', look: {}, scene: 'theme',
    fig: "Um tema e uma investigação",
  },
  {
    kicker: '4.4', title: "Gerar e ordenar perguntas", sub: "e se, como, por que: e qual tem mais a descobrir",
    body: `
      <p class="lede">A good inquiry is usually chosen, not found: write many questions, sort them, and keep the one with the most room to grow.</p>
      <p>The CED lists ways to identify an inquiry. Among them:</p>
      <ul>
        <li>‘Open-ended queries that begin with what if, how, why’</li>
        <li>‘Organizing questions by grouping similar ones together’</li>
        <li>‘Evaluating and ranking questions according to their potential for discovery’</li>
        <li>‘Exchanging constructive feedback about clarity and the potential for each other’s questions to inspire in-depth investigation over time’</li>
      </ul>
      <p>In the figure, a hypothetical student writes ${Q.length} questions about shelter. They are grouped by how they open (${M.STEMS.map(s => `‘${s}’`).join(', ')}), then three classmates rate each one’s potential, 1 to 5, and the totals rank them:</p>
      ${rankTable}
      <p>‘${T.q}’ ranks first with ${T.pot} of ${3 * 5}: it can be answered many ways, in many materials, and each answer suggests the next. ‘${Q[3].q}’ ranks last: it has one answer, a technique, and when it is solved the investigation is over.</p>`,
    cam: { target: [ST.rank, 2.2, 0], az: -4, el: 14, dist: 46 }, lit: 'chosen', look: {}, scene: 'rank',
    fig: "Perguntas, agrupadas e ordenadas",
  },
  {
    kicker: '4.5', title: "Como a investigação orienta a pesquisa", sub: "perguntar, praticar, experimentar, revisar, aprender",
    body: `
      <p class="lede">An inquiry earns its place by steering the work: deciding what you try next, what you change, and what you ask after.</p>
      ${q("A sustained investigation through art and design is an inquiry-based, in-depth study of materials, processes, and ideas done over time. … A question is words used to find information. Questions can be as simple as asking who, what, when, where, why, how, what if, and why not.", 'CED')}
      ${q("Sustained investigation is guided by questions or inquiry. It involves research: discovering or verifying information.", 'CED')}
      <p>In the figure, the inquiry (red) travels round the stations: ${M.STATIONS.join(', ')}. Each time round the center work gains a course, and each station leaves a record (blue). The CED names what to record: ‘questions, lines of inquiry, investigative processes (e.g., practice, experimentation, revision), and outcomes (e.g., learning about materials, processes, and ideas and asking more questions).’</p>
      <p>Row A’s top score turns on exactly this: ‘The inquiry guides the development of the sustained investigation.’ The rubric defines <b>guides</b>: ‘${M.TERMS.guides}.’ Visible change is the test: a reader should see each work answer something.</p>
      <p>Research counts too, and it need not be about art. Research can be indirect (‘examining how a designer’s work shows evidence of inquiry’) or direct, ‘for example, talking with a physicist about questions they asked and how they investigated those questions.’</p>`,
    cam: { target: [ST.cycle, 1.4, 0], az: -8, el: 30, dist: 46 }, lit: 'token', look: {}, scene: 'cycle',
    fig: "A investigação conduz, volta após volta",
  },
  {
    kicker: '4.6', title: "As perguntas são refinadas", sub: "cada obra responde a uma pergunta e faz a próxima",
    body: `
      <p class="lede">Uma investigação é formulada no início, mas não é fixa: a própria investigação a muda.</p>
      ${q("Questions are continually formulated, documented (visually and with writing), developed, and evaluated throughout a sustained investigation. Investigation and making often inspire more questions. Learning and discovery during the investigation can lead to refinement of questions.", 'CED')}
      <p>As páginas do CED sobre o portfólio dizem o mesmo: uma investigação ‘is typically formulated at the beginning of portfolio development’ e deve ser ‘further developed by students throughout the sustained investigation.’</p>
      <p>As seis obras da abertura (hipotéticas), com a parte da face de cada bloco que foi aberta e a pergunta que cada uma deixou:</p>
      ${pathTable}
      <p>Leia a última coluna de cima para baixo: a primeira pergunta é sobre um objeto (um bloco), a última é sobre uma relação (moldura e vazio). Essa mudança é a descoberta da investigação, e é o que a proposta 1 pede que você descreva: como você desenvolveu e refinou a investigação. Na figura, a pergunta acima das obras muda a cada uma que sobe.</p>`,
    cam: { target: [ST.path + 1.0, 1.6, 0], az: 48, el: 14, dist: 54 }, lit: 'works', look: {}, scene: 'path',
    fig: "Perguntas refinadas, obra por obra",
  },
  {
    kicker: '4.7', title: "Contexto", sub: "quando, onde, como, por que e por quem",
    body: `
      <p class="lede">Uma escultura nunca é vista sozinha. Onde ela está, seu tamanho e quem a fez e para quem mudam o que ela significa.</p>
      ${q("Contexto é a informação sobre quando, onde, como, por que e por quem uma obra foi feita e vista. O contexto afeta como uma obra é interpretada por quem a faz e por quem a vê.", 'CED')}
      <p>Na figura (hipotética), o mesmo arco (vermelho) é visto duas vezes. Num pedestal numa galeria, pequeno, ele é lido como ‘${M.CTX[0].reads[0]}’ ou ‘${M.CTX[0].reads[1]}’. Ao ar livre, com ${M.CTX[1].scale} vezes o tamanho, ${M.CTX[1].where.replace(/^outdoors in a park, /, '')}, ele se torna ‘${M.CTX[1].reads[0]}’: um observador passa por dentro dele. Nada na forma mudou; o contexto (azul) mudou.</p>
      <ul>
        <li><b>Quando</b> e <b>onde</b>: o ano, o lugar em que foi feita e o lugar em que é exposta.</li>
        <li><b>Como</b>: os materiais e processos, e a escala e o cenário que eles produzem.</li>
        <li><b>Por que</b> e <b>por quem</b>: o propósito de quem fez e para quem foi feita.</li>
      </ul>
      <p>Numa obra 3-D, o contexto inclui o espaço em volta: o pedestal separa a obra para ser olhada; o chão ou a terra a coloca entre os observadores.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'work', look: {}, scene: 'context',
    fig: "Uma obra, dois contextos",
  },
  {
    kicker: '4.8', title: "Observadores e interpretação", sub: "o que as pessoas trazem para uma obra e como descobrir",
    body: `
      <p class="lede">Viewers do not read a work the way its maker intended. They read it through themselves.</p>
      ${q("The materials, processes, and ideas used to make a work of art or design influence the artist or designer making the work, and these components influence viewer interpretations. People associate what they perceive in a work with their own experiences, affecting their interpretation.", 'CED')}
      <p>In the figure, each viewer (blue) brings a reading. None of them is wrong; each is evidence of what the work does.</p>
      ${q("By investigating how viewers interpret art and design based on materials, processes, and ideas, artists and designers can develop understanding of how people respond to work, including work that they make.", 'CED')}
      <p>So ask. The CED’s example is a sculptor’s: ‘talking with viewers to learn how they interpret a specific material used in a sculpture’. Say a hypothetical student builds a nest of rusted wire and hears ‘abandoned’ from three viewers out of four, though she meant ‘protected’. She can keep the wire and change the form, or keep the form and change the material: either way the next work is guided by what she learned, and the conversation is documentation.</p>
      <p>Remember: the maker is a viewer too. Coming back to your own work after a week is one of the simplest ways to see it as others do.</p>`,
    cam: { target: [ST.context, 1.4, 1.2], az: 18, el: 20, dist: 40 }, lit: 'viewers', look: {}, scene: 'context',
    fig: "O que os observadores trazem",
  },
  {
    kicker: '4.9', title: "Tradições da arte e do design", sub: "comparar, depois alinhar-se ou desafiar",
    body: `
      <p class="lede">Every way of making form has a history. Knowing it lets you choose your place in it.</p>
      ${q("Artists and designers make work in the context of art and design traditions established throughout history by diverse cultures around the world.", 'CED')}
      <p>Artists connect their work with traditions ‘by comparing materials, processes, and ideas they use with those used by artists and designers who work in different contexts, from the artist or designer working next to them to prehistoric cave painters.’</p>
      <p>In the figure, a hypothetical student’s open coils (red) are compared with four generic traditions, one at a time:</p>
      ${tradTable}
      ${q("When artists and designers relate their work to art and design traditions, they can decide whether to align with or challenge those traditions. Documenting influences of art and design traditions on work can demonstrate integrity by acknowledging references and influences.", 'CED')}
      <p>The comparison is not a history report. Its use is decisions: the student keeps the coil’s ring-on-ring building, and rejects the vessel’s closed wall, because her inquiry is about the space inside.</p>`,
    cam: { target: [ST.trad, 1.6, 0.4], az: -6, el: 28, dist: 56 }, lit: 'compare', look: {}, scene: 'trad',
    fig: "Alinhar-se ou desafiar",
  },
  {
    kicker: '4.10', title: "Escolher materiais, processos e ideias", sub: "inerentes e interpretados; uma escolha leva à seguinte",
    body: `
      <p class="lede">Choosing a material is never only a practical choice: what it is, and what it means, come with it.</p>
      ${q("Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>In the figure, a material is picked (red) and its attributes appear: wire is <b>inherently</b> ${M.PICKS[0].inherent}; it is <b>interpreted</b> as ${M.PICKS[0].interpreted}. Then it raises questions about the other two rows (blue), as the CED describes: ‘selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?’</p>
      <p>Even this small table of ${M.SEL.materials.length} materials, ${M.SEL.processes.length} processes and ${M.SEL.ideas.length} ideas gives ${M.SEL.materials.length} × ${M.SEL.processes.length} × ${M.SEL.ideas.length} = ${M.COMBOS} combinations. An inquiry is what narrows them: wire, bent, about tension; paper, folded, about shelter.</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making.", 'CED')}
      <p>Record the choices and the reasons: they are the raw material of the Materials (${M.SI.materials} characters) and Processes (${M.SI.processes} characters) fields for each Sustained Investigation image.</p>`,
    cam: { target: [ST.select, 0.8, 0], az: -4, el: 38, dist: 46 }, lit: 'pick', look: {}, scene: 'select',
    fig: "Uma escolha e as perguntas que ela levanta",
  },
  {
    kicker: '4.11', title: "Avaliação, crítica e retorno", sub: "componentes, conexões e evidência visual",
    body: `
      <p class="lede">Evaluation is not ‘do I like it’. It is comparing the work with criteria, using what can be seen in it.</p>
      ${q("Works of art and design can be interpreted through the process of evaluation: using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work.", 'CED')}
      <p>The figure runs the CED’s method on a hypothetical work: ${M.EVAL.join(' → ')}.</p>
      <ul>
        <li>Identify the <b>${M.COMP.join(', ')}</b> individually (red), pointing to visual evidence for each.</li>
        <li>Look at their connections: ${M.COMP.length} components make ${M.LINKS} pairs. Are the relationships clear and strong? ‘Do additional viewers interpret the relationships similarly?’</li>
        <li>Consider ‘how connections among the components could be strengthened to show synthesis: integration or coalescence of materials, processes, and ideas.’</li>
      </ul>
      <p>In the critique, ${M.VIEWERS} classmates point to the same weak connection (blue): the ring floats apart from the rest. The revision brings it to rest on the upright, and the connection is strengthened.</p>
      ${q("Evaluative decisions about relationships of materials, processes, and ideas of a work, whether made by the artist/designer or a viewer, should be supported by visual evidence within the work.", 'CED')}
      <p>Evaluation can be informal, as you work, or formal, ‘with feedback from peer reviews, group critique, a teacher, mentor, or client’. The portfolio rubric scores the same relationships: row C asks whether visual relationships among materials, processes and ideas are evident and demonstrate synthesis.</p>`,
    cam: { target: [ST.evaluate, 2.4, 0], az: -10, el: 18, dist: 40 }, lit: 'links', look: {}, scene: 'evaluate',
    fig: "Avaliar as conexões",
  },
  {
    kicker: '4.12', title: "Investigação e pesquisa, em resumo", sub: "um estudo aprofundado, baseado em investigação, ao longo do tempo",
    body: `
      <p class="lede">An investigation is a chain: experience, question, work, what you learned, the next question.</p>
      <ul>
        <li><b>Experiences</b>: events, surroundings, imagination, communication, research. Reflecting on them sparks questions.</li>
        <li><b>Documentation</b>: images, samples, models, verbal description, sound. It becomes a resource and can be part of the investigation.</li>
        <li><b>Inquiry, not theme</b> (row A): ‘${M.NOT_INQUIRY}’ An inquiry describes discovery and exploration.</li>
        <li><b>Questions</b>: open-ended (what if, how, why), grouped, ranked by potential for discovery, refined as you learn.</li>
        <li><b>Guiding</b> (row A at 3 points): the inquiry leads making and results in visible change.</li>
        <li><b>Context and interpretation</b>: when, where, how, why, by whom; viewers read through their own experiences, so ask them.</li>
        <li><b>Traditions</b>: compare materials, processes and ideas; align or challenge; acknowledge influences.</li>
        <li><b>Selection</b>: inherent and interpreted attributes; one choice raises questions about the others.</li>
        <li><b>Evaluation</b>: components, connections, synthesis, all supported by visual evidence.</li>
      </ul>
      <p>The figure returns to the opener’s six works. Next chapter: how the ${M.SI.images} images and two ${M.SI.prompt}-character prompts of the Sustained Investigation are scored.</p>`,
    cam: { target: [ST.path, 1.4, 0], az: -32, el: 28, dist: 60 }, lit: 'thread', look: {}, scene: 'path',
    fig: "A investigação inteira",
  },
];

// the breakdown for each assembly: what it is, and live facts
const rk = s => M.rankStep(M.U(s, 'rank')), pk = s => M.PICKS[M.turn(s, 'select', M.PICKS.length).k], tr = s => M.TRAD[M.turn(s, 'trad', M.TRAD.length).k];
export const PLATES = {
  floor: { text: "Seis pedestais em fila: a ordem das obras é a ordem da investigação.", facts: () => [['works', `${P.length}`]] },
  works: { text: "Seis obras hipotéticas, cada uma um bloco com uma abertura quadrada; cada abertura é mais larga que a anterior.", facts: s => { const k = M.pathK(M.U(s, 'path')); return [['work', `${k + 1} of ${P.length}`], ['opened', pc(M.removed(P[k].v))], ["sua pergunta", P[k].q]]; } },
  thread: { text: "A investigação: o processo intencional de fazer perguntas que orienta a exploração e a descoberta ao longo do tempo. Ela passa por todas as obras.", facts: s => [["perguntando agora", P[M.pathK(M.U(s, 'path'))].q]] },
  table: { text: "Uma mesa de trabalho: onde os registros de uma experiência são guardados e consultados.", facts: () => [['records', `${M.FORMATS.length}`]] },
  experience: { text: 'An experience: an event or occurrence. Here, a stone worn through by water, found on a walk; hypothetical.', facts: () => [['kinds', "entorno, imaginação, comunicação, pesquisa"]] },
  docs: { text: 'Documentation: recording information. It becomes a resource and can be shared with viewers.', facts: s => { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return [['recorded', `${n} of ${M.FORMATS.length}`], ['formats', M.FORMATS.join(', ')]]; } },
  plinths: { text: "Duas fileiras de quatro pedestais: um tema atrás, uma investigação na frente.", facts: () => [["obras por fileira", '4']] },
  themerow: { text: `Um tema: ‘${M.THEME.name}’. Quatro obras sobre um assunto, em nenhuma ordem necessária. Um tema sozinho não é uma investigação.`, facts: () => [['works', M.THEME.works.join(', ')], ["linha A", "1 ponto se nenhuma investigação é identificada"]] },
  inquiryrow: { text: `Uma investigação: ‘${M.INQ.q}’ Cada obra a responde com menos da base tocando, e se inclina mais.`, facts: () => [["base em contato", M.INQ.contact.map(pc).join(' → ')]] },
  rankfloor: { text: "Onde as perguntas são organizadas.", facts: () => [['questions', `${Q.length}`]] },
  cards: { text: 'Six questions from a hypothetical student, about shelter, each beginning with what if, how or why.', facts: s => [['now', rk(s)]] },
  chosen: { text: "A pergunta com a maior nota pelo potencial de descoberta: ela orienta a investigação.", facts: () => [['question', T.q], ['ratings', `${T.r.join(' + ')} = ${T.pot}`]] },
  ranks: { text: "Cada coluna é a soma das notas de três colegas: o potencial de descoberta da pergunta.", facts: () => M.ORDER.map((i, r) => [`${r + 1}`, `${Q[i].pot}: ${Q[i].short}`]) },
  ring: { text: 'The stations of an investigation: questions, practice, experimentation, revision, and outcomes that raise more questions.', facts: s => { const c = M.cycleAt(s); return [['station', M.STATIONS[c.k]], ["volta", `${c.lap + 1} of ${M.LAPS}`]]; } },
  growing: { text: "A obra, mudada a cada volta: a mudança visível é como a rubrica enxerga uma investigação que orienta.", facts: s => { const c = M.cycleAt(s); return [['courses', `${Math.min(c.lap + (c.x >= 3.6 ? 1 : 0), M.LAPS)}`]]; } },
  token: { text: "A investigação, conduzindo a pesquisa de estação em estação.", facts: s => [['at', M.STATIONS[M.cycleAt(s).k]]] },
  record: { text: "Um registro deixado em cada estação: a documentação se torna um recurso para o artista.", facts: () => [["por volta", `${M.STATIONS.length}`]] },
  context: { text: "Contexto: quando, onde, como, por que e por quem uma obra foi feita e vista.", facts: s => [['now', M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1].where]] },
  work: { text: "Um arco hipotético, sem alteração: só o cenário e o tamanho mudam.", facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['scale', `×${c.scale}`], ['viewed', c.where]]; } },
  viewers: { text: 'Viewers associate what they perceive with their own experiences. Their readings are evidence of what the work does.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['readings', c.reads.map(r => `‘${r}’`).join(', ')]]; } },
  traditions: { text: "Quatro tradições genéricas de fazer forma, cada uma praticada por muitas culturas e épocas.", facts: () => M.TRAD.map(d => [d.name, d.how]) },
  mine: { text: "A obra de uma estudante hipotética: espirais abertas mantidas afastadas em três hastes, de modo que o espaço interno faz parte da forma.", facts: () => [['built', "anel por anel, nada retirado"]] },
  compare: { text: 'A comparison of materials, processes and ideas, which lets the student decide to align with or challenge a tradition.', facts: s => { const d = tr(s); return [['with', d.name], ['decision', d.rel], ['why', d.why]]; } },
  studiotable: { text: "Uma mesa de ateliê organizada em três fileiras: materiais, processos e ideias.", facts: () => [['combinations', `${M.COMBOS}`]] },
  samples: { text: "Amostras de materiais. Cada uma tem atributos inerentes (observáveis, físicos) e interpretados (definidos pelo contexto).", facts: () => [['materials', M.SEL.materials.join(', ')]] },
  processes: { text: "Processos: as ações e decisões usadas para fazer a obra.", facts: () => [['processes', M.SEL.processes.join(', ')]] },
  ideas: { text: "Ideias: conceitos usados para fazer a obra, evidentes visualmente ou por escrito.", facts: () => [['ideas', M.SEL.ideas.join(', ')]] },
  pick: { text: 'A selection. Choosing one component leads to questions about the others.', facts: s => { const p = pk(s); return [['material', M.SEL.materials[p.m]], ['inherent', p.inherent], ['interpreted', p.interpreted]]; } },
  asks: { text: "As perguntas que um material levanta: como ele pode ser usado (um processo)? o que ele sugere (uma ideia)?", facts: s => { const p = pk(s); return [['process', M.SEL.processes[p.p]], ['idea', M.SEL.ideas[p.i]]]; } },
  critique: { text: `A group critique: ${M.VIEWERS} classmates give feedback, one formal kind of evaluation.`, facts: s => [['step', M.evalStep(M.U(s, 'evaluate'))]] },
  piece: { text: "Uma obra hipotética: uma placa, uma peça vertical e um anel que no início flutua separado delas.", facts: s => [['ring', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? "apoiado na peça vertical" : "flutuando separado"]] },
  parts3: { text: 'Components, identified individually with visual evidence for each.', facts: () => [['components', M.COMP.join(', ')]] },
  links: { text: "As relações entre os componentes. Fortalecer a mais fraca leva a obra rumo à síntese.", facts: s => [['pairs', `${M.LINKS}`], ["a mais fraca", M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'strengthened' : "ideia e material"]] },
};
