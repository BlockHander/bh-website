// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The passage is Roosevelt's own words (source in model.js); the
// prompt, theses, paragraphs and the sample essay are written for Atlas and the pages say so. Rubric wording is the
// College Board's scoring rubric for Question 2 (effective Fall 2019) and the CED (effective Fall 2024).
import * as M from './model.js';
import { ST } from './world.js';

const { EXAM, ROWS, SENT, CHOICES, MOVES, BODIES, THESES, CHAIN, BANDS, ESSAY, SCORE, TRAPS } = M;
// a quotation set off like an equation, with its source
const q = (t, who) => `<blockquote style="border-left: 1px solid var(--mid); margin: 0 0 14px; padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
// a student's (Atlas-written) writing, set as a draft
const draft = (t, who = "Atlas用に作成") => `<div style="border: 1px dashed var(--faint); border-radius: 8px; padding: 10px 14px; margin: 0 0 14px; font: 16px/1.5 var(--serif); color: var(--strong)">${t}<br><span style="font: 11px var(--mono); color: var(--muted)">${who}</span></div>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const stable = M.PROMPT_STABLE.replace(/\[[^\]]+\]/g, m => `<i>${m}</i>`);
const tasks = `<ul>${M.PROMPT_TASKS.map(t => `<li>${t}</li>`).join('')}</ul>`;
const passage = `<ol class="passage">${SENT.map((s, i) => `<li${i && s.p !== SENT[i - 1].p ? ' class="pp"' : ''}>${s.text}</li>`).join('')}</ol>`;
const prompt = `${q(`${M.BACKGROUND} ${M.TASK}`, "Atlas用に作った問2の設問")}<p>In your response you should do the following:</p>${tasks}`;
const range = m => `${m.a}–${m.b}`;
const pts = n => `${n} ${n === 1 ? 'point' : 'points'}`;
const B = k => BANDS[k];
const pace = M.PACE.reduce((a, p) => a + p[1], 0);

export const PAGES = [
  {
    kicker: "第6章", title: "修辞分析エッセイ", sub: "問2：書き手は何をし、なぜか",
    body: `
      <p class="lede">Question 2 hands you a passage of nonfiction, ${EXAM.words[0]} to ${EXAM.words[1]} words long, and asks what choices its writer made and why those choices work on the people the writer was addressing.</p>
      <p>The figure lays a whole passage on the table: the opening of Franklin D. Roosevelt’s first inaugural address, ${M.WORDS} words in ${SENT.length} sentences, one grey bar for each stretch of a line. A reader’s highlighter lights one choice at a time in red. Then two blue threads run from it, one to the writer’s purpose and one to the audience.</p>
      <p>A <b>rhetorical analysis</b> is an essay about those threads. Highlighting is only where it starts. The points come from explaining how each choice serves the writer’s purpose with that audience.</p>
      ${tbl(['row', 'scores', 'points'], ROWS.map(r => [r.key, r.name.toLowerCase(), `0–${r.max}`]))}
      <p>The essay is worth ${EXAM.points} points. The three essays of Section II share ${EXAM.section}, including a ${EXAM.reading}-minute reading period, and make up ${EXAM.weight}% of the exam score. About ${EXAM.minutes} minutes per essay is the recommended pace.</p>
      <p>This chapter follows the essay in the order you write it: the prompt, the situation, the choices, a thesis, a plan, evidence and commentary, each rubric row, and a full sample essay on the Roosevelt passage, scored row by row. It puts to work the skills of Chapters 1 to 4: the rhetorical situation, introductions and conclusions, claims and theses, the line of reasoning and commentary, and style.</p>`,
    cam: { target: [ST.strip + 3.2, 0.6, 0.4], az: -12, el: 44, dist: 64 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "選択と、その目的",
  },
  {
    kicker: "問2 · 設問", title: "プロンプト", sub: "変わらない文言と、その前の行",
    body: `
      <p class="lede">問2の設問はどれも同じ言葉を使います。年ごとに変わるのは、角括弧の部分だけです。</p>
      ${q(`<i>[Background on the rhetorical situation].</i> ${stable}`, "変わらない設問の文言、AP English Language CED")}
      <p>その下に5つの課題が来ます。毎年同じです。</p>
      ${tasks}
      <p>“Read the passage carefully” の前の行が<b>背景</b>です。誰が、いつ、誰に向けて、どんな機会に書いた文章かを1〜2文で述べます。これを証拠として扱いましょう。文章を1語も読む前に修辞的状況を教えてくれるので、使うことが期待されています。この章の文章についての設問は次のとおりです。</p>
      ${q(`${M.BACKGROUND} ${M.TASK}`, "Atlas用に作った問2の設問")}
      ${tbl(["背景から", ''], M.FACTS.map(f => [f.name, f.val]))}
      <p>課題文の終わりもよく読みましょう。“To convey his message about the crisis” は、すべての選択が何に結びつかなければならないかを教えます。CEDの見本のように、メッセージを明示する設問もあります。“to convey her message that perseverance can make a difference.” 論旨がその句を繰り返すだけなら、設問の言い直しです。書き手がどうそこに至るかを述べなければなりません。</p>
      <p>${pace}分間の使い方の一例です。</p>
      ${tbl(['step', 'minutes'], M.PACE.map(p => [p[0], p[1]]))}
      <p>図は背景の行を赤く照らします。4つの事実がカードから1つずつ浮き上がり、修辞的状況の盤に収まります。</p>`,
    cam: { target: [ST.prompt + 1.2, 0.4, 0.2], az: -6, el: 50, dist: 46 }, lit: 'background', look: {}, scene: 'prompt',
    fig: "証拠として読む背景の行",
  },
  {
    kicker: "問2 · 修辞的状況", title: "状況を読む", sub: "exigence、聞き手、目的、背景",
    body: `
      <p class="lede">選択を探す前に、まず状況を知るために文章を1回読みます。選択は、状況に照らしてのみ説明できます。</p>
      <p>文章の<b>修辞的状況</b>は、exigence（切迫した要因）、目的、聞き手、書き手、背景、メッセージをまとめたものです。</p>
      <ul>
        <li><b>exigence</b>（切迫した要因）は、書き手に、いま書かせるきっかけです。</li>
        <li><b>目的</b>は、書き手が達成したいことです。文章に複数あることもあります。</li>
        <li><b>聞き手</b>は、共通のまたは個別の信念、価値観、必要、背景をもっています。</li>
        <li><b>背景（context）</b>は、時、場所、機会です。</li>
      </ul>
      ${tbl(['', "ルーズベルト、1933年"], [['writer', M.SITUATION.writer], ['audience', M.SITUATION.audience], ['exigence', M.SITUATION.exigence], ['purpose', M.SITUATION.purpose], ['context', M.SITUATION.context]])}
      <p>目的は設問だけでなく、文章そのものの中に探しましょう。ルーズベルトは2回述べています。彼は “convinced that you will again give that support to leadership”（文7）と言い、“This Nation asks for action, and action now”（文${SENT.length}）で結びます。その間のすべては、この要請への準備として読めます。</p>
      <p>次に、この聞き手が何を信じ、恐れ、必要としているかを問います。書き手はその像を念頭に選択します。ルーズベルトの聞き手は貯蓄と仕事を失い、銀行を信用せず、指導者が回復を約束するのを前にも聞いていました。希望を受け入れる前に、誠実さが必要だったのです。聞き手についてのこの1文が、文章のほとんどすべての選択を説明します。</p>
      <p>図では、exigenceが背景の地面から赤く立ちのぼります。書き手はメッセージで応え、それが聞き手に届くと、その上に目的が青く現れます。</p>`,
    cam: { target: [ST.situation, 1.2, 0.2], az: -10, el: 26, dist: 44 }, lit: 'exigence', look: {}, scene: 'situation',
    fig: "誰が、誰に、なぜいま",
  },
  {
    kicker: "問2 · 選択", title: "技法ではなく選択", sub: "書き手が何をしているか、そしてなぜかを述べる",
    body: `
      <p class="lede"><b>修辞的選択</b>とは、聞き手に届くために書き手が行うあらゆる決定です。何を含めるか、どの順序か、どの言葉か、どんな種類の文か。小論文では、書き手が何をしているか、そしてなぜかを述べます。</p>
      <ul>
        <li><b>証拠と例</b>：事実、逸話、細部の列挙、聞き手が知っている文章への引喩。</li>
        <li><b>比較</b>：直喩、隠喩、類推、逸話。聞き手が共有し理解していてはじめて効きます。</li>
        <li><b>語彙と構文</b>：語の選択と文の構造。聞き手が書き手をどう見るかを形づくります。</li>
        <li><b>展開の方法</b>：語り、原因と結果、比較と対照、定義、描写。</li>
        <li><b>配列</b>：何が最初に来て、何が後に取っておかれ、どこで文章が転じるか。</li>
      </ul>
      <p>よくある間違いは技法探しです。“Roosevelt uses anaphora, metaphor and pathos.” ラベルだけでは何も説明しません。採点基準で1点の小論文は、“rhetorical choices with little or no explanation” に言及するものと説明されています。技法の名前を知っていれば挙げてもかまいませんが、文は書き手が何をするかを表す動詞の上に組み立てましょう。</p>
      ${tbl(['sentence', 'Roosevelt…', "ラベルは、欲しければ", "なぜ効くのか"], CHOICES.map(c => [c.n, c.name, c.device, c.why]))}
      <p>選択を表す動詞：concedes、catalogs、contrasts、redefines、blames、alludes、delays、repeats、praises、mocks、warns、invites。どれも、そのまま “why” につながります。</p>
      <p>図は5つの選択を順に走らせます。蛍光ペンが当たるたびに、ルーズベルトがしていることを示す赤いタグが浮かび、青い糸がそれを彼の目的と聞き手に結びつけます。</p>`,
    cam: { target: [ST.strip + 1.6, 0.4, -0.6], az: -6, el: 52, dist: 50 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "5つの選択を1つずつ",
  },
  {
    kicker: "問2 · 採点基準A行", title: "選択を分析する論旨", sub: "A行：1点と、何がそれを得るか",
    body: `
      <p class="lede">A行は1点で、“responds to the prompt with a defensible thesis that analyzes the writer’s rhetorical choices” という答案に与えられます。</p>
      <p>採点基準の判定規則によると、論旨が次のいずれかなら点になりません。</p>
      <ul>
        <li>設問を言い直すだけ。</li>
        <li>書き手の修辞的選択に触れていない。</li>
        <li>文章を描写または繰り返すだけで、擁護を要する主張になっていない。</li>
      </ul>
      <p>それ以外についてはかなり寛容です。論旨は、文が近くにあれば複数の文でもかまいません。小論文のどこにあってもよく、擁護できる必要があります。つまり、それを支えうる証拠が文章に少なくとも一部はなければなりません。小論文の構成を予告したり要点を列挙したりする必要はなく、残りの小論文がそれをうまく支えていなくても点になります。</p>
      ${tbl(["論旨（Atlas用に作成）", "Row A"], [...THESES.map(t => [t.text, t.ok ? `1: ${t.why}` : `0: ${t.why}`]), ["Roosevelt uses ethos, pathos, and logos to convey his message.", "0点：分類名を挙げるだけで、ルーズベルトが何をするか、なぜかは述べない"]])}
      <p>点になる論旨は3つのことをします。書き手が何をするか（損失を認め、そして責任の所在を移す）、その選択が果たす目的（信頼、そして支持）、そして聞き手（おびえた国民）を挙げます。実用的な型：<i>By [doing what], [the writer] [achieves what] with [whom].</i></p>
      <p>図では、論旨は選択と目的という2本の柱に載らなければなりません。言い直しはどちらにも載らず、落ちます。要約は目的にしか届かず、傾いて倒れます。分析的な論旨は両方にまたがって立ちます。</p>`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 14, dist: 40 }, lit: 'thesisplank', look: {}, scene: 'thesis',
    fig: "論旨は選択と目的の上に立つ",
  },
  {
    kicker: "問2 · 構成", title: "小論文を組み立てる", sub: "文章の動きに沿うか、選択ごとにするか",
    body: `
      <p class="lede">うまくいく計画は2つあります。最初の本論段落を書く前に、どちらかを選びましょう。</p>
      <p><b>文章の動きに沿う。</b>文章を順にたどり、各段階に1つの本論段落を割り当て、各段階が次をなぜ準備するのかを説明します。ルーズベルトの文章は5つの段階で動きます。</p>
      ${tbl(['sentences', "ルーズベルト"], MOVES.map(m => [range(m), m.name]))}
      <p>この計画は推論の筋道を見えやすくします。小論文の順序が文章自体の順序を映すからです。つなぎはほとんどひとりでに書けます。“Having admitted the losses, Roosevelt next explains who caused them.”</p>
      <p><b>選択ごとにする。</b>各段落に1つの選択を割り当て、文章全体からその事例を集めます：${BODIES.choice.map(b => `${b.name}（文${b.s.join(', ')}）`).join('; ')}。採点基準はこれを認めています。答案は “multiple instances of the same rhetorical choice if each instance further contributes to the argument, purpose, or message” をたどってもかまいません。危険は、間に推論の筋道がない技法の一覧になることです。各段落の終わりで、その選択を次の選択に結びつけましょう。</p>
      <p>どちらでも、各本論段落は選択について主張し、証拠で支え、解説で説明します。つなぎは、主張が次に来ることだけでなく、1つの主張が次へどうつながるかを示すために使います。“Secondly” ではなく、“Having shown…”、“Only then…”、“That trust lets him…” のように。</p>
      <p>図は3つの本論段落を、引用する文に結びます。動きごとに組み立てると、糸は順に走ります。選択ごとに組み立てると、糸は文章全体に扇状に広がります。</p>`,
    cam: { target: [ST.organize + 0.8, 0.6, 0], az: -4, el: 52, dist: 56 }, lit: 'bodies', look: {}, scene: 'organize',
    fig: "3段落の2つの計画",
  },
  {
    kicker: "問2 · 証拠", title: "証拠：短く埋め込んだ引用", sub: "主張と、それを証明する言葉",
    body: `
      <p class="lede">問2では、証拠は文章自身の言葉です。短く引用し、各引用を自分の文に組み込みましょう。</p>
      <ul>
        <li><b>選択を担う言葉を引用する</b>：数語、句、せいぜい節まで。長い引用は解説を押しのけますが、点は解説にあります。</li>
        <li>引用を自分の文の文法の一部になるよう<b>埋め込む</b>。書き手が資料を自分の考えに織り込むのと同じです。</li>
        <li><b>正確に引用する。</b>省いた語は省略記号（ … ）で、変えた語は角括弧 [ ] で示します。</li>
        <li>読み手の助けになるなら、<b>どこかを示す</b>：“in sentence 10,” “in the second paragraph.”</li>
      </ul>
      ${draft("Roosevelt says this: “We are stricken by no plague of locusts.” This is a metaphor.", "放り込んだ引用（Atlas用に作成）")}
      ${draft("By insisting that the nation is “stricken by no plague of locusts,” Roosevelt rules out the idea that the Depression is a natural disaster, one his listeners could only wait out.", "埋め込んだ引用（Atlas用に作成）")}
      <p>最初の文は引用で止まり、ラベルを添えるだけです。2つ目の文は${M.EMBED_WORDS}語を選び、文を自分のものにし、すでに解説に半分入っています。</p>
      <p>具体的な証拠とは、言葉づかいが重要な証拠です。採点基準の3点・4点の小論文は “focus on the importance of specific words and details from the passage.” 段落全体ではなく “withered leaves” や “money changers” を引用し、その言葉がなぜかを述べましょう。</p>
      <p>図では、短い赤い引用が自分の文の隙間に落ち、言葉がその周りに閉じます。長い引用は文の横に落ちて、文を止めます。</p>`,
    cam: { target: [ST.evidence, 0.8, -0.6], az: -8, el: 34, dist: 36 }, lit: 'embed', look: {}, scene: 'evidence',
    fig: "自分の文の中の引用",
  },
  {
    kicker: "問2 · 解説", title: "Commentary(解説)", sub: "選択、効果、目的、聞き手",
    body: `
      <p class="lede"><b>解説</b>とは、あなたの推論です。証拠が主張をどう支え、それが推論の筋道になぜ重要かを説明します。修辞分析では、その推論は4つのつながりに沿って進みます。</p>
      ${tbl(['link', 'ask', "ルーズベルト"], CHAIN.map(c => [c.name, c.ask, c.ex]))}
      <p>まとめると、4つのつながりが分析の1文になります（Atlas用に作成）。</p>
      ${draft("When Roosevelt insists that the nation is “stricken by no plague of locusts,” he rules out a disaster sent by nature, so that the crisis becomes a human failure that human action can repair: a hope his frightened, angry listeners can act on.")}
      <p>弱い解説は最初のつながりで止まります。</p>
      <ul>
        <li>“This shows that things were bad.” 引用を言い換えて繰り返しているだけです。</li>
        <li>“This appeals to pathos.” 効果にラベルを貼るだけで、どんな感情を、誰に、何のために、を述べていません。</li>
        <li>“This makes the reader want to keep reading.” これまでに書かれたどんな文章にも当てはまります。</li>
      </ul>
      <p>推論を運ぶ言葉：<i>so that, because, which lets him, by …ing, in order to, only after</i>。あなたの文が別の文章についての小論文に移せるなら、まだこの文章についての解説ではありません。</p>
      <p>図では、青い糸が選択から効果へ、目的へ、そして聞き手へと引かれます。糸が着くたびに、各駅がその問いを投げかけます。</p>`,
    cam: { target: [ST.chain, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'cpurpose', look: {}, scene: 'chain',
    fig: "解説の4つのつながり",
  },
  {
    kicker: "問2 · 採点基準B行", title: "B行：証拠と解説", sub: "4点、1つの段落を段階ごとに改善",
    body: `
      <p class="lede">B行は最大${ROWS[1].max}点で、採点基準で最も高い配点です。小論文全体を採点しますが、ここでは1つの段落がその代わりをして、段階ごとに書き直されます（すべてAtlas用に作成）。</p>
      ${tbl(['', 'evidence', 'commentary'], [['0', "論旨を言い直す、与えられた情報を繰り返す、または無関係である", ''], ['1', "おおむね一般的", "証拠を要約する。それが議論をどう支えるかは説明しない"], ['2', "具体的で関連のある根拠がいくつかある", "一部を説明するが、推論の筋道がない、または誤っている"], ['3', "論証の筋道にあるすべての主張に、具体的な根拠がある", "一部を説明する。少なくとも1つの選択が目的にどう貢献するかを説明する"], ['4', "論証の筋道にあるすべての主張に、具体的な根拠がある", "一貫して説明する。複数の選択が目的にどう貢献するかを説明する"]])}
      ${draft(B(0).text, `${pts(B(0).pts)}：証拠なし、選択なし`)}
      ${draft(B(1).text, `${pts(B(1).pts)}：要約とラベル。証拠は一般的`)}
      ${draft(B(2).text, `${pts(B(2).pts)}：具体的な引用はあるが、“pathos” や “emotional” はほとんど何も説明しない`)}
      ${draft(B(3).text, `${pts(B(3).pts)}：1つの選択が目的に結びつき、推論の筋道の中にある`)}
      ${draft(B(4).text, `${pts(B(4).pts)}：選択を細部と順序を通して説明し、次の主張につなげている`)}
      <p>採点基準から2つの注意があります。意思疎通を妨げる文法上または表記上の誤りがある文章は、4点目を得られません。また4点目には複数の選択が必要ですが、それぞれが目的に貢献するなら、同じ選択の複数の事例でもかまいません。</p>
      <p>図は段落をブロックごとに組み上げます。灰色の言い直し、要約、赤い引用、説明、目的への青い結びつき、先へ進む青いつながり。赤い列が点を数えます。</p>`,
    cam: { target: [ST.bands - 0.4, 1.4, 0], az: -8, el: 26, dist: 40 }, lit: 'para', look: {}, scene: 'bands',
    fig: "1つの段落、5つの段階",
  },
  {
    kicker: "問2 · 採点基準C行", title: "C行：洗練", sub: "複雑さ、背景、鮮やかな文体",
    body: `
      <p class="lede">C行は1点で、“demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation” という答案に与えられます。</p>
      <p>採点基準は、それを得る3つの方法を挙げています。</p>
      <ol>
        <li>修辞的状況を踏まえて、書き手の修辞的選択の意義や関連性を説明する。</li>
        <li>文章の複雑さや緊張の目的または機能を説明する。</li>
        <li>一貫して鮮やかで説得力のある文体を用いる。</li>
      </ol>
      <p>ほのめかすだけの小論文には与えられません。大げさな書き出し（“Since the beginning of time…”）は数えられません。他の見方へのほのめかし（“While some may argue…”）、関係を見ずに1つずつ調べた選択、単純化しすぎた複雑さ、分析の助けにならない難解な言葉も同じです。洗練は議論の一部でなければならず、句や言及ではいけません。</p>
      <p>ルーズベルトの文章には本物の<b>緊張</b>があります。彼は “${M.TENSION.candor}” を認めなければなりませんが、国民の真の敵と呼ぶ恐れをあおってはなりません。彼は1つの主張でそれを解きます。苦難は “comes from ${M.TENSION.hinge}” であるという主張です。悪い知らせは良い知らせでもあり、人の失敗は人が直せるからです。選択がどう連携してこの均衡を保つかを説明する小論文は、リストの最初の2つを果たしています。</p>
      <p>より広い背景は、選択を説明するなら役立ちます。この抜粋は、ルーズベルトが演説の終わり近くで “${M.LATER.power}” を求める要請を準備しています。危機が人の引き起こした緊急事態だと受け入れた聞き手は、その権限を認める用意ができています。</p>
      <p>文体は最も計画しにくい道です。分析を運ぶ正確な動詞と明快な文は、借り物の語彙より価値があります。</p>
      <p>図では、率直さと自信が1本の梁から吊られます。梁は揺れ、蝶番の上で水平に落ち着き、赤く照らされます：“${M.TENSION.hinge}.”</p>`,
    cam: { target: [ST.tension, 2.4, 0], az: -6, el: 14, dist: 36 }, lit: 'fulcrum', look: {}, scene: 'tension',
    fig: "保たれた緊張",
  },
  {
    kicker: "問2 · 導入と結び", title: "導入と結び", sub: "分析を枠づけ、そして広げる",
    body: `
      <p class="lede">導入は文章を状況の中に置き、論旨を述べます。結びは、その選択がなぜ重要だったかを述べます。</p>
      <p><b>導入</b>は、主題と書き手を聞き手に紹介し、論旨を示すこともあり、背景で読み手の位置づけを助けることもあります。問2では、歴史の段落ではなく、2〜3文です。</p>
      <ol>
        <li>背景と文章から分かる状況：誰が、いつ、誰に、どんな圧力のもとで。</li>
        <li>課題を難しくしたもの（ここでは、聞き手がすでに約束を聞いていたこと）。</li>
        <li>論旨。</li>
      </ol>
      <p>どんな小論文にも使える書き出しは避けましょう。辞書の定義、“Throughout history…”、“In this essay I will…”。</p>
      <p><b>結び</b>は、議論を一つのまとまった終わりに導きます。より広い文脈での議論の意義を説明したり、つながりを作ったり、含意を説明したりしてもかまいません。本論段落の要約は、読み手がいま読んだこと以外の何も加えません。結びでは一歩引きましょう。選択は全体として何を達成し、なぜこの状況はそれを必要としたのか。C行の考えは、そこで仕上がることが多いです。</p>
      ${draft(ESSAY[0].text, "見本の小論文の導入（Atlas用に作成）")}
      <p>見本の導入は、日付、聞き手の状態、難しさを2文で述べ、続けて論旨を示します。結びは次のページにあり、選択が解く緊張を説明します。</p>
      <p>図は見本の小論文の段落を1つずつ持ち上げます。導入と結びが本論を枠づけ、その糸も文章へ戻ります。</p>`,
    cam: { target: [ST.essay + 1.4, 0.4, 0], az: -8, el: 48, dist: 58 }, lit: 'frame', look: {}, scene: 'essay',
    fig: "本論を囲む枠",
  },
  {
    kicker: "問2 · 文章", title: "文章", sub: "ルーズベルト、1933年：設問と本文",
    body: `
      <p class="lede">Here is a full Question 2 task for this chapter. The prompt is written for Atlas; the passage is the opening of Roosevelt’s first inaugural address, ${M.WORDS} words in ${M.PARAS} paragraphs, numbered by sentence.</p>
      ${prompt}
      ${passage}
      <p style="font: 12px var(--mono); color: var(--muted)">Franklin D. Roosevelt, First Inaugural Address, March 4, 1933, from Inaugural Addresses of the Presidents of the United States (Senate Document 101-10), via the Avalon Project, Yale Law School.</p>
      <p>Before you read the sample essay, try it yourself: read the passage twice, mark three choices, and write a thesis.</p>`,
    cam: { target: [ST.strip + 1.8, 0.2, 0], az: 0, el: 62, dist: 66 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "文章を一行ずつ",
  },
  {
    kicker: "問2 · 見本の小論文", title: "サンプルエッセイ", sub: "ルーズベルトの文章を分析する",
    body: `
      <p class="lede">A full response to the prompt on the previous page, written for Atlas: ${M.ESSAY_WORDS} words, an introduction, three body paragraphs that follow the passage’s movement, and a conclusion.</p>
      ${ESSAY.map(p => `<p style="font: 17px/1.5 var(--serif); color: var(--strong)">${p.text}</p>`).join('')}
      <p style="font: 11px var(--mono); color: var(--muted)">sample essay written for Atlas</p>
      <p>Notice what each body paragraph does first: it states a claim about what Roosevelt does (“begins by promising candor,” “turns to its cause,” “widens the blame into a moral lesson”). The quotations are short and inside the essay’s own sentences. Every paragraph ends by saying what the choice does for his purpose with his audience.</p>
      <p>In the figure each paragraph in turn lifts off the stack, and its threads run back to the sentences it quotes.</p>`,
    cam: { target: [ST.essay + 0.2, 0.4, 0], az: -4, el: 52, dist: 60 }, lit: 'body', look: {}, scene: 'essay',
    fig: "すべての引用に糸がある",
  },
  {
    kicker: "問2 · 採点された見本", title: "採点された見本", sub: `行ごと：${SCORE.map(r => r.pts).join(' + ')} = ${M.TOTAL}`,
    body: `
      <p class="lede">見本は${EXAM.points}点中${M.TOTAL}点を得ます。その理由を、採点基準の言葉で行ごとに示します。</p>
      ${tbl(['row', 'points', 'why'], SCORE.map(r => [r.row, `${r.pts} of ${ROWS.find(x => x.key === r.row).max}`, r.why]))}
      <p><b>A行。</b>導入の最後の文は、2つの選択（損失を認めること、原因を自然から銀行家へ移すこと）、その目的（聞き手が “can correct” できる危機）、求める反応（“action, and action now” への支持）を挙げています。文章から擁護でき、設問を言い直してもいません。</p>
      <p><b>B行。</b>すべての主張に具体的な証拠があります。${M.LOSSES}節の損失の列挙、“plague of locusts”、“money changers”。解説も一貫しています。各引用の後に、それが何をするか（自然災害を “rules out” する、楽観論者から “separates himself”）と、それがこの聞き手になぜ重要かが続きます。本論段落は推論の筋道を作っています。どの段落も前の段落から始まるからです（“Having admitted the damage…”、“Roosevelt then widens the blame…”）。複数の選択が説明されているので、4点目が得られます。</p>
      <p><b>C行。</b>結びは文章の緊張、つまり誠実さと安心させることの対立と、選択がそれをどう解くかを説明しています。この考えは結びの飾りではありません。本論段落が率直さから責任、再興へと築いています。</p>
      <p>何が点を下げるでしょうか。解説をラベル（“This is a metaphor”）に置き換えると、B行は1または2に下がります。結びから緊張を削ると、C行はおそらく失われますが、A行とB行は得点できます。</p>
      <p>図は6つの点をそれぞれの行に落とします。</p>`,
    cam: { target: [ST.score + 0.4, 0.4, 0], az: -6, el: 46, dist: 42 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "6つの点を、行ごとに",
  },
  {
    kicker: "問2 · 罠", title: "よくある罠", sub: "それぞれの対処",
    body: `
      <p class="lede">問2の低得点の多くは、いくつかの習慣から生まれます。どれも分析のように見えて、そうではありません。</p>
      ${tbl(['trap', 'fix'], TRAPS.map(t => [t.name, t.fix]))}
      <ul>
        <li><b>要約への流れ</b>：文章を順に語り直すだけ（“Then he says…”）で、語り直した部分が何をしているかを述べない段落。すべての本論段落を、書き手の選択を表す動詞で始めましょう。</li>
        <li><b>技法探し</b>：3つの用語についての3つの段落。読み手が評価するのは選択の機能であって、名前ではありません。</li>
        <li><b>ありきたりな効果</b>：“makes the reader think,” “grabs attention,” “creates an emotional appeal.” 聞き手を名指しし、その選択が彼らに何を信じさせ、何をさせるかを述べましょう。</li>
        <li><b>放り込んだ引用</b>：自分の言葉が何も周りにない、文章の一文。数語を埋め込みましょう。</li>
        <li><b>訴えの小論文</b>：エートス、パトス、ロゴスに1段落ずつ。訴えは選択の効果であって、小論文の構成案ではありません。</li>
        <li>ほかに、書き手が正しいかどうかを論じること（問2が問うのは文章がどう働くかで、賛成かどうかではありません）、背景の行を無視すること、最後の段落の前に時間が尽きること。短い3つの本論段落がある完成した小論文は、長い最初の段落しかない未完成の小論文に勝ります。</li>
      </ul>
      <p>図は推論の筋道を、文章から論旨への飛び石として並べます。罠の石が1つずつ赤くなって沈みます。</p>`,
    cam: { target: [ST.traps, 0.6, 0], az: -6, el: 26, dist: 42 }, lit: 'trap', look: {}, scene: 'traps',
    fig: "段階のように見える石",
  },
];

// live state for plates: the beat each scene is on
const ch = s => CHOICES[M.beat(s, 'strip', CHOICES.length).k];
const band = s => BANDS[M.beat(s, 'bands', BANDS.length).k];
const th = s => THESES[M.beat(s, 'thesis', 3).k];
const ep = s => ESSAY[M.beat(s, 'essay', ESSAY.length).k];
const tr = s => TRAPS[M.beat(s, 'traps', TRAPS.length).k];

export const PLATES = {
  passage: { text: `ルーズベルトの第1期就任演説の冒頭：${SENT.length}文${M.PARAS}段落、${M.WORDS}語を一行ずつ並べたもの。灰色の棒はそれぞれ、テキストの1行の区間。`, facts: () => [['delivered', "1933年3月4日"], ['length', `${M.WORDS} words`], ["問2の文章", `${EXAM.words[0]}–${EXAM.words[1]}語`]] },
  choice: { text: "いま強調されている選択：ルーズベルトがしていることと、それを行う言葉。", facts: s => { const c = ch(s); return [['sentence', `${c.n}`], ["ルーズベルト", c.name], ["言葉", `“${c.quote}”`], ['why', c.why]]; } },
  purpose: { text: "目的：書き手が達成したいこと。小論文のすべての選択はこれに結びつく。", facts: () => [['Roosevelt’s', M.SITUATION.purpose]] },
  audience: { text: "聞き手：書き手が念頭に置く、信念、恐れ、必要をもつ聞き手。", facts: () => [['Roosevelt’s', M.SITUATION.audience]] },
  promptcard: { text: "設問カード。課題文と5つの箇条書きは毎年同じで、角括弧の空欄、書き手とメッセージが変わる。", facts: () => [['task', "analyze the rhetorical choices"], ['changes', "背景、書き手、メッセージ"]] },
  background: { text: "背景の行：誰が、いつ、誰に、どんな機会に。文章より先に渡される修辞的状況そのもの。", facts: s => { const k = Math.min(M.FACTS.length - 1, Math.floor((M.U(s, 'prompt') - 0.06) / 0.16)); return M.FACTS.map((f, i) => [f.name, i <= k ? f.val : '…']); } },
  situationboard: { text: "文章を読む前に、背景から埋める修辞的状況。", facts: () => M.FACTS.map(f => [f.name, f.val]) },
  context: { text: "背景（context）：文章が書かれた、または語られた時、場所、機会。", facts: () => [["ルーズベルト", M.SITUATION.context]] },
  writer: { text: "書き手：誰が、どんな立場で語っているか。ルーズベルトは就任日の新大統領として語る。", facts: () => [["ルーズベルト", M.SITUATION.writer]] },
  exigence: { text: "exigence（切迫した要因）：書き手に、いま書かせるきっかけ。", facts: () => [["ルーズベルト", M.SITUATION.exigence]] },
  crowd: { text: "聞き手：共通のまたは個別の信念、価値観、必要、背景。書き手の選択がそれに応える。", facts: () => [["ルーズベルト", M.SITUATION.audience]] },
  message: { text: "メッセージ：文章が聞き手に伝えること。", facts: () => [["ルーズベルト", "危機は現実で、人が作ったもので、行動によって元に戻せる"]] },
  aim: { text: "目的：書き手が文章に達成してほしいこと。複数あることもある。", facts: () => [["ルーズベルト", M.SITUATION.purpose]] },
  posts: { text: "A行の論旨が拠って立つもの：書き手の少なくとも1つの修辞的選択と、それが果たす目的または効果。", facts: () => [["点になる", "書き手の修辞的選択を分析する、擁護できる論旨"]] },
  thesisplank: { text: "採点基準に照らして試されている論旨。", facts: s => { const t = th(s); return [['thesis', t.text], ["Row A", t.ok ? "1点" : "0点"], ["理由：", t.why]]; } },
  movements: { text: "文章の動き：5つの段階を順に。小論文はそれに沿い、段階ごとに1段落とすることができる。", facts: () => MOVES.map(m => [`sentences ${range(m)}`, m.name]) },
  bodies: { text: "3つの本論段落と、それぞれが引用する文。", facts: s => { const w = M.orgW(M.U(s, 'organize')), o = w < 0.5 ? BODIES.movement : BODIES.choice; return [['organized', w < 0.5 ? "動きごと" : "選択ごと"], ...o.map((b, i) => [`paragraph ${i + 1}`, `${b.name}：文${b.s.join(', ')}`])]; } },
  sentence: { text: "あなたの文。主張と解説はあなたの言葉で作り、引用はその内側に置く。", facts: () => [["あなたの言葉", "主張と解説"], ["書き手の", "数語、正確に引用"]] },
  embed: { text: "自分の文に埋め込んだ短い引用：選択を説明する語だけ。", facts: () => [['quoted', `“${M.EMBED.quote}”`], ['from', `sentence ${M.EMBED.n}`], ['length', `${M.EMBED_WORDS} words`]] },
  blockquote: { text: "放り込んだ引用：自分の言葉が周りにない、文章の長い一続き。解説が要る場所を取ってしまう。", facts: () => [['instead', "数語を引用し、それを説明する"]] },
  cchoice: { text: `${CHAIN[0].name}: ${CHAIN[0].ask}`, facts: () => [["ルーズベルト", CHAIN[0].ex]] },
  ceffect: { text: `${CHAIN[1].name}: ${CHAIN[1].ask}`, facts: () => [["ルーズベルト", CHAIN[1].ex]] },
  cpurpose: { text: `${CHAIN[2].name}: ${CHAIN[2].ask}`, facts: () => [["ルーズベルト", CHAIN[2].ex]] },
  caudience: { text: `${CHAIN[3].name}: ${CHAIN[3].ask}`, facts: () => [["ルーズベルト", CHAIN[3].ex]] },
  gauge: { text: "B行：証拠と解説、小論文全体で0〜4点。", facts: s => [["この段落", pts(band(s).pts)]] },
  para: { text: "いま示されている段階の段落。含むものから組み立てられる。", facts: s => { const b = band(s); return [['band', pts(b.pts)], ['text', b.text]]; } },
  fulcrum: { text: `文章の蝶番：苦難は “${M.TENSION.hinge}.” から来る。人が引き起こした危機は、人が元に戻せる。`, facts: () => [['sentence', '13'], ['resolves', "率直さと自信の対立"]] },
  beam: { text: "ルーズベルトが保たなければならない緊張：危機について誠実でありつつ、恐れをあおらない。", facts: () => [["Row C", "explain a purpose or function of the passage’s complexities or tensions"]] },
  candor: { text: `率直さ：“Only a foolish optimist can deny ${M.TENSION.candor}.”`, facts: () => [['sentence', '12'], ['also', "損失の列挙、文10"]] },
  confidence: { text: `自信：“${M.TENSION.hope}.”`, facts: () => [['sentence', '5'], ['also', "“This great Nation will endure,” 文4"]] },
  essaystrip: { text: "小さな文章。小論文から伸びる各糸は、引用する文で終わる。", facts: s => [["いま引用されている", `sentences ${ep(s).s.join(', ')}`]] },
  frame: { text: "導入と結び：一方の端に状況と論旨、もう一方の端に意義。", facts: () => [['introduction', "状況、難しさ、論旨"], ['conclusion', "選択が解く緊張"]] },
  body: { text: "本論段落：それぞれ文章の1段階についての1つの主張と、その証拠と解説。", facts: s => { const p = ep(s); return [['paragraph', p.key], ["引用する文", p.s.join(', ')]]; } },
  rowA: { text: "A行、論旨：0点または1点。", facts: () => [["見本", `${SCORE[0].pts}: ${SCORE[0].why}`]] },
  rowB: { text: "B行、証拠と解説：0〜4点。", facts: () => [["見本", `${SCORE[1].pts}: ${SCORE[1].why}`]] },
  rowC: { text: "C行、洗練：0点または1点。", facts: () => [["見本", `${SCORE[2].pts}: ${SCORE[2].why}`]] },
  path: { text: "推論の筋道：文章から論旨へ、1つずつ導く主張。", facts: () => [["各段階", "主張、その証拠、その解説"]] },
  trap: { text: "罠：分析のように見えて、そうではない段階。", facts: s => { const t = tr(s); return [['trap', t.name], ['fix', t.fix]]; } },
};
