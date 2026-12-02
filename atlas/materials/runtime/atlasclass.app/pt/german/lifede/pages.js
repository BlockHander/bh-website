// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the story, the guide, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;
const red = t => `<b style="color:var(--red)">${t}</b>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Vida contemporânea", sub: "a vida cotidiana e a comparação entre comunidades",
    body: `
      <p class="lede">A Unidade 5 trata de como as pessoas vivem hoje: escola e trabalho, alimentação e saúde, esportes, mídia, viagens. É também onde o curso pede que você compare.</p>
      <p>As perguntas essenciais do CED para a unidade:</p>
      <ul>${M.ESSENTIAL.map(([g, e]) => `<li>${de(g)} (${e})</li>`).join('')}</ul>
      <p>A figura coloca dois dias lado a lado numa cidade da Baviera. Em ${de("ein Werktag")} (azul) as lojas podem abrir das ${M.clock(M.DAYS.work.shops[0])} às ${M.clock(M.DAYS.work.shops[1])}; as pessoas saem do trabalho para ${de("Feierabend")}, a noite que pertence a você, e muitas famílias comem ${de("Abendbrot")}, um jantar frio de pão, queijo e frios. Em ${de("ein Sonntag")} (vermelho) as lojas ficam fechadas o dia todo: uma padaria pode abrir por poucas horas de manhã, e a tarde é para ${de("Kaffee und Kuchen")} e um passeio.</p>
      <p>Desde 2006 cada estado alemão (${de("Terra")}) define seus próprios horários de funcionamento: Berlim deixa as lojas abertas a qualquer hora nos dias úteis, enquanto a lei da Baviera (de agosto de 2025) ainda as fecha das 20:00 às 6:00. O domingo é diferente: a Lei Fundamental o mantém como dia ‘de descanso do trabalho e de elevação espiritual’ (${de("der Arbeitsruhe und der seelischen Erhebung")}), e quase todas as lojas do país fecham.</p>
      <p>Os contextos recomendados incluem ${M.CONTEXTS.join(', ')}. A gramática de que este capítulo precisa: orações com o verbo no fim, os verbos modais, as preposições de duplo regime e o futuro.</p>
    `,
    cam: { target: [ST.day, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'sonntag', look: {}, scene: 'day',
    fig: "Um dia útil e um domingo",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Ler nas entrelinhas", sub: "o que a história mostra, mas nunca diz",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely name feelings; they show them.</p>
      <p>A story written for Atlas:</p>
      ${passage(M.STORY.lines)}
      <p>Nowhere does it say that Mia and her father have made peace. But sentence 1 (lit red) shows Mia choosing, on her own, to put the phone away, and sentence 3 tells you why that matters: months of arguments at supper. Then the clues (blue) confirm it: the last piece of cheese pushed across without a word, and a song he hasn’t hummed in years.</p>
      <p>How to answer an inference question (${de("Was kann man aus dem Text schließen?")}, ${de("Was deutet … an?")}):</p>
      <ul>
        <li>Find the line the question points to, then read the lines around it.</li>
        <li>The right choice is never stated word for word, but every part of it is supported.</li>
        <li>Reject choices that go further than the text (${de("Mia gibt ihr Handy für immer ab")}) or that contradict it.</li>
      </ul>`,
    cam: { target: [ST.infer + 0.6, 2.8, 0], az: -6, el: 8, dist: 28 }, lit: 'story', look: {}, scene: 'infer',
    fig: "A linha que sugere, as linhas que confirmam",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Tirar conclusões de duas fontes", sub: "o gráfico diz o quê; o áudio diz por quê",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the best conclusions need both sources.</p>
      <p>The chart (${M.BIKE.place}): ${de(M.BIKE.title)}.</p>
      ${rows(M.BIKE.rows, ([y, v]) => `<tr><td>${y}</td><td>${v}%</td></tr>`)}
      <p>The report, with a reporter and a student from Graz (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG)}
      <p>The chart alone supports one conclusion: the share has risen every time, from ${M.BIKE.rows[0][1]}% to ${M.BIKE.rows.at(-1)[1]}% (the red line). The audio adds the cause the chart cannot give, ${de("der neue Radweg am Fluss")}, and the next step, more bike lanes to schools. Together they support a stronger conclusion: safe routes bring more students onto bikes.</p>
      <p>Listen for how numbers are spoken: ${de("nicht einmal jeder Fünfte")} (not even one in five: under 20%), ${de("fast jeder Dritte")} (almost one in three). And notice the student’s speech: ${de("fahr ich")} for ${de("fahre ich")}, the final <i>-e</i> dropped, as it often is in spoken German.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 40 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "A tendência através das barras",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Orientações", sub: "passos e a razão que um passo deixa de fora",
    body: `
      <p class="lede">Orientação instrucional é um tipo de tarefa de compreensão oral: alguém explica como fazer algo. As questões perguntam o que fazer, em que ordem e por quê.</p>
      <p>Quem se muda para um apartamento na Alemanha precisa registrar o novo endereço. Um guia escrito para o Atlas, sobre as regras reais (a Bundesmeldegesetz: registrar em até duas semanas, com a confirmação do locador):</p>
      ${rows(M.STEPS, (st, i) => `<tr><td>${i + 1}</td><td lang="de">${st.de}</td><td>${st.en}</td></tr>`)}
      ${say(M.STEPS.map(st => ['A', st.de]), "Ouça o guia", 'announcement')}
      <p>As instruções são comandos formais com ${de("Sie")}: o verbo primeiro, depois ${de("Sie")} (${de("Buchen Sie …")}, ${de("Bringen Sie … mit")}). Note os verbos separáveis: ${de('mitbringen')} e ${de('mitnehmen')} se dividem, e o prefixo ${de('mit')} vai parar no fim.</p>
      <p>O passo ${M.STEP_INFER + 1} (vermelho) não dá motivo. Você deve inferi-lo: o ${de("Meldebescheinigung")} é o comprovante de endereço que um banco, um empregador ou uma escola vão pedir. Uma questão como ${de("Warum soll man die Meldebescheinigung aufbewahren?")} testa exatamente isso.</p>
    `,
    cam: { target: [ST.guide + 3.2, 0.6, 0], az: -6, el: 50, dist: 60 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Cinco passos, um deixado para inferir",
  },
  {
    kicker: '5.4 · word order with weil and denn', title: "O verbo no fim", sub: "weil, dass, ob mandam o verbo para lá; denn não",
    body: `
      <p class="lede">O alemão põe os verbos por regra. Numa oração principal o verbo conjugado é o segundo; numa subordinada, vai para o último lugar.</p>
      <p>Observe a figura. As duas orações compartilham as palavras; só a palavra de ligação (azul) muda, e com ela o lugar do verbo (vermelho):</p>
      ${rows(M.JOIN, j => `<tr><td lang="de">${M.MAIN} ${j.w} ${j.end ? `${M.CLAUSE[0]} ${M.CLAUSE[2]} ${red(M.CLAUSE[1])}` : `${M.CLAUSE[0]} ${red(M.CLAUSE[1])} ${M.CLAUSE[2]}`}.</td><td>${j.kind}</td></tr>`)}
      <p>As conjunções subordinativas mandam o verbo para o fim: ${M.SUBORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}. As coordenativas não mexem na ordem: ${M.COORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}.</p>
      <ul>
        <li>${de("Ich glaube, dass sie morgen kommt.")} (Acho que ela vem amanhã.)</li>
        <li>${de("Weißt du, ob der Laden heute offen ist?")} (Você sabe se a loja está aberta hoje?)</li>
        <li>Com dois verbos, o conjugado fica por último de todos: ${de("…, weil ich heute arbeiten muss.")}</li>
        <li>Uma oração subordinada no início conta como uma posição, então o verbo principal vem em seguida: ${de("Weil ich müde bin, bleibe ich zu Hause.")}</li>
      </ul>
      <p>Na fala do dia a dia você vai ouvir ${de('weil')} com o verbo em segundo (${de("weil ich bin müde")}); na prova, escreva-o com o verbo no fim.</p>
    `,
    cam: { target: [ST.clause, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'clause', look: {}, scene: 'clause',
    fig: "Depois de weil, o verbo desliza para o fim",
  },
  {
    kicker: '5.5 · modal verbs', title: "Poder, dever, ter licença", sub: "o modal em segundo, o infinitivo por último",
    body: `
      <p class="lede">Os verbos modais expressam permissão, obrigação e capacidade, a linguagem das regras e dos planos. Vêm com uma estrutura: o modal em segundo lugar e o infinitivo no fim.</p>
      <p>O quadro conjuga três deles, uma pessoa por vez. As formas do singular mudam a vogal e não têm terminação em ${de('ich')} e ${de("er, sie, es")}:</p>
      <table class="data"><tr><th></th>${M.MODALS.map(m => `<th lang="de">${m.v}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.MODALS.map(m => `<td lang="de">${m.f[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>Os outros: ${[...M.MODALS, ...M.MORE_MODALS].map(m => `${de(m.v)} (${m.en})`).join(', ')}.</p>
      <p>Debaixo do quadro está uma regra dos domingos alemães: ${de(M.RULE.words.join(' ') + '.')} (${M.RULE.en}) Uma norma federal de ruído proíbe cortadores de grama em áreas residenciais o dia inteiro aos domingos e feriados, e nos dias úteis das 20:00 às 7:00. O modal (vermelho) é o segundo; o infinitivo (azul) espera no fim.</p>
      <p>Duas armadilhas: ${de("müssen nicht")} significa <i>não precisar</i> (${de("Am Sonntag muss man nicht arbeiten")}), enquanto <i>não poder</i> é ${de("nicht dürfen")}. E ${de('möchten')} (gostaria de) é a forma educada de querer: ${de("Ich möchte einen Termin machen.")}</p>
    `,
    cam: { target: [ST.modal, 0, 1.2], az: 0, el: 56, dist: 34 }, lit: 'rule', look: {}, scene: 'modal',
    fig: "Os modais, pessoa por pessoa",
  },
  {
    kicker: '5.6 · two-way prepositions', title: "Para onde, ou onde", sub: "a mesma preposição, dois casos",
    body: `
      <p class="lede">Nove preposições aceitam os dois casos: ${M.WECHSEL.map(de).join(', ')}. A pergunta decide. ${de('Wohin?')} (para onde: movimento em direção a um lugar) pede o acusativo; ${de('Wo?')} (onde: uma localização) pede o dativo.</p>
      <p>Na figura o livro voa para dentro da bolsa, e a peça do artigo (vermelho) diz ${de('die')}: acusativo. Quando ele está lá dentro, a peça fica azul e diz ${de('der')}: dativo.</p>
      ${rows(M.PUT, p => `<tr><td lang="de">${p.q}</td><td lang="de">${p.words.map((w, i) => i === M.ART ? red(w) : w).join(' ')}</td><td>${p.kase}</td><td>${p.en}</td></tr>`)}
      <p>Os verbos vêm em pares, um para colocar (acusativo), outro para estar ali (dativo):</p>
      ${rows(M.PAIRS, ([a, b, e]) => `<tr><td lang="de">${a}</td><td lang="de">${b}</td><td>${e}</td></tr>`)}
      <p>As contrações escondem o caso: ${de("in dem")} → ${de('im')} (dativo), ${de("in das")} → ${de('ins')} (acusativo), ${de("an dem")} → ${de('am')}. Portanto ${de("Ich gehe ins Kino")} mas ${de("Ich bin im Kino")}.</p>
    `,
    cam: { target: [ST.wechsel, 1.2, 1.8], az: -6, el: 34, dist: 44 }, lit: 'book', look: {}, scene: 'wechsel',
    fig: "Para dentro da bolsa, depois dentro dela",
  },
  {
    kicker: '5.7 · the future', title: "Planos", sub: "o presente com uma palavra de tempo, ou werden",
    body: `
      <p class="lede">O alemão fala do futuro sobretudo no presente: a palavra de tempo faz o trabalho. ${de("Werden")} + infinitivo serve para previsões, intenções e o futuro mais distante.</p>
      <p>A figura coloca três planos na faixa de tempo; os dois primeiros (azul) estão no presente, o terceiro (vermelho) usa ${de('werden')}:</p>
      ${rows(M.PLANS, q => `<tr><td lang="de">${q.de}</td><td>${q.en}</td></tr>`)}
      <p>${de("Werden")} é irregular: ${M.PERSONS.map((p, i) => de(`${p.split(',')[0]} ${M.WERDEN[i]}`)).join(', ')}. Ocupa o segundo lugar e manda o infinitivo para o fim, como um modal: ${de("Ich werde nächstes Jahr in Wien studieren.")}</p>
      <p>Palavras de tempo para ter à mão: ${['morgen', 'übermorgen', "nächste Woche", "nächstes Jahr", "nach dem Abitur", "in zehn Jahren", 'bald'].map(de).join(', ')}. Com uma delas na frente, o verbo vem logo depois: ${de("Nächstes Jahr mache ich …")}</p>
      <p>Na sessão de perguntas do projeto, uma pergunta sobre o futuro (${de("Glaubst du, dass … in zwanzig Jahren …?")}) é um convite para mostrar isto: ${de("Ich glaube, dass Vereine wichtig bleiben werden, weil …")}</p>
    `,
    cam: { target: [ST.future + 2.5, 1.8, 0], az: -6, el: 24, dist: 50 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Planos na linha do tempo",
  },
  {
    kicker: '5.8 · register in writing', title: "Querida Anna, Prezado Senhor ou Prezada Senhora", sub: "a abertura e o fechamento definem a distância",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience. In writing, the first and last lines show it.</p>
      <p>The figure stands writer and reader nearer or farther apart for each letter:</p>
      <table class="data"><tr><th>to</th><th>opening</th><th>closing</th><th>you</th></tr>${M.SITUATIONS.map(t => `<tr><td>${t.who}</td><td lang="de">${t.open}</td><td lang="de">${t.close}</td><td lang="de">${t.you}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sehr geehrte Frau Krüger")}, ${de("Sehr geehrter Herr Krüger")}: the adjective agrees with the person.</li>
        <li>After the comma, the letter goes on with a small letter: ${de("Sehr geehrte Damen und Herren, ich interessiere mich für …")}</li>
        <li>${de("Sie")}, ${de("Ihnen")} and ${de("Ihr")} are capitalized; ${de('du')} and ${de('dich')} may be, in a letter, but need not be.</li>
        <li>No comma after the closing: ${de("Mit freundlichen Grüßen")}, then your name on the next line.</li>
      </ul>
      <p>Keep the register you started with. A formal email that slips into ${de('du')} halfway through, or signs off ${de("Tschüss")}, loses the point the register earned.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Mais perto, depois mais longe",
  },
  {
    kicker: '5.9 · self-correction', title: "Corrigir um deslize em voz alta", sub: "perceber, dizer, dizer certo, seguir em frente",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction. In a recorded answer, a repaired slip shows control.</p>
      <p>In the figure the slip (red) stays, because it was said, and the repair (blue) follows: ${de(M.FIX.words.join(' '))}. The speaker began with ${de('habe')}, heard it, and switched to ${de('bin')}, because ${de('fahren')}, a verb of motion, forms its perfect with ${de('sein')}.</p>
      <p>Phrases for the repair: ${["Entschuldigung, …", "ich meine …", "besser gesagt …", "nein, …"].map(de).join(', ')}. And to hold the floor while you think, German fillers rather than English ones: ${M.FILLERS.map(de).join(', ')}.</p>
      <ul>
        <li>Repair only what changes the meaning or what you are sure of. Stopping to fix every ending kills fluency, which is its own rubric row.</li>
        <li>Never go back to the start of the sentence: repair the word and carry on.</li>
        <li>Silence and ${de('ähm')} cost more than a slip does.</li>
      </ul>
      ${one("Letztes Jahr habe ich, äh, bin ich mit meiner Familie nach Wien gefahren, und wir haben dort Freunde besucht.", "Ouça: um deslize e sua correção")}`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Um deslize e sua correção",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Citar fontes quando você fala", sub: "nomear a fonte e depois usá-la",
    body: `
      <p class="lede">Na Apresentação do Projeto e na sessão de perguntas, a pesquisa que você nomeia é uma pesquisa que o avaliador pode creditar. Citar em voz alta leva uma expressão.</p>
      <p>Na figura cada fonte se levanta e um fio vai dela até você:</p>
      ${rows(M.CITES, ([g, e]) => `<tr><td lang="de">${g}</td><td>${e}</td></tr>`)}
      <p>Atenção à ordem das palavras que as expressões provocam. ${de("Laut")} pede o dativo e abre a frase, então o verbo vem em seguida: ${de("Laut Quelle 1 sind fast 30 Prozent …")}. Depois de ${de('dass')}, o verbo vai para o fim: ${de("Die Grafik zeigt, dass immer mehr Jugendliche mit dem Rad fahren.")}</p>
      <p>Seja específico: ${de("ein Artikel aus der „Kleinen Zeitung“")} ou ${de("ein Interview mit einer Lehrerin aus Graz")} diz mais ao ouvinte do que ${de("eine Quelle")}. Depois diga o que isso mostra e por que importa para o seu argumento.</p>
    `,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Uma fonte, nomeada como é usada",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Fazer uma comparação cultural", sub: "produto com produto, prática com prática, depois o porquê",
    body: `
      <p class="lede">A sessão de perguntas do projeto premia uma comparação cultural em pelo menos uma resposta. Uma boa comparação compara coisas equivalentes e depois chega à perspectiva que está por baixo.</p>
      <p>A figura liga ${M.COMPARE.left} a ${M.COMPARE.right}, linha a linha:</p>
      <table class="data"><tr><th></th><th>${M.COMPARE.left}</th><th>${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.kind}</td><td>${r.a}</td><td>${r.b}</td></tr>`).join('')}</table>
      <p>Em alemão, a comparação precisa dos seus conectores: ${["im Gegensatz zu", 'während', 'dagegen', "genauso wie", "ähnlich wie"].map(de).join(', ')}. ${de("Während")} é subordinativo, então seu verbo vai por último: ${de("In Deutschland sind die Läden am Sonntag zu, während bei uns fast alles offen ist.")}</p>
      <p>Aqui a Suíça é próxima da Alemanha. Uma estudante de Zurique (voz suíça):</p>
      ${say(M.ZURICH, "Ouça: um domingo em Zurique", 'interview', M.ZURICH_LANG)}
      <p>Seja justo: ${de("in meiner Gemeinde")} ou ${de("in meiner Familie")}, não “na América”. Uma comparação que termina numa perspectiva (${de("Das zeigt, dass …")}) ganha o ponto de compreensão cultural.</p>
    `,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Dois domingos, ligados linha a linha",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "As Perguntas e Respostas do Projeto, em detalhe", sub: "quatro perguntas, 40 segundos cada",
    body: `
      <p class="lede">Depois da Apresentação do Projeto, um interlocutor gravado faz quatro perguntas que você não viu. Cada uma toca duas vezes; você responde por ${M.QA.seconds} segundos. Vale ${M.QA.points} pontos e 15% da prova.</p>
      ${say(M.QA.intro, "Ouça: a introdução", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Pergunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Um formato que preenche 40 segundos: ${M.QA.shape.join(' → ')}. Responda na primeira frase, dê um motivo (${de("weil …")}, verbo no fim), um exemplo da sua pesquisa (${de("Laut …")}) e ligue-o a uma perspectiva ou à sua própria comunidade.</p>
      <table class="data"><tr><th>linha da rubrica</th><th>pontos</th><th>o que as faz ganhar pontos</th></tr>${M.QA.rubric.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>A pergunta 3 pede uma comparação explicitamente; a pergunta 4 trata do futuro, o que pede ${de('werden')} ou uma oração com ${de('dass')}. Acompanhe o registro do interlocutor: estas perguntas dizem ${de('du')}, então responda como a um professor que você conhece, com educação mas sem ${de("Sie")}.</p>
    `,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Uma pergunta, depois 40 segundos",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  werktag: { text: "Um dia útil numa cidade da Baviera: as lojas podem abrir das 6:00 às 20:00; Feierabend, depois Abendbrot. Os horários variam conforme a família.", facts: () => M.DAYS.work.events.map(([n, h]) => [n, M.clock(h)]) },
  sonntag: { text: `Um domingo: lojas fechadas por lei. Pela antiga regra federal, ainda um modelo para muitos estados, uma padaria podia abrir por até ${M.BAKERY_SUNDAY} horas.`, facts: () => M.DAYS.sun.events.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Uma história escrita para o Atlas. Ela nunca diz que Mia e o pai fizeram as pazes: ela mostra.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "a inferência e suas pistas" : p.clue > 0.5 && p.back < 0.5 ? "a linha que a sugere" : "ainda nada"]]; } },
  chart: { text: `${M.BIKE.title}: ${M.BIKE.place}.`, facts: () => M.BIKE.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "A conclusão que o gráfico sustenta: a parcela sobe a cada vez. A reportagem fornece uma causa.", facts: () => [['from', `${M.BIKE.rows[0][1]}%`], ['to', `${M.BIKE.rows.at(-1)[1]}%`]] },
  radio: { text: "A reportagem em áudio: um repórter e uma estudante de Graz, na Áustria (escrita para o Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Registro de um novo endereço, em cinco comandos formais. O vermelho deixa o motivo para você inferir.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["passos fora", `${n} of ${M.STEPS.length}`], ['inferred', "bancos e empregadores pedem isso"]]; } },
  clause: { text: "Duas orações. Depois de denn o verbo continua em segundo; depois de weil ele vai para o fim da sua oração.", facts: s => { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return [[j.w, j.kind]]; } },
  modals: { text: "Können, müssen, dürfen no presente. Sem terminação em ich e er, sie, es; uma vogal nova no singular.", facts: s => { const k = M.turn(s, 'modal', 6).k; return [[M.PERSONS[k], M.MODALS.map(m => m.f[k]).join(' · ')]]; } },
  rule: { text: "Uma regra de domingo: o modal em segundo, o infinitivo por último.", facts: () => [['modal', M.RULE.words[M.RULE.modal]], ['infinitive', M.RULE.words[M.RULE.inf]]] },
  bag: { text: "O lugar. Wohin? in die Tasche (acusativo). Wo? in der Tasche (dativo).", facts: () => [['prepositions', M.WECHSEL.join(', ')]] },
  book: { text: "O livro: ao entrar na bolsa, leva o acusativo; deitado nela, o dativo.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return [[q.q, q.kase]]; } },
  psentence: { text: "A frase: só o artigo muda de caso.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')); return [['now', M.PUT[p.rest > 0.5 ? 1 : 0].words.join(' ')]]; } },
  strip: { text: "O tempo, de um pouco antes de agora até depois.", facts: () => [['present', "planos com uma palavra de tempo"], ['werden', "previsões, intenções, o futuro distante"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: q.kind === 'werden' ? "Um plano com werden + infinitivo." : "Um plano no presente: a palavra de tempo o torna futuro.", facts: () => [[q.de, q.en]] }])),
  pair: { text: "Você e seu leitor. A distância é o registro: próxima com du, mais distante com Sie.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, `${t.open} … ${t.close}`]]; } },
  utterance: { text: "Uma frase falada: o deslize fica (foi dito) e a correção vem depois.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Suas fontes: um artigo, uma entrevista, um gráfico.", facts: () => [['sources', '3']] },
  speaker: { text: "Você, apresentando: cada ideia chega com o nome da sua fonte.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Uma citação dita em voz alta.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Uma comparação cultural: ${M.COMPARE.left} contra ${M.COMPARE.right}, ligadas linha por linha.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "O interlocutor (gravado) e você.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "As 4 perguntas, cada uma ouvida 2 vezes, nunca vistas antes.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Quarenta segundos para cada resposta: cerca de quatro frases.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
