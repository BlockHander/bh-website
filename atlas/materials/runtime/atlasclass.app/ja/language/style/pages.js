// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage is quoted verbatim from a public-domain text fetched for this chapter (URL beside it);
// sentences without a source were written for Atlas and the page says so. Figure words and weights come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

// a passage, set off, with its source on the line below
const q = (t, who) => `<blockquote>${t}<span class="who">${who}</span></blockquote>`;
const E = M.EXAM, J = M.JOINTS, C = M.COMPARE;
const PAINE = "Thomas Paine, <i>The American Crisis</i>, No. I, December 1776";   // https://www.gutenberg.org/cache/epub/3741/pg3741.txt
const DOUG = "Frederick Douglass, <i>Narrative of the Life of Frederick Douglass</i>, 1845, chapter VI";   // https://www.gutenberg.org/cache/epub/23/pg23.txt
const FDR33 = "Franklin D. Roosevelt, first inaugural address, March 4, 1933";   // https://www.presidency.ucsb.edu/documents/inaugural-address-8
const FDR41 = "Franklin D. Roosevelt, address to Congress, December 8, 1941";   // https://www.presidency.ucsb.edu/documents/address-congress-requesting-declaration-war-with-japan
const JFK = "John F. Kennedy, inaugural address, January 20, 1961";   // https://www.presidency.ucsb.edu/documents/inaugural-address-2
const EMER = "Ralph Waldo Emerson, “Self-Reliance,” 1841";   // https://www.gutenberg.org/cache/epub/2944/pg2944.txt
const WALDEN = "Henry David Thoreau, <i>Walden</i>, 1854";   // https://www.gutenberg.org/cache/epub/205/pg205.txt
const SWIFT = "Jonathan Swift, <i>A Modest Proposal</i>, 1729";   // https://www.gutenberg.org/cache/epub/1080/pg1080.txt
const scaleTable = `<table class="data"><tr><th>語</th><th>含意</th></tr>${M.SCALE.map(s => `<tr><td>${s.w}</td><td>${M.feel(s.c)}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>記号</th><th>2つの部分について何を語るか</th></tr>${J.map(j => `<tr><td>${j.mark} (${j.sign.trim()})</td><td>${j.job}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第4章", title: 'Style', sub: "語選び（diction）、比較、構文、句読法",
    body: `
      <p class="lede">Two writers can make the same claim and sound nothing alike. The difference is <b>style</b>: the mix of word choice, syntax and conventions a writer uses.</p>
      <p>The figure runs one sentence, written for Atlas, through all three. A single word changes, “approved” to “forced through”, and the council goes from doing its job to bullying. The dependent clause moves from the front to the back. The comma marks where the opening clause ends, and goes when the clause moves.</p>
      <p>The course frames every one of these as a choice. Its enduring understanding for style: the rhetorical situation informs the strategic stylistic choices that writers make. A writer picks a word, a comparison or a sentence shape because of the audience, the purpose and the moment. Your job, reading, is to explain the choice by its effect on that audience; writing, it is to make choices that serve your own purpose.</p>
      <p>This chapter covers the four style skills in order: word choice and comparisons, clauses and how they combine, and grammar and punctuation.</p>
      <p>On the exam, style is two of the eight skill categories in the multiple-choice section: ${E.stlRead} of it reading style, ${E.stlWrite} writing style. In the essays, analysis of style is part of row B, and row C (sophistication) can be earned by “employing a style that is consistently vivid and persuasive.”</p>`,
    cam: { target: [ST.row, 1.4, 0], az: -8, el: 18, dist: 46 }, lit: 'word', look: {}, scene: 'row',
    fig: "1つの文、3種類の選択",
  },
  {
    kicker: "7.A · 字義と含意", title: "語選び（diction）：語が何を意味し、何を示唆するか", sub: "字義、含意、そして読み手が抱く書き手の印象",
    body: `
      <p class="lede">語には<b>字義（denotation）</b>、つまり辞書的な意味と、<b>含意（connotation）</b>、つまりそれに伴う感情や連想の両方があります。</p>
      <p>図は、1つの字義（${M.DENOTE}）をもつ5つの語を目盛りに載せます。倹約家（thrifty）と呼べばほめることになり、けち（stingy）と呼べば同じ習慣を非難することになります。語がどこに位置するかは読み手の判断ですが、順序は疑いようがありません。</p>
      ${scaleTable}
      <p><b>Diction</b> は書き手の語選びのことです。Paine は、Washington の軍がニュージャージーを退却していたときに書いた最初の <i>Crisis</i> の文章を、有名な2つの句で始めます。</p>
      ${q("THESE are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands it now, deserves the love and thanks of man and woman.", PAINE)}
      <p>summer soldier とは、字義では夏に従軍する人です。はたらいているのは含意で、楽なときだけ従軍する人を指します。“Sunshine patriot” は愛国心について同じことを言い、“shrink” は退却を小さく臆病なものにします。</p>
      <p>語選びがいちばんはっきり見えるのは推敲です。国立公文書館には、Roosevelt が戦争教書のためにタイプした下書きが保管されています。その最初の行は “a date which will live in world history.” でした。彼はそれを手で書き換えました。実際に行われた演説は次のとおりです。</p>
      ${q("Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.", FDR41)}
      <p>どちらの版も、この日付が記憶されることを意味します。ただ “infamy” だけが、不名誉として記憶されることを意味し、その不名誉を日本に負わせます。</p>`,
    cam: { target: [ST.scale, 1.2, 0], az: -6, el: 18, dist: 50 }, lit: 'pointer', look: {}, scene: 'scale',
    fig: "1つの意味、5つの感じ",
  },
  {
    kicker: "7.A · 描写的で正確な語", title: "描写的で正確な語", sub: "立場をとる修飾語、1つの読みしか残さない語",
    body: `
      <p class="lede">形容詞や副詞のような描写的な語は、同時に2つのことをします。描写する対象を限定または修飾することと、それに対する書き手の見方を伝えることです。</p>
      <p>Roosevelt は、真珠湾が攻撃されたと言うこともできました。彼は “suddenly and deliberately” 攻撃されたと言いました。“Suddenly” は描写し、“deliberately” は非難します。同じ演説の後半で彼は、議会に宣戦布告を求めて “since the unprovoked and dastardly attack by Japan.” と述べました。議会が採決する前に、2つの形容詞が出来事の教訓を決めています。</p>
      <p><b>正確な</b>語選びは混乱を減らし、聞き手が書き手の見方をつかむ助けになることがあります。曖昧な語は読み手に意味を選ばせ、正確な語は読み手の代わりに選びます。図は、Atlas 用に書かれた1つの文 “The school ___ phones in class.” に3つの動詞を試します。</p>
      <ul>${M.PRECISE.verbs.map(v => `<li>“${v.w}”: ${v.n.length === 1 ? "1つの読み" : `${v.n.length} readings`} (${v.n.map(i => M.PRECISE.readings[i]).join('; ')})</li>`).join('')}</ul>
      <p>規則について論じる書き手は、どの規則かを読み手に知ってもらう必要があります。“Changed” はそれを隠し、“banned” はそれを述べ、書き手の立場も述べます。</p>
      <p>語選びを分析するときは、その語を引用し、字義を超えて何を示唆するかを述べ、それが議論に何をもたらすかを述べます。“deliberately” は攻撃を犯罪に変え、それによって戦争は選択ではなく応答になります。</p>`,
    cam: { target: [ST.precise - 0.3, 2.6, 0], az: -8, el: 16, dist: 58 }, lit: 'verb', look: {}, scene: 'precise',
    fig: "曖昧な動詞と正確な動詞",
  },
  {
    kicker: "7.A · 語調", title: "語調（tone）：書き手の態度", sub: "語選びとその含意から読み取る",
    body: `
      <p class="lede">書き手の<b>語調（tone）</b>とは、語選びと文体を通して伝わる、主題に対する書き手の態度や感情です。</p>
      <p>読み手は語調を語選びから、とくに語がもつ肯定的・否定的その他の含意から推測します。Roosevelt は1933年3月、全国で銀行が破綻しているなかで就任しました。</p>
      ${q(M.FDR33, FDR33)}
      <p>図は、その中の9つの語と句を天秤にかけます。${M.TONE_POS} が肯定的な含意（truth, boldness, endurance, revival）、${M.TONE_NEG} が否定的な含意（shrinking, terror, paralysis）をもちます。天秤は自信のほうへ傾きます。それが語調で、率直で断固としています。彼は恐れの名を挙げ、それを “nameless, unreasoning, unjustified” と退けます。</p>
      <p>試験と同じように、語調は的確な語で名づけます。「肯定的」ではなく <i>resolute</i>, <i>reverent</i>, <i>admiring</i>, <i>urgent</i>。「否定的」ではなく <i>indignant</i>, <i>contemptuous</i>, <i>sardonic</i>, <i>grave</i>, <i>wry</i>。そして何に対してなのかも言います。Roosevelt は国に対して自信をもち、恐れに対しては軽蔑的です。</p>
      <p>図の重みは読み手の判断であり、測定値ではありません。語調についての主張を強くするのは根拠、つまり引用された語と、それが示唆するものです。</p>`,
    cam: { target: [ST.tone, 5.0, 0], az: -6, el: 10, dist: 56 }, lit: 'positive', look: {}, scene: 'tone',
    fig: "語調へと量られる語",
  },
  {
    kicker: "7.A · 語調の転換", title: "語調の転換とアイロニー", sub: "態度が転じるとき、反対のことを言うとき",
    body: `
      <p class="lede">テキストの一部から別の部分へ書き手の語調が変わるとき、それは、主題についての自分の見方に対する書き手の限定・洗練・再考を示しているのかもしれません。</p>
      <p>Douglass は、ボルティモアでの新しい女主人 Sophia Auld を、初めて会ったときのまま描いています（一部の文は省略）。</p>
      ${q(`${M.SHIFT.slice(0, M.HINGE).map(s => s.t).join(' … ')}<br><br>${M.SHIFT.slice(M.HINGE).map(s => s.t).join(' ')}`, DOUG)}
      <p>図は語調を、7つの文の上に引かれた線として描きます。線は温かく進み、蝶番となる “But, alas!” で折れ、下降します。この転換が議論そのものです。奴隷制が彼女を堕落させたのです。同じ顔、声、目が最後の文でもう一度現れ、それぞれが変わっています（“that cheerful eye … that voice … that angelic face”）。読み手は、1人の人物に変化が起こるのを目の当たりにします。</p>
      <p>転換は <i>but</i>, <i>yet</i>, <i>still</i>, <i>however</i> のような語、新しい段落、そして語選びの格式が変わる箇所に注目して探します。</p>
      <p><b>アイロニー（irony）</b>：書き手は、文体上の選択によって、複雑な見方やアイロニカルな見方を示すことがあります。アイロニーは、議論と読み手の期待や価値観との食い違いから生まれることがあります。Swift は、アイルランドの貧しい人々が自分の子どもを食用に売ることを、冷静で公共心のある計画者の声で提案しました。</p>
      ${q("I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.", SWIFT)}
      <p>“Humbly” と “not … the least objection” は、分別ある人の語選びです。提案は怪物的です。丁寧な語調と恐ろしさの落差が攻撃で、その矛先は、すでに貧しい人々を商品として扱っていた社会に向いています。</p>`,
    cam: { target: [ST.shift - 0.8, 2.2, 0], az: -6, el: 14, dist: 58 }, lit: 'hinge', look: {}, scene: 'shift',
    fig: "語調は “But, alas!” で転じる",
  },
  {
    kicker: "7.A · 比較", title: "比較：直喩、隠喩、類比", sub: "聞き手が知っていることを、知らないことへ運ぶ",
    body: `
      <p class="lede">比較は、書き手の主題を聞き手がすでに知っているものの隣に置き、なじみのあるものに対する聞き手の感情が移ってくるようにします。</p>
      <ul>
        <li><b>直喩（simile）</b>は${C[0].how}。“${C[0].text}”（${C[0].who}）。図は地獄から暴政へ板を渡し、運ばれる性質は、Paine が読者に戦争について感じてほしいことです。つまり邪悪なものとの戦いで、長くなるということです。</li>
        <li><b>隠喩（metaphor）</b>は${C[1].how}。“${C[1].text}, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater”（${C[1].who}）。社会は共同体でなくなり、あなたの自由を昼食と引き換えにする会社になります。</li>
        <li><b>類比（analogy）</b>は${C[2].how}。“${C[2].text} …”（${C[2].who}）。図は両方を、じっとしていない小さな部分という同じパターンに分解します。</li>
      </ul>
      <p>このコースは逸話（anecdote）も比較の仲間に挙げています。より大きな事例を表す短い物語です。</p>
      <p>効果的な比較は、書き手の目的を前進させるために、聞き手が共有し理解していなければなりません。1854年の Thoreau の読者は German Confederation（数十の邦からなり、国境が移ろうゆるやかな連合）を知っていましたが、今日の読者の多くは調べなければならず、類比は力を失います。1933年の Roosevelt は、“the money changers have fled from their high seats in the temple of our civilization” と、イエスが両替商を追い出した福音書の話を知っている聞き手に向かって言うことができました。</p>
      <p>比較を分析するには、2つのものを挙げ、移る性質を挙げ、その性質がなぜその聞き手に対して目的にかなうのかを述べます。</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: -8, el: 14, dist: 54 }, lit: 'bridge', look: {}, scene: 'compare',
    fig: "橋を渡るもの",
  },
  {
    kicker: "7.A · 構文", title: "構文（syntax）：長さ、型、順序", sub: "並行、反復、対句（antithesis）、短い文、問い",
    body: `
      <p class="lede"><b>構文（syntax）</b>とは、語を句・節・文へと配列することです。語選びと同じく、語調を運びます。</p>
      <ul>
        <li><b>並行構造（parallel structure）</b>は、同じ重みの考えに同じ文法形を与えます。Kennedy：“we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty”（${JFK}）。図では5つの句が同じ形の5つの行になっています。この型が約束を全面的に聞こえさせ、繰り返される “any” が際限のないものにします。</li>
        <li>連続する文の冒頭での<b>反復</b>（首句反復 anaphora）は圧力を高めます。真珠湾の翌日の Roosevelt：“Last night Japanese forces attacked Hong Kong. Last night Japanese forces attacked Guam. Last night Japanese forces attacked the Philippine Islands.” どの文も新しい攻撃で、反復がそれらを1つの作戦にします。</li>
        <li><b>対句（antithesis）</b>は、対立する考えを並行する形に置きます。Douglass：“What he most dreaded, that I most desired. What he most loved, that I most hated.” <b>交差配列法（chiasmus）</b>は、2度目に順序を逆にします。“ask not what your country can do for you—ask what you can do for your country.” 図は対応する語を交差させます。</li>
        <li><b>文の長さ</b>。長い文のあとの短い文は強く響きます。Roosevelt：“Hostilities exist.”</li>
        <li><b>修辞疑問</b>は読み手に答えさせます。Emerson：“Is it so bad then to be misunderstood?” 彼は、誤解された人々のリストで答えます。Pythagoras, Socrates, Jesus, Luther, Copernicus, Galileo, Newton.</li>
        <li><b>倒置</b>は、予期しない場所に重みを置きます。Roosevelt：“But always will our whole Nation remember the character of the onslaught against us.”</li>
      </ul>
      <p>試験では、技法の名前を挙げるだけで終わってはいけません。その型が何をするかを述べます。対等な重み、積み上げ、対比、強調などです。</p>`,
    cam: { target: [ST.parallel + 0.2, 2.4, 0], az: -6, el: 14, dist: 62 }, lit: 'repeat', look: {}, scene: 'parallel',
    fig: "5つの句、1つの形",
  },
  {
    kicker: "7.B · 独立節と従属節", title: "独立節と従属節", sub: "単独で立てるもの、寄りかからなければならないもの",
    body: `
      <p class="lede">書き手は考えを文で表します。文は節でできており、そのうち少なくとも1つは独立節でなければなりません。</p>
      <p><b>節（clause）</b>は、主語と動詞をもつ語のまとまりです。<b>独立節（independent clause）</b>は、文として単独で立つことができます。<b>従属節（dependent clause）</b>も主語と動詞をもちますが、別の節に寄りかからせる語で始まります。従属接続詞（<i>although</i>, <i>because</i>, <i>when</i>, <i>if</i>, <i>since</i>, <i>whilst</i>）か関係代名詞（<i>who</i>, <i>which</i>, <i>that</i>）です。従属節だけを文として句読点を打つと、<b>断片（fragment）</b>になります。</p>
      ${q(M.CLAUSE.full, DOUG)}
      <p>図では、“I was gladdened” は主語と動詞で、自分の足で立っています。“Whilst I was saddened” にも主語と動詞がありますが、“whilst” が主節につなぎとめており、切り離されると落ちます。文の主旨は独立節にあります。Douglass が失ったものではなく、得たものです。</p>
      <p>文の型は次の4つです。</p>
      <table class="data"><tr><th>型</th><th>節</th></tr><tr><td>単文（simple）</td><td>独立節が1つ</td></tr><tr><td>重文（compound）</td><td>独立節が2つ以上</td></tr><tr><td>複文（complex）</td><td>独立節が1つと、従属節が1つ以上</td></tr><tr><td>重複文（compound-complex）</td><td>独立節が2つ以上と、従属節が1つ以上</td></tr></table>
      <p>このコースは、複雑な節構造を読んで分析することを求めますが、時間制限のあるエッセイで書くことは求めていません。得点になるのは明快な文であり、凝った文は、分析をよくする場合を除いて得点になりません。</p>`,
    cam: { target: [ST.clauses, 1.8, 0], az: -10, el: 14, dist: 46 }, lit: 'dependent', look: {}, scene: 'clauses',
    fig: "1つは立ち、1つは寄りかかる",
  },
  {
    kicker: "7.B · 等位と従属", title: "等位と従属", sub: "対等な考え、条件をともなう主旨",
    body: `
      <p class="lede">従属（subordination）と等位（coordination）は、文中の考え同士の意図した関係を表すために使われます。</p>
      <p><b>等位（coordination）</b>は、等位接続詞（<i>for, and, nor, but, or, yet, so</i>）またはセミコロンで、同格の節をつなぎます。書き手は、考え同士の均衡や対等を示すためによく使います。<b>従属（subordination）</b>は、1つの節を別の節に依存させます。書き手は、不均衡や不対等を示すためによく使います。独立節が主旨を担い、従属節がその条件・原因・時・譲歩を担います。</p>
      <p>図は、Atlas 用に書かれた2つの節を台座に載せ、主旨に赤い帽子をかぶせます。</p>
      <ul>${M.BAL_STATES.map(b => `<li>“${b.text}” 主旨：${b.main}。</li>`).join('')}</ul>
      <p>事実は同じでも、議論は3つです。最初のものは双方に公平です。2つ目は安心させます。3つ目は警告します。どちらの節が主節かが、書き手が何を信じてほしいのかを読み手に伝えます。</p>
      <p>Paine は均衡をとります。“Tyranny, like hell, is not easily conquered; yet we have this consolation with us, that the harder the conflict, the more glorious the triumph.” どちらの半分も勝たず、苦難と慰めが一緒に保たれ、それが彼が兵士に求める気分です。Douglass は従属させます。教師を失ったことは “whilst” の節に置かれ、そこから得た教訓は主節に置かれます。</p>`,
    cam: { target: [ST.balance, 3.0, 0], az: -8, el: 12, dist: 46 }, lit: 'main', look: {}, scene: 'balance',
    fig: "どちらの節が上に立つか",
  },
  {
    kicker: "7.B · 強調のための配置", title: "配置：掉尾文と散列文", sub: "主節の置き場所、そして文が着地する場所",
    body: `
      <p class="lede">文中の節・句・語の配列は考えを強調でき、テキスト中の文の配列も同じです。</p>
      <p>文末は強調位置で、最後に来るものを読み手は持ち帰ります。図は、Atlas 用に書かれた同じ部品を、2つの順序の間で動かします。</p>
      <ul>
        <li><b>掉尾文（periodic sentence）</b>は、主節を最後まで取っておきます。“Through three days of rain, against every forecast, while the town slept, the dam held.” 細部がサスペンスを築き、主節がそれを解き放ちます。</li>
        <li><b>散列文（cumulative sentence, loose sentence）</b>は、主節を先に述べ、そのあとに細部を積み重ねます。“The dam held through three days of rain, against every forecast, while the town slept.”</li>
      </ul>
      <p>Roosevelt の戦争教書は掉尾文の順序を用い、勝利を最後の言葉にしています。</p>
      ${q("No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.", FDR41)}
      <p>Kennedy の就任演説は散列文の順序を用い、1つの世代を一句ずつ描きます。</p>
      ${q("Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage …", JFK)}
      <p>同じ論理は文と文の間でもはたらきます。Emerson は段落を、いちばん短く、いちばん引用されやすい文で終えます。“To be great is to be misunderstood.” 覚えていてほしい考えは、文の終わりと段落の終わりに置きましょう。</p>`,
    cam: { target: [ST.order + 0.4, 1.4, 0], az: -6, el: 18, dist: 62 }, lit: 'mainclause', look: {}, scene: 'order',
    fig: "主節は最後か最初か",
  },
  {
    kicker: "7.C · つなぐ句読点", title: "関係を示す句読点", sub: "セミコロン、コロン、ダッシュ、コンマ",
    body: `
      <p class="lede">書き手は、文中の考え同士の関係を示すために、句読点を戦略的に使います。2つの節の間にある記号は、両者がどう関係するかについての主張です。</p>
      ${jointTable}
      <p>図は、実際の4組の節を、1組に1つずつ記号でつなぎます。</p>
      <ul>${J.map(j => `<li><b>${j.mark}</b>: “${j.a}${j.sign === '—' ? '—' : `${j.sign} `}${j.b} …” (${j.who})</li>`).join('')}</ul>
      <p>Paine のコロンは果たされる約束です。その後ろの節は、安く手に入れたものはなぜ軽く見られるのかを説明します。Roosevelt のダッシュは、重みを後ろの3つの形容詞に投げかけます。セミコロンは、2つの節が対等な相棒だと言い、Paine の “yet” が次に、後半を前半に向かわせます。</p>
      <p>コロンはリストや列挙を導くこともでき、Paine は力を出すためにそれを積み重ねます。</p>
      ${q("I call not upon a few, but upon all: not on this state or that state, but on every state: up and help us; lay your shoulders to the wheel …", PAINE)}
      <p>自分の文章で避けたい誤りは2つです。<b>コンマ連結（comma splice）</b>、つまり2つの独立節をコンマだけでつなぐこと（“The bridge is old, it is safe”）。そして従属節の前のセミコロン（“The bridge is safe; although it is old”）です。前者はセミコロン、ピリオド、またはコンマと接続詞で直し、後者はコンマで直します。</p>`,
    cam: { target: [ST.joints - 0.5, 4.2, 0], az: -6, el: 10, dist: 54 }, lit: 'colon', look: {}, scene: 'joints',
    fig: "節と節の4つの継ぎ目",
  },
  {
    kicker: "7.C · 挿入と強調", title: "かっこ、ダッシュ、その他の記号", sub: "余談、引用符、イタリック体、大文字",
    body: `
      <p class="lede">句読点（コンマ、コロン、セミコロン、ダッシュ、ハイフン、かっこ、引用符、終止符）は、明確にする、整理する、強調する、目的を示す、情報を補う、語調に寄与する、といった形で書き手の目的を前進させます。</p>
      <p><b>挿入要素（parenthetical elements）</b>は、描写する対象の理解に必須ではありませんが、文に割り込んで追加情報を与え、聞き手のニーズに応えたり書き手の目的を前進させたりします。見分け方は、余談を持ち上げて取り除いても文が成り立つことです。図は Atlas 用に書かれた文でそれを行い、そのあと余談を3通りで戻します。</p>
      <ul>${M.PAREN.marks.map(m => `<li><b>${m.name}</b>: ${m.loud}</li>`).join('')}</ul>
      <p>“The new law, passed without a hearing, takes effect today” は知らせます。“The new law—passed without a hearing—takes effect today” は非難します。</p>
      <p>Paine は1つの文でほぼすべての道具を使います。</p>
      ${q("Britain, with an army to enforce her tyranny, has declared that she has a right (not only to TAX) but “to BIND us in ALL CASES WHATSOEVER,” and if being bound in that manner, is not slavery, then is there not such a thing as slavery upon earth.", PAINE)}
      <p>コンマは軍を区切り、かっこは税を区切ります。まるでそれが小さいほうの暴挙であるかのようにです。引用符は、“to bind us in all cases whatsoever” が議会自身の言葉であること（1766年の宣言法）を示し、したがって告発は英国自身の言葉でなされます。大文字はそれを叫びます。</p>
      <p>イタリック体や太字のような一部のデザイン上の特徴は、強調を生みます。Thoreau は2語をイタリック体にして、疑いを穏やかに響かせながら反対の意味にします。ほとんどの人は “have <i>somewhat hastily</i> concluded that it is the chief end of man here to ‘glorify God and enjoy him forever.’” 終止符も語調を運びます。“Simplicity, simplicity, simplicity!”</p>`,
    cam: { target: [ST.paren, 1.8, 0], az: -8, el: 16, dist: 46 }, lit: 'aside', look: {}, scene: 'paren',
    fig: "持ち上げられ、戻される余談",
  },
  {
    kicker: "8.C · 文法と表記上の約束", title: "明快さのための文法と表記上の約束", sub: "修飾語、一致、指示、並行する形",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions of language enable clear communication. An error is a place where the reader has to stop and guess.</p>
      <p><b>Modifiers</b>, whether words, phrases or clauses, qualify, clarify or specify information about the thing with which they are associated. To reduce ambiguity, modifiers should be placed closest to the word, phrase or clause they are meant to modify. The figure shows a sentence written for Atlas:</p>
      <ul>
        <li><b>Dangling</b>: “Rushing to class, my phone fell out of my bag.” The opening phrase attaches to the first noun after it, so the phone was rushing.</li>
        <li><b>Fixed</b>: “Rushing to class, I dropped my phone.” The person who rushed comes right after the phrase.</li>
        <li><b>Misplaced</b>: “The council only approved the park on Tuesday” could mean it did nothing else, or approved nothing else, or did so on no other day. Put <i>only</i> beside what it limits: “approved only the park.”</li>
      </ul>
      <p>The other conventions the exam tests:</p>
      <ul>
        <li><b>Subject–verb agreement</b>, across words in between: “The list of demands <i>was</i> long,” not “were” (the subject is <i>list</i>).</li>
        <li><b>Pronoun reference</b>: “When the mayor met the senator, she agreed” leaves two candidates for <i>she</i>. Name the person.</li>
        <li><b>Parallel form</b>: items in a series take the same grammatical form. “The plan saves money, cuts traffic, and it would be popular” breaks the pattern; “saves money, cuts traffic, and wins votes” keeps it.</li>
        <li><b>Sentence boundaries</b>: no fragments, no comma splices (see the page on punctuation that shows relationships).</li>
      </ul>`,
    cam: { target: [ST.modifier, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "修飾語が名詞を見つける",
  },
  {
    kicker: "8.A · 自分の文体", title: "文体をもって書く", sub: "議論に合った語、比較、文",
    body: `
      <p class="lede">The writing skills turn the reading skills around: strategically use words, comparisons and syntax to convey a specific tone or style in an argument, and write sentences that clearly convey ideas and arguments.</p>
      <p><b>Words.</b> Choose for denotation first, then connotation, then effect on this audience. A student draft, written for Atlas, arguing for a later school start to the school board: “The board’s ridiculous schedule is torturing students.” The connotations are strong and the audience is the board: it will stop listening. “The current schedule costs students sleep they need” makes the same claim in words the board can accept. Precise words also do the arguing: “costs sleep” is a claim you can support; “torturing” is one you cannot.</p>
      <p><b>Comparisons.</b> Use one the audience already shares, and only when it carries a quality your argument needs. Comparing a first-period class to “a meeting at 3 a.m.” works for a board of adults who work days.</p>
      <p><b>Sentences.</b> Put each main idea in an independent clause. Subordinate what is background or concession (“Although later start times cost money to schedule buses, …”). Use coordination when two ideas really are equal. End sentences and paragraphs on the point you want remembered.</p>
      <p><b>In your essays.</b> When you analyze a writer’s style (Question 2, rhetorical analysis), every observation needs three parts: the choice (quoted), its effect, and how that effect serves the writer’s purpose with that audience. “Douglass shifts from warm to bitter diction at ‘But, alas!’ so that his readers watch slavery corrupt a kind woman, and see that it harms the enslaver too.” Naming a device without the purpose earns little.</p>`,
    cam: { target: [ST.precise + 1, 2.6, 0], az: 12, el: 22, dist: 52 }, lit: 'readings', look: {}, scene: 'precise',
    fig: "言い当てる語を選ぶ",
  },
  {
    kicker: "7.A · 読解問題", title: "文体についての読解問題", sub: "“the shift in tone”, “the parallel structure emphasizes”",
    body: `
      <p class="lede">セクション I は ${E.minutes} 分で ${E.mcq} 問、そのうち ${E.reading} 問が読解文についてです。文体の問題は、語、文、型を示して、それが何をするのかを尋ねます。</p>
      <p>よくある設問文は次のとおりです。</p>
      <ul>
        <li>“The writer’s use of the word ‘___’ (line 12) primarily serves to …”</li>
        <li>“The shift in tone in the third paragraph reflects …”</li>
        <li>“The parallel structure of lines 20–23 emphasizes …”</li>
        <li>“In context, lines 30–34 (‘…’) could be used to support which claim about the writer’s tone?”</li>
        <li>“The writer places the dependent clause at the beginning of the sentence most likely to …”</li>
      </ul>
      <p>方法は次のとおりです。</p>
      <ol>
        <li><b>その箇所を見つけ、前後の文を読み直す。</b>語の含意や転換の意味は文脈に左右されます。</li>
        <li>選択肢を見る前に、<b>自分で選択に名前をつける</b>。“warm diction turning dark”, “three parallel clauses”, “a concession first”。</li>
        <li><b>目的に結びつける。</b>正解は、この文章での機能を挙げます。強調する、対比する、譲歩する、非難する、などです。</li>
      </ol>
      <p>誤答のつくられ方は、機能を取り違えた正しい描写、根拠に対して極端すぎる語調の語（本文は <i>disappointed</i> なのに <i>furious</i>）、半分だけ正しいもの（転換の前半だけで後半はない）、文章が決して述べていない主張、です。</p>`,
    cam: { target: [ST.shift - 0.4, 2.2, 0], az: 10, el: 20, dist: 58 }, lit: 'toneline', look: {}, scene: 'shift',
    fig: "態度が転じるところ",
  },
  {
    kicker: "8.A · 作文問題", title: "文体についての作文問題", sub: "“which version best”, “which punctuation”",
    body: `
      <p class="lede">セクション I の残りの ${E.writing} 問は、番号つきの文でできた生徒の下書きを示し、書き手になったつもりで修正することを求めます。</p>
      <p>よくある設問文は次のとおりです。</p>
      <ul>
        <li>“In sentence 4 (reproduced below), which of the following versions of the underlined text best conveys the writer’s concern … ?” 選択肢 (A) は “(as it is now)”。</li>
        <li>“The writer wants to combine sentences 6 and 7. Which version best shows that the second idea is a result of the first?”</li>
        <li>“Which choice most effectively maintains the formal tone of the passage?”</li>
        <li>“The writer wants to emphasize the final example. Which punctuation …?”</li>
      </ul>
      <p>図が各バージョンをその枠に当てはめてみるのに合わせた方法は次のとおりです。</p>
      <ol>
        <li><b>まず設問文の目標を読む。</b>どの問題も、語調、関係、強調、目的のどれかを述べています。重要なテストはそれだけで、4つのバージョンすべてが文法的でもありえます。</li>
        <li><b>各バージョンを目標に照らして試す。</b>言いすぎる（主張を加える）か、言い足りない（関係が失われる）ものは、読みやすくても不合格です。</li>
        <li><b>“(as it is now)” を選択肢に残しておく。</b>それは本物の選択肢で、原文が最良のバージョンであることもあります。</li>
        <li><b>下書きに合わせる。</b>正しいバージョンは、書き手の聞き手、文体の格式、論の筋道に合います。</li>
      </ol>`,
    cam: { target: [ST.slot, 1.2, 1.4], az: -6, el: 30, dist: 44 }, lit: 'versions', look: {}, scene: 'slot',
    fig: "合うバージョン",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cyc = (s, k, n) => M.cycle(s, k, n).k;
export const PLATES = {
  sentence: { text: "Atlas 用に書かれた文：従属節、コンマ、独立節。", facts: s => [['now', M.rowStep(M.U(s, 'row'))]] },
  depclause: { text: "従属節：主語と動詞（“the debate ended”）をもつが、“after” が主節に寄りかからせる。先にも後にも置ける。", facts: () => [['words', M.ROW.dep.join(' ')]] },
  word: { text: "語選び：同じ行為、2つの態度。“Approved” は中立で、“forced through” は非難する。", facts: s => [['now', M.rowU(M.U(s, 'row')).flip > 0.5 ? M.ROW.swap : M.ROW.main[M.ROW.at]]] },
  rowcomma: { text: "導入の従属節の後のコンマは、その節の終わりと主節の始まりを示す。", facts: s => [['shown', M.rowU(M.U(s, 'row')).comma > 0.5 ? "はい：節が先に来る" : "いいえ：節が後に来る"]] },
  scale: { text: "含意の目盛り。否定的から中立、肯定的まで。位置は読み手の判断で、重要なのは順序。", facts: () => M.SCALE.map(w => [w.w, M.feel(w.c)]) },
  denotation: { text: "字義：5つの語すべてが共有する辞書的な意味。", facts: () => [['meaning', M.DENOTE]] },
  cards: { text: "5つの語、1つの字義。それぞれが、描かれる人物に対して異なる態度を運ぶ。", facts: () => [['words', M.SCALE.map(w => w.w).join(', ')]] },
  pointer: { text: "いま量られている語と、その含意の位置。", facts: s => { const w = M.SCALE[cyc(s, 'scale', M.SCALE.length)]; return [['word', w.w], ['connotation', M.feel(w.c)]]; } },
  psentence: { text: "Atlas 用に書かれた、動詞が空いている文。", facts: () => [['frame', `${M.PRECISE.before} ___ ${M.PRECISE.after}`]] },
  verb: { text: "動詞。曖昧なものは読み手に読みを選ばせ、正確なものは読み手の代わりに選ぶ。", facts: s => { const v = M.PRECISE.verbs[cyc(s, 'precise', M.PRECISE.verbs.length)]; return [['verb', v.w], ['readings', `${v.n.length} of ${M.PRECISE.readings.length}`]]; } },
  readings: { text: "読み手がその文の意味と受け取るかもしれないこと。", facts: () => M.PRECISE.readings.map((r, i) => [`${i + 1}`, r]) },
  balance: { text: "語調の天秤：一方に肯定的な含意、他方に否定的な含意。傾きが、読み手の判断による態度。", facts: s => { const n = M.toneN(M.U(s, 'tone')); return [['weighed', `${n} of ${M.TONE_W.length}`], ['net', `${M.toneNet(n)}`]]; } },
  positive: { text: "Roosevelt の第1期就任演説で肯定的な含意をもつ語：truth, boldness, endurance, revival。", facts: () => M.TONE_W.filter(t => t.v > 0).map(t => ['', t.w]) },
  negative: { text: "否定的な含意をもつ語：Roosevelt が退けるために名指しするもの。", facts: () => M.TONE_W.filter(t => t.v < 0).map(t => ['', t.w]) },
  passage: { text: "Douglass の Narrative 第 VI 章の7つの文。各ブロックはその文の長さ（間の一部の文は省略）。", facts: s => { const k = Math.min(M.SHIFT.length - 1, Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length)); return [['reading', `sentence ${k + 1}`], ['', M.SHIFT[k].t]]; } },
  hinge: { text: "“But, alas!”：語調が称賛から悲嘆と非難へ転じる文。", facts: () => [['sentence', `${M.HINGE + 1} of ${M.SHIFT.length}`], ['', M.SHIFT[M.HINGE].t]] },
  toneline: { text: "読み手が聞く語調。線の上は温かく、下は暗い。読み手の判断を描いたもの。", facts: () => [["転換の前", "称賛、温かい"], ['after', "苦々しい、悲嘆"]] },
  cmpbase: { text: "並んだ2つのもの：書き手の主題と、聞き手がすでに知っているもの。", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['subject', c.a], ['familiar', c.b]]; } },
  subject: { text: "主題：書き手が聞き手に違って見てほしいもの。", facts: s => [['now', C[cyc(s, 'compare', C.length)].a]] },
  image: { text: "なじみのあるもの：その性質と、それに対する聞き手の感情が移ってくる。", facts: s => [['now', C[cyc(s, 'compare', C.length)].b]] },
  bridge: { text: "比較そのもの：直喩は like と言い、隠喩は is と言い、類比は関係全体を運ぶ。", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['kind', c.name], ['', `“${c.text}”`], ['source', c.who]]; } },
  parallel: { text: "並行構造：1つの文法形の5つの句、動詞 + “any” + 名詞。", facts: () => M.PAR.map((g, i) => [`${i + 1}`, g.join(' ')]) },
  repeat: { text: "繰り返される語 “any”：約束を際限のないものにする。", facts: () => [['times', `${M.PAR.length}`]] },
  chiasmus: { text: "順序を逆にした対句（交差配列法 chiasmus）：“your country” と “you” が入れ替わる。", facts: () => [['first', M.CHI.a.join(' ')], ['second', M.CHI.b.join(' ')]] },
  ground: { text: "単独で立つこと：文ができなければならないこと。", facts: () => [['needs', "少なくとも1つの独立節"]] },
  independent: { text: "独立節：主語と動詞があり、別の節に寄りかからせるものは何もない。単独で文になれる。", facts: () => [['clause', M.CLAUSE.main.join(' ')]] },
  dependent: { text: "従属節：主語と動詞があるが、“whilst” が主節に依存させる。単独では断片。", facts: s => { const p = M.clauseU(M.U(s, 'clauses')); return [['clause', M.CLAUSE.dep.join(' ')], ['now', p.drop > 0.5 && p.back < 0.5 ? "切り離された：断片" : 'attached']]; } },
  pedestals: { text: "文中で各節がどれだけの重みをもつか。等位では対等、従属では不対等。", facts: s => [['now', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].text]] },
  clausepair: { text: "Atlas 用に書かれた、2つの独立した考え。", facts: () => [['first', M.BAL.a], ['second', M.BAL.b]] },
  main: { text: "主旨：文が最も強く主張する節。従属関係では独立節。", facts: s => [["主旨", M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].main]] },
  conj: { text: "つなぐ語：等位接続詞は節を対等に保ち、従属接続詞は順位をつける。", facts: () => [['coordinating', "for, and, nor, but, or, yet, so"], ['subordinating', "although, because, when, if, since, while"]] },
  orderline: { text: "文の最初の語から最後の語まで。文末は強調位置。", facts: s => [['order', M.orderW(M.U(s, 'order')) < 0.5 ? 'periodic' : 'cumulative']] },
  mainclause: { text: "主節（独立節）。最後なら解放、最初ならその後に続くものの枠組みになる。", facts: () => [['clause', M.ORDER.main]] },
  modifiers: { text: "修飾語：2つの句と1つの従属節が、細部を加える。", facts: () => M.ORDER.mods.map((m, i) => [`${i + 1}`, m]) },
  jbase: { text: "4つの文。それぞれ、異なる記号でつながれた2つの部分から成る。", facts: () => J.map(j => [j.mark, j.who]) },
  ...Object.fromEntries(J.map(j => [j.key, { text: `${j.mark}：${j.job}。`, facts: () => [['before', j.a], ['after', j.b], ['writer', j.who]] }])),
  host: { text: "余談を取り除いた、Atlas 用に書かれた文。それでも完全な文。", facts: () => [['sentence', [...M.PAREN.before, ...M.PAREN.after].join(' ')]] },
  aside: { text: "挿入要素：文に割り込む追加情報。必須ではないが、聞き手のニーズに応え、目的を前進させることができる。", facts: () => [['aside', M.PAREN.aside.join(' ')]] },
  pmarks: { text: "余談を区切る記号。同じ語でも、音量が違う。", facts: s => { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return [['now', m.name], ['effect', m.loud]]; } },
  modifier: { text: "修飾語：冒頭の句は、直後の最初の名詞を描写する。描写される対象をそのすぐ後に置く。", facts: s => [['phrase', M.MOD.mod], ["かかる先", M.modU(M.U(s, 'modifier')).fix < 0.5 ? M.MOD.bad[0] : M.MOD.good[0]]] },
  dangling: { text: "懸垂するバージョン：句が電話に着地する。", facts: () => [['sentence', `Rushing to class, ${M.MOD.bad.join(' ')}.`]] },
  fixed: { text: "修正したバージョン：急いでいる人が句のすぐ後に来る。", facts: () => [['sentence', `Rushing to class, ${M.MOD.good.join(' ')}.`]] },
  slotsentence: { text: "生徒の下書きの1文。下線部が修正のために空いている。", facts: () => [['test', "設問が述べている目標"]] },
  versions: { text: "4つのバージョン。設問が求めることをするのは1つだけで、残りは言いすぎか言い足りない。", facts: s => { const i = [0, 1, 3, 2][M.slotAt(s).k]; return [['trying', `(${'ABCD'[i]})`], ['fits', i === M.SLOT.key ? 'yes' : 'no']]; } },
};
