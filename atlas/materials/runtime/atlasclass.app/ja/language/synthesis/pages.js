// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Exam facts are the CED's (Fall 2024) and the Question 1 rubric's (Fall 2019). The sample prompt, its
// six sources, every sample thesis, paragraph and the sample essay are written for Atlas and hypothetical; every number
// comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, C = M.CHART, S = k => M.SOURCES.find(s => s.key === k);
// a quotation from the CED or the rubric, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
// an Atlas-written passage (a source, a sample paragraph), set off and labelled
const BQ = 'style="margin: 10px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 16px/1.45 var(--serif); color: var(--strong)"';
const ex = (t, label) => `<blockquote ${BQ}>${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${label}</span></blockquote>`;
const intro = s => `<i>Source ${s.key} (${s.short}). ${s.who[0].toUpperCase() + s.who.slice(1)}; ${s.where}.</i>`;
const chartTable = `<table class="data"><tr><th>1日の平均来訪者数</th>${C.cats.map(c => `<th>${c}</th>`).join('')}</tr><tr><td>閉鎖前</td>${C.before.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>閉鎖期間中</td>${C.during.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>変化</td>${M.CH_DIFF.map((d, i) => `<td>+${M.n0(d)} (${M.pct(M.CH_PCT[i])})</td>`).join('')}</tr></table>`;
const rowB = `<table class="data"><tr><th>点</th><th>根拠</th><th>解説（commentary）</th></tr>${M.ROWB.map(b => `<tr><td>${b.pts}</td><td>${b.evid}</td><td>${b.comm}</td></tr>`).join('')}</table>`;
const timeTable = `<table class="data"><tr><th>いつ</th><th>内容</th><th>分</th></tr>${M.PLAN.map(p => `<tr><td>${p.when}</td><td>${p.name}</td><td>${p.min}</td></tr>`).join('')}</table>`;

// the six sources of Atlas's sample prompt (all hypothetical: invented people, a made-up town, invented numbers)
const TEXT = {
  A: "I have sold hardware on Main Street for twenty-two years. My customers do not carry forty-pound bags of mulch three blocks to a parking garage. During the pilot closure, my sales fell by a fifth. The people strolling past with ice cream are pleasant to see, but they are not buying lumber. If the town makes the closure permanent, my customers will drive to the store by the highway, and they will not come back.",
  C: "When a street closes to cars, restaurants and cafés gained the most in nearly every town I studied: their customers linger. Stores that sell bulky goods are another matter. Their customers need to load a car at the door, and in several towns those stores lost sales in the first year. The towns that kept them added short-term loading spaces on side streets and a carry-to-your-car service. A car-free street is not one decision but many.",
  D: "Our drivers can serve a car-free Main Street. What we cannot do is carry a refrigerator two blocks from a legal space. If the town allows deliveries on Main Street before 10 a.m. and keeps loading zones on the side streets, our members will adjust their routes. Without those two things, deliveries will be slower and more expensive, and the shops will pay for it.",
  E: "A photograph taken on a Saturday in July during the pilot: café tables in the roadway, people walking in the middle of the street, a bike rack, and a loading-zone sign at the corner of Elm Street.",
  F: "I use a wheelchair, and for thirty years I have parked in front of the pharmacy on Main Street. During the pilot, the nearest accessible space was three blocks away, up the Elm Street hill. I am glad the street was lively. I could not get to it. If the town closes Main Street for good, it must keep accessible drop-off at each end and run a shuttle on market days. Otherwise a street “for people” will be a street for some people.",
};
const PROMPT = `${M.TOPICS[2].intro.replace(' …', '')}, turning them into space for people on foot and on bicycles. Supporters point to busier, safer streets; critics worry about shops, deliveries and residents who depend on cars.`;

export const PAGES = [
  {
    kicker: "第5章", title: "総合エッセイ", sub: "問題1：6つの資料、あなたの立場",
    body: `
      <p class="lede">問題1は、1つの論争についての6つの資料を渡し、それに対するあなたの立場を求めます。資料はあなたの根拠で、議論はあなた自身のものでなければなりません。</p>
      <p>図はエッセイの縮図です。6つの資料が紙のカードとしてテーブルに並んでいます。4つの文章、1つのグラフ、1枚の写真です。あなたの<b>立場（position）</b>は赤いピンです。資料を使って立場を支えるたびに、そのカードからピンへ糸が引かれます。評価基準は少なくとも ${E.minSources} 本の糸を求め、そのどれもがあなた自身の説明で結ばれている必要があります。</p>
      <p>試験自身の説明は次のとおりです。資料は6つで、そのうち ${E.visual} 個は視覚資料、そのうち少なくとも1つは数量的なもの（グラフ、図、表）、文章資料はそれぞれ約 ${E.words} 語です。少なくとも ${E.minSources} 個の資料から素材を統合し、自分の立場を展開しなければなりません。CED の言葉では、<b>統合する（synthesize）</b>とは、“combine different perspectives from sources to form a support of a coherent position.” ということです。</p>
      <p>この問題は ${E.points} 点で、3つの行で採点されます。行 A は論旨（0–1）、行 B は根拠と解説（0–4）、行 C は sophistication（0–1）です。3つのエッセイを合わせて試験得点の ${Math.round(100 * E.weight)}% です。</p>
      <p>この章は、Atlas が書いた1つの設問を、最初の読みから完成したエッセイまで、行ごとに採点しながらたどります。設問、時計、資料を読んで仕分けること、論旨、解説つきの根拠、引用、論の筋道、グラフ、意見の分かれる資料、そして評価基準の3つの行です。</p>`,
    cam: { target: [ST.table + 0.6, 0.8, 0], az: -6, el: 36, dist: 56 }, lit: 'pin', look: {}, scene: 'table',
    fig: "6つの資料、1つの立場",
  },
  {
    kicker: "Q1 · 設問", title: "プロンプトと、変わらない文言", sub: "変わるのは2つの枠だけで、残りは毎年同じ",
    body: `
      <p class="lede">統合問題の設問はどれも同じ枠組みでできています。変わるのは2つの部分だけです。主題の紹介文と、あなたが立場をとる具体的な主題です。</p>
      ${q(`[Subject introduction].<br>${M.STABLE[0]}<br>${M.STABLE[1]} [specific subject from the introduction].`, "CED：問題1で変わらない設問文")}
      <p>CED 自身のサンプルは、枠に土地収用権（“develops your position on ${M.TOPICS[0].subject}”）と公共図書館（“${M.TOPICS[1].subject}”）を入れています。枠組みの下に、設問は毎年同じ4つの課題を挙げます。擁護可能な立場を示す論旨、少なくとも3つの資料からの根拠（Source A、Source B などか、かっこ内の説明で引用）、その根拠が論の筋道をどう支えるかを説明する解説、そして適切な文法と句読法です。</p>
      <p>枠組みは決して変わらないので、今のうちに一度読んでおき、時間は枠に使います。2つ目の枠があなたの仕事です。“develops your position on” の後に続くものが、あなたの論旨が答えなければならないものです。次は、この章の残りで使う Atlas のサンプル問題です（これと6つの資料は架空のものです）。</p>
      ${ex(`${PROMPT}<br>${M.STABLE[0]} ${M.STABLE[1]} ${M.TOPICS[2].subject}.`, "Atlas のサンプル問題")}
      <p>“develops your position on whether towns should close their main streets to cars” が求めるものに注目してください。賛成、反対、または条件つきの賛成か反対を、論じることです。論争を説明することは求めていません。</p>`,
    cam: { target: [ST.prompt + 0.8, 5.6, 0], az: -8, el: 6, dist: 46 }, lit: 'slots', look: {}, scene: 'prompt',
    fig: "同じ枠組み、新しい枠",
  },
  {
    kicker: "Q1 · 時計", title: "読むのに十五分、書くのに四十分", sub: "読む時間と、エッセイの計画",
    body: `
      <p class="lede">セクション II は3つのエッセイで ${E.sectionMin / 60 | 0} 時間 ${E.sectionMin % 60} 分で、${E.readingMin} 分間の<b>読む時間（reading period）</b>を含みます。CED はエッセイ1つにつき約 ${E.perEssay} 分を勧めています。</p>
      <p>${E.readingMin} + ${E.essays} × ${E.perEssay} = ${E.readingMin + E.essays * E.perEssay} 分。セクションはちょうど、読む時間と3つのエッセイです。統合は試験でいちばん長い読み物（約 ${E.words} 語の4つの文章、1つのグラフ、1枚の画像）なので、読む時間は資料を読むのに自然な時間です。図は、セクションを時計つきの1本のリボンとして動かし、その下に問題1の計画を示します。</p>
      ${timeTable}
      <p>これは Atlas が提案する計画で、規則ではありません。3つのエッセイにわたる時間は自分で管理します。この計画が守るものは次のとおりです。</p>
      <ul>
        <li><b>鉛筆を持って読む。</b>資料ごとに、その主張を数語で、設問に対する立場を、使えそうな1行または数値を1つ書き留めます。</li>
        <li><b>書く前に決める。</b>立場と3つの理由を選ぶのに5分かければ、途中で考えが変わるエッセイに20分を費やさずにすみます。</li>
        <li><b>評価基準に照らして読み直す。</b>本論の段落はどれも資料を引用して説明しているか。少なくとも3つの資料が、文字か説明で引用されているか。</li>
      </ul>
      <p>時間が足りなくなったら、解説つきの完成した段落1つは、要約をあと2つ書くより価値があります。</p>`,
    cam: { target: [ST.timing, 1.2, 0.4], az: -4, el: 32, dist: 50 }, lit: 'plan', look: {}, scene: 'timing',
    fig: "1つの時計の上のセクション",
  },
  {
    kicker: "Q1 · 資料を読む", title: "6つの資料を、冒頭から読む", sub: "冒頭の紹介文：だれが、どこで、なぜ",
    body: `
      <p class="lede">設問は “the introductory information for each source” を読むように言っています。それはどの資料でも最初に読むべきもので、いちばん活用されていません。</p>
      <p>どの資料も、だれが書いたか・作ったか、どこにいつ出たかを伝える1行で始まります。その行は、根拠についての根拠です。図では各カードが順に持ち上がり、まず冒頭の紹介文が読まれます。Atlas の6つ（架空）は次のとおりです。</p>
      <ul>${M.SOURCES.map(s => `<li>Source ${s.key} (${s.kind === 'text' ? 'text' : s.kind === 'chart' ? 'chart' : 'image'}): ${s.who}; ${s.where}.</li>`).join('')}</ul>
      <p>すべてを修辞的に読みます。だれが、だれに向けて、結果にどんな利害をもって話しているか。CED はこの点を率直に述べています。</p>
      <ul>
        <li>資料には、他より信頼できる、あるいは信用できるものがあります。多くの町を調べた計画担当者（Source C）は、1人の店主の1シーズン（Source A）より多くを知っています。ただし店主は、自分の店のことはだれよりもよく知っています。</li>
        <li>最も強い議論は、資料の<b>偏り（bias）と限界</b>を認識して認め、それを考慮に入れます。観光局（Source E）は町をよく見せたい立場で、夏の土曜日を選びました。計画局（Source B）は、報告しているパイロットを自分で実施しました。</li>
        <li>資料が他の立場をどこまで考慮しているかは、その<b>偏り</b>を映します。Okafor（Source A）は来訪者の消費にまったく触れません。Lin（Source C）は勝者と敗者を量っています。</li>
      </ul>
      <p>偏りは、資料を捨てる理由ではありません。その資料に何が示せて何が示せないかを述べる理由であり、それは評価基準が評価する種類の解説です。</p>
      ${ex(TEXT.A, intro(S('A')))}
      ${ex(TEXT.C, intro(S('C')))}
      ${ex(TEXT.D, intro(S('D')))}
      ${ex(TEXT.E, intro(S('E')))}
      ${ex(TEXT.F, intro(S('F')))}
      <p>Source B はグラフで、その数値は数量的な資料を読むページにあります。</p>`,
    cam: { target: [ST.sources, 2.6, 0], az: -4, el: 8, dist: 60 }, lit: 'reading', look: {}, scene: 'sources',
    fig: "まず最上段の行を読む",
  },
  {
    kicker: "Q1 · 資料を仕分ける", title: "支持する、複雑にする、異議を唱える", sub: "各資料がどこに立っているか、そしてどこから",
    body: `
      <p class="lede">立場をとる前に、仮の立場に対して資料を仕分けます。根拠と資料は、論旨を支持するか、補うか、否定するかのどれかです。</p>
      <p>“close Main Street” という立場を試してみましょう。図では6枚のカードが3つの山に滑り込みます。</p>
      <table class="data"><tr><th>山</th><th>資料</th></tr>${['for', 'complicates', 'against'].map(st => `<tr><td>${M.STANCE[st]}</td><td>${M.SOURCES.filter(s => s.stance === st).map(s => `${s.key} (${s.short})`).join(', ')}</td></tr>`).join('')}</table>
      <p>真ん中の山がいちばん豊かです。Lin（Source C）と Hale（Source D）は賛成とも反対とも言わず、<i>yes, if</i> と言います。その条件のところに、エッセイは「よい」「悪い」を超えて言うべきことを見つけます。</p>
      <p><b>立場（position）</b>と<b>視点（perspective）</b>は別のものです。Okafor（Source A）と Abernathy（Source F）はどちらも閉鎖に異議を唱えますが、視点が違います。売上を心配する店主と、通りにまったく行けなかった住民です。同じ立場の資料でも、2つの異なる理由と、2つの異なる答えを与えてくれることがあります。</p>
      <p>仕分けは、仮の立場の試験にもなります。自分に反対する山が思ったより重いなら、立場を変えましょう。CED は、新しい根拠によって論旨や論の筋道の修正が必要になることがある、と述べています。会話に加わるエッセイは、自分が同意しない山を無視するのではなく、すでに論じられた立場と向き合います。</p>
      <p>そこから論じるべき正しい山というものはありません。資料が根拠を与える限り、擁護可能なエッセイは、閉鎖に賛成することも、反対することも、条件つきで閉鎖に賛成することもできます。</p>`,
    cam: { target: [ST.sort, 0.4, 0.2], az: -4, el: 42, dist: 60 }, lit: 'sorted', look: {}, scene: 'sort',
    fig: "3つの山",
  },
  {
    kicker: "Q1 · 評価基準 行 A", title: "立場をとる", sub: "行 A、論旨：1点",
    body: `
      <p class="lede">行 A は、“responds to the prompt with a thesis that presents a defensible position” という論旨に1点を与えます。ここで失われる点の大半は、同じ3つの形で失われます。</p>
      <p>図は、同じ問いに対する3つの論旨案を試します。ピンが立つのはそのうち1つだけです。</p>
      <ul>${M.THESES.map(t => `<li><i>${t.name}</i> (${t.pts} ${t.pts === 1 ? 'point' : 'points'}): “${t.text}”</li>`).join('')}</ul>
      <p>評価基準の判定規則によれば、次のような答案は点を得られません。</p>
      <ul>
        <li>設問を言い直すだけのもの</li>
        <li>立場をとっていない、または立場が曖昧であったり推測しなければならないもの</li>
        <li>どっちつかずである、または生徒自身ではなく他者の議論を要約しているもの（“some people say it’s good, some people say it’s bad”）</li>
        <li>弁護を要する主張ではなく、明白な事実を述べているもの（“Millbrook closed Main Street for one summer.”）</li>
      </ul>
      <p><b>擁護可能な（defensible）</b>論旨とは、道理をわきまえた読み手が反対しうるもので、かつ資料が少なくとも最低限の根拠を与えているものです。その根拠を論旨自体で引用する必要はありません。</p>
      <p>評価基準のそのほかの注記も、正確に知っておく価値があります。</p>
      <ul>
        <li>論旨は、文が近接していれば複数の文でもよく、答案のどこにあってもかまいません。それでも読み手が探す、最初の段落の終わりに置きましょう。</li>
        <li>論旨は論の筋道を予告してもかまいませんが、必須ではありません。この先の論点を列挙する必要はありません。</li>
        <li>残りのエッセイがそれを支えているかどうかにかかわらず、点は論旨に対して与えられます。</li>
      </ul>
      <p>限定をつけた立場（“close it, but only once …”）も立場であり、しばしばより強いものです。どちらの側にも立たない立場はそうではありません。</p>`,
    cam: { target: [ST.pin, 1.6, 0], az: -10, el: 24, dist: 30 }, lit: 'thesis', look: {}, scene: 'pin',
    fig: "立つピン",
  },
  {
    kicker: "Q1 · 根拠と解説", title: "要約ではなく根拠", sub: "資料は、主張に結びつけたときにだけ成り立つ",
    body: `
      <p class="lede">資料は議論ではありません。それが何を示し、なぜ主張を支えるのかを説明したときに、根拠になります。その説明が<b>解説（commentary）</b>です。</p>
      <p>図では、Source B からの糸が、倒れた主張の下にゆるく垂れています。それが要約です。そこへ解説（赤い結び目）が糸を結びつけ、主張が立ちます。CED は、根拠の効果的な使い方は、根拠とそれが支える主張との間の論理的な関係を築くために解説を使う、と述べています。書き手は、解説を使って資料の素材を自分の論の筋道に組み込むことで、素材を導入します。</p>
      ${ex("Source B is a chart from the Planning Office. It shows visitors on Main Street before and during the closure. On weekends, there were more visitors during the closure.", "生徒の下書き、要約（Atlas 用に作成）")}
      ${ex(`The closure brought people downtown even on ordinary days: average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} (Source B), a ${M.pct(M.CH_PCT[0])} increase that festival weekends cannot explain. A street that draws more people on a Tuesday is a street more shops can live on.`, "解説をつけた同じ根拠（Atlas 用に作成）")}
      <p>2つ目のバージョンは、1つ目にはない3つのことをしています。</p>
      <ul>
        <li>資料ではなく、<b>自分自身の主張</b>で始まっています。読み手は、その数字がなぜそこにあるのか分かります。</li>
        <li>グラフを説明するのではなく、大切な<b>具体的な細部</b>（平日、パーセント）を選んでいます。</li>
        <li>その根拠が議論にとって<b>何を意味するか</b>を述べて終わっています。</li>
      </ul>
      <p>役立つテストは、資料の文を隠すことです。残ったものが何も語らないなら、その段落はすべて要約です。CED の言葉では、統合には、他者の議論を自分の議論に取り込んで検討し、説明し、組み込むことが必要です。</p>`,
    cam: { target: [ST.threads, 2.4, 0], az: -6, el: 12, dist: 34 }, lit: 'commentary', look: {}, scene: 'threads',
    fig: "解説が糸を結ぶ",
  },
  {
    kicker: "Q1 · 引用", title: "資料を引用する", sub: "Source C、またはかっこ内の説明",
    body: `
      <p class="lede">資料を使うときは、引用でも、言い換えでも、要約でも、必ず出典を示します。書き手は、他者の言葉・考え・画像・その他の仕事を認めなければなりません。</p>
      <p>設問は2つの形式を認めています。“Sources may be cited as Source A, Source B, etc., or by using the description in parentheses.” 説明とは、資料一覧のかっこ内のラベルで、たとえば (Lin article) です。どちらでもかまいません。1つ選んで一貫させます。</p>
      <p>資料を取り入れる3つの方法です。どれも出典を示します（図はそれらを順に回します）。</p>
      <ul>${M.CITE.map(c => `<li><b>${c.name[0].toUpperCase() + c.name.slice(1)}</b>: ${c.ex}</li>`).join('')}</ul>
      <ul>
        <li>正確な言葉が大事なときは<b>引用（quote）</b>します。目を引く語句や、その資料が本当に述べたことを示したい主張などです。引用は短くし、自分の文に組み込みます。</li>
        <li>言葉遣いより考えが大事なときは<b>言い換え（paraphrase）</b>します。それでも資料の考えなので、出典を示します。</li>
        <li>節の中で資料を導入するには<b>要約（summarize）</b>し、それが何を意味するかに文を使います。</li>
      </ul>
      <p>議論の助けになるときは、話し手の名前を出します。“Okafor, who has sold hardware on Main Street for twenty-two years, …” は、冒頭の紹介文を信頼性の根拠に変えます。写真を引用するのも同じです。“the tourism office’s photograph (Source E) shows …”。</p>
      <p>評価基準は行 B で資料を数えるので、使うものはすべて目に見えるようにします。出典のない言い換えは、読み手が数えられない資料です。</p>`,
    cam: { target: [ST.cite + 0.6, 1.0, 0], az: -6, el: 22, dist: 38 }, lit: 'tag', look: {}, scene: 'cite',
    fig: "引用し、言い換え、要約する：出典を示す",
  },
  {
    kicker: "Q1 · 論の筋道", title: "少なくとも3つの資料、1つの論の筋道", sub: "一歩ずつ論旨へと導く主張",
    body: `
      <p class="lede">行 B は<b>論の筋道（line of reasoning）</b>を評価します。それぞれ根拠に支えられた主張の連なりが、全体として論旨へ導くことです。3つの資料は最低限で、目標は筋道です。</p>
      <p>図では、各主張が論旨へ向かう踏み石で、それぞれが2つの資料からの糸に支えられています。資料の数は途中で ${E.minSources} に達しますが、すべての主張が支えられるまで筋道は完成しません。サンプルエッセイの計画は次のとおりです。</p>
      <ol>${M.CLAIMS.map(c => `<li>${c.name[0].toUpperCase() + c.name.slice(1)}: Sources ${c.src.join(' and ')}.</li>`).join('')}</ol>
      <p>統合するとき、書き手は複数の資料の議論を取り込み、最も関連する情報を戦略的に選び、ふさわしく具体的な資料の素材を自分の議論の一部として組み合わせます。つまり次のようになります。</p>
      <ul>
        <li><b>資料別ではなく、主張別に構成する。</b>資料ごとに1段落（“Source A says … Source B says …”）では、資料の見学ツアーです。主張ごとに1段落で、2つの資料が対話しているのが統合です。</li>
        <li><b>資料を一緒に使う。</b>図の2番目の踏み石は、立場に異議を唱える資料（A）と、それに答える資料（C）を組み合わせています。同じ段落の中で、互いに同意し、異を唱え、限定をつける資料は、最も明確な統合です。</li>
        <li><b>主張を並べる。</b>計画は、閉鎖に賛成する論拠から、その費用、費用に答える条件へと進みます。どの主張も、その前の主張を必要とします。</li>
        <li><b>必要なものを使う。</b>6つの資料すべてが必要なわけではありません。うまく使った3つは、触れただけの6つに勝ります。</li>
      </ul>
      <p>つなぎの言葉が筋道を運びます。“More visitors do not mean every shop gains.” “The same is true of access.” どれも、次の主張が前の主張とどう関係するかを述べます。</p>`,
    cam: { target: [ST.line, 1.4, -0.8], az: -8, el: 32, dist: 60 }, lit: 'linereason', look: {}, scene: 'line',
    fig: "すべての踏み石が支えられた",
  },
  {
    kicker: "Q1 · 数量的な資料", title: "グラフを読む", sub: "何を測り、何を示し、何を示さないか",
    body: `
      <p class="lede">少なくとも1つの資料は数量的なもの、つまりグラフ、図、表です。文章を読むのと同じように読みます。だれが作ったか、何を主張しているか、その数値が何を支えられ、何を支えられないか。</p>
      ${ex(chartTable, `<i>Source B (${S('B').short}). Adapted from a report by the Millbrook Office of Planning, which ran the summer pilot. Visitors were counted by sensors at both ends of Main Street.</i> (hypothetical)`)}
      <p>順に読みます。</p>
      <ul>
        <li><b>タイトルと軸。</b>これは<i>来訪者</i>、つまり通りにいる人を数えています。売上や、だれがお金を使ったかは測っていません。</li>
        <li><b>比較。</b>平日と週末を別々に、閉鎖前と閉鎖中を比べます。</li>
        <li><b>計算をする。</b>平日：${M.n0(C.during[0])} − ${M.n0(C.before[0])} = ${M.n0(M.CH_DIFF[0])}、つまり ${M.n0(M.CH_DIFF[0])} ÷ ${M.n0(C.before[0])} = ${M.pct(M.CH_PCT[0])}。週末：${M.n0(C.during[1])} − ${M.n0(C.before[1])} = ${M.n0(M.CH_DIFF[1])}、つまり ${M.pct(M.CH_PCT[1])}。週末の増加は人数でもパーセントでも大きいですが、“double” ではありません。</li>
        <li><b>限界。</b>1つの夏で、パイロットを実施した部署によるもの。夏はもともと混むかもしれません。グラフには比較対象の通りがありません。</li>
      </ul>
      <p>そのうえで、解説をつけて根拠として使い、主張はグラフが示す範囲にとどめます。</p>
      ${ex(`Weekday visitors rose ${M.pct(M.CH_PCT[0])} during the closure (Source B), so the street drew people on ordinary days, not just weekends; whether those people spent money in every shop is a question the chart cannot answer, and Okafor’s falling sales suggest they did not.`, 'Atlas-written')}
      <p>グラフの過大な主張（“the closure doubled business”）は、最もよくある誤用です。正しい小さな主張は、間違った大きな主張より優れた根拠です。</p>`,
    cam: { target: [ST.chart + 0.6, 3.4, 0], az: -4, el: 6, dist: 36 }, lit: 'diff', look: {}, scene: 'chart',
    fig: "閉鎖前と閉鎖中",
  },
  {
    kicker: "Q1 · 意見の分かれる資料", title: "譲歩と反駁", sub: "正しい部分を認め、残りには資料で答える",
    body: `
      <p class="lede">資料は意見が分かれます。最も強いエッセイは、それを活用します。書き手は、反対の議論や矛盾する根拠を論破し、反駁し、または譲歩することで、信頼性を高めます。</p>
      <p>CED は両方の動きを定義しています。</p>
      <ul>
        <li><b>譲歩（concede）</b>とは、競合する主張の全部または一部を正しいと認めること、異なる状況では正しいことに同意すること、または自分の議論の限界を認めることです。</li>
        <li><b>反駁（rebut）</b>とは、議論とその根拠に対して対照的な視点を示すこと、または競合する主張の全部または一部が成り立たないことを示す別の根拠を提供することです。</li>
      </ul>
      <p>図では、Source A があなたの主張に押し返し、主張が傾きます。あなたは一部を譲歩し（くさび：<i>for most shops</i>）、Source C が押し返します。主張は再び立ち、前より狭く、安定しています。</p>
      ${ex(`Okafor’s loss is real: her sales “fell by a fifth” during the pilot (Source A). But Lin found the same pattern elsewhere and the fix for it: towns that kept their bulky-goods stores “added short-term loading spaces on side streets” (Source C). The problem is not the closure but a closure without loading.`, "Atlas 用に作成：譲歩し、資料で反駁する")}
      <p>注目したい点が3つあります。</p>
      <ul>
        <li>譲歩は、漠然とした “some may disagree” ではなく、<b>具体的</b>で、出典が示されています。</li>
        <li>反駁は<b>別の資料</b>を使っているので、2つは対話しています。それが統合です。</li>
        <li>主張は<b>限定された</b>形で現れます。議論は進行中の言説の一部なので、効果的なものは絶対的な言葉を避けることが多く、<i>most</i>, <i>often</i>, <i>only if</i> のような修飾語が、主張を根拠が支える範囲に限定します。</li>
      </ul>`,
    cam: { target: [ST.counter, 2.6, 0], az: -6, el: 10, dist: 40 }, lit: 'concede', look: {}, scene: 'counter',
    fig: "譲歩し、反駁する",
  },
  {
    kicker: "Q1 · 評価基準 行 B", title: "行 B、一段ずつ", sub: "証拠と解説：0〜4点",
    body: `
      <p class="lede">行 B は六点のうち四点です。一段上がるごとに、より多くの資料と、何よりよりよい解説が必要になります。</p>
      ${rowB}
      <p>行 B はエッセイ全体を採点しますが、ここでは Atlas 用に書かれた1つの段落が階段を上り、各段が見えるようにしています。（コミュニケーションを妨げる誤りがある文章は、4点目を得られません。）</p>
      ${ex("Closing Main Street is a good idea because it makes the town better. A better town is good for everyone, so Millbrook should do it.", "0：論旨を言い直している。資料なし")}
      ${ex("Source B is a chart about how many people visited Main Street before and during the closure. Source E is a photograph of the street with people and tables. These sources are about the closure.", "1：2つの資料を要約している")}
      ${ex("Source B shows that more people visited during the closure. Source C says restaurants did well. Source E shows people at tables. This proves that closing the street is good, because people like it.", "2：3つの資料。単純な説明で、論の筋道がない")}
      ${ex(`Closing Main Street brings people downtown. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), and the tourism photo shows tables and crowds in the roadway (Source E). Lin found that restaurants and cafés “gained the most” (Source C). More people on the street means more customers for the town’s businesses.`, "3：主張に対して、3つの資料からの具体的な根拠。一部を説明している")}
      ${ex(`Closing Main Street brings people downtown, and the kind of visit it brings matters. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), a ${M.pct(M.CH_PCT[0])} rise on ordinary days, not only on busy weekends. The tourism photo shows why: with the cars gone, the roadway becomes space to sit, and café tables fill it (Source E). That is where Lin found the gains, since restaurants and cafés “gained the most” (Source C) because their customers linger. The closure rewards the businesses people stay in, which is the case for closing the street, and also the first sign of who it may leave behind.`, "4：すべての根拠が説明され、段落が次の主張へ導く")}
      <p>3から4にかけて、根拠はほとんど変わりません。変わるのは解説です。3は、自分の Source C が否定する一般化（“more customers for the town’s businesses”）で終わっています。4はそれぞれの細部を説明し、段落を次の主張へ向けます。</p>`,
    cam: { target: [ST.stair, 2.6, 0], az: -18, el: 14, dist: 36 }, lit: 'climber', look: {}, scene: 'stair',
    fig: "行 B、0から4まで",
  },
  {
    kicker: "Q1 · 評価基準 行 C", title: "洗練(Sophistication)", sub: "行 C：議論の一部である複雑さに1点",
    body: `
      <p class="lede">行 C は、“sophistication of thought and/or a complex understanding of the rhetorical situation” に1点を与えます。それは、語句ではなく議論全体によって得られます。</p>
      <p>評価基準の統合エッセイ用の判定規則は、これを得る方法を4つ挙げています。</p>
      <ol>${M.ROWC.map(r => `<li>${r[0].toUpperCase() + r.slice(1)}.</li>`).join('')}</ol>
      <p>統合エッセイでは、最初の2つがいちばん確実です。図では、立場は互いに引き合う2つの資料（より多い来訪者：Source B、入る手段がない：Source F）の間に位置し、そのまわりでより広い文脈の輪が広がります。公共の道はだれのためのものか、という問いです。</p>
      <p>次のような答案は点を<i>得られません</i>。</p>
      <ul>
        <li>文脈化を試みているが、おもに大ざっぱな一般論による（“Throughout history, people have always loved walking”）</li>
        <li>ほかの議論をほのめかす、または示唆するだけ</li>
        <li>議論を高めない複雑な文や語彙を使っている</li>
      </ul>
      <p>そして評価基準の注記：点は、sophistication が単なる語句や言及ではなく、生徒の議論の一部であるときにのみ与えられます。結論に置いた1つの “however” は、ニュアンスのある議論ではありません。緊張関係から築かれ、どの段落でもそれによって限定されている立場は、ニュアンスのある議論です。</p>
      <p>問題の複雑さを理解しないことは、単純化しすぎにつながります。Sophistication はその反対です。Source B の来訪者と Source F の住民がどちらも実在すると見抜き、その両方に答える通りを論じることです。それは<b>限界</b>でもあります。最良の資料が証明できないことを述べるのです。</p>`,
    cam: { target: [ST.context, 1.4, 0.6], az: -6, el: 34, dist: 56 }, lit: 'tension', look: {}, scene: 'context',
    fig: "文脈の中の緊張関係",
  },
  {
    kicker: "Q1 · 完全なエッセイ", title: "採点されたサンプルエッセイ", sub: "Atlas の設問、1つのエッセイ、行ごとに",
    body: `
      <p class="lede">Main Street の設問に対する Atlas 用のエッセイで、約 450 語、40 分間の答案が強ければ届く長さです。続いて、行ごとの得点を示します。</p>
      ${ex("Every town’s main street was built for a purpose, and for most of the last century that purpose was the car. Millbrook’s summer pilot suggests the street can serve more people with the cars gone. <u>The town should close Main Street to cars for good, but only if it builds in the access that deliveries and residents with disabilities need; without that, the closure trades one group of users for another.</u>", "1つ目の段落")}
      ${ex(`The strongest case for closing the street is that people come. During the pilot, average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} and weekend visitors from ${M.n0(C.before[1])} to ${M.n0(C.during[1])} (Source B), an increase of more than a third on weekends. The tourism office’s photograph shows what those numbers looked like: café tables in the roadway and a crowd on foot (Source E). Both sources come from offices that want the pilot to look good, and the photo was taken on a summer Saturday, the busiest day there is. But a count is still a count, and a ${M.pct(M.CH_PCT[0])} rise on ordinary weekdays means the street drew people who were not there before. A main street that more people visit is doing its job better.`, "第2段落")}
      ${ex("More visitors do not mean every shop gains. Dana Okafor, who has sold hardware on Main Street for twenty-two years, writes that her sales “fell by a fifth” because her customers “do not carry forty-pound bags of mulch three blocks” (Source A). Her loss is real, and Priya Lin’s research confirms the pattern: restaurants and cafés “gained the most,” while stores selling bulky goods “lost sales in the first year” (Source C). Yet Lin also reports what fixed it: towns that kept such stores “added short-term loading spaces on side streets.” Okafor’s problem is not the closure itself but a closure without loading, and that is a problem the town can solve.", "第3段落")}
      ${ex("The same is true of access. The delivery drivers’ association says its members “can serve a car-free Main Street” if deliveries are allowed “before 10 a.m.” and side-street loading zones stay (Source D). Ruth Abernathy, who uses a wheelchair, found the nearest accessible space “three blocks away, up the Elm Street hill”; she was glad the street was lively but “could not get to it” (Source F). Her warning, that a street “for people” can become “a street for some people,” names the real risk. Drop-off points at each end and a market-day shuttle are small costs next to the business a busy street brings.", "第4段落")}
      ${ex("The question, then, is not whether cars or people own Main Street, but whether everyone can still reach it. Millbrook should close it, and should judge the closure by the people who could not come before: the shopper with a bag of mulch, the driver with a refrigerator, the woman in the wheelchair.", "第5段落")}
      <table class="data"><tr><th>行</th><th>得点</th><th>理由</th></tr>
        <tr><td>A 論旨</td><td>1点中1点</td><td>下線の文は、資料が支持し、読み手が異議を唱えうる、擁護可能で限定のある立場（閉鎖する、ただしバリアフリーを条件に）をとっている。言い直しではなく、“some say” でもない。</td></tr>
        <tr><td>B 根拠と解説</td><td>4点中4点</td><td>6つの資料すべてが引用されている。必要なのは少なくとも3つ。本論の段落はどれも1つの主張をし、具体的な根拠（数値、引用した語句）を示し、それを説明している。主張は筋道をなす。人が来る。利益は均等ではないが、解決できる。バリアフリーを組み込まなければならない。</td></tr>
        <tr><td>C sophistication</td><td>1点中1点</td><td>資料間の緊張関係（来訪者対バリアフリー、Okafor 対 Lin）を全体にわたって探り、自分の最良の根拠の限界（Source B と E をだれがいつ作ったか）を挙げ、論争をより広い問い、つまり公共の道はだれのためのものか、の中に位置づけている。</td></tr></table>
      <p>${M.EXAM.points} 点中 ${M.EXAM.points} 点。このエッセイがしていないことにも注目してください。資料を順に要約していない。グラフが示す以上のことを主張していない。そして、引用をその意味を述べる文なしに放置することが決してありません。</p>`,
    cam: { target: [ST.table + 2.4, 1.4, 0], az: -8, el: 32, dist: 62 }, lit: 'score', look: { score: 1 }, scene: 'table',
    fig: "六点中六点",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const srcFacts = s => [['who', s.who], ['where', s.where], ['kind', s.kind], ['stance', M.STANCE[s.stance]], ['says', s.gist]];
export const PLATES = {
  tablesrc: { text: "Atlas のサンプル問題の6つの資料（すべて架空）：4つの文章、グラフ（Source B）、写真（Source E）。", facts: () => [['texts', "A, C, D, F"], ['visual', "B（数量的）、E"], ["少なくとも引用", `${E.minSources}`]] },
  pin: { text: "あなたの立場：エッセイが擁護する主張。すべての根拠がこれに結びつけられる。", facts: () => [["Row A", "擁護可能な立場、1点"]] },
  threads6: { text: "根拠として使う資料1つにつき1本の糸。評価基準の上位の段階は、少なくとも3つの資料からの具体的な根拠を求める。", facts: s => [['threads', `${M.tableN(M.U(s, 'table'))} of ${M.SOURCES.length}`], ['needed', `${E.minSources}`]] },
  score: { text: "サンプルエッセイの得点。1点につき立方体1つ。", facts: () => [["Row A", "1点中1点"], ["Row B", "4点中4点"], ["Row C", "1点中1点"], ['total', `${E.points} of ${E.points}`]] },
  sheet: { text: "変わらない文面：どの統合問題の設問にも共通する枠組みで、毎年同じ。", facts: () => [['always', M.STABLE[0]], ['then', `${M.STABLE[1]} …`]] },
  slots: { text: "変わる2つの枠：主題の紹介文（青）と、あなたの立場が答えなければならない具体的な主題（赤）。", facts: s => { const t = M.TOPICS[M.promptAt(s).k]; return [['now', t.from], ["position on", t.subject]]; } },
  section: { text: `セクション II：3つのエッセイで ${E.sectionMin} 分、${E.readingMin} 分間の読む時間を含む。`, facts: () => [["エッセイ1つあたり", `約 ${E.perEssay} 分（CED）`], ['weight', `試験の ${Math.round(100 * E.weight)}%`]] },
  plan: { text: "問題1についての Atlas の推奨計画：読む時間に読み、続いて短い計画、本論、読み直し。", facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "セクションを一周する時計。", facts: s => { const m = M.timeMin(M.U(s, 'timing')); return [['minute', `${Math.floor(m)} of ${E.sectionMin}`], ['doing', M.planAt(m)]]; } },
  ...Object.fromEntries(M.SOURCES.map(s => [`src${s.key}`, { text: `Source ${s.key}。冒頭の紹介文から読む（架空）。`, facts: () => srcFacts(s) }])),
  reading: { text: "冒頭の紹介文：資料をだれが作ったか、どこに出たか、したがってどんな利害をもちうるか。", facts: s => { const t = M.SOURCES[M.srcAt(s).k]; return [['source', t.key], ['who', t.who], ['where', t.where]]; } },
  trays: { text: "仮の立場に対する3つの山：支持する、複雑にする、異議を唱える。", facts: () => ['for', 'complicates', 'against'].map(st => [M.STANCE[st], M.SOURCES.filter(s => s.stance === st).map(s => s.key).join(', ')]) },
  position2: { text: "資料を仕分ける基準となる仮の立場。仕分けたあとで変わることもある。", facts: () => [['position', "車に対して Main Street を閉鎖する"]] },
  sorted: { text: "6つの資料。それぞれが立場によって置かれる。Source A と F は、異なる視点から同じ立場を共有している。", facts: () => M.SOURCES.map(s => [`Source ${s.key}`, M.STANCE[s.stance]]) },
  board: { text: "設問が尋ねていること：町は中心街を車に対して閉鎖すべきかどうか。", facts: () => [["それに答える", "賛成、反対、または条件つきの賛成・反対"]] },
  thesis: { text: "想定する論旨。言い直しは平らに横たわり、“some say, others say” は2つの場所の間で揺れ、擁護可能な立場は立つ。", facts: s => { const t = M.THESES[M.pinAt(s).k]; return [['now', t.name], ['thesis', t.text], ["Row A", `${t.pts}`]]; } },
  srcB2: { text: "Source B、計画局のグラフ。これから根拠として使われる。", facts: () => srcFacts(S('B')) },
  claim: { text: "あなたの主張：立場の理由。根拠が結びつけられたときにだけ立つ。", facts: () => [['claim', "閉鎖は人を中心街にもたらす"]] },
  evthread: { text: "根拠。解説なしに要約されると、ゆるく垂れる。主張の近くにあるが、それを支えていない。", facts: s => [['now', M.threadsU(M.U(s, 'threads')).tie < 0.5 ? 'summary' : "解説で結ばれた"]] },
  commentary: { text: "解説：根拠が何を示し、なぜ主張を支えるのかについての、あなた自身の説明。", facts: () => [['CED', "根拠と主張の間の論理的な関係を築く"]] },
  sentence: { text: "あなたの文：あなた自身の言葉が資料の言葉を運ぶ。", facts: () => [['rule', "資料を使うたびに出典を示す"]] },
  borrowed: { text: "資料からの部分：引用（正確な言葉）、言い換え（その考えをあなたの言葉で）、または要約（その要点を圧縮したもの）。", facts: s => { const c = M.CITE[M.citeAt(s).k]; return [['now', c.name], ['example', c.ex]]; } },
  tag: { text: "出典表示：Source C、またはかっこ内の説明 (Lin article)。", facts: s => [['now', M.CITE[M.citeAt(s).k].tag]] },
  cards6: { text: "6つの資料。論の筋道は必要なものを使う。少なくとも3つ。", facts: s => [["ここまでの引用", `${M.lineSources(M.U(s, 'line'))}`]] },
  linereason: { text: "論の筋道：3つの主張。それぞれが次の主張へ導き、それぞれが2つの資料に支えられている。", facts: () => M.CLAIMS.map((c, i) => [`claim ${i + 1}`, `${c.name} (${c.src.join(', ')})`]) },
  thesis2: { text: "主張が導く先の論旨。", facts: () => [['thesis', M.THESES[2].text]] },
  lineev: { text: "根拠の糸。資料1つずつ。", facts: s => [['threads', `${M.lineShown(M.U(s, 'line'))} of ${M.LINE_N}`], ['sources', `${M.lineSources(M.U(s, 'line'))}`]] },
  chartbars: { text: `Source B（架空）：${C.title.toLowerCase()}。閉鎖前（青）と閉鎖中（赤）。`, facts: () => C.cats.map((c, i) => [c, `${M.n0(C.before[i])} → ${M.n0(C.during[i])}`]) },
  diff: { text: "差（閉鎖中から閉鎖前を引いたもの）と、閉鎖前に対する割合。測っているのは来訪者で、売上ではない。", facts: () => C.cats.map((c, i) => [c, `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`]) },
  claim2: { text: "あなたの主張が、意見の異なる資料によって試される。", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  opposing: { text: "Source A が押し返す：パイロット中に売上が落ちた金物店の店主。", facts: () => srcFacts(S('A')) },
  concede: { text: "譲歩：正しい部分を認める。主張は、すべての店ではなく、ほとんどの店に狭められる。", facts: () => [['CED', "競合する主張の全部または一部を受け入れる"]] },
  rebut: { text: "反駁：別の資料（Lin、Source C）が、反論の残りに答える。", facts: () => [['CED', "主張の一部が成り立たないことを示す別の根拠"]] },
  stair: { text: "階段としての行 B：各段が評価基準の1つの段階。", facts: () => M.ROWB.map(b => [`${b.pts}`, b.comm]) },
  climber: { text: "答案。根拠と解説がよくなるにつれて上っていく。", facts: s => { const b = M.ROWB[M.stairAt(s).k]; return [['points', `${b.pts}`], ['evidence', b.evid], ['commentary', b.comm]]; } },
  tension: { text: "資料間の緊張関係：より多い来訪者（Source B）対、通りに行けない住民（Source F）。", facts: () => [["行 C の道筋", M.ROWC[0]]] },
  pin3: { text: "あなたの立場。2つの資料の間に保たれ、両方によって限定される。", facts: () => [['position', "閉鎖する、ただしバリアフリーを組み込む"]] },
  ctx: { text: "より広い文脈：論争は、より大きな問いの一部。", facts: () => [["行 C の道筋", M.ROWC[1]]] },
};
