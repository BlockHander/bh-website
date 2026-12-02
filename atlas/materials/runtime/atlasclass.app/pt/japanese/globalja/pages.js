// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the conversation, the audio scripts) is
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
const kr = w => M.READ[w] ? rb(w, M.READ[w]) : w;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contextos globais", sub: "o mundo natural, a história e como as comunidades se encontram",
    body: `
      <p class="lede">Unit 6 asks how global phenomena reach families and communities, what individuals can do about them, and how complex issues can be addressed.</p>
      <p>The figure pins Japan’s natural World Heritage sites in the order UNESCO inscribed them, from the far north to the subtropical south:</p>
      <table class="data">${M.SITES.map(s => row([`${s.year}`, ja(rb(s.ja, s.read)), s.name, s.what])).join('')}</table>
      <p>Unit 6 is the course’s last unit and draws on every interpretive objective, from details to inference; for speaking and writing it adds citing sources and the three cultural objectives: describing, comparing and reflecting on significance. Its contexts: global communication, the natural world, history, policy and planning, and transportation.</p>
      <p>Its free-response tasks are the Project Presentation and the Project Q&A, where a cultural comparison is part of the score.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 66, dist: 90 }, lit: 's2', look: {}, scene: 'map',
    fig: "Patrimônio Mundial natural no Japão",
  },
  {
    kicker: '6.1 · cultural products, practices, perspectives', title: "もったいない", sub: "o pesar pelo desperdício e o que ele leva as pessoas a fazer",
    body: `
      <p class="lede">As questões globais chegam a uma comunidade pelos seus próprios valores. A conversa do Japão sobre desperdício gira em torno de uma só palavra.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>O <b>produto</b> (azul) é o ${ja(rb('風呂敷', 'ふろしき'))}: um quadrado de tecido embrulha um presente, uma marmita ou duas garrafas e se dobra para ser usado de novo. A <b>prática</b> é embrulhar e carregar em tecido, e os seus parentes modernos: levar a própria sacola, carregar uma garrafa de água. Por baixo dos dois (vermelho) está a <b>perspectiva</b> nomeada por ${ja('もったいない')}: é uma pena desperdiçar algo que ainda tem uso.</p>
      <p>Numa apresentação, vale a pena explicar a palavra, não apenas nomeá-la: ${ja('「もったいない」という言葉には、物を大切にする気持ちが表れています。')} (A palavra mostra um sentimento de tratar as coisas com cuidado.) Essa frase liga a prática à perspectiva, que é o que a linha de compreensão cultural pontua.</p>
    `,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Reutilizar apoiado em もったいない",
  },
  {
    kicker: '6.2 · audio and chart', title: "Áudio e gráfico", sub: "o que as pessoas fazem pelo meio ambiente",
    body: `
      <p class="lede">Identify data points, patterns and trends, and connect them with what the audio adds.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} adults (more than one answer allowed, so the bars add to more than 100%):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "Ouça o relato", 'report')}
      <p>The report turns the bars into words: ${M.SURVEY.rows[0][2]}% is ${ja('八割を超えました')} (over eight in ten), ${M.SURVEY.rows[1][2]}% is ${ja('約八割')}, and ${M.SURVEY.rows[4][2]}% is ${ja('四人に一人ほど')} (about one in four). It also gives the cause the chart can’t: the bag row (red) grew after plastic shopping bags began to cost money in ${M.BAG}, a national policy since July 1 of that year.</p>
      <p>A trend question asks what changed and why: ${ja('〜てから、大きく増えました')} (has risen sharply since …).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "A barra que a reportagem explica",
  },
  {
    kicker: '6.3 · point of view', title: "Uma conversa", sub: "dois amigos, dois pontos de vista",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. A Conversation set asks what each speaker thinks and how they feel.</p>
      <p>Two high-school friends, written for Atlas. Ken’s lines are red in the figure, Mai’s blue:</p>
      ${say(M.TALK.map(t => [t.who ? 'B' : 'A', t.ja]), "Ouça a conversa")}
      ${passage(M.TALK.map(t => `${M.SPEAKERS[t.who].ja}：${t.ja}`))}
      <ul>${M.SPEAKERS.map(s => `<li><b>${s.en}</b>: ${s.view}.</li>`).join('')}</ul>
      <p>Attitude lives in small words: ${ja('えっ、本当？')} is surprise; ${ja('ちょっと心配だな')}, gentle worry (${ja('ちょっと')} softens it); ${ja('確かに')} (that’s true) concedes a point before ${ja('でも')} turns back to his own view. The plain forms and ${ja('〜んだ')}, ${ja('〜よ')}, ${ja('〜な')} tell you they are friends.</p>`,
    cam: { target: [ST.talk, 1, -1], az: 0, el: 52, dist: 24 }, lit: 'lines', look: {}, scene: 'talk',
    fig: "Dois pontos de vista, linha a linha",
  },
  {
    kicker: '6.4 · organizing structures', title: "Como um artigo é construído", sub: "problema, causa, esforços, a opinião de quem escreve",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles on global issues follow one shape.</p>
      <p>An article written for Atlas. ${ja(M.ARTICLE.title)}</p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(p => row([p.name, (p.lines.length > 1 ? `sentences ${p.lines.map(l => l + 1).join(', ')}` : `sentence ${p.lines[0] + 1}`)])).join('')}</table>
      <p>The figure lights the parts in order. The signals are worth knowing: ${ja('〜と言われている')} (it is said that) reports a cause from others; ${ja('しかし')} turns from what has been done to what the writer thinks; ${ja('〜だろう')} (probably) marks the writer’s own judgment.</p>
      <p>The question that follows is often ‘How is the article organized?’ or ‘What is the purpose of the last sentence?’ Here: it presents a problem, explains its cause, describes efforts, then argues they are not enough without individual action.</p>`,
    cam: { target: [ST.article, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "As partes do artigo, em ordem",
  },
  {
    kicker: '6.5 · citing sources', title: "Segundo…", sub: "〜によると、〜そうです",
    body: `
      <p class="lede">Reference and cite sources appropriately. In Japanese one pattern does it, and it frames the whole sentence.</p>
      <p>Put the source first with ${ja('によると')} (according to) and end the claim with ${ja('そうです')} (I hear, it is reported), after the plain form. In the figure the source (blue) and the claim change; the frame (red) stays:</p>
      <table class="data">${M.CITE.map(c => row([ja(`${c.src}によると、${c.claim.join('')}そうです。`), `Segundo ${c.en}, ${c.cen}.`])).join('')}</table>
      <ul>
        <li>This ${ja('そうです')} (hearsay) follows the plain form: ${ja('降るそうです')}. Don’t confuse it with ${ja('降りそうです')} (it looks like rain), which follows the stem.</li>
        <li>For a source you are presenting from: ${ja('資料2によると')}, ${ja('この調査では')}, ${ja('〜の記事に書いてあったように')}.</li>
      </ul>
      <p>On the Project Presentation, citing your sources is part of task execution; the CED’s project asks you to draw on the source packet. One ${ja('によると')} per factor is a good habit.</p>`,
    cam: { target: [ST.cite, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'cite', look: {}, scene: 'cite',
    fig: "Uma fonte, uma afirmação, um enquadramento",
  },
  {
    kicker: '6.6 · register', title: "Três distâncias", sub: "simples, polido, honorífico",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb.</p>
      <p>The figure asks one question (“Are you going?”) at three distances; the gap between the two people (red) is the register:</p>
      <table class="data">${M.LEVELS.map(l => row([l.name, ja(l.ja), l.to])).join('')}</table>
      <p>${ja('です・ます')} is the safe default for the exam: the Project Presentation, the Project Q&A and a reply to a teacher or a stranger all take it. Plain forms are for friends and family (and for writing in an article’s neutral style). Keigo appears when you speak to or about someone you must show respect to: a host family’s guest, a customer, an interviewer.</p>
      <p>The rubric’s language-control row on the Email Response names register outright: a reply that shifts between plain and polite loses a point there.</p>`,
    cam: { target: [ST.reg, 1.4, 0], az: 0, el: 22, dist: 32 }, lit: 'register', look: {}, scene: 'reg',
    fig: "A mesma pergunta a três distâncias",
  },
  {
    kicker: '6.7 · honorific and humble verbs', title: "Sonkeigo e kenjōgo", sub: "verbos especiais para eles e para você",
    body: `
      <p class="lede">O keigo tem duas metades. ${ja(rb('尊敬語', 'そんけいご'))} (honorífico) é para as ações da pessoa que você respeita; ${ja(rb('謙譲語', 'けんじょうご'))} (humilde) é para as suas próprias ações em relação a ela.</p>
      <table class="data"><tr><th></th><th>simples</th><th>honorífico</th><th>humilde</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.v), ja(kr(k.son)), ja(kr(k.ken))])).join('')}</table>
      <p>O quadro acende um verbo de cada vez, o honorífico em vermelho e o humilde em azul. A maioria dos verbos sem forma especial segue dois padrões: honorífico ${ja('お＋stem＋になる')} (${ja('お待ちになる')}, esperar), humilde ${ja('お＋stem＋する')} (${ja('お持ちする')}, eu levo para o senhor).</p>
      <ul>
        <li>${ja('先生は何を召し上がりますか。')} O que o senhor vai tomar, sensei? (a ação deles: honorífico)</li>
        <li>${ja('私はコーヒーをいただきます。')} Eu vou tomar café. (a minha ação: humilde)</li>
      </ul>
      <p>A prova não vai pedir que você produza muito keigo, mas a leitura dele é testada: avisos, cartas de organizações e textos promocionais o usam, e ${ja('いらっしゃる')} ou ${ja('申す')} podem esconder um verbo conhecido.</p>
    `,
    cam: { target: [ST.keigo, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'keigo', look: {}, scene: 'keigo',
    fig: "Seis verbos, de três modos",
  },
  {
    kicker: '6.8 · raising and lowering', title: "Para cima e para baixo", sub: "de quem é a ação?",
    body: `
      <p class="lede">A escolha entre honorífico e humilde depende de uma pergunta: de quem é a ação?</p>
      <p>Na figura, o pedestal do professor sobe numa frase honorífica e depois o seu afunda numa frase humilde. Dos dois jeitos a distância entre vocês aumenta, e essa distância é o respeito:</p>
      <table class="data">${M.UPDOWN.map(u => row([ja(u.ja), u.en, u.form])).join('')}</table>
      <ul>
        <li>Nunca use verbos honoríficos para si mesmo: ${ja('私がいらっしゃいます')} é um erro clássico.</li>
        <li>A sua própria família conta como “você” quando fala com pessoas de fora (a linha uchi/soto do Capítulo 1): ${ja('父が申しておりました')}, disse o meu pai.</li>
        <li>Num e-mail comercial ou no aviso de uma loja, as formas humildes estão por toda parte: ${ja('お待ちしております')} (aguardamos a sua visita), ${ja('ご案内いたします')} (nós o guiaremos).</li>
      </ul>
    `,
    cam: { target: [ST.updown, 1.6, 0], az: 0, el: 16, dist: 18 }, lit: 'updown', look: {}, scene: 'updown',
    fig: "Elevar o outro, ou rebaixar a si mesmo",
  },
  {
    kicker: '6.9 · comparison', title: "Comparando", sub: "より, のほうが, 一番",
    body: `
      <p class="lede">As comparações carregam a maior parte da discussão cultural e global: o que é maior, mais antigo, melhor, mais comum.</p>
      <p>A figura ergue em escala as três montanhas mais altas do Japão:</p>
      <table class="data">${M.PEAKS.map(p => row([ja(rb(p.ja, p.read)), p.en, `${p.m.toLocaleString('en-US')} m`])).join('')}</table>
      <ul>
        <li>Duas coisas: ${ja('富士山は北岳より高いです。')} O Monte Fuji é mais alto do que o Kitadake. (${ja('より')} = do que, depois da coisa com a qual se compara.)</li>
        <li>Perguntar: ${ja('北岳と奥穂高岳と、どちらのほうが高いですか。')} — ${ja('北岳のほうが、少し高いです。')} (por ${M.PEAKS[1].m - M.PEAKS[2].m} m)</li>
        <li>Três ou mais: ${ja('日本の山の中で、富士山が一番高いです。')} Entre as montanhas do Japão, o Fuji é a mais alta (vermelho).</li>
        <li>O mesmo: ${ja('〜と同じぐらい')} (quase tão … quanto); não tão: ${ja('〜ほど…ない')} (${ja('奥穂高岳は富士山ほど高くない')}).</li>
      </ul>
      <p>Estas são as ferramentas de uma comparação cultural (próxima página) e da pergunta de comparação das Perguntas e Respostas.</p>
    `,
    cam: { target: [ST.compare, 2.8, 0], az: -8, el: 16, dist: 34 }, lit: 'peaks', look: {}, scene: 'compare',
    fig: "Mais alto, e o mais alto",
  },
  {
    kicker: '6.10 · cultural comparison', title: "Comparar comunidades", sub: "a escola no Japão e nos EUA",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The figure ties four points of school life across two columns.</p>
      <table class="data"><tr><th></th><th>Japan</th><th>US</th></tr>${M.COMPARE.map(c => row([c.topic, ja(c.jp), c.us])).join('')}</table>
      <p>A good comparison does three things: names the point, says how it is similar or different, and explains why. ${ja('日本の学校では、生徒が自分で教室を掃除します。アメリカでは、たいてい学校の職員が掃除します。日本では、自分たちが使う場所は自分たちできれいにするという考え方があるからだと思います。')}</p>
      <p>The words that build it: ${ja('〜では')} (in …), ${ja('一方')} (on the other hand), ${ja('〜と違って')} (unlike …), ${ja('〜と同じように')} (like …), ${ja('どちらも')} (both). A similarity counts as much as a difference: ${ja('どちらの国でも、放課後の部活動が人気です')}.</p>`,
    cam: { target: [ST.columns, 2, 0], az: 0, el: 22, dist: 40 }, lit: 'compare', look: {}, scene: 'columns',
    fig: "Duas escolas, ligadas ponto a ponto",
  },
  {
    kicker: '6.11 · organizing an opinion', title: "Uma opinião com forma", sub: "posição, motivo, exemplo, conclusão",
    body: `
      <p class="lede">Apply an appropriate organizational structure. For an opinion, four parts in a fixed order do the job in speech and in writing.</p>
      <table class="data">${M.OPINION.map(o => row([ja(o.key), ja(o.ja), o.en])).join('')}</table>
      <p>The figure slides out each part in turn. ${ja('〜と思います')} states the position politely; ${ja('なぜなら〜からです')} gives the reason (or a simple ${ja('〜ので')}); ${ja('たとえば')} brings the example the rubrics ask for; ${ja('だから')} or ${ja('このように')} closes.</p>
      ${one(M.OPINION.map(o => o.ja).join(''), "Ouça: a opinião inteira")}
      <p>On the Project Q&A, 40 seconds holds exactly this: one sentence each, and you have answered fully.</p>`,
    cam: { target: [ST.opinion, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'opinion', look: {}, scene: 'opinion',
    fig: "Quatro partes, em ordem",
  },
  {
    kicker: '6.12 · reflecting on significance', title: "O que significou", sub: "quatro momentos do Japão e do mundo",
    body: `
      <p class="lede">Reflect on the significance of cultural products, practices and perspectives. Not what happened, but what it meant to the people it happened to.</p>
      <table class="data">${M.EVENTS.map(e => row([`${e.year}`, ja(rb(e.ja, e.read)), e.en])).join('')}</table>
      <p>The figure raises the dates on a strip. A reflection takes one and says why it mattered: ${ja('一九六四年の東京オリンピックは、戦争の後の日本が世界に戻ったことを示す大会だったと言われています。新幹線もこの年に開業しました。')} (The 1964 Tokyo Olympics are said to have shown Japan’s return to the world after the war; the Shinkansen opened the same year.)</p>
      <p>Reflection language: ${ja('〜にとって大切な意味があった')} (had important meaning for …), ${ja('〜をきっかけに')} (with … as the turning point), ${ja('今でも〜')} (even now …). Hedge a judgment that isn’t yours: ${ja('〜と言われています')}.</p>`,
    cam: { target: [ST.history, 1.4, 0], az: 0, el: 28, dist: 40 }, lit: 'e2', look: {}, scene: 'history',
    fig: "Quatro datas, e o que significaram",
  },
  {
    kicker: '6.13 · the Project Q&A', title: "A pergunta de comparação", sub: "quatro perguntas, uma delas de comparação",
    body: `
      <p class="lede">Nas Perguntas e Respostas do Projeto, a linha de compreensão cultural pede ‘uma comparação cultural ou uma reflexão sobre a relação entre perspectivas culturais e produtos/práticas culturais em pelo menos uma resposta’. Planeje-se para isso.</p>
      <p>Um conjunto de prática sobre uma apresentação a respeito do meio ambiente, com cada pergunta ouvida ${M.QA.plays} vezes e ${M.QA.seconds} segundos para responder (${M.QA.weight}% da prova, ${M.QA.points} pontos):</p>
      ${say(M.QA.intro, "Ouça: a introdução", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pergunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>A pergunta 3 pede a comparação de forma explícita; a pergunta 4 convida à reflexão. Uma comparação de 40 segundos: ${ja('私の町でもごみを分別しますが、日本ほど細かくありません。日本では「もったいない」という考え方があるので、リサイクルを大切にしていると思います。')}</p>
      <ul>
        <li>Nomeie as duas comunidades, dê uma semelhança ou uma diferença e explique-a com uma perspectiva.</li>
        <li>Mantenha ${ja('です・ます')}; o interlocutor o usa.</li>
        <li>Se perder o fio, recomece com a estrutura: ${ja('私の意見は〜です。なぜなら〜')}.</li>
      </ul>
    `,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Perguntas atravessando a lacuna",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "O Japão, de Shiretoko, no norte, a Iriomote, no sul.", facts: () => [["sítios naturais do Patrimônio Mundial", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `O ${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `Uma pesquisa com ${M.SURVEY.n.toLocaleString('en-US')} adultos (hipotética): o que fazem pelo meio ambiente. Era permitida mais de uma resposta.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: `A linha que a reportagem explica: sacolas próprias, em alta desde que as sacolas de compras passaram a ser cobradas em ${M.BAG}.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "A fonte em áudio: um repórter e uma consumidora, escritos para o Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  pair: { text: "Ken e Mai, dois amigos: próximos, então fala simples.", facts: () => M.SPEAKERS.map(s => [s.en, s.view]) },
  lines: { text: "A conversa, linha a linha: as de Ken em vermelho, as de Mai em azul.", facts: s => { const k = M.turn(s, 'talk', M.TALK.length).k; return [[`line ${k + 1}`, M.TALK[k].ja]]; } },
  article: { text: "Um artigo escrito para o Atlas: um problema, a sua causa, os esforços até agora e a opinião de quem escreve.", facts: s => { const u = M.articleU(M.U(s, 'article')); return [['lit', M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).map(p => p.name).join(', ') || "ainda nada"]]; } },
  cite: { text: "Citar: a fonte com によると, a afirmação na forma simples e depois そうです.", facts: s => { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return [['source', c.src], ['claim', c.claim.join('')]]; } },
  register: { text: "Registro como distância: quanto mais distantes, mais formal o verbo.", facts: s => { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return [[l.name, l.ja], ['to', l.to]]; } },
  keigo: { text: "Os verbos honoríficos elevam a ação da outra pessoa; os humildes rebaixam a sua própria.", facts: s => { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return [[k.v, `${k.son} · ${k.ken}`]]; } },
  updown: { text: "De quem é a ação? Deles: honorífico, elevando-os. Sua: humilde, rebaixando você.", facts: s => { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return [['now', d.form]]; } },
  peaks: { text: "As três montanhas mais altas do Japão, desenhadas em escala.", facts: () => M.PEAKS.map(p => [p.en, `${p.m.toLocaleString('en-US')} m`]) },
  compare: { text: "A escola no Japão (esquerda) e nos EUA (direita), ligadas ponto a ponto.", facts: () => M.COMPARE.map(c => [c.topic, c.same ? 'similar' : 'different']) },
  opinion: { text: "Uma opinião em quatro partes: posição, motivo, exemplo, conclusão.", facts: s => { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return [[o.key, o.en]]; } },
  years: { text: "O Japão e o mundo, de 1840 a 2030.", facts: () => M.EVENTS.map(e => [`${e.year}`, e.ja]) },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.year}: ${e.en}.`, facts: () => [["em japonês", e.ja]] }])),
  people: { text: "O interlocutor (gravado) e você. Cada pergunta é ouvida duas vezes; você responde em 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "As quatro perguntas, nunca vistas antes. A pergunta 3 pede uma comparação.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.en[k]]]; } },
};
