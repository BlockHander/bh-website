// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the guidance, the audio scripts) is written
// for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced through
// listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "4장", title: "과학과 기술", sub: "사회는 어떻게 짓고, 연결하고, 대비하는가",
    body: `
      <p class="lede">Unit 4 asks what drives innovation, how technology changes the ways people connect, and what it does to a society.</p>
      <p>The figure draws one answer across the map. On October 1, ${M.OPENED}, the Tokaido Shinkansen opened between ${M.STATIONS.map(s => ja(rb(s.ja, s.read))).filter((_, i) => i === 0 || i === 3).join(' and ')}, ${M.KM} km of new line through ${M.STATIONS.slice(1, 3).map(s => ja(s.ja)).join(' and ')}, nine days before the Tokyo Olympics. It was the world’s first high-speed railway, and the fastest trains now cover it in under two and a half hours.</p>
      <p>Unit 4’s learning objectives are the ones for reading and listening to technical material: the meaning of words from context (a kanji you know inside a word you don’t), and connecting information across sources (a chart and a report). For speaking and writing: culturally relevant expressions, register, explaining with examples and cohesive devices. Its free-response tasks are the Project Presentation and the Project Q&A.</p>
      <p>The CED’s recommended contexts for the unit: innovations and emerging technologies, personal technology and communication, science in everyday life, and the societal impacts of science and technology.</p>`,
    cam: { target: [ST.map + 1, 0, -2], az: 0, el: 60, dist: 46 }, lit: 'line', look: {}, scene: 'map',
    fig: "도쿄에서 신오사카까지",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "일어나기 전에 대비하기", sub: "조기 경보와 훈련",
    body: `
      <p class="lede">일본은 네 개의 지각판이 만나는 곳에 있으며, 지진을 둘러싼 일본의 기술과 습관은 산물과 관행이 관점 위에 서 있음을 보여 주는 분명한 사례입니다.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>산물</b>(파랑): ${M.EEW}년부터 일본 기상청은 강한 흔들림이 오기 몇 초 전에 휴대전화, TV, 라디오에 닿는 경보인 ${ja(rb('緊急地震速報', 'きんきゅうじしんそくほう'))}을(를) 방송해 왔습니다. <b>관행</b>: ${ja(rb('防災訓練', 'ぼうさいくんれん'))}, 학교와 동네에서 하는 훈련으로, 많은 훈련이 ${ja('9月1日')}, ${ja(rb('防災の日', 'ぼうさいのひ'))}(방재의 날)에 열립니다. ${M.BOUSAI.year}년 간토 대지진을 기념하는 날입니다.</p>
      <p><b>관점</b>(빨강)이 둘 모두를 이해되게 만듭니다. 미리 대비하고, 서로에게 책임을 진다는 것입니다. 경보를 언급하는 발표는 산물을 설명한 것이고, 동네 전체가 함께 훈련하는 이유를 설명하는 발표는 관점을 보여 준 것입니다.</p>
      ${one('地震です。机の下に入ってください。', "들어 보기: 훈련이 가장 먼저 하는 말")}
    `,
    cam: { target: [ST.ppp, 1.2, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 선 훈련",
  },
  {
    kicker: '4.2 · counters', title: "사물 세기", sub: "조수사는 모양에 따라 달라진다",
    body: `
      <p class="lede">일본어는 조수사로 셉니다. 숫자에 사물의 종류를 나타내는 말을 붙입니다. 도표와 기술 문헌에는 조수사가 가득합니다.</p>
      <table class="data"><tr><th>조수사</th><th>대상</th><th>1 · 2 · 3 · 4 · 5</th></tr>${M.COUNTERS.map(c => row([ja(rb(c.c, c.read)), c.for, ja(c.reads.join('・'))])).join('')}</table>
      <p>그림에서는 각 줄이 사물을 하나씩 더하고 읽는 법이 뒤따릅니다. 소리가 바뀌는 읽기는 빨갛게 변합니다. 이런 변화는 조수사의 의미가 아니라 소리를 따릅니다. 1, 6, 8, 10은 <i>h</i>, <i>k</i>, <i>s</i>, <i>t</i> 앞에서 작은 ${ja('っ')}(으)로 줄어드는 경향이 있고(${ja('いっぽん')}, ${ja('いっこ')}), 3 뒤에서는 <i>h</i>가 흔히 탁음이 됩니다(${ja('さんぼん')}).</p>
      <ul>
        <li>${ja('パソコンが三台あります。')} 컴퓨터가 3대 있습니다.</li>
        <li>${ja('チケットを二枚ください。')} 표 2장 주세요.</li>
        <li>특별한 조수사가 없으면 고유어 계열 ${ja('ひとつ、ふたつ、みっつ、よっつ、いつつ')}(10까지)을 쓰며, 거의 무엇에나 맞습니다.</li>
      </ul>
      <p>순서는 명사, 조사, 숫자+조수사, 동사입니다. ${ja('ペンを二本買いました')}이며, “two pens”를 앞에 두지 않습니다.</p>
    `,
    cam: { target: [ST.count, 0.6, 0], az: 0, el: 50, dist: 30 }, lit: 'c0', look: {}, scene: 'count',
    fig: "조수사별로 센 사물",
  },
  {
    kicker: '4.3 · numbers in charts', title: "큰 수", sub: "네 자리씩 묶기: 万와 億",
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
    kicker: '4.4 · words in context', title: "아는 한자, 모르는 단어 속에서", sub: "복합어의 구성 요소로 뜻 알아내기",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Japanese the best cue is often inside the word.</p>
      <p>Most technical words are compounds of two kanji, and each kanji keeps its meaning. Know ${ja(rb(M.DEN.k, M.DEN.read))} (${M.DEN.en}), and a whole family of words opens. The figure lights them one at a time:</p>
      <table class="data">${M.COMPOUNDS.map(c => row([ja(rb(c.w, c.read)), `電 + ${ja(c.part)} (${c.pen})`, c.en])).join('')}</table>
      <p>The meaning of a compound is a guess you check against the sentence. ${ja('電池')} is “electricity pond”: a store of electricity, a battery. In ${ja('スマホの電池がなくなった')}, a phone’s battery running out is the only reading that fits.</p>
      <p>The exam asks exactly this. The CED’s sample set ends: ‘In paragraph 3, what does the kanji 寮 mean?’ (dormitory). Use the kanji’s parts, the kana around it and the sentence’s situation; you rarely need the dictionary meaning.</p>`,
    cam: { target: [ST.kanji, 0.6, 0.6], az: 0, el: 56, dist: 22 }, lit: 'den', look: {}, scene: 'kanji',
    fig: "한자 하나, 단어 넷",
  },
  {
    kicker: '4.5 · connecting sources', title: "음성과 도표", sub: "휴대전화 사용 시간 조사와 그에 대한 보도",
    body: `
      <p class="lede">Connect information within or across sources. In an Audio and Chart set the last questions ask what the two sources say together.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <p>Connect them. The report’s ${ja('二時間以上')} (two hours or more) is the sum of the last three rows, ${M.OVER2}%: ${ja('七割を超える')}, over seven in ten. Its ${ja('五人に一人近く')} (close to one in five) is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. What only the audio gives: the expert’s worry about sleep, and the student who studies on her phone but puts it outside her room at eleven.</p>
      <p>Words for ranges: ${ja('未満')} (under, not including), ${ja('以上')} (or more), ${ja('以下')} (or less), ${ja('〜を対象にした')} (aimed at, taken among).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 말하는 막대",
  },
  {
    kicker: '4.6 · instructional guidance', title: "지시 따라 하기", sub: "발권기, 단계별로",
    body: `
      <p class="lede">듣기 영역의 지시 안내(Instructional Guidance)는 단계를 순서대로 알려 주고, 문제는 한 단계, 순서, 또는 조건을 묻습니다.</p>
      <p>교통카드(IC카드) 충전 안내 방송(Atlas를 위해 씀):</p>
      ${say(M.GUIDE, "안내 방송 듣기", 'announcement')}
      <table class="data">${M.STEPS.map((s, i) => row([`${i + 1}`, ja(s.ja), s.en])).join('')}</table>
      <p>단계의 순서를 알려 주는 말에 귀를 기울이세요. ${ja('まず')}(먼저), ${ja('次に')}(다음에), ${ja('それから')}(그러고 나서), ${ja('最後に')}(마지막으로). 요청형 ${ja('〜てください')}은(는) 해야 할 일마다 붙고, ${ja('〜ないでください')}은(는) 하지 말아야 할 단 하나에 붙습니다(${ja('忘れないでください')}, 카드를 잊지 마세요).</p>
      <p>끝에 덧붙는 추가 사실은 단골 문제입니다. ${ja('一万円札も使えます')}, 만 엔 지폐도 쓸 수 있습니다. 그것을 나르는 말이 ${ja('も')}(또한)입니다.</p>
    `,
    cam: { target: [ST.steps, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'guide', look: {}, scene: 'steps',
    fig: "순서대로 5단계",
  },
  {
    kicker: '4.7 · the potential form', title: "할 수 있게 해 주는 것", sub: "~할 수 있다: 〜える, 〜られる, できる",
    body: `
      <p class="lede">기술은 그것이 가능하게 하는 일로 설명되며, 일본어에는 이를 위한 동사형인 가능형이 있습니다.</p>
      <table class="data"><tr><th>부류</th><th>방법</th></tr>${Object.entries(M.GROUP).map(([k, v]) => row([k === 'irr' ? 'irregular' : `${k}-verbs`, ja(v)])).join('')}</table>
      <p>표는 동사(파랑)를 하나씩 가능형(빨강)으로 바꿔 줍니다.</p>
      <table class="data">${M.POT.map(p => row([ja(p.v), ja(p.p), p.en])).join('')}</table>
      <ul>
        <li>할 수 있는 대상에는 보통 ${ja('が')}이(가) 붙습니다. ${ja('このアプリで日本語の新聞が読めます')}. 이 앱으로 일본 신문을 읽을 수 있습니다.</li>
        <li>가능형 자체가 ru동사입니다. ${ja('読めない')}(읽을 수 없다), ${ja('読めました')}(읽을 수 있었다).</li>
        <li>말할 때는 ${ja('見られる')}이(가) 흔히 ${ja('見れる')}(으)로 줄지만, 시험에서는 온전한 형태를 쓰세요.</li>
      </ul>
    `,
    cam: { target: [ST.pot, 0, 0.4], az: 0, el: 56, dist: 26 }, lit: 'board', look: {}, scene: 'pot',
    fig: "동사별로 할 수 있는 일",
  },
  {
    kicker: '4.8 · giving advice', title: "~하는 편이 좋아요", sub: "〜たほうがいい와 〜ないほうがいい",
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
    fig: "ほうがいい 앞에서, 하라와 하지 말라",
  },
  {
    kicker: '4.9 · cohesive devices', title: "문장 잇기", sub: "まず, それに, しかし, だから",
    body: `
      <p class="lede">Use a variety of cohesive devices. The organization rows of every free-response rubric look for them.</p>
      <p>In the figure five sentences of a short talk lie as bars, and a connector (red) drops in front of each of the last four:</p>
      <table class="data">${M.CONNECT.map(c => row([ja(c.c), c.en, c.does])).join('')}</table>
      <p>${ja('まず、スマホは便利です。それに、勉強にも使えます。しかし、使いすぎると、よく眠れません。だから、夜は使わないほうがいいと思います。')}</p>
      <p>Other devices count too: ${ja('たとえば')} (for example), ${ja('一方')} (on the other hand), ${ja('つまり')} (in short), ${ja('その結果')} (as a result), and the conjunctions inside a sentence, ${ja('〜が')} (but), ${ja('〜ので')} (because). The rubric’s top score asks for ‘a variety’: the same ${ja('そして')} five times earns one point, not two.</p>`,
    cam: { target: [ST.connect + 1, 0.6, 0], az: 0, el: 58, dist: 26 }, lit: 'connectors', look: {}, scene: 'connect',
    fig: "문장 사이의 연결어",
  },
  {
    kicker: '4.10 · culturally relevant expressions', title: "일본식 외래어", sub: "줄이고, 합치고, 일본에서 만들어진 말",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. In technology most of them are loanwords that Japanese has made its own.</p>
      <p>Long loanwords are clipped, often to four kana: the figure keeps the red pieces and drops the rest. ${M.LOAN.map(l => `${ja(l.parts.join(''))} → ${ja(l.to)} (${l.from})`).join('; ')}.</p>
      <table class="data">${M.MORELOAN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Some are made in Japan from English parts and mean nothing in English (${ja('コンセント')}), so say them in Japanese, not as English. In a presentation the natural word is the clipped one: ${ja('パソコン')}, not ${ja('パーソナルコンピューター')}; ${ja('スマホ')} in speech, ${ja('スマートフォン')} in a formal article.</p>`,
    cam: { target: [ST.loan, 0.6, 0], az: 0, el: 46, dist: 26 }, lit: 'l0', look: {}, scene: 'loan',
    fig: "긴 낱말, 줄인 형태",
  },
  {
    kicker: '4.11 · correspondence', title: "친구의 이메일", sub: "편한 글 속의 한자",
    body: `
      <p class="lede">Correspondence on the reading part can be casual, between friends, and a question will ask what a word means in it.</p>
      <p>An email written for Atlas (the people are hypothetical). ${ja(`件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>Line ${M.MAIL.target + 1} (red): ${ja(M.MAIL.word)} sits after ${ja('競技で')} (in the event) and before an exclamation mark, and the next line says the hard work paid off. So it is a result, and a good one: ${M.MAIL.en} (${ja(rb(M.MAIL.word, M.MAIL.read))}). Line ${M.MAIL.other + 1} (blue): ${ja(M.MAIL.word2)} is where they worked every evening; ${ja('部')} is the club of ${ja('部活')}, ${ja('室')} a room: ${M.MAIL.en2}.</p>
      <p>Notice the register: plain forms and ${ja('よ')}, ${ja('ね')}, ${ja('な')} at the ends of sentences. That is how friends write; a question on tone or relationship can turn on it.</p>`,
    cam: { target: [ST.mail, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "문맥으로 읽는 두 낱말",
  },
  {
    kicker: '4.12 · the Project Presentation', title: "프로젝트 발표", sub: "요인 세 가지, 그리고 그 아래의 관점",
    body: `
      <p class="lede">시험 날에는 조사한 과정 프로젝트를 발표합니다. 개인 프로젝트 참고 자료(Personalized Project Reference)로 준비하는 시간이 ${M.PRES.prep}분, 이어서 ${M.PRES.talk}분 동안 녹음합니다. 시험의 ${M.PRES.weight}%(${M.PRES.points}점)입니다.</p>
      <p>CED는 ‘at least three factors with relevant details’를 설명하고 ‘the relationship between cultural perspectives and cultural products/practices’를 보여 주라고 요구합니다. 둘 다 해내는 구성을 그림이 부분별로 펼쳐 보입니다.</p>
      <table class="data">${M.PRES.parts.map(p => row([ja(p.ja), p.en])).join('')}</table>
      <p>하면서 출처를 밝히세요. ${ja('〜によると')}(~에 따르면), ${ja('資料1によると、…')}. 청중에게 하는 발표이므로 처음부터 끝까지 ${ja('です・ます')}을(를) 쓰세요. 채점 기준의 항목을 점수로 보면:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => row([r, `${n}`])).join('')}</table>
    `,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'parts', look: {}, scene: 'pres',
    fig: "도입, 요인 세 가지, 결론",
  },
  {
    kicker: '4.13 · delivery', title: "6분", sub: "준비와 발표에 시간을 쓰는 방법",
    body: `
      <p class="lede">The task runs on a clock: the figure fills ${M.PRES.prep} minutes of preparation (blue), then ${M.PRES.talk} of talking (red).</p>
      <ul>
        <li><b>Preparing:</b> number your three factors on the reference, with one example and one source for each; write the opening sentence out.</li>
        <li><b>Talking:</b> about a minute for the introduction and the first factor, a minute for the other two, the last half minute for the perspective. Running short costs task-execution points; running out of time costs the conclusion.</li>
        <li><b>Delivery</b>: an even pace and natural intonation. Pausing between parts is fine; filling gaps with ${ja('えーと')} once or twice is natural, every sentence is not.</li>
      </ul>
      <p>Then the Project Q&A follows: four questions, 40 seconds each. Chapter 1 has a practice set.</p>
      ${one('私の発表のテーマは、日本の防災です。三つの点からお話しします。', "들어 보기: 도입부")}`,
    cam: { target: [ST.clock, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'talk', look: {}, scene: 'clock',
    fig: "준비 3분, 발표 3분",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "혼슈 중부, 도쿄에서 오사카까지: 도카이도 신칸센이 지나는 회랑.", facts: () => [['opened', `${M.OPENED}년 10월 1일`]] },
  line: { text: "도카이도 신칸센, 세계 최초의 고속철도.", facts: s => [['line', `${M.KM} km`], ['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).grow)}%`]] },
  stations: { text: "그 역 네 곳.", facts: () => M.STATIONS.map(s => [s.name, s.ja]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.ja}).`, facts: () => [['here', p.eg]] }])),
  ...Object.fromEntries(M.COUNTERS.map((c, i) => [`c${i}`, { text: `${c.c} (${c.read}): ${c.for}.`, facts: s => { const n = M.countU(M.U(s, 'count')).n; return [['counted', n ? c.reads[n - 1] : "아직 없음"]]; } }])),
  number: { text: "123,456,789를 일본어가 읽는 방식대로 오른쪽에서부터 네 자리씩 묶은 것.", facts: () => [["일본어", M.jaNum(123456789)]] },
  breaks: { text: "万(만)과 億(억): 네 자리마다 나오는 끊기.", facts: () => [['10,000', '一万'], ['100,000,000', '一億']] },
  den: { text: `${M.DEN.k} (${M.DEN.read}): ${M.DEN.en}. 이 한자는 자신이 시작하는 모든 단어 안에서 그 뜻을 지킵니다.`, facts: () => [['words', M.COMPOUNDS.map(c => c.w).join(' · ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`k${i}`, { text: `${c.w} (${c.read}): ${c.en}.`, facts: () => [['parts', `電 + ${c.part} (${c.pen})`]] }])),
  chart: { text: `학생 ${M.SURVEY.n.toLocaleString('en-US')}명 대상 조사(가상): 하루 스마트폰 사용 시간.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "보도가 짚어 내는 항목: 학생 5명 중 1명 가까이가 하루 4시간 이상 휴대전화를 씁니다.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["2시간 이상", `${M.OVER2}%`]] },
  radio: { text: "음성 자료: 기자와 학생, Atlas를 위해 작성.", facts: () => [['lines', `${M.REPORT.length}`]] },
  guide: { text: "교통카드(IC카드) 충전: 5단계, 순서대로.", facts: s => { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return [['step', k < 0 ? "단계 사이" : `${k + 1}: ${M.STEPS[k].en}`]]; } },
  board: { text: "가능형: u동사는 u를 e로 바꾸고 る를 붙이며, ru동사는 られる를 붙이고, する와 来る는 불규칙입니다.", facts: s => { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return [[v.v, v.p]]; } },
  ...Object.fromEntries(M.ADVICE.map((a, i) => [`ad${i}`, { text: `${a.words.join('')}: ${a.en}`, facts: () => [['form', a.form]] }])),
  sentences: { text: "문장 다섯 개짜리 짧은 발표를 길이대로 막대로 그린 그림.", facts: () => [['sentences', `${M.SENTS.length}`]] },
  connectors: { text: "문장들을 잇는 연결어: 각각 다음 문장이 앞 문장과 어떤 관계인지 알려 줍니다.", facts: () => M.CONNECT.map(c => [c.c, c.en]) },
  ...Object.fromEntries(M.LOAN.map((l, i) => [`l${i}`, { text: `${l.to}, ${l.parts.join('')}(${l.from})을(를) 줄인 말.`, facts: () => [['kept', l.keep.map(k => l.parts[k]).join(' + ')]] }])),
  mail: { text: "Atlas를 위해 쓴, 친구 사이의 이메일: 편한 평서형.", facts: () => [[M.MAIL.word, M.MAIL.en], [M.MAIL.word2, M.MAIL.en2]] },
  parts: { text: "발표의 다섯 부분: 도입, 요인 세 가지, 관점을 밝히는 결론.", facts: s => { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.PRES.parts[k].ja]]; } },
  clock: { text: "과제의 6분.", facts: s => [['minute', M.clockU(M.U(s, 'clock')).toFixed(1)]] },
  prep: { text: "준비: 3분, 개인 프로젝트 참고 자료(Personalized Project Reference)와 함께.", facts: () => [['minutes', `${M.PRES.prep}`]] },
  talk: { text: "발표: 3분, 녹음.", facts: () => [['minutes', `${M.PRES.talk}`], ['points', `${M.PRES.points}`]] },
};
