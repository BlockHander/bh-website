// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the poem, the scripts) is set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; sources are in model.js's
// header. The CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/pt/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const R = M.VISITS.rows;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Arte e criatividade", sub: "o que uma comunidade faz, guarda e mostra",
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, and what a community’s art says about what it values.</p>
      <p>The CED frames the unit with four questions:</p>
      <ul>${M.QUESTIONS.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure pins four places on UNESCO’s World Heritage List for their art and architecture:</p>
      <table class="data">${M.SITES.map(s => row(zh(s.zh), pinyin(s.py), `${s.en}, ${s.where}: ${s.what}`, `${s.year}`)).join('')}</table>
      <p>Living arts are on UNESCO’s list of intangible heritage too: ${M.ICH.map(([z, en, y]) => `${zh(z)} (${en}, ${y})`).join(', ')}. The unit’s contexts run from these to fashion and design, literature, and the performing arts.</p>
      <p>The skills it practises: reading data and trends, seeing how a text or talk is built, and, for the Project Presentation, organizing a talk with cohesive devices, using culturally relevant expressions, and researching real examples.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 's0', look: {}, scene: 'map',
    fig: "Quatro lugares do patrimônio artístico",
  },
  {
    kicker: '3.1 · products, practices, perspectives', title: "O 福 de cabeça para baixo", sub: "uma porta de Ano-Novo, lida de três modos",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art in daily life is full of them.</p>
      <p>Before the Spring Festival, families decorate their doors and windows. The <b>products</b> (blue) are the decorations: a red paper diamond with ${zh('福', 'fu2')} (good fortune) brushed on it, and paper-cuts for the windows, ${zh('窗花', 'chuang1hua1')}. Chinese paper-cut was inscribed on UNESCO’s intangible heritage list in ${M.ICH[0][2]}.</p>
      <p>The <b>practice</b>: many families paste the ${zh('福')} <i>upside down</i>, as the figure turns it. Why? The <b>perspective</b> (red) is in a pun. Upside down is ${zh('倒', 'dao4')}; arrived is ${zh('到', 'dao4')}: the same sound. ${zh('福倒了', "fu2 dao4 le5")} (fortune is upside down) sounds like ${zh('福到了', "fu2 dao4 le5")} (fortune has arrived). The door is a wish that the new year brings good fortune to the household.</p>
      <p>On the Project Presentation this is the move that earns cultural understanding: not ‘they put 福 on the door’ (a description), but why it is upside down, and what that says the family hopes for.</p>`,
    cam: { target: [ST.ppp - 0.8, 2.4, 0], az: -14, el: 16, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "A sorte chega de cabeça para baixo",
  },
  {
    kicker: '3.2 · data points', title: "Lendo um gráfico", sub: "artigo e gráfico: o número que a pergunta pede",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: a text and a chart on one topic.</p>
      <p>The chart (a city museum, hypothetical): ${zh(M.VISITS.title)}. ${zh('万', 'wan4')} is ten thousand, and ${zh('人次', 'ren2ci4')} counts visits, not people (one person visiting twice is two).</p>
      <table class="data"><tr>${R.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${R.map(([, v]) => `<td>${v}</td>`).join('')}</tr></table>
      <p>The article beside it (written for Atlas):</p>
      ${passage(M.ARTICLE, '博物馆的新观众')}
      <p>The figure lights the two bars the article compares. ${R[M.LOW][0]} is the lowest, ${R[M.LOW][1]}; ${R[M.HIGH][0]} the highest, ${R[M.HIGH][1]}: ${zh('四倍', "si4 bei4")}, ${M.TIMES} times as many. Careful with ${zh('倍')}: ${zh('是……的四倍')} means four times as many; ${zh('增加了三倍')} usually means it grew by three times, to four times as many.</p>
      <p>Questions mix the sources: the chart gives the number, the article gives the reason (${zh('夜游博物馆')}: the museum opened in the evenings). And ${zh('一下子', 'yi2xia4zi5')}, all at once, is the article’s word for the jump in ${R[4][0]}.</p>`,
    cam: { target: [ST.bars, 2.6, 0], az: -10, el: 16, dist: 44 }, lit: 'low', look: {}, scene: 'bars',
    fig: "Menos visitantes, e quatro vezes mais",
  },
  {
    kicker: '3.3 · trends', title: "Descrever uma tendência", sub: "um relato em áudio com números",
    body: `
      <p class="lede">Relatos em áudio costumam trazer números, e as perguntas querem saber o que mudou e quanto. A figura traça a tendência (vermelho) que o relato descreve.</p>
      <p>Ouça o relato (escrito para o Atlas; os números são hipotéticos):</p>
      ${say(M.REPORT, "Ouça o relato", 'report')}
      <table class="data"><tr>${M.TREND.rows.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${M.TREND.rows.map(([, v]) => `<td>${v}%</td>`).join('')}</tr></table>
      <p>De ${M.TREND.rows[0][1]}% a ${M.TREND.rows.at(-1)[1]}%: ${zh('翻了一番', "fan1 le5 yi4 fan1")}, dobrou. A única queda (${zh('下降', 'xia4jiang4')}) é ${M.TREND.rows[2][0]}, e o relato dá a causa: as aulas foram suspensas (${zh('停课', 'ting2ke4')}).</p>
      <p>As palavras de mudança:</p>
      <table class="data">${M.WORDS.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>As porcentagens são ditas ‘de cem partes’: ${zh('百分之三十')} é 30%. O CED observa que os gráficos são difíceis no início do curso ‘porque os alunos não conhecem o vocabulário’: aprenda estas palavras antes dos números.</p>
    `,
    cam: { target: [ST.trend, 2.8, 0], az: 0, el: 6, dist: 28 }, lit: 'traced', look: {}, scene: 'trend',
    fig: "Dobrou, com uma queda",
  },
  {
    kicker: '3.4 · organizing structures', title: "Como uma fala é construída", sub: "uma apresentação: primeiro, segundo, por último, em suma",
    body: `
      <p class="lede">Identify organizing and/or rhetorical structures. Presentation is a listening task type: a talk, often by a student, and questions on how it is organized.</p>
      <p>Listen to a student’s talk on Peking opera masks, ${zh('京剧脸谱', "Jing1ju4 lian3pu3")} (written for Atlas):</p>
      ${say(M.TALK, "Ouça a apresentação", 'lecture')}
      <p>The figure deals out its five parts as the talk reaches each one:</p>
      <table class="data">${M.PARTS.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>The middle point is the masks themselves. The colours tell the audience who a character is:</p>
      <table class="data">${M.MASKS.map(([z, en, means, who]) => row(zh(z), en, means, zh(who))).join('')}</table>
      <p>Structure questions ask what the speaker does first, how the points are ordered, or what an example is for (${zh('比如', 'bi3ru2')}: for example, introduces evidence). The words that open each part are the map: listen for them, and use them yourself.</p>`,
    cam: { target: [ST.talk, 1, 0], az: -8, el: 46, dist: 30 }, lit: 'parts', look: {}, scene: 'talk',
    fig: "Cinco partes, em ordem",
  },
  {
    kicker: '3.5 · cohesive devices', title: "Ligar ideias", sub: "conectivos que vêm em pares",
    body: `
      <p class="lede">Use a variety of cohesive devices. The CED warns that students lean on ‘and, but, and because’; Chinese connectors often come in pairs, one in each clause, and using them well is what the organization rows reward.</p>
      <p>The figure lifts the pair (red) around its two clauses:</p>
      <table class="data">${M.LINKS.map(l => row(zh(`${l.a}……${l.b}`), pinyin(l.py), l.en, zh(l.s))).join('')}</table>
      <ul>
        <li>The second word cannot be dropped as English drops it: ${zh('虽然……但是')} keeps both, where English says only although.</li>
        <li>With one subject, the first connector follows it: ${zh('她不但会画画……')}. With two subjects, it goes first: ${zh('不但她会画画，而且她的哥哥也会。')}</li>
        <li>For a sequence of points: ${zh('首先', 'shou3xian1')}, ${zh('其次', 'qi2ci4')}, ${zh('另外', 'ling4wai4')} (in addition), ${zh('最后', 'zui4hou4')}, ${zh('总之', 'zong3zhi1')}.</li>
      </ul>
      ${one('虽然京剧很难懂，但是我很喜欢看。', "Ouça: 虽然……但是")}`,
    cam: { target: [ST.link, 0.6, 0.6], az: 0, el: 42, dist: 46 }, lit: 'link', look: {}, scene: 'link',
    fig: "Um par de conectivos",
  },
  {
    kicker: '3.6 · measure words for art', title: "Uma pintura, um poema, um pagode", sub: "os classificadores de que a arte precisa",
    body: `
      <p class="lede">O Capítulo 1 apresentou os classificadores para pessoas, livros e animais. Descrever arte exige os seus: numeral, classificador (vermelho), substantivo (azul).</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>${zh('这幅画')} (esta pintura), ${zh('那首诗')} (aquele poema): o classificador também vem depois de ${zh('这')} e ${zh('那')}. O genérico ${zh('个')} seria entendido, mas o classificador específico certo faz parte da variedade de vocabulário e de estruturas que o critério de controle da língua da apresentação descreve.</p>
      <p>Note o tom de ${zh('一')} no pinyin: ${pinyin('yi4')} antes de ${zh('幅')} e ${zh('首')}, ${pinyin('yi2')} antes dos quartos tons de ${zh('座')}, ${zh('件')} e ${zh('部')} (as mudanças de tom do Capítulo 1).</p>
    `,
    cam: { target: [ST.measure, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "Classificadores para a arte",
  },
  {
    kicker: '3.7 · 是……的', title: "Quando, onde, como foi feito", sub: "是……的 para um detalhe do passado",
    body: `
      <p class="lede">Falar de uma obra de arte muitas vezes significa dizer quando, onde ou como ela foi feita. Quando o fato já é conhecido e o detalhe é o ponto, o chinês enquadra o detalhe com ${zh('是……的', "shi4 … de5")}.</p>
      <p>Na figura, ${zh('是')} e ${zh('的')} (azul) seguram o detalhe (vermelho) no lugar:</p>
      <table class="data">${M.SHIDE.map(e => row(zh(e.w.join('')), e.focus, e.en)).join('')}</table>
      <p>O pagode é real: o pagode de madeira de Yingxian, em Shanxi, foi construído em ${M.PAGODA} e é o pagode inteiramente de madeira mais antigo ainda de pé na China.</p>
      <ul>
        <li>O detalhe fica entre ${zh('是')} e o verbo: ${zh('你是什么时候来的？')} Quando você chegou?</li>
        <li>${zh('是')} pode ser omitido na fala; ${zh('的')} não: ${zh('我昨天来的。')}</li>
        <li>Para um fato novo, use ${zh('了')} em vez disso: ${zh('我昨天买了一幅画。')} Comprei uma pintura ontem. Perguntado sobre o futuro, vira ${zh('这幅画是在哪儿买的？')}</li>
      </ul>
    `,
    cam: { target: [ST.shide, 0.6, 0.8], az: 0, el: 44, dist: 44 }, lit: 'shide', look: {}, scene: 'shide',
    fig: "O detalhe entre 是 e 的",
  },
  {
    kicker: '3.8 · literary text', title: "A estrutura de um poema", sub: "Li Bai, Pensamentos numa noite tranquila",
    body: `
      <p class="lede">Texto Literário é um tipo de tarefa de leitura. Eis um dos poemas mais conhecidos da língua, de ${zh('李白', "Li3 Bai2")} (701–762), como a antologia ${zh('唐诗三百首')} o imprime:</p>
      ${passage(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`), `${M.POEM.title} · ${M.POEM.author}`)}
      <table class="data">${M.POEM.lines.map((l, i) => row(pinyin(M.POEM.py[i]), M.POEM.en[i])).join('')}</table>
      ${one(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`).join(''), "Ouça o poema")}
      <p>Sua estrutura é visível na figura, quatro versos de cinco caracteres:</p>
      <ul>
        <li><b>Rima</b> (vermelho): os versos 1, 2 e 4 terminam na mesma final, ${pinyin('guang1')}, ${pinyin('shuang1')}, ${pinyin('xiang1')}.</li>
        <li><b>Paralelismo</b> (azul): os versos 3 e 4 abrem com a mesma forma, ${zh('举头')} (erguer a cabeça) e ${zh('低头')} (baixar a cabeça), e a lua no alto vira a casa distante.</li>
        <li><b>A virada</b>: o luar confundido com geada (versos 1–2) vira saudade de casa (3–4).</li>
      </ul>
      <p>Edições antigas trazem ${zh('看月光')} e ${zh('望山月')}; a versão acima é a que as crianças aprendem na escola. No exame, as perguntas de um texto literário tratam do clima e da atitude, além dos fatos: aqui, a saudade de casa de um viajante (${zh('思故乡')}).</p>
    `,
    cam: { target: [ST.poem, 0.4, 0.2], az: 0, el: 60, dist: 30 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Rima e versos paralelos",
  },
  {
    kicker: '3.9 · rate and intonation', title: "Ler em voz alta", sub: "os tons e a pausa num verso",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation patterns. The presentation’s delivery row asks for pacing and intonation the audience can follow.</p>
      <p>The graph paper plots the first line of the poem as it is read: each syllable’s tone (Chapter 1’s pitch scale), traced in red, and a pause (blue) after the second syllable.</p>
      <p>${zh(M.LINE.zh.join(''))}: ${pinyin(M.POEM.py[0])}, tones ${M.LINE.tones.join(' ')}. Five-character lines are read in two beats, two syllables and then three: ${zh('床前')} / ${zh('明月光')}.</p>
      <ul>
        <li>Keep each tone whole even when you speed up; it is the tones that let a listener follow a fast speaker.</li>
        <li>Pause at the joints of meaning, not mid-phrase: after ${zh('首先')}, after a topic, before ${zh('但是')}.</li>
        <li>A steady rate beats a fast one: the delivery row asks that the audience can follow you without effort.</li>
      </ul>
      ${one('床前明月光', "Ouça: verso 1")}`,
    cam: { target: [ST.voice, 2.7, 0], az: 0, el: 6, dist: 30 }, lit: 'reading', look: {}, scene: 'voice',
    fig: "Dois tempos, depois três",
  },
  {
    kicker: '3.10 · idiomatic expressions', title: "Pintar os olhos do dragão", sub: "expressões de quatro caracteres sobre arte",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of four-character idioms, ${zh('成语', 'cheng2yu3')}, many with a story behind them.</p>
      <p>${zh('画龙点睛', "hua4 long2 dian3 jing1")}: paint a dragon, dot its eyes. A ninth-century history of painting tells of the painter ${zh('张僧繇', "Zhang1 Seng1yao2")}, who painted dragons on a temple wall without eyes, saying that if he dotted them they would fly away. People thought it nonsense and insisted; he dotted two, and those two flew off in thunder, while the eyeless ones stayed on the wall. The idiom now means ${M.IDIOM.means}.</p>
      <p>The figure lights the four characters in turn; the last, the eye ${zh('睛')}, is the point.</p>
      <table class="data">${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Used well, one idiom lifts a presentation: ${zh('这幅画的颜色很简单，可是那一点红色真是画龙点睛。')} (The painting’s colours are simple, but that one touch of red really brings it to life.) Used wrongly, it stands out; choose one or two you are sure of.</p>`,
    cam: { target: [ST.idiom, 0.8, 0.6], az: 0, el: 40, dist: 28 }, lit: 'eye', look: {}, scene: 'idiom',
    fig: "O olho dá vida ao dragão",
  },
  {
    kicker: '3.11 · research', title: "Pesquisar um tema", sub: "cada afirmação ligada a uma fonte",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The Project Presentation rewards what you found, not what you assumed.</p>
      <p>The CED names the habit to avoid: students ‘often use generalizations, personal anecdotes, and even stereotypes rather than researched examples’, and it suggests credible sources: reputable news outlets, cultural institutions, government, and authentic media from the target culture.</p>
      <p>The figure ties each claim about the qipao (${zh('旗袍', 'qi2pao2')}) to its source (notes written for Atlas):</p>
      <table class="data">${M.RESEARCH.claims.map(([z, en], i) => row(zh(z), en, `${zh(M.RESEARCH.sources[i][0])} · ${M.RESEARCH.sources[i][1]}`)).join('')}</table>
      <p>A claim with no tie, like ${zh(M.RESEARCH.weak)} (${M.RESEARCH.weakEn}), is a generalization, and a wrong one: it costs the cultural-understanding row.</p>
      <p>Cite as you speak: ${zh('根据……', 'gen1ju4')} (according to), ${zh('……的文章说', "de5 wen2zhang1 shuo1")} (…’s article says), ${zh('我在……上看到', "wo3 zai4 … shang4 kan4dao4")} (I saw on…).</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 20, dist: 38 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Afirmações ligadas a fontes",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "A Apresentação do Projeto", sub: `${M.PREP} minutos para preparar, ${M.SPEAK} para falar, ${M.POINTS} pontos`,
    body: `
      <p class="lede">A primeira questão do exame, 20% da nota. Você pesquisa o tema divulgado no Pacote do Projeto do Curso em janeiro, entrega um roteiro (sua Referência Pessoal do Projeto) e, no dia do exame, tem ${M.PREP} minutos para se preparar e ${M.SPEAK} para apresentar, com ele à sua frente.</p>
      <p>Os ${M.POINTS} pontos, linha por linha (a figura acende cada um):</p>
      <table class="data">${M.ROWS.map(([n, p, w]) => row(n, `${p}`, w)).join('')}</table>
      <p>Ouça o início de uma fala-modelo sobre o bordado de Suzhou, ${zh('苏绣', 'Su1xiu4')} (escrita para o Atlas):</p>
      ${say(M.MODEL, "Ouça o modelo", 'lecture')}
      <p>O que ela faz: nomeia o tema, dá três fatores em ordem (${zh('首先')}, ${zh('其次')}, ${zh('另外')}), apoia-os com exemplos (uma obra leva meses para ser bordada; hoje há escolas para isso) e liga a prática a uma perspectiva (${zh('慢慢做、做到最好的精神')}: o valor de fazer uma coisa devagar e tão bem quanto possível). Depois fecha com ${zh('总之')}.</p>
      <p>Três minutos é pouco. Planeje três fatores com um exemplo cada, uma frase de perspectiva para cada um e uma frase de abertura e uma de fechamento que você saiba de cor.</p>
    `,
    cam: { target: [ST.rubric, 0.6, 0.6], az: 0, el: 40, dist: 44 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Onze pontos em cinco linhas",
  },
  {
    kicker: "Exame · resposta livre", title: "A resposta livre", sub: "quatro tarefas, metade da nota",
    body: `
      <p class="lede">A Seção I tem quatro tarefas, 50% do exame: duas orais, duas escritas.</p>
      <table class="data"><tr><th>tarefa</th><th></th><th>peso</th><th>tempo</th></tr>${M.FRQ.map(f => row(f.name, zh(f.zh), `${f.weight}%`, f.time)).join('')}</table>
      <ul>
        <li>A <b>Apresentação do Projeto</b> e as <b>Perguntas e Respostas</b> (vermelho na figura) partem do seu projeto do curso; são faladas e gravadas.</li>
        <li>A <b>Narração de História</b> (uma história a partir de quatro imagens) e a <b>Resposta de E-mail</b> (uma resposta a um amigo ou a um membro da comunidade) são digitadas, em qualquer um dos sistemas de escrita, e não têm nada a ver com o projeto. Você tem 30 minutos para as duas.</li>
      </ul>
      <p>O que as quatro têm em comum, nas palavras do CED para todas as tarefas: uma organização lógica com ‘palavras e expressões que melhoram a fluidez’ e ‘uma variedade de vocabulário e de estruturas gramaticais’. Os conectivos e as estruturas deste capítulo servem às quatro.</p>
    `,
    cam: { target: [ST.frq, 1.8, 0.6], az: -8, el: 20, dist: 40 }, lit: 'section', look: {}, scene: 'frq',
    fig: "Seção I por peso",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "A China e seus vizinhos. Os marcadores indicam quatro lugares da Lista do Patrimônio Mundial da UNESCO por sua arte e arquitetura.", facts: () => [['places', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.zh}, ${s.en} (${s.where}): ${s.what}.`, facts: () => [["Lista do Patrimônio Mundial", `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `O ${p.name.toLowerCase()} (${p.zh}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `Visitas por ano a um museu municipal, em ${M.VISITS.unit} (dezenas de milhares; hipotético).`, facts: () => R.map(([y, v]) => [`${y}`, `${v}`]) },
  low: { text: "O menor número de visitas do gráfico.", facts: () => [[`${R[M.LOW][0]}`, `${R[M.LOW][1]} ${M.VISITS.unit}`]] },
  high: { text: `O maior número de visitas: ${M.TIMES} vezes o menor, 四倍.`, facts: () => [[`${R[M.HIGH][0]}`, `${R[M.HIGH][1]} ${M.VISITS.unit}`]] },
  trend: { text: "A parcela dos alunos do ensino fundamental de uma cidade em aulas de artes tradicionais (caligrafia, pintura, música folclórica), ano a ano (hipotético).", facts: () => M.TREND.rows.map(([y, v]) => [`${y}`, `${v}%`]) },
  traced: { text: "A tendência traçada desde o primeiro ano: uma queda, depois uma alta até o dobro.", facts: () => [['from', `${M.TREND.rows[0][1]}%`], ['to', `${M.TREND.rows.at(-1)[1]}% (×${M.DOUBLE})`]] },
  parts: { text: "As cinco partes de uma fala, distribuídas conforme são alcançadas: uma introdução, três pontos, uma conclusão.", facts: s => { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['now', k < 0 ? "nenhum ainda" : `${M.PARTS[k][0]} · ${M.PARTS[k][1]}`]]; } },
  link: { text: "Um conectivo em par: uma palavra antes de cada oração, as duas necessárias.", facts: s => { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return [['now', l.s], ['means', l.en]]; } },
  measure: { text: "Numeral, classificador, substantivo. O classificador (vermelho) separa o substantivo (azul) por tipo.", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  shide: { text: "是……的 enquadra o detalhe (quando, onde, como) de algo já feito.", facts: s => { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return [['now', e.w.join('')], ['detail', e.focus]]; } },
  poem: { text: `${M.POEM.title}, de ${M.POEM.author} (Tang): quatro versos de cinco caracteres. Os versos 1, 2 e 4 rimam; os versos 3 e 4 são paralelos.`, facts: () => [['rhymes', "光 霜 乡"], ['parallel', "举头 · 低头"]] },
  voice: { text: "O primeiro verso do poema como altura ao longo do tempo: tons 2 2 2 4 1, com uma pausa depois da segunda sílaba.", facts: () => [['beats', '2 + 3']] },
  reading: { text: "A sílaba lida, com sua altura traçada.", facts: s => { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return [['now', `${M.LINE.zh[k]}: tom ${M.LINE.tones[k]}`]]; } },
  idiom: { text: `画龙点睛: ${M.IDIOM.means}.`, facts: () => M.IDIOM.zh.map((c, i) => [c, `${pinyin(M.IDIOM.py[i])}: ${M.IDIOM.en[i]}`]) },
  eye: { text: "O olho: na história, o ponto que fez o dragão pintado voar.", facts: () => [['story', "历代名画记, 9º século"]] },
  sources: { text: "Notas de pesquisa sobre o qipao (escritas para o Atlas): fontes à esquerda, afirmações à direita, cada uma ligada.", facts: () => M.RESEARCH.sources.map(([z, en]) => [z, en]) },
  rubric: { text: `Os ${M.POINTS} pontos da Apresentação do Projeto em cinco linhas.`, facts: s => { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return [[r[0], `${r[1]} points`], ["pergunta por", r[2]]]; } },
  section: { text: "Seção I: quatro tarefas de resposta livre, 50% da nota.", facts: () => M.FRQ.map(f => [f.name, `${f.weight}%`]) },
};
