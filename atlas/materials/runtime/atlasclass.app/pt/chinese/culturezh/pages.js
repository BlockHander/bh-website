// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the ad, the column, the scripts) is written for Atlas,
// set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it
// alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording
// (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/pt/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const T = t => `<span lang="zh-Hant">${t}</span>`;
const H = t => `<span lang="zh-Hans">${t}</span>`;   // simplified alone, where the page sets the traditional beside it itself

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Língua e cultura", sub: "uma língua, duas escritas e a cultura dentro das palavras",
    body: `
      <p class="lede">Unit 2 asks how a language and the culture that speaks it shape each other, and how both change.</p>
      <p>The CED’s essential questions:</p>
      <ul>${M.ESSENTIAL.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure starts with the most visible change of all. Mainland China simplified hundreds of characters in the 1950s and 1960s, and Malaysia’s Chinese schools and Singapore (too small for this map’s tiles) write the simplified forms (red): ${H('汉字')}. Taiwan and Hong Kong (blue), and Macau, kept the traditional ones: ${T('漢字')}. It is one language either way, read aloud the same: hànzì, Chinese characters.</p>
      <p>The unit’s reading and listening practice four task types: Audio Report, Conversation, Article and Promotional Material, with two learning objectives, the <b>audience</b> a text is for and its <b>point of view, tone or attitude</b>. Its writing builds toward the Email Response and the Story Narration: register, idioms, organization and the written conventions of Chinese, its characters and punctuation.</p>
      <p>Characters come first, because they are the convention every written answer is read in.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 64, dist: 72 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Onde cada escrita é usada",
  },
  {
    kicker: '2.1 · how characters are built', title: "Dois significados formam um terceiro", sub: "ideogramas compostos",
    body: `
      <p class="lede">Use standard conventions of written language. In Chinese the first convention is the character itself, and characters are built from parts.</p>
      <p>A few characters put two meanings side by side to make a third. In the figure, two part tiles (red) slide together and the whole character (blue) rises:</p>
      <table class="data">${M.IDEO.map(c => row(zh(c.parts.join(' + ')), c.glosses.join(' + '), `= ${zh(c.ch)}`, pinyin(c.py), c.en)).join('')}</table>
      <p>A woman with a child is good; the sun and the moon together are bright; a person leaning on a tree is resting. These are the explanations the characters have been taught with for centuries, and they make good memory hooks, though they are not how most characters work (the next page).</p>
      <p>Parts change shape to fit: 人 (person) becomes ${zh('亻')} on the left of a character, 水 (water) becomes ${zh('氵')}, 心 (heart) becomes ${zh('忄')}. Knowing these left-hand forms lets you see the parts in a character you have never met.</p>`,
    cam: { target: [ST.build, 0.6, 0.6], az: 0, el: 48, dist: 18 }, lit: 'whole', look: {}, scene: 'build',
    fig: "Duas partes, um caractere",
  },
  {
    kicker: '2.2 · meaning and sound', title: "Uma parte de significado e uma parte de som", sub: "compostos semântico-fonéticos",
    body: `
      <p class="lede">A maioria dos caracteres (mais de 80%, segundo as estimativas usuais) junta uma parte que sugere o significado, o radical, a uma parte que sugere o som.</p>
      <ul>${M.PHONO.map(c => `<li>${zh(c.ch)} ${pinyin(c.py)} (${c.en}) = ${H(c.rad)} (${c.radEn}) + ${H(c.snd)} (${pinyin(c.sndPy)}).</li>`).join('')}</ul>
      <p>Em ${zh('妈')} a parte fonética ainda soa quase igual (mǎ, mā). Em ${zh('河')} ela se afastou (kě, hé): a dica é antiga, e os sons mudaram nos séculos desde então.</p>
      <p>A figura alinha quatro caracteres que compartilham uma parte fonética, ${zh('青')} ${pinyin(M.QING.py)} (azul), e acende cada radical (vermelho) em sequência:</p>
      <table class="data">${M.QING.rows.map(r => row(`${H(r.rad)} + ${H('青')}`, r.radEn, `= ${zh(r.ch)}`, pinyin(r.py), r.en)).join('')}</table>
      <p>Os quatro se leem qing, em tons diferentes, e o radical diz o campo: água para claro, sol para ensolarado, fala para convidar, coração para sentimento. Os dicionários são ordenados por radicais (o Dicionário Kangxi de 1716 usava ${M.COMMON.radicals}). Uma lista de 1988 dos caracteres de uso comum nomeia ${M.COMMON.common.toLocaleString('en-US')} comuns e ${M.COMMON.less.toLocaleString('en-US')} menos comuns.</p>
      <p>No exame você digita, então escolhe os caracteres em vez de desenhá-los, mas as partes são o que permite distinguir ${zh('请')} de ${zh('情')} na lista em que você escolhe.</p>
    `,
    cam: { target: [ST.sound + 0.6, 0.6, 0], az: 0, el: 56, dist: 34 }, lit: 'q2', look: {}, scene: 'sound',
    fig: "Uma parte fonética, quatro radicais",
  },
  {
    kicker: '2.3 · simplified and traditional', title: "Simplificados e tradicionais", sub: "mude uma parte uma vez, e todos os caracteres com ela mudam",
    body: `
      <p class="lede">A simplificação não redesenhou os caracteres um a um. Boa parte dela simplificou um componente, e todo caractere construído com esse componente mudou junto.</p>
      <p>Na figura, cada componente tradicional (azul) fica ao lado da forma simplificada em que se transformou (vermelho):</p>
      <table class="data">${M.SIMP.map(r => row(`${T(r.trad)} → ${H(r.simp)}`, r.en, r.eg.map(e => `${T(e[0])} → ${H(e[1])} ${pinyin(e[2])}, ${e[3]}`).join('<br>'))).join('')}</table>
      <p>Assim, quando você conhece ${T('言')} → ${H('讠')}, consegue ler ${T('說話')} como ${H('说话')} e ${T('請')} como ${H('请')}. Muitos caracteres comuns não mudaram: ${zh('人')}, ${zh('大')}, ${zh('中')}, ${zh('好')}, ${zh('家')}.</p>
      <p>O que o exame pede:</p>
      <ul>
        <li>Todo texto de leitura e roteiro de áudio é dado nas duas formas; leia a que você aprendeu.</li>
        <li>Escreva em qualquer uma, mas fique numa só: uma resposta que mistura ${H('说')} e ${T('話')} parece descuido com as convenções escritas.</li>
        <li>Neste livro, abra a forma tradicional sob qualquer leitura para comparar.</li>
      </ul>
    `,
    cam: { target: [ST.simp + 1.4, 0.6, 0], az: 0, el: 56, dist: 28 }, lit: 's0', look: {}, scene: 'simp',
    fig: "Um componente, antes e depois",
  },
  {
    kicker: '2.4 · intended audience', title: "Para quem é?", sub: "material promocional e seu público",
    body: `
      <p class="lede">Determine the intended audience. Promotional Material (an ad, a flyer, a web page that invites or sells) usually says who it wants, if you read the small lines.</p>
      <p>This ad was written for Atlas (the camp is hypothetical):</p>
      ${passage(M.AD.lines)}
      <p>The audience lines are lit red: line 2, ${zh('你是在海外长大的华裔青少年吗？')} (Are you a teenager of Chinese descent who grew up abroad?), and line 4: students aged ${M.AD.ages[0]} to ${M.AD.ages[1]} who speak a little Chinese. ${zh('寻根', 'xun2gen1')}, ‘seeking roots’, in the title says the same thing in two characters.</p>
      <p>Audience questions on the exam read like this: ‘For whom is the advertisement intended?’ The wrong choices are people the ad mentions without addressing (the parents whose hometown it is) or people near the audience (any student of Chinese; adult travellers). Read the details as a reader would act on them: ${M.AD.fee.toLocaleString('en-US')} yuan, airfare not included, sign up by May 1.</p>
      <p>A cultural reference to explain, as the CED asks: ${zh('粽子', 'zong4zi5')} are sticky-rice parcels wrapped in leaves, made for the Dragon Boat Festival, ${zh('端午节')}. ${zh('欲报从速')} is a set phrase of ads: if you want to sign up, hurry.</p>`,
    cam: { target: [ST.read - 5, 2.6, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'read',
    fig: "As linhas que nomeiam o leitor",
  },
  {
    kicker: '2.5 · point of view and tone', title: "O que o autor pensa?", sub: "um artigo: um ponto de vista exposto, outro como resposta",
    body: `
      <p class="lede">Determine the point of view, perspective, tone or attitude. Opinion pieces often state someone else’s view first, then turn.</p>
      <p>This column was written for Atlas:</p>
      ${passage(M.COLUMN.lines, M.COLUMN.title)}
      <p>Sentence ${M.COLUMN.other[0] + 1} (blue) is the parents’ worry: that online language makes children’s essays careless. Sentence ${M.COLUMN.own[0] + 1}, ${zh('我却不这么看')} (but I don’t see it that way), is the turn, and everything after it (red) is the writer’s own view: language is alive, and online words can make Chinese livelier, as long as students know which words suit which occasion.</p>
      <p>Words that signal the turn: ${zh('却', 'que4')}, ${zh('但是', 'dan4shi4')}, ${zh('不过', 'bu2guo4')}, ${zh('其实', 'qi2shi2')} (actually). Words that set the tone: ${zh('担心')} (worried), ${zh('支持')} (support), ${zh('反对')} (oppose), ${zh('怀疑')} (doubtful), ${zh('乐观')} (optimistic).</p>
      <p>On the exam the question is in English (‘What is the writer’s attitude toward online language?’) and the choices are words like supportive, critical, worried, indifferent. The key is the writer’s view, not a view the writer reports.</p>`,
    cam: { target: [ST.read + 5, 2.6, 0], az: 6, el: 8, dist: 20 }, lit: 'column', look: {}, scene: 'read',
    fig: "A virada e a visão que vem depois",
  },
  {
    kicker: '2.6 · conversation', title: "Uma conversa", sub: "escutar a atitude: os dísticos e o 福 de cabeça para baixo",
    body: `
      <p class="lede">Conversa é um tipo de tarefa de compreensão oral: duas pessoas conversam, e as perguntas querem saber sobre o quê, o que cada uma diz e como se sentem.</p>
      <p>Ouça dois alunos uma semana antes do Festival da Primavera (escrito para o Atlas):</p>
      ${say(M.TALK, "Ouça a conversa")}
      <p>A figura mostra do que eles falam. ${zh('春联', 'chun1lian2')} são dísticos: duas linhas simétricas de bons votos escritas em papel vermelho e coladas de cada lado da porta, com uma faixa, ${zh('横批', 'heng2pi1')}, acima. Depois o caractere solto ${zh('福', 'fu2')} (boa fortuna), colado de cabeça para baixo, por um trocadilho que a menina explica: ${zh('倒', 'dao4')} (de cabeça para baixo) soa como ${zh('到', 'dao4')} (chegar), então ‘福 está de cabeça para baixo’ soa como ‘a boa fortuna chegou’.</p>
      <p>A atitude está nas palavrinhas: Mark é modesto quanto à sua caligrafia (${zh('写得不好看')}), aliviado e ansioso (${zh('太好了！')}) e feliz por aprender (${zh('原来是这样！')}: então é por isso!). O conselho do CED para conversas: antes de ouvir, saiba o que cada pergunta pede, para captar o detalhe quando ele passar.</p>
    `,
    cam: { target: [ST.door, 3.2, 0], az: -10, el: 10, dist: 22 }, lit: 'fu', look: {}, scene: 'door',
    fig: "Os dísticos e o 福 virado",
  },
  {
    kicker: '2.7 · audio report', title: "Um relato em áudio", sub: "digitar pinyin e esquecer como se escreve",
    body: `
      <p class="lede">Audio Report is the other listening task type of this unit: a news-style report, often with a voice or two besides the reporter.</p>
      <p>Listen (written for Atlas; the survey is hypothetical):</p>
      ${say(M.REPORT, "Ouça o relato", 'report')}
      <p>The figure shows how most people now write Chinese: they type the pinyin (blue), without tones, and pick the character from a list of everything with that sound. Typing ${M.INPUT.py} offers ${M.INPUT.cands.map(c => zh(c)).join(' ')}; to write ${zh(M.INPUT.word)} you pick ${zh(M.INPUT.cands[M.INPUT.want])} (red).</p>
      <p>The report’s topic is a side effect: ${zh('提笔忘字', "ti2 bi3 wang4 zi4")}, picking up a pen and forgetting a character. The question ‘What does 提笔忘字 most likely mean?’ is answered from the report’s own explanation (working out words from context), which follows it at once: ${zh('拿起笔来，却想不起一个常用字怎么写')}.</p>
      <p>Points of view: the student admits it happens to him; the teacher is not too worried (${zh('不必太担心')}). For the exam, the same skill: you type your Story Narration and Email Response this way, so read the candidate list with care, and reread for the right character with the right sound.</p>`,
    cam: { target: [ST.input, 0.6, 0], az: 0, el: 50, dist: 18 }, lit: 'cands', look: {}, scene: 'input',
    fig: "qing digitado, 请 escolhido",
  },
  {
    kicker: '2.8 · register', title: "Você e você", sub: "你, 您 e os títulos pelos quais as pessoas são chamadas",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. Chinese marks respect in the pronoun and, even more, in how you name someone.</p>
      <p>The figure sets a distance for each person you speak to: close for an equal, wide (red) for someone older or in authority:</p>
      <table class="data">${M.REG.map(r => row(r.to, zh(r.zh), r.formal ? "您: respeitoso" : "你: simples")).join('')}</table>
      <ul>
        <li>${zh('您', 'nin2')} is the respectful you: for teachers, a friend’s parents, older people, customers. ${zh('你', 'ni3')} is for friends, classmates and anyone younger.</li>
        <li>Address people by title, not by given name. A teacher is surname + ${zh('老师')}; a man you don’t know well, surname + ${zh('先生')}.</li>
        <li>Children call their parents’ friends ${zh('叔叔')} and ${zh('阿姨')}, as if family (Chapter 1).</li>
      </ul>
      <table class="data">${M.TITLES.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>On the Email Response, the writer sets the register: a reply to a principal takes ${zh('您')} and a formal closing; a reply to a friend takes ${zh('你')}. The rubric’s language-control row checks that you keep it the whole way through. ${one('王老师，您好！谢谢您的帮助。', "Ouça: para um professor")}</p>`,
    cam: { target: [ST.register, 1.6, 0], az: 0, el: 20, dist: 22 }, lit: 'register', look: {}, scene: 'register',
    fig: "A distância numa saudação",
  },
  {
    kicker: '2.9 · idioms', title: "Expressões de quatro caracteres", sub: "成语: uma história em quatro caracteres",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of ${zh('成语', 'cheng2yu3')}, set phrases, mostly of four characters, many from classical stories.</p>
      <p>The figure glosses each character in turn (red), then gives the meaning of the whole (blue). The whole is rarely the sum:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.gl.join(' · '), i.en)).join('')}</table>
      <ul>${M.IDIOMS.filter(i => i.src).map(i => `<li>${zh(i.zh)}: do ${i.src}.</li>`).join('')}</ul>
      <p>The rubrics for the Story Narration and the Email Response list ‘culturally relevant expressions’ under language control: one well-placed idiom shows range. Use one you are sure of, in the right place: ${zh('我们去中国的时候要入乡随俗。')} (When we go to China we should follow local customs.) ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and good for the environment: two gains in one.)</p>`,
    cam: { target: [ST.idiom, 0.4, 0.8], az: 0, el: 48, dist: 20 }, lit: 'idiom', look: {}, scene: 'idiom',
    fig: "Caractere por caractere, depois o todo",
  },
  {
    kicker: '2.10 · punctuation', title: "A pontuação chinesa", sub: "sinais de largura total, e dois que a página em inglês não tem",
    body: `
      <p class="lede">Punctuation counts among the written conventions. Chinese marks each take a full character’s space, and two have no English equal.</p>
      <p>${zh(M.PUNCT.tokens.join(''))} I like <i>Journey to the West</i>, <i>Dream of the Red Chamber</i> and <i>Water Margin</i> best. The figure raises its marks (red) one kind at a time:</p>
      <table class="data">${M.LIST.map(([m, z, en]) => row(zh(m), zh(z), en)).join('')}</table>
      <ul>
        <li>The <b>enumeration comma</b> ${zh('、')} separates items in a list; the ordinary comma ${zh('，')} separates clauses.</li>
        <li><b>Title marks</b> ${zh('《》')} go round the name of a book, film, song or newspaper, where English uses italics.</li>
        <li>The full stop is a small circle, ${zh('。')}, not a dot.</li>
      </ul>
      <p>When you type, the Chinese input method gives you these marks; switching to English mid-sentence gives you a narrow comma and a dot. Graders read a response with no punctuation, or with English marks throughout, as weaker control of written conventions.</p>`,
    cam: { target: [ST.punct, 0.4, 0.8], az: 0, el: 48, dist: 46 }, lit: 'punct', look: {}, scene: 'punct',
    fig: "Os sinais, um tipo por vez",
  },
  {
    kicker: '2.11 · the email', title: "As partes de um e-mail", sub: "saudação, abertura, corpo, fechamento, assinatura",
    body: `
      <p class="lede">The Email Response asks you to reply to an email from a friend or a member of the community. The parts of a Chinese email are fixed, and the rubric’s organization row looks for them: a top score includes ‘a greeting and closing’.</p>
      <p>The figure deals them out in order (red is the part being set):</p>
      <table class="data">${M.EMAIL.map(e => row(e.part, zh(e.zh), e.en)).join('')}</table>
      <p>Two registers, the same frame:</p>
      <ul>
        <li>To a teacher: ${zh('王老师：')} / ${zh('您好！')} … ${zh('此致')} on one line, ${zh('敬礼')} on the next, then ${zh("学生 马克")}. 此致敬礼 is the formal ‘respectfully yours’.</li>
        <li>To a friend: ${zh('小美：')} / ${zh('你好！')} … ${zh('祝好！')} or ${zh('祝你快乐！')}, then your name.</li>
      </ul>
      <p>Organization inside the body counts too: open by responding to the email (${zh('谢谢你的邮件')}, ${zh('收到你的邮件很高兴')}), answer each question in its own paragraph, and link them (${zh('另外')}, besides; ${zh('首先')}, first). Chapter 4 practises the whole task.</p>`,
    cam: { target: [ST.email, 0.6, 0], az: -10, el: 56, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "Um e-mail, parte por parte",
  },
  {
    kicker: "Exame · a seção de escrita", title: "As duas tarefas de escrita", sub: "Narração de História e Resposta de E-mail, 30 minutos",
    body: `
      <p class="lede">A Parte B da resposta livre dá ${M.WRITING.minutes} minutos para duas tarefas digitadas, cada uma valendo ${M.WRITING.story.weight}% do exame e pontuada em ${M.WRITING.story.points} pontos.</p>
      <table class="data"><tr><th>tarefa</th><th>o que você faz</th><th>linhas da rubrica</th></tr>
        ${row("Narração de história", "conte a história que quatro imagens mostram, na ordem delas, como um trabalho de aula", M.WRITING.story.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}
        ${row("Resposta por e-mail", "responda a um e-mail, atendendo aos dois pedidos", M.WRITING.email.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}</table>
      <p>O que as habilidades desta unidade acrescentam a cada linha:</p>
      <ul>
        <li><b>Controle da língua</b> (3 pontos): uma variedade de vocabulário e estruturas, ‘expressões culturalmente relevantes’ (uma expressão idiomática, uma expressão feita), caracteres corretos, pontuação chinesa e, no e-mail, um registro adequado a quem escreve.</li>
        <li><b>Organização</b> (2 pontos): o começo, o meio e o fim da história, ligados (${zh('先')}, ${zh('然后')}, ${zh('后来')}, ${zh('最后')}); a saudação e o fechamento do e-mail, com as respostas em ordem.</li>
        <li><b>Desenvolvimento</b> (3 pontos): todas as imagens usadas, com detalhes ou diálogo; os dois pedidos atendidos, com detalhes ou exemplos.</li>
      </ul>
      <p>Divida o tempo de modo mais ou menos igual e reserve dois minutos para reler à procura de caracteres errados escolhidos na lista de entrada.</p>
    `,
    cam: { target: [ST.write, 0.6, 0.4], az: -8, el: 46, dist: 34 }, lit: 'reply', look: {}, scene: 'write',
    fig: "Quatro imagens e um e-mail",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Leste e Sudeste da Ásia. A mesma língua é escrita em caracteres simplificados na China continental, em Singapura e na Malásia, e em tradicionais em Taiwan, Hong Kong e Macau.", facts: () => [['simplified', "China continental, Singapura, Malásia"], ['traditional', "Taiwan, Hong Kong, Macau"]] },
  ...Object.fromEntries(M.SCRIPTS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.zh}) escreve caracteres ${p.script}.`, facts: () => [['characters', p.script === 'simplified' ? '汉字' : '漢字']] }])),
  parts: { text: "As duas partes: cada uma um caractere, ou uma forma dele, com significado próprio.", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.parts.join(' + '), c.glosses.join(' + ')]]; } },
  whole: { text: "O caractere que os dois significados formam juntos.", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.ch, `${pinyin(c.py)}: ${c.en}`]]; } },
  ...Object.fromEntries(M.QING.rows.map((r, i) => [`q${i}`, { text: `${r.ch} = ${r.rad} (${r.radEn}) + 青: o radical dá o campo, 青 dá o som.`, facts: () => [['reading', pinyin(r.py)], ['meaning', r.en]] }])),
  ...Object.fromEntries(M.SIMP.map((r, i) => [`s${i}`, { text: `O componente ${r.trad} (${r.en}) foi simplificado para ${r.simp}, e todo caractere construído com ele mudou também.`, facts: () => r.eg.map(e => [`${e[0]} → ${e[1]}`, e[3]]) }])),
  ad: { text: "Um anúncio escrito para o Atlas: material promocional. Seu público é nomeado nas linhas 2 e 4.", facts: () => [['ages', `${M.AD.ages[0]}–${M.AD.ages[1]}`], ['fee', `${M.AD.fee.toLocaleString('en-US')} yuan`]] },
  column: { text: "Uma coluna de opinião escrita para o Atlas: primeiro outro ponto de vista (azul), depois a virada e o do próprio autor (vermelho).", facts: () => [["a virada", M.COLUMN.lines[M.COLUMN.own[0]]]] },
  door: { text: "Uma porta de entrada no Festival da Primavera.", facts: () => [["linhas da conversa", `${M.TALK.length}`]] },
  couplets: { text: "Dísticos do Festival da Primavera (春联): duas linhas simétricas de votos em papel vermelho de cada lado da porta, e uma faixa (横批) acima.", facts: () => [['pieces', '3']] },
  fu: { text: "福 (boa fortuna), colado de cabeça para baixo: 倒 (de cabeça para baixo) e 到 (chegar) são ambos dào, então 福倒了 soa como 福到了.", facts: s => [['now', M.doorU(M.U(s, 'door')).fu > 0.5 ? "de cabeça para baixo" : 'upright']] },
  typed: { text: "Pinyin digitado sem tons: o método de entrada oferece todos os caracteres com esse som.", facts: () => [['typed', M.INPUT.py]] },
  cands: { text: "Os candidatos para qing. Quem escreve escolhe pelo significado.", facts: () => [['wanted', `${M.INPUT.cands[M.INPUT.want]} in ${M.INPUT.word}`]] },
  register: { text: "Registro como distância: perto para 你, longe para 您.", facts: s => { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return [['to', r.to], ['greeting', r.zh]]; } },
  idiom: { text: "Uma expressão de quatro caracteres, explicada caractere por caractere; o significado do todo raramente é a soma.", facts: s => { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return [[i.zh, i.en]]; } },
  punct: { text: "Uma frase com seus sinais de largura total.", facts: s => { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return [[m[0], m[2]]]; } },
  email: { text: "As partes de um e-mail chinês, em ordem.", facts: s => { const g = M.emailU(M.U(s, 'email')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['part', k < 0 ? "nenhum ainda" : `${M.EMAIL[k].part}: ${M.EMAIL[k].zh}`]]; } },
  story: { text: "A Narração de História: quatro imagens, contadas como uma só história na ordem delas.", facts: () => [['points', `${M.WRITING.story.points}`], ['weight', `${M.WRITING.story.weight}%`]] },
  reply: { text: "A Resposta de E-mail: uma resposta que atende aos dois pedidos, num registro adequado a quem escreve.", facts: () => [['points', `${M.WRITING.email.points}`], ['weight', `${M.WRITING.email.weight}%`]] },
};
