// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; quotations are the College Board's words (AP Art and Design Course
// and Exam Description, Fall 2026, and the 2026 Scoring Guidelines).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a quotation from the College Board, set off, with where it is from
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const lim = k => M.limit(k), F = M.SW_FIELDS, SIR = k => M.SI_ROWS.find(r => r.key === k);
const n = M.SW.works;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Trabalhos selecionados e apresentação", sub: "síntese, crítica, texto e a nota",
    body: `
      <p class="lede">The AP 2-D Art and Design exam has no test day and no written exam. It is a portfolio: images of your work, and the words you write about them. This chapter is about the part that rests on ${n} works, and about presenting work so that readers can see what you did.</p>
      <p>The figure shows the Selected Works section as a reader meets it: ${n} works, each with its <b>written evidence</b> underneath. The two are read together. The writing is not an essay; it is a few short fields per work, each with a character limit, and it is scored.</p>
      <p>This is Big Idea 3 of the course framework, Present Art and Design:</p>
      ${q("Artistas e designers fazem escolhas sobre como apresentar seu trabalho. Essas escolhas afetam a interpretação de quem vê.", "CED, Grande Ideia 3")}
      <p>The chapter follows that idea through the exam: what Selected Works asks for (${M.SW.weight}% of the score); <b>synthesis</b> of materials, processes and ideas, and how to describe it; the rubric and its decision rules, exactly; writing the fields for each work; citing sources; critique, context and presenting work to viewers; photographing 2-D work; how the two sections become one AP score; and choosing which ${n} works to send. The Sustained Investigation and its rubric are Chapter 6.</p>
      <p>The portfolio is submitted through the AP Digital Portfolio. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 1.6, 0], az: -6, el: 8, dist: 56 }, lit: 'works', look: {}, scene: 'wall',
    fig: "Cinco obras e seus textos",
  },
  {
    kicker: '7.1', title: "O que Selected Works pede", sub: "cinco obras; relacionadas, sem relação ou ambas",
    body: `
      <p class="lede">Selected Works is your strongest finished work: ${n} digital images of ${n} works that each, in the CED’s words, “demonstrate synthesis of materials, processes, and ideas using 2-D art and design skills.”</p>
      <ul>
        <li><b>Any mix.</b> “The submission can be a group of related works, unrelated works, or a combination of related and unrelated works.” In the figure the first three are related (one red circle, worked three ways) and the last two are unrelated: a combination.</li>
        <li><b>Overlap is allowed.</b> These works “may also be submitted in the Sustained Investigation section, but they don’t have to be.”</li>
        <li><b>No preferred style.</b> “There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.” For 2-D: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities; still images from videos or film and composite images are accepted.</li>
        <li><b>2-D skills.</b> Each work should show the 2-D elements and principles at work (Chapters 1–5). Work in another form can go in, but the CED notes it is more likely to succeed if it shows synthesis “using skills related to the designated portfolio type”: here, 2-D skills.</li>
      </ul>
      <p>The ${n} works are scored <b>collectively and holistically</b> on three criteria:</p>
      ${tbl(["critério de pontuação"], [["Fazer obras que demonstrem habilidades 2-D"], ["Fazer obras que demonstrem síntese de materiais, processos e ideias"], ["Identificar, por escrito, materiais, processos e ideias usados"]])}
      <p>The CED names what the most successful submissions show: advanced 2-D skills, synthesis of materials, processes, and ideas, and “visual evidence of the written idea in all five works of art.”</p>`,
    cam: { target: [ST.wall, 2.4, 0], az: 4, el: 6, dist: 52 }, lit: 'motif', look: { rel: 1 }, scene: 'wall',
    fig: "Relacionadas, sem relação ou ambas",
  },
  {
    kicker: '7.2', title: "Síntese", sub: "sem relação, relacionados, sintetizados",
    body: `
      <p class="lede">Synthesis is the word the whole section turns on. The rubric defines it in four words: “coalescence/integration of materials, processes, and ideas.”</p>
      <p>The CED describes three conditions a work can be in, and the figure moves through them:</p>
      <ul>
        <li><b>Unrelated</b>: the materials, processes and ideas are “visually unrelated or disconnected within a work.” The circles stand apart.</li>
        <li><b>Related</b>: they are “related or connected.” Lines join the circles, but each is still its own thing.</li>
        <li><b>Synthesized</b>: they coalesce. The circles overlap until no one of them can be taken out without changing the others: the material carries the idea, and the process is part of the meaning.</li>
      </ul>
      <p>The test the CED gives is “the effect of combined components being greater than the effect of individual ones.” Its own example: a student photographing human damage to the environment switches to an <b>anthotype</b>, “making ephemeral images with plant-based photosensitive materials.” The image fades as the plant pigment does, so the material (plants), the process (a slow, fragile print) and the idea (a damaged environment) all say the same thing.</p>
      <p>Making for synthesis, from the CED’s list: choose materials, processes and ideas by considering their individual and combined characteristics; make “deliberate, clear, visual connections” among them; practice, experiment and revise the combinations; and ask for feedback about whether the relationships are clear.</p>`,
    cam: { target: [ST.synth, 3.6, 0], az: -4, el: 6, dist: 48 }, lit: 'whole', look: {}, scene: 'synth',
    fig: "Três componentes, uma obra",
  },
  {
    kicker: '7.2', title: "Materiais, processos e ideias", sub: "o que cada palavra significa, e descrever a síntese",
    body: `
      <p class="lede">The rubric uses the three words in exact senses, and the written fields ask for each one separately.</p>
      ${tbl(['term', "definição da rubrica", "por exemplo"], [["Materiais", `“${M.MPI[0].def}”`, "guache, papelão encontrado, papel de cianótipo, linha, o sensor da câmera de um celular"], ["Processos", `“${M.MPI[1].def}”`, "recortar, sobrepor, mascarar, imprimir, costurar, escanear; e conceituais: coletar, sequenciar, traduzir, apagar"], ["Ideias", `“${M.MPI[2].def}”`, "esperar como um ritual compartilhado; a memória como algo que se desgasta; um mapa como uma espécie de retrato"]])}
      <p>Note that processes include <i>conceptual</i> activities. Choosing to collect a material from a place, or to repeat an image until it breaks down, is a process, and it can be named in the processes field.</p>
      <p><b>Describing synthesis</b> is a skill in its own right. The CED’s steps:</p>
      <ul>
        <li>observe carefully, and identify the components one by one: point them out, list them;</li>
        <li>compare one component with another: similarities and differences;</li>
        <li>describe the relationships among all three kinds, “giving examples of visual evidence of their connections”;</li>
        <li>consider how the connections could be strengthened to show synthesis.</li>
      </ul>
      <p>A hypothetical example: “The figures are cut from bus-route maps (material), so the routes run through their bodies (process), tying strangers into one city (idea).” One sentence names all three and points at what a reader can see.</p>`,
    cam: { target: [ST.synth, 3.4, 0], az: 8, el: 10, dist: 52 }, lit: 'idea', look: {}, scene: 'synth',
    fig: "Materiais, processos, ideias",
  },
  {
    kicker: '7.3', title: "A rubrica de Selected Works", sub: "uma nota de 1 a 5, em três critérios",
    body: `
      <p class="lede">Selected Works recebe uma nota holística de 1 a 5. Três critérios são lidos juntos: A, a evidência escrita; B, habilidades 2-D; C, materiais, processos e ideias.</p>
      ${tbl(['', "A. evidência escrita", "B. evidência visual de habilidades 2-D", "C. relações visuais entre materiais, processos e ideias"], M.LEVELS.slice().reverse().map(l => [`<b>${l}</b>`, M.RUB_A[l], M.RUB_B[l], M.RUB_C[l]]))}
      <p>Leia as colunas. A <b>A</b> muda uma só vez, entre 2 e 3: “may identify” passa a “identifies.” A <b>B</b> sobe um nível a cada passo: pouca ou nenhuma, rudimentar, moderada, boa, avançada. A <b>C</b> é “little to no evidence” em 1 e em 2, depois evidente mas pouco clara, evidente e, só no 5, “evident and demonstrate synthesis.”</p>
      <p>A nota geral de pontuação:</p>
      ${q("Ao aplicar a rubrica, atribua as notas com base na preponderância da evidência. A resposta pode não atender a todos os critérios. Se a evidência escrita for totalmente sem relação com as obras, a nota máxima possível é 2.", "Diretrizes de Pontuação 2026, Selected Works")}
      <p><b>Preponderância</b> é definida nos termos da rubrica como “more than half.” As ${n} obras são pontuadas como um conjunto, então a nota fica onde está a maior parte da evidência, não na melhor nem na pior obra. Na figura, as peças em que fica a evidência de um portfólio hipotético ficam em vermelho claro, e o marcador abaixo mostra a nota que ele ganha.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Três critérios, cinco níveis",
  },
  {
    kicker: '7.3', title: "As regras de decisão", sub: "o portão da evidência escrita, níveis de habilidade, síntese",
    body: `
      <p class="lede">As regras de decisão da rubrica dizem como lê-la, em três passos.</p>
      <p><b>A. Revisar a evidência escrita.</b></p>
      ${q("Se a evidência escrita não identifica materiais, processos e ideias, o portfólio só é elegível para as notas 1 e 2. Se a evidência escrita identifica materiais, processos e ideias, o portfólio é elegível para as cinco notas.", "Regra de decisão A")}
      <p>Isto é um portão, a parede azul da figura. Por mais forte que seja o trabalho, um texto que não identifica os três limita a nota a 2. Um texto “completely unrelated to the works” também fica limitado a 2.</p>
      <p><b>B. Revisar as habilidades 2-D</b> para achar o nível de realização:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['skills', ...M.LEVELS.map(l => M.SKILL_LVL[l])]])}
      <p><b>C. Ler a evidência escrita e depois avaliar as relações visuais</b> entre materiais, processos e ideias:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['relationships', ...M.LEVELS.map(l => M.MPI_LVL[l])]])}
      <p>A figura percorre ${M.CASES.length} portfólios hipotéticos. Dois com o mesmo bom trabalho (nível 4) recebem ${M.swScore('identifies', 4)} e ${M.swScore('missing', 4)}: o segundo deixou os campos de ideias só com títulos. A pontuação também olha apenas o que o estudante fez: “Automated imagery is not evidence of skill,” e imagens de IA generativa no trabalho final não são creditadas; os avaliadores pontuam só as partes criadas pelo estudante.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.4, 0], az: 6, el: 10, dist: 54 }, lit: 'gate', look: {}, scene: 'rubric',
    fig: "O portão da evidência escrita",
  },
  {
    kicker: '7.4', title: "Os campos de texto", sub: "cinco campos por obra e seus limites",
    body: `
      <p class="lede">Para cada uma das ${n} obras, você preenche cinco campos curtos. Cada um tem um limite de caracteres, “including spaces.”</p>
      ${tbl(['field', "Selected Works", "Sustained Investigation"], [["Ideia(s) visualmente evidente(s)", `${lim('ideas')}`, '—'], ["Materiais usados", `${lim('materials')}`, `${M.limit('materials', 'SI')}`], ["Processos usados", `${lim('processes')}`, `${M.limit('processes', 'SI')}`], ["Ferramentas digitais", `${lim('digital')}`, `${M.limit('digital', 'SI')}`], ["Citação da imagem", `${lim('citation')}`, `${M.limit('citation', 'SI')}`]])}
      <p>Duas diferenças em relação à Sustained Investigation: Selected Works pede a(s) <b>ideia(s) visualmente evidente(s)</b> em cada obra, e o campo de processos é mais curto (${lim('processes')} caracteres, e não ${M.limit('processes', 'SI')}). A Sustained Investigation também pede o tamanho de cada obra e dois enunciados de ${M.SI.prompt} caracteres (Capítulo 6).</p>
      <p>O CED diz o que os avaliadores recompensam:</p>
      ${q("As respostas mais bem-sucedidas, em termos de avaliação, são aquelas claramente relacionadas às imagens das obras enviadas, que respondem direta e completamente aos enunciados e que dão mais evidências de uma síntese hábil de materiais, processos e ideias mostrada na obra. As respostas não são avaliadas quanto à ortografia, gramática ou pontuação corretas.", "CED, Seção Selected Works")}
      <p>Na figura, cada barra tem o tamanho que o seu campo permite. A ortografia não conta, mas a relevância sim: um campo deve responder ao próprio enunciado, sobre a obra ao lado.</p>`,
    cam: { target: [ST.fields + 0.4, 3.0, 0], az: -4, el: 6, dist: 50 }, lit: 'tracks', look: {}, scene: 'fields',
    fig: "Cinco campos e seus limites",
  },
  {
    kicker: '7.4', title: "Escrever uma boa evidência", sub: "específica, menos visível e vista na obra",
    body: `
      <p class="lede">Weak entries are true but say only what a reader can already see. Strong ones name what matters and is harder to see, and point at the work.</p>
      <p>The CED’s own example: a drawing of a tree made with a charred twig on paper found on the ground. Instead of materials “charcoal on paper” and process “drawing,” the artist could write materials “burned twig on found paper” and processes “foraging, burning, recycling, and observational drawing.” As it puts it, “it’s important to make strong connections between visual evidence seen in the work and the words used in writing.”</p>
      <p>The figure types two sets of entries for one hypothetical work, ${M.WORK}:</p>
      ${tbl(['field', 'weak', 'strong'], F.slice(0, 3).map(f => [`${f.name} (${f.max})`, `${M.WEAK[f.key]} <span style="color:var(--muted)">${M.LEN(M.WEAK[f.key])}</span>`, `${M.STRONG[f.key]} <span style="color:var(--muted)">${M.LEN(M.STRONG[f.key])}</span>`]))}
      <ul>
        <li><b>Ideas</b> names an idea a reader can find in the work, not a title or a topic. “A bus stop” is a subject; “waiting as a quiet ritual shared by strangers” is an idea, and the pools of light show it.</li>
        <li><b>Materials</b> are specific substances: “transit maps,” not “paper.”</li>
        <li><b>Processes</b> are what you did, as verbs, including the conceptual choices.</li>
        <li><b>Digital tools</b> names software or devices used, or says none were; <b>image citation</b> names any source (next page).</li>
      </ul>
      <p>You do not need to fill every character: the strong ideas entry uses ${M.LEN(M.STRONG.ideas)} of ${lim('ideas')}. Every word should do work.</p>`,
    cam: { target: [ST.fields + 0.4, 3.4, 0], az: 6, el: 8, dist: 52 }, lit: 'entries', look: {}, scene: 'fields',
    fig: "Uma entrada fraca, depois uma forte",
  },
  {
    kicker: '7.4', title: "Fontes, citação e IA", sub: "integridade artística: cite e transforme",
    body: `
      <p class="lede">Todo trabalho enviado deve ser uma criação original do estudante. Tudo o que você usou e que já existia deve ser creditado e modificado por você.</p>
      <p>Ao enviar, você afirma: “I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.” Uma obra que usa “preexisting photographs, images, or works of any kind” deve cumprir as duas condições:</p>
      <ul>
        <li>“Give full credit to any preexisting work” (o campo de <b>citação da imagem</b>, com até ${lim('citation')} caracteres);</li>
        <li>“Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>
      <p>Na figura, uma fotografia-fonte citada (azul) é cortada em tiras, deslocada, espalhada e desenhada por cima (vermelho): a transformação é visível na própria obra, e não apenas declarada por escrito.</p>
      <p><b>IA</b>, segundo as diretrizes de pontuação de 2026:</p>
      ${tbl(['allowed', "não permitido"], [["IA generativa nas fases iniciais: pesquisa, ideação, prática, experimentação, revisão", "IA generativa para criar a obra final enviada"], ["IA não generativa para editar as suas próprias imagens, em qualquer fase", "Recursos generativos dentro de programas de edição, no trabalho final: “Any AI feature that generates or inserts new content … is treated as generative.”"]])}
      <p>As imagens preexistentes incluem “imagery generated by tools or systems”: elas também devem ser citadas e transformadas de forma observável. Deixar de creditar fontes ou usar IA generativa no trabalho final pode levar ao cancelamento da nota. E a mesma obra não pode ser enviada em mais de um portfólio de AP Art and Design.</p>`,
    cam: { target: [ST.source - 0.4, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'transform', look: {}, scene: 'source',
    fig: "Uma fonte citada, transformada",
  },
  {
    kicker: '7.5', title: "Crítica", sub: "descrever, analisar, interpretar, avaliar",
    body: `
      <p class="lede">Critique is looking at a work in a fixed order, from what is there to what it is worth. The same habits write your fields and judge your five.</p>
      <ul>
        <li><b>Describe</b>: “using words to communicate relevant information” (rubric terms). Point out and list the components, as the CED keeps saying: a red circle, three gray bars, a blue square.</li>
        <li><b>Analyze</b>: how the components interact (“analyzing interactions of components”). The red circle contrasts with the gray bars; the square balances the circle across the diagonal.</li>
        <li><b>Interpret</b>: “Interpretation is understanding based on personal experiences and perspectives”. Three viewers in the figure read the same work three ways. The CED counts the maker as a viewer too.</li>
        <li><b>Evaluate</b>: “using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work”. For the AP portfolio the criteria are the rubric’s.</li>
      </ul>
      <p>The CED’s method for evaluating: identify the components; focus on one and its visual connections to the others; ask whether the relationships are “clear and strong,” and whether other viewers read them the same way; consider how they could be strengthened to show synthesis; and identify specific skills, for example “how color is skillfully used to emphasize shapes that are integral to a graphic design concept.” Describing skills that way, with visual evidence, is what the course asks for.</p>
      <p><b>Feedback</b> is “information about how someone responds to a work,” spontaneous or structured, spoken, written or nonverbal; “ideally, feedback is constructive (useful).” Evaluative claims, by you or a viewer, “should be supported by visual evidence within the work.”</p>`,
    cam: { target: [ST.critique + 1.2, 2.8, 1], az: -6, el: 8, dist: 56 }, lit: 'describe', look: {}, scene: 'critique',
    fig: "Quatro maneiras de olhar",
  },
  {
    kicker: '7.5', title: "Contexto e apresentação", sub: "quando, onde, como, por que, por quem; mostrar o trabalho a quem vê",
    body: `
      <p class="lede">The same work means different things in different places and to different people. That is context, and presenting is choosing it.</p>
      ${q("Contexto é a informação sobre quando, onde, como, por que e por quem uma obra foi feita e vista. O contexto afeta como uma obra é interpretada por quem a faz e por quem a vê.", 'CED')}
      <p>The course asks you to describe how materials, processes and ideas relate to context. One part of context is <b>art and design traditions</b>: comparing your materials, processes and ideas with those of other makers, “from the artist or designer working next to them to prehistoric cave painters,” and deciding “whether to align with or challenge those traditions.” Documenting those influences “can demonstrate integrity by acknowledging references and influences.”</p>
      <p><b>Presenting</b> is a set of decisions: “what to show, when to show it, how to show it, and to whom it is shown,” and “different ways of presenting work can lead to different interpretations—even for the artist or designer who made the work.” It can be:</p>
      <ul>
        <li><b>informal</b>: work in progress, with questions to get feedback on one component;</li>
        <li><b>formal</b>: a collection of finished works shown publicly to many viewers, perhaps with information about materials, processes and ideas.</li>
      </ul>
      <p>Showing work and recording what viewers say (what was shown, why, how and to whom, and how they read it) “can inform thinking and making.” For the exam, the portfolio is the presentation: the CED notes that the writing is part of it too.</p>`,
    cam: { target: [ST.critique, 3.0, 1], az: 6, el: 10, dist: 56 }, lit: 'context', look: { ctx: 1 }, scene: 'critique',
    fig: "Feita e vista",
  },
  {
    kicker: '7.6', title: "Fotografar obras 2-D", sub: "luz uniforme, de frente para a lente, recortada nas bordas",
    body: `
      <p class="lede">Os avaliadores veem apenas as suas imagens. Uma boa obra em uma foto escura, torta e bagunçada é pontuada pelo que a foto mostra.</p>
      ${q("Ao fotografar digitalmente obras de arte e design e a documentação de processo para o portfólio, é importante verificar a iluminação, o foco e a clareza geral de cada imagem para garantir a legibilidade.", 'CED')}
      <p>O CED lista o que não ajuda: imagens que são ${M.BAD_IMAGES.slice(0, -1).join(', ')}, ou que têm ${M.BAD_IMAGES.at(-1)}. A figura percorre as correções de sempre com uma obra hipotética de ${M.PHOTO.W} × ${M.PHOTO.H} polegadas:</p>
      <ul>
        <li><b>Luz uniforme.</b> Uma lâmpada a ${M.PHOTO.ANG}° pela esquerda, a ${M.PHOTO.L} polegadas do centro, deixa a borda distante com ${pc(M.ONE_LAMP)} da luz que a borda próxima recebe (a lei do inverso do quadrado, vezes o ângulo). Uma lâmpada igual do lado direito leva todos os pontos a cerca de ${pc(M.TWO_LAMP - 1)} do centro. A luz difusa do dia vinda de uma janela, sem sol direto, também funciona.</li>
        <li><b>De frente para a lente.</b> Incline a obra ${M.PHOTO.tilt}° para uma câmera a ${M.PHOTO.cam} polegadas e a borda distante sai ${pc(1 - M.KEY)} mais estreita que a próxima: um efeito trapézio. Ponha a câmera na linha central da obra, com a lente paralela à superfície.</li>
        <li><b>Recortada nas bordas.</b> Preencha o quadro e depois corte a parede, o cavalete e a sua mão: sem fundo que distraia.</li>
        <li><b>Cores fiéis e em foco.</b> Faça a foto combinar com a obra como ela é ao vivo (balanço de branco, sem filtros) e mantenha-a nítida. Você afirma que suas imagens “accurately represent my actual work.”</li>
      </ul>
      <p>A dica do CED sobre arquivos: edite em um arquivo de alta resolução e depois salve uma cópia que atenda às especificações do AP Digital Portfolio (publicadas em apstudents.org/digitalportfolio), e guarde as imagens “in more than one location.”</p>`,
    cam: { target: [ST.photo + 6.5, 2.6, 3], az: 6, el: 22, dist: 76 }, lit: 'lamps', look: {}, scene: 'photo',
    fig: "Luz, ângulo, recorte",
  },
  {
    kicker: '7.7', title: "Como o portfólio vira uma nota", sub: "duas seções, ponderadas; avaliadores; as notas de 2025",
    body: `
      <p class="lede">Cada seção recebe a sua nota; as duas são ponderadas e combinadas em uma nota AP de 1 a 5.</p>
      ${tbl(['part', "peso na sua seção", "parcela da nota AP"], [...M.SI_ROWS.map(r => [`Sustained Investigation, linha ${r.key}: ${r.name}`, `${r.w}%`, `${M.ofTotal(r.w)}%`]), ["Selected Works (uma nota holística, 1–5)", '—', `${M.SW.weight}%`]])}
      <p>Assim, Selected Works pesa mais que qualquer linha isolada da Sustained Investigation: ${M.SW.weight}% contra ${M.ofTotal(SIR('B').w)}% da linha B ou C.</p>
      <p><b>Os avaliadores.</b> Os portfólios são pontuados por professores universitários e professores de AP especialistas. Nas duas seções, “multiple readers independently score student work” (cada seção é lida por pelo menos ${M.READERS} avaliadores), e, se as notas divergem, “an experienced reading leader adjudicates and assigns a final score.” As notas “are weighted and converted into a composite AP score on a 1–5 scale.” As notas AP são referenciadas em critérios, não em curva.</p>
      <p><b>As notas de 2025</b>, AP 2-D Art and Design (${M.N2025.toLocaleString('en-US')} estudantes):</p>
      ${tbl(["Nota AP", ...M.DIST.map(d => d.s)], [['students', ...M.DIST.map(d => `${d.p}%`)]])}
      <p>${M.PASS}% tiraram 3 ou mais. A nota mais comum foi 3.</p>`,
    cam: { target: [ST.score - 3, 3.0, 0], az: -4, el: 6, dist: 58 }, lit: 'weights', look: {}, scene: 'score',
    fig: "Pesos e as notas de 2025",
  },
  {
    kicker: '7.8', title: "Escolher as cinco", sub: "a síntese mais forte, a habilidade mais forte, ideia visível",
    body: `
      <p class="lede">Provavelmente você tem mais obras finalizadas do que vagas. Escolha as ${n} que melhor mostram o que a rubrica recompensa, porque o conjunto é pontuado em bloco.</p>
      <ul>
        <li><b>Primeiro a síntese.</b> O nível 5 pede relações que sejam “evident and demonstrate synthesis.” Uma obra bonita cujos materiais e ideia não têm nada a ver entre si é evidência de um nível mais baixo.</li>
        <li><b>Habilidade.</b> Prefira obras com habilidades 2-D de boas a avançadas: controle claro dos elementos e princípios.</li>
        <li><b>A ideia, visível.</b> O CED quer “visual evidence of the written idea in all five works.” Se você não consegue apontar onde a ideia aparece, escolha outra obra ou reescreva.</li>
        <li><b>Consistência.</b> A nota segue a preponderância, mais da metade, da evidência. Com quatro obras fortes e uma fraca, a maior parte da evidência é forte; com três e duas, a maioria depende de uma só obra. Troque a mais fraca em vez de acrescentar uma obra por variedade.</li>
        <li><b>Relacionadas ou não</b> é escolha sua; as duas coisas são permitidas. Um conjunto relacionado pode mostrar amplitude; um conjunto sem relação precisa se sustentar obra por obra.</li>
        <li><b>Depois o texto</b>: todos os campos, nas ${n} obras, identificando materiais, processos e ideias. Sem isso, o conjunto fica limitado a 2.</li>
      </ul>
      <p>A figura classifica ${M.POOL.length} candidatas hipotéticas, cada uma com seus níveis de habilidade e de síntese; as ${n} com o mais forte dos dois, e com as ideias visíveis, sobem para a parede. Selected Works pode incluir obras da sua Sustained Investigation. Deixe tempo para fotografar e escrever antes de ${M.DEADLINE}.</p>`,
    cam: { target: [ST.choose, 2.8, 1], az: -4, el: 14, dist: 58 }, lit: 'chosen', look: {}, scene: 'choose',
    fig: "Dez candidatas, cinco escolhidas",
  },
];

const fieldOf = s => M.fieldsAt(M.U(s, 'fields'));
const cs = s => M.caseAt(s);
export const PLATES = {
  works: { text: `As ${n} obras de Selected Works: cada uma é uma obra finalizada, pontuada com as outras como um só conjunto.`, facts: s => [['now', `obra ${M.cycle(s, 'wall', n).k + 1} de ${n}`], ["peso da seção", `${M.SW.weight}%`]] },
  motif: { text: "Um motivo em comum: o círculo vermelho relaciona três obras. As outras duas não têm relação, o que faz do conjunto uma combinação, que o CED permite.", facts: () => [['allowed', "relacionadas, sem relação ou ambas"]] },
  cards: { text: "A evidência escrita ao lado de cada obra: ideias visualmente evidentes, materiais, processos, ferramentas digitais, citação da imagem.", facts: () => F.map(f => [f.name, `${f.max} characters`]) },
  mat: { text: `Materiais: ${M.MPI[0].def}.`, facts: () => [["campo de texto", `${lim('materials')} characters`]] },
  proc: { text: `Processos: ${M.MPI[1].def}.`, facts: () => [["campo de texto", `${lim('processes')} characters`]] },
  idea: { text: `Ideias: ${M.MPI[2].def}.`, facts: () => [["campo de texto", `${lim('ideas')} characters`]] },
  links: { text: "Conexões visíveis entre os componentes: a obra é relacionada, mas cada parte ainda poderia ser retirada.", facts: () => [["nível da rubrica", "3 a 4: evidente"]] },
  whole: { text: "Síntese: “coalescence/integration of materials, processes, and ideas.” O efeito combinado é maior que as partes.", facts: s => [['now', M.STAGES[M.synthStage(M.U(s, 'synth'))]], ["nível da rubrica", '5']] },
  rubric: { text: "A rubrica: linhas A (evidência escrita), B (habilidades 2-D), C (materiais, processos, ideias); colunas, as cinco notas. Vermelho: onde fica a evidência.", facts: s => [['case', cs(s).text], ['score', `${cs(s).score}`]] },
  gate: { text: "Regra de decisão A: um texto que não identifica materiais, processos e ideias deixa apenas as notas 1 e 2; um texto totalmente sem relação limita a nota a 2.", facts: s => [['writing', M.WRITTEN[cs(s).written]], ['capped', cs(s).capped ? 'yes' : 'no']] },
  score: { text: "A nota: onde fica a evidência visual, a menos que a regra da evidência escrita a limite.", facts: s => [["evidência visual", `${cs(s).level}`], ['score', `${cs(s).score}`]] },
  tracks: { text: "O limite de cada campo, em caracteres, espaços incluídos.", facts: () => F.map(f => [f.name, `${f.max}`]) },
  entries: { text: `Entradas para uma obra hipotética, ${M.WORK}: o conjunto fraco, depois o forte.`, facts: s => { const p = fieldOf(s), e = p.strong ? M.STRONG : M.WEAK; return [['set', p.strong ? 'strong' : 'weak'], ...F.slice(0, 3).map(f => [f.name, `${M.LEN(e[f.key])} of ${f.max}`])]; } },
  sourceA: { text: "Uma fotografia preexistente. Usá-la é permitido, se for citada e transformada de forma observável.", facts: () => [['must', "dê crédito total"]] },
  transform: { text: "O trabalho do estudante: a fonte cortada em tiras, deslocada, espalhada e desenhada por cima. A mudança é visível na obra.", facts: () => [['must', "vá além da mera duplicação"]] },
  cite: { text: "A citação da imagem: de onde veio a fonte, no campo próprio da obra.", facts: () => [['limit', `${lim('citation')} characters`]] },
  workC: { text: "Uma obra hipotética de estudante: um círculo vermelho, três barras cinzas e um quadrado azul sobre um cartão claro.", facts: () => [['components', "3 formas"]] },
  describe: { text: "Descrever: apontar e listar o que está ali, sem julgar ainda.", facts: () => [['found', "círculo vermelho, barras cinzas, quadrado azul"]] },
  analyze: { text: "Analisar: como os componentes interagem. Contraste (vermelho contra cinza) e equilíbrio (quadrado contra círculo).", facts: () => [['principles', "contraste, equilíbrio, repetição"]] },
  viewers: { text: "Interpretar: quem vê lê a obra pelas próprias experiências. Quem faz também é alguém que vê.", facts: () => [['readings', "3, todas diferentes"]] },
  criteria: { text: "Avaliar: comparar a obra com critérios, usando evidência visual. No portfólio, os da rubrica.", facts: () => [['criteria', "síntese, habilidades 2-D, ideia evidente"]] },
  context: { text: "Contexto: quando, onde, como, por que e por quem uma obra foi feita e vista.", facts: () => M.CONTEXT.map(c => [c, "feita · vista"]) },
  workP: { text: `Uma obra hipotética de ${M.PHOTO.W} × ${M.PHOTO.H} polegadas na parede. Seus cinzas mostram quanta luz cada parte recebe.`, facts: s => { const p = M.photoU(M.U(s, 'photo')); return [["lâmpadas acesas", p.two > 0.5 ? '2' : '1'], ['tilt', `${Math.round(M.PHOTO.tilt * p.tilt)}°`]]; } },
  lamps: { text: `Duas lâmpadas iguais a ${M.PHOTO.ANG}°, uma de cada lado, a ${M.PHOTO.L} polegadas do centro.`, facts: () => [["uma lâmpada: borda distante", `${pc(M.ONE_LAMP)} da borda próxima`], ["duas lâmpadas: borda", `${pc(M.TWO_LAMP)} do centro`]] },
  camera: { text: `A câmera na linha central da obra, a ${M.PHOTO.cam} polegadas, com a lente paralela à superfície.`, facts: () => [[`inclinada ${M.PHOTO.tilt}°`, `borda distante com ${pc(M.KEY)} da largura`]] },
  photo: { text: "O que a câmera registra. Recortada nas bordas da obra no fim, sem parede ao redor.", facts: s => [['now', M.photoStep(M.U(s, 'photo'))]] },
  weights: { text: `Os pesos da nota AP: Selected Works ${M.SW.weight}%; as quatro linhas da Sustained Investigation ${M.SI_ROWS.map(r => `${M.ofTotal(r.w)}%`).join(', ')}.`, facts: () => [["Selected Works", `${M.SW.weight}%`], ["Sustained Investigation", `${M.SI.weight}%`]] },
  readers: { text: `Avaliadores: cada seção é lida por pelo menos ${M.READERS}, de forma independente; um líder de leitura decide quando as notas divergem.`, facts: () => [["avaliadores por seção", `pelo menos ${M.READERS}`]] },
  dist: { text: `AP 2-D Art and Design, 2025: ${M.N2025.toLocaleString('en-US')} estudantes. Vermelho: notas 3 ou mais.`, facts: () => M.DIST.map(d => [`score ${d.s}`, `${d.p}%`]) },
  pool: { text: "As candidatas que ficaram na mesa: habilidade ou síntese mais fraca, ou uma ideia que não aparece na obra.", facts: () => [['candidates', `${M.POOL.length}`]] },
  chosen: { text: `As ${n} escolhidas: a habilidade e a síntese mais fortes juntas, cada uma com a ideia visível.`, facts: () => M.CHOSEN.map(i => [`work ${i + 1}`, `habilidade ${M.POOL[i].skill} · síntese ${M.POOL[i].mpi}`]) },
};
