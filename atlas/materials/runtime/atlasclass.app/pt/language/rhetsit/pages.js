// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Steps and counts come from model.js. Every quotation is verbatim from the public-domain text fetched
// from the URL in the comment beside it; drafts and examples marked as written for Atlas are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
// an Atlas-written example, set off the same way but marked as ours
const ex = (t, who = "escrita para o Atlas") => q(t, who);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.COMPONENTS, CX = M.CONTEXTS;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Situação retórica", sub: "autor, público, exigence, propósito",
    body: `
      <p class="lede">No one writes into a vacuum. Something happens, someone decides to answer it, and they shape what they say for the particular people who will read or hear it.</p>
      <p>The figure is that idea as a paper diorama. A red spark, the <b>exigence</b>, sets it off. The <b>writer</b> at the desk produces a <b>message</b>, a sheet that travels toward a ring, the <b>purpose</b>, and on to an <b>audience</b> of pawns, who turn to face it. All of it stands on a floor: the <b>context</b>, the time, place and occasion.</p>
      <p>AP English Language calls this whole arrangement the <b>rhetorical situation</b>, and the course is built on one enduring understanding about it: individuals write within a particular situation and make strategic writing choices based on that situation.</p>
      <p>This chapter takes each component apart, then turns to the two things the exam asks you to do with them. As a reader, you identify the situation and explain how an argument shows an understanding of its audience’s beliefs, values or needs. As a writer, you write introductions and conclusions that fit the situation and make choices that show you understand your own audience.</p>
      <p>On the exam, rhetorical situation reading and writing questions are each 11–14% of the multiple-choice section, and both the rhetorical analysis and the argument essay ask you to demonstrate an understanding of the rhetorical situation.</p>`,
    cam: { target: [ST.stage, 2.4, 0], az: -8, el: 14, dist: 46 }, lit: 'message', look: {}, scene: 'stage',
    fig: "Uma situação retórica",
  },
  {
    kicker: "1.A · os seis componentes", title: "A situação retórica", sub: "exigence, autor, mensagem, propósito, público, contexto",
    body: `
      <p class="lede">A situação retórica de um texto se refere, em conjunto, a seis coisas: a exigence, o propósito, o público, o autor, o contexto e a mensagem.</p>
      ${tbl(['component', 'ask'], C.map(c => [`<b>${c.name}</b>`, c.q]))}
      <p>Tome um caso real. Em agosto de 1862, dezesseis meses depois do início da Guerra Civil, Horace Greeley, editor do <i>New York Tribune</i>, publicou uma carta aberta ao presidente Lincoln exigindo que ele agisse contra a escravidão. Lincoln respondeu em público:</p>
      ${q("I have just read yours of the 19th instant, addressed to myself through the “New York Tribune.” … As to the policy I “seem to be pursuing,” as you say, I have not meant to leave any one in doubt. I would save the Union. I would save it in the shortest way under the Constitution.", "Abraham Lincoln, carta a Horace Greeley, 22 de agosto de 1862")}
      ${tbl(['', "nesta carta"], [['exigence', "a carta pública de Greeley que o acusa de ter uma política pouco clara"], ['writer', "o presidente, escrevendo a um velho amigo e crítico"], ['message', "seu único objetivo é salvar a União"], ['purpose', "acabar com a dúvida sobre sua política, em público"], ['audience', "Greeley e os leitores do jornal que observam"], ['context', "agosto de 1862, a guerra indo mal; uma resposta impressa"]])}
      <p>Os componentes dependem uns dos outros. Como Greeley escreveu <i>por meio de</i> um jornal, o verdadeiro público de Lincoln também era o público em geral, e um público geral moldou o que um presidente podia dizer. É isso que significa “strategic writing choices based on that situation”.</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt (Speeches & Letters of Abraham Lincoln, 1832-1865)
    cam: { target: [ST.stage, 2.2, 0], az: 10, el: 18, dist: 44 }, lit: 'audience', look: {}, scene: 'stage',
    fig: "Seis componentes, uma situação",
  },
  {
    kicker: "1.A · exigence", title: "Exigence", sub: "o que motiva um texto",
    body: `
      <p class="lede">A <b>exigence</b> é a parte de uma situação retórica que inspira, estimula, provoca ou leva um autor a criar um texto.</p>
      <p>Costuma ser específica: um acontecimento, uma crise, uma decisão, outro texto, um convite para falar. Na figura, um acontecimento emite anéis. Eles alcançam todos, mas só o autor responde, e um texto se ergue da escrivaninha.</p>
      <p>Em 2 de abril de 1917, Woodrow Wilson abriu seu discurso a uma sessão especial do Congresso nomeando a sua exigence:</p>
      ${q("I have called the Congress into extraordinary session because there are serious, very serious, choices of policy to be made, and made immediately, which it was neither right nor constitutionally permissible that I should assume the responsibility of making. On the 3rd of February last, I officially laid before you the extraordinary announcement of the Imperial German government that on and after the 1st day of February it was its purpose to put aside all restraints of law or of humanity and use its submarines to sink every vessel that sought to approach either the ports of Great Britain and Ireland or the western coasts of Europe …", "Woodrow Wilson, discurso ao Congresso, 2 de abril de 1917")}
      <p>A exigence é a guerra submarina irrestrita da Alemanha e a decisão que ela impôs. Não é o mesmo que o assunto (a guerra com a Alemanha) nem que o propósito (pedir ao Congresso que declare guerra).</p>
      <ul>
        <li>A <b>exigence</b> responde a <i>por que agora?</i> Vem antes do texto.</li>
        <li>O <b>propósito</b> responde a <i>para quê?</i> É o que o texto espera provocar.</li>
        <li>O <b>contexto</b> responde a <i>quando, onde, em que ocasião?</i> Envolve o texto.</li>
      </ul>
      <p>Uma questão de exigence na prova costuma ter um distrator verdadeiro para a época, mas que não foi o que motivou <i>este</i> texto. Procure a causa a que o autor reage, muitas vezes citada na nota introdutória ou nas primeiras linhas.</p>`,
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.spark - 1.5, 1.4, 0], az: -10, el: 26, dist: 42 }, lit: 'event', look: {}, scene: 'spark',
    fig: "Um acontecimento que pede resposta",
  },
  {
    kicker: "1.A · propósito e mensagem", title: "Propósito e mensagem", sub: "o que o autor espera alcançar e o que o texto diz",
    body: `
      <p class="lede">O <b>propósito</b> de um texto é o que o autor espera alcançar com ele. Os autores podem ter mais de um propósito num texto. A <b>mensagem</b> é a ideia principal que o texto transmite.</p>
      <p>Enuncie um propósito com um verbo: informar, explicar, persuadir, refutar, defender, mobilizar, consolar, levar um público a agir. A figura aponta uma mensagem para três anéis; cada um que ela alcança continua aceso, porque um mesmo texto pode fazer várias coisas.</p>
      <p>A resposta de Lincoln a Greeley dá a sua mensagem em uma frase:</p>
      ${q("My paramount object in this struggle is to save the Union, and not either to save or to destroy slavery. If I could save the Union without freeing any slave, I would do it; if I could save it by freeing all the slaves, I would do it; and if I could save it by freeing some and leaving others alone, I would also do that.", "Abraham Lincoln, carta a Horace Greeley, 22 de agosto de 1862")}
      <p>E termina nomeando dois propósitos, um oficial e um pessoal:</p>
      ${q("I have here stated my purpose according to my views of official duty, and I intend no modification of my oft-expressed personal wish that all men everywhere could be free.", "a mesma carta")}
      <p>Leia o contexto e as camadas aparecem. Lincoln já tinha lido ao seu gabinete, em julho, um rascunho de proclamação de emancipação; ele emitiu a proclamação preliminar um mês depois desta carta, em setembro. Um propósito era responder a Greeley. Outro, segundo muitos historiadores, era preparar o público: se libertar os escravizados salvasse a União, ele acabara de dizer que o faria.</p>
      <p>Um bom enunciado de propósito na prova nomeia a ação, o público e o efeito: “to reassure anxious depositors that reopened banks are safe,” e não “to talk about banks.”</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt
    cam: { target: [ST.aim, 1.6, 0], az: -12, el: 16, dist: 42 }, lit: 'aims', look: {}, scene: 'aim',
    fig: "Uma mensagem, mais de um objetivo",
  },
  {
    kicker: "1.A · público", title: "Plateia", sub: "crenças, valores, necessidades e experiências compartilhados e individuais",
    body: `
      <p class="lede">Um <b>público</b> (audience) de um texto tem crenças, valores, necessidades e experiências tanto compartilhados quanto individuais.</p>
      <p>A figura dá a cada peão um emblema do que ele valoriza. Alguns emblemas são compartilhados por toda a sala (azul); outros pertencem a uma pessoa ou a um grupo (cinza). Um autor pode contar com os compartilhados e precisa lidar com o resto.</p>
      <p>O discurso de posse de John F. Kennedy (20 de janeiro de 1961) tinha um público enorme, e ele o dividiu em voz alta, grupo por grupo:</p>
      ${q("To those old allies whose cultural and spiritual origins we share, we pledge the loyalty of faithful friends. … To those new states whom we welcome to the ranks of the free, we pledge our word that one form of colonial control shall not have passed away merely to be replaced by a far more iron tyranny. … Finally, to those nations who would make themselves our adversary, we offer not a pledge but a request: that both sides begin anew the quest for peace …", "John F. Kennedy, discurso de posse, 20 de janeiro de 1961")}
      <p>Cada grupo recebe o que precisa: os aliados, lealdade; as nações recém-independentes, uma promessa contra uma nova “tyranny”; os adversários, um pedido em vez de uma promessa. Por baixo corre o que se supunha que todos compartilhavam: o desejo de sobreviver à era nuclear.</p>
      <ul>
        <li>O <b>público pretendido</b> é aquele a quem o autor se dirige ou que tem em mente; um texto pode ter um público principal e outros que escutam por perto.</li>
        <li>O público indicado numa nota introdutória (“delivered to the graduating class of a women’s college”) é evidência. Os pronomes também: <i>we</i>, <i>you</i>, “my fellow citizens.”</li>
        <li>Pergunte no que este público já acredita, o que valoriza, do que precisa e que experiência traz para o assunto.</li>
      </ul>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    cam: { target: [ST.crowd, 0.8, 0.6], az: -6, el: 22, dist: 35 }, lit: 'values', look: { appeal: 0 }, scene: 'crowd',
    fig: "Um público, com seus valores",
  },
  {
    kicker: "1.A · contexto", title: "Contexto", sub: "tempo, lugar e ocasião",
    body: `
      <p class="lede">Os autores criam textos dentro de um <b>contexto</b> particular que inclui o tempo, o lugar e a ocasião.</p>
      ${tbl(['', 'time', 'place', 'occasion'], CX.map(c => [c.who, c.time, c.place, c.occasion]))}
      <p>A figura leva uma mesma mensagem por esses três contextos, e ela muda de forma em cada um. O mesmo presidente, com oito dias de diferença, soa diferente. No Capitólio, empossado no auge da Depressão, Franklin Roosevelt falou à cerimônia:</p>
      ${q("This is a day of national consecration. And I am certain that on this day my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our people impels.", "Franklin D. Roosevelt, primeiro discurso de posse, 4 de março de 1933")}
      <p>No rádio, depois de fechar todos os bancos do país, ele falou às famílias em casa:</p>
      ${q("First of all let me state the simple fact that when you deposit money in a bank the bank does not put the money into a safe deposit vault.", "Franklin D. Roosevelt, conversa ao pé da lareira (fireside chat), 12 de março de 1933")}
      <p>A ocasião cria expectativas. Uma posse pede linguagem solene e nacional (“consecration”); uma conversa de rádio com depositantes preocupados pede explicação simples (“the simple fact”). Cada tipo de texto também tem suas <b>convenções</b>: uma carta tem saudação, um discurso pode se dirigir diretamente aos ouvintes, um editorial toma partido. O contexto inclui o que acontecia na época: as corridas aos bancos, a guerra, o debate de que o texto participa.</p>`,
    // inaugural: https://millercenter.org/the-presidency/presidential-speeches/march-4-1933-first-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.context, 0.4, 0], az: -4, el: 24, dist: 41 }, lit: 'now', look: {}, scene: 'context',
    fig: "O mesmo tipo de mensagem, três contextos",
  },
  {
    kicker: "1.A · o autor", title: "O autor", sub: "posição, relação e credibilidade",
    body: `
      <p class="lede">O <b>autor</b> é a pessoa que cria o texto, e a posição dele (cargo, experiência, relação com o público) molda como o público o ouve.</p>
      <p>As escolhas de syntax e diction (estrutura das frases e escolha de palavras) do autor influenciam como o público o percebe e podem influenciar até que ponto o público aceita o argumento. Na figura, o autor está de pé sobre blocos de reputação; a confiança do público é a barra à direita. Uma palavra carregada cai e desloca o bloco do topo.</p>
      <p>Dwight Eisenhower abriu seu discurso de despedida com a sua reputação:</p>
      ${q("Three days from now, after half a century in the service of our country, I shall lay down the responsibilities of office as, in traditional and solemn ceremony, the authority of the Presidency is vested in my successor.", "Dwight D. Eisenhower, discurso de despedida, 17 de janeiro de 1961")}
      <p>Essa reputação é o ponto do discurso. O general que comandou a invasão aliada da Europa advertiu então contra “the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.” Vindo de um crítico dos militares, seria esperado; vindo dele, foi notícia. Ele se apoia nisso de novo perto do fim: “As one who has witnessed the horror and the lingering sadness of war …”</p>
      <ul>
        <li>A <b>credibilidade</b> é o quanto este público confia neste autor neste assunto. Pode vir da experiência, do cargo ou da competência, de valores compartilhados ou da justiça com o outro lado.</li>
        <li>A escolha de palavras pode refletir o <b>viés</b> do autor e afetar a credibilidade com um público específico: um rótulo desdenhoso pode agradar a quem concorda e perder aqueles de quem o autor precisa.</li>
        <li>O autor e a voz do texto podem ser diferentes. Um satirista pode escrever como um narrador que despreza (veja a página sobre as questões de leitura).</li>
      </ul>`,
    // Eisenhower: https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address
    cam: { target: [ST.writer + 1.2, 1.6, 0], az: -10, el: 14, dist: 35 }, lit: 'standing', look: {}, scene: 'writer',
    fig: "A reputação e o que uma palavra faz com ela",
  },
  {
    kicker: "1.B · crenças, valores, necessidades", title: "Escrever para os valores de um público", sub: "como um argumento mostra que entende o seu público",
    body: `
      <p class="lede">Writers’ perceptions of an audience’s values, beliefs, needs and background guide the choices they make. To achieve a purpose, writers make choices in an attempt to relate to an intended audience’s emotions and values.</p>
      <p>The figure passes a message across the room carrying one value (blue). Those who hold it turn toward it; the rest turn away. The exam asks you to explain how an argument does that: which belief, value or need it reaches for, and with what choice.</p>
      <p>In 1792 Mary Wollstonecraft dedicated <i>A Vindication of the Rights of Woman</i> to Talleyrand, a French statesman whose recent report on national education gave girls far less schooling than boys:</p>
      ${q("Having read with great pleasure a pamphlet, which you have lately published, on National Education, I dedicate this volume to you, the first dedication that I have ever written, to induce you to read it with attention; and, because I think that you will understand me, which I do not suppose many pert witlings will, who may ridicule the arguments they are unable to answer.", "Mary Wollstonecraft, dedicatória de A Vindication of the Rights of Woman, 1792")}
      <p>She appeals to what he values: his own pamphlet, his reason, his place above “pert witlings.” Later she asks him to “weigh” her argument and insists “I plead for my sex, not for myself,” answering the suspicion that she writes from self-interest.</p>
      <p>Arguments seek to persuade or motivate action through <b>appeals</b>, the modes of persuasion:</p>
      <ul>
        <li>to the audience’s trust in the writer (<b>ethos</b>): her disinterested motive;</li>
        <li>to its reason (<b>logos</b>): his own principles of education, carried to their end;</li>
        <li>to its emotions and values (<b>pathos</b>): “the firm tone of humanity.”</li>
      </ul>
      <p>On the exam, a good answer connects a choice to the audience: not “she uses flattery,” but “she praises his pamphlet so that rejecting her argument would mean rejecting his own principles.”</p>`,
    // Wollstonecraft: https://www.gutenberg.org/cache/epub/3420/pg3420.txt
    cam: { target: [ST.crowd, 0.8, 1.0], az: 8, el: 18, dist: 35 }, lit: 'appeal', look: { appeal: 1 }, scene: 'crowd',
    fig: "Um apelo encontra o seu valor",
  },
  {
    kicker: "1.B · comparações e escolha de palavras", title: "Comparações, diction e viés", sub: "relacionar-se com o público, ou perdê-lo",
    body: `
      <p class="lede">Os autores podem fazer <b>comparações</b> (símiles, metáforas, analogias, anedotas) para se relacionar com um público. Para fazer avançar o propósito do autor, as comparações eficazes precisam ser compartilhadas e compreendidas pelo público.</p>
      <p>A figura estende uma comparação como uma prancha do autor ao público. Sem nada do lado do público em que se apoiar, ela cai; sobre uma experiência compartilhada (o pilar azul), ela se sustenta e a mensagem atravessa.</p>
      <p>A conversa de rádio de Roosevelt pôs fim a um pânico bancário com imagens que todo ouvinte possuía:</p>
      ${q("I can assure you that it is safer to keep your money in a reopened bank than under the mattress.", "Franklin D. Roosevelt, conversa ao pé da lareira (fireside chat), 12 de março de 1933")}
      <p>Todos conheciam o colchão. Uma comparação com o mercado de títulos teria sido verdadeira e inútil para a maioria. Em 1895, Booker T. Washington construiu seu discurso na Exposição de Atlanta sobre uma anedota que seus ouvintes podiam imaginar:</p>
      ${q("A ship lost at sea for many days suddenly sighted a friendly vessel. From the mast of the unfortunate vessel was seen a signal, “Water, water; we die of thirst!” The answer from the friendly vessel at once came back, “Cast down your bucket where you are.”", "Booker T. Washington, discurso na Exposição de Atlanta, 18 de setembro de 1895")}
      <p>A escolha de palavras funciona do mesmo modo. As escolhas de diction e syntax (palavras e estrutura das frases) do autor influenciam como o público o percebe, e a escolha de palavras pode refletir vieses e afetar a credibilidade com um público específico. Roosevelt chama os saques em pânico de “hoarding” e diz que isso “has become an exceedingly unfashionable pastime”: uma expressão leve, ligeiramente zombeteira, que envergonha o comportamento sem insultar os ouvintes.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Washington: https://www.gutenberg.org/cache/epub/2376/pg2376.txt (Up From Slavery, chapter XIV)
    cam: { target: [ST.bridge, 1.8, 0], az: -10, el: 14, dist: 40 }, lit: 'plank', look: {}, scene: 'bridge',
    fig: "Uma comparação precisa de um pilar",
  },
  {
    kicker: "1.B · uma mensagem, dois públicos", title: "Uma mensagem, dois públicos", sub: "evidência, organização e linguagem escolhidas para o leitor",
    body: `
      <p class="lede">Because audiences are unique and dynamic, writers must consider the perspectives, contexts and needs of the intended audience when making choices of evidence, organization and language.</p>
      <p>Roosevelt named his two audiences in his first sentence, and chose the larger one:</p>
      ${q("I want to talk for a few minutes with the people of the United States about banking—with the comparatively few who understand the mechanics of banking but more particularly with the overwhelming majority who use banks for the making of deposits and the drawing of checks.", "Franklin D. Roosevelt, conversa ao pé da lareira (fireside chat), 12 de março de 1933")}
      <p>The figure splits one claim (red) into two versions and sends each to its room. Here is one claim written for Atlas twice:</p>
      ${ex("Our district should start high school at 8:30 instead of 7:25. Pushing the first bell back an hour would cost about $40,000 a year in bus contracts; the attendance and grade gains in districts that made the change suggest the cost would be repaid.", "para o conselho escolar (escrito para o Atlas)")}
      ${ex("What if first period started after the sun came up? An 8:30 start means an extra hour of sleep on school nights, and that hour would show up in how you feel, and in your grades, by spring.", "para os alunos (escrito para o Atlas)")}
      ${tbl(['', "conselho escolar", 'students'], [['evidence', "custo, resultados em outros distritos", "o próprio sono e as próprias manhãs"], ['organization', "primeiro a afirmação, depois custo e retorno", "primeiro a pergunta, depois a mudança"], ['language', "formal, terceira pessoa", "direto, segunda pessoa"]])}
      <p>The claim never changes; everything around it does. Showing that you see why (what each audience needs to be persuaded) is the core of the skill, as a reader and as a writer.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.two, 1.2, 0], az: -4, el: 16, dist: 41 }, lit: 'versions', look: {}, scene: 'two',
    fig: "Uma afirmação, duas versões",
  },
  {
    kicker: "1.A · questões de leitura", title: "Questões de leitura sobre a situação", sub: "como a prova pergunta sobre autor, público, exigence e propósito",
    body: `
      <p class="lede">Todo conjunto de leitura abre com uma nota introdutória (headnote): “The following passage is excerpted from …”. Ela nomeia o autor, a data e, muitas vezes, o público e a ocasião. Leia-a como parte do texto.</p>
      <p>As questões sobre a situação têm algumas formas estáveis:</p>
      <ul>
        <li>Which of the following best describes the writer’s <b>exigence</b>?</li>
        <li>The writer’s <b>primary purpose</b> in the passage is to …</li>
        <li>The <b>audience</b> of the passage is most likely …</li>
        <li>The writer refers to X most likely in order to … (uma escolha explicada pelo público)</li>
        <li>The writer’s attitude toward the audience is best described as …</li>
      </ul>
      <p>A resposta certa se encaixa no texto <i>inteiro</i>. As erradas falham de maneiras conhecidas: estreitas demais (verdadeiras para um parágrafo), amplas demais (verdadeiras para qualquer texto), verdadeiras mas não o que motivou este texto, o público errado ou uma palavra extrema que o texto nunca sustenta.</p>
      <p>As questões de propósito são mais difíceis quando a voz não é a do autor. <i>A Modest Proposal</i> (1729), de Jonathan Swift, abre na voz de um reformador sóbrio:</p>
      ${q("It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabbin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags, and importuning every passenger for an alms.", "Jonathan Swift, A Modest Proposal, 1729")}
      <p>O propósito do narrador é propor que os pobres vendam seus bebês como comida. O propósito de Swift é o oposto: chocar os leitores para que vejam como os poderosos já tratam os pobres irlandeses. Quando uma questão pergunta o propósito do autor, trata-se do de Swift.</p>`,
    // Swift: https://www.gutenberg.org/cache/epub/1080/pg1080.txt
    cam: { target: [ST.stage + 0.5, 2.4, 0], az: -18, el: 10, dist: 46 }, lit: 'purpose', look: {}, scene: 'stage',
    fig: "Seis perguntas para fazer a todo texto",
  },
  {
    kicker: "2.A · introduções", title: "Escrever uma introdução", sub: "orientar, envolver, focar",
    body: `
      <p class="lede">A <b>introdução</b> de um argumento apresenta ao público o assunto e/ou o autor do argumento. Uma introdução pode apresentar a tese do argumento.</p>
      <p>Uma introdução pode orientar, envolver e/ou focar o público apresentando citações, afirmações intrigantes, anedotas, perguntas, estatísticas, dados, informações contextualizadas ou um cenário. Na figura, o leitor pisa na introdução, passando por três degraus (orientar, envolver, focar) e pela tese, antes de o desenvolvimento começar.</p>
      <p>Henry David Thoreau abre “Civil Disobedience” (1849) com uma citação e depois a leva além do que seus donos pretendiam:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” …", "Henry David Thoreau, Civil Disobedience, 1849")}
      <p>O lema conhecido orienta os leitores que o conhecem; a virada (“not at all”) os envolve; o resto da abertura foca o caso em questão, a Guerra Mexicana.</p>
      <p>Na prova, a introdução de um ensaio é curta: duas a quatro frases que situam o assunto e terminam numa tese defensável. Numa análise retórica, ela situa o texto:</p>
      ${ex("Days after ordering every bank in the country closed, Franklin Roosevelt went on the radio to explain why it was safe to put money back. Speaking to “the overwhelming majority who use banks” rather than to bankers, he trades financial terms for plain facts and household images, so that by the end the panic itself, not the banks, seems the thing to fear.", "a student introduction (written for Atlas)")}
      <p>Evite aberturas que serviriam para qualquer ensaio (“Throughout history, people have …”). Pergunte do que este público precisa primeiro: contexto, uma razão para se importar ou a própria afirmação, e se a tese funciona melhor logo no início ou guardada para o fim.</p>`,
    // Thoreau: https://www.gutenberg.org/cache/epub/71/pg71.txt
    cam: { target: [ST.frame - 3, 1.0, 0], az: -16, el: 18, dist: 32 }, lit: 'intro', look: {}, scene: 'frame',
    fig: "Conduzido para dentro: orientar, envolver, focar",
  },
  {
    kicker: "2.A · conclusões", title: "Escrever uma conclusão", sub: "um fecho unificado",
    body: `
      <p class="lede">A <b>conclusão</b> de um argumento leva o argumento a um fecho unificado. Uma conclusão pode apresentar a tese do argumento.</p>
      <p>Ela pode envolver e/ou focar o público explicando a importância do argumento num contexto mais amplo, fazendo conexões, chamando o público a agir, sugerindo uma mudança de comportamento ou de atitude, propondo uma solução, deixando ao público uma imagem marcante, explicando implicações, resumindo o argumento ou retomando a introdução. Na figura, quando o leitor chega, um arco liga o fim ao começo e uma seta aponta para além do ensaio.</p>
      <p>Três finais, três escolhas dessa lista:</p>
      ${q("And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.", "John F. Kennedy, discurso de posse, 1961: um chamado à ação")}
      ${q("It is your problem no less than it is mine. Together we cannot fail.", "Franklin D. Roosevelt, conversa ao pé da lareira, 1933: uma mudança de atitude, compartilhada")}
      ${q("To such a task we can dedicate our lives and our fortunes, everything that we are and everything that we have, with the pride of those who know that the day has come when America is privileged to spend her blood and her might for the principles that gave her birth and happiness and the peace which she has treasured. God helping her, she can do no other.", "Woodrow Wilson, mensagem de guerra, 1917: importância no contexto mais amplo")}
      <p>Na prova, uma conclusão que só repete a tese não rende nada a mais. Uma que explica as implicações ou os limites do argumento situando-o num contexto mais amplo é um dos modos que a Linha C da rubrica do ensaio argumentativo cita para demonstrar sofisticação. Uma conclusão para o ensaio sobre o horário de início das aulas poderia voltar ao ponto de ônibus às 7:25, no escuro, da introdução, agora ao nascer do sol.</p>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.frame + 1, 1.6, 0], az: 12, el: 18, dist: 38 }, lit: 'outro', look: {}, scene: 'frame',
    fig: "Conduzido para fora, e de volta ao começo",
  },
  {
    kicker: "2.B · escrever para um público", title: "Demonstrar que se compreende o público", sub: "pontos em comum, objeções e registro",
    body: `
      <p class="lede">Now turn it around: you are the writer, and your choices must show that you understand your audience’s beliefs, values or needs.</p>
      <p>Before you write, ask: who is the audience, what do they already know, what do they value, what will make them doubt me, and how do I want them to see me? The figure shows three answers at work.</p>
      <ul>
        <li><b>Common ground.</b> Start from a value you share with skeptics (the blue floor under both sides): “We all want students to be safe on the way to school.” A reader who agrees with your premise is halfway to your claim.</li>
        <li><b>Anticipate objections.</b> Name the strongest reason a reader might reject you, and answer it before they raise it (the blue blocks stopping the red arrows). A <b>concession</b> grants what is true in it; a <b>rebuttal</b> shows why it does not decide the question.</li>
        <li><b>Register and diction.</b> Choose a level of formality and words that build credibility with this reader. Avoid slang where it would undercut a serious point; don’t define terms the audience already uses, and do define ones it doesn’t.</li>
        <li><b>Evidence they trust.</b> Budget figures for a board, a teacher’s observation for parents, an experience students recognize for students.</li>
      </ul>
      ${ex("Some parents worry that a later start would push sports and jobs into the evening. That cost is real: practices would end about an hour later. But the districts that changed kept their athletic seasons by moving practices, not canceling them, and an athlete who sleeps eight hours plays better than one who sleeps six.", "uma objeção antecipada, concedida e respondida (escrito para o Atlas)")}
      <p>On the argument and synthesis essays, this is also how you show complexity: an essay that sees what a thoughtful opponent would say and answers it reads as an argument made to real people.</p>`,
    cam: { target: [ST.objection, 1.2, 0], az: -12, el: 18, dist: 34 }, lit: 'answer', look: {}, scene: 'objection',
    fig: "Objeções respondidas antes de chegarem",
  },
  {
    kicker: "2.B · questões de redação", title: "Questões de redação sobre a situação", sub: "qual alternativa melhor atende a este propósito e a este público",
    body: `
      <p class="lede">As questões de redação (writing questions) dão um rascunho com frases numeradas e pedem que você o revise. As questões de situação perguntam sempre a mesma coisa: qual alternativa faz o que o autor quer, para este público?</p>
      <p>O enunciado nomeia o objetivo. Formas típicas:</p>
      <ul>
        <li>Which of the following sentences, if placed before sentence 1, would both capture the audience’s interest and provide the most effective introduction to the topic?</li>
        <li>The writer wants to appeal to an audience of [parents, city officials, scientists]. Which version of sentence 4 best achieves this purpose?</li>
        <li>Which choice most effectively concludes the paragraph by emphasizing the significance of the argument?</li>
        <li>The writer wants to address a likely objection from readers who … Which sentence best accomplishes this goal?</li>
      </ul>
      <p>Resolva assim. Primeiro, sublinhe o objetivo no enunciado: o público e a tarefa. Segundo, leia as frases em volta da lacuna. Terceiro, teste cada alternativa contra <i>as duas</i> partes do objetivo: na figura, quatro frases tentam ocupar a lacuna e só uma se encaixa. Os distratores costumam ser boas frases que fazem o trabalho errado: interessantes, mas fora do assunto; precisas, mas secas; persuasivas para o público errado; ou uma repetição onde o enunciado pede a importância do argumento.</p>
      ${ex("(1) Our city spends $2.1 million a year cleaning up litter. (2) A ten-cent deposit on bottles and cans would cut that cost. (3) Michigan, which pays a ten-cent deposit, has one of the highest container return rates in the country. (4) ______", "um rascunho de aluno (escrito para o Atlas)")}
      <p>Se o autor quer terminar apelando a vereadores preocupados com o orçamento, a melhor frase 4 volta ao dinheiro da cidade (“every container returned is one the city does not pay to pick up”), e não à beleza dos parques, por mais verdadeira que ela seja.</p>`,
    cam: { target: [ST.fit, 0.4, 0.6], az: -6, el: 26, dist: 30 }, lit: 'cands', look: {}, scene: 'fit',
    fig: "Quatro alternativas, uma lacuna",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const comp = k => C.find(c => c.key === k);
const plate = k => ({ text: `${comp(k).name}: ${comp(k).text}.`, facts: () => [['ask', comp(k).q]] });
export const PLATES = {
  exigence: plate('exigence'), writer: plate('writer'), message: plate('message'), purpose: plate('purpose'), audience: plate('audience'), context: plate('context'),
  world: { text: "O mundo ao redor de quem escreve, onde os acontecimentos atingem todos.", facts: () => [["na figura", "o piso por onde os anéis se espalham"]] },
  event: { text: "A exigence: o que inspira, estimula, provoca ou leva alguém a criar um texto.", facts: () => [['examples', "um acontecimento, uma crise, uma decisão, outro texto, um convite"], ['asks', "por que agora?"]] },
  writer2: { text: "O autor, que responde à exigence com um texto.", facts: () => [["na figura", "uma folha se ergue quando o anel chega"]] },
  text: { text: "O texto: o que o autor produz em resposta à exigence.", facts: s => [['now', M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "ainda sem motivação" : "sendo escrito"]] },
  others: { text: "Espectadores. O mesmo acontecimento chega até eles, mas eles não respondem a ele: a exigence pertence a uma situação, não apenas a um acontecimento.", facts: () => [['bystanders', '6']] },
  floor2: { text: "A situação: um autor, uma mensagem e o que o autor quer que ela faça.", facts: () => [['aims', `${M.AIMS.length}`]] },
  writer4: { text: "O autor, que decide para que serve o texto.", facts: () => [['purpose', "o que o autor espera alcançar"]] },
  aims: { text: "Propósitos: um texto pode ter mais de um. Cada anel que a mensagem alcança permanece aceso pelo resto do ciclo.", facts: s => { const a = M.AIMS[M.turn(s, 'aim', M.AIMS.length).k]; return [['now', a.name], ["ou seja", a.verb]]; } },
  message2: { text: "A mensagem: a ideia principal que o texto transmite. A faixa vermelha é a sua afirmação (claim).", facts: () => [["uma mensagem", "vários propósitos"]] },
  floor3: { text: "A sala onde o público se reúne.", facts: () => [['groups', `${M.GROUPS.length}`]] },
  audience2: { text: "Um público: crenças, valores, necessidades e experiências, compartilhados e individuais.", facts: () => [['people', `${M.CROWD_N}`], ['groups', `${M.GROUPS.length}`]] },
  values: { text: "Cada selo é um valor que uma pessoa tem. Azul: o valor a que esta mensagem apela. Cinza: os outros.", facts: () => [["têm o valor azul", `${M.SHARE} of ${M.CROWD_N}`]] },
  appeal: { text: "Um apelo: uma escolha que busca uma crença, um valor ou uma necessidade do público. Quem os tem se volta para ela.", facts: () => [["modos de persuasão", "ethos, logos, pathos"]] },
  occasion: { text: "Três contextos: cada um com um momento, um lugar e uma ocasião.", facts: () => CX.map(c => [c.who.split(' ').pop(), `${c.time}, ${c.occasion}`]) },
  now: { text: "O contexto atual, em vermelho: a situação em que a mensagem está agora.", facts: s => { const c = CX[M.ctxAt(s).k]; return [['time', c.time], ['place', c.place], ['occasion', c.occasion], ['form', c.form]]; } },
  listeners: { text: "O público que cada contexto traz: uma multidão no Capitólio, famílias diante do rádio, leitores de jornal.", facts: () => [["por contexto", "3 na figura"]] },
  message3: { text: "A mensagem, remodelada por cada contexto: formal, simples, breve.", facts: s => [['now', CX[M.ctxAt(s).k].form]] },
  floor4: { text: "Um autor e um público.", facts: () => [['audience', "8 na figura"]] },
  standing: { text: "A posição do autor, construída com experiência, papel e um interesse compartilhado com o público.", facts: () => M.STANDING.map((n, i) => [`block ${i + 1}`, n]) },
  writer3: { text: "O autor, percebido pelo que o público sabe dele e pelo que o texto mostra.", facts: s => [['now', M.writerStep(M.U(s, 'writer'))]] },
  bias: { text: "Uma palavra carregada: uma escolha de palavras que revela um viés pode custar credibilidade junto aos leitores de que o autor mais precisa.", facts: () => [['example', "um rótulo depreciativo para o outro lado"]] },
  audience3: { text: "O público, decidindo até que ponto confiar neste autor neste assunto.", facts: () => [["eles avaliam", "posição, imparcialidade, escolha de palavras"]] },
  cred: { text: "Credibilidade: até que ponto este público confia neste autor. Ela sobe com a posição e cai com a palavra carregada.", facts: s => { const p = M.writerU(M.U(s, 'writer')); return [['credibility', `${Math.round(100 * Math.max(0, (smoothIn(M.U(s, 'writer')) - 0.55 * p.tip) * (1 - p.out)))}%`]]; } },
  banks: { text: "Autor e público, com uma distância entre o que um sabe e o que o outro sabe.", facts: () => [["a ponte", "uma comparação"]] },
  pier: { text: "Terreno comum: o que o público já sabe ou já viveu. Uma comparação precisa se apoiar nele.", facts: () => [['example', "um colchão, um navio no mar"]] },
  plank: { text: "Uma comparação: um símile, uma metáfora, uma analogia ou uma anedota, lançada da ideia do autor até a experiência do público.", facts: s => [['now', M.BRIDGES[M.bridgeAt(s).k].name], ['holds', M.BRIDGES[M.bridgeAt(s).k].holds ? 'yes' : 'no']] },
  message4: { text: "A mensagem, atravessando sobre uma comparação que se sustenta.", facts: () => [['crosses', "só em terreno comum"]] },
  floor5: { text: "Duas salas, dois públicos.", facts: () => M.AUDS.map(a => [a.name, a.wants]) },
  claim: { text: "A afirmação (claim): a mesma posição nas duas versões.", facts: () => [['changes', 'never']] },
  versions: { text: "Duas versões: evidências, organização e linguagem escolhidas para cada público em torno de uma só afirmação (claim).", facts: () => M.AUDS.map(a => [a.name, `${a.register}; ${a.wants}`]) },
  board: { text: "O conselho escolar: a versão que ele recebe começa pela afirmação (claim) e depois traz custo e resultados.", facts: () => [['register', M.AUDS[0].register]] },
  students: { text: "Os alunos: a versão que eles recebem começa com uma pergunta sobre as próprias manhãs.", facts: () => [['register', M.AUDS[1].register]] },
  intro: { text: "A introdução: orienta, envolve e concentra o público, com uma citação, uma afirmação intrigante, uma anedota, uma pergunta, uma estatística, um contexto ou um cenário.", facts: () => [['steps', M.INTRO.join(', ')]] },
  thesis: { text: "A tese (thesis). Aqui ela fecha a introdução; um argumento pode reservá-la para a conclusão.", facts: () => [['where', "introdução ou conclusão"]] },
  body: { text: "O desenvolvimento: a linha de raciocínio, um parágrafo de cada vez (Capítulo 3).", facts: () => [['paragraphs', `${M.BODY_N} na figura`]] },
  outro: { text: "A conclusão: um fecho unificado que explica a importância, faz conexões, convoca à ação, deixa uma imagem ou retoma a introdução.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "recomeçando"]] },
  reader: { text: "O leitor, conduzido para dentro pela introdução e para fora pela conclusão.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "recomeçando"]] },
  ground: { text: "Ponto em comum: um valor que o autor compartilha com leitores céticos, sob os dois lados do argumento.", facts: () => [['example', "we all want students safe on the way to school"]] },
  argument: { text: "O argumento do autor: suas afirmações, sua posição.", facts: () => [['claims', '3']] },
  skeptics: { text: "Leitores céticos: a parte do público que o argumento mais precisa conquistar.", facts: () => [['objections', `${M.OBJ.n}`]] },
  objectionA: { text: "Uma objeção: o motivo que um leitor tem para duvidar do argumento.", facts: s => [['now', M.OBJECTIONS[M.objAt(s).k]]] },
  answer: { text: "Uma resposta, dada antes de a objeção chegar: uma concessão do que há de verdadeiro nela e uma refutação.", facts: s => [['now', M.ANSWERS[M.objAt(s).k]]] },
  draft: { text: "Um rascunho, frase por frase, com um lugar a preencher.", facts: () => [['sentences', "4, uma faltando"]] },
  gap: { text: "A lacuna: o que se encaixa é decidido pelo propósito e pelo público do enunciado, não por qual frase é a melhor em geral.", facts: () => [['test', "as duas partes do objetivo"]] },
  cands: { text: "Quatro alternativas. Uma serve ao propósito e ao público; as outras são boas frases fazendo o trabalho errado.", facts: s => { const i = [0, 1, 3, 2][M.fitAt(s).k]; return [['trying', `(${M.CANDS[i]})`], ['fits', i === M.FIT_KEY ? 'yes' : 'no']]; } },
};
function smoothIn(u) { return M.smooth(0.04, 0.42, u); }
