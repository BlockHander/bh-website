// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the ad, the emails, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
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
    kicker: "Capítulo 5", title: "Vida contemporânea", sub: "escola, trabalho, comida, lazer, viagem",
    body: `
      <p class="lede">Unit 5 asks how traditions shape contemporary life, and what shapes a person’s choices: school, work, food, health, media, sports, travel.</p>
      <p>The figure runs one weekday of a Japanese high-school student (a hypothetical but common pattern): ${M.BLOCKS.map(b => `${ja(rb(b.ja, b.read))} (${b.en}) ${M.hm(b.t0)}–${M.hm(b.t1)}`).join(', ')}. Club activities (${ja('部活')}, red) are where many students spend their afternoons, often six days a week.</p>
      <p>Unit 5’s interpretive objectives are the hardest in the course: synthesize meaning to draw logical conclusions, and infer implied meaning through context. Its task types: Audio Report, Conversation, Article, Article and Chart, Promotional Material. Its written tasks are the two on the exam’s writing part: the <b>Story Narration</b> and the <b>Email Response</b>. And it asks for all three cultural objectives, describing, comparing and reflecting.</p>`,
    cam: { target: [ST.day + 1, 0.6, 0], az: -48, el: 28, dist: 30 }, lit: 'b1', look: {}, scene: 'day',
    fig: "Um dia útil",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "Merenda escolar", sub: "os alunos servem e depois limpam",
    body: `
      <p class="lede">At most Japanese elementary and junior-high schools, lunch is part of the school day, and students run it.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The <b>product</b> (blue) is the tray: ${ja(rb('給食', 'きゅうしょく'))}, one menu for everyone, eaten in the classroom with the teacher. The <b>practice</b>: students on ${ja(rb('給食当番', 'きゅうしょくとうばん'))}, in white coats and caps, serve their classmates; everyone says ${ja('いただきます')} together; afterwards the class cleans its own room (${ja(rb('掃除', 'そうじ'))}).</p>
      <p>The <b>perspective</b> (red): school teaches how to live in a group, taking turns and taking responsibility, as well as subjects. Reflect on the significance of a practice like this: not just that students clean, but what a school that has them clean believes.</p>`,
    cam: { target: [ST.ppp, 1, -0.6], az: -20, el: 32, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Almoço apoiado numa perspectiva",
  },
  {
    kicker: '5.2 · inferring implied meaning', title: "Quanta certeza tem quem fala?", sub: "かもしれない, そうだ, でしょう, はずだ",
    body: `
      <p class="lede">Infer implied meaning through context. Japanese speakers rarely state things flatly; the sentence ending tells you how sure they are.</p>
      <table class="data">${M.SURE.map(w => row([ja(w.ja), w.en, ja(w.eg)])).join('')}</table>
      <p>The figure orders them from less sure to more sure (the heights show the order, not a measure). Now a conversation between two club members (written for Atlas):</p>
      ${say(M.CONVO, "Ouça a conversa")}
      <p>What can you infer? Yuto has had a cough since yesterday (${ja('ずっとせきが出ていて')}), so he missed practice. His friend thinks he <i>might</i> miss tomorrow’s game (${ja('無理かもしれない')}). He will play anyway, and his reason, ${ja('キャプテンだし、みんなに迷惑をかけたくないから')}, says what he values: not letting the team down. A question asking “What does Yuto’s answer suggest about him?” wants that inference, which no single line states.</p>
      <p>Also listen for the trailing ${ja('…')}: a sentence left unfinished (${ja('熱はないんだけど')}, I don’t have a fever, but…) asks the listener to fill in the rest.</p>`,
    cam: { target: [ST.sure, 1.2, 0], az: 0, el: 22, dist: 24 }, lit: 'sure', look: {}, scene: 'sure',
    fig: "Do talvez ao deve",
  },
  {
    kicker: '5.3 · drawing conclusions', title: "Artigo e gráfico", sub: "clubes escolares, em números e em palavras",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. An Article and Chart set asks what follows from the two together.</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${passage(M.ARTICLE)}
      <p>The article puts the chart into words: ${ja('約八割')} (about eight in ten) is the two club rows together, ${M.IN}%; ${ja('半分を超えた')} is sports clubs at ${M.SURVEY.rows[0][2]}%; ${ja('五人に一人ほど')} is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. Then it adds what the chart can’t: why some students have no club (part-time jobs, cram school) and that more clubs now rest two days a week.</p>
      <p>A conclusion question might ask which statement both sources support (most students belong to a club) or what the article suggests about club life (it is changing to allow more rest). A choice that is true of the chart but contradicted by the article, or the other way round, is the usual trap.</p>`,
    cam: { target: [ST.chart - 3, 1.6, 0], az: -10, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Os alunos sem clube",
  },
  {
    kicker: '5.4 · giving and receiving', title: "Deu, deu para mim, recebeu", sub: "あげる, くれる, もらう",
    body: `
      <p class="lede">O japonês tem três verbos para uma mesma troca, e qual você usa depende da direção em relação a você.</p>
      <table class="data">${M.GIVE.map(g => row([ja(g.v), ja(g.s), g.en, g.rule])).join('')}</table>
      <p>Na figura, o livro passa entre mim (azul) e um amigo, e a seta (vermelha) mostra o sentido. ${ja('あげる')} se afasta de mim; ${ja('くれる')} vai em minha direção; ${ja('もらう')} descreve o mesmo presente que chega a mim com quem recebe como sujeito e quem dá marcado por ${ja('に')} ou ${ja('から')}.</p>
      <ul>
        <li>“Meu grupo” conta como eu: ${ja('友だちが妹にケーキをくれました')} (meu amigo deu um bolo para minha irmã).</li>
        <li>Com a forma em te, descrevem favores: ${ja('母が駅まで送ってくれました')}, minha mãe gentilmente me levou de carro até a estação. É assim que o japonês expressa gratidão sem dizer obrigado, e a Narração de História valoriza isso.</li>
      </ul>`,
    cam: { target: [ST.give, 1.4, 0.4], az: 0, el: 26, dist: 22 }, lit: 'dir', look: {}, scene: 'give',
    fig: "Para que lado vai o presente",
  },
  {
    kicker: '5.5 · the te-iru form', title: "Em andamento, ou ainda verdadeiro", sub: "dois significados de 〜ている",
    body: `
      <p class="lede">A forma em te + ${ja('いる')} tem dois significados, e o verbo decide qual.</p>
      <table class="data">${M.TEIRU.map(t => row([ja(t.s), t.en, t.kind])).join('')}</table>
      <p>Na linha do tempo, o trecho vermelho é o que ${ja('〜ている')} descreve. Com um verbo de ação (${ja('見る')}, ${ja('食べる')}, ${ja('勉強する')}), é a ação em curso durante o agora. Com um verbo de mudança (${ja('結婚する')}, ${ja('住む')}, ${ja('知る')}, ${ja('来る')}), é o estado que a mudança deixou: o marco azul é o momento em que aconteceu, e o trecho vermelho vai dali até agora.</p>
      <ul>
        <li>${ja('東京に住んでいます')}: Moro em Tóquio (me mudei para lá e ainda moro).</li>
        <li>${ja('田中さんを知っていますか')}: Você conhece o Tanaka? (Não ${ja('知りますか')}.)</li>
        <li>Também para hábitos: ${ja('毎朝ジョギングをしています')}, corro toda manhã.</li>
      </ul>`,
    cam: { target: [ST.teiru, 0.8, 0.4], az: 0, el: 30, dist: 24 }, lit: 'span', look: {}, scene: 'teiru',
    fig: "Uma ação e um estado",
  },
  {
    kicker: '5.6 · culturally relevant expressions', title: "Frases ao longo do dia", sub: "expressões fixas e as suas respostas",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Some phrases go with fixed moments of the day, and a student who uses them sounds like someone who has lived there.</p>
      <table class="data"><tr><th>phrase</th><th>when</th><th>the reply</th></tr>${M.PHRASES.map(p => row([ja(p.ja), p.en, p.reply ? ja(p.reply) : '—'])).join('')}</table>
      <p>The figure lights them along a day. None translates well: ${ja('いただきます')} is literally “I humbly receive,” a thanks to everyone (and everything) that made the meal. ${ja('おつかれさまでした')} acknowledges shared effort, said to teammates after practice or colleagues after work.</p>
      <p>In a Story Narration they are the culturally relevant expressions the language-control row looks for: ${ja('「いってきます！」と言って、家を出ました。')}</p>
      ${one('ただいま。今日は部活で疲れたけど、楽しかったよ。', "Ouça: voltando para casa")}`,
    cam: { target: [ST.phrases, 0.8, 0.4], az: 0, el: 32, dist: 26 }, lit: 'phrases', look: {}, scene: 'phrases',
    fig: "Frases fixas ao longo de um dia",
  },
  {
    kicker: '5.7 · cultural comparison', title: "Comparando a vida escolar", sub: "linha por linha, com a perspectiva embaixo",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <table class="data"><tr><th>Japan</th><th></th><th>many US schools</th></tr>${M.COMPARE.map(c => row([ja(c.a), c.ae, c.b])).join('')}</table>
      <p>The figure ties each row across (red to blue). A comparison earns the point when it goes past the list to a reason: ${ja('日本では生徒が掃除をしますが、アメリカでは清掃員がします。日本の学校は、自分たちの場所を自分たちで大切にすることを教えているのだと思います。')}</p>
      <p>Useful frames: ${ja('〜では…が、〜では…')} (in A …, but in B …), ${ja('〜と同じように')} (just as), ${ja('〜と違って')} (unlike), ${ja('一方')} (on the other hand). Avoid judging one side better; the rubric asks for understanding, not a verdict.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: 0, el: 16, dist: 34 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Japão e muitas escolas dos EUA, linha por linha",
  },
  {
    kicker: '5.8 · aizuchi', title: "Ouvir em voz alta", sub: "as respostas curtas que mantêm a conversa",
    body: `
      <p class="lede">Em japonês, quem ouve também fala: respostas curtas chamadas ${ja(rb('相づち', 'あいづち'))} mostram que você está acompanhando.</p>
      <table class="data">${M.AIZUCHI.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>A figura as envia, uma a uma, de quem ouve de volta para quem fala. O silêncio numa ligação pode soar como se a linha tivesse caído; um ${ja('なるほど')} ou um ${ja('そうですね')} bem colocado faz parte da boa educação, não é uma interrupção.</p>
      <p>Na prova, ${ja('そうですね')} também é a forma natural de começar uma resposta enquanto você pensa, e preenche o primeiro segundo de uma resposta do Projeto de Perguntas e Respostas muito melhor que o silêncio ou um “hum”: ${ja('そうですね…。私がこのテーマを選んだのは、…')}</p>`,
    cam: { target: [ST.aizuchi, 1.6, 0], az: -6, el: 20, dist: 22 }, lit: 'aizuchi', look: {}, scene: 'aizuchi',
    fig: "As respostas de quem ouve",
  },
  {
    kicker: '5.9 · promotional material', title: "Um anúncio", sub: "viagem: o que oferece, e em que condições",
    body: `
      <p class="lede">Promotional Material on the reading part is an ad, a brochure or a web page; the questions ask what it offers, to whom, and under what conditions.</p>
      <p>An ad for an inn in the mountains (written for Atlas; hypothetical):</p>
      ${passage(M.AD)}
      <p>The price line (red): ${ja('平日のご宿泊は、一泊二食付きで一万二千円')}, weekdays ${M.AD_PRICE.toLocaleString('en-US')} yen a night with two meals. The condition (blue): the free shuttle needs a reservation, ${ja('要予約')}. And the last line rules out pets in the inn’s politest way, ${ja('ご遠慮ください')} (literally “please refrain”).</p>
      <p>Drawing conclusions: the price is for weekdays, so a question about a Saturday stay can’t be answered from the ad; someone with a dog should look elsewhere. Ads reward reading every condition.</p>
      <p>Note the honorific language of service: ${ja('ご覧いただけます')}, ${ja('お客様')}, ${ja('ご宿泊')}. Chapter 6 takes it apart.</p>`,
    cam: { target: [ST.promo, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'promo',
    fig: "O preço e a condição",
  },
  {
    kicker: '5.10 · the Story Narration', title: "A Narração de História", sub: "quatro imagens, uma história completa",
    body: `
      <p class="lede">A primeira tarefa de escrita: quatro imagens e uma história completa que as acompanha. Vale ${M.WRITE.weight}% da prova (${M.STORY.points} pontos).</p>
      <p>O enunciado do CED: ‘Use as quatro imagens para narrar uma história completa que siga a ordem das imagens.’ Um modelo, uma frase por imagem, cada uma aberta por um conectivo (vermelho na figura):</p>
      <table class="data">${M.STORY.panels.map((p, i) => row([`${i + 1}`, p.en, ja(p.ja)])).join('')}</table>
      <p>As linhas do critério: ${M.STORY.rows.map(([r, n]) => `${r} (${n})`).join(', ')}. Para alcançar o topo de cada uma:</p>
      <ul>
        <li><b>Narrativa:</b> as quatro imagens, mais detalhes e diálogos que as imagens não mostram: ${ja('「あっ、遅刻だ！」')}.</li>
        <li><b>Organização:</b> um começo, um meio e um fim, unidos por uma variedade de recursos: ${ja('ある朝、それから、すると、ところが、最後に')}.</li>
        <li><b>Domínio da língua:</b> passado do início ao fim, com a forma em te, ${ja('〜ながら')}, ${ja('〜てしまう')} (arrependimento) e ${ja('〜てくれる')} (um favor).</li>
      </ul>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 38 }, lit: 'connectors', look: {}, scene: 'story',
    fig: "Quatro imagens, quatro conectivos",
  },
  {
    kicker: '5.11 · the Email Response', title: "A Resposta por E-mail", sub: "duas perguntas, duas respostas, no registro certo",
    body: `
      <p class="lede">The second writing task: an email from a friend or someone in the community that asks for two things; you reply to both. It is ${M.WRITE.weight}% of the exam (${M.WRITE.points} points).</p>
      <p>An email written for Atlas. ${ja(`差出人：${M.MAIL.from}　件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>The two requests are sentences ${M.MAIL.asks.map(i => i + 1).join(' and ')}: what high-school students in your country do on weekends, and which you prefer, weekends or weekdays, and why. The reply in four parts, slid out in the figure:</p>
      <table class="data">${M.REPLY.map(r => row([ja(r.ja), r.en, ja(r.eg)])).join('')}</table>
      <p>Register is scored in the language-control row: the writer uses ${ja('です・ます')}, so you do too, all the way through. Answering only one question caps message development at 2 of 3.</p>`,
    cam: { target: [ST.email, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'reply', look: {}, scene: 'email',
    fig: "Saudação, duas respostas, despedida",
  },
  {
    kicker: "Prova · a parte de escrita", title: "Trinta minutos para as duas", sub: "divida o tempo entre a história e o e-mail",
    body: `
      <p class="lede">The two writing tasks share one block of ${M.WRITE.minutes} minutes, and you type both in Japanese.</p>
      <p>The figure splits it evenly, about ${M.WRITE.story} minutes for the story (blue) and ${M.WRITE.email} for the email (red); both are worth ${M.WRITE.points} points. In each:</p>
      <ul>
        <li>Two minutes planning: for the story, a connector and a detail per picture; for the email, which sentences ask the two questions.</li>
        <li>Ten minutes writing; three minutes rereading for particles, verb endings, and the kanji-kana conversion your keyboard chose (${ja('はし')}: ${ja('橋')} or ${ja('箸')}?).</li>
      </ul>
      <p>Typing Japanese means typing the reading in roman letters and converting: <i>kyou</i> → ${ja('今日')}. If a conversion goes wrong, kana is always acceptable; a wrong kanji is a spelling error.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'em', look: {}, scene: 'write',
    fig: "A história, depois o e-mail",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  day: { text: "Um dia útil de um aluno do ensino médio (hipotético): escola, clube, cursinho.", facts: s => [['now', M.hm(M.dayU(M.U(s, 'day')))]] },
  ...Object.fromEntries(M.BLOCKS.map((b, i) => [`b${i}`, { text: `${b.ja} (${b.read}): ${b.en}.`, facts: () => [['from', M.hm(b.t0)], ['to', M.hm(b.t1)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `O ${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  sure: { text: "Terminações que dizem o quanto quem fala tem certeza, de menos a mais certo.", facts: s => { const w = M.SURE[M.turn(s, 'sure', M.SURE.length).k]; return [[w.ja, w.en]]; } },
  chart: { text: `Uma pesquisa com ${M.SURVEY.n.toLocaleString('en-US')} alunos (hipotética): participação em clubes escolares.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "A linha de que trata a terceira frase do artigo: cerca de um aluno em cada cinco não participa de nenhum clube.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["em um clube", `${M.IN}%`]] },
  article: { text: "O artigo, escrito para o Atlas: cinco frases sobre a mesma pesquisa.", facts: () => [['sentences', `${M.ARTICLE.length}`]] },
  pair: { text: "Eu (azul) e um amigo.", facts: s => { const g = M.GIVE[M.turn(s, 'give', M.GIVE.length).k]; return [[g.v, g.en]]; } },
  book: { text: "O objeto dado.", facts: () => [['verbs', "あげる · くれる · もらう"]] },
  dir: { text: "A direção do presente: se afasta de mim é あげる; vem em minha direção é くれる (ou もらう, comigo como sujeito).", facts: s => [['rule', M.GIVE[M.turn(s, 'give', M.GIVE.length).k].rule]] },
  teiru: { text: "Uma linha do tempo do passado ao futuro, com o agora no meio.", facts: s => [['now', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].s]] },
  span: { text: "O que 〜ている descreve: uma ação em curso agora, ou um estado que dura até agora.", facts: s => [['kind', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].kind]] },
  event: { text: "A mudança que iniciou o estado: ele se casou e continua casado.", facts: () => [['verb', '結婚する']] },
  phrases: { text: "Frases fixas em momentos fixos de um dia.", facts: s => { const p = M.PHRASES[M.turn(s, 'phrases', M.PHRASES.length).k]; return [[p.ja, p.en]]; } },
  compare: { text: "A vida escolar comparada: Japão à esquerda, muitas escolas dos EUA à direita.", facts: () => M.COMPARE.map(c => [c.ae, c.b]) },
  talk: { text: "Alguém que fala e alguém que ouve.", facts: () => [['aizuchi', `${M.AIZUCHI.length} comuns`]] },
  aizuchi: { text: "Aizuchi: as respostas curtas de quem ouve.", facts: s => { const a = M.AIZUCHI[M.turn(s, 'aizuchi', M.AIZUCHI.length).k]; return [[a[0], a[1]]]; } },
  ad: { text: "Um anúncio de uma pousada, escrito para o Atlas: material promocional.", facts: () => [["preço em dias úteis", `${M.AD_PRICE.toLocaleString('en-US')} ienes, duas refeições`], ['shuttle', "grátis, com reserva"]] },
  panels: { text: "Quatro imagens: atrasada, correndo, o trem parte, uma carona do pai.", facts: () => M.STORY.panels.map((p, i) => [`${i + 1}`, p.en]) },
  connectors: { text: "Os conectivos que abrem cada parte da história.", facts: () => M.STORY.panels.map((p, i) => [`picture ${i + 1}`, p.c]) },
  reply: { text: "A resposta em quatro partes: uma saudação, uma resposta a cada pergunta, um encerramento.", facts: s => { const k = M.emailU(M.U(s, 'email')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.REPLY[k].en]]; } },
  clock: { text: "A parte de escrita: trinta minutos para as duas tarefas.", facts: s => [['minute', M.writeU(M.U(s, 'write')).toFixed(1)]] },
  st: { text: "A Narração de História: cerca de quinze minutos.", facts: () => [['points', `${M.STORY.points}`]] },
  em: { text: "A Resposta por E-mail: cerca de quinze minutos.", facts: () => [['points', `${M.WRITE.points}`]] },
};
