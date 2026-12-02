// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the guidance, the audio scripts) is written
// for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced through
// listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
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
    kicker: "Capítulo 4", title: "Ciência e tecnologia", sub: "como uma sociedade constrói, conecta e se prepara",
    body: `
      <p class="lede">Unit 4 asks what drives innovation, how technology changes the ways people connect, and what it does to a society.</p>
      <p>The figure draws one answer across the map. On October 1, ${M.OPENED}, the Tokaido Shinkansen opened between ${M.STATIONS.map(s => ja(rb(s.ja, s.read))).filter((_, i) => i === 0 || i === 3).join(' and ')}, ${M.KM} km of new line through ${M.STATIONS.slice(1, 3).map(s => ja(s.ja)).join(' and ')}, nine days before the Tokyo Olympics. It was the world’s first high-speed railway, and the fastest trains now cover it in under two and a half hours.</p>
      <p>Unit 4’s learning objectives are the ones for reading and listening to technical material: the meaning of words from context (a kanji you know inside a word you don’t), and connecting information across sources (a chart and a report). For speaking and writing: culturally relevant expressions, register, explaining with examples and cohesive devices. Its free-response tasks are the Project Presentation and the Project Q&A.</p>
      <p>The CED’s recommended contexts for the unit: innovations and emerging technologies, personal technology and communication, science in everyday life, and the societal impacts of science and technology.</p>`,
    cam: { target: [ST.map + 1, 0, -2], az: 0, el: 60, dist: 46 }, lit: 'line', look: {}, scene: 'map',
    fig: "De Tóquio a Shin-Osaka",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "Preparado antes que aconteça", sub: "o alerta antecipado e o simulado",
    body: `
      <p class="lede">O Japão fica onde quatro placas tectônicas se encontram, e sua tecnologia e seus hábitos em relação aos terremotos são um caso claro de produtos e práticas apoiados em uma perspectiva.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>O <b>produto</b> (azul): desde ${M.EEW}, a Agência Meteorológica do Japão transmite ${ja(rb('緊急地震速報', 'きんきゅうじしんそくほう'))}, um alerta que chega a celulares, TV e rádio poucos segundos antes do tremor forte. A <b>prática</b>: ${ja(rb('防災訓練', 'ぼうさいくんれん'))}, simulados em escolas e bairros, muitos em ${ja('9月1日')}, ${ja(rb('防災の日', 'ぼうさいのひ'))} (Dia da Prevenção de Desastres), o aniversário do Grande Terremoto de Kantō de ${M.BOUSAI.year}.</p>
      <p>A <b>perspectiva</b> (vermelho) é o que dá sentido a ambos: preparar-se com antecedência e assumir responsabilidade uns pelos outros. Uma apresentação que cita o alerta descreveu um produto; uma que explica por que um bairro inteiro treina junto mostrou uma perspectiva.</p>
      ${one('地震です。机の下に入ってください。', "Ouça: a primeira coisa que um simulado diz")}`,
    cam: { target: [ST.ppp, 1.2, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Um simulado apoiado numa perspectiva",
  },
  {
    kicker: '4.2 · counters', title: "Contando coisas", sub: "o contador depende da forma",
    body: `
      <p class="lede">O japonês conta com contadores: um número mais uma palavra para o tipo de coisa. Gráficos e textos técnicos estão cheios deles.</p>
      <table class="data"><tr><th>contador</th><th>para</th><th>1 · 2 · 3 · 4 · 5</th></tr>${M.COUNTERS.map(c => row([ja(rb(c.c, c.read)), c.for, ja(c.reads.join('・'))])).join('')}</table>
      <p>Na figura, cada linha acrescenta suas coisas uma a uma e a leitura acompanha; as leituras que mudam de som ficam vermelhas. As mudanças seguem os sons, não o significado do contador: 1, 6, 8 e 10 tendem a encurtar num pequeno ${ja('っ')} antes de <i>h</i>, <i>k</i>, <i>s</i> e <i>t</i> (${ja('いっぽん')}, ${ja('いっこ')}), e depois do 3 um <i>h</i> costuma sonorizar-se (${ja('さんぼん')}).</p>
      <ul>
        <li>${ja('パソコンが三台あります。')} Há três computadores.</li>
        <li>${ja('チケットを二枚ください。')} Dois ingressos, por favor.</li>
        <li>Sem um contador especial, use a série nativa ${ja('ひとつ、ふたつ、みっつ、よっつ、いつつ')} (até dez), que serve para quase tudo.</li>
      </ul>
      <p>A ordem é substantivo, partícula, número+contador, verbo: ${ja('ペンを二本買いました')}, e não “duas canetas” na frente.</p>`,
    cam: { target: [ST.count, 0.6, 0], az: 0, el: 50, dist: 30 }, lit: 'c0', look: {}, scene: 'count',
    fig: "Coisas contadas, contador por contador",
  },
  {
    kicker: '4.3 · numbers in charts', title: "Números grandes", sub: "agrupados de quatro em quatro: 万 e 億",
    body: `
      <p class="lede">Identify data points, patterns and trends. In Japanese the first trap is the size of the number.</p>
      <p>English groups digits in threes (thousand, million); Japanese in fours: ${ja(rb('万', 'まん'))} is ten thousand and ${ja(rb('億', 'おく'))} is a hundred million. The figure splits 123,456,789 at the Japanese breaks (red): ${ja(M.jaNum(123456789))}, said ${ja("いちおく にせんさんびゃくよんじゅうごまん ろくせんななひゃくはちじゅうきゅう")}.</p>
      <table class="data">${M.BIG.map(b => row([b.n.toLocaleString('en-US'), ja(rb(b.ja, b.read))])).join('')}</table>
      <p>So a million is ${ja('百万')} (a hundred ten-thousands), and Japan’s population, about ${M.POP.toLocaleString('en-US')}, is ${ja(M.jaNum(M.POP) + '人')}, said ${ja('一億二千四百万人')}.</p>
      <p>Two habits for charts: count the zeros in fours from the right before reading a large number aloud, and watch the unit in the chart’s heading, ${ja('（万人）')} or ${ja('（億円）')}, which multiplies every number below it.</p>`,
    cam: { target: [ST.num, 0.6, 0.4], az: 0, el: 40, dist: 26 }, lit: 'breaks', look: {}, scene: 'num',
    fig: "123,456,789 = 1億2345万6789",
  },
  {
    kicker: '4.4 · words in context', title: "Um kanji que você conhece, numa palavra que não conhece", sub: "o significado a partir das partes de um composto",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Japanese the best cue is often inside the word.</p>
      <p>Most technical words are compounds of two kanji, and each kanji keeps its meaning. Know ${ja(rb(M.DEN.k, M.DEN.read))} (${M.DEN.en}), and a whole family of words opens. The figure lights them one at a time:</p>
      <table class="data">${M.COMPOUNDS.map(c => row([ja(rb(c.w, c.read)), `電 + ${ja(c.part)} (${c.pen})`, c.en])).join('')}</table>
      <p>The meaning of a compound is a guess you check against the sentence. ${ja('電池')} is “electricity pond”: a store of electricity, a battery. In ${ja('スマホの電池がなくなった')}, a phone’s battery running out is the only reading that fits.</p>
      <p>The exam asks exactly this. The CED’s sample set ends: ‘In paragraph 3, what does the kanji 寮 mean?’ (dormitory). Use the kanji’s parts, the kana around it and the sentence’s situation; you rarely need the dictionary meaning.</p>`,
    cam: { target: [ST.kanji, 0.6, 0.6], az: 0, el: 56, dist: 22 }, lit: 'den', look: {}, scene: 'kanji',
    fig: "Um kanji, quatro palavras",
  },
  {
    kicker: '4.5 · connecting sources', title: "Áudio e gráfico", sub: "uma pesquisa sobre o tempo no celular e um relatório sobre ela",
    body: `
      <p class="lede">Connect information within or across sources. In an Audio and Chart set the last questions ask what the two sources say together.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "Ouça o relato", 'report')}
      <p>Connect them. The report’s ${ja('二時間以上')} (two hours or more) is the sum of the last three rows, ${M.OVER2}%: ${ja('七割を超える')}, over seven in ten. Its ${ja('五人に一人近く')} (close to one in five) is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. What only the audio gives: the expert’s worry about sleep, and the student who studies on her phone but puts it outside her room at eleven.</p>
      <p>Words for ranges: ${ja('未満')} (under, not including), ${ja('以上')} (or more), ${ja('以下')} (or less), ${ja('〜を対象にした')} (aimed at, taken among).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "A barra de que o relato fala",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Seguir instruções", sub: "uma máquina de bilhetes, passo a passo",
    body: `
      <p class="lede">A Orientação Instrucional na parte de escuta dá passos em ordem; as perguntas pedem um passo, a ordem ou uma condição.</p>
      <p>Orientação na estação sobre como recarregar um cartão IC de transporte (escrita para o Atlas):</p>
      ${say(M.GUIDE, "Ouça a orientação", 'announcement')}
      <table class="data">${M.STEPS.map((s, i) => row([`${i + 1}`, ja(s.ja), s.en])).join('')}</table>
      <p>As palavras que ordenam os passos são as que você deve ouvir: ${ja('まず')} (primeiro), ${ja('次に')} (depois), ${ja('それから')} (em seguida), ${ja('最後に')} (por fim). A forma de pedido ${ja('〜てください')} marca cada coisa a fazer, e ${ja('〜ないでください')} a única coisa a não fazer (${ja('忘れないでください')}, não esqueça o cartão).</p>
      <p>Um fato extra no final é uma pergunta favorita: ${ja('一万円札も使えます')}, notas de dez mil ienes também são aceitas. ${ja('も')} (também) é a palavra que o traz.</p>`,
    cam: { target: [ST.steps, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'guide', look: {}, scene: 'steps',
    fig: "Cinco passos em ordem",
  },
  {
    kicker: '4.7 · the potential form', title: "O que ela permite fazer", sub: "poder: 〜える, 〜られる, できる",
    body: `
      <p class="lede">A tecnologia é descrita pelo que ela torna possível, e o japonês tem uma forma verbal para isso: a potencial.</p>
      <table class="data"><tr><th>grupo</th><th>como</th></tr>${Object.entries(M.GROUP).map(([k, v]) => row([k === 'irr' ? 'irregular' : `${k}-verbs`, ja(v)])).join('')}</table>
      <p>O quadro transforma cada verbo (azul) em sua forma potencial (vermelho), um verbo por vez:</p>
      <table class="data">${M.POT.map(p => row([ja(p.v), ja(p.p), p.en])).join('')}</table>
      <ul>
        <li>O que você pode fazer geralmente leva ${ja('が')}: ${ja('このアプリで日本語の新聞が読めます')}. Com este aplicativo, você consegue ler jornais japoneses.</li>
        <li>A forma potencial é, ela mesma, um verbo em ru: ${ja('読めない')} (não consegue ler), ${ja('読めました')} (conseguia ler).</li>
        <li>Na fala, ${ja('見られる')} costuma ser encurtado para ${ja('見れる')}; na prova, escreva a forma completa.</li>
      </ul>`,
    cam: { target: [ST.pot, 0, 0.4], az: 0, el: 56, dist: 26 }, lit: 'board', look: {}, scene: 'pot',
    fig: "Cada verbo e o que ele pode fazer",
  },
  {
    kicker: '4.8 · giving advice', title: "É melhor você…", sub: "〜たほうがいい e 〜ないほうがいい",
    body: `
      <p class="lede">Use examples to provide advice or information. The everyday pattern for advice is ${ja('ほうがいい')}, “it is the better side.”</p>
      <table class="data">${M.ADVICE.map(a => row([ja(a.words.join('')), a.en, a.form])).join('')}</table>
      <p>In the figure the form before ${ja('ほうがいい')} (blue) lights red. The trap is the tense: advice to do something takes the past ${ja('た')} form, though it is about the future (${ja('寝たほうがいい')}); advice not to takes the plain negative (${ja('見ないほうがいい')}).</p>
      <ul>
        <li>Soften it with ${ja('〜と思います')} or ${ja('〜ですよ')}: ${ja('早く寝たほうがいいと思いますよ')}.</li>
        <li>Give the example the objective asks for: ${ja('たとえば、私は夜十時からスマホを使わないようにしています。')}</li>
        <li>Stronger: ${ja('〜てはいけません')} (must not); suggestion: ${ja('〜たらどうですか')} (why not …?).</li>
      </ul>`,
    cam: { target: [ST.advice, 0.6, 0], az: 0, el: 46, dist: 30 }, lit: 'ad0', look: {}, scene: 'advice',
    fig: "Faça e não faça, antes de ほうがいい",
  },
  {
    kicker: '4.9 · cohesive devices', title: "Ligar frases", sub: "まず, それに, しかし, だから",
    body: `
      <p class="lede">Use a variety of cohesive devices. The organization rows of every free-response rubric look for them.</p>
      <p>In the figure five sentences of a short talk lie as bars, and a connector (red) drops in front of each of the last four:</p>
      <table class="data">${M.CONNECT.map(c => row([ja(c.c), c.en, c.does])).join('')}</table>
      <p>${ja('まず、スマホは便利です。それに、勉強にも使えます。しかし、使いすぎると、よく眠れません。だから、夜は使わないほうがいいと思います。')}</p>
      <p>Other devices count too: ${ja('たとえば')} (for example), ${ja('一方')} (on the other hand), ${ja('つまり')} (in short), ${ja('その結果')} (as a result), and the conjunctions inside a sentence, ${ja('〜が')} (but), ${ja('〜ので')} (because). The rubric’s top score asks for ‘a variety’: the same ${ja('そして')} five times earns one point, not two.</p>`,
    cam: { target: [ST.connect + 1, 0.6, 0], az: 0, el: 58, dist: 26 }, lit: 'connectors', look: {}, scene: 'connect',
    fig: "Conectivos entre as frases",
  },
  {
    kicker: '4.10 · culturally relevant expressions', title: "Palavras emprestadas, estilo japonês", sub: "encurtadas, combinadas e feitas no Japão",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. In technology most of them are loanwords that Japanese has made its own.</p>
      <p>Long loanwords are clipped, often to four kana: the figure keeps the red pieces and drops the rest. ${M.LOAN.map(l => `${ja(l.parts.join(''))} → ${ja(l.to)} (${l.from})`).join('; ')}.</p>
      <table class="data">${M.MORELOAN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Some are made in Japan from English parts and mean nothing in English (${ja('コンセント')}), so say them in Japanese, not as English. In a presentation the natural word is the clipped one: ${ja('パソコン')}, not ${ja('パーソナルコンピューター')}; ${ja('スマホ')} in speech, ${ja('スマートフォン')} in a formal article.</p>`,
    cam: { target: [ST.loan, 0.6, 0], az: 0, el: 46, dist: 26 }, lit: 'l0', look: {}, scene: 'loan',
    fig: "Palavras longas, encurtadas",
  },
  {
    kicker: '4.11 · correspondence', title: "Um e-mail de um amigo", sub: "kanji no contexto, em escrita informal",
    body: `
      <p class="lede">Correspondence on the reading part can be casual, between friends, and a question will ask what a word means in it.</p>
      <p>An email written for Atlas (the people are hypothetical). ${ja(`件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>Line ${M.MAIL.target + 1} (red): ${ja(M.MAIL.word)} sits after ${ja('競技で')} (in the event) and before an exclamation mark, and the next line says the hard work paid off. So it is a result, and a good one: ${M.MAIL.en} (${ja(rb(M.MAIL.word, M.MAIL.read))}). Line ${M.MAIL.other + 1} (blue): ${ja(M.MAIL.word2)} is where they worked every evening; ${ja('部')} is the club of ${ja('部活')}, ${ja('室')} a room: ${M.MAIL.en2}.</p>
      <p>Notice the register: plain forms and ${ja('よ')}, ${ja('ね')}, ${ja('な')} at the ends of sentences. That is how friends write; a question on tone or relationship can turn on it.</p>`,
    cam: { target: [ST.mail, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "Duas palavras, lidas pelo contexto",
  },
  {
    kicker: '4.12 · the Project Presentation', title: "A Apresentação do Projeto", sub: "três fatores, e a perspectiva por baixo deles",
    body: `
      <p class="lede">No dia da prova, você apresenta o projeto do curso que pesquisou: ${M.PRES.prep} minutos para se preparar com sua Referência Pessoal do Projeto, depois ${M.PRES.talk} minutos gravados. Vale ${M.PRES.weight}% da prova (${M.PRES.points} pontos).</p>
      <p>O CED pede que você explique ‘pelo menos três fatores com detalhes relevantes’ e mostre ‘a relação entre as perspectivas culturais e os produtos/práticas culturais’. Um formato que faz as duas coisas, desdobrado parte por parte na figura:</p>
      <table class="data">${M.PRES.parts.map(p => row([ja(p.ja), p.en])).join('')}</table>
      <p>Cite ao longo da fala: ${ja('〜によると')} (segundo …), ${ja('資料1によると、…')}. Use ${ja('です・ます')} do início ao fim; é uma apresentação para uma plateia. As linhas do critério, em pontos:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => row([r, `${n}`])).join('')}</table>`,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'parts', look: {}, scene: 'pres',
    fig: "Introdução, três fatores, conclusão",
  },
  {
    kicker: '4.13 · delivery', title: "Seis minutos", sub: "como usar o tempo de preparação e da fala",
    body: `
      <p class="lede">The task runs on a clock: the figure fills ${M.PRES.prep} minutes of preparation (blue), then ${M.PRES.talk} of talking (red).</p>
      <ul>
        <li><b>Preparing:</b> number your three factors on the reference, with one example and one source for each; write the opening sentence out.</li>
        <li><b>Talking:</b> about a minute for the introduction and the first factor, a minute for the other two, the last half minute for the perspective. Running short costs task-execution points; running out of time costs the conclusion.</li>
        <li><b>Delivery</b>: an even pace and natural intonation. Pausing between parts is fine; filling gaps with ${ja('えーと')} once or twice is natural, every sentence is not.</li>
      </ul>
      <p>Then the Project Q&A follows: four questions, 40 seconds each. Chapter 1 has a practice set.</p>
      ${one('私の発表のテーマは、日本の防災です。三つの点からお話しします。', "Ouça: uma abertura")}`,
    cam: { target: [ST.clock, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'talk', look: {}, scene: 'clock',
    fig: "Três minutos para preparar, três para falar",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Honshu central, de Tóquio a Osaka: o corredor que o Shinkansen Tokaido atende.", facts: () => [['opened', `1 de outubro de ${M.OPENED}`]] },
  line: { text: "O Shinkansen Tokaido, a primeira ferrovia de alta velocidade do mundo.", facts: s => [['line', `${M.KM} km`], ['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).grow)}%`]] },
  stations: { text: "Quatro de suas estações.", facts: () => M.STATIONS.map(s => [s.name, s.ja]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `O ${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  ...Object.fromEntries(M.COUNTERS.map((c, i) => [`c${i}`, { text: `${c.c} (${c.read}): ${c.for}.`, facts: s => { const n = M.countU(M.U(s, 'count')).n; return [['counted', n ? c.reads[n - 1] : "nenhum ainda"]]; } }])),
  number: { text: "123,456,789, agrupado de quatro em quatro a partir da direita, como o japonês lê.", facts: () => [["Japonês", M.jaNum(123456789)]] },
  breaks: { text: "万 (dez mil) e 億 (cem milhões): as quebras a cada quatro dígitos.", facts: () => [['10,000', '一万'], ['100,000,000', '一億']] },
  den: { text: `${M.DEN.k} (${M.DEN.read}): ${M.DEN.en}. Mantém esse significado dentro de toda palavra que começa.`, facts: () => [['words', M.COMPOUNDS.map(c => c.w).join(' · ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`k${i}`, { text: `${c.w} (${c.read}): ${c.en}.`, facts: () => [['parts', `電 + ${c.part} (${c.pen})`]] }])),
  chart: { text: `Uma pesquisa com ${M.SURVEY.n.toLocaleString('en-US')} alunos (hipotética): tempo diário de uso do celular.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "A linha que o relatório destaca: perto de um aluno em cada cinco usa o celular quatro horas por dia ou mais.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["2 horas ou mais", `${M.OVER2}%`]] },
  radio: { text: "A fonte de áudio: um repórter e um aluno, escrito para o Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  guide: { text: "Recarregar um cartão IC de transporte: cinco passos, em ordem.", facts: s => { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return [['step', k < 0 ? "entre os passos" : `${k + 1}: ${M.STEPS[k].en}`]]; } },
  board: { text: "A forma potencial: os verbos em u trocam u por e e acrescentam る; os verbos em ru acrescentam られる; する e 来る são irregulares.", facts: s => { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return [[v.v, v.p]]; } },
  ...Object.fromEntries(M.ADVICE.map((a, i) => [`ad${i}`, { text: `${a.words.join('')}: ${a.en}`, facts: () => [['form', a.form]] }])),
  sentences: { text: "Uma fala curta de cinco frases, desenhada como barras pelo comprimento.", facts: () => [['sentences', `${M.SENTS.length}`]] },
  connectors: { text: "Os conectivos que unem as frases: cada um diz como a seguinte se relaciona com a anterior.", facts: () => M.CONNECT.map(c => [c.c, c.en]) },
  ...Object.fromEntries(M.LOAN.map((l, i) => [`l${i}`, { text: `${l.to}, encurtado de ${l.parts.join('')} (${l.from}).`, facts: () => [['kept', l.keep.map(k => l.parts[k]).join(' + ')]] }])),
  mail: { text: "Um e-mail entre amigos, escrito para o Atlas: formas simples e informais.", facts: () => [[M.MAIL.word, M.MAIL.en], [M.MAIL.word2, M.MAIL.en2]] },
  parts: { text: "A apresentação em cinco partes: uma introdução, três fatores, uma conclusão que nomeia a perspectiva.", facts: s => { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.PRES.parts[k].ja]]; } },
  clock: { text: "Os seis minutos da tarefa.", facts: s => [['minute', M.clockU(M.U(s, 'clock')).toFixed(1)]] },
  prep: { text: "Preparação: três minutos, com sua Referência Pessoal do Projeto.", facts: () => [['minutes', `${M.PRES.prep}`]] },
  talk: { text: "A apresentação: três minutos, gravada.", facts: () => [['minutes', `${M.PRES.talk}`], ['points', `${M.PRES.points}`]] },
};
