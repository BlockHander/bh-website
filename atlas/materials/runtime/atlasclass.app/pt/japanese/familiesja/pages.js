// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the announcement, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana (<ruby>) on harder kanji, and
// voiced through listen() (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026)
// is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Famílias e comunidades", sub: "o Japão, a língua japonesa e como o curso funciona",
    body: `
      <p class="lede">O AP Japanese é um curso de comunicação: entender o japonês que você lê e ouve e fazer-se entender, sobre vidas reais em lugares reais.</p>
      <p>O japonês é falado por cerca de ${M.PEOPLE} milhões de pessoas no Japão e por comunidades de descendentes de japoneses do Havaí a São Paulo. A figura acende as principais regiões do Japão, uma a uma: ${M.REGIONS.map(r => `${ja(rb(r.ja, r.read))} (${r.name})`).join(', ')}.</p>
      <p>O College Board constrói o curso sobre três <b>modos de comunicação</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>As seis unidades são temas, não capítulos de gramática: ${M.UNITS.join(', ')}. A gramática entra onde uma tarefa precisa dela. Cada capítulo aqui trata de um tema, dos seus objetivos de aprendizagem, das leituras e dos áudios dos seus tipos de tarefa e da gramática e do vocabulário de que essas tarefas precisam.</p>
      <p>A Unidade 1 pergunta: ${ja('日本語を話す社会で、「家族」はどのように出来ていますか。')} (O que faz uma família nas sociedades de língua japonesa?) e como as famílias e comunidades vivem o mundo de hoje.</p>
      <p>Uma nota sobre a página: o japonês aqui se limita aos kanji da lista do curso AP, com as leituras em kana pequeno (furigana) acima dos mais difíceis, como um livro didático japonês os imprime.</p>
    `,
    cam: { target: [ST.map, 0, -1], az: 0, el: 66, dist: 92 }, lit: 'r1', look: {}, scene: 'map',
    fig: "Onde se fala japonês",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produtos, práticas, perspectivas", sub: "o que as pessoas fazem, o que praticam e por quê",
    body: `
      <p class="lede">Todo ponto cultural que a prova avalia se resume a três palavras que o CED usa com precisão.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${ja(p.ja)}): ${p.def}.</li>`).join('')}</ul>
      <p>A figura constrói um exemplo, o Ano-Novo (${ja(rb('お正月', 'おしょうがつ'))}). O <b>produto</b> é ${ja('おせち料理')}, pratos arrumados em caixas empilhadas (azul), cada um com um desejo associado:</p>
      <table class="data">${M.OSECHI.map(([w, r, en, wish]) => row([ja(rb(w, r)), en, wish])).join('')}</table>
      <p>A <b>prática</b>: a família se reúne no dia de Ano-Novo, come o osechi junta e faz a primeira visita do ano ao santuário, ${ja(rb('初詣', 'はつもうで'))}. Por baixo dos dois está a <b>perspectiva</b> (vermelho): ${M.PPP[2].eg}.</p>
      <p>A perspectiva é desenhada como o chão em que as outras se apoiam, porque é assim que as diretrizes de avaliação a usam: a linha de compreensão cultural da apresentação pede exemplos que mostrem ‘a relação entre perspectivas culturais e produtos/práticas culturais’. Nomear os pratos descreve; dizer por que cada um é comido explica.</p>
    `,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Uma prática apoiada numa perspectiva",
  },
  {
    kicker: '1.2 · reading kana and kanji', title: "Três escritas numa frase", sub: "kanji para o significado, hiragana para a gramática, katakana para empréstimos",
    body: `
      <p class="lede">Toda questão de detalhe começa com a leitura da frase, e uma frase japonesa mistura três escritas.</p>
      <p>${ja(`${rb('私', 'わたし')}はアメリカの${rb('高校生', 'こうこうせい')}です。`)} (Sou um estudante americano do ensino médio.) A figura acende cada escrita em sequência:</p>
      <table class="data"><tr><th>escrita</th><th>faz</th><th>quantos</th></tr>${M.SCRIPTS.map(s => row([`${ja(s.ja)} ${s.name}`, s.does, s.n])).join('')}</table>
      <p>O padrão é uma ferramenta de leitura. Uma sequência de kanji costuma ser o conteúdo (um substantivo, uma raiz verbal); o hiragana depois dela é a gramática (uma partícula, uma terminação): ${ja('食べます')} é o kanji 食 ‘comer’ + ${ja('べます')}. O katakana sinaliza uma palavra emprestada: ${ja('アメリカ')} (América), ${ja('ホームステイ')} (homestay), ${ja('パーティー')} (festa). Diga em voz alta e muitas vezes se revela inglês.</p>
      <p>Não há espaços entre as palavras, então a troca de kanji para hiragana é onde o seu olho encontra os limites das palavras. Quando um kanji é novo, o contexto e o hiragana ao redor ainda dizem que tipo de palavra ele é.</p>
    `,
    cam: { target: [ST.scripts, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'scripts', look: {}, scene: 'scripts',
    fig: "Kanji, hiragana, katakana",
  },
  {
    kicker: '1.3 · correspondence', title: "Uma carta: propósito e detalhes", sub: "por que foi escrita e o que ela diz",
    body: `
      <p class="lede">Correspondence is one of the reading task types: a letter or an email, and questions on why it was written and what it says.</p>
      <p>An email from a host mother, written for Atlas (the family is hypothetical). ${ja(`${rb('件名', 'けんめい')}：${M.LETTER.subject}`)}</p>
      ${passage(M.LETTER.lines)}
      <p>The <b>purpose</b> (red) is sentence ${M.LETTER.main + 1}: the family is looking forward to Kate’s homestay next month. Sentence 1 is only a greeting (${ja('はじめまして')}: nice to meet you, for a first contact). Everything after sentence 2 is <b>detail</b> (blue) that a question can ask about:</p>
      <ul>
        <li>How many people are in the family? ${ja('五人家族')}: ${M.LETTER.people}, counting the writer.</li>
        <li>Who grows vegetables? ${ja('夫の母')}, her husband’s mother.</li>
        <li>What does she invite Kate to? A festival at the neighborhood shrine (${ja('神社のお祭り')}).</li>
        <li>What does she ask Kate to tell her? Anything she can’t eat (${ja('食べられない物')}).</li>
      </ul>
      <p>Expect paraphrase: a choice will say ‘grandmother’ where the letter says ${ja('夫の母')}, or ‘food allergies or dislikes’ for ${ja('食べられない物')}. And notice how she names her family: ${ja('夫')}, ${ja('娘')}, ${ja('息子')}, the plain words for one’s own people. Page 9 explains why.</p>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "A frase para a qual a carta existe",
  },
  {
    kicker: '1.4 · instructional guidance', title: "Orientações", sub: "um bairro explica como pôr o lixo para fora",
    body: `
      <p class="lede">A Orientação Instrucional é um tipo de tarefa de audição: instruções, regras ou um cronograma, falados. As questões querem os detalhes com exatidão.</p>
      <p>Uma associação de bairro dá as boas-vindas a novos moradores (escrito para o Atlas; a cidade é hipotética):</p>
      ${say(M.NOTICE, "Ouça o aviso", 'announcement')}
      <p>Separar o lixo doméstico por tipo, cada um no seu dia, é uma prática real em todo o Japão; cada cidade define os seus dias e regras. Na figura, a semana vai de segunda a domingo (${ja(M.DAYS.join('・'))}), com o lixo queimável em vermelho e os recicláveis em azul:</p>
      <table class="data">${M.GOMI.map(g => row([ja(M.DAYS[g.day] + '曜日'), g.read ? ja(rb(g.ja, g.read)) : ja(g.ja), g.en])).join('')}</table>
      <p>As questões sobre uma fonte como esta perguntam o que, quando e onde: para fora até as ${M.BY} da manhã (${ja('朝八時までに')}), no ponto combinado em frente ao salão comunitário (${ja('公民館の前')}), nunca na noite anterior. Ouça também o motivo: ${ja('カラスがごみを散らかしてしまいますから')}, os corvos espalham o lixo. Um motivo dado com ${ja('から')} é um alvo favorito das questões de ‘por quê’.</p>
      <p>Dias da semana: ${ja('月・火・水・木・金・土・日')} (lua, fogo, água, madeira, metal, terra, sol), cada um + ${ja('曜日')}.</p>
    `,
    cam: { target: [ST.gomi, 1.2, 0], az: 0, el: 30, dist: 26 }, lit: 'week', look: {}, scene: 'gomi',
    fig: "Os dias do lixo de uma semana",
  },
  {
    kicker: '1.5 · audio and chart', title: "Áudio e gráfico", sub: "um relato de rádio com uma pesquisa ao lado",
    body: `
      <p class="lede">Áudio e Gráfico é um tipo de tarefa de audição: você lê um gráfico, depois ouve um áudio sobre o mesmo assunto, e as questões perguntam sobre cada um e sobre os dois.</p>
      <p>O gráfico (uma pesquisa hipotética com ${M.SURVEY.n.toLocaleString('en-US')} alunos do ensino médio):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>Agora a reportagem, com um locutor e um aluno (escrita para o Atlas):</p>
      ${say(M.REPORT, "Ouça o relato", 'report')}
      <p>O áudio transforma os números do gráfico em palavras. ${M.SURVEY.rows[0][2]}% vira ${ja(rb('約四割', 'やくよんわり'))}, cerca de quatro em dez (${ja('割')} é um décimo); ${M.SURVEY.rows[M.CHART_KEY][2]}% vira ${ja('十人に一人ぐらい')}, cerca de um em dez (vermelho na figura). Depois o aluno dá os motivos que o gráfico não pode dar: pais que trabalham até tarde e o cozido em panela comum da família nas noites de domingo.</p>
      <p>Palavras de gráfico para saber: ${ja('約')} (cerca de), ${ja('割')} (um décimo), ${ja('半分')} (metade), ${ja('増える')} (aumentar), ${ja('減る')} (diminuir), ${ja('一方')} (por outro lado).</p>
    `,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "A barra de que o relato fala",
  },
  {
    kicker: '1.6 · particles and word order', title: "As partículas carregam os papéis", sub: "o verbo vem por último; o resto pode mudar de lugar",
    body: `
      <p class="lede">O português mostra quem fez o quê pela ordem das palavras. O japonês mostra com partículas, pequenas palavras em hiragana depois de cada substantivo, e põe o verbo no fim.</p>
      <p>${ja(`${rb('母', 'はは')}は${rb('毎朝', 'まいあさ')}${rb('台所', 'だいどころ')}でお${rb('弁当', 'べんとう')}を${rb('作', 'つく')}ります。`)} Minha mãe faz marmitas na cozinha toda manhã.</p>
      <p>Na figura, cada substantivo viaja com a sua partícula (vermelho) e os blocos trocam de lugar; o verbo (azul) nunca sai do fim. As três ordens significam a mesma coisa, porque são as partículas, e não as posições, que dizem quem faz o quê:</p>
      <table class="data">${M.PARTICLES.map(p => row([ja(p.p), p.does, ja(p.eg), p.en])).join('')}</table>
      <p>A ordem padrão é tópico, tempo, lugar, objeto, verbo, e é a ordem mais segura para escrever. Mas ao ouvir, não espere que a ordem das palavras lhe diga os papéis: ouça ${ja('は')}, ${ja('を')}, ${ja('に')}, ${ja('で')}. E uma frase só termina no verbo: ${ja('作ります')} e ${ja('作りません')} (não faz) diferem apenas nas últimas sílabas.</p>
      <p>Note a grafia: a partícula do tópico se escreve ${ja('は')}, mas se diz <i>wa</i>; a partícula do objeto se escreve ${ja('を')} e se diz <i>o</i>.</p>
    `,
    cam: { target: [ST.order, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'order', look: {}, scene: 'order',
    fig: "Os blocos se movem; o verbo fica por último",
  },
  {
    kicker: '1.7 · wa and ga', title: "は e が", sub: "o tópico e a informação nova",
    body: `
      <p class="lede">Os dois podem vir depois do sujeito, e a diferença é o que o ouvinte já sabe.</p>
      <table class="data"><tr><th>pergunta</th><th>resposta</th><th></th></tr>${M.WAGA.map(w => row([ja(w.q) + `<br>${w.qen}`, ja(w.a.join('')), w.en])).join('')}</table>
      <ul>
        <li><b>${ja('が')}</b> marca o sujeito como a novidade: a resposta a <i>quem?</i> ou <i>o quê?</i> As palavras interrogativas recebem ${ja('が')} (${ja('だれが')}, ${ja('何が')}), e as respostas a elas também.</li>
        <li><b>${ja('は')}</b> marca o tópico, algo que já está na mesa: ‘quanto à minha avó, …’. Também cria um contraste: ${ja('祖母は来ませんでした')} sugere que outra pessoa veio.</li>
        <li>Depois de gostos, desejos e habilidades, o objeto recebe ${ja('が')}: ${ja('すしが好きです')}, ${ja('日本語が分かります')}. A página 10 usa isso.</li>
      </ul>
      <p>Uma regra prática para escrever: apresente algo novo com ${ja('が')} e depois continue falando dele com ${ja('は')}. ${ja('昔、ある村におじいさんがいました。おじいさんは、毎日山へ行きました。')} (Antigamente havia um velho numa aldeia. O velho ia à montanha todos os dias.) É assim que as histórias japonesas começam, e a Narração de História premia isso.</p>
    `,
    cam: { target: [ST.waga - 1.2, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'wg0', look: {}, scene: 'waga',
    fig: "Quem veio, e quanto a ela",
  },
  {
    kicker: '1.8 · family vocabulary', title: "A minha família e a sua", sub: "uchi e soto: uma família, dois conjuntos de palavras",
    body: `
      <p class="lede">O japonês tem duas palavras para a maioria dos parentes: uma simples para a sua própria família, quando fala com alguém de fora, e uma polida para a família de outra pessoa.</p>
      <p>A figura nomeia uma família dos dois modos: primeiro como a do falante (dentro da linha azul: ${ja(rb('内', 'うち'))}, <i>uchi</i>), depois como a de outra pessoa (vermelho: ${ja(rb('外', 'そと'))}, <i>soto</i>).</p>
      <table class="data"><tr><th></th><th>meu/minha …</th><th>seu/sua …</th></tr>${M.TREE.filter(t => t.key !== 'me').map(t => row([t.en, ja(rb(t.mine, t.mr)), ja(t.yours)])).join('')}${M.MORE.map(([w, r, y, en]) => row([en, ja(rb(w, r)), ja(y)])).join('')}</table>
      <ul>
        <li>${ja('私の母は先生です。')} Minha mãe é professora. ${ja('田中さんのお母さんは先生ですか。')} A mãe do Tanaka é professora?</li>
        <li>Dentro da família, as pessoas usam o conjunto polido para se chamar: uma criança chama ${ja('お母さん！')}, nunca ${ja('はは')}.</li>
      </ul>
      <p>Esta é uma prática que mostra uma perspectiva: os falantes rebaixam o próprio grupo e elevam o do ouvinte. A mesma linha entre dentro e fora atravessa empresas e escolas, e é a raiz dos níveis de polidez do Capítulo 2. Na Resposta a E-mail, usar ${ja('母')} para a sua mãe e ${ja('お母さん')} para a do seu amigo faz parte do registro que o critério de avaliação pontua.</p>
    `,
    cam: { target: [ST.family, 1, 0.4], az: 0, el: 42, dist: 30 }, lit: 'family', look: {}, scene: 'family',
    fig: "Uma família, nomeada de dois modos",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Dizer o que você gosta e pensa", sub: "〜が好きです e 〜と思います",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first pattern for it puts ${ja('が')} where English puts the object.</p>
      <p>${ja(`${rb('好', 'す')}き`)} is an adjective (‘liked’), not a verb, so the thing liked is marked with ${ja('が')}, not ${ja('を')}. In the figure the thing liked (blue) changes and the particle (red) stays: ${M.SUKI.map(s => `${ja(s.words.join(''))} (${s.en})`).join('; ')}.</p>
      <table class="data">${M.OPINION.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <ul>
        <li>An opinion is ${ja('〜と思います')} after the plain form: ${ja('家族と食べるのは大切だと思います。')} I think eating with your family is important.</li>
        <li>A reason follows with ${ja('から')} or ${ja('ので')}: ${ja('にぎやかだから、夏祭りが好きです。')}</li>
      </ul>
      <p>On the speaking tasks an opinion with a reason and an example is worth far more than the opinion alone.</p>
      ${one('私は夏祭りが大好きです。友だちと浴衣を着て、花火を見るのが楽しいからです。', "Ouça: uma opinião com um motivo")}`,
    cam: { target: [ST.suki, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'suki', look: {}, scene: 'suki',
    fig: "が marca a coisa de que se gosta",
  },
  {
    kicker: '1.10 · circumlocution', title: "Quando você não tem a palavra", sub: "descreva com uma oração antes do substantivo",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary; this is how you keep talking.</p>
      <p>In the figure a speaker doesn’t know the Japanese for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${ja(`${M.GAP.before}${M.GAP.fill.join('')}${M.GAP.after}`)} (On Saturday we’re having a party where everyone brings food.)</p>
      <p>The tool is the Japanese relative clause: the whole description goes <b>before</b> the noun, with the verb in the plain form, and no word for <i>that</i> or <i>where</i>. ${ja('みんなが料理を持ってくる')} + ${ja('パーティー')} = a party everyone brings food to.</p>
      <table class="data">${M.FRAMES.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>The rubric rewards this. A Japanese description, even a long one, keeps you in the language; an English word drops you out of it. Paraphrase is the same move for whole sentences: if a structure goes wrong, restart a simpler one with ${ja('つまり')} (in other words).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Uma descrição onde estava a palavra",
  },
  {
    kicker: '1.11 · pronunciation', title: "Batidas: a mora", sub: "vogais longas e っ pequeno ocupam cada um uma batida",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Japanese that starts with timing.</p>
      <p>Japanese is counted in <b>morae</b>, beats of about equal length: each kana is one beat, and so is ${ja('ん')}, the second half of a long vowel, and the small ${ja('っ')} (a held stop). The figure lays words out as beat tiles of one width. In each pair the longer word has one beat more (red), and that beat changes the meaning:</p>
      <table class="data">${M.MORA.map(m => row([ja(m.a.join('')), m.en[0], ja(m.b.join('')), m.en[1], m.why, one(m.b.join(''), "Ouvir")])).join('')}</table>
      <p>English speakers tend to shorten long vowels and skip ${ja('っ')}, which is how ${ja('おばあさん')} (grandmother) comes out as ${ja('おばさん')} (aunt). Clap the beats while you practice: ${ja('と・う・きょ・う')} is four.</p>
      <p>Japanese also has pitch: ${ja('はし')} can be <i>chopsticks</i> or <i>bridge</i> by which beat is high. Context nearly always settles it, so beats come first.</p>`,
    cam: { target: [ST.mora - 1.5, 0.5, 0], az: 0, el: 52, dist: 36 }, lit: 'm01', look: {}, scene: 'mora',
    fig: "Uma batida a mais, uma palavra diferente",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "As Perguntas e Respostas do Projeto", sub: "quatro perguntas, cada uma ouvida duas vezes, 40 segundos cada",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth ${M.QA.weight}% of the exam (${M.QA.points} points).</p>
      <p>A practice set, on a presentation about New Year customs:</p>
      ${say(M.QA.intro, "Ouça: a introdução", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pergunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, then support it: a reason (${ja('〜からです')}) and an example (${ja('たとえば')}).</li>
        <li>Question 3 asks for the comparison outright: ${ja('私のコミュニティーでは、〜。でも、日本では〜。')}</li>
        <li>Stay polite: the interlocutor uses ${ja('です・ます')}, and so should you.</li>
        <li>Correct yourself out loud when you hear a slip (${ja('あ、すみません、〜です')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Perguntas atravessando a lacuna",
  },
  {
    kicker: "Exame · múltipla escolha", title: "Como funciona a múltipla escolha", sub: "onze conjuntos de cinco, perguntados em inglês",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Japanese sources and five questions about them. The questions and choices are in English; the sources are in Japanese.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb a ladder: details, the main idea or purpose, who it is for, the writer’s feelings, a word or a kanji in context (the course description’s own sample asks what ${ja('寮')} means in a letter), and what you can infer.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the questions before the audio plays, so you listen for something.</li>
        <li>An unknown kanji: use the kana around it and the context, as the questions expect.</li>
        <li>Answers follow the order of the source; the last question is often about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Uma fonte, cinco perguntas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "O Japão e seus vizinhos: um arquipélago de quatro ilhas principais e muitas pequenas, de Hokkaido, no norte, a Okinawa, no sul.", facts: () => [['people', `cerca de ${M.PEOPLE} milhões`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.ja}, ${r.read}).`, facts: () => [['region', `${i + 1} of ${M.REGIONS.length}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  scripts: { text: "Uma frase, três escritas: kanji para o significado, hiragana para a gramática, katakana para palavras emprestadas.", facts: s => { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return [['lit', `${M.SCRIPTS[k].name} (${M.SCRIPTS[k].ja})`]]; } },
  letter: { text: "Um e-mail escrito para o Atlas: correspondência. O propósito é a frase 2; o resto são detalhes.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "o propósito e seus detalhes" : p.main > 0.5 && p.back < 0.5 ? "o propósito" : "ainda nada"]]; } },
  week: { text: "Uma semana de dias do lixo numa cidade hipotética. Lixo queimável em vermelho, recicláveis em azul.", facts: () => [["para fora até", `${M.BY}:00 da manhã`]] },
  ...Object.fromEntries(M.GOMI.map((g, i) => [`g${i}`, { text: `${M.DAYS_EN[g.day]}: ${g.en} (${g.ja}).`, facts: () => [['day', `${M.DAYS[g.day]}曜日`]] }])),
  chart: { text: `Uma pesquisa com ${M.SURVEY.n.toLocaleString('en-US')} alunos (hipotética): com que frequência jantam com a família.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "A linha que a reportagem destaca: cerca de um aluno em cada dez quase nunca janta com a família.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "A fonte em áudio: um locutor e um aluno, escritos para o Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  order: { text: "Uma frase em blocos: cada substantivo com a sua partícula (vermelho), o verbo (azul) por último. Os blocos podem mudar de ordem; o significado fica.", facts: s => { const k = M.turn(s, 'order', M.ORDERS.length).k; return [['now', M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')]]; } },
  ...Object.fromEntries(M.WAGA.map((w, i) => [`wg${i}`, { text: `${w.q} (${w.qen}) → ${w.a.join('')}`, facts: () => [['means', w.en]] }])),
  family: { text: "Uma família em três gerações: os avós ao fundo, os pais e depois os filhos.", facts: s => [["nomeado como", M.familyU(M.U(s, 'family')).soto > 0.5 ? "de outra pessoa (soto)" : "o meu próprio (uchi)"]] },
  uchi: { text: "Uchi, o grupo de dentro: ao falar com alguém de fora sobre a sua própria família, você usa as palavras simples (母, 父), não as polidas.", facts: () => [["minha mãe", "母 (はは)"], ["sua mãe", 'お母さん']] },
  suki: { text: "Uma opinião com 好き. 好き é um adjetivo, então a coisa de que se gosta recebe が, não を.", facts: s => { const p = M.sukiU(M.U(s, 'suki')); return [['now', M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0].words.join('')]]; } },
  circ: { text: "Circunlocução: a frase continua, com uma descrição (uma oração antes do substantivo) no lugar da palavra.", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `A palavra que o falante não tem (“${M.GAP.missing}”). Passar para o inglês perde o ponto; descrever a palavra o mantém.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.MORA.flatMap((m, i) => [0, 1].map(j => [`m${i}${j}`, { text: `${(j ? m.b : m.a).join('')}: ${m.en[j]}.`, facts: () => [['beats', `${(j ? m.b : m.a).length}`], ["a diferença", m.why]] }]))),
  people: { text: "O interlocutor (gravado) e você. Cada pergunta é ouvida duas vezes; você responde em 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "As quatro perguntas, nunca vistas antes. Pelo menos uma convida a uma comparação cultural.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "A fonte de um conjunto: na parte de leitura, um texto (uma carta, um artigo, um gráfico, um folheto, um texto literário); na parte de audição, uma gravação.", facts: () => [["conjuntos no exame", `${M.EXAM.sets}`]] },
  five: { text: "Cinco perguntas por conjunto, em inglês, na ordem da fonte.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
