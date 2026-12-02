// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the flyer, the conversation, the email, the story) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where
// it is quoted.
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
    kicker: "Capítulo 2", title: "Língua e cultura", sub: "como uma língua carrega as pessoas que a falam",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: who you are talking to changes the words you choose, and the words a language borrows tell its history.</p>
      <p>Japanese travelled with the people who left Japan. The figure lights Japan (red), then two of the places where organized emigration began (blue): ${M.ABROAD.map(a => `${a.name} (${ja(a.ja)}), ${a.year}`).join('; ')}. The first, in ${M.HAWAII.year}, went to ${M.HAWAII.name} (${ja(M.HAWAII.ja)}), off this map in the mid-Pacific. Brazil now has the largest community of Japanese descent outside Japan, and in São Paulo and Honolulu Japanese is still a heritage language passed between generations.</p>
      <p>The unit’s learning objectives are about reading people as well as words: who a text is for and what its speaker thinks and feels. Its grammar is the grammar of relationships and of storytelling: the levels of politeness, and the te-form that strings actions into a story. Its free-response tasks are the two writing questions, the <b>Story Narration</b> and the <b>Email Response</b>.</p>
      <p>The essential question: ${ja('言語と文化はどのように影響し合っていますか。')} (How do language and culture influence each other?)</p>`,
    cam: { target: [ST.map + 5.1, 0, 0.7], az: 0, el: 70, dist: 136 }, lit: 'japan', look: {}, scene: 'map',
    fig: "O japonês no mundo",
  },
  {
    kicker: '2.1 · register', title: "Polidez como distância", sub: "simples, です・ます e keigo",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb itself.</p>
      <p>The figure stands the same question at three distances, one lit at a time:</p>
      <table class="data"><tr><th>level</th><th>to</th><th>says</th></tr>${M.LEVELS.map(l => row([`${ja(rb(l.ja, l.read))} ${l.name}`, l.to, `${ja(l.say)}<br>${l.en}`])).join('')}</table>
      <p>Keigo works two ways: <b>honorific</b> verbs raise the other person (their actions), <b>humble</b> verbs lower you (your actions toward them). A few common verbs have their own words:</p>
      <table class="data"><tr><th></th><th>polite</th><th>honorific (them)</th><th>humble (me)</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.polite), ja(k.hon), ja(k.hum)])).join('')}</table>
      <p>For the exam, です・ます is the safe default: the Email Response to a teacher or community member and every spoken task. Mixing levels (${ja('行く')} in one sentence, ${ja('行きます')} in the next) is the register slip the rubric’s language-control row names: ‘shifts between registers.’</p>
      ${one('先生も、明日の発表会にいらっしゃいますか。', "Ouça: keigo com um professor")}`,
    cam: { target: [ST.reg, 1, 0], az: 0, el: 40, dist: 40 }, lit: 'lv1', look: {}, scene: 'reg',
    fig: "A mesma pergunta a três distâncias",
  },
  {
    kicker: '2.2 · the intended audience', title: "Para quem é?", sub: "material promocional e os seus leitores",
    body: `
      <p class="lede">Determine the intended audience. A text names its readers, or shows them in its words.</p>
      <p>A flyer, written for Atlas (the library is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>The audience is in line ${M.FLYER.audience + 1} (red): ${ja('小学生のみなさん')}, elementary-school children. The clues pile up: the easy invitation ${ja('〜してみませんか')} (why not try …?), the reassurance that beginners are welcome, and the kana-heavy spelling. Line ${M.FLYER.also + 1} (blue) adds a second group: ${ja(`${rb('保護者', 'ほごしゃ')}の方`)}, parents or guardians, addressed more formally with ${ja('ご参加いただけます')}.</p>
      <p>Audience questions ask ‘For whom is this flyer intended?’ The wrong choices are usually people the text mentions but does not address: here, the teacher (${ja('先生')}) or the library staff.</p>
      <p>Words to know: ${ja('書道')} (calligraphy), ${ja('筆')} (brush), ${ja('持ち物')} (what to bring), ${ja('もうしこみ')} (sign-up).</p>`,
    cam: { target: [ST.promo, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'flyer', look: {}, scene: 'promo',
    fig: "A linha que nomeia os seus leitores",
  },
  {
    kicker: '2.3 · point of view', title: "Dois pontos de vista", sub: "uma conversa sobre keigo no trabalho",
    body: `
      <p class="lede">Determine the points of view, perspectives, tone, or attitude. Conversation is a listening task type: two speakers, and questions on what each one thinks.</p>
      <p>Two students talk about a part-time job (written for Atlas):</p>
      ${say(M.CONVO, "Ouça a conversa")}
      <p>The figure sorts their points into two columns. Aya (A) worries that bad keigo is rude to customers and thinks working will teach it. Ken (B) thinks memorizing the manual is enough and that daily practice is a burden. One tie (red) joins them: both say keigo is hard (${ja('難しい')}).</p>
      <p>How speakers signal a view:</p>
      <ul>
        <li>${ja('〜と思う')} (I think …), ${ja('〜んじゃない？')} (isn’t it …?: a soft suggestion), ${ja('そうかなあ')} (I wonder: polite doubt).</li>
        <li>${ja('でも')} (but) turns from agreement to disagreement: listen for what comes after it.</li>
        <li>Casual speech between friends drops です・ます: ${ja('始めるんだ')}, ${ja('大変だよ')}. That too tells you who they are to each other.</li>
      </ul>`,
    cam: { target: [ST.views, 1.6, 0], az: 0, el: 22, dist: 34 }, lit: 'views', look: {}, scene: 'views',
    fig: "Onde dois falantes concordam",
  },
  {
    kicker: '2.4 · loanwords', title: "Palavras de fora", sub: "palavras em katakana e as suas histórias",
    body: `
      <p class="lede">As palavras emprestadas de uma língua são um registro dos seus contatos. O japonês as escreve em katakana.</p>
      <table class="data"><tr><th></th><th>significa</th><th>de</th></tr>${M.LOANS.map(l => row([ja(l.w), l.en, `${l.from}: <i>${l.src}</i>`])).join('')}</table>
      <ul>
        <li>As mais antigas vêm dos comerciantes e missionários portugueses do século 16 (${ja('パン')}) e dos holandeses, a única nação europeia autorizada a comerciar em Nagasaki durante o período Edo (${ja('コーヒー')}).</li>
        <li>Muitas palavras inglesas são abreviadas: ${ja('テレビ')}, ${ja('スマホ')} (smartphone), ${ja('コンビニ')} (loja de conveniência).</li>
        <li>Algumas são feitas no Japão com partes do inglês e significam algo que o inglês não significa: ${ja('サラリーマン')} (um funcionário de escritório assalariado).</li>
      </ul>
      <p>Quando encontrar um katakana que você não conhece, diga-o em voz alta: o som muitas vezes leva ao inglês. Mas confira o significado no contexto: ${ja('アルバイト')} é um emprego de meio período, não trabalho em geral.</p>
    `,
    cam: { target: [ST.loan, 0.6, 0.6], az: 0, el: 42, dist: 38 }, lit: 'loans', look: {}, scene: 'loan',
    fig: "De onde vieram cinco palavras",
  },
  {
    kicker: '2.5 · the te-form', title: "A forma em te", sub: "uma regra para cada terminação",
    body: `
      <p class="lede">A forma em te une verbos, faz pedidos (${ja('〜てください')}) e constrói ${ja('〜ている')}. É a forma verbal de que uma história mais precisa.</p>
      <p>Para os verbos em る, tire ${ja('る')} e acrescente ${ja('て')}. Para os outros verbos (os verbos em う), a regra depende do último kana. O quadro acende uma linha de cada vez:</p>
      <table class="data"><tr><th>terminação</th><th>dicionário</th><th>forma em te</th><th></th></tr>${M.TE.map(t => row([ja(t.rule), ja(t.dict), ja(t.te), t.en])).join('')}</table>
      <p>Duas armadilhas: ${ja('行く')} termina em ${ja('く')}, mas recebe ${ja('行って')}, não ${ja('行いて')}; e alguns verbos terminados em ${ja('る')} são verbos em う: ${ja("帰る → 帰って")}, ${ja("入る → 入って")}, ${ja("走る → 走って")}.</p>
      <p>A forma do passado (${ja('た')}) segue exatamente as mesmas regras: ${ja("買って / 買った")}, ${ja("読んで / 読んだ")}. Aprenda uma e você tem as duas.</p>
    `,
    cam: { target: [ST.te, 0, 0.4], az: 0, el: 60, dist: 30 }, lit: 'teboard', look: {}, scene: 'te',
    fig: "Da forma do dicionário à forma em te",
  },
  {
    kicker: '2.6 · verb chains', title: "Encadear ações", sub: "te, te, te, e o tempo no fim",
    body: `
      <p class="lede">Uma frase em japonês pode carregar uma sequência inteira de ações: cada verbo, menos o último, na forma em te, e só o último carrega o tempo e a polidez.</p>
      <p>${ja(`${rb('朝', 'あさ')}${rb('起', 'お')}きて、${rb('顔', 'かお')}を${rb('洗', 'あら')}って、ご${rb('飯', 'はん')}を${rb('食', 'た')}べて、${rb('学校', 'がっこう')}に${rb('行', 'い')}きました。`)}</p>
      <p>Na figura, as formas em te (vermelho) chegam em ordem e o último verbo (azul) fecha a cadeia: ${M.CHAIN.map(c => c.en).join(' ')} Como ${ja('行きました')} está no passado e é polido, a cadeia inteira fica no passado e polida.</p>
      <ul>
        <li>A forma em te significa ‘e então’: as ações acontecem nessa ordem.</li>
        <li>Para duas ações sem ordem particular, use ${ja('〜たり〜たりします')}: ${ja('週末は本を読んだり、映画を見たりします')}.</li>
        <li>Não encadeie sem parar: três ou quatro ações por frase se leem bem; dez parecem uma lista.</li>
      </ul>
      <p>A Narração de História premia exatamente isto: ações em ordem, ligadas, com o tempo certo no fim de cada frase.</p>
    `,
    cam: { target: [ST.chain, 0.6, 0.6], az: 0, el: 40, dist: 40 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "Quatro ações, um só tempo",
  },
  {
    kicker: '2.7 · culturally relevant expressions', title: "As frases de um dia", sub: "expressões fixas e as suas respostas",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Japanese daily life runs on set phrases, each with its moment and often its fixed reply.</p>
      <table class="data"><tr><th>when</th><th>you say</th><th>the reply</th></tr>${M.DAY.map(d => row([d.en, ja(d.say), d.reply ? ja(d.reply) : '—'])).join('')}</table>
      <p>The figure runs one day from ${6}:00 to ${22}:00; each phrase rises at its hour (red), its reply beside it (blue).</p>
      <p>These are practices that carry perspectives. ${ja('いただきます')} uses the humble verb for <i>receive</i>: thanks to everyone (and everything) that made the meal. ${ja('いってきます')} means ‘I’ll go and come back’: leaving is spoken as a promise to return. ${ja('お疲れさまでした')} acknowledges shared effort.</p>
      <p>Using one where it fits (${ja('よろしくお願いします')} to end a self-introduction, ${ja('お返事を楽しみにしています')} to close an email) is what the rubrics mean by ‘culturally relevant expressions.’</p>`,
    cam: { target: [ST.day, 1.6, 0.4], az: 0, el: 28, dist: 44 }, lit: 'day', look: {}, scene: 'day',
    fig: "Um dia de frases fixas",
  },
  {
    kicker: '2.8 · written conventions', title: "Escrever certo", sub: "kana, kanji e os quadrados do genkō yōshi",
    body: `
      <p class="lede">Use standard conventions of written language. On a typed exam the conventions are punctuation, the right kana, and the right kanji.</p>
      <p>Japanese students learn them on <b>genkō yōshi</b>, squared paper with one character per square. The figure writes a short diary entry, written for Atlas, and lights each rule’s square in turn:</p>
      <ol>${M.RULES.map(r => `<li>${r.rule}</li>`).join('')}</ol>
      <p>Typed on the exam, the same habits show up as:</p>
      <ul>
        <li>${ja('、')} and ${ja('。')}, never a comma or a full stop; ${ja('「」')} for quotations, never “ ”.</li>
        <li>Small kana where they belong: ${ja('きって')} (stamp), not ${ja('きつて')}; ${ja('きょう')} (today), not ${ja('きよう')}.</li>
        <li>Long vowels spelled out: ${ja('おとうさん')}, ${ja('せんせい')}; ${ja('ー')} only in katakana: ${ja('コーヒー')}.</li>
        <li>The right kanji from the IME’s choices: ${ja('会う')} (meet) and ${ja('合う')} (fit) are both <i>au</i>.</li>
      </ul>`,
    cam: { target: [ST.genko, 0, 0.6], az: 0, el: 62, dist: 25 }, lit: 'genko', look: {}, scene: 'genko',
    fig: "Um caractere por quadrado",
  },
  {
    kicker: '2.9 · tone and attitude', title: "ね e よ", sub: "a última sílaba define o tom",
    body: `
      <p class="lede">A Japanese sentence often ends with a small particle that tells you how the speaker stands toward the listener. Tone questions live there.</p>
      <table class="data">${M.NE.map(n => row([ja(n.words.join('')), n.does, n.en])).join('')}</table>
      <p>The figure turns the last tile from ${ja('ね')} to ${ja('よ')}; nothing else changes, and the sentence goes from shared to informative.</p>
      <ul>
        <li>${ja('ね')}: agreement and warmth. ${ja('いい天気ですね')} is small talk; it expects ${ja('そうですね')}.</li>
        <li>${ja('よ')}: news or emphasis. Pushed hard, it can sound insistent.</li>
        <li>${ja('か')}: a question. ${ja('かなあ')}: wondering aloud, often a polite doubt.</li>
      </ul>
      ${say([['A', 'この絵、きれいですね。'], ['B', 'そうですね。あ、この画家、来月も展示会をしますよ。']], "Ouça: ね, depois よ")}`,
    cam: { target: [ST.ne, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'ne', look: {}, scene: 'ne',
    fig: "A última peça vira",
  },
  {
    kicker: '2.10 · the Email Response', title: "A Resposta por E-mail", sub: "responda às duas perguntas, em ordem, no registro certo",
    body: `
      <p class="lede">Questão 4 da prova: ler um e-mail de um amigo ou de um membro da comunidade e digitar uma resposta que atenda aos dois pedidos. Vale ${M.WRITING.weight}% da prova (${M.EMAIL.points} pontos); você tem ${M.WRITING.minutes} minutos para ela e para a Narração de História juntas.</p>
      <p>O e-mail de exemplo do CED, de ${ja(M.EMAIL.from)} (assunto ${ja(M.EMAIL.subject)}), pergunta que eventos sazonais há no seu país e de qual você mais gosta, e por quê. Uma resposta, escrita para o Atlas, em cinco partes (a figura desliza cada uma para fora, uma de cada vez):</p>
      <table class="data">${M.EMAIL.parts.map(p => row([p.name, ja(p.ja)])).join('')}</table>
      <p>As três linhas do critério de avaliação, e o que garante o topo de cada uma:</p>
      <ul>${M.EMAIL.rows.map(([n, p]) => `<li><b>${n}</b> (${p} pontos)${n === 'Message development' ? ": os dois pedidos atendidos, com detalhes e exemplos" : n === 'Organization' ? ": uma saudação e um encerramento, e conectivos coesivos que unem as ideias" : ": variedade de vocabulário e de estruturas, poucos erros, um só registro do começo ao fim"}.</li>`).join('')}</ul>
      <p>Um modelo que perde pontos: responder só à primeira pergunta, ou responder às duas numa linha cada uma, sem razão nem exemplo. Atenda ao pedido 1 e depois ao pedido 2, cada um com ${ja('たとえば')} ou ${ja('〜からです')}.</p>
    `,
    cam: { target: [ST.email + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'email', look: {}, scene: 'email',
    fig: "Cinco partes de uma resposta",
  },
  {
    kicker: '2.11 · the Story Narration', title: "A Narração de História", sub: "quatro imagens, uma história, ligadas",
    body: `
      <p class="lede">Questão 3 da prova: quatro imagens e uma história que você escreve e que ‘segue a ordem das imagens’. ${M.POINTS[0]} pontos, ${M.WRITING.weight}% da prova.</p>
      <p>A figura dispõe quatro imagens e as liga, em ordem, com as palavras que fazem a história avançar (vermelho). Uma história para elas, escrita para o Atlas:</p>
      ${passage(M.STORY.map(s => s.ja))}
      <table class="data">${M.STORY.map((s, i) => row([`${i + 1}`, ja(rb(s.join, s.read)), s.en, s.pic])).join('')}</table>
      <p>O critério de avaliação pontua o desenvolvimento da narrativa (as quatro imagens, uma história completa, detalhes e diálogo), a organização (começo, meio e fim, unidos por conectivos coesivos) e o controle da língua. Então:</p>
      <ul>
        <li>Uma ou duas frases por imagem, no passado, です・ます ou forma simples, mas nunca as duas.</li>
        <li>Um detalhe que nenhuma imagem mostra (por que ele esqueceu o guarda-chuva) e uma fala de diálogo em ${ja('「」')} elevam a história acima da descrição.</li>
        <li>Apresente um personagem com ${ja('が')} e depois continue com ${ja('は')} (Capítulo 1).</li>
      </ul>
    `,
    cam: { target: [ST.story, 0.8, 0.6], az: 0, el: 40, dist: 50 }, lit: 'joins', look: {}, scene: 'story',
    fig: "Quatro imagens, ligadas em ordem",
  },
  {
    kicker: "Prova · as tarefas de escrita", title: "Como a escrita é avaliada", sub: "duas tarefas, três linhas cada",
    body: `
      <p class="lede">Seção I, Parte B: duas tarefas de escrita em ${M.WRITING.minutes} minutos, ${M.POINTS[0]} pontos cada, ${M.WRITING.weight}% da prova cada.</p>
      <table class="data"><tr><th>linha</th>${M.WRITING.tasks.map(t => `<th>${t.name}</th>`).join('')}</tr>${[0, 1, 2].map(i => row([M.WRITING.tasks[0].rows[i][0].replace('Narrative', 'Narrative / message'), ...M.WRITING.tasks.map(t => `${t.rows[i][1]} points`)])).join('')}</table>
      <p>A figura desenha as linhas de cada tarefa como barras de pontos. Os dois critérios têm a mesma forma: conteúdo 3, organização 2, língua 3. Isso significa que uma resposta curta e segura não pontua bem: conteúdo e organização juntos valem 5 dos 8 pontos, e os dois exigem que você escreva o bastante para desenvolver e conectar.</p>
      <ul>
        <li>Gaste cerca de um minuto planejando cada uma: o que acontece em cada imagem; o que você dirá a cada pedido.</li>
        <li>Escreva direto e use os últimos minutos para conferir partículas, terminações verbais e registro.</li>
        <li>Digitando: o IME transforma kana em kanji. O kana nunca está errado; um kanji errado pode estar. Na dúvida, deixe em kana.</li>
      </ul>
    `,
    cam: { target: [ST.rubric, 1.4, 0.6], az: 0, el: 24, dist: 30 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Conteúdo, organização, língua",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "O mundo em relevo de papel, recortado no Pacífico e nas Américas.", facts: () => [['lit', "O Japão e três comunidades de descendentes de japoneses"]] },
  japan: { text: "O Japão, onde o japonês é a língua nacional.", facts: () => [['language', '日本語']] },
  ...Object.fromEntries(M.ABROAD.map((a, i) => [`a${i}`, { text: `${a.name} (${a.ja}): a emigração organizada do Japão começou em ${a.year}.`, facts: () => [['began', `${a.year}`]] }])),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lv${i}`, { text: `O ${l.name} (${l.ja}), para ${l.to}.`, facts: () => [['says', l.say], ['means', l.en]] }])),
  flyer: { text: "Um folheto escrito para o Atlas: material promocional. A linha do público é vermelha; a linha que convida um segundo grupo é azul.", facts: () => [['audience', '小学生'], ['also', '保護者']] },
  views: { text: "Os pontos de dois falantes em duas colunas. A ligação une o único ponto que os dois fazem.", facts: () => [["eles concordam", M.VIEWS[0].points[M.AGREE]]] },
  loans: { text: "Empréstimos em katakana, cada um de um contato diferente.", facts: s => { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return [[l.w, `${l.en}, desde ${l.from}`]]; } },
  teboard: { text: "A forma em te: a terminação da forma do dicionário decide a regra.", facts: s => { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return [[t.dict, t.te], ['rule', t.rule]]; } },
  chain: { text: "Uma cadeia de formas em te; só o último verbo carrega o tempo.", facts: () => [["tempo vindo de", M.CHAIN.at(-1).w]] },
  day: { text: "Um dia de frases fixas, das 6:00 às 22:00.", facts: s => { const d = M.dayU(M.U(s, 'day')); return [['hour', `${Math.floor(d.now)}:00`]]; } },
  ...Object.fromEntries(M.DAY.map((d, i) => [`d${i}`, { text: `${d.say}: ${d.en}.`, facts: () => [['at', `${d.h}:00`], ['reply', d.reply || 'none']] }])),
  genko: { text: "Genkō yōshi: um caractere por quadrado, pontuação e kana pequeno incluídos.", facts: s => { const k = M.turn(s, 'genko', M.RULES.length).k; return [[`rule ${k + 1}`, M.RULES[k].rule]]; } },
  ne: { text: "Uma frase cuja última partícula define o seu tom.", facts: s => { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return [[n.end, n.does]]; } },
  email: { text: "Uma resposta de e-mail em cinco partes: saudação, as duas respostas, uma pergunta de volta, encerramento.", facts: s => { const k = M.emailU(M.U(s, 'email')).k; return [['part', M.EMAIL.parts[k].name]]; } },
  ...Object.fromEntries(M.STORY.map((st, i) => [`f${i}`, { text: `Imagem ${i + 1}: ${st.pic}.`, facts: () => [["ligada por", `${st.join} (${st.en})`]] }])),
  joins: { text: "As palavras de ligação que levam a história de uma imagem à seguinte.", facts: () => M.STORY.map(s => [s.join, s.en]) },
  ...Object.fromEntries(M.WRITING.tasks.map((t, i) => [`t${i}`, { text: `${t.name}: ${M.POINTS[i]} pontos.`, facts: () => t.rows.map(([n, p]) => [n, `${p}`]) }])),
  rubric: { text: `As duas tarefas de escrita dividem ${M.WRITING.minutes} minutos.`, facts: () => [['each', `${M.WRITING.weight}% da prova`]] },
};
