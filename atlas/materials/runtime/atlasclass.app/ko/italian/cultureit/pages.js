// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian is set inside lang="it" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Leopardi's (public domain; source in model.js); every other Italian
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const one = (t, label = "듣기", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="it">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "2장", title: "언어와 문화", sub: "언어가 그것을 쓰는 사람들을 어떻게 품는가",
    body: `
      <p class="lede">Unit 2 is about how language and culture shape each other. Italian is a good place to see it: a national language that is younger, as an everyday spoken language, than the country’s regional languages.</p>
      <p>The figure maps where Italian lives and what lives beside it:</p>
      <ul>
        <li><b>Italy</b> (red): Italian is the national language. Most Italians also know a regional language or dialect (${it('dialetto')}): Neapolitan, Sicilian, Venetian, Lombard and many more, which grew from Latin alongside Tuscan, the dialect that became standard Italian.</li>
        <li><b>Italian beyond Italy</b> (small red tiles): it is one of Switzerland’s national languages, the language of the canton of Ticino and of valleys of Graubünden, and it is co-official in the coastal towns of Slovene Istria and in Croatia’s Istria County. It is also an official language of San Marino and of Vatican City.</li>
        <li><b>Beside Italian</b> (blue): in South Tyrol (${it("Alto Adige")}) German is co-official, and in the Aosta Valley French. Italian law (Law 482 of 1999) protects twelve historical minority languages, from ${it('sarda')} and ${it('friulana')} to ${it('albanese')} and ${it('greca')}.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Italian’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 120 }, lit: 'general', look: {}, scene: 'map',
    fig: "이탈리아어가 쓰이는 곳",
  },
  {
    kicker: '2.1 · tu and Lei', title: "거리로서의 어투", sub: "세 듣는 사람에게 같은 질문",
    body: `
      <p class="lede">어체는 상대에게 얼마나 격식을 차리는가이며, 이탈리아어에서는 동사에 들어 있습니다. 그림은 이를 거리로 그립니다.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="it">${x.form}</td><td lang="it">${x.it}</td></tr>`).join('')}</table>
      <p>같은 질문, 3가지 거리. 친구에게는 간격이 작습니다. ${it('tu')}, ${it('vieni')}. 나이 든 이웃에게는 간격이 벌어집니다. ${it("Lei")}는 3인칭 동사(${it('viene')})를 취하며, <i>그녀</i>에 쓰는 형태와 같습니다. 교장에게는 간격이 다시 벌어지며, ${it("Lei")} 위에 직함(${it('professoressa')})이 붙습니다.</p>
      <p>격식을 차려 글을 쓸 때는 ${it("Lei")}와 그 대명사(${it("La ringrazio")}, ${it("Le scrivo")})를 대문자로 씁니다. 지면에서 존중을 나타내는 표시입니다.</p>
      <p>어체는 읽을 때도 증거가 됩니다. 독자에게 ${it('tu')}(${it("Sei appena arrivato…?")})로 말하는 글은 젊은이나 또래를 겨냥한 것이고, ${it("Lei")}(${it("Gentile cliente, La informiamo che…")})를 쓰는 글은 격식 있으며 흔히 기업이나 기관의 것입니다. 의도된 독자에 관한 문항(${it("A chi si rivolge il testo?")})은 <i>당신</i>의 형태로 답이 나오는 경우가 많습니다.</p>
      <p>${it("Lei")}에서 ${it('tu')}로 넘어가는 것은 그 자체로 작은 사건입니다. ${it("Diamoci del tu!")}(tu를 쓰자)는 대개 나이가 많거나 지위가 높은 쪽이 제안합니다.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "간격이 어투입니다",
  },
  {
    kicker: '2.2 · tu Lei voi and Loro', title: "'당신'을 말하는 4가지 방법", sub: "한 사람 또는 여러 사람, 가깝거나 격식 있게",
    body: `
      <p class="lede">이탈리아어에는 <i>당신</i>을 뜻하는 형태가 4가지 있고 모두 알아볼 수 있어야 하지만, 거의 모든 일은 2가지가 합니다.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v}</th>`).join('')}<th>쓰임</th></tr>${M.YOU.map((y, r) => `<tr><td lang="it">${y}</td>${M.FORMS[r].map(f => `<td lang="it">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Lei")}와 ${it("Loro")}는 3인칭 형태를 취합니다. 이들이 문법상 여성인 경칭(<i>귀하</i>)에서 시작했기 때문입니다.</li>
        <li>집단에는 가게나 사무실에서도 오늘날 ${it('voi')}가 일반적인 형태입니다. ${it("Signori, cosa prendete?")} ${it("Loro")}는 매우 격식 있는 서비스 상황에 남아 있습니다. ${it("I signori desiderano?")}</li>
        <li>남부의 일부 지역에서는 나이 든 화자들이 한 사람을 공손하게 부를 때 아직도 ${it('voi')}를 쓰는데, 표준 이탈리아어는 이 형태를 ${it("Lei")}로 바꾸었습니다. 나폴리가 배경인 영화에서 들을 수 있습니다.</li>
      </ul>
      <p>자신이 말하고 쓸 때는 상황에 맞게 ${it('tu')} 또는 ${it("Lei")}를 고르고, 그에 딸린 동사와 대명사를 유지하세요(${it('ti')}는 ${it('tu')}와, ${it("La, Le")}는 ${it("Lei")}와). 답 중간에 바꾸는 것은 채점 기준이 눈여겨보는 오류입니다.</p>
      ${one("Scusi, signora, Lei sa dov’è la fermata dell’autobus? Grazie mille, è molto gentile.", "듣기: 낯선 사람에게 Lei")}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'you', look: {}, scene: 'vos',
    fig: "4가지 형태, 한 줄에 하나씩",
  },
  {
    kicker: '2.3 · the intended audience', title: "누구를 위한 글인가?", sub: "기사와 차트",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="it">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${it("Sei appena arrivato a Napoli con l’Erasmus?")} It speaks to an exchange student, as ${it('tu')}, and gives practical advice. Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost every student (${M.CHART.rows[0][1]}%) uses ${it("Lei")} with professors, and almost none (${M.CHART.rows[4][1]}%) with classmates, which is the article’s rule, measured. The middle rows are where the choice is a judgment.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "독자를 밝히는 줄",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "두 가지 관점", sub: "오디오 보고서",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "보도 듣기", kind: 'report' })}
      <p>A radio report written for Atlas: should Italian say ${it('riunione')} or ${it('meeting')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${it(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${it("Non sono affatto preoccupata")} and ${it("più vivo che mai")}; the writer says ${it("Io invece sono preoccupato")} and ${it("È solo pigrizia")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${it("l’importante è farsi capire da tutti")}).</p>
      <p>The debate is real in Italy: English words fill offices and advertising, and the Accademia della Crusca, the Florentine academy founded in the sixteenth century to watch over the language, regularly proposes Italian alternatives.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${it("ottimista, preoccupato, critico, entusiasta, indifferente, nostalgico, ironico, obiettivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "두 관점, 하나의 끈",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "시의 어조", sub: "Leopardi, L’infinito",
    body: `
      <p class="lede">문학 텍스트는 읽기 문항 유형의 하나로, 시, 이야기, 장면이 나옵니다. 어조 문항은 목소리가 무엇을 느끼는지를 묻고, 그 증거는 단어만큼이나 형식에도 있습니다.</p>
      ${verse(M.POEM.lines)}
      <p>자코모 레오파르디(1798–1837)는 1819년 마르케에 있는 고향 레카나티에서 이 15행을 썼으며, 이탈리아 학교에서 가장 많이 공부하는 시행에 속합니다. 시인은 외딴 언덕(${it("ermo colle")})에서 지평선을 가리는 울타리(그림의 파랑) 뒤에 앉아 있습니다. 볼 수 없기에 그는 상상합니다. 끝없는 공간, 인간을 넘어선 침묵, 영원을. 생각은 그 광대함 속에 잠기고, ${it("il naufragar m’è dolce in questo mare")}: 이 바다에서 난파하는 것은 그에게 달콤합니다(빨강).</p>
      <p>어조는 차분한 애정(${it("Sempre caro mi fu")})에서 두려움의 순간(${it("il cor non si spaura")}: 마음이 거의 겁에 질립니다)을 지나 달콤한 항복으로 움직입니다. 형식도 도움이 됩니다. 문장이 행 끝을 넘어 이어지므로(${it("interminati / Spazi")}) 독자도 모든 한계를 지나 계속 나아갑니다.</p>
      <p>시에서 만나게 될 옛 형태: ${it('cuore')} 대신 ${it('cor')}, ${it('pensiero')} 대신 ${it('pensier')}, ${it('vado')} 대신 ${it('vo')}. 알아볼 수는 있어야 하지만 직접 쓰지는 마세요.</p>`,
    cam: { target: [ST.poem, 3.8, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "울타리와 그 너머의 바다",
  },
  {
    kicker: '2.6 · passato prossimo and imperfetto', title: "이야기하기", sub: "장면은 imperfetto로, 사건은 passato prossimo로",
    body: `
      <p class="lede">이탈리아어 이야기는 두 가지 과거 시제를 함께 씁니다. ${it('imperfetto')}는 장면을 그리고, ${it("passato prossimo")}는 줄거리를 움직입니다.</p>
      ${passage(M.STORY.map(x => x.it))}
      ${one(M.STORY.map(x => x.it).join(' '), "이야기 듣기")}
      <p>그림의 시간선에서 imperfetto는 구간(파랑)입니다. ${M.STORY.filter(x => x.span).map(x => it(x.verb)).join(', ')}는 진행 중이었고 시작이나 끝이 보이지 않습니다. passato prossimo는 말뚝(빨강)입니다. ${M.STORY.filter(x => x.at !== undefined).map(x => it(x.verb)).join(', ')}는 장면 안에서 차례로 일어났습니다.</p>
      <ul>
        <li><b>Imperfetto</b>: 배경, 묘사, 시간과 날씨(${it("era, faceva freddo")}), 진행 중이던 일(${it('riempiva')}), 예전에 되풀이되던 일.</li>
        <li><b>Passato prossimo</b>: 차례로 일어난 완결된 사건, 특히 ${it('all’improvviso')} 뒤에서.</li>
      </ul>
      <p>지역에 관한 참고: 서사적인 글과 남부 대부분(시칠리아, 칼라브리아)의 일상 대화에서는 같은 사건을 ${it("passato remoto")}로 이야기합니다. ${it("suonò il campanello, mio zio aprì la porta")}. 문학 텍스트에서 읽게 되겠지만, 직접 말하고 쓸 때는 최근의 사건에 passato prossimo가 언제나 맞습니다.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "구간과 말뚝",
  },
  {
    kicker: '2.7 · forming the past', title: "과거 만들기", sub: "festeggiare, 그리고 avere와 essere의 선택",
    body: `
      <p class="lede">표는 규칙 동사 하나를 두 과거 시제로, 인칭별로 활용합니다.</p>
      <table class="data"><tr><th></th><th lang="it">passato prossimo</th><th lang="it">imperfetto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.PERF[i]}</td><td lang="it">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <p>passato prossimo는 현재 시제 조동사와 과거 분사(${it("-are → -ato, -ere → -uto, -ire → -ito")}), 두 단어입니다. 어려운 것은 조동사입니다.</p>
      <ul>
        <li>대부분의 동사는 ${it('avere')}를 취합니다: ${it("ho festeggiato, abbiamo mangiato")}.</li>
        <li>이동이나 상태 변화를 나타내는 동사와 재귀 동사는 ${it('essere')}를 취하고, 이때 분사는 형용사처럼 주어와 일치합니다. ${M.ESSERE.slice(0, 3).map(it).join('; ')}… ${it("Mia cugina è arrivata; i nonni sono partiti.")}</li>
        <li>흔한 불규칙 분사: ${it("fatto, detto, preso, aperto, scritto, visto, venuto, stato")}.</li>
      </ul>
      <p>각 시제를 알려 주는 단어:</p>
      <table class="data"><tr><td>passato prossimo</td><td lang="it">${M.CUES.perfect.join(', ')}</td></tr><tr><td>imperfetto</td><td lang="it">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>표지는 도움이 되지만 뜻이 결정합니다. ${it("Ogni anno festeggiavamo la Befana dai nonni, ma quell’anno l’abbiamo festeggiata a Milano.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Ho festeggiato, festeggiavo",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "관용 표현", sub: "말 그대로보다 더 많은 뜻을 가진 표현",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="it">${d.it.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>${it("In bocca al lupo")} comes with its own answer: you don’t say ${it('grazie')}, you say ${it('Crepi!')} (may the wolf die). Knowing the reply is the culturally relevant part.</p>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${it("Sono al verde")}: I am at the green?), look for the figurative one.</p>
      <p>Everyday words change with the region’s own language. One word, <i>boy</i>:</p>
      <table class="data">${M.BOY.map(([e, w]) => `<tr><td lang="it">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${it("Sono al verde")} is fine with friends and out of place in an argumentative essay, where ${it("senza dubbio")} or ${it("vale la pena sottolineare che")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 44 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "관용 표현 다섯 개를 하나씩",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "하나의 사물, 세 가지 단어", sub: "이탈리아와 스위스 곳곳의 이탈리아어",
    body: `
      <p class="lede">이탈리아어는 지역 어휘를 가진 하나의 언어입니다. 시험 자료는 이탈리아어권 곳곳에서 나오므로, 같은 것이 한 세트의 두 자료에서 서로 다른 이름으로 나올 수 있습니다.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="it">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>경계는 선명하지 않지만(로마는 ${it('cocomero')}, 밀라노는 ${it('anguria')}라고 하며 둘 다 어디서나 통합니다), 화자가 쓰는 단어로 그가 어디서 자랐는지 알 수 있는 경우가 많습니다.</p>
      <p>티치노의 스위스 이탈리아어에는 독일어와 프랑스어의 영향을 받은 고유한 일상 단어가 있습니다.</p>
      <table class="data"><tr><th>티치노</th><th>이탈리아</th><th></th></tr>${M.SWISS.map(([a, b, c]) => `<tr><td lang="it">${a}</td><td lang="it">${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>지역 단어는 실수가 아닙니다. CED는 '목표 언어의 다양한 화자'를 이해하라고 합니다. 직접 쓸 때는 표준 단어를 쓰고, 단어를 전혀 모를 때는 풀어서 설명하세요(우회 표현, 1장).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "한 줄씩",
  },
  {
    kicker: '2.10 · written conventions', title: "바르게 쓰기", sub: "강세 표시, 아포스트로피, 소문자",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${it(M.MARKS.wrong.join(' '))} → ${it(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${it(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents fall on the last syllable only</b>, and mostly grave: ${it("città, però, più, virtù")}. A few words ending in ${it('-ché')} take the acute: ${it("perché, poiché, benché")}; so do ${it('né')} and ${it('sé')}.</li>
        <li><b>Accents that tell words apart</b>: ${it('è/e')} (is/and), ${it('là/la')}, ${it('lì/li')}, ${it('sì/si')}, ${it('dà/da')}.</li>
        <li><b>Apostrophes</b>: ${it('un’amica')} but ${it("un amico")}; ${it('po’')} (a little) takes an apostrophe, not an accent; and ${it("qual è")} never has one.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${it("il lunedì, a giugno, l’italiano, gli svizzeri")}. Countries and cities stay capitalized.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents and apostrophes takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 38 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "표시 하나씩",
  },
  {
    kicker: '2.11 · organization', title: "짜임새 있는 에세이", sub: "문단과 그것을 잇는 말",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="it">${e.it}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="it">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${it('inoltre')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "5개 문단을 나눠 보기",
  },
  {
    kicker: '2.12 · integrating sources', title: "자료 엮어 넣기", sub: "각 자료를 주장에 연결하기",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay asks you to use all three of its sources (${it("Fonte 1, 2, 3")}).</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="it">${x.name} (${x.kind})</td><td lang="it">${x.claim}</td><td lang="it">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: the prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${it("Questo dimostra che…")}, ${it('Quindi…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${it("Anche se la Fonte 2 afferma che…, …")}).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "주장에 연결된 자료",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "문화 비교", sub: "관습과 기념일",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="it">${M.COMPARE.left}</th><th lang="it">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="it">${r.l}</td><td lang="it">${r.r}</td></tr>`).join('')}</table>
      <p>The Befana comes on the night before Epiphany, January 6: an old woman on a broomstick who fills the stockings of good children with sweets and leaves the naughty ones a lump of coal, today usually made of sugar. A proverb says the day closes the holidays: ${it("L’Epifania tutte le feste porta via")}.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions bring children gifts from a visitor who comes in the night; in Italy the season of celebration runs on to January 6. A comparison sentence: ${it("In Italia i bambini aspettano la Befana il 6 gennaio, mentre negli Stati Uniti aprono i regali il 25 dicembre; in tutti e due i paesi, però, la notte prima è la più attesa.")}</p>
      <p>Useful structures: ${it("mentre, invece, come, a differenza di, sia … sia, più … di")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "행마다 연결한 두 기념일",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "종이 부조로 만든 이탈리아와 이웃 나라들. 이탈리아어는 이탈리아 전역과 국경 너머에서 쓰이고, 다른 언어들이 그 곁에 나란히 있습니다.", facts: () => [["이탈리아에서 보호받는 소수 언어", `${M.MINORITIES.length}`]] },
  general: { text: "이탈리아: 이탈리아어는 국어이며, 많은 지역 언어와 방언이 그 곁에 있습니다.", facts: () => [["소수 언어(1999년 법 482호)", M.MINORITIES.join(', ')]] },
  partial: { text: "이탈리아 밖의 이탈리아어: 스위스의 국어(티치노와 그라우뷘덴의 계곡들), 이스트리아(슬로베니아와 크로아티아)에서는 공동 공용어.", facts: () => [['places', `${M.AREAS.ticino.name}; ${M.AREAS.istria.name}`]] },
  other: { text: "제2 공용어가 있는 이탈리아의 두 지역: 남티롤은 독일어, 아오스타 계곡은 프랑스어.", facts: () => [[M.AREAS.bolzano.it, M.AREAS.bolzano.other], [M.AREAS.aosta.it, M.AREAS.aosta.other]] },
  pair: { text: "화자와 청자: 둘 사이의 거리가 어투이며, 청자가 누구인지에 따라 정해집니다.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "parlare, prendere, essere의 현재 시제에서 '당신'을 뜻하는 형태.", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Atlas를 위해 나폴리에 도착하는 교환 학생들에게 쓴 기사: 첫 줄이 독자를 밝힙니다.", facts: () => [['audience', "tu로 말을 거는 에라스무스 학생들"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas를 위해 쓴 음성 보도의 두 관점과 둘이 공유하는 한 가지 점(빨간 연결선).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["그들은 동의합니다", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. 파랑: 지평선을 가리는 언덕과 울타리, 빨강: 무한 속에 잠기는 생각.`, facts: () => [['tone', "차분함, 그다음 경외, 그다음 달콤한 항복"], ['written', `${M.POEM.year}`]] },
  timeline: { text: "시간선 위의 어느 저녁, Befana 전날 밤.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "장면, imperfetto로: 진행되고 있던 일, 시작이나 끝이 보이지 않음.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.it]) },
  events: { text: "사건, passato prossimo로: 완결된 것들, 차례대로.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.it]) },
  pastboard: { text: "passato prossimo와 imperfetto로 쓴 Festeggiare.", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PERF[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.it.join(' ')}: 단어 그대로 “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "하나의 것, 세 단어: 이탈리아의 북부, 중부, 남부.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "서둘러 입력한 문장을 규칙 하나씩 고친 모습.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "각 문단이 연결어로 시작하는 에세이.", facts: () => M.ESSAY.map(e => [e.part, e.it]) },
  srcs: { text: "세 자료가 각각 뒷받침하는 주장에 연결되고 인용됩니다.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `문화 비교: ${M.COMPARE.left}와(과) ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
