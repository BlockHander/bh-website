// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the Course and Exam Description's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const CED = "AP Art and Design CED (2026)";
const F = k => M.FIELDS.find(f => f.key === k);
const fieldTable = `<table class="data"><tr><th>para cada obra</th><th>limite</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${f.max}</td></tr>`).join('')}<tr><td>os cinco campos</td><td>${M.PER_WORK}</td></tr></table>`;
const exTable = `<table class="data"><tr><th>campo</th><th>entrada hipotética</th><th>usado</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${M.EXAMPLE[f.key]}</td><td>${M.LEN[f.key]} / ${f.max}</td></tr>`).join('')}</table>`;
const rubricTable = `<table class="data"><tr><th></th><th>B. habilidades</th><th>C. materiais, processos, ideias</th></tr>${M.RUBRIC.map(r => `<tr><td>${r.pt}</td><td>${r.skill}</td><td>${r.rel}</td></tr>`).join('')}</table>`;
const TP = M.TWIG.plain, TS = M.TWIG.specific;
const deg = d => `${Math.round(d)}°`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Selected Works e a apresentação", sub: "duas vistas, síntese e a evidência escrita",
    body: `
      <p class="lede">A seção Selected Works vale ${M.pc(M.SW.weight)} da nota do portfólio de AP 3-D Art and Design: ${M.SW.works} obras prontas, cada uma fotografada em ${M.SW.views} vistas, ${M.IMAGES} imagens ao todo.</p>
      ${q("This section of the AP Art and Design Portfolio Exams offers students the opportunity to make and present final works of art and design with minimal constraints. Each work is expected to demonstrate skillful synthesis of materials, processes, and ideas.", `${CED}, seção Selected Works`)}
      <p>Enquanto o Sustained Investigation (${M.pc(M.SI.weight)}, ${M.SI.images} imagens, Capítulo 5) mostra um conjunto de obras que cresce a partir de uma só investigação, o Selected Works mostra as suas melhores peças prontas. Na figura, uma câmera tira as duas vistas de cada uma de cinco obras inventadas, na sua vez, e o painel se preenche com as ${M.IMAGES} imagens: vista 1 (vermelha) em cima, vista 2 (azul) embaixo.</p>
      <p>Para cada obra você também escreve cinco campos curtos: a ideia visualmente evidente, os materiais, os processos, as ferramentas digitais, se houver, e uma citação da imagem. As cinco obras são avaliadas em conjunto, de forma holística, numa só rubrica de 1 a 5.</p>
      <p>Este capítulo segue a ordem em que você vai trabalhar: escolher as cinco, tirar duas vistas de cada uma, fotografá-las bem, escrever os campos, o que significa síntese, como funcionam a rubrica e suas regras de decisão, integridade artística e o envio.</p>`,
    cam: { target: [ST.shelf, 4.6, 0], az: -6, el: 10, dist: 72 }, lit: 'camera', look: {}, scene: 'shelf',
    fig: "Cinco obras, duas vistas cada",
  },
  {
    kicker: "SW", title: "Escolher as cinco", sub: "relacionadas, sem relação ou ambas",
    body: `
      <p class="lede">Escolha as cinco obras que melhor mostram síntese e habilidade 3-D. Elas não precisam pertencer ao mesmo conjunto.</p>
      ${q("Students should carefully select works that best demonstrate their skillful synthesis of materials, processes, and ideas. The submission can be a group of related works, unrelated works, or a combination of related and unrelated works. These works may also be submitted in the Sustained Investigation section, but they don’t have to be.", `${CED}, seção Selected Works`)}
      <p>A figura percorre as três possibilidades: cinco variações de uma forma torcida (vermelha), cinco obras sem nada em comum e três da família com outras duas. As etiquetas azuis marcam obras também usadas no Sustained Investigation, o que é permitido, mas não obrigatório.</p>
      <ul>
        <li><b>Qualquer meio.</b> ‘There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.’ O CED lista escultura figurativa ou não figurativa, maquetes de arquitetura, trabalho em metal, cerâmica, vidro, instalação, performance, assemblage e artes 3-D em tecido e fibra entre as possibilidades; imagens estáticas de vídeos ou filmes são aceitas.</li>
        <li><b>Primeiro as habilidades 3-D.</b> Um portfólio 3-D pode incluir desenhos relacionados (um desenho conceitual de uma escultura, uma planta baixa), mas para esta seção o CED diz que os portfólios ‘are more likely to be successful if divergent forms demonstrate synthesis of materials, processes, and ideas using skills related to the designated portfolio type.’</li>
        <li><b>Escolha pela rubrica.</b> Uma obra fraca puxa a nota holística para baixo. Escolha as cinco em que materiais, processos e ideia funcionam mais claramente juntos e em que o fazer é mais bem executado, não as cinco de que você mais gosta nem as que levaram mais tempo.</li>
      </ul>`,
    cam: { target: [ST.choose, 2.0, 0], az: -8, el: 14, dist: 50 }, lit: 'family', look: {}, scene: 'choose',
    fig: "Relacionadas, sem relação ou ambas",
  },
  {
    kicker: "SW", title: "Duas vistas de cada obra", sub: "por que uma fotografia não mostra uma forma em vulto",
    body: `
      <p class="lede">A drawing can be read from one side; a sculpture cannot. That is why the 3-D portfolio asks for ‘digital images of two views each of five works (10 images total)’.</p>
      <p>The figure’s invented work hides most of itself. From view 1 (red), square to the front, you see a flat plane and nothing else. The sphere and the arm behind it exist only for a viewer who walks around.</p>
      <p>View 2 (blue) swings around the work. At ${deg(M.VIEW.near)} from view 1 it is almost the same picture: a face turned ${deg(M.VIEW.near)} from the camera shows only sin ${deg(M.VIEW.near)} ≈ ${M.pc(M.sideShare(M.VIEW.near))} of its true depth. At ${deg(M.VIEW.far)}, the side shows ${M.pc(M.sideShare(M.VIEW.far))} of its depth, and the hidden parts appear.</p>
      <ul>
        <li><b>Pick views that add information.</b> The second view should show what the first cannot: depth, the back, a void, how the parts join. Views about a quarter turn apart usually do this; a work whose back is its point may need views nearer 180° apart.</li>
        <li><b>Show the whole work in each view.</b> A close-up of a detail (the grey camera) is not a second view of the work: it uses up an image and shows less of the form.</li>
        <li><b>Think like the viewer.</b> Presenting is part of the work: ‘The artist or designer has the power to affect how materials, processes, and ideas within a work are perceived, based on decisions they make about how they present or display the work’.</li>
      </ul>`,
    cam: { target: [ST.views, 2.0, 2.0], az: 34, el: 30, dist: 46 }, lit: 'view2', look: {}, scene: 'views',
    fig: "A vista 2 gira em torno da obra",
  },
  {
    kicker: '6.3', title: "Fotografar obras 3-D", sub: "luz, foco, nitidez e fundo liso",
    body: `
      <p class="lede">Os avaliadores veem só as suas fotografias, então, para a nota, as fotografias são a obra.</p>
      ${q("Ao fotografar digitalmente obras de arte e design e a documentação de processo para o portfólio, é importante verificar a iluminação, o foco e a clareza geral de cada imagem para garantir a legibilidade.", CED)}
      ${q("Images that are unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success with the AP Art and Design Portfolio Exams.", `${CED}, Photographing Artwork`)}
      <p>A figura percorre os passos em ordem. A bagunça atrás da obra (cinza) dá lugar a uma superfície lisa. O enquadramento (vermelho) se fecha até a obra ocupar ${M.pc(M.PHOTO.work / M.PHOTO.tight)} da sua largura em vez de ${M.pc(M.PHOTO.work / M.PHOTO.wide)}, com toda a obra ainda dentro dele. Depois são conferidos luz, foco e nitidez.</p>
      <ul>
        <li><b>Luz</b> de um lado, suavizada, para que a forma apareça pela luz e pela sombra; a luz frontal chapada faz uma obra 3-D parecer plana.</li>
        <li><b>Foco</b> na obra, com a forma inteira nítida; um tripé e um temporizador evitam tremida.</li>
        <li><b>Um fundo liso</b>: uma parede ou uma folha de papel curva num só tom neutro, sem mais nada na imagem.</li>
        <li><b>Inteira e sem distorção</b>: a câmera na altura da obra e longe o bastante para que a lente não a estique.</li>
      </ul>
      <p>O CED também recomenda editar num arquivo de alta resolução e depois salvar uma cópia que atenda às especificações do envio, além de guardar as imagens em mais de um lugar.</p>`,
    cam: { target: [ST.photo, 2.6, 0.5], az: -26, el: 14, dist: 42 }, lit: 'frame', look: {}, scene: 'photo',
    fig: "Enquadrar, preencher, conferir",
  },
  {
    kicker: "SW", title: "Os campos de texto", sub: "cinco respostas curtas para cada obra, com limites rígidos",
    body: `
      <p class="lede">Para cada uma das cinco obras você declara, por escrito, a ideia visualmente evidente, os materiais e os processos, além das ferramentas digitais e de uma citação da imagem. Cada limite conta caracteres, incluindo espaços.</p>
      ${fieldTable}
      <p>São no máximo ${M.PER_WORK} caracteres por obra, ${M.ALL_WORKS} para todas as ${M.SW.works}. Note que os processos têm ${F('processes').max} caracteres aqui, contra ${M.SI_PROCESSES} para cada imagem do Sustained Investigation.</p>
      <p>Na figura, cada barra tem o comprimento do seu limite, e o preenchimento vermelho é a entrada de uma estudante hipotética para uma escultura hipotética de papelão dobrado:</p>
      ${exTable}
      <ul>
        <li><b>O que conta.</b> ‘The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.’</li>
        <li><b>A ideia precisa ser visível.</b> O campo é ‘Idea(s) visually evident’: escreva a ideia que um observador consegue ver na obra, não uma história de fundo que a obra não mostra.</li>
        <li><b>A IA não é um material.</b> O glossário da rubrica: ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’</li>
      </ul>`,
    cam: { target: [ST.fields - 1.4, 3.2, 0], az: 0, el: 6, dist: 46 }, lit: 'typed', look: {}, scene: 'fields',
    fig: "Cinco campos, cinco limites",
  },
  {
    kicker: '6.5', title: "Escrever materiais e processos", sub: "palavras específicas para o que o observador não consegue ver",
    body: `
      <p class="lede">The CED defines the three things you write about: ‘Materials are physical substances that artists and designers use to make works of art and design. Processes are physical and conceptual activities including applications involved with making works of art and design. Ideas are concepts used to make works of art and design’.</p>
      ${q("When writing about materials, processes, and ideas used, it’s important to make strong connections between visual evidence seen in the work and the words used in writing. It may be helpful to avoid giving information that’s visually obvious and less important, instead focusing on more important and less visible aspects of the components used. For example, when identifying materials, processes, and ideas within a drawing of a tree that was made using a piece of charred twig and paper found on the ground, instead of identifying materials as “charcoal on paper” and process as “drawing,” the artist could identify materials as “burned twig on found paper” and processes as “foraging, burning, recycling, and observational drawing.”", CED)}
      <p>The figure draws the CED’s example: the burned end of a twig (red) draws a tree on found paper, and the plain words are struck out for the specific ones. ‘${TS.materials}’ is ${TS.materials.length} characters against ‘${TP.materials}’ at ${TP.materials.length}; ‘${TS.processes}’ is ${TS.processes.length} against ${TP.processes.length}. Both still fit easily in the ${F('materials').max}- and ${F('processes').max}-character fields, and the specific words tell an evaluator what the photograph cannot.</p>
      <p>For a 3-D work, the same move: not ‘clay’ but where the clay came from and how it was prepared; not ‘sculpture’ but the joining, carving, firing or folding you did, in the order that matters.</p>
      <ul>
        <li>Begin by ‘carefully and methodically observing the work’; then ‘use clear, concise words to provide essential information’.</li>
        <li>Name the decisions, not only the steps: why this material for this idea.</li>
      </ul>`,
    cam: { target: [ST.twig, 1.4, 0.4], az: -10, el: 42, dist: 30 }, lit: 'twig', look: {}, scene: 'twig',
    fig: "Graveto queimado em papel encontrado",
  },
  {
    kicker: '6.6', title: "Síntese", sub: "sem relação, relacionados, sintetizados",
    body: `
      <p class="lede">Synthesis is the word the whole section is scored on.</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", CED)}
      <p>The figure runs the three stages: a material, a process and an idea (blue) standing apart; then lined up and touching, related; then fused into one form (red) where you can no longer take one away without losing the work. The rubric’s glossary defines synthesis as ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result’, and the CED as ‘the effect of combined components being greater than the effect of individual ones’.</p>
      <p>The CED’s own example: ‘a student investigating negative human impacts on the environment using digital photography might transition to using an anthotype process, making ephemeral images with plant-based photosensitive materials as a way to synthesize idea, material, and process.’ The fading material carries the idea.</p>
      <p>Criterion C of the rubric reads the same scale:</p>
      <table class="data"><tr><th>stage</th><th>rubric C</th><th>score points</th></tr>${M.SYN.map(s => `<tr><td>${s.name}</td><td>${s.c}</td><td>${s.pts}</td></tr>`).join('')}</table>
      <p>(C at 3 is ‘Evident, but unclear or inconsistently demonstrated’, at 4 plainly ‘Evident’.) A test in the studio: ask whether a different material or process would change the idea. If it would not, they are only related.</p>`,
    cam: { target: [ST.synth, 1.8, 0], az: -8, el: 16, dist: 32 }, lit: 'unified', look: {}, scene: 'synth',
    fig: "Separados, com relação, um só",
  },
  {
    kicker: "SW", title: "A rubrica de 1 a 5", sub: "evidência escrita, habilidades 3-D e materiais, processos e ideias",
    body: `
      <p class="lede">‘The five works will be evaluated collectively and holistically’ on three criteria at once, and earn one score from 1 to 5.</p>
      <ul>
        <li><b>A. Written Evidence</b>: at 1 and 2, ‘${M.RUBRIC[0].A}’; at 3 to 5, ‘${M.RUBRIC[4].A}’</li>
        <li><b>B. 2-D/3-D/Drawing Skills</b>: from ‘${M.RUBRIC[0].B}’ at 1 to ‘${M.RUBRIC[4].B}’ at 5.</li>
        <li><b>C. Materials, Processes, and Ideas</b>: from ‘${M.RUBRIC[0].C}’ to ‘${M.RUBRIC[4].C}’</li>
      </ul>
      <p>The decision rules name each level of B and C:</p>
      ${rubricTable}
      <p>The glossary translates: rudimentary is ‘emerging or undeveloped’, moderate is ‘adequate’, good is ‘proficient’ and advanced is ‘highly developed’.</p>
      <p>‘When applying the rubric, award scores based on the preponderance of evidence’ (the glossary: ‘more than half’), and ‘The response may not meet all criteria.’ In the figure the score points are steps, and the red marker climbs to the step its evidence reaches: in the first hypothetical portfolio, the column 4 descriptions fit best, so it stops at 4. How the section scores combine into the AP score is not published, so this chapter does not convert.</p>`,
    cam: { target: [ST.rubric, 3.8, 0], az: -18, el: 12, dist: 44 }, lit: 'marker', look: {}, scene: 'rubric',
    fig: "Cinco degraus",
  },
  {
    kicker: "SW", title: "As regras de decisão", sub: "quando a escrita limita a nota a 2",
    body: `
      <p class="lede">Duas regras permitem que a escrita segure até um trabalho excelente.</p>
      ${q("If the written evidence does not identify materials, processes, and ideas, the portfolio is only eligible for score points 1 and 2.", `${CED}, rubrica do Selected Works, regra de decisão A`)}
      ${q("If written evidence is completely unrelated to the works, the maximum possible score is 2.", `${CED}, rubrica do Selected Works, General Scoring Notes`)}
      <p>A figura percorre três portfólios hipotéticos. A bola cinza marca a coluna com que a evidência visual combina; o marcador vermelho é o ponto mais alto que o portfólio pode alcançar. Quando uma regra se aplica, um muro azul fica entre 2 e 3:</p>
      <table class="data"><tr><th>portfólio hipotético</th><th>evidência visual</th><th>pode chegar a</th></tr>${M.CASES.map(c => `<tr><td>${c.name}</td><td>${c.level}</td><td>${M.best(c)}</td></tr>`).join('')}</table>
      <p>A regra também funciona no sentido contrário: ‘If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.’ Identificar os três, para cada obra, com clara relação com as imagens, é a proteção de pontos mais barata do portfólio.</p>
      <p><b>IA e autoria.</b> ‘Automated imagery is not evidence of skill.’ A rubrica permite IA generativa só no começo: ‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision)’, e ‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’ Não é permitido: ‘Use of generative AI tools to create final submitted artwork is prohibited’, incluindo ‘generative AI features embedded in digital editing tools’. Se há imagem generativa numa obra final, os avaliadores ‘do not credit it as evidence and score only the student-authored portions of the images.’</p>`,
    cam: { target: [ST.rubric - 1.0, 3.8, 0], az: 14, el: 10, dist: 42 }, lit: 'cap', look: {}, scene: 'rubric',
    fig: "O limite em 2",
  },
  {
    kicker: "SW", title: "Integridade artística", sub: "cite, transforme, envie uma vez",
    body: `
      <p class="lede">‘All submitted work must be the student’s original creation.’ Usar uma fonte é permitido; copiá-la não é.</p>
      ${q("Any use of preexisting source material—including imagery generated by tools or systems—must be cited and observably transformed through the student’s own practice, experimentation, and revision. Final submitted work must reflect the student’s authorship.", `${CED}, seção Selected Works`)}
      <p>A figura mostra a regra: uma imagem preexistente (azul) é citada, e uma forma nova (vermelha) é construída a partir dela camada por camada até ser claramente uma obra diferente e tridimensional. Uma obra que usa material preexistente deve:</p>
      <ul>
        <li>‘Give full credit to any preexisting work’ (o campo Image Citation, ${F('citation').max} caracteres);</li>
        <li>‘Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.’</li>
      </ul>
      <p><b>Um portfólio por obra.</b> ‘The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam. Redesigning or repurposing artwork submitted to another AP Art and Design Portfolio Exam is not considered new work.’ Uma obra pode aparecer nas duas seções do seu portfólio 3-D, mas não também no seu portfólio 2-D ou de Drawing, e um reenvio em um ano posterior precisa ser um trabalho completamente diferente.</p>
      <p><b>A declaração.</b> Ao enviar, você afirma:</p>
      ${q(M.ATTEST, `${CED}, Artistic Integrity Agreement`)}
      <p>Deixar de citar obras preexistentes, usar ferramentas de IA generativa na obra final enviada ou apresentar o trabalho de outra pessoa como seu pode levar o College Board a cancelar a nota.</p>`,
    cam: { target: [ST.integrity - 0.6, 2.6, 0], az: -10, el: 10, dist: 34 }, lit: 'transformed', look: {}, scene: 'integrity',
    fig: "Citada, depois transformada",
  },
  {
    kicker: "SW", title: "Enviar", sub: "o AP Digital Portfolio e o prazo",
    body: `
      <p class="lede">‘Students upload and submit their work through the AP Digital Portfolio (${M.SUBMIT.site}). Work is submitted digitally only. The AP Digital Portfolio opens in ${M.SUBMIT.opens} each year.’</p>
      <p>The figure uploads the ${M.IMAGES} images: view 1 (red) and view 2 (blue) of each of the five works. For the 2027 exam, final submission is due by <b>${M.SUBMIT.due}, ${M.SUBMIT.time}</b>.</p>
      <ul>
        <li><b>Upload as you finish.</b> Leave the last week for checking, not for photographing.</li>
        <li><b>Check every pair.</b> Each work has its two views, both whole, both sharp, on a plain background, and its five fields, each under its limit and clearly about the images.</li>
        <li><b>Read your writing back.</b> ‘Writing about the works is also part of the presentation. Writing should be carefully reviewed to ensure that it clearly conveys ideas in response to the prompts’.</li>
        <li><b>Keep the originals.</b> High-resolution files, stored in more than one place.</li>
      </ul>`,
    cam: { target: [ST.submit - 1.2, 2.8, 0], az: -8, el: 12, dist: 40 }, lit: 'uploads', look: {}, scene: 'submit',
    fig: "Dez imagens, enviadas",
  },
  {
    kicker: "SW", title: "Resumo: Selected Works", sub: "a seção numa página",
    body: `
      <p class="lede">${M.SW.works} obras × ${M.SW.views} vistas = ${M.IMAGES} imagens, ${M.pc(M.SW.weight)} do portfólio, avaliadas em conjunto de 1 a 5.</p>
      <ul>
        <li><b>Escolha</b> cinco obras que melhor mostram síntese e habilidade 3-D: com relação, sem relação ou ambas; elas também podem estar no Sustained Investigation.</li>
        <li><b>Duas vistas</b> de cada uma, inteiras, escolhidas para mostrar informações diferentes (profundidade, o verso, os vazios), em geral com cerca de um quarto de volta de diferença; um detalhe não é uma vista.</li>
        <li><b>Fotografe</b> para a legibilidade: luz, foco, nitidez geral, um fundo liso, a obra preenchendo o enquadramento.</li>
        <li><b>Escreva</b> cinco campos por obra: idea(s) visually evident ${F('ideas').max}, materials ${F('materials').max}, processes ${F('processes').max}, digital tools ${F('tools').max}, image citation ${F('citation').max} caracteres. Seja específico: ‘${TS.materials}’, não ‘${TP.materials}’.</li>
        <li><b>Síntese</b>: sem relação, com relação, sintetizado; a rubrica C vai de pouca ou nenhuma a ‘evident and demonstrate synthesis’.</li>
        <li><b>A rubrica</b>: A evidência escrita, B habilidades 3-D, C materiais, processos e ideias, julgadas pela preponderância da evidência. Escrita que não identifica materiais, processos e ideias, ou que não tem relação nenhuma, limita a nota a ${M.CAP}.</li>
        <li><b>Integridade</b>: cite e transforme de forma observável qualquer fonte; sem IA generativa na obra final; um portfólio por obra; a declaração.</li>
        <li><b>Envie</b> pelo AP Digital Portfolio até ${M.SUBMIT.due}, ${M.SUBMIT.time}.</li>
      </ul>`,
    cam: { target: [ST.shelf, 4.6, 0], az: 8, el: 14, dist: 70 }, lit: 'works', look: {}, scene: 'shelf',
    fig: "As Selected Works",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shot = s => M.shotAt(s);
const set = s => M.SETS[M.setAt(s).k];
const v2 = s => M.view2(M.U(s, 'views'));
const fld = s => M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)];
const kase = s => M.CASES[M.caseAt(s).k];
const tw = s => M.twigU(M.U(s, 'twig')).swap < 0.5 ? TP : TS;
export const PLATES = {
  works: { text: "Cinco obras inventadas, cada uma de uma forma diferente: empilhada, em arco, torcida, furada e girada. No Selected Works elas podem ter relação, não ter relação ou ambas.", facts: () => [['works', `${M.SW.works}`], ["vistas cada", `${M.SW.views}`], ["parte da nota", M.pc(M.SW.weight)]] },
  images: { text: "As dez imagens: as duas vistas de cada obra, a vista 1 em cima e a vista 2 embaixo, como a câmera as viu.", facts: s => [['taken', `${shot(s).taken} of ${M.IMAGES}`]] },
  camera: { text: "A câmera tira a vista 1 num ângulo de três quartos e depois se move um quarto de volta em torno da obra para a vista 2.", facts: s => { const a = shot(s); return a.k < M.SW.works ? [['work', `${a.k + 1} of ${M.SW.works}`], ['angle', deg(M.shotAz(a.u))], ["vistas de diferença", deg(M.SHOT.a2 - M.SHOT.a1)]] : [["todas as imagens", `${M.IMAGES}`]]; } },
  plinths: { text: "Cinco lugares: o Selected Works são exatamente cinco obras.", facts: () => [['works', `${M.SW.works}`]] },
  family: { text: "Um grupo de obras relacionadas: uma forma torcida, variada em altura e giro. Obras relacionadas são permitidas, não obrigatórias.", facts: s => [['now', set(s).name], ["da família", `${set(s).fam.reduce((a, b) => a + b)} of ${M.SW.works}`]] },
  others: { text: "Obras sem relação: cada uma com sua forma e sua ideia. Um envio de obras sem relação é tão válido quanto um grupo relacionado.", facts: s => [['now', set(s).name], ['unrelated', `${set(s).fam.filter(f => !f).length} of ${M.SW.works}`]] },
  sitag: { text: "Obras também enviadas na seção Sustained Investigation: podem ser, mas não precisam ser.", facts: s => [["também no SI", `${set(s).si.length}`]] },
  subject: { text: "Uma obra hipotética que se esconde: de frente, só o plano; a esfera e o braço estão atrás dele.", facts: () => [['parts', "plano da frente, esfera, braço"]] },
  view1: { text: "Vista 1, de frente: mostra o plano e nada atrás dele.", facts: () => [['angle', '0°']] },
  view2: { text: "Vista 2, girada em torno da obra. Uma face virada d em relação à câmera mostra sen d da sua profundidade real.", facts: s => [["a partir da vista 1", deg(v2(s))], ["lado visto", M.pc(M.sideShare(v2(s)))]] },
  detail: { text: "Um detalhe: um close de parte da obra. Não é uma segunda vista da obra inteira.", facts: () => [['use', "não é uma das duas vistas"]] },
  sweep: { text: "Uma superfície lisa e uniforme atrás e embaixo da obra, para que nada compita com ela.", facts: () => [['tone', "uma cor neutra"]] },
  clutter: { text: "Um fundo que distrai: o CED lista ‘distracting backgrounds’ entre as falhas que não ajudam no sucesso.", facts: s => [['now', M.photoU(M.U(s, 'photo')).clear > 0.5 ? 'cleared' : "na imagem"]] },
  frame: { text: "O enquadramento da fotografia: a obra inteira dentro dele, preenchendo-o, sem nada cortado.", facts: s => [["a obra ocupa", `${M.pc(M.fill(M.U(s, 'photo')))} da largura`], ['step', M.photoStep(M.U(s, 'photo'))]] },
  photowork: { text: "A obra sendo fotografada, inteira, num pedestal baixo.", facts: () => [['check', "luz, foco, nitidez geral"]] },
  photocam: { text: "A câmera, na altura da obra e de frente para ela, para que a obra não fique distorcida.", facts: () => [['height', "o meio da obra"]] },
  limits: { text: "Os cinco campos de cada obra, cada um com o comprimento do seu limite em caracteres, incluindo espaços.", facts: () => [...M.FIELDS.map(f => [f.name, `${f.max}`]), ["por obra", `${M.PER_WORK}`]] },
  typed: { text: "A entrada de uma estudante hipotética para uma obra hipotética, digitada campo a campo.", facts: s => { const f = fld(s); return [['field', f.name], ['used', `${M.LEN[f.key]} of ${f.max}`]]; } },
  sheet: { text: 'Paper found on the ground, and the drawing of a tree made on it: the CED’s example.', facts: () => [['plainly', TP.materials], ['specifically', TS.materials]] },
  twig: { text: "Um graveto com a ponta queimada, usado como carvão. ‘Burned twig’ diz o que ‘charcoal’ esconde.", facts: s => [['materials', `${tw(s).materials} (${tw(s).materials.length})`], ['processes', `${tw(s).processes} (${tw(s).processes.length})`]] },
  synthbase: { text: "A base sobre a qual os três componentes ficam.", facts: () => [['components', "materiais, processos, ideias"]] },
  components: { text: "Um material, um processo e uma ideia: separados, não têm relação; alinhados e em contato, têm relação.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["rubrica C", t.c]]; } },
  unified: { text: "Uma obra sintetizada: os três integrados num só resultado, o todo maior que as partes.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["pontos da nota", t.pts]]; } },
  steps: { text: "Os cinco pontos da nota da rubrica do Selected Works, cada um com seu nível de habilidade.", facts: () => M.RUBRIC.map(r => [`${r.pt}`, `${r.skill}; ${r.rel.toLowerCase()}`]) },
  marker: { text: "O ponto mais alto da nota que este portfólio hipotético pode alcançar pela rubrica e suas regras de decisão.", facts: s => { const c = kase(s); return [['portfolio', c.name], ["pode chegar a", `${M.best(c)}`]]; } },
  evidence: { text: "Onde só a evidência visual colocaria o portfólio: a coluna cujas descrições ela melhor combina.", facts: s => [['column', `${kase(s).level}`]] },
  cap: { text: "Uma regra de decisão: escrita que não identifica materiais, processos e ideias, ou que não tem relação nenhuma com as obras, limita a nota a 2.", facts: s => [["vale agora", M.capped(kase(s)) ? 'yes' : 'no'], ['cap', `${M.CAP}`]] },
  source: { text: "Uma imagem preexistente: deve receber crédito completo no campo Image Citation.", facts: () => [['citation', `${F('citation').max} characters`]] },
  transformed: { text: "A obra do estudante: a fonte transformada de forma observável, por prática, experimentação e revisão, numa forma nova e tridimensional.", facts: s => [["camadas construídas", `${Math.round(M.integU(M.U(s, 'integrity')).rise * M.LAYERS)} of ${M.LAYERS}`]] },
  portfolio: { text: "O AP Digital Portfolio, onde o trabalho é enviado e entregue, somente em formato digital.", facts: () => [['site', M.SUBMIT.site], ['opens', M.SUBMIT.opens], ['due', `${M.SUBMIT.due}, ${M.SUBMIT.time}`]] },
  uploads: { text: "As dez imagens: duas vistas de cada uma de cinco obras.", facts: s => [['uploaded', `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES}`]] },
};
