// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from public-domain texts fetched for this
// chapter (the URL is beside each); the school-start-time argument and its evidence are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off, with its source
const q = (t, who) => `<blockquote>${t}<cite>${who}</cite></blockquote>`;
const N = M.EVIDENCE.length;
const evTable = `<table class="data"><tr><th>種類</th><th>claim ‘${M.TOPIC}’ の場合</th></tr>${M.EVIDENCE.map(e => `<tr><td>${e.name}</td><td>${e.eg}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第2章", title: "主張と根拠", sub: "thesis、根拠、限定",
    body: `
      <p class="lede">An argument is a structure. It stands only if every part rests on something.</p>
      <p>The figure builds one from the ground up. Pieces of <b>evidence</b> go down first, each kind its own shape. On them stand <b>claims</b>, the reasons the writer gives. On the claims rests the <b>thesis</b> (red), the one main position the whole argument exists to defend.</p>
      <p>The College Board puts the idea in one sentence: writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments. This chapter takes each part of that sentence in turn:</p>
      <ul>
        <li>what a claim is, the ${N} kinds of evidence the course names, and when evidence is enough;</li>
        <li>the thesis, and how it can preview an argument’s structure;</li>
        <li>qualifying a claim with modifiers, counterarguments and alternative perspectives.</li>
      </ul>
      <p>These skills carry real weight. On the multiple-choice section, claims-and-evidence questions are ${M.WEIGHT.read} (reading) and ${M.WEIGHT.write} (writing). In all three essays, Row A of the rubric is the thesis point, and Row B, worth ${M.RUBRIC.rowB} of the ${M.RUBRIC.total} points, scores your evidence and commentary.</p>`,
    cam: { target: [ST.arch, 2.6, 0], az: -14, el: 14, dist: 46 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "論証を、地面から組み立てる",
  },
  {
    kicker: "3.A · claim", title: "主張と根拠", sub: "擁護を必要とする立場と、それを擁護するもの",
    body: `
      <p class="lede">claim とは、読み手が無理なく疑える立場のことです。根拠は、その疑いを晴らすものです。</p>
      <p>書き手は、擁護を必要とする一つまたは複数の claim によって自分の立場を伝え、その claim を根拠や推論で擁護します。文章中の claim をほかのものと区別する検査は二つあります。</p>
      <ul>
        <li><b>claim には議論の余地がある。</b>‘The first bell rings at 7:25’ は事実です。時間割を見れば決着がつきます。‘The first bell rings too early’ は claim です。反対する人がいるかもしれないので、支えが必要です。</li>
        <li><b>claim には擁護が必要。</b>効果的な claim は関心を引き起こし、擁護を必要とします。擁護も正当化も要らない、当たり前のよく知られた事実をただ述べるのとは違います。</li>
      </ul>
      <p>図では、赤い柱は下に何もない claim、つまり揺れている意見です。そこへ根拠のブロックが二つ滑り込み、柱は立ちます。</p>
      <p>書き手の claim には大きさがあります。thesis は最大のもので、中心となる包括的な claim です。その下に、支える claim があり、多くは本論の段落の topic sentence（主題文）です。そして1つの文が、それだけで小さな claim を担うこともあります。読解の問題は、この三つの大きさの claim を見つけ、それを支えるとして示された根拠と区別することを求めます。</p>
      <p>もう一つの区別：<b>reasoning（推論）</b>は、根拠を claim に結びつける思考です（‘because the body clock shifts later in the teenage years, an earlier bell cuts sleep’）。推論のない根拠は事実の山であり、根拠のない推論は論理の形をした意見です。</p>`,
    cam: { target: [ST.pillar, 2.6, 0], az: -12, el: 12, dist: 30 }, lit: 'claim1', look: {}, scene: 'pillar',
    fig: "claim と、それが立つもの",
  },
  {
    kicker: "3.A · 根拠の種類", title: "根拠の種類", sub: "事実、逸話、統計、証言 …",
    body: `
      <p class="lede">この科目が挙げる根拠は ${N} 種類です。図では種類ごとに形が違い、順に立ち上がります。</p>
      <p>Types of evidence may include facts, anecdotes, analogies, statistics, examples, details, illustrations, expert opinions, personal observations, personal experiences, testimonies, or experiments. 同じ claim ‘${M.TOPIC}’ について、種類ごとに一つずつ挙げます（すべて Atlas が書いたもので、人物と数字は仮のものです）。</p>
      ${evTable}
      <p>混同しやすい組がいくつかあります。</p>
      <ul>
        <li><b>Anecdote（逸話）</b>は出来事の連なりをもつ話で、<b>example（例）</b>は一般的な論点の一つの事例で、話であってもなくてもかまいません。</li>
        <li><b>Personal observation（個人的な観察）</b>は書き手が他の人に起きるのを見たこと、<b>personal experience（個人的な経験）</b>は書き手自身に起きたことです。</li>
        <li><b>Testimony（証言）</b>は目撃者の話、<b>expert opinion（専門家の意見）</b>は訓練に基づく判断です。頭痛で来る生徒の数を数える保健の先生は証言し、その理由を説明する睡眠研究者は意見を述べます。</li>
        <li><b>Analogy（類推）</b>はそれだけでは何も証明しません。比較によって説明するもので、主張する類似の度合いの分しか通用しません。</li>
      </ul>
      <p>試験では、ある文章がどの種類の根拠を使っているかを答える問いが出ます。それ以上に多いのは、その根拠がそこで何をしているかを問うものです。</p>`,
    cam: { target: [ST.kinds, 0.4, 0.6], az: -6, el: 46, dist: 44 }, lit: 'ev_statistic', look: {}, scene: 'kinds',
    fig: "根拠の十二の種類",
  },
  {
    kicker: "3.A · 根拠のはたらき", title: "目的をもった根拠", sub: "説明する、明らかにする、雰囲気をつくる、例示する、結びつける、膨らませる",
    body: `
      <p class="lede">書き手は、役目をもたせて根拠を選びます。どの根拠にも問いましょう。これはここで何をしているのか。</p>
      <p>書き手は、要点を<b>illustrate（説明する）</b>、<b>clarify（明らかにする）</b>、<b>set a mood（雰囲気をつくる）</b>、<b>exemplify（例示する）</b>、<b>associate（結びつける）</b>、<b>amplify（膨らませる）</b>ために、戦略的に、目的をもって根拠を使います。戦略的に選ばれた根拠は、同時に三つのことをします。論証の妥当性と推論を強め、聞き手の感情と価値観に訴え、書き手の信頼性を高めます。</p>
      <p>Jacob Riis は、1890 年に、ニューヨークの安アパートが住人を死なせていると論じるなかで、数文のうちに三種類の根拠を使っています。</p>
      ${q("In this block between Bayard, Park, Mulberry, and Baxter Streets, “the Bend” proper, the late Tenement House Commission counted 155 deaths of children in a specimen year (1882). Their per centage of the total mortality in the block was 68.28, while for the whole city the proportion was only 46.20. The infant mortality in any city or place as compared with the whole number of deaths is justly considered a good barometer of its general sanitary condition.", "Jacob Riis, <i>How the Other Half Lives</i> (1890), ch. 5 (a footnote marker omitted)")}
      ${''}
      <ul>
        <li><b>Statistics（統計）</b>は amplify します。68.28 と 46.20 の対比が、‘many children die here’ を、測れて比べられる超過に変えます。</li>
        <li>出典である政府の委員会は、信頼性を築きます。数字は書き手の推測ではありません。</li>
        <li>三つ目の文は根拠ではなく推論です。なぜ子どもの死亡が地域の健康を測るのかを、読み手に伝えています。</li>
      </ul>
      ${q("These figures speak for themselves, when it is shown that in the model tenement across the way at Nos. 48 and 50, where the same class of people live in greater swarms (161, according to the record), but under good management, and in decent quarters, the hearse called that year only twice, once for a baby.", "Riis, ch. 5")}
      <p>比較は注意深く選ばれています。‘the same class of people’ が、より込み合って、よりよい建物にいる。これは住人を責めようとする読み手に答え、原因を住宅に結びつけます。霊柩車が ‘only twice’ 来たという細部は、統計だけではつくれない雰囲気をつくります。</p>`,
    cam: { target: [ST.kinds + 1.7, 0.8, 0], az: 16, el: 26, dist: 26 }, lit: 'ev_expert', look: {}, scene: 'kinds',
    fig: "それぞれの種類は何のためか",
  },
  {
    kicker: "4.A · 十分な根拠", title: "足りていて、要点に合っている", sub: "関連がある、具体的、十分",
    body: `
      <p class="lede">効果的な論証には十分な根拠があります。根拠は、その量と質が論証にふさわしい支えを与えるとき、十分です。</p>
      <p>量も質も問われます。弱い根拠が三つあっても、強い根拠一つには及びません。根拠を一つずつ、四つの問いで確かめます。</p>
      <ul>
        <li><b>Relevant（関連がある）</b>：この claim に関わるものか、それとも隣のことか。図では claim 2 は ‘${M.SAG.claim}’ です。そのブロックの一つ（赤）は ‘${M.SAG.weak}’ です。正しいかもしれませんが、道路ではなくお金の話です。注意深い読み手はそれを脇に置き、図もそれを引き抜きます。すると claim は支えが足りなくなり、たるみ、thesis も一緒に傾きます。</li>
        <li><b>Specific（具体的）</b>：時、場所、数、人を挙げているか。‘Many students are tired’ は一般的で、‘in a survey of our ${M.SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * M.SURVEY.under7)}% sleep under seven hours’ は具体的です。</li>
        <li><b>Accurate and credible（正確で信頼できる）</b>：それは本当か、出典はそれを知りうる立場にあるか。</li>
        <li><b>Representative（代表的）</b>：典型的か、それとも一つの目立つ事例を傾向のように見せているだけか。事故が一件では、逸話であって傾向ではありません。</li>
      </ul>
      <p>エッセイの rubric（Row B）も同じ尺度を使います。‘mostly general’ な根拠は ${M.RUBRIC.rowB} 点中 ${M.RUBRIC.general} 点、‘specific evidence to support all claims in a line of reasoning’ は ${M.RUBRIC.specific} 点または ${M.RUBRIC.rowB} 点に必要です。</p>
      <p>そこへ、関連のある具体的なブロックが滑り込み（青）、claim 2 は再び水平に立ちます。</p>`,
    cam: { target: [ST.sag + 1, 2.6, 0], az: -18, el: 14, dist: 40 }, lit: 'weak', look: {}, scene: 'sag',
    fig: "関係のないブロックを引き抜く",
  },
  {
    kicker: "3.B · thesis", title: "論旨", sub: "中心となる包括的な claim",
    body: `
      <p class="lede">thesis とは、根拠に支えられた推論を使って、書き手が擁護または証明しようとする、中心となる包括的な claim です。</p>
      <p>どの論証にも thesis がありますが、すべての論証がそれを一文で述べるわけではありません。書き手の thesis は、必ずしも一文でも明示的な記述でもなく、見つけるために文章をていねいに読む必要があることもあります。直接述べられているときは、<b>thesis statement</b> と呼ばれます。</p>
      <p>Henry David Thoreau の ‘Civil Disobedience’（1849）は有名な標語で始まりますが、その標語はそのまま彼の thesis ではありません。</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have.", "Henry David Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>数段落あとで、彼は実際に主張することへ絞り込みます。</p>
      ${q("But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but <i>at once</i> a better government.", "Thoreau")}
      <p>thesis を見つけるには、問います。この文章のほかのすべては、何を証明するために存在するのか。thesis は序論にあることが多いですが、遅れて現れたり、二つの文に分かれたり、暗示されたりすることもあります。また、thesis は主題（government）でも話題（how much government we need）でもなく、それについての書き手の立場です。</p>`,
    cam: { target: [ST.arch, 4.0, 0], az: 10, el: 8, dist: 38 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "thesis は claim に支えられる",
  },
  {
    kicker: "3.B · 構造を予告する", title: "予告する thesis", sub: "これから来る claim を、順に",
    body: `
      <p class="lede">thesis statement は、論証の line of reasoning、つまりこれから来る claim とその順序を予告することがあります。</p>
      <p>図では、まだ claim が存在しないうちから、thesis が三本の影の柱を担っています。約束です。そのあと claim がそこに立ち上がります。first、then、finally。</p>
      <p>Mary Wollstonecraft は、自分の本がどう組み立てられるかを読者に伝えています。</p>
      ${q("This discussion naturally divides the subject. I shall first consider women in the grand light of human creatures, who, in common with men, are placed on this earth to unfold their faculties; and afterwards I shall more particularly point out their peculiar designation.", "Mary Wollstonecraft, <i>A Vindication of the Rights of Woman</i> (1792), Introduction")}
      ${''}
      <p>John Stuart Mill も、章の初めで同じことをし、同じ息で自分の立場を述べます。</p>
      ${q("It is necessary to consider separately these two hypotheses, each of which has a distinct branch of the argument corresponding to it. We can never be sure that the opinion we are endeavouring to stifle is a false opinion; and if we were sure, stifling it would be an evil still.", "John Stuart Mill, <i>On Liberty</i> (1859), ch. 2")}
      ${''}
      <p>二つの仮説とは、黙らされた意見が正しいかもしれないこと、そして、たとえ誤りでも、黙らせることは害をなすことです。それぞれが、章の一つの枝になります。</p>
      <p>予告は許されていますが、必須ではありません。CED ははっきり述べています。thesis statement が、論証の要点、分析される側面、使われる具体的な根拠を列挙しなければならない、という意味ではありません。列挙するだけの thesis（‘This essay will discuss X, Y and Z’）は、立場をとらずに予告しているだけで、何の得点にもなりません。</p>`,
    cam: { target: [ST.preview, 3.0, 0], az: -10, el: 12, dist: 42 }, lit: 'pthesis', look: {}, scene: 'preview',
    fig: "thesis は claim を約束する",
  },
  {
    kicker: "4.B · 擁護を必要とする thesis", title: "擁護が必要な thesis", sub: "事実でも、プロンプトでも、両論併記でもない",
    body: `
      <p class="lede">どのエッセイでも、rubric の Row A は一点で、プロンプトに応えて守れる立場を示す thesis です。</p>
      <p>図は、一つのプロンプト ‘${M.PROMPT}’ に対する四つの thesis 候補を試します。claim を下に必要とするのは、一つだけです。</p>
      <ul>
        ${M.THESES.map(t => `<li>‘${t.text}’ <i>${t.kind}</i>.</li>`).join('')}
      </ul>
      <p>rubric の判定規則は、この点を取りこぼす場合を挙げています。thesis がプロンプトを言い直しただけである。立場をとっていない、または立場があいまいで推測しなければならない。擁護を必要とする claim ではなく、当たり前の事実を述べている。あるいは、長所と短所があると言うだけである。</p>
      <p>点になる thesis を書くには：</p>
      <ul>
        <li><b>プロンプトの問いに答える</b>。自分の言葉で、立場を示して。</li>
        <li><b>議論の余地をつくる</b>：道理をわきまえた読み手が反対しうること。</li>
        <li>できれば<b>理由を加える</b>（‘because …’）。thesis は line of reasoning を示してもよいですが、点を得るために必須ではありません。</li>
        <li><b>読み手が見つける場所に置く</b>。どこにあってもよく、文が近くにあれば複数の文でもかまいませんが、序論の終わりが安全です。</li>
      </ul>
      <p>thesis は、どっちつかずにならずに複雑にできます。‘Later start times help most students, but only if bus routes are redrawn to match’ は、立場をとり、それに限定をつけています。</p>`,
    cam: { target: [ST.defend, 4.2, 0], az: -10, el: 12, dist: 44 }, lit: 'candidate', look: {}, scene: 'defend',
    fig: "支えが要るのは一つだけ",
  },
  {
    kicker: "4.A · claim、根拠、commentary", title: "本論の段落", sub: "claim、根拠、そして両者をつなぐ commentary",
    body: `
      <p class="lede">根拠の効果的な使い方は、commentary を使って、根拠とそれが支える claim とのあいだに論理的な関係をつくることです。</p>
      <p>本論の段落には三つの働く部分があり、図はそれらを積み重ねます。上に claim、下に根拠、その間に<b>commentary</b>（赤）です。commentary がなければ、claim は根拠の上にどこにも結びつかず浮いています。commentary がそれらを結びつけます。</p>
      <ol class="passage">
        <li><b>Claim.</b> ${M.PARA.claim}</li>
        <li><b>Evidence.</b> ${M.PARA.evidence} (a hypothetical district)</li>
        <li><b>Commentary.</b> ${M.PARA.commentary}</li>
      </ol>
      <p>commentary は根拠の要約（‘This shows that crashes went down’）ではありません。<i>so what</i> に答えるものです。なぜこの根拠がこの claim を証明するのか、何を除外するのか、読み手は今や何を信じるべきなのか。簡単な検査：根拠を手で隠して、残った文が、根拠だけでは言っていなかったことを説明していれば、それは commentary です。</p>
      <p>Row B はこれを直接採点します。‘summarizes the evidence but does not explain how the evidence supports the argument’ という答案は ${M.RUBRIC.general} 点、‘consistently explains how the evidence supports a line of reasoning’ という答案は ${M.RUBRIC.rowB} 点です。</p>
      <p>本論の段落のおおよその比率：claim が一つ、根拠が一つか二つ、そして commentary は少なくとも根拠と同じ量。</p>`,
    cam: { target: [ST.para, 2.4, 0], az: -14, el: 12, dist: 30 }, lit: 'commentary', look: {}, scene: 'para',
    fig: "Commentary が根拠と claim を結ぶ",
  },
  {
    kicker: "4.A · 資料を使う", title: "組み込み、出典を示した資料", sub: "引用、言い換え、要約。どれにも出典を示す",
    body: `
      <p class="lede">書き手は、一つ以上の資料から引用、言い換え、要約した情報を自分の考えの中に構文上組み込んで、資料を自分の論証に関係づけます。</p>
      <p>図では、仮の資料三つがそれぞれ糸（赤）を論証へ伸ばし、どの糸も出典表示で終わります。資料を取り入れる方法は三つあります。</p>
      <ul>
        <li><b>Quotation（引用）</b>：資料の言葉そのままを、自分の文の中に入れる。Crash records show that the change ‘coincided with a decline’ (Source A).</li>
        <li><b>Paraphrase（言い換え）</b>：一つの箇所を自分の言葉で言い直す。長さは原文と同じくらい。</li>
        <li><b>Summary（要約）</b>：資料の要点を、ずっと短く。</li>
      </ul>
      <p>どれを使うにしても、書き手は commentary を使って資料を自分の line of reasoning にきちんと組み込み、他者の言葉、考え、画像、文章、その他の知的財産を、<b>attribution（出典表示）</b>、引用、参照によって明示しなければなりません。</p>
      <p>資料の選び方（synthesis essay、第5章で詳しく扱います）：</p>
      <ul>
        <li>ほかより信頼でき、信用できる資料があります。だれが書いたか、何を知っているか、何を得ようとしているかを問います。</li>
        <li><b>position（立場）</b>と<b>perspective（視点）</b>は違います。二つの資料が同じ立場を別の視点からとることがあります。交通安全の研究者とバスを運転する保護者は、別の理由から、どちらも遅い始業に賛成しえます。</li>
        <li>最も強い論証は、材料の偏りと限界を認識し、それを考慮に入れています。資料がほかの立場をどれだけ考慮しているかは、その資料の偏りの度合いを映します。</li>
        <li><b>Synthesis（統合）</b>には、他者の論証を検討し、説明し、自分の論証に組み込むことが必要です。最も関連のある情報を選び、ふさわしい具体的な資料を論証の一部として組み合わせるのであって、資料を一つずつ巡るのではありません。</li>
      </ul>`,
    cam: { target: [ST.sources, 1.6, 0], az: -8, el: 22, dist: 42 }, lit: 'cite', look: {}, scene: 'sources',
    fig: "すべての資料に糸をつなぎ、札をつける",
  },
  {
    kicker: "3.C · claim に限定をつける", title: "修飾語による限定", sub: "証拠が支えられる範囲まで claim を切りつめる",
    body: `
      <p class="lede">論証はたいてい続いている議論の一部なので、効果的な論証は、claim、推論、根拠を言い切りの形で表すことをしばしば避けます。</p>
      <p>主題や問題の複雑さを理解していないと、<b>oversimplification（単純化しすぎ）</b>や<b>generalization（一般化）</b>に至ることがあります。図では、claim ‘${M.QUALIFY.absolute}’ が両側で支えを越えて伸び、その行き過ぎ（赤）がたれ下がります。修飾語が、それを柱が支えられる範囲まで切りつめます。‘${M.QUALIFY.qualified}’</p>
      <p>書き手は、論証の範囲を限定するために、語、句、節を<b>modifier（修飾語）</b>として戦略的に使うことができます。</p>
      <table class="data">
        <tr><th>語</th><td>${M.MODIFIERS.words.join(', ')}</td></tr>
        <tr><th>句</th><td>${M.MODIFIERS.phrases.join('; ')}</td></tr>
        <tr><th>節</th><td>${M.MODIFIERS.clauses.join('; ')}</td></tr>
      </table>
      <p>Thoreau は ‘Civil Disobedience’ の数行目で、正確に限定をつけています。</p>
      ${q("Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.", "Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>‘At best’、‘most … usually’、‘all … sometimes’：どの修飾語も、claim の大きさを正確に決めています。‘All governments are inexpedient’ は簡単に論破できますが、‘all governments are sometimes inexpedient’ は否定しにくい。</p>
      <p>限定することは、弱めることではありません。限定された claim は、書き手が十分に擁護できるものです。言い切りの claim は、たった一つの反例で倒されてしまいます。限定しすぎる（‘it might perhaps sometimes be possible’）のは逆の失敗で、取るに足らないほど小さな claim になります。</p>`,
    cam: { target: [ST.qualify, 3.6, 0], az: -10, el: 10, dist: 42 }, lit: 'overreach', look: {}, scene: 'qualify',
    fig: "支えに合わせて切りつめた",
  },
  {
    kicker: "3.C · 反論", title: "反論、譲歩、反駁", sub: "相手側に答える",
    body: `
      <p class="lede">書き手は、反対の論証や矛盾する根拠を、refute（論破）し、rebut（反駁）し、concede（認める）ことで、信頼性を高めます。</p>
      <p><b>Counterargument（反論）</b>とは、反対の claim、またはあなたの claim に反する根拠のことです。図では、それが横から押してきます（赤）。書き手は三つの方法で答えることができ、CED はそれぞれをこう定義しています。</p>
      <ul>
        <li><b>Concede（認める）</b>：対立する立場や claim の全部または一部を正しいと認める、別の状況なら正しいと同意する、または自分の論証の限界を認める。図は一つのかけらを差し出します。</li>
        <li><b>Rebut（反駁する）</b>：論証とその根拠について対照的な視点を示す、または別の根拠を示して、対立する claim の全部または一部が成り立たないと提案する。図は支えを入れます。</li>
        <li><b>Refute（論破する）</b>：根拠を用いて、対立する立場や claim の全部または一部が成り立たないことを示す。反駁は答え、論破は証明します。</li>
      </ul>
      <p>1776 年にアメリカの独立を論じた Thomas Paine は、二つの段落で三つすべてを行っています。</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat, or that the first twenty years of our lives is to become a precedent for the next twenty.", "Thomas Paine, <i>Common Sense</i> (1776)")}
      ${q("But she has protected us, say some. That she has engrossed us is true, and defended the continent at our expence as well as her own is admitted, and she would have defended Turkey from the same motive, viz. the sake of trade and dominion.", "Paine")}
      ${''}
      <p>‘I have heard it asserted by some’ と ‘say some’ が反論を導入します。‘Nothing can be more fallacious’ と、牛乳と肉の類推が最初の反論を反駁します。‘Is true … is admitted’ は保護したという事実を認め、転換（‘from the same motive’）が、それが証明するとされたものを反駁します。Britain が守ったのは自国の貿易であって、America ではなかった、と。</p>
      <p>反論を導入するには transition（つなぎ）が使えます。<i>some argue</i>、<i>critics claim</i>、<i>admittedly</i>、<i>granted</i>、<i>of course</i>、<i>it is true that</i>。そのあとに転換が来ます。<i>but</i>、<i>yet</i>、<i>however</i>、<i>even so</i>。すべての論証が反論に明示的に取り組むわけではありません。</p>`,
    cam: { target: [ST.counter - 2.5, 3.0, 0], az: -12, el: 12, dist: 46 }, lit: 'push', look: {}, scene: 'counter',
    fig: "押す、かけらを差し出す、支える",
  },
  {
    kicker: "4.C · 自分の claim に限定をつける", title: "自分の文章で認める", sub: "一点を認め、それから転じる",
    body: `
      <p class="lede">The exam asks you to qualify a claim using modifiers, counterarguments, or alternative perspectives. The most useful sentence shape for it is the concession followed by a turn.</p>
      <p>Dwight Eisenhower’s farewell address (1961) concedes and turns in two short sentences, about a defense industry he had helped build:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, Farewell Address, January 17, 1961")}
      ${q("In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.", "アイゼンハワー")}
      ${''}
      <p>The concession (‘imperative need’) costs him nothing he needs: he never argued against having a defense industry. The turn (‘Yet’) carries his real claim. And the modifiers in the second sentence set its size: not all influence, but ‘unwarranted influence’; not only influence someone seeks, but ‘whether sought or unsought’.</p>
      <p>Three moves for your own essays:</p>
      <ul>
        <li><b>Concede, then turn</b>: <i>Although</i> early start times let students work afternoon jobs, <i>the</i> lost sleep costs more than the extra hours earn.</li>
        <li><b>Set conditions</b>: Later start times help most, <i>provided</i> bus routes are redrawn.</li>
        <li><b>Name a perspective</b>: <i>For a student who drives to school</i>, the change is a matter of safety, not comfort.</li>
      </ul>
      <p>In the figure the rebuttal (blue) braces the structure after the concession has been given up. A concession you cannot answer is not a concession; it is the other side’s win. Concede only what you can afford, and always turn.</p>`,
    cam: { target: [ST.counter - 4, 2.8, 0], az: 18, el: 10, dist: 36 }, lit: 'brace', look: {}, scene: 'counter',
    fig: "認めてよいものだけ認め、それから支える",
  },
  {
    kicker: "3.C · 別の視点", title: "続いている議論", sub: "支える、補う、反する根拠",
    body: `
      <p class="lede">主題について続いている議論に効果的に加わるとは、すでに検討され論じられてきた立場に取り組むことです。</p>
      <p>Mill は、その後のほとんどの書き手よりも、相手側を知ることを力強く訴えています。</p>
      ${q("He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.", "John Stuart Mill, <i>On Liberty</i> (1859), ch. 2")}
      ${''}
      <p>根拠と資料は、書き手の thesis を<b>支える</b>か、<b>補う</b>か、<b>反する</b>かのどれかです。図には三つの新しいブロックが届きます。</p>
      <ul>
        ${M.NEWEV.map(e => `<li><b>${e.name}</b>: ${e.text}.</li>`).join('')}
      </ul>
      <p>支えるものは、すでに述べた claim に重みを加えます。補うものは、新しい理由を加えます。反するものは、thesis のうち言いすぎた部分（赤）の下に落ち、たわみます。新しい根拠を検討して使うと、thesis statement の見直しや line of reasoning の変更が必要になることがあります。こうして ‘${M.REVISED.before}’ は ‘${M.REVISED.after}’ になります。</p>
      <p><b>Alternative perspective（別の視点）</b>とは、問題の別の見方（バス運転手の、コーチの、夜勤の保護者の）であり、反対の立場だけを指すのではありません。それを挙げて、自分の claim が成り立つところ、成り立たないところを示すのは、claim に限定をつける方法の一つで、sophistication の点（Row C）が評価する動きの一つでもあります。‘identifying and exploring complexities or tensions’ です。</p>`,
    cam: { target: [ST.revise + 1.5, 3.0, 0], az: -14, el: 14, dist: 44 }, lit: 'rcontradict', look: {}, scene: 'revise',
    fig: "新しい根拠と、書き直した thesis",
  },
  {
    kicker: "3.A · 読解問題", title: "claim についての読解問題", sub: "claim、根拠、そしてそれが何の役に立つか",
    body: `
      <p class="lede">Section I の約半分は、二つの文章についての読解問題です。claim と根拠についての問いには、見分けやすいいくつかの型があります。</p>
      <ul>
        <li><b>claim を特定する</b>：‘Which of the following best states the writer’s claim in lines 12–18?’ や ‘the writer’s position on …’。文章が擁護する立場を述べている選択肢を選びます。一つの細部や話題を述べたものではありません。</li>
        <li><b>根拠の機能</b>：‘The example in the third paragraph serves primarily to …’。答えは、根拠が何を言っているかだけでなく、claim のために何をしているか（説明する、支える、論破する、限定する）を挙げます。</li>
        <li><b>根拠の種類</b>：‘In lines 20–24 the writer relies chiefly on …’（逸話、統計、専門家の証言、類推）。</li>
        <li><b>thesis とその予告</b>：‘Which of the following best describes the overarching thesis?’ や ‘The first paragraph prepares the reader for …’。</li>
        <li><b>限定</b>：‘The writer qualifies the claim in line 9 by …’、あるいは ‘the phrase “at best” serves to …’（限る、認める、承知する）。</li>
        <li><b>反論</b>：‘In lines 30–35 the writer addresses the objection that …’、‘the writer concedes that … but argues …’。</li>
      </ul>
      <p>役に立つ習慣：</p>
      <ul>
        <li>選択肢を読む前に、その行が論証のなかで何をしているかを、自分の言葉で言ってみる。</li>
        <li>選択肢は、文章について正しくても、その問いには間違っていることがあります。別の段落を述べていたり、根拠が何をしているかではなく何を言っているかを述べていたりします。</li>
        <li>動詞と大きさに注意する。‘Proves’、‘always’、‘rejects entirely’ は、たいてい文章より強すぎます。‘suggests’、‘acknowledges’、‘qualifies’ は、慎重な書き手に合うことが多いです。</li>
      </ul>`,
    cam: { target: [ST.arch, 2.4, 0], az: 24, el: 22, dist: 44 }, lit: 'claims', look: {}, scene: 'arch',
    fig: "それぞれの部分と、それが担うものを見つける",
  },
  {
    kicker: "4.A · 作文の問題", title: "根拠についての作文の問題", sub: "どの根拠が claim をいちばんよく支えるか",
    body: `
      <p class="lede">作文の問題は、番号つきの文がある生徒の下書きを示し、書き手の意図に沿って修正することを求めます。claim と根拠についての問いは、その中でも特によく出ます。</p>
      <ul>
        <li><b>Best supports（最もよく支える）</b>：‘The writer wants to add evidence to support the claim in sentence 4. Which of the following best accomplishes this goal?’ 答えは、その claim に具体的で関連があるもので、レポート全体の話題一般についてのものではありません。</li>
        <li><b>Best establishes the position（立場を最もよく確立する）</b>：‘Which version of sentence 3 best establishes the writer’s position on the main argument?’ まず下書き全体を読みます。正しい版は、下書きの残りが擁護する claim を述べています。</li>
        <li><b>譲歩を広げる</b>、または<b>反論を導入する</b>：答えは、同じ問題について相手側の claim を公平に述べています。</li>
        <li><b>claim に限定をつける</b>：答えは、下書きの根拠が正当化する修飾語で、その範囲を限ります。</li>
      </ul>
      <p>図では、claim ‘${M.SAG.claim}’（赤）の下のすき間に、三つの選択肢が差し出されます。</p>
      <ul>
        ${M.CHOICES.map(c => `<li><b>${c.name}</b>: ‘${c.text}’</li>`).join('')}
      </ul>
      <p>一般的すぎるブロックは話題に合っていますが、claim には届きません。眠いことと危険なことは同じではありません。claim から外れたブロックは、別の利点についてのものです。三つ目だけが、十代の運転者と安全についてのもので、数えるに足る具体性があります。</p>
      <p>わなは繰り返されます。正しいが claim から外れている選択肢。関連はあるがあいまいなもの。印象的だが代表的でないもの。反対の立場を支えるもの。claim を言葉を変えて繰り返すだけのもの。</p>`,
    cam: { target: [ST.choose + 3, 2.8, 0], az: -12, el: 14, dist: 36 }, lit: 'fit', look: {}, scene: 'choose',
    fig: "どのブロックが claim に合うか",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kind = s => M.EVIDENCE[M.turn(s, 'kinds', N).k];
const evPlate = e => ({ text: `${e.name}: ${e.def}.`, facts: () => [["よく使われる目的", e.use], ["例", e.eg]] });
export const PLATES = {
  evidence: { text: "根拠：claim が立つもの。ここでは種類ごとに形が違い、三つの claim の下に、六種類の根拠が六つあります。", facts: () => [["ここにある種類", M.ARCH.flat().map(k => M.EV[k].name.toLowerCase()).join(', ')]] },
  claims: { text: "Claim：thesis が正しい理由。それぞれ、自分の擁護を必要とする立場です。エッセイでは、多くは本論の段落の topic sentence です。", facts: () => [['claims', `${M.ARCH.length}`], ["それぞれが立つもの", "根拠 2 つ"]] },
  thesis: { text: "Thesis：論証全体が擁護するために存在する、中心となる包括的な claim。根拠の上に直接ではなく、claim の上にのっています。", facts: s => [['now', M.archStep(M.U(s, 'arch')) || "下りてくる"]] },
  claim1: { text: "Claim：読み手が疑いうる立場。根拠がなければ、ただの意見です。", facts: s => [['now', M.pillarStep(M.U(s, 'pillar'))]] },
  support: { text: "その根拠：ここでは統計と専門家の意見。根拠や推論が、claim を擁護するものです。", facts: () => [['kinds', "統計、専門家の意見"]] },
  kinds: { text: `CED が挙げる ${N} 種類の根拠を、タイルごとに一つずつ。順に立ち上がります。`, facts: s => [['now', kind(s).name], ['', kind(s).def]] },
  ...Object.fromEntries(M.EVIDENCE.map(e => [`ev_${e.key}`, evPlate(e)])),
  held: { text: "関連のある根拠：その下に立つ claim に関わっています。", facts: () => [['claim', M.SAG.claim]] },
  weak: { text: "関連のない根拠：正しいかもしれませんが、この claim とは別のことについてです。取り除いても claim に必要なものは変わらず、実際に支えていたものが見えてきます。", facts: () => [["それが言っていること", M.SAG.weak], ["claim が扱っていること", "お金ではなく、道路の安全"]] },
  strong: { text: "関連のある具体的な根拠：この claim について、時、場所、数がある。claim がずっと必要としていたもの。", facts: () => [['sufficient', "量と質を合わせて"]] },
  sagclaim: { text: "thesis の一部の下の二つの claim。claim は、最も弱い支えの分しか水平になれず、thesis も一緒に傾きます。", facts: s => [['now', M.sagStep(M.U(s, 'sag'))]] },
  pthesis: { text: "予告する thesis：影の柱は、それが約束する claim で、名指しした順に並んでいます。", facts: () => [['order', M.PREVIEW.join(', ')], ['required?', "いいえ：thesis は予告してもよいが、予告しなければならないわけではない"]] },
  ppillars: { text: "claim は、thesis が約束した場所へそれぞれ立ち上がります。line of reasoning は予告に従います。", facts: s => [["その場で", `${M.previewU(M.U(s, 'preview')).filter(v => v > 0.9).length} of ${M.PREVIEW.length}`]] },
  prompt: { text: "プロンプト。thesis はそれに応える必要があり、言い直しではなく、自分の立場でなければなりません。", facts: () => [['prompt', M.PROMPT]] },
  dpillars: { text: "claim と根拠：守れる thesis だけが必要とします。事実は、すでに地面の上にあります。", facts: () => [["必要とされる側", "だれかが異を唱えうる立場"]] },
  candidate: { text: "Row A で試される thesis の候補。", facts: s => { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return [['thesis', t.text], ['verdict', t.kind]]; } },
  pclaim: { text: "Claim：topic sentence で、この段落が証明する立場。", facts: () => [['', M.PARA.claim]] },
  pevidence: { text: "根拠：具体的で関連のある支え（ここでは仮の学区の衝突事故の記録）。", facts: () => [['', M.PARA.evidence]] },
  commentary: { text: "Commentary：その根拠がなぜ、どのように claim を証明するかについての書き手の説明。なければ、claim は宙に浮きます。", facts: () => [['', M.PARA.commentary]] },
  essay: { text: "あなたの論証：資料はその中で使われるもので、論証の代わりではありません。", facts: () => [["引用した資料", `${M.SOURCES.length}`]] },
  ...Object.fromEntries(M.SOURCES.map(sr => [`src${sr.key}`, { text: `${sr.name}：${sr.what}（仮のもの）。`, facts: () => [["導入のしかた", sr.mode], ['perspective', sr.perspective]] }])),
  cite: { text: "出典表示：引用、言い換え、要約のすべてに出典を示す。synthesis essay では (Source A) か、資料の説明。", facts: s => [['cited', `${Math.min(3, Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05))} of ${M.SOURCES.length}`]] },
  gap: { text: "支えが一つ欠けた claim。すき間のほうへ傾いている。", facts: () => [['claim', M.SAG.claim]] },
  ...Object.fromEntries(M.CHOICES.map(c => [c.key, { text: `${c.name}: ‘${c.text}’`, facts: () => [["合うか？", c.key === 'fit' ? "はい：claim に合っていて具体的" : c.key === 'general' ? "いいえ：話題には合うが、あいまいで claim に届かない" : "いいえ：別の利点についてのもの"]] }])),
  qpillars: { text: "支え：二つの claim とその根拠。claim は、この幅までは広げてよいが、それ以上は広げられません。", facts: () => [['evidence', "4 つ"]] },
  qslab: { text: "限定した claim：修飾語で、根拠が支える範囲まで切りつめられています。", facts: () => [['qualified', M.QUALIFY.qualified]] },
  overreach: { text: "行き過ぎ：支えを越えて伸びる言い切りの claim。反例が一つあれば倒れます。", facts: () => [['absolute', M.QUALIFY.absolute], ["切りつめるもの", M.MODIFIERS.words.slice(0, 5).join(', ')]] },
  cstruct: { text: "論証：thesis の下の二つの claim。", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  push: { text: "反論：反対の claim、または矛盾する根拠が、thesis を押しています。", facts: () => [["導入のしかた", "some argue、critics claim、it is said"]] },
  concede: { text: "譲歩：相手側の一部を正しいと認める、あるいは別の状況なら正しいと認める、または自分の論証の限界を認める。", facts: () => [['signals', "admittedly、granted、it is true that"]] },
  brace: { text: "反駁：対立する claim、またはその一部が成り立たないことを示す、対照的な視点や別の根拠。それを証明する根拠があれば、論破になります。", facts: () => [['signals', "but、yet、however、even so"]] },
  rthesis: { text: "新しい根拠の前と後の thesis。", facts: s => { const p = M.reviseU(M.U(s, 'revise')); return [['now', p.fix > 0.5 && p.back < 0.5 ? M.REVISED.after : M.REVISED.before]]; } },
  rcut: { text: "thesis が言いすぎた部分：“every” high school。反する根拠は、それが成り立たないところを示します。", facts: () => [['before', M.REVISED.before], ['after', M.REVISED.after]] },
  ...Object.fromEntries(M.NEWEV.map(e => [`r${e.key}`, { text: `thesis を ${e.name.toLowerCase()} 新しい根拠。`, facts: () => [['', e.text]] }])),
};
