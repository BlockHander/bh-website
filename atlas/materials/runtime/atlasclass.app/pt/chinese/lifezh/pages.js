// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the story, the email, the scripts) is written for
// Atlas, set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
// Facts: the gaokao starts on June 7 each year and has had more than ten million registered candidates a year recently
// (13.42 million in 2024, Ministry of Education figures as reported by Xinhua); the opener's dates are public record.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/pt/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const A = Object.fromEntries(M.ASPECT.map(a => [a.key, a]));
const aspectRows = a => `<table class="data">${a.eg.map((e, i) => row(zh(e), a.en[i], one(e))).join('')}</table>`;
const strip = z => ({ target: [ST.aspect, 0.6, z], az: 0, el: 48, dist: 22 });

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Vida contemporânea", sub: "como a vida diária mudou, e o que permaneceu",
    body: `
      <p class="lede">Unit 5 is about life now: school and work, food and health, sport, media, travel. Its interpretive skills are the hardest on the exam: drawing conclusions and inferring what a source only implies.</p>
      <p>The CED asks three questions of the unit:</p>
      <ul>${M.EQ.map(q => `<li>${zh(q)}</li>`).join('')}</ul>
      <p>(How has contemporary life changed in the last twenty years? What impact do cultural values and traditions have on it? What influences how people see what matters?)</p>
      <p>The figure lays the last twenty years on a strip and raises a few markers from them: ${M.EVENTS.map(e => `${zh(e.zh)}, ${e.en}`).join('; ')}. Each one changed daily life: how people pay, talk, travel and watch.</p>
      <p>This is also the unit where the Project Presentation and the Project Q&A come together, and where the grammar of telling what happened (了, 过, 着) and of comparing (比) does most of its work.</p>`,
    cam: { target: [ST.years, 1.6, 0.5], az: -6, el: 26, dist: 58 }, lit: 'e0', look: {}, scene: 'years',
    fig: "Vinte anos numa faixa",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "O gaokao", sub: "um exame para o qual um país inteiro se prepara",
    body: `
      <p class="lede">${zh('高考', 'gao1kao3')}, o exame nacional de acesso à universidade, começa em ${M.GAOKAO.day} todo ano, e nos últimos anos teve mais de dez milhões de candidatos.</p>
      <p>A figura o constrói do jeito do CED:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${zh(p.zh, p.py)}, ${p.eg}.</li>`).join('')}</ul>
      <p>O exame (azul) é o produto. A prática é o que cresce em torno dele: o último ano dos candidatos (${zh('高三')}) dedicado à revisão, cidades silenciando as ruas perto dos locais de prova, motoristas oferecendo carona. Por baixo (vermelho) está a perspectiva que explica os dois: ${zh('重视教育')}, a educação como caminho para uma vida melhor, tanto para a família quanto para o aluno.</p>
      <p>Uma boa apresentação ou resposta nas Perguntas e Respostas faz essa ligação de forma explícita. ‘Os alunos estudam muito’ descreve; ‘os alunos dedicam um ano inteiro a isso porque uma família vê a educação como o futuro dos filhos’ explica, e é isso que as linhas de compreensão cultural premiam.</p>
      <p>Palavras para este contexto: ${zh('考试', 'kao3shi4')} (exame), ${zh('成绩', 'cheng2ji4')} (resultados), ${zh('压力', 'ya1li4')} (pressão), ${zh('复习', 'fu4xi2')} (revisão), ${zh('考上大学', "kao3shang4 da4xue2")} (entrar na universidade).</p>
    `,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Um exame apoiado numa perspectiva",
  },
  {
    kicker: '5.2 · literary text', title: "Ler o que não é dito", sub: "uma história que nunca diz por quê",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam leave the important thing unsaid, and a question asks for it anyway.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines, M.STORY.title)}
      <p>The story never says why Grandma makes so many dumplings. The clues (blue in the figure) are in sentences ${M.STORY.clue.map(i => i + 1).join(' and ')}: she keeps watching the clock, as if waiting for someone, and when the doorbell rings she runs faster than anyone. The last sentence (red) is the answer, given as an action: she says nothing and goes back to make more dumplings. ${M.STORY.meaning}.</p>
      <p>How to answer ‘What can be inferred…?’:</p>
      <ul>
        <li>Find the details that do not explain themselves (why watch the clock?).</li>
        <li>Choose the answer that explains all of them, not one.</li>
        <li>Reject a choice that needs facts the text does not give: nothing says she is ill or that the uncle is unwelcome.</li>
      </ul>
      <p>Useful words: ${zh('好像', 'hao3xiang4')} (seem, as if), ${zh('一边……一边……', "yi4bian1 … yi4bian1")} (doing two things at once), ${zh('什么也没说', "shen2me5 ye3 mei2 shuo1")} (said nothing at all).</p>`,
    cam: { target: [ST.story, 2.4, 0], az: -6, el: 8, dist: 22 }, lit: 'story', look: {}, scene: 'story',
    fig: "As pistas e o que implicam",
  },
  {
    kicker: '5.3 · correspondence', title: "Um não educado", sub: "o que um e-mail quer dizer mas não diz",
    body: `
      <p class="lede">A correspondência muitas vezes diz não com suavidade. O CED observa que os alunos têm dificuldade em acompanhar a correspondência; ler em blocos ajuda, e saber onde vem a virada também.</p>
      <p>Um e-mail escrito para o Atlas, de um gerente de empresa a um aluno que se candidatou a um estágio de verão:</p>
      ${both([`发件人：${M.MAIL.from}`, `收件人：${M.MAIL.to}`, `邮件主题：${M.MAIL.subject}`])}
      ${passage([`${M.MAIL.to}同学：`, ...M.MAIL.lines, M.MAIL.from])}
      <p>A resposta está na frase ${M.MAIL.turn + 1} (vermelho): ${zh(M.MAIL.lines[M.MAIL.turn])} As vagas deste ano estão preenchidas. Tudo em volta (azul) a suaviza: primeiro elogio, depois uma promessa.</p>
      <ul>
        <li>${zh('不过', 'bu2guo4')}, ${zh('可是', 'ke3shi4')}, ${zh('但是', 'dan4shi4')}: a virada costuma vir depois de um destes.</li>
        <li>${zh('有机会的话', "you3 ji1hui4 de5hua4")} (se houver oportunidade) é educado, não uma promessa: a inferência é que Li Ming não deve esperar uma vaga neste ano.</li>
        <li>Uma pergunta como ‘What is most likely true about Li Ming’s application?’ quer o significado, não a cortesia.</li>
      </ul>
    `,
    cam: { target: [ST.mail, 2.2, 0], az: 8, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "A virada e o suavizador ao redor dela",
  },
  {
    kicker: '5.4 · audio and chart', title: "Tirar uma conclusão", sub: "uma pesquisa e um relatório, lidos juntos",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set the last questions want something neither source says alone.</p>
      <p>The chart (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "Ouça o relato", 'report')}
      <p>The chart gives the numbers: tutoring ${M.SURVEY.rows[0][2]}%, sports ${M.SURVEY.rows[M.CHART_KEY][2]}% (red). The report gives the reason (${zh('妈妈说高考最重要')}) and the expert’s advice (${zh('每天应该至少运动一个小时')}). Together they support a conclusion: exam pressure leaves students little time for exercise, though exercise could help their studies too.</p>
      <p>A conclusion is right when both sources back it and it claims no more than they do. ‘Students in Hangzhou do not like sports’ goes too far: the student wants to play basketball.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "A linha em que as duas fontes se apoiam",
  },
  {
    kicker: '5.5 · instructional guidance', title: "Seguir instruções", sub: "uma aula de culinária gravada",
    body: `
      <p class="lede">A Orientação Instrucional pede que você siga passos que ouve só uma ou duas vezes. Fique atento às palavras de ordem.</p>
      <p>A aula gravada de um professor de culinária (escrita para o Atlas), de um prato que quase toda família faz, ${zh('西红柿炒鸡蛋', "xi1hong2shi4 chao3 ji1dan4")} (tomate com ovo):</p>
      ${say(M.GUIDE.script, "Ouça a aula", 'announcement')}
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>A estrutura está nas palavras que marcam cada passo: ${zh('第一步', "di4yi1 bu4")}, ${zh('第二步', "di4er4 bu4")}, ${zh('先', 'xian1')}, ${zh('再', 'zai4')}, ${zh('最后', 'zui4hou4')}, e em ${zh('以后', 'yi3hou4')} (depois) e ${zh('就', 'jiu4')} (então, logo em seguida): ${zh('鸡蛋熟了就盛出来')}, tire os ovos assim que estiverem cozidos.</p>
      <p>As perguntas querem saber o que vem primeiro, o que acrescentar (sal nos ovos, açúcar no final), quantos (${M.GUIDE.eggs} ovos) e por que um passo é feito (os ovos voltam no final para ficarem macios).</p>
    `,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Os passos, em ordem",
  },
  {
    kicker: '5.6 · presentation', title: "Uma apresentação", sub: "a dança em praça pública e seus dois lados",
    body: `
      <p class="lede">A tarefa de escuta da Apresentação é uma fala curta com estrutura: um tema, pontos, muitas vezes dois lados e a opinião do próprio orador no final.</p>
      <p>A apresentação de um aluno, escrita para o Atlas, sobre ${zh('广场舞', 'guang3chang3wu3')}, a dança em grupo ao som de música em praças e parques, uma cena de fim de tarde familiar nas cidades chinesas:</p>
      ${say(M.DANCE.script, "Ouça a apresentação", 'lecture')}
      <p>Ouça a estrutura: o que é; por que as pessoas fazem isso (${zh('不但能锻炼身体，而且能交朋友')}); o problema (a música, em vermelho na figura, e os vizinhos, em azul); as respostas (horários e volume definidos, dançar com fones de ouvido); a opinião do orador (${zh('我觉得')}…).</p>
      <p>A conclusão liga uma prática a uma perspectiva: os idosos valorizam a saúde e a vida em comunidade. As perguntas de prova sobre uma apresentação pedem a ideia principal, um detalhe, a opinião contrária e a conclusão do orador.</p>
    `,
    cam: { target: [ST.dance + 1.5, 1.2, -0.5], az: -12, el: 34, dist: 40 }, lit: 'music', look: {}, scene: 'dance',
    fig: "Dançarinos, música e vizinhos",
  },
  {
    kicker: '5.7 · aspect 了', title: "了: concluído, ou mudou", sub: "o que aconteceu e o que há de novo",
    body: `
      <p class="lede">Os verbos chineses não mudam de tempo. As partículas dizem como uma ação se situa no tempo, e 了 é a primeira: a ação está concluída (ponto vermelho) e seu resultado continua valendo (azul).</p>
      ${aspectRows(A.le)}
      <ul>
        <li>Depois do verbo, 了 marca uma ação concluída: ${zh('我吃了饺子')}. Não é ‘passado’: ${zh('明天我下了课就去')} (amanhã, quando acabar a aula, eu vou) é futuro.</li>
        <li>No fim da frase, 了 marca uma mudança, uma situação nova: ${zh('下雨了')} (começou a chover), ${zh('我十七岁了')} (agora tenho dezessete anos).</li>
        <li>A negativa tira o 了 e usa 没: ${zh('我没吃饺子')}.</li>
      </ul>
      <p>Em uma Narração de História, 了 leva os acontecimentos adiante: ${zh('他跑了过去，拿起了手机')}. Mas nem todo verbo no passado o recebe: hábitos e estados não (${zh('小时候我常常去奶奶家')}).</p>
    `,
    cam: strip(-6), lit: 'le', look: {}, scene: 'aspect',
    fig: "Concluído, e ainda verdadeiro agora",
  },
  {
    kicker: '5.8 · aspect 过', title: "过: uma vez, antes", sub: "uma experiência em algum ponto do passado",
    body: `
      <p class="lede">过 diz que a coisa aconteceu pelo menos uma vez, em algum momento antes de agora. Quando não importa; o que importa é que aconteceu. A figura coloca o ponto (vermelho) em qualquer lugar de um trecho de passado (azul).</p>
      ${aspectRows(A.guo)}
      <ul>
        <li>${zh('我去过北京')}: já estive em Pequim (conheço). ${zh('我去了北京')}: fui a Pequim (numa viagem que você está contando).</li>
        <li>A negativa é ${zh('没（有）……过')}: ${zh('我没吃过臭豆腐', "wo3 mei2 chi1guo5 chou4dou4fu5")}, nunca comi tofu fedido.</li>
        <li>A pergunta: ${zh('你去过中国吗？')} ou ${zh('你去过中国没有？')}</li>
      </ul>
      <p>过 é a partícula das perguntas de comparação e de experiência do Q&A do Projeto: ${zh('你吃过……吗？')} (Você já comeu…?) pede uma resposta com 过: ${zh('我吃过一次，可是……')}</p>
    `,
    cam: strip(0), lit: 'guo', look: {}, scene: 'aspect',
    fig: "Uma vez, em algum momento antes de agora",
  },
  {
    kicker: '5.9 · aspect 着', title: "着: em andamento", sub: "um estado que se mantém, por volta de agora",
    body: `
      <p class="lede">着 diz que um estado está em andamento: a porta está aberta, ela está usando um qipao. A figura o desenha como um trecho (vermelho) sobre o agora. Taiwan o escreve ${zh('著')}, e é por isso que o texto tradicional deste livro mostra ${zh('着')} como 著.</p>
      ${aspectRows(A.zhe)}
      <ul>
        <li>着 descreve como as coisas estão, muitas vezes numa cena: ${zh('墙上挂着一幅画')} (há um quadro pendurado na parede).</li>
        <li>Também indica a maneira de uma segunda ação: ${zh('他笑着说')} (disse sorrindo), ${zh('走着去')} (ir a pé).</li>
        <li>着 é um estado; 在 é uma ação em andamento. ${zh('她在穿衣服')}: ela está vestindo a roupa. ${zh('她穿着旗袍')}: ela está de qipao.</li>
      </ul>
      <p>Numa história, 着 pinta o cenário enquanto 了 move os acontecimentos: ${zh('外面下着雨，他打开了门。')} Estava chovendo lá fora; ele abriu a porta.</p>
    `,
    cam: strip(6), lit: 'zhe', look: {}, scene: 'aspect',
    fig: "Um estado, em andamento por volta de agora",
  },
  {
    kicker: '5.10 · comparing', title: "Fazer comparações", sub: "比, 没有……那么, 跟……一样",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The Q&A always invites a comparison, so the grammar for it has to be ready.</p>
      <p>The figure compares two students’ hours of sleep (hypothetical), the thing compared red, the other blue:</p>
      <table class="data">${M.COMPARE.map(c => row(zh(c.zh), c.en, c.form)).join('')}</table>
      <ul>
        <li>${zh('比')} takes the adjective bare, never with ${zh('很')}: ${zh('北京比上海冷')}, not ${zh('北京比上海很冷')}. To say how much, put it after: ${zh('冷得多')} (much colder), ${zh('冷一点儿')} (a little colder).</li>
        <li>The negative of 比 is usually ${zh('没有……（那么）')}: ${zh('我们社区没有那里那么热闹')}.</li>
        <li>Sameness: ${zh('跟……一样')}; difference: ${zh('跟……不一样')}, ${zh('跟……不同')}.</li>
      </ul>
      <p>A comparison earns the cultural-understanding point when it goes past the facts to why: ${zh('在我们社区，大家更重视……；在那里，人们更重视……')}</p>`,
    cam: { target: [ST.compare, 2, 0], az: 0, el: 18, dist: 22 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Um comparado com outro",
  },
  {
    kicker: '5.11 · the complement of degree', title: "Quão bem, quão rápido", sub: "verbo + 得 + uma descrição",
    body: `
      <p class="lede">Para dizer quão bem ou quão rápido alguém faz algo, o chinês coloca a descrição depois do verbo, ligada por ${zh('得', 'de5')} (vermelho); a descrição (azul) é o seu complemento.</p>
      <table class="data">${M.DE.map(d => row(zh(d.w.join('')), pinyin(d.py), d.en)).join('')}</table>
      <ul>
        <li>Com um objeto, repita o verbo ou coloque o objeto na frente: ${zh('他说中文说得很流利')}, ou ${zh('他中文说得很流利')}.</li>
        <li>A negativa vai depois de 得: ${zh('我跑得不快')}, não ${zh('我不跑得快')}.</li>
        <li>É assim que se elogia e se descreve um desempenho: ${zh('她唱得非常好')}; ${zh('你中文说得真好！')}</li>
      </ul>
      <p>Três partículas soam parecido e se escrevem de forma diferente: ${zh('的')} antes de um substantivo (${zh('我的书')}), ${zh('地')} antes de um verbo (${zh('慢慢地走')}), ${zh('得')} depois de um verbo (${zh('走得慢')}). As linhas de controle da língua nas tarefas de escrita contam a diferença escrita (ortografia).</p>
    `,
    cam: { target: [ST.de, 0.6, 0.4], az: 0, el: 42, dist: 26 }, lit: 'de', look: {}, scene: 'de',
    fig: "Verbo, 得 e como",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "O Q&A do Projeto, bem respondido", sub: "nove pontos, quatro respostas, quarenta segundos cada",
    body: `
      <p class="lede">O Q&A é avaliado em quatro linhas: ${M.QA.rows.map(([r, p]) => `${r.toLowerCase()} (${p})`).join(', ')}, ${M.QA.points} pontos no total.</p>
      <p>Um conjunto de prática, após uma apresentação sobre alimentação e saúde em uma cidade chinesa:</p>
      ${say(M.QA.intro, "Ouça: a introdução", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pergunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Uma resposta de nota máxima à pergunta 3, a comparação:</p>
      ${say(M.QA.model, "Ouça: uma resposta-modelo", 'prompt')}
      ${both([M.QA.model[0][1]])}
      <p>Ela responde já nas primeiras palavras (${zh('跟我们社区比')}), dá um exemplo da pesquisa (${zh('夏天喝绿豆汤')}), compara com ${zh('更')} e ${zh('很少')}, e termina com uma perspectiva (${zh('把健康看成是日常生活的一部分')}).</p>
      <p>Os avisos do CED para esta tarefa: responda a cada pergunta por inteiro; não se apoie em frases prontas (‘Que boa pergunta’, ‘Deixe-me pensar um minuto’) em todas as respostas; mantenha o registro com que começou; e corrija-se quando escorregar, pois os alunos ‘não são penalizados por isso na prova’. Use os 40 segundos inteiros.</p>
    `,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Perguntas atravessando a lacuna",
  },
  {
    kicker: "Prova · fala", title: "A seção de fala", sub: "preparar, apresentar, responder",
    body: `
      <p class="lede">A Parte A da Seção I é falada e gravada, cerca de quinze minutos no total. A figura mostra o seu relógio: ${M.SPEAK.prep} minutos para preparar (azul), ${M.SPEAK.talk} para apresentar e depois quatro respostas de ${M.SPEAK.answer * 60} segundos (vermelho).</p>
      <table class="data">
        <tr><th>pergunta</th><th>parte</th><th>pontos</th><th>tempo</th></tr>
        <tr><td>Q1 Apresentação do Projeto</td><td>${M.SPEAK.share[0]}%</td><td>${M.SPEAK.points[0]}</td><td>${M.SPEAK.prep} min para preparar, ${M.SPEAK.talk} para apresentar, com a sua Referência Personalizada do Projeto</td></tr>
        <tr><td>Q2 Q&A do Projeto</td><td>${M.SPEAK.share[1]}%</td><td>${M.SPEAK.points[1]}</td><td>4 perguntas, cada uma ouvida duas vezes, ${M.SPEAK.answer * 60} s por resposta</td></tr>
      </table>
      <p>Os dois juntos valem mais de um terço da prova. Maneiras de usar bem o tempo:</p>
      <ul>
        <li>Nos 3 minutos de preparação, numere seus três fatores na sua referência e escolha um exemplo de perspectiva para cada um.</li>
        <li>Na apresentação, diga a estrutura em voz alta: ${zh('首先……其次……最后……总的来说……')}</li>
        <li>No Q&A, a primeira frase responde; o resto dá um motivo e um exemplo. O silêncio custa mais do que um errinho.</li>
      </ul>
    `,
    cam: { target: [ST.speak, 0.6, 0], az: 0, el: 40, dist: 36 }, lit: 'clock', look: {}, scene: 'speak',
    fig: "Preparar, apresentar, responder",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  years: { text: "Vinte anos de vida cotidiana em uma faixa, com alguns marcadores erguidos dela.", facts: () => [['from', `${M.YEARS.from}`], ['to', `${M.YEARS.to}`]] },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.zh}: ${e.en}.`, facts: () => [['year', `${Math.floor(e.y)}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `O ${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  story: { text: "Um conto escrito para o Atlas. As pistas estão em azul; a última frase, em vermelho, responde a elas sem dizer o porquê.", facts: () => [['clues', `sentences ${M.STORY.clue.map(i => i + 1).join(', ')}`], ['implied', M.STORY.meaning]] },
  mail: { text: "Um e-mail escrito para o Atlas: uma recusa educada. A virada está em vermelho; o suavizador ao redor, em azul.", facts: () => [["a resposta", `sentence ${M.MAIL.turn + 1}`]] },
  chart: { text: `Uma pesquisa com ${M.SURVEY.n} alunos (hipotética): o que eles mais fazem depois da escola.`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "A linha em que o relatório e o especialista se apoiam: esportes.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "A fonte de áudio: um repórter e um aluno, escrito para o Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  cook: { text: "Uma aula de culinária gravada (escrita para o Atlas): orientação instrucional.", facts: () => [['eggs', `${M.GUIDE.eggs}`]] },
  steps: { text: "Os passos que o professor dá, distribuídos em ordem.", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "nenhum ainda" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  square: { text: "Dança em praça: grupos dançando ao som de música numa praça pública à noite.", facts: () => [['dancers', `${M.DANCE.rows * M.DANCE.cols}`]] },
  music: { text: "O alto-falante: a música é o problema em que a apresentação se apoia.", facts: () => [['response', "horários e volume definidos; dançar com fones de ouvido"]] },
  neighbors: { text: "Os vizinhos que querem sossego à noite: o outro lado da apresentação.", facts: () => [['complaint', "a música está alta demais"]] },
  ...Object.fromEntries(M.ASPECT.map(a => [a.key, { text: `${a.p} (${pinyin(a.py)}): ${a.name}.`, facts: () => a.eg.map((e, i) => [e, a.en[i]]) }])),
  compare: { text: "Duas barras comparadas. As formas: 比 para mais, 没有……那么 para menos, 跟……一样 para igual.", facts: s => { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return [['now', c.zh], ['form', c.form]]; } },
  de: { text: "Verbo + 得 + uma descrição: quão bem, quão rápido, quanto.", facts: s => { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return [['now', d.w.join('')], ['meaning', d.en]]; } },
  people: { text: "O interlocutor (gravado) e você. Cada pergunta é ouvida duas vezes; você responde em 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "As quatro perguntas, nunca vistas antes. Uma pede uma comparação.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  clock: { text: "A seção de fala em um relógio de minutos.", facts: () => [['prepare', `${M.SPEAK.prep} min`], ['present', `${M.SPEAK.talk} min`], ['answers', `4 × ${M.SPEAK.answer * 60} s`]] },
};
