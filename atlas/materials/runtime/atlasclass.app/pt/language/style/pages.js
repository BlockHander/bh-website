// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage is quoted verbatim from a public-domain text fetched for this chapter (URL beside it);
// sentences without a source were written for Atlas and the page says so. Figure words and weights come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

// a passage, set off, with its source on the line below
const q = (t, who) => `<blockquote>${t}<span class="who">${who}</span></blockquote>`;
const E = M.EXAM, J = M.JOINTS, C = M.COMPARE;
const PAINE = "Thomas Paine, <i>The American Crisis</i>, No. I, December 1776";   // https://www.gutenberg.org/cache/epub/3741/pg3741.txt
const DOUG = "Frederick Douglass, <i>Narrative of the Life of Frederick Douglass</i>, 1845, chapter VI";   // https://www.gutenberg.org/cache/epub/23/pg23.txt
const FDR33 = "Franklin D. Roosevelt, primeiro discurso de posse, 4 de março de 1933";   // https://www.presidency.ucsb.edu/documents/inaugural-address-8
const FDR41 = "Franklin D. Roosevelt, address to Congress, December 8, 1941";   // https://www.presidency.ucsb.edu/documents/address-congress-requesting-declaration-war-with-japan
const JFK = "John F. Kennedy, discurso de posse, 20 de janeiro de 1961";   // https://www.presidency.ucsb.edu/documents/inaugural-address-2
const EMER = "Ralph Waldo Emerson, “Self-Reliance,” 1841";   // https://www.gutenberg.org/cache/epub/2944/pg2944.txt
const WALDEN = "Henry David Thoreau, <i>Walden</i>, 1854";   // https://www.gutenberg.org/cache/epub/205/pg205.txt
const SWIFT = "Jonathan Swift, <i>A Modest Proposal</i>, 1729";   // https://www.gutenberg.org/cache/epub/1080/pg1080.txt
const scaleTable = `<table class="data"><tr><th>palavra</th><th>conotação</th></tr>${M.SCALE.map(s => `<tr><td>${s.w}</td><td>${M.feel(s.c)}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>sinal</th><th>o que diz sobre as duas partes</th></tr>${J.map(j => `<tr><td>${j.mark} (${j.sign.trim()})</td><td>${j.job}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: 'Style', sub: "dicção, comparações, sintaxe e pontuação",
    body: `
      <p class="lede">Two writers can make the same claim and sound nothing alike. The difference is <b>style</b>: the mix of word choice, syntax and conventions a writer uses.</p>
      <p>The figure runs one sentence, written for Atlas, through all three. A single word changes, “approved” to “forced through”, and the council goes from doing its job to bullying. The dependent clause moves from the front to the back. The comma marks where the opening clause ends, and goes when the clause moves.</p>
      <p>The course frames every one of these as a choice. Its enduring understanding for style: the rhetorical situation informs the strategic stylistic choices that writers make. A writer picks a word, a comparison or a sentence shape because of the audience, the purpose and the moment. Your job, reading, is to explain the choice by its effect on that audience; writing, it is to make choices that serve your own purpose.</p>
      <p>This chapter covers the four style skills in order: word choice and comparisons, clauses and how they combine, and grammar and punctuation.</p>
      <p>On the exam, style is two of the eight skill categories in the multiple-choice section: ${E.stlRead} of it reading style, ${E.stlWrite} writing style. In the essays, analysis of style is part of row B, and row C (sophistication) can be earned by “employing a style that is consistently vivid and persuasive.”</p>`,
    cam: { target: [ST.row, 1.4, 0], az: -8, el: 18, dist: 46 }, lit: 'word', look: {}, scene: 'row',
    fig: "Uma frase, três tipos de escolha",
  },
  {
    kicker: "7.A · denotação e conotação", title: "Dicção: o que uma palavra significa e o que ela sugere", sub: "denotação, conotação e a impressão que o leitor tem do autor",
    body: `
      <p class="lede">As palavras têm uma <b>denotação</b>, o significado de dicionário, e uma <b>conotação</b>, os sentimentos e as associações que vêm com elas.</p>
      <p>A figura põe numa escala cinco palavras com uma só denotação (${M.DENOTE}). Chame alguém de thrifty e você o elogia; chame de stingy e o acusa do mesmo hábito. Onde uma palavra fica é um julgamento do leitor, mas a ordem não está em dúvida:</p>
      ${scaleTable}
      <p><b>Dicção</b> (diction) é a escolha de palavras do autor. Paine abre seu primeiro texto de <i>Crisis</i>, escrito quando o exército de Washington recuava por Nova Jersey, com duas frases famosas:</p>
      ${q("THESE are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands it now, deserves the love and thanks of man and woman.", PAINE)}
      <p>Um summer soldier é, por denotação, quem serve no verão. A conotação faz o trabalho: alguém que só serve quando é fácil. “Sunshine patriot” diz o mesmo sobre o patriotismo, e “shrink” torna a retirada pequena e covarde.</p>
      <p>A revisão mostra a dicção com mais clareza. O National Archives guarda o rascunho datilografado da mensagem de guerra de Roosevelt: sua primeira linha dizia “a date which will live in world history.” Ele a mudou à mão. O discurso que ele fez:</p>
      ${q("Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.", FDR41)}
      <p>As duas versões denotam que a data será lembrada. Só “infamy” diz que ela será lembrada pela desonra, e põe a desonra sobre o Japão.</p>`,
    cam: { target: [ST.scale, 1.2, 0], az: -6, el: 18, dist: 50 }, lit: 'pointer', look: {}, scene: 'scale',
    fig: "Um sentido, cinco sentimentos",
  },
  {
    kicker: "7.A · palavras descritivas e precisas", title: "Palavras descritivas e precisas", sub: "modificadores que tomam partido; palavras que deixam uma só leitura",
    body: `
      <p class="lede">As palavras descritivas, como adjetivos e advérbios, fazem duas coisas ao mesmo tempo: qualificam ou modificam o que descrevem e transmitem a perspectiva do autor sobre isso.</p>
      <p>Roosevelt poderia ter dito que Pearl Harbor foi atacado. Ele disse que foi atacado “suddenly and deliberately.” “Suddenly” descreve; “deliberately” acusa. Mais adiante no mesmo discurso, pediu ao Congresso que declarasse guerra “since the unprovoked and dastardly attack by Japan.” Dois adjetivos decidem a moral do episódio antes de o Congresso votar.</p>
      <p>A escolha de palavras <b>precisa</b> reduz a confusão e pode ajudar o público a perceber a perspectiva do autor. Uma palavra vaga deixa o leitor escolher entre sentidos; uma precisa escolhe por ele. A figura testa três verbos numa só frase, escrita para o Atlas: “The school ___ phones in class.”</p>
      <ul>${M.PRECISE.verbs.map(v => `<li>“${v.w}”: ${v.n.length === 1 ? "uma só leitura" : `${v.n.length} readings`} (${v.n.map(i => M.PRECISE.readings[i]).join('; ')})</li>`).join('')}</ul>
      <p>Um autor que discute a regra precisa que o leitor saiba qual regra. “Changed” a esconde; “banned” a declara, e declara de que lado o autor está.</p>
      <p>Ao analisar a dicção, cite a palavra, diga o que ela sugere além da denotação e diga o que isso faz pelo argumento: “deliberately” transforma um ataque em crime, o que faz da guerra uma resposta e não uma escolha.</p>`,
    cam: { target: [ST.precise - 0.3, 2.6, 0], az: -8, el: 16, dist: 58 }, lit: 'verb', look: {}, scene: 'precise',
    fig: "Um verbo vago, um preciso",
  },
  {
    kicker: "7.A · tom", title: "Tom: a atitude do autor", sub: "lido na escolha de palavras e em suas conotações",
    body: `
      <p class="lede">O <b>tom</b> (tone) de um autor é a atitude ou o sentimento dele sobre um assunto, transmitido pela escolha de palavras e pelo estilo de escrita.</p>
      <p>Os leitores inferem o tom pela escolha de palavras e, sobretudo, pelas conotações positivas, negativas ou de outro tipo das palavras. Roosevelt assumiu o cargo em março de 1933, com bancos quebrando por todo o país:</p>
      ${q(M.FDR33, FDR33)}
      <p>A figura pesa numa balança nove de suas palavras e expressões: ${M.TONE_POS} têm conotações positivas (truth, boldness, endurance, revival), ${M.TONE_NEG} negativas (shrinking, terror, paralysis). O braço pende para a confiança. Esse é o tom: franco e resoluto. Ele nomeia o medo e depois o descarta como “nameless, unreasoning, unjustified.”</p>
      <p>Nomeie um tom com palavras precisas, como faz a prova. Não “positivo”, mas <i>resolute</i>, <i>reverent</i>, <i>admiring</i>, <i>urgent</i>; não “negativo”, mas <i>indignant</i>, <i>contemptuous</i>, <i>sardonic</i>, <i>grave</i>, <i>wry</i>. E diga em relação a quê: Roosevelt é confiante quanto à nação e desdenhoso do medo.</p>
      <p>Os pesos na figura são um julgamento de leitor, não uma medição. O que torna forte uma afirmação sobre o tom é a evidência: as palavras citadas e o que elas sugerem.</p>`,
    cam: { target: [ST.tone, 5.0, 0], az: -6, el: 10, dist: 56 }, lit: 'positive', look: {}, scene: 'tone',
    fig: "Palavras pesadas até formar um tom",
  },
  {
    kicker: "7.A · mudanças de tom", title: "Mudanças de tom e ironia", sub: "quando a atitude vira e quando ela diz o oposto",
    body: `
      <p class="lede">As mudanças de tom (shifts in tone) de uma parte do texto para outra podem sugerir que o autor qualifica, refina ou reconsidera sua perspectiva sobre um assunto.</p>
      <p>Douglass descreve Sophia Auld, sua nova senhora em Baltimore, como a conheceu no início (algumas frases omitidas):</p>
      ${q(`${M.SHIFT.slice(0, M.HINGE).map(s => s.t).join(' … ')}<br><br>${M.SHIFT.slice(M.HINGE).map(s => s.t).join(' ')}`, DOUG)}
      <p>A figura traça o tom como uma linha sobre as sete frases. Ela segue calorosa, vira na dobradiça, “But, alas!”, e cai. A mudança é o argumento: a escravidão a corrompeu. O mesmo rosto, a mesma voz e o mesmo olhar voltam na última frase, cada um transformado (“that cheerful eye … that voice … that angelic face”), e assim o leitor vê a mudança acontecer a uma só pessoa.</p>
      <p>Procure mudanças em palavras como <i>but</i>, <i>yet</i>, <i>still</i>, <i>however</i>, num novo parágrafo e onde a dicção muda de registro.</p>
      <p><b>Ironia</b> (irony): os autores podem sinalizar uma perspectiva complexa ou irônica por meio de escolhas estilísticas. A ironia pode surgir da diferença entre um argumento e as expectativas ou os valores dos leitores. Swift propôs que os pobres da Irlanda vendessem os filhos como alimento, na voz de um planejador calmo e preocupado com o bem público:</p>
      ${q("I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.", SWIFT)}
      <p>“Humbly” e “not … the least objection” são a dicção de um homem razoável. A proposta é monstruosa. A distância entre o tom educado e o horror é o ataque: contra uma sociedade que já tratava os pobres como mercadoria.</p>`,
    cam: { target: [ST.shift - 0.8, 2.2, 0], az: -6, el: 14, dist: 58 }, lit: 'hinge', look: {}, scene: 'shift',
    fig: "O tom vira em “But, alas!”",
  },
  {
    kicker: "7.A · comparações", title: "Comparações: símile, metáfora, analogia", sub: "levar o que o público conhece ao que ele não conhece",
    body: `
      <p class="lede">Uma comparação põe o assunto do autor ao lado de algo que o público já conhece, de modo que os sentimentos do público sobre a coisa familiar passam para o assunto.</p>
      <ul>
        <li>Um <b>símile</b> (simile) ${C[0].how}: “${C[0].text}” (${C[0].who}). A figura lança uma prancha do inferno até a tirania, e a qualidade levada de um lado a outro é o que Paine quer que seus leitores sintam sobre a guerra: é uma luta contra algo mau, e será longa.</li>
        <li>Uma <b>metáfora</b> (metaphor) ${C[1].how}: “${C[1].text}, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater” (${C[1].who}). A sociedade deixa de ser uma comunidade e vira uma empresa que troca a sua liberdade pelo seu almoço.</li>
        <li>Uma <b>analogia</b> (analogy) ${C[2].how}: “${C[2].text} …” (${C[2].who}). A figura quebra os dois no mesmo padrão de pequenas partes que não ficam paradas.</li>
      </ul>
      <p>O curso inclui também as anedotas entre as comparações: uma história curta que representa o caso maior.</p>
      <p>Comparações eficazes precisam ser compartilhadas e compreendidas pelo público para promover o propósito do autor. Os leitores de Thoreau em 1854 conheciam a Confederação Germânica, uma liga frouxa de dezenas de estados com fronteiras instáveis; a maioria dos leitores de hoje precisa pesquisar, e a analogia perde a força. Roosevelt, em 1933, podia dizer “the money changers have fled from their high seats in the temple of our civilization” a um público que conhecia o episódio do Evangelho em que Jesus os expulsa.</p>
      <p>Para analisar uma comparação: nomeie as duas coisas, nomeie a qualidade que passa de uma para a outra e diga por que essa qualidade serve ao propósito junto a esse público.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: -8, el: 14, dist: 54 }, lit: 'bridge', look: {}, scene: 'compare',
    fig: "O que atravessa a ponte",
  },
  {
    kicker: "7.A · sintaxe", title: "Sintaxe: extensão, padrão e ordem", sub: "paralelismo, repetição, antítese, frases curtas, perguntas",
    body: `
      <p class="lede">A <b>sintaxe</b> (syntax) é o arranjo das palavras em expressões, orações e frases. Como a dicção, ela carrega o tom.</p>
      <ul>
        <li>A <b>estrutura paralela</b> dá a ideias de igual peso a mesma forma gramatical. Kennedy: “we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty” (${JFK}). Na figura, as cinco expressões são cinco fileiras do mesmo molde. O padrão faz o compromisso soar total, e o “any”, repetido, o faz soar ilimitado.</li>
        <li>A <b>repetição</b> no começo de frases sucessivas (anáfora) cria pressão. Roosevelt, no dia seguinte a Pearl Harbor: “Last night Japanese forces attacked Hong Kong. Last night Japanese forces attacked Guam. Last night Japanese forces attacked the Philippine Islands.” Cada frase é um novo ataque; a repetição os transforma em uma só campanha.</li>
        <li>A <b>antítese</b> coloca ideias opostas em forma paralela. Douglass: “What he most dreaded, that I most desired. What he most loved, that I most hated.” Um <b>quiasmo</b> inverte a ordem na segunda vez: “ask not what your country can do for you—ask what you can do for your country.” A figura cruza as palavras correspondentes.</li>
        <li>A <b>extensão da frase</b>. Depois de frases longas, uma curta cai com força. Roosevelt: “Hostilities exist.”</li>
        <li>As <b>perguntas retóricas</b> fazem o leitor responder. Emerson: “Is it so bad then to be misunderstood?” Ele responde com uma lista de incompreendidos: Pitágoras, Sócrates, Jesus, Lutero, Copérnico, Galileu, Newton.</li>
        <li>A <b>ordem invertida</b> põe peso onde ele não é esperado. Roosevelt: “But always will our whole Nation remember the character of the onslaught against us.”</li>
      </ul>
      <p>Na prova, nunca pare em nomear o recurso. Diga o que o padrão faz: peso igual, acúmulo, contraste, ênfase.</p>`,
    cam: { target: [ST.parallel + 0.2, 2.4, 0], az: -6, el: 14, dist: 62 }, lit: 'repeat', look: {}, scene: 'parallel',
    fig: "Cinco expressões, um só molde",
  },
  {
    kicker: "7.B · orações independentes e dependentes", title: "Orações independentes e dependentes", sub: "o que se sustenta sozinho e o que precisa se apoiar nele",
    body: `
      <p class="lede">Os autores expressam ideias em frases. As frases são feitas de orações, e pelo menos uma delas deve ser independente.</p>
      <p>Uma <b>oração</b> (clause) é um grupo de palavras com um sujeito e um verbo. Uma <b>oração independente</b> pode ficar sozinha como frase. Uma <b>oração dependente</b> também tem sujeito e verbo, mas começa com uma palavra que a faz se apoiar em outra oração: uma conjunção subordinativa (<i>although</i>, <i>because</i>, <i>when</i>, <i>if</i>, <i>since</i>, <i>whilst</i>) ou um pronome relativo (<i>who</i>, <i>which</i>, <i>that</i>). Pontuada como frase isolada, uma oração dependente é um <b>fragmento</b>.</p>
      ${q(M.CLAUSE.full, DOUG)}
      <p>Na figura, “I was gladdened” se sustenta sobre os próprios pés, com seu sujeito e seu verbo. “Whilst I was saddened” também tem sujeito e verbo, mas “whilst” a prende à oração principal; solta, ela cai. A ideia principal da frase está na oração independente: o que Douglass ganhou, não o que perdeu.</p>
      <p>Seguem quatro tipos de frase:</p>
      <table class="data"><tr><th>tipo</th><th>orações</th></tr><tr><td>simples</td><td>uma independente</td></tr><tr><td>composta</td><td>duas ou mais independentes</td></tr><tr><td>complexa</td><td>uma independente, uma ou mais dependentes</td></tr><tr><td>composta-complexa</td><td>duas ou mais independentes, uma ou mais dependentes</td></tr></table>
      <p>O curso pede que você leia e analise estruturas de orações complexas; não espera que você as escreva nas redações cronometradas. Frases claras pontuam; as rebuscadas não, a menos que melhorem a análise.</p>`,
    cam: { target: [ST.clauses, 1.8, 0], az: -10, el: 14, dist: 46 }, lit: 'dependent', look: {}, scene: 'clauses',
    fig: "Uma se sustenta, outra se pendura",
  },
  {
    kicker: "7.B · coordenação e subordinação", title: "Coordenação e subordinação", sub: "ideias iguais, e uma ideia principal com sua condição",
    body: `
      <p class="lede">A subordinação e a coordenação servem para expressar a relação pretendida entre as ideias de uma frase.</p>
      <p>A <b>coordenação</b> une orações de mesmo nível, com uma conjunção coordenativa (<i>for, and, nor, but, or, yet, so</i>) ou um ponto e vírgula. Os autores a usam com frequência para ilustrar um equilíbrio ou uma igualdade entre ideias. A <b>subordinação</b> faz uma oração depender de outra. Os autores a usam com frequência para ilustrar um desequilíbrio ou uma desigualdade: a oração independente carrega a ideia principal e a dependente, sua condição, causa, tempo ou concessão.</p>
      <p>A figura põe duas orações, escritas para o Atlas, sobre pedestais e dá à ideia principal uma tampa vermelha:</p>
      <ul>${M.BAL_STATES.map(b => `<li>“${b.text}” Ideia principal: ${b.main}.</li>`).join('')}</ul>
      <p>Os mesmos fatos, três argumentos. O primeiro é justo com os dois lados. O segundo tranquiliza. O terceiro alerta. A oração que é principal diz ao leitor em que o autor quer que se acredite.</p>
      <p>Paine equilibra: “Tyranny, like hell, is not easily conquered; yet we have this consolation with us, that the harder the conflict, the more glorious the triumph.” Nenhuma das metades vence; a dificuldade e o consolo são mantidos juntos, que é o ânimo de que ele precisa dos soldados. Douglass subordina: a perda da professora fica na oração com “whilst” e a lição que tirou dela, na principal.</p>`,
    cam: { target: [ST.balance, 3.0, 0], az: -8, el: 12, dist: 46 }, lit: 'main', look: {}, scene: 'balance',
    fig: "Qual oração fica mais alta",
  },
  {
    kicker: "7.B · organizar para dar ênfase", title: "Posição: períodos periódicos e cumulativos", sub: "onde vai a oração principal e onde a frase termina",
    body: `
      <p class="lede">O arranjo de orações, expressões e palavras numa frase pode dar ênfase às ideias, e o arranjo das frases num texto também.</p>
      <p>O fim de uma frase é sua posição de destaque: o que vem por último é o que o leitor leva consigo. A figura move as mesmas peças, escritas para o Atlas, entre duas ordens:</p>
      <ul>
        <li>Uma <b>frase periódica</b> (periodic sentence) guarda a oração principal até o fim: “Through three days of rain, against every forecast, while the town slept, the dam held.” Os detalhes criam suspense; a oração principal o liberta.</li>
        <li>Uma frase <b>cumulativa</b> (solta) enuncia primeiro a oração principal e deixa os detalhes se acumularem depois: “The dam held through three days of rain, against every forecast, while the town slept.”</li>
      </ul>
      <p>A mensagem de guerra de Roosevelt usa a ordem periódica para fazer da vitória a última palavra:</p>
      ${q("No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.", FDR41)}
      <p>O discurso de posse de Kennedy usa a ordem cumulativa para descrever uma geração, uma expressão de cada vez:</p>
      ${q("Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage …", JFK)}
      <p>A mesma lógica vale entre frases. Emerson termina um parágrafo com sua frase mais curta e mais citável: “To be great is to be misunderstood.” Ponha a ideia que você quer que seja lembrada no fim da frase e no fim do parágrafo.</p>`,
    cam: { target: [ST.order + 0.4, 1.4, 0], az: -6, el: 18, dist: 62 }, lit: 'mainclause', look: {}, scene: 'order',
    fig: "A oração principal, por último ou primeiro",
  },
  {
    kicker: "7.C · pontuação que une", title: "Pontuação que mostra relações", sub: "ponto e vírgula, dois-pontos, travessão, vírgula",
    body: `
      <p class="lede">Os autores usam a pontuação de forma estratégica para demonstrar as relações entre as ideias de uma frase. Entre duas orações, o sinal é uma afirmação sobre como elas se relacionam.</p>
      ${jointTable}
      <p>A figura une quatro pares reais de orações, um sinal para cada um:</p>
      <ul>${J.map(j => `<li><b>${j.mark}</b>: “${j.a}${j.sign === '—' ? '—' : `${j.sign} `}${j.b} …” (${j.who})</li>`).join('')}</ul>
      <p>Os dois-pontos de Paine são uma promessa cumprida: a oração depois deles explica por que valorizamos pouco o que obtemos barato. O travessão de Roosevelt joga o peso sobre os três adjetivos que vêm depois. Um ponto e vírgula diz que as duas orações são sócias em pé de igualdade; o “yet” de Paine então vira a segunda contra a primeira.</p>
      <p>Os dois-pontos também podem introduzir uma lista ou uma série, e Paine as empilha para dar força:</p>
      ${q("I call not upon a few, but upon all: not on this state or that state, but on every state: up and help us; lay your shoulders to the wheel …", PAINE)}
      <p>Dois erros a evitar na sua própria escrita: a <b>vírgula emendando orações</b> (comma splice), duas orações independentes unidas só por uma vírgula (“The bridge is old, it is safe”); e um ponto e vírgula antes de uma oração dependente (“The bridge is safe; although it is old”). Corrija o primeiro com um ponto e vírgula, um ponto final, ou uma vírgula e uma conjunção; corrija o segundo com uma vírgula.</p>`,
    cam: { target: [ST.joints - 0.5, 4.2, 0], az: -6, el: 10, dist: 54 }, lit: 'colon', look: {}, scene: 'joints',
    fig: "Quatro junções entre orações",
  },
  {
    kicker: "7.C · interruptores e ênfase", title: "Parênteses, travessões e outros sinais", sub: "apartes, aspas, itálico e maiúsculas",
    body: `
      <p class="lede">A pontuação (vírgulas, dois-pontos, ponto e vírgula, travessões, hifens, parênteses, aspas ou sinais finais) promove o propósito do autor ao esclarecer, organizar, enfatizar, indicar propósito, complementar informações ou contribuir para o tom.</p>
      <p>Os <b>elementos parentéticos</b>, embora não sejam essenciais para entender o que descrevem, interrompem as frases para dar informação adicional que pode atender às necessidades do público ou promover o propósito do autor. O teste: retire o aparte e a frase continua de pé. A figura faz isso com uma frase escrita para o Atlas e depois recoloca o aparte de três modos:</p>
      <ul>${M.PAREN.marks.map(m => `<li><b>${m.name}</b>: ${m.loud}</li>`).join('')}</ul>
      <p>“The new law, passed without a hearing, takes effect today” informa. “The new law—passed without a hearing—takes effect today” acusa.</p>
      <p>Paine usa quase todas as ferramentas numa só frase:</p>
      ${q("Britain, with an army to enforce her tyranny, has declared that she has a right (not only to TAX) but “to BIND us in ALL CASES WHATSOEVER,” and if being bound in that manner, is not slavery, then is there not such a thing as slavery upon earth.", PAINE)}
      <p>As vírgulas isolam o exército; os parênteses isolam o imposto, como se fosse o ultraje menor; as aspas mostram que “to bind us in all cases whatsoever” é a própria linguagem do Parlamento (o Declaratory Act de 1766), de modo que a acusação vem nas palavras da Grã-Bretanha; as maiúsculas a gritam.</p>
      <p>Alguns recursos de design, como itálico ou negrito, criam ênfase. Thoreau põe em itálico duas palavras para fazer uma dúvida soar suave e significar o oposto: a maioria dos homens “have <i>somewhat hastily</i> concluded that it is the chief end of man here to ‘glorify God and enjoy him forever.’” Os sinais finais também carregam tom: “Simplicity, simplicity, simplicity!”</p>`,
    cam: { target: [ST.paren, 1.8, 0], az: -8, el: 16, dist: 46 }, lit: 'aside', look: {}, scene: 'paren',
    fig: "Um aparte, retirado e recolocado",
  },
  {
    kicker: "8.C · gramática e mecânica", title: "Gramática e mecânica para dar clareza", sub: "modificadores, concordância, referência e forma paralela",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions of language enable clear communication. An error is a place where the reader has to stop and guess.</p>
      <p><b>Modifiers</b>, whether words, phrases or clauses, qualify, clarify or specify information about the thing with which they are associated. To reduce ambiguity, modifiers should be placed closest to the word, phrase or clause they are meant to modify. The figure shows a sentence written for Atlas:</p>
      <ul>
        <li><b>Dangling</b>: “Rushing to class, my phone fell out of my bag.” The opening phrase attaches to the first noun after it, so the phone was rushing.</li>
        <li><b>Fixed</b>: “Rushing to class, I dropped my phone.” The person who rushed comes right after the phrase.</li>
        <li><b>Misplaced</b>: “The council only approved the park on Tuesday” could mean it did nothing else, or approved nothing else, or did so on no other day. Put <i>only</i> beside what it limits: “approved only the park.”</li>
      </ul>
      <p>The other conventions the exam tests:</p>
      <ul>
        <li><b>Subject–verb agreement</b>, across words in between: “The list of demands <i>was</i> long,” not “were” (the subject is <i>list</i>).</li>
        <li><b>Pronoun reference</b>: “When the mayor met the senator, she agreed” leaves two candidates for <i>she</i>. Name the person.</li>
        <li><b>Parallel form</b>: items in a series take the same grammatical form. “The plan saves money, cuts traffic, and it would be popular” breaks the pattern; “saves money, cuts traffic, and wins votes” keeps it.</li>
        <li><b>Sentence boundaries</b>: no fragments, no comma splices (see the page on punctuation that shows relationships).</li>
      </ul>`,
    cam: { target: [ST.modifier, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "O modificador encontra seu substantivo",
  },
  {
    kicker: "8.A · seu próprio estilo", title: "Escrever com estilo", sub: "palavras, comparações e frases que combinam com seu argumento",
    body: `
      <p class="lede">The writing skills turn the reading skills around: strategically use words, comparisons and syntax to convey a specific tone or style in an argument, and write sentences that clearly convey ideas and arguments.</p>
      <p><b>Words.</b> Choose for denotation first, then connotation, then effect on this audience. A student draft, written for Atlas, arguing for a later school start to the school board: “The board’s ridiculous schedule is torturing students.” The connotations are strong and the audience is the board: it will stop listening. “The current schedule costs students sleep they need” makes the same claim in words the board can accept. Precise words also do the arguing: “costs sleep” is a claim you can support; “torturing” is one you cannot.</p>
      <p><b>Comparisons.</b> Use one the audience already shares, and only when it carries a quality your argument needs. Comparing a first-period class to “a meeting at 3 a.m.” works for a board of adults who work days.</p>
      <p><b>Sentences.</b> Put each main idea in an independent clause. Subordinate what is background or concession (“Although later start times cost money to schedule buses, …”). Use coordination when two ideas really are equal. End sentences and paragraphs on the point you want remembered.</p>
      <p><b>In your essays.</b> When you analyze a writer’s style (Question 2, rhetorical analysis), every observation needs three parts: the choice (quoted), its effect, and how that effect serves the writer’s purpose with that audience. “Douglass shifts from warm to bitter diction at ‘But, alas!’ so that his readers watch slavery corrupt a kind woman, and see that it harms the enslaver too.” Naming a device without the purpose earns little.</p>`,
    cam: { target: [ST.precise + 1, 2.6, 0], az: 12, el: 22, dist: 52 }, lit: 'readings', look: {}, scene: 'precise',
    fig: "Escolher a palavra que diz o que se quer",
  },
  {
    kicker: "7.A · questões de leitura", title: "Questões de leitura sobre estilo", sub: "“the shift in tone”, “the parallel structure emphasizes”",
    body: `
      <p class="lede">A Seção I tem ${E.mcq} questões em ${E.minutes} minutos, ${E.reading} delas sobre passagens de leitura. As questões de estilo apontam uma palavra, uma frase ou um padrão e perguntam o que ele faz.</p>
      <p>Os enunciados comuns:</p>
      <ul>
        <li>“The writer’s use of the word ‘___’ (line 12) primarily serves to …”</li>
        <li>“The shift in tone in the third paragraph reflects …”</li>
        <li>“The parallel structure of lines 20–23 emphasizes …”</li>
        <li>“In context, lines 30–34 (‘…’) could be used to support which claim about the writer’s tone?”</li>
        <li>“The writer places the dependent clause at the beginning of the sentence most likely to …”</li>
      </ul>
      <p>Um método:</p>
      <ol>
        <li><b>Encontre o trecho e releia as frases ao redor.</b> A conotação de uma palavra e o sentido de uma mudança dependem do contexto.</li>
        <li><b>Nomeie você mesmo a escolha</b> antes de olhar as alternativas: “warm diction turning dark”, “three parallel clauses”, “a concession first”.</li>
        <li><b>Ligue-a ao propósito.</b> A resposta certa nomeia uma função nesta passagem: enfatiza, contrasta, concede, acusa.</li>
      </ol>
      <p>Como se constroem as respostas erradas: uma descrição verdadeira com a função errada; uma palavra de tom extrema demais para a evidência (<i>furious</i> onde o texto é <i>disappointed</i>); meio certa (a primeira parte da mudança, mas não a segunda); uma afirmação que a passagem nunca faz.</p>`,
    cam: { target: [ST.shift - 0.4, 2.2, 0], az: 10, el: 20, dist: 58 }, lit: 'toneline', look: {}, scene: 'shift',
    fig: "Onde a atitude vira",
  },
  {
    kicker: "8.A · questões de redação", title: "Questões de redação sobre estilo", sub: "“which version best”, “which punctuation”",
    body: `
      <p class="lede">As outras ${E.writing} questões da Seção I dão um rascunho de aluno, com frases numeradas, e pedem que você o revise como o autor faria.</p>
      <p>Os enunciados comuns:</p>
      <ul>
        <li>“In sentence 4 (reproduced below), which of the following versions of the underlined text best conveys the writer’s concern … ?” com “(as it is now)” como alternativa (A).</li>
        <li>“The writer wants to combine sentences 6 and 7. Which version best shows that the second idea is a result of the first?”</li>
        <li>“Which choice most effectively maintains the formal tone of the passage?”</li>
        <li>“The writer wants to emphasize the final example. Which punctuation …?”</li>
      </ul>
      <p>Um método, enquanto a figura testa cada versão no espaço:</p>
      <ol>
        <li><b>Leia primeiro o objetivo no enunciado.</b> Toda questão declara um: um tom, uma relação, uma ênfase, um propósito. É o único teste que importa; as quatro versões podem estar gramaticalmente corretas.</li>
        <li><b>Teste cada versão contra o objetivo.</b> A que diz demais (acrescenta uma afirmação) ou de menos (perde a relação) falha, mesmo que soe bem.</li>
        <li><b>Mantenha “(as it is now)” em jogo.</b> É uma opção real, e às vezes o original é a melhor versão.</li>
        <li><b>Combine com o rascunho.</b> A versão certa se ajusta ao público, ao registro e à linha de raciocínio do autor.</li>
      </ol>`,
    cam: { target: [ST.slot, 1.2, 1.4], az: -6, el: 30, dist: 44 }, lit: 'versions', look: {}, scene: 'slot',
    fig: "A versão que se encaixa",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cyc = (s, k, n) => M.cycle(s, k, n).k;
export const PLATES = {
  sentence: { text: "Uma frase, escrita para o Atlas: uma oração dependente, uma vírgula e uma oração independente.", facts: s => [['now', M.rowStep(M.U(s, 'row'))]] },
  depclause: { text: "A oração dependente: um sujeito e um verbo (“the debate ended”), mas “after” a faz se apoiar na oração principal. Ela pode vir primeiro ou por último.", facts: () => [['words', M.ROW.dep.join(' ')]] },
  word: { text: "A escolha de palavras: o mesmo ato, duas atitudes. “Approved” é neutro; “forced through” acusa.", facts: s => [['now', M.rowU(M.U(s, 'row')).flip > 0.5 ? M.ROW.swap : M.ROW.main[M.ROW.at]]] },
  rowcomma: { text: "A vírgula depois de uma oração dependente introdutória marca onde ela termina e a oração principal começa.", facts: s => [['shown', M.rowU(M.U(s, 'row')).comma > 0.5 ? "sim: a oração vem primeiro" : "não: a oração vem por último"]] },
  scale: { text: "Uma escala de conotação, do negativo ao positivo passando pelo neutro. As posições são um julgamento do leitor; o que importa é a ordem.", facts: () => M.SCALE.map(w => [w.w, M.feel(w.c)]) },
  denotation: { text: "A denotação: o significado de dicionário que as cinco palavras compartilham.", facts: () => [['meaning', M.DENOTE]] },
  cards: { text: "Cinco palavras, uma denotação. Cada uma carrega uma atitude diferente em relação à pessoa descrita.", facts: () => [['words', M.SCALE.map(w => w.w).join(', ')]] },
  pointer: { text: "A palavra que está sendo pesada agora e onde fica sua conotação.", facts: s => { const w = M.SCALE[cyc(s, 'scale', M.SCALE.length)]; return [['word', w.w], ['connotation', M.feel(w.c)]]; } },
  psentence: { text: "Uma frase escrita para o Atlas, com o verbo em aberto.", facts: () => [['frame', `${M.PRECISE.before} ___ ${M.PRECISE.after}`]] },
  verb: { text: "O verbo. Um vago deixa o leitor escolher entre leituras; um preciso escolhe por ele.", facts: s => { const v = M.PRECISE.verbs[cyc(s, 'precise', M.PRECISE.verbs.length)]; return [['verb', v.w], ['readings', `${v.n.length} of ${M.PRECISE.readings.length}`]]; } },
  readings: { text: "O que um leitor poderia entender que a frase significa.", facts: () => M.PRECISE.readings.map((r, i) => [`${i + 1}`, r]) },
  balance: { text: "Uma balança para o tom: conotações positivas de um lado, negativas do outro. A inclinação é a atitude, segundo o julgamento de um leitor.", facts: s => { const n = M.toneN(M.U(s, 'tone')); return [['weighed', `${n} of ${M.TONE_W.length}`], ['net', `${M.toneNet(n)}`]]; } },
  positive: { text: "Palavras com conotações positivas na primeira posse de Roosevelt: truth, boldness, endurance, revival.", facts: () => M.TONE_W.filter(t => t.v > 0).map(t => ['', t.w]) },
  negative: { text: "Palavras com conotações negativas: o que Roosevelt nomeia para descartar.", facts: () => M.TONE_W.filter(t => t.v < 0).map(t => ['', t.w]) },
  passage: { text: "Sete frases da Narrative de Douglass, capítulo VI, cada bloco do tamanho de sua frase (algumas frases intermediárias foram omitidas).", facts: s => { const k = Math.min(M.SHIFT.length - 1, Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length)); return [['reading', `sentence ${k + 1}`], ['', M.SHIFT[k].t]]; } },
  hinge: { text: "“But, alas!”: a frase em que o tom passa da admiração para a dor e a acusação.", facts: () => [['sentence', `${M.HINGE + 1} of ${M.SHIFT.length}`], ['', M.SHIFT[M.HINGE].t]] },
  toneline: { text: "O tom como o leitor o ouve, caloroso acima da linha e sombrio abaixo. Um julgamento de leitor, desenhado.", facts: () => [["antes da virada", "admirativo, caloroso"], ['after', "amargo, enlutado"]] },
  cmpbase: { text: "Duas coisas lado a lado: o assunto do autor e algo que o público já conhece.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['subject', c.a], ['familiar', c.b]]; } },
  subject: { text: "O assunto: o que o autor quer que o público veja de outro modo.", facts: s => [['now', C[cyc(s, 'compare', C.length)].a]] },
  image: { text: "A coisa familiar: suas qualidades, e os sentimentos do público sobre ela, é o que passa para o outro lado.", facts: s => [['now', C[cyc(s, 'compare', C.length)].b]] },
  bridge: { text: "A comparação em si: um símile diz like, uma metáfora diz is, uma analogia leva uma relação inteira de um lado a outro.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['kind', c.name], ['', `“${c.text}”`], ['source', c.who]]; } },
  parallel: { text: "Estrutura paralela: cinco expressões numa só forma gramatical, verbo + “any” + substantivo.", facts: () => M.PAR.map((g, i) => [`${i + 1}`, g.join(' ')]) },
  repeat: { text: "A palavra repetida “any”: ela torna o compromisso ilimitado.", facts: () => [['times', `${M.PAR.length}`]] },
  chiasmus: { text: "Antítese em ordem invertida (quiasmo): “your country” e “you” trocam de lugar.", facts: () => [['first', M.CHI.a.join(' ')], ['second', M.CHI.b.join(' ')]] },
  ground: { text: "Ficar sozinha: o que uma frase precisa ser capaz de fazer.", facts: () => [['needs', "pelo menos uma oração independente"]] },
  independent: { text: "A oração independente: um sujeito e um verbo, e nada que a faça se apoiar em outra oração. Ela pode ser uma frase sozinha.", facts: () => [['clause', M.CLAUSE.main.join(' ')]] },
  dependent: { text: "A oração dependente: um sujeito e um verbo, mas “whilst” a faz depender da oração principal. Sozinha, é um fragmento.", facts: s => { const p = M.clauseU(M.U(s, 'clauses')); return [['clause', M.CLAUSE.dep.join(' ')], ['now', p.drop > 0.5 && p.back < 0.5 ? "solta: um fragmento" : 'attached']]; } },
  pedestals: { text: "Quanto cada oração pesa na frase: igual na coordenação, desigual na subordinação.", facts: s => [['now', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].text]] },
  clausepair: { text: "Duas ideias independentes, escritas para o Atlas.", facts: () => [['first', M.BAL.a], ['second', M.BAL.b]] },
  main: { text: "A ideia principal: a oração que a frase mais afirma. Na subordinação, é a oração independente.", facts: s => [["ideia principal", M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].main]] },
  conj: { text: "A palavra de ligação: uma conjunção coordenativa mantém as orações iguais; uma subordinativa as hierarquiza.", facts: () => [['coordinating', "for, and, nor, but, or, yet, so"], ['subordinating', "although, because, when, if, since, while"]] },
  orderline: { text: "A frase da primeira palavra à última. O fim é a posição de destaque.", facts: s => [['order', M.orderW(M.U(s, 'order')) < 0.5 ? 'periodic' : 'cumulative']] },
  mainclause: { text: "A oração principal, uma oração independente. No fim, é um alívio; no início, é uma moldura para o que vem depois.", facts: () => [['clause', M.ORDER.main]] },
  modifiers: { text: "Os modificadores: duas expressões e uma oração dependente, acrescentando detalhe.", facts: () => M.ORDER.mods.map((m, i) => [`${i + 1}`, m]) },
  jbase: { text: "Quatro frases, cada uma com duas partes unidas por um sinal diferente.", facts: () => J.map(j => [j.mark, j.who]) },
  ...Object.fromEntries(J.map(j => [j.key, { text: `${j.mark}: ${j.job}.`, facts: () => [['before', j.a], ['after', j.b], ['writer', j.who]] }])),
  host: { text: "A frase sem o aparte, escrita para o Atlas: ainda completa.", facts: () => [['sentence', [...M.PAREN.before, ...M.PAREN.after].join(' ')]] },
  aside: { text: "O elemento parentético: informação extra que interrompe a frase. Não é essencial, mas pode atender às necessidades do público ou promover o propósito.", facts: () => [['aside', M.PAREN.aside.join(' ')]] },
  pmarks: { text: "Os sinais que isolam o aparte. As mesmas palavras, outro volume.", facts: s => { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return [['now', m.name], ['effect', m.loud]]; } },
  modifier: { text: "O modificador: uma expressão inicial descreve o primeiro substantivo que vem depois dela. Ponha logo depois dela aquilo que ela descreve.", facts: s => [['phrase', M.MOD.mod], ["se liga a", M.modU(M.U(s, 'modifier')).fix < 0.5 ? M.MOD.bad[0] : M.MOD.good[0]]] },
  dangling: { text: "A versão pendente: a expressão cai sobre o celular.", facts: () => [['sentence', `Rushing to class, ${M.MOD.bad.join(' ')}.`]] },
  fixed: { text: "A versão corrigida: quem estava correndo vem logo depois da expressão.", facts: () => [['sentence', `Rushing to class, ${M.MOD.good.join(' ')}.`]] },
  slotsentence: { text: "Uma frase de um rascunho de aluno, com a parte sublinhada aberta para revisão.", facts: () => [['test', "o objetivo que a questão declara"]] },
  versions: { text: "As quatro versões. Só uma faz o que a questão pede; as outras dizem demais ou de menos.", facts: s => { const i = [0, 1, 3, 2][M.slotAt(s).k]; return [['trying', `(${'ABCD'[i]})`], ['fits', i === M.SLOT.key ? 'yes' : 'no']]; } },
};
