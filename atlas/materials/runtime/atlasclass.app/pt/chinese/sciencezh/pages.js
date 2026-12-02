// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the ad, the emails, the scripts) is written
// for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/pt/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Ciência e tecnologia", sub: "como as invenções mudam palavras, hábitos e vidas",
    body: `
      <p class="lede">Unit 4 asks what drives discovery, how technology connects people, and what it does to a society: ${zh('科学或科技的进步对社会有什么影响？')} (What is the societal impact of scientific or technological advancements?)</p>
      <p>Chinese schoolbooks open the subject with ${zh('四大发明', "si4 da4 fa1ming2")}, the four great inventions, lit one at a time in the figure: ${M.FOUR.map(f => `${zh(f.zh, f.py)} (${f.en})`).join(', ')}. They are taught as a source of pride and as a lesson in how ideas travel: each spread from China to the rest of the world.</p>
      <p>The unit’s skills are about the words technology brings and the sources that report on it:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues. New technology makes new words, and Chinese builds them from parts you already know.</li>
        <li>Connect information within or across sources: an article and its chart, a report and its interview.</li>
        <li>In writing, register, examples and advice, and cohesive devices, all of which the <b>Email Response</b> scores.</li>
      </ul>
      <p>The task types: Audio Report, Conversation, Article, Article and Chart, and Promotional Material.</p>`,
    cam: { target: [ST.four, 1, 0], az: 0, el: 36, dist: 40 }, lit: 'f0', look: {}, scene: 'four',
    fig: "As quatro grandes invenções",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "Pagar com um escaneamento", sub: "um produto, uma prática e o valor por baixo deles",
    body: `
      <p class="lede">Describe cultural products, practices and perspectives. Technology is culture too: what people adopt, and how fast, says what they value.</p>
      <p>In Chinese cities a market stall, a taxi or a noodle shop shows a printed card with a ${zh(M.PPP[0].zh, M.PPP[0].py)}, a QR code: the <b>product</b> (blue). The <b>practice</b> is ${zh(M.PPP[1].zh, M.PPP[1].py)}: the customer scans it with a phone and pays, for almost anything, often without carrying cash at all. Under both is a <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>Be careful how you state a perspective. ‘Chinese people love technology’ is a generalization the rubric does not reward; ‘paying by phone spread quickly because it was faster and easier than cash, so people now expect convenience’ links the practice to a value with a reason.</p>
      <p>Useful words: ${zh('付钱', "fu4 qian2")} (pay), ${zh('现金', 'xian4jin1')} (cash), ${zh('方便', 'fang1bian4')} (convenient), ${zh('普遍', 'pu3bian4')} (widespread), ${zh('习惯', 'xi2guan4')} (habit; be used to).</p>`,
    cam: { target: [ST.qr, 1.4, 0], az: -20, el: 38, dist: 36 }, lit: 'perspective', look: {}, scene: 'qr',
    fig: "Uma prática apoiada numa perspectiva",
  },
  {
    kicker: '4.2 · words from their parts', title: "Palavras formadas de partes", sub: "cérebro elétrico, máquina de mão",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Chinese the first cue is inside the word: most words are two characters, and each character keeps a meaning.</p>
      <p>In the figure two parts (blue) slide together into a word (red):</p>
      <table class="data">${M.WORDS.map(w => row(zh(w.word), pinyin(w.py), w.parts.map(([z, en]) => `${zh(z)} ${en}`).join(' + '), w.en)).join('')}</table>
      <p>So an unknown word on the exam is rarely unknown all the way through. ${zh('网')} (net) appears in ${zh('网站', 'wang3zhan4')} (website), ${zh('网友', 'wang3you3')} (online friend), ${zh('上网', "shang4 wang3")} (go online); ${zh('机')} (machine) in ${zh('飞机', 'fei1ji1')} (airplane, ‘flying machine’), ${zh('机器人', 'ji1qi4ren2')} (robot, ‘machine person’).</p>
      <p>Long names shrink to two characters, as ${zh('高速铁路')} becomes ${zh('高铁')}: ${zh('北京大学')} is ${zh('北大')}. When you meet a two-character word you don’t know, ask what each part means, then check the guess against the sentence around it.</p>`,
    cam: { target: [ST.words, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'word', look: {}, scene: 'words',
    fig: "Duas partes formam uma palavra",
  },
  {
    kicker: '4.3 · words in context', title: "Uma palavra no contexto", sub: "as frases ao redor a explicam",
    body: `
      <p class="lede">A segunda pista está fora da palavra. Uma pergunta como ‘O que 网购达人 provavelmente significa?’ se responde pelas frases anteriores.</p>
      <p>Leia este artigo, escrito para o Atlas (as pessoas são hipotéticas):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>A figura acende a palavra nova (vermelho) na última frase: ${zh(M.ARTICLE.target)}. As linhas antes dela (azul) são a pista: a vovó Liu aprendeu a comprar mantimentos pela internet e agora ensina os vizinhos. As partes concordam: ${zh('网购')} (compras on-line) + ${zh('达人')} (um especialista, um mestre). Então: ${M.ARTICLE.guess}.</p>
      <p>Três tipos de pista para procurar:</p>
      <ul>
        <li><b>Explicação</b>: a frase seguinte diz o que significa (${zh('就是')}, ${zh('也就是说')}: isto é).</li>
        <li><b>Contraste</b>: ${zh('以前……现在……')} ou ${zh('可是')} indica que a palavra é o oposto de algo que você conhece.</li>
        <li><b>Exemplo</b>: ${zh('比如')} (por exemplo) lista casos dela.</li>
      </ul>
      <p>As aspas em volta de ${zh('“网购达人”')} também são uma pista: os escritores chineses põem entre aspas um termo novo ou brincalhão.</p>
    `,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'context',
    fig: "A palavra e as linhas que a explicam",
  },
  {
    kicker: '4.4 · connecting sources', title: "Artigo e gráfico", sub: "qual linha sustenta qual afirmação",
    body: `
      <p class="lede">Connect information within or across sources. In an Article and Chart set, at least one question asks which statement the chart supports, or what one source adds to the other.</p>
      <p>The chart (a hypothetical survey of ${M.LINK.n} adults in one city):</p>
      <table class="data">${M.LINK.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('')}</table>
      <p>The article makes three claims. In the figure each claim (right) is tied in red to the row that supports it (left):</p>
      <ul>${M.LINK.claims.map(([z, en, r]) => `<li>${zh(z)}: ${en}. Sustentado por ${zh(M.LINK.rows[r][0])}, ${M.LINK.rows[r][2]}%.</li>`).join('')}</ul>
      <p>Two traps. A claim can be true and still have no row behind it (the article’s reasons, quotations and predictions are not in a chart). And watch the size words: ${zh('大部分', 'da4bu4fen5')} (most) needs more than half; ${zh('还不太普遍')} (not yet common) fits ${M.LINK.rows[2][2]}%, not ${M.LINK.rows[1][2]}%. Learn the comparisons the article uses: ${zh('A比B多得多')} (A is far more than B).</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 22, dist: 36 }, lit: 'link', look: {}, scene: 'link',
    fig: "Cada afirmação ligada à sua linha",
  },
  {
    kicker: '4.5 · audio report', title: "Um relato em áudio", sub: "um trem novo e os dois lados da mudança",
    body: `
      <p class="lede">Audio Report is a listening task type: a news-style report, often with a voice from someone it affects. Connecting what the reporter says with what the speaker adds is connecting sources again.</p>
      ${say(M.REPORT, "Ouça o relato", 'report')}
      <p>The report (written for Atlas) is about a small city and the high-speed train, ${zh('高铁')}. The figure lays out the trip on a time strip: ${M.TRIP.before} hours by bus before (blue), ${M.TRIP.after} hour by train now (red).</p>
      <ul>
        <li>The reporter gives the facts: ${zh(`以前要坐${['零', '一', '两', '三', '四', '五'][M.TRIP.before]}个小时的汽车`)}, now ${zh('只要一个小时')}.</li>
        <li>The commuter gives the effect on one life: ${zh('现在每个周五晚上坐高铁回家')}.</li>
        <li>The last line turns: ${zh('不过')} (however) introduces a downside, a shopkeeper whose business is worse. The word ${zh('反而', "fan3'er2")} (on the contrary) signals the unexpected result.</li>
      </ul>
      <p>Questions on reports like this ask for the main idea, a detail, the speaker’s attitude, and what the last part adds. Listen for the turn words: ${zh('不过')}, ${zh('但是')}, ${zh('反而')}, ${zh('另外')}.</p>`,
    cam: { target: [ST.report - 2, 0.8, 0.4], az: 0, el: 40, dist: 34 }, lit: 'train', look: {}, scene: 'report',
    fig: "Cinco horas, depois uma",
  },
  {
    kicker: '4.6 · conversation', title: "Uma conversa", sub: "duas vozes e no que elas concordam",
    body: `
      <p class="lede">A Conversa é um dos cinco tipos de tarefa de escuta: duas pessoas conversando, muitas vezes estudantes. Você precisa acompanhar quem diz o quê.</p>
      ${say(M.TALK, "Ouça a conversa")}
      <p>Dois colegas (escrito para o Atlas) falam sobre um aplicativo de IA que faz lição de casa. A figura acende cada falante em sequência, e a fala sendo dita (vermelho).</p>
      <ul>
        <li>A experiência de Xiaomei: ${zh('它写得很快，可是有好几个地方是错的')}: rápido, mas errado em vários pontos.</li>
        <li>O que ela faz em vez disso: ${zh('我只是用它帮我检查语法，作文还是自己写的')}: só para conferir a gramática; ela escreve as próprias redações.</li>
        <li>O veredito do outro aluno: ${zh('既能学习，又不会被老师批评')}: ela pode aprender e não será criticada. ${zh('既……又……')} (tanto … quanto …) junta duas vantagens.</li>
      </ul>
      <p>As perguntas de Conversa muitas vezes terminam com como alguém se sente ou o que fará a seguir. Aqui a atitude é de aprovação, mostrada por ${zh('这个办法不错')} (assim é bom).</p>
    `,
    cam: { target: [ST.talk, 1.2, 1.2], az: -10, el: 30, dist: 22 }, lit: 'turns', look: {}, scene: 'talk',
    fig: "Vez por vez",
  },
  {
    kicker: '4.7 · promotional material', title: "Para quem é o anúncio?", sub: "o leitor nem sempre é o usuário",
    body: `
      <p class="lede">Promotional Material asks for the audience and the purpose. In this ad, written for Atlas, the person who reads it and the person who uses the product are not the same.</p>
      ${passage(M.AD.lines)}
      <p>Line ${M.AD.audience + 1} (red) speaks to ${zh('您')}: ${zh(M.AD.lines[M.AD.audience])} (Your parents are getting older and you are not with them: can you be at ease?). The reader is the <b>buyer</b>, ${M.AD.buyer}; the watch is for the <b>user</b> (blue), ${M.AD.user}. The details prove it: ${zh('字大、声音大，老人一学就会')} (big characters, loud sound, older people learn it at once).</p>
      <p>Then the offer: a Spring Festival price of ${M.AD.price} yuan and ${zh('送给父母最好的礼物')}, the best gift for your parents. The ad sells on a perspective: grown children should look after their parents, even from far away.</p>
      <p>Note ${zh('一……就……')}: as soon as … (then) …: ${zh('一学就会')}, learn it and you can do it.</p>`,
    cam: { target: [ST.ad + 1.4, 1.8, 0.4], az: -8, el: 14, dist: 32 }, lit: 'people', look: {}, scene: 'ad',
    fig: "O comprador e o usuário",
  },
  {
    kicker: '4.8 · cohesive devices', title: "Conectores que vêm em pares", sub: "um em cada oração",
    body: `
      <p class="lede">Use a variety of cohesive devices. Both writing rubrics give a point for ‘a variety of cohesive devices’, and Chinese connectors often come in pairs, one in each clause.</p>
      <p>In the figure the two connectors (red) drop into place around the clauses (blue):</p>
      <table class="data">${M.GLUE.map(g => row(zh(g.s.join('，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('虽然')} needs its ${zh('但是')} (or ${zh('可是')}); English drops the ‘but’, Chinese keeps it.</li>
        <li>${zh('如果')} pairs with ${zh('就')}, which goes after the subject of the second clause: ${zh('如果明天下雨，我们就不去了')}.</li>
        <li>For the order of an email or a story: ${zh('首先', 'shou3xian1')} (first), ${zh('另外', 'ling4wai4')} (besides), ${zh('然后', 'ran2hou4')} (then), ${zh('总之', 'zong3zhi1')} (in short).</li>
      </ul>
      <p>The rubric counts variety. An email that joins every sentence with ${zh('然后')} has a cohesive device; one that uses ${zh('虽然……但是')}, ${zh('不但……而且')} and ${zh('另外')} has a variety.</p>`,
    cam: { target: [ST.glue, 0.8, 0.6], az: 0, el: 42, dist: 36 }, lit: 'glue', look: {}, scene: 'glue',
    fig: "Dois conectores, duas orações",
  },
  {
    kicker: '4.9 · advice and idioms', title: "Conselhos e algumas expressões fixas", sub: "o que o e-mail pede, dito com naturalidade",
    body: `
      <p class="lede">Use examples to provide advice or information and to explain opinions. Many Email Response prompts ask for advice; the rubric rewards idiomatic and culturally relevant expressions.</p>
      <p>Ways to give advice, from friendly to careful:</p>
      <table class="data">${M.ADVICE.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>Advice earns its point with an example or a reason: ${zh('我建议你先试用一个星期，因为很多应用第一个星期是免费的。')} (I suggest you try it for a week first, because many apps are free the first week.)</p>
      <p>A few set phrases, shown character by character in the figure:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.lit, i.en)).join('')}</table>
      <p>Use them where they fit, not to decorate: ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and protects the environment: two gains from one action.) ${one('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')}</p>`,
    cam: { target: [ST.advice, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'idiom', look: {}, scene: 'advice',
    fig: "Uma expressão idiomática, caractere por caractere",
  },
  {
    kicker: '4.10 · register', title: "Escrever a um amigo, escrever ao diretor", sub: "o mesmo pedido a duas distâncias",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The Email Response is written to ‘a friend or member of the community’, and the rubric’s language-control row checks that the register fits.</p>
      <p>In the figure the distance is the register: close for a friend, far (red) for a principal.</p>
      <table class="data"><tr><th></th><th>to a friend</th><th>to a principal</th></tr>
        ${row('greeting', zh(M.REG.friend.to + M.REG.friend.hi), zh(M.REG.formal.to + M.REG.formal.hi))}
        ${row('asking', zh(M.REG.friend.ask), zh(M.REG.formal.ask))}
        ${row('closing', zh(M.REG.friend.bye), zh(M.REG.formal.bye))}</table>
      <ul>
        <li>${zh('您')} for the principal, ${zh('你')} for the friend, and keep it: switching between them in one email is a register slip.</li>
        <li>A title, not a name: ${zh('王校长')}, ${zh('李老师')}, ${zh('张阿姨')}. ${zh('尊敬的')} (respected) begins a formal letter.</li>
        <li>${zh('请问')} (may I ask) and ${zh('能否')} (whether it is possible) are the formal ways to ask; ${zh('能不能')} is the everyday one.</li>
        <li>${zh("此致　敬礼")} closes a formal letter (此致 on one line, 敬礼 on the next); ${zh('祝好')} or ${zh('祝你学习进步')} closes a friendly one.</li>
      </ul>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: 0, el: 28, dist: 26 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Perto para um amigo, longe para um diretor",
  },
  {
    kicker: "Prova · a Resposta por E-mail", title: "A Resposta por E-mail", sub: "dois pedidos, duas respostas, 8 pontos",
    body: `
      <p class="lede">Questão 4 da prova: leia um e-mail de um amigo ou de um membro da comunidade e digite uma resposta que atenda <b>aos dois</b> pedidos dele. Vale 7.5% da nota, ${M.EMAIL.points} pontos, e divide 30 minutos com a Narração de História.</p>
      <p>Um e-mail de prática (escrito para o Atlas):</p>
      ${both([`发件人：${M.EMAIL.from}`, `邮件主题：${M.EMAIL.subject}`])}
      ${passage(M.EMAIL.lines)}
      <p>Primeiro encontre os dois pedidos: ${zh('应该有哪些活动？')} (que atividades deve haver?) e ${zh('你愿意帮什么忙？')} (como você se dispõe a ajudar?). A figura distribui as quatro partes da resposta; as duas respostas estão em vermelho:</p>
      <ol>${M.EMAIL.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>As linhas de pontuação: ${M.EMAIL.rows.map(([r, n]) => `${r.toLowerCase()} ${n}`).join(', ')}. O desenvolvimento da mensagem só dá 3 se os dois pedidos forem atendidos com detalhes relevantes; um pedido bem atendido vale 2. A organização exige uma saudação e uma despedida. O controle da língua inclui o registro: este é um professor, então ${zh('赵老师，您好！')}.</p>
      <p>Planeje por dois minutos, escreva por cerca de vinte e use o resto para conferir caracteres escolhidos errado na lista do pinyin (${zh('在')} no lugar de ${zh('再')}, ${zh('的')} no lugar de ${zh('得')}).</p>
    `,
    cam: { target: [ST.email, 0.6, -0.4], az: -6, el: 50, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "Saudação, duas respostas, despedida",
  },
  {
    kicker: "Exame · resposta livre", title: "A seção de resposta livre", sub: "quatro tarefas, metade da nota",
    body: `
      <p class="lede">A Seção I tem quatro questões, 50% da nota, 40 a 45 minutos. A figura apresenta cada uma como uma barra da sua parte; as duas que você pode praticar com mais precisão aqui são as tarefas de escrita.</p>
      <table class="data"><tr><th>questão</th><th>parte</th><th>parte da nota</th><th>tempo</th></tr>${M.FRQ.map(f => row(f.q, f.part, `${f.share}%`, f.time)).join('')}</table>
      <ul>
        <li>A <b>Apresentação do Projeto</b> e o <b>Q&A do Projeto</b> vêm do seu projeto do curso: um tema divulgado em janeiro, pesquisado e esboçado na sua Referência Personalizada do Projeto, que você tem no dia da prova.</li>
        <li>A <b>Narração de História</b> conta a história de quatro imagens (ensinada no capítulo anterior); a <b>Resposta por E-mail</b> atende a dois pedidos (a página anterior).</li>
        <li>Você digita as tarefas de escrita, em caracteres simplificados ou tradicionais. Pratique digitar pinyin e escolher o caractere certo: o CED lembra os alunos de continuar ‘praticando a digitação e a identificação dos caracteres desejados’.</li>
      </ul>
    `,
    cam: { target: [ST.exam, 2, 0], az: -8, el: 18, dist: 30 }, lit: 'frq', look: {}, scene: 'exam',
    fig: "As quatro tarefas de resposta livre",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  ...Object.fromEntries(M.FOUR.map((f, i) => [`f${i}`, { text: `${f.en}: ${f.zh}, uma das quatro grandes invenções (四大发明) ensinadas nas escolas chinesas.`, facts: () => [['pinyin', pinyin(f.py)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `O ${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  word: { text: "Dois caracteres, cada um com seu significado, formam uma palavra.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.word, `${pinyin(w.py)}: ${w.en}`], ['parts', w.parts.map(p => `${p[0]} ${p[1]}`).join(' + ')]]; } },
  article: { text: "Um artigo escrito para o Atlas. A palavra nova está na última frase; as frases anteriores a explicam.", facts: () => [[M.ARTICLE.target, M.ARTICLE.guess]] },
  link: { text: `Um gráfico (uma pesquisa hipotética com ${M.LINK.n} adultos) e as afirmações de um artigo, cada uma ligada à linha que a sustenta.`, facts: () => M.LINK.rows.map(([z, en, v]) => [en, `${v}%`]) },
  trip: { text: "A viagem de uma cidade pequena até a capital da província, antes e depois do trem de alta velocidade (escrito para o Atlas).", facts: () => [["de ônibus", `${M.TRIP.before} h`], ["de trem", `${M.TRIP.after} h`]] },
  train: { text: "A mesma viagem de trem de alta velocidade.", facts: () => [['saved', `${M.TRIP.before - M.TRIP.after} h`]] },
  radio: { text: "A fonte de áudio: um repórter e um passageiro, escrito para o Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  speakers: { text: "Dois colegas numa conversa escrita para o Atlas. Quem fala fica aceso.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['speaking', M.TALK[k][0] === 'A' ? "a colega" : "Xiaomei"]]; } },
  turns: { text: "As falas da conversa, em ordem; a que está sendo dita está em vermelho.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  ad: { text: "Um anúncio escrito para o Atlas: um relógio inteligente para pais idosos, dirigido aos filhos adultos.", facts: () => [['price', `${M.AD.price} yuan`]] },
  people: { text: "O comprador lê o anúncio; o usuário usa o relógio.", facts: () => [['buyer', M.AD.buyer], ['user', M.AD.user]] },
  glue: { text: "Conectores em pares: um em cada oração.", facts: s => { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  idiom: { text: "Uma expressão fixa, aprendida inteira.", facts: s => { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return [[i.zh, `${pinyin(i.py)}: ${i.en}`]]; } },
  register: { text: "O registro como distância: perto de um amigo, longe de um diretor.", facts: () => [['friend', `${M.REG.friend.hi} … ${M.REG.friend.bye}`], ['principal', `${M.REG.formal.hi} … ${M.REG.formal.bye}`]] },
  email: { text: "As quatro partes de uma Resposta por E-mail: saudação, as duas respostas, despedida.", facts: () => M.EMAIL.rows.map(([r, n]) => [r, `${n} points`]) },
  frq: { text: "Seção I, resposta livre: duas tarefas de fala do projeto do curso e duas tarefas de escrita.", facts: () => M.FRQ.map(f => [f.q, `${f.share}%`]) },
};
