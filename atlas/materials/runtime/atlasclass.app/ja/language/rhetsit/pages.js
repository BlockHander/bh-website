// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Steps and counts come from model.js. Every quotation is verbatim from the public-domain text fetched
// from the URL in the comment beside it; drafts and examples marked as written for Atlas are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
// an Atlas-written example, set off the same way but marked as ours
const ex = (t, who = "Atlas用に作成") => q(t, who);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.COMPONENTS, CX = M.CONTEXTS;

export const PAGES = [
  {
    kicker: "第1章", title: "修辞的状況", sub: "書き手、聞き手、exigence、目的",
    body: `
      <p class="lede">No one writes into a vacuum. Something happens, someone decides to answer it, and they shape what they say for the particular people who will read or hear it.</p>
      <p>The figure is that idea as a paper diorama. A red spark, the <b>exigence</b>, sets it off. The <b>writer</b> at the desk produces a <b>message</b>, a sheet that travels toward a ring, the <b>purpose</b>, and on to an <b>audience</b> of pawns, who turn to face it. All of it stands on a floor: the <b>context</b>, the time, place and occasion.</p>
      <p>AP English Language calls this whole arrangement the <b>rhetorical situation</b>, and the course is built on one enduring understanding about it: individuals write within a particular situation and make strategic writing choices based on that situation.</p>
      <p>This chapter takes each component apart, then turns to the two things the exam asks you to do with them. As a reader, you identify the situation and explain how an argument shows an understanding of its audience’s beliefs, values or needs. As a writer, you write introductions and conclusions that fit the situation and make choices that show you understand your own audience.</p>
      <p>On the exam, rhetorical situation reading and writing questions are each 11–14% of the multiple-choice section, and both the rhetorical analysis and the argument essay ask you to demonstrate an understanding of the rhetorical situation.</p>`,
    cam: { target: [ST.stage, 2.4, 0], az: -8, el: 14, dist: 46 }, lit: 'message', look: {}, scene: 'stage',
    fig: "修辞的状況",
  },
  {
    kicker: "1.A · 6つの構成要素", title: "修辞的状況", sub: "exigence、書き手、メッセージ、目的、聞き手、背景",
    body: `
      <p class="lede">文章の修辞的状況は、まとめて6つのものを指します。exigence、目的、聞き手、書き手、背景、メッセージです。</p>
      ${tbl(['component', 'ask'], C.map(c => [`<b>${c.name}</b>`, c.q]))}
      <p>実際の1例を取りましょう。1862年8月、南北戦争が始まって16か月後、<i>New York Tribune</i> の編集者ホレス・グリーリーは、リンカーン大統領に奴隷制に対して行動するよう求める公開書簡を掲載しました。リンカーンは公にこう答えました。</p>
      ${q("I have just read yours of the 19th instant, addressed to myself through the “New York Tribune.” … As to the policy I “seem to be pursuing,” as you say, I have not meant to leave any one in doubt. I would save the Union. I would save it in the shortest way under the Constitution.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      ${tbl(['', "この手紙で"], [['exigence', "グリーリーの、方針が不明確だと非難する公開書簡"], ['writer', "旧友であり批判者でもある人に宛てて書く大統領"], ['message', "彼の唯一の目的は連邦を守ること"], ['purpose', "方針についての疑いを、公に終わらせること"], ['audience', "グリーリーと、見ている新聞の読者"], ['context', "1862年8月、戦況は思わしくない。紙面での返答"]])}
      <p>構成要素は互いに依存しています。グリーリーが新聞を<i>通して</i>書いたので、リンカーンの本当の聞き手も公衆でした。そして公衆という聞き手が、大統領に言えることを形づくったのです。これが “strategic writing choices based on that situation” の意味です。</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt (Speeches & Letters of Abraham Lincoln, 1832-1865)
    cam: { target: [ST.stage, 2.2, 0], az: 10, el: 18, dist: 44 }, lit: 'audience', look: {}, scene: 'stage',
    fig: "6つの構成要素、1つの状況",
  },
  {
    kicker: "1.A · exigence", title: "Exigence（切迫した要因）", sub: "文章を促すもの",
    body: `
      <p class="lede"><b>exigence</b>（切迫した要因）とは、修辞的状況のうち、書き手に文章を作るよう促し、刺激し、引き起こす部分です。</p>
      <p>たいていは具体的です。出来事、危機、決定、別の文章、発言の招待など。図では、出来事が輪を送り出します。輪は全員に届きますが、答えるのは書き手だけで、机から文章が立ちのぼります。</p>
      <p>1917年4月2日、ウッドロウ・ウィルソンは議会特別会期での演説を、自分のexigenceを名指しして始めました。</p>
      ${q("I have called the Congress into extraordinary session because there are serious, very serious, choices of policy to be made, and made immediately, which it was neither right nor constitutionally permissible that I should assume the responsibility of making. On the 3rd of February last, I officially laid before you the extraordinary announcement of the Imperial German government that on and after the 1st day of February it was its purpose to put aside all restraints of law or of humanity and use its submarines to sink every vessel that sought to approach either the ports of Great Britain and Ireland or the western coasts of Europe …", "Woodrow Wilson, address to Congress, April 2, 1917")}
      <p>exigenceはドイツの無制限潜水艦作戦と、それが強いた決定です。主題（ドイツとの戦争）や目的（議会に宣戦布告を求めること）とは同じではありません。</p>
      <ul>
        <li><b>Exigence</b>は<i>なぜいまか</i>に答えます。文章より前にあります。</li>
        <li><b>目的</b>は<i>何のためか</i>に答えます。文章が引き起こしたいことです。</li>
        <li><b>背景（context）</b>は<i>いつ、どこで、どんな機会にか</i>に答えます。文章を取り巻きます。</li>
      </ul>
      <p>試験のexigenceの問題には、その時代については真でも、<i>この</i>文章を促したものではない誤答が入っていることがよくあります。書き手が反応している原因を探しましょう。前書きや最初の数行で名指しされていることが多いです。</p>`,
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.spark - 1.5, 1.4, 0], az: -10, el: 26, dist: 42 }, lit: 'event', look: {}, scene: 'spark',
    fig: "答えを求める出来事",
  },
  {
    kicker: "1.A · 目的とメッセージ", title: "目的とメッセージ", sub: "書き手が達成したいことと、文章が言うこと",
    body: `
      <p class="lede">文章の<b>目的</b>とは、書き手がそれで達成したいことです。1つの文章に複数の目的があることもあります。<b>メッセージ</b>とは、文章が伝える主な考えです。</p>
      <p>目的は動詞で述べましょう。知らせる、説明する、説得する、反駁する、擁護する、奮い立たせる、慰める、聞き手を行動に駆り立てる。図は1つのメッセージを3つの輪に向けます。届いた輪はそれぞれ点灯したままです。1つの文章が複数のことをできるからです。</p>
      <p>リンカーンのグリーリーへの返答は、メッセージを1文で述べています。</p>
      ${q("My paramount object in this struggle is to save the Union, and not either to save or to destroy slavery. If I could save the Union without freeing any slave, I would do it; if I could save it by freeing all the slaves, I would do it; and if I could save it by freeing some and leaving others alone, I would also do that.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      <p>そして、公的な目的と個人的な目的という2つの目的を名指して閉じます。</p>
      ${q("I have here stated my purpose according to my views of official duty, and I intend no modification of my oft-expressed personal wish that all men everywhere could be free.", "同じ手紙")}
      <p>背景を読むと、層が見えてきます。リンカーンはその7月にすでに奴隷解放宣言の草案を閣僚に読み上げていて、この手紙の1か月後の9月に予備宣言を出しました。1つの目的はグリーリーに答えること。もう1つは、多くの歴史家が論じるように、世論の準備でした。奴隷を解放することが連邦を救うなら、そうすると彼はいま言ったのです。</p>
      <p>試験で優れた目的の記述は、行動、聞き手、効果を挙げます。“to talk about banks” ではなく、“to reassure anxious depositors that reopened banks are safe.”</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt
    cam: { target: [ST.aim, 1.6, 0], az: -12, el: 16, dist: 42 }, lit: 'aims', look: {}, scene: 'aim',
    fig: "1つのメッセージ、複数のねらい",
  },
  {
    kicker: "1.A · 聞き手", title: "聴衆", sub: "共有された、個別の信念、価値観、必要、背景",
    body: `
      <p class="lede">文章の<b>聞き手</b>は、共通の信念、価値観、必要、背景のほか、個別のものももっています。</p>
      <p>図は、各コマに、重んじるものを表すバッジを与えます。バッジの一部は部屋全体で共有されます（青）。ほかは1人または1つの集団に属します（灰色）。書き手は共有されたものは当てにできますが、残りは扱わなければなりません。</p>
      <p>ジョン・F・ケネディの就任演説（1961年1月20日）は非常に大きな聞き手に向けられていて、彼は集団ごとに声に出して分けました。</p>
      ${q("To those old allies whose cultural and spiritual origins we share, we pledge the loyalty of faithful friends. … To those new states whom we welcome to the ranks of the free, we pledge our word that one form of colonial control shall not have passed away merely to be replaced by a far more iron tyranny. … Finally, to those nations who would make themselves our adversary, we offer not a pledge but a request: that both sides begin anew the quest for peace …", "John F. Kennedy, inaugural address, January 20, 1961")}
      <p>各集団は必要なものを受け取ります。同盟国には忠誠。新たに独立した国々には、新しい “tyranny” に対する約束。敵対者には、誓約ではなく依頼。その下には、全員が共有すると想定されたものが流れています。核の時代を生き延びたいという願いです。</p>
      <ul>
        <li><b>想定された聞き手</b>とは、書き手が呼びかける、または念頭に置く相手です。文章には主な聞き手と、耳を傾けるほかの聞き手がいることもあります。</li>
        <li>前書きにある聞き手（“delivered to the graduating class of a women’s college”）は証拠です。代名詞もそうです。<i>we</i>、<i>you</i>、“my fellow citizens.”</li>
        <li>この聞き手がすでに何を信じ、何を重んじ、何を必要とし、主題にどんな背景をもっているかを問いましょう。</li>
      </ul>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    cam: { target: [ST.crowd, 0.8, 0.6], az: -6, el: 22, dist: 35 }, lit: 'values', look: { appeal: 0 }, scene: 'crowd',
    fig: "価値観をもつ聞き手",
  },
  {
    kicker: "1.A · 背景（context）", title: "コンテクスト", sub: "時、場所、機会",
    body: `
      <p class="lede">書き手は、時、場所、機会を含む特定の<b>背景（context）</b>の中で文章を作ります。</p>
      ${tbl(['', 'time', 'place', 'occasion'], CX.map(c => [c.who, c.time, c.place, c.occasion]))}
      <p>図は1つのメッセージをその3つの背景にわたって運び、そのたびに形が変わります。同じ大統領でも、8日違うと響きが違います。議事堂で、大恐慌のどん底での就任にあたり、フランクリン・ルーズベルトは式典に向けて語りました。</p>
      ${q("This is a day of national consecration. And I am certain that on this day my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our people impels.", "Franklin D. Roosevelt, first inaugural address, March 4, 1933")}
      <p>国内のすべての銀行を閉鎖した後、ラジオでは家庭の家族に向けて語りました。</p>
      ${q("First of all let me state the simple fact that when you deposit money in a bank the bank does not put the money into a safe deposit vault.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>機会は期待を決めます。就任式は厳粛で国民的な言葉（“consecration”）を求め、不安な預金者へのラジオ放送は平易な説明（“the simple fact”）を求めます。文章の種類ごとに<b>慣例</b>もあります。手紙には挨拶があり、演説は聞き手に直接呼びかけられ、社説は立場をとります。背景には当時起きていたことも含まれます。取り付け騒ぎ、戦争、その文章が加わる議論です。</p>`,
    // inaugural: https://millercenter.org/the-presidency/presidential-speeches/march-4-1933-first-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.context, 0.4, 0], az: -4, el: 24, dist: 41 }, lit: 'now', look: {}, scene: 'context',
    fig: "同じ種類のメッセージ、3つの背景",
  },
  {
    kicker: "1.A · 書き手", title: "書き手", sub: "立場、関係、信頼性",
    body: `
      <p class="lede"><b>書き手</b>は文章を作る人で、書き手の立場（役割、経験、聞き手との関係）が、聞き手がそれをどう受け取るかを形づくります。</p>
      <p>書き手の構文と語彙の選択は、聞き手が書き手をどう見るかに影響し、聞き手が議論をどこまで受け入れるかにも影響することがあります。図では、書き手は信望のブロックの上に立ち、右側の棒は聞き手の信頼です。偏った言葉が落ちると、いちばん上のブロックを傾けます。</p>
      <p>ドワイト・アイゼンハワーは離任演説を、自分の立場から始めました。</p>
      ${q("Three days from now, after half a century in the service of our country, I shall lay down the responsibilities of office as, in traditional and solemn ceremony, the authority of the Presidency is vested in my successor.", "Dwight D. Eisenhower, farewell address, January 17, 1961")}
      <p>その立場こそ演説の要点です。ヨーロッパへの連合軍の侵攻を指揮した将軍は、続けて “the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex” を戒めました。軍の批判者がそう言うのは予想されたことですが、彼が言ったのは驚きでした。彼は終わり近くでもそれに頼ります。“As one who has witnessed the horror and the lingering sadness of war …”</p>
      <ul>
        <li><b>信頼性</b>とは、この聞き手がこの主題についてこの書き手をどこまで信頼するかです。経験、職や専門知識、共有された価値観、または相手側への公平さから生まれます。</li>
        <li>語の選択は書き手の<b>偏り</b>を映し、特定の聞き手への信頼性に影響することがあります。嘲る呼び名は、同意する読み手を喜ばせても、書き手が必要とする読み手を失うことがあります。</li>
        <li>書き手と文章の声は異なることがあります。風刺作家は、自分が軽蔑する語り手として書くことがあります（読解問題のページを参照）。</li>
      </ul>`,
    // Eisenhower: https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address
    cam: { target: [ST.writer + 1.2, 1.6, 0], az: -10, el: 14, dist: 35 }, lit: 'standing', look: {}, scene: 'writer',
    fig: "信望と、一語がそれに与える影響",
  },
  {
    kicker: "1.B · 信念、価値観、必要", title: "聞き手の価値観に向けて書く", sub: "議論が聞き手を理解していることをどう示すか",
    body: `
      <p class="lede">Writers’ perceptions of an audience’s values, beliefs, needs and background guide the choices they make. To achieve a purpose, writers make choices in an attempt to relate to an intended audience’s emotions and values.</p>
      <p>The figure passes a message across the room carrying one value (blue). Those who hold it turn toward it; the rest turn away. The exam asks you to explain how an argument does that: which belief, value or need it reaches for, and with what choice.</p>
      <p>In 1792 Mary Wollstonecraft dedicated <i>A Vindication of the Rights of Woman</i> to Talleyrand, a French statesman whose recent report on national education gave girls far less schooling than boys:</p>
      ${q("Having read with great pleasure a pamphlet, which you have lately published, on National Education, I dedicate this volume to you, the first dedication that I have ever written, to induce you to read it with attention; and, because I think that you will understand me, which I do not suppose many pert witlings will, who may ridicule the arguments they are unable to answer.", "Mary Wollstonecraft, dedication of A Vindication of the Rights of Woman, 1792")}
      <p>She appeals to what he values: his own pamphlet, his reason, his place above “pert witlings.” Later she asks him to “weigh” her argument and insists “I plead for my sex, not for myself,” answering the suspicion that she writes from self-interest.</p>
      <p>Arguments seek to persuade or motivate action through <b>appeals</b>, the modes of persuasion:</p>
      <ul>
        <li>to the audience’s trust in the writer (<b>ethos</b>): her disinterested motive;</li>
        <li>to its reason (<b>logos</b>): his own principles of education, carried to their end;</li>
        <li>to its emotions and values (<b>pathos</b>): “the firm tone of humanity.”</li>
      </ul>
      <p>On the exam, a good answer connects a choice to the audience: not “she uses flattery,” but “she praises his pamphlet so that rejecting her argument would mean rejecting his own principles.”</p>`,
    // Wollstonecraft: https://www.gutenberg.org/cache/epub/3420/pg3420.txt
    cam: { target: [ST.crowd, 0.8, 1.0], az: 8, el: 18, dist: 35 }, lit: 'appeal', look: { appeal: 1 }, scene: 'crowd',
    fig: "訴えが価値に出会う",
  },
  {
    kicker: "1.B · 比較と語の選択", title: "比較、語彙、偏り", sub: "聞き手に結びつくか、聞き手を失うか",
    body: `
      <p class="lede">書き手は聞き手に結びつこうとして<b>比較</b>（直喩、隠喩、類推、逸話）をすることがあります。効果的な比較は、書き手の目的を前進させるために、聞き手が共有し理解していなければなりません。</p>
      <p>図は、書き手から聞き手へ比較を板のように渡します。聞き手の側に拠りどころがなければ落ち、共有された経験（青い橋脚）の上なら持ちこたえ、メッセージが渡ります。</p>
      <p>ルーズベルトの炉辺談話は、聞き手の誰もが持つイメージで銀行パニックを終わらせました。</p>
      ${q("I can assure you that it is safer to keep your money in a reopened bank than under the mattress.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>誰もがマットレスを知っていました。債券市場にたとえても、正しくはあってもほとんどの人には役に立たなかったでしょう。1895年、ブッカー・T・ワシントンは、アトランタ博覧会での演説を、聞き手が思い浮かべられる逸話の上に築きました。</p>
      ${q("A ship lost at sea for many days suddenly sighted a friendly vessel. From the mast of the unfortunate vessel was seen a signal, “Water, water; we die of thirst!” The answer from the friendly vessel at once came back, “Cast down your bucket where you are.”", "Booker T. Washington, address at the Atlanta Exposition, September 18, 1895")}
      <p>語の選択も同じように働きます。書き手の語彙と構文の選択は、聞き手が書き手をどう見るかに影響し、語の選択は偏りを映して、特定の聞き手への信頼性に影響することがあります。ルーズベルトはパニックによる引き出しを “hoarding” と呼び、それは “has become an exceedingly unfashionable pastime” だと言います。軽く、やや茶化した言い方で、聞き手を侮辱せずにその行動を恥じさせています。</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Washington: https://www.gutenberg.org/cache/epub/2376/pg2376.txt (Up From Slavery, chapter XIV)
    cam: { target: [ST.bridge, 1.8, 0], az: -10, el: 14, dist: 40 }, lit: 'plank', look: {}, scene: 'bridge',
    fig: "比較には橋脚が要る",
  },
  {
    kicker: "1.B · 1つのメッセージ、2人の聞き手", title: "1つのメッセージ、2人の聞き手", sub: "読み手のために選ばれる証拠、構成、言葉",
    body: `
      <p class="lede">Because audiences are unique and dynamic, writers must consider the perspectives, contexts and needs of the intended audience when making choices of evidence, organization and language.</p>
      <p>Roosevelt named his two audiences in his first sentence, and chose the larger one:</p>
      ${q("I want to talk for a few minutes with the people of the United States about banking—with the comparatively few who understand the mechanics of banking but more particularly with the overwhelming majority who use banks for the making of deposits and the drawing of checks.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>The figure splits one claim (red) into two versions and sends each to its room. Here is one claim written for Atlas twice:</p>
      ${ex("Our district should start high school at 8:30 instead of 7:25. Pushing the first bell back an hour would cost about $40,000 a year in bus contracts; the attendance and grade gains in districts that made the change suggest the cost would be repaid.", "教育委員会向け（Atlas用に作成）")}
      ${ex("What if first period started after the sun came up? An 8:30 start means an extra hour of sleep on school nights, and that hour would show up in how you feel, and in your grades, by spring.", "生徒向け（Atlas用に作成）")}
      ${tbl(['', "教育委員会", 'students'], [['evidence', "費用、他の学区での結果", "自分たちの睡眠と朝"], ['organization', "先に主張、そのあと費用と見返り", "先に問い、そのあと変更"], ['language', "形式的、三人称", "直接的、二人称"]])}
      <p>The claim never changes; everything around it does. Showing that you see why (what each audience needs to be persuaded) is the core of the skill, as a reader and as a writer.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.two, 1.2, 0], az: -4, el: 16, dist: 41 }, lit: 'versions', look: {}, scene: 'two',
    fig: "1つの主張、2つの版",
  },
  {
    kicker: "1.A · 読解問題", title: "状況についての読解問題", sub: "試験が書き手、聞き手、exigence、目的をどう問うか",
    body: `
      <p class="lede">どの読解セットも前書きで始まります。“The following passage is excerpted from …”。書き手、日付、しばしば聞き手と機会が挙げられます。文章の一部として読みましょう。</p>
      <p>状況についての問いには、いくつかの決まった形があります。</p>
      <ul>
        <li>Which of the following best describes the writer’s <b>exigence</b>?</li>
        <li>The writer’s <b>primary purpose</b> in the passage is to …</li>
        <li>The <b>audience</b> of the passage is most likely …</li>
        <li>The writer refers to X most likely in order to …（聞き手によって説明される選択）</li>
        <li>The writer’s attitude toward the audience is best described as …</li>
      </ul>
      <p>正しい答えは、文章の<i>全体</i>に合います。誤答は決まった形で外れます。狭すぎる（1つの段落には当てはまる）、広すぎる（どんな文章にも当てはまる）、真だがこの文章を促したものではない、聞き手が違う、文章が決して支えない極端な語。</p>
      <p>目的の問いが最も難しいのは、声が書き手のものでないときです。ジョナサン・スウィフトの<i>A Modest Proposal</i>（1729）は、冷静な改革者の声で始まります。</p>
      ${q("It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabbin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags, and importuning every passenger for an alms.", "Jonathan Swift, A Modest Proposal, 1729")}
      <p>語り手の目的は、貧しい人々が自分の幼い子を食料として売ることを提案することです。スウィフトの目的は逆です。権力者がすでにアイルランドの貧しい人々をどう扱っているかを、読み手に衝撃で気づかせることです。問いが書き手の目的を尋ねるときは、スウィフトの目的を指します。</p>`,
    // Swift: https://www.gutenberg.org/cache/epub/1080/pg1080.txt
    cam: { target: [ST.stage + 0.5, 2.4, 0], az: -18, el: 10, dist: 46 }, lit: 'purpose', look: {}, scene: 'stage',
    fig: "すべての文章に問う6つの問い",
  },
  {
    kicker: "2.A · 導入", title: "導入を書く", sub: "方向づけ、引き込み、焦点を定める",
    body: `
      <p class="lede">議論の<b>導入</b>は、議論の主題や書き手を聞き手に紹介します。導入は議論の論旨を示すこともあります。</p>
      <p>導入は、引用、興味をそそる文、逸話、問い、統計、データ、背景づけられた情報、場面を示すことで、聞き手を方向づけ、引き込み、焦点を定めることがあります。図では、読み手が導入の上に歩み出て、3つの段（方向づけ、引き込み、焦点）と論旨を通り過ぎてから、本論が始まります。</p>
      <p>ヘンリー・デイヴィッド・ソローは “Civil Disobedience”（1849）を引用で始め、それを持ち主たちの意図以上に押し進めます。</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” …", "Henry David Thoreau, Civil Disobedience, 1849")}
      <p>よく知られた標語は、それを知る読み手を方向づけます。ひねり（“not at all”）は読み手を引き込み、冒頭の残りは目の前の事例、米墨戦争に焦点を定めます。</p>
      <p>試験では、小論文の導入は短く、主題を位置づけて擁護できる論旨で終わる2〜4文です。修辞分析では、文章を位置づけます。</p>
      ${ex("Days after ordering every bank in the country closed, Franklin Roosevelt went on the radio to explain why it was safe to put money back. Speaking to “the overwhelming majority who use banks” rather than to bankers, he trades financial terms for plain facts and household images, so that by the end the panic itself, not the banks, seems the thing to fear.", "生徒の導入（Atlas用に作成）")}
      <p>どんな小論文にも使える書き出し（“Throughout history, people have …”）は避けましょう。この聞き手がまず何を必要とするかを問います。背景か、気にかける理由か、主張そのものか。そして論旨は先頭に置くほうがよいか、最後まで取っておくほうがよいか。</p>`,
    // Thoreau: https://www.gutenberg.org/cache/epub/71/pg71.txt
    cam: { target: [ST.frame - 3, 1.0, 0], az: -16, el: 18, dist: 32 }, lit: 'intro', look: {}, scene: 'frame',
    fig: "導かれて入る：方向づけ、引き込み、焦点",
  },
  {
    kicker: "2.A · 結び", title: "結びを書く", sub: "まとまった終わり",
    body: `
      <p class="lede">議論の<b>結び</b>は、議論をまとまった終わりに導きます。結びは議論の論旨を示すこともあります。</p>
      <p>結びは、より広い文脈での議論の意義を説明する、つながりを作る、聞き手に行動を呼びかける、行動や態度の変化を示唆する、解決策を提案する、聞き手に説得力のあるイメージを残す、含意を説明する、議論を要約する、導入に結びつける、といったことで聞き手を引き込み、焦点を定めることがあります。図では、読み手が着くと、弧が終わりを始まりに結びつけ、矢印が小論文の先を指します。</p>
      <p>3つの終わり方で、そのリストからの3つの選択です。</p>
      ${q("And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.", "ジョン・F・ケネディ、就任演説、1961年：行動への呼びかけ")}
      ${q("It is your problem no less than it is mine. Together we cannot fail.", "フランクリン・D・ルーズベルト、炉辺談話、1933年：態度の変化を共有する")}
      ${q("To such a task we can dedicate our lives and our fortunes, everything that we are and everything that we have, with the pride of those who know that the day has come when America is privileged to spend her blood and her might for the principles that gave her birth and happiness and the peace which she has treasured. God helping her, she can do no other.", "ウッドロウ・ウィルソン、戦争教書、1917年：最も大きな文脈での意義")}
      <p>試験では、論旨を繰り返すだけの結びは、それ以上の得点になりません。議論をより広い文脈に位置づけて、その含意や限界を説明する結びは、論証の採点基準のC行が洗練を示す方法として挙げるものの1つです。学校の始業時間についての小論文の結びなら、導入にあった暗い中の7:25のバス停に戻り、今度は日の出の中にいる、ということもあるでしょう。</p>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.frame + 1, 1.6, 0], az: 12, el: 18, dist: 38 }, lit: 'outro', look: {}, scene: 'frame',
    fig: "導かれて出る、そして始まりへ戻る",
  },
  {
    kicker: "2.B · 聞き手に向けて書く", title: "聞き手の理解を示す", sub: "共通の土台、反論、文体の格式",
    body: `
      <p class="lede">Now turn it around: you are the writer, and your choices must show that you understand your audience’s beliefs, values or needs.</p>
      <p>Before you write, ask: who is the audience, what do they already know, what do they value, what will make them doubt me, and how do I want them to see me? The figure shows three answers at work.</p>
      <ul>
        <li><b>Common ground.</b> Start from a value you share with skeptics (the blue floor under both sides): “We all want students to be safe on the way to school.” A reader who agrees with your premise is halfway to your claim.</li>
        <li><b>Anticipate objections.</b> Name the strongest reason a reader might reject you, and answer it before they raise it (the blue blocks stopping the red arrows). A <b>concession</b> grants what is true in it; a <b>rebuttal</b> shows why it does not decide the question.</li>
        <li><b>Register and diction.</b> Choose a level of formality and words that build credibility with this reader. Avoid slang where it would undercut a serious point; don’t define terms the audience already uses, and do define ones it doesn’t.</li>
        <li><b>Evidence they trust.</b> Budget figures for a board, a teacher’s observation for parents, an experience students recognize for students.</li>
      </ul>
      ${ex("Some parents worry that a later start would push sports and jobs into the evening. That cost is real: practices would end about an hour later. But the districts that changed kept their athletic seasons by moving practices, not canceling them, and an athlete who sleeps eight hours plays better than one who sleeps six.", "先回りして認め、答えた反論の例（Atlas 用に作成）")}
      <p>On the argument and synthesis essays, this is also how you show complexity: an essay that sees what a thoughtful opponent would say and answers it reads as an argument made to real people.</p>`,
    cam: { target: [ST.objection, 1.2, 0], az: -12, el: 18, dist: 34 }, lit: 'answer', look: {}, scene: 'objection',
    fig: "着地する前に答える反論",
  },
  {
    kicker: "2.B · 作文問題", title: "状況についての作文問題", sub: "この目的とこの聞き手にいちばん合う選択肢はどれか",
    body: `
      <p class="lede">作文問題（Writing questions）では、番号つきの文でできた下書きが示され、それを修正します。状況に関する問いはどれも、同じことを尋ねます。書き手の望みを、この聞き手に向けて果たしているのはどの選択肢か、です。</p>
      <p>設問文は目標を述べています。典型的な形は次のとおりです。</p>
      <ul>
        <li>Which of the following sentences, if placed before sentence 1, would both capture the audience’s interest and provide the most effective introduction to the topic?</li>
        <li>The writer wants to appeal to an audience of [parents, city officials, scientists]. Which version of sentence 4 best achieves this purpose?</li>
        <li>Which choice most effectively concludes the paragraph by emphasizing the significance of the argument?</li>
        <li>The writer wants to address a likely objection from readers who … Which sentence best accomplishes this goal?</li>
      </ul>
      <p>解き方は次のとおりです。まず、設問文の中の目標、つまり聞き手と役目に下線を引きます。次に、空欄の前後の文を読みます。最後に、各選択肢を目標の<i>両方</i>に照らして試します。図では4つの文が空欄に当てはまるか試されますが、合うのは1つだけです。紛らわしい選択肢は、たいてい役目を取り違えたよい文です。おもしろいが話題から外れた文、正確だが味気ない文、別の聞き手には説得力のある文、設問が重要性を求めているのに言い換えにとどまる文などです。</p>
      ${ex("(1) Our city spends $2.1 million a year cleaning up litter. (2) A ten-cent deposit on bottles and cans would cut that cost. (3) Michigan, which pays a ten-cent deposit, has one of the highest container return rates in the country. (4) ______", "生徒の下書き（Atlas 用に作成）")}
      <p>書き手が予算を気にする市議会議員への訴えで締めたいなら、最適な文4は、公園の美しさ（それが事実であっても）ではなく、市の財政に戻る文（“every container returned is one the city does not pay to pick up”）です。</p>`,
    cam: { target: [ST.fit, 0.4, 0.6], az: -6, el: 26, dist: 30 }, lit: 'cands', look: {}, scene: 'fit',
    fig: "4つの選択肢、1つの空欄",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const comp = k => C.find(c => c.key === k);
const plate = k => ({ text: `${comp(k).name}: ${comp(k).text}.`, facts: () => [['ask', comp(k).q]] });
export const PLATES = {
  exigence: plate('exigence'), writer: plate('writer'), message: plate('message'), purpose: plate('purpose'), audience: plate('audience'), context: plate('context'),
  world: { text: "書き手を取り巻く世界。出来事はだれにでも起こる。", facts: () => [["図中", "輪が広がっていく床"]] },
  event: { text: "exigence（書くきっかけ）：書き手にテキストを作らせる刺激、挑発、促しとなるもの。", facts: () => [['examples', "出来事、危機、決定、別のテキスト、依頼"], ['asks', "なぜ今なのか"]] },
  writer2: { text: "書き手。exigence に対しテキストで答える。", facts: () => [["図中", "輪が届くと紙が立ち上がる"]] },
  text: { text: "テキスト：exigence に応えて書き手が作るもの。", facts: s => [['now', M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "まだ促されていない" : "執筆中"]] },
  others: { text: "傍観者。同じ出来事は届くが、応えない。exigence は出来事だけでなく状況に属する。", facts: () => [['bystanders', '6']] },
  floor2: { text: "状況：書き手、メッセージ、そしてそれに果たさせたいこと。", facts: () => [['aims', `${M.AIMS.length}`]] },
  writer4: { text: "書き手。テキストの用途を決める。", facts: () => [['purpose', "書き手が達成したいこと"]] },
  aims: { text: "目的：テキストは複数持つこともある。メッセージが届いた輪は、ループの終わりまで点灯したままになる。", facts: s => { const a = M.AIMS[M.turn(s, 'aim', M.AIMS.length).k]; return [['now', a.name], ["つまり", a.verb]]; } },
  message2: { text: "メッセージ：テキストが伝える中心の考え。赤い帯がその主張。", facts: () => [["1つのメッセージ", "複数の目的"]] },
  floor3: { text: "聞き手が集まる部屋。", facts: () => [['groups', `${M.GROUPS.length}`]] },
  audience2: { text: "聞き手（audience）：共有された、また個人としての信念・価値観・ニーズ・背景。", facts: () => [['people', `${M.CROWD_N}`], ['groups', `${M.GROUPS.length}`]] },
  values: { text: "各バッジは人が抱く価値観。青はこのメッセージが訴える価値観、灰色はそれ以外。", facts: () => [["青い価値観を抱く", `${M.SHARE} of ${M.CROWD_N}`]] },
  appeal: { text: "訴え（appeal）：聞き手が抱く信念・価値観・ニーズに手を伸ばす選択。それを抱く人はそちらを向く。", facts: () => [["説得の方法", "ethos, logos, pathos"]] },
  occasion: { text: "3つのコンテクスト：それぞれ時、場所、機会がある。", facts: () => CX.map(c => [c.who.split(' ').pop(), `${c.time}, ${c.occasion}`]) },
  now: { text: "現在のコンテクスト（赤）：メッセージがいま置かれている状況。", facts: s => { const c = CX[M.ctxAt(s).k]; return [['time', c.time], ['place', c.place], ['occasion', c.occasion], ['form', c.form]]; } },
  listeners: { text: "各コンテクストがもたらす聞き手：議事堂の群衆、ラジオの前の家族、新聞の読者。", facts: () => [["コンテクストごと", "図では3つ"]] },
  message3: { text: "各コンテクストによって形を変えるメッセージ：格式ばった形、平易な形、短い形。", facts: s => [['now', CX[M.ctxAt(s).k].form]] },
  floor4: { text: "書き手と聞き手。", facts: () => [['audience', "図では8"]] },
  standing: { text: "書き手の立場。経験、役割、聞き手と共有する利害からできている。", facts: () => M.STANDING.map((n, i) => [`block ${i + 1}`, n]) },
  writer3: { text: "書き手。聞き手が知っていることと、テキストが示すことを通して見られる。", facts: s => [['now', M.writerStep(M.U(s, 'writer'))]] },
  bias: { text: "感情的な言葉（loaded word）：偏りを表す語選びは、書き手がいちばん必要とする読み手からの信頼を損なうことがある。", facts: () => [['example', "相手側への侮蔑的なレッテル"]] },
  audience3: { text: "聞き手。この書き手をこの話題でどこまで信頼するかを決める。", facts: () => [["見きわめる", "立場、公平さ、語選び"]] },
  cred: { text: "信頼性（credibility）：この聞き手がこの書き手をどこまで信頼するか。立場で高まり、感情的な言葉で下がる。", facts: s => { const p = M.writerU(M.U(s, 'writer')); return [['credibility', `${Math.round(100 * Math.max(0, (smoothIn(M.U(s, 'writer')) - 0.55 * p.tip) * (1 - p.out)))}%`]]; } },
  banks: { text: "書き手と聞き手。一方の知っていることと他方の知っていることの間に隔たりがある。", facts: () => [["橋", "たとえ"]] },
  pier: { text: "共通の土台：聞き手がすでに知っている、または経験してきたこと。たとえはその上に成り立たなければならない。", facts: () => [['example', "マットレス、海の上の船"]] },
  plank: { text: "たとえ：直喩、隠喩、類比、逸話。書き手の考えから聞き手の経験へ架けられる。", facts: s => [['now', M.BRIDGES[M.bridgeAt(s).k].name], ['holds', M.BRIDGES[M.bridgeAt(s).k].holds ? 'yes' : 'no']] },
  message4: { text: "メッセージ。成り立つたとえの上を渡っていく。", facts: () => [['crosses', "共通の土台の上でのみ"]] },
  floor5: { text: "2つの部屋、2つの聞き手。", facts: () => M.AUDS.map(a => [a.name, a.wants]) },
  claim: { text: "主張：どちらのバージョンでも同じ立場。", facts: () => [['changes', 'never']] },
  versions: { text: "2つのバージョン：1つの主張をめぐり、聞き手ごとに根拠・構成・言葉を選ぶ。", facts: () => M.AUDS.map(a => [a.name, `${a.register}; ${a.wants}`]) },
  board: { text: "学校理事会：受け取るバージョンは主張から始まり、続いて費用と結果。", facts: () => [['register', M.AUDS[0].register]] },
  students: { text: "生徒：受け取るバージョンは、自分たちの朝についての問いから始まる。", facts: () => [['register', M.AUDS[1].register]] },
  intro: { text: "導入：聞き手を方向づけ、引き込み、焦点を絞る。引用、興味をそそる文、逸話、問い、統計、背景、場面設定などを使う。", facts: () => [['steps', M.INTRO.join(', ')]] },
  thesis: { text: "論旨（thesis）。ここでは導入を締めくくる。議論によっては、結論まで取っておくこともある。", facts: () => [['where', "導入か結論"]] },
  body: { text: "本論：論の筋道（line of reasoning）を、1段落ずつ（第3章）。", facts: () => [['paragraphs', `図では${M.BODY_N}`]] },
  outro: { text: "結論：まとまりのある終わり。重要性の説明、つながりの提示、行動の呼びかけ、印象的なイメージ、導入への回帰などを行う。", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "最初に戻る"]] },
  reader: { text: "読み手。導入で導き入れられ、結論で導き出される。", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "最初に戻る"]] },
  ground: { text: "共通の土台：書き手が懐疑的な読み手と共有する価値観。議論の両陣営の下にある。", facts: () => [['example', "we all want students safe on the way to school"]] },
  argument: { text: "書き手の議論：その主張と立場。", facts: () => [['claims', '3']] },
  skeptics: { text: "懐疑的な読み手：議論がいちばん味方につけたい聞き手の一部。", facts: () => [['objections', `${M.OBJ.n}`]] },
  objectionA: { text: "反論（objection）：読み手が議論を疑う理由。", facts: s => [['now', M.OBJECTIONS[M.objAt(s).k]]] },
  answer: { text: "反論が着地する前に与える答え：その中の正しい部分の譲歩と、反駁。", facts: s => [['now', M.ANSWERS[M.objAt(s).k]]] },
  draft: { text: "1文ずつの下書き。埋める場所が1つある。", facts: () => [['sentences', "4、1つ欠けている"]] },
  gap: { text: "空欄：何が合うかは、その文が全般的に最善かどうかではなく、設問文の目的と聞き手で決まる。", facts: () => [['test', "目標の両方"]] },
  cands: { text: "4つの選択肢。目的と聞き手に合うのは1つで、残りは役目を取り違えたよい文。", facts: s => { const i = [0, 1, 3, 2][M.fitAt(s).k]; return [['trying', `(${M.CANDS[i]})`], ['fits', i === M.FIT_KEY ? 'yes' : 'no']]; } },
};
function smoothIn(u) { return M.smooth(0.04, 0.42, u); }
