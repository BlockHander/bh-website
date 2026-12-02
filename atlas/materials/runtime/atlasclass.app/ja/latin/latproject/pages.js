// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, Ovid, Metamorphoses 8); every English translation is
// written for Atlas, literal enough to check word by word, and says so. The project's facts and points are the CED's
// (Course Project, pp. 171-175; scoring guideline for FRQs 4 and 5; Exam Overview, p. 225), through model.js.
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "訳はAtlas用に作成。";
const poem = (a, b, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${M.OV(a, b).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`オウィディウス、<i>変身物語</i> 8.${a}${b > a ? `–${b}` : ''}(The Latin Library)。${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const P = M.PROJECT;

export const PAGES = [
  {
    kicker: "第6章", title: "ラテン語の詩とコースプロジェクト", sub: "初見の詩、オウィディウスのダイダロス、プロジェクト小論文",
    body: `
      <p class="lede">最後の単元は2つの部分からなります。教師が選んで初見で読むラテン詩の続きと、コースプロジェクトです。新しい4つの文章を詳しく学び、試験で書きます。</p>
      <p>選択問題の半分は<b>初見読解</b>です。52問のうち26問が、プリニウス、ウェルギリウスなどの、見たことのない文章についてで、試験のために書かれたものもあります。そのなかの詩は、たいてい6歩格です。だからこの章では、試験が求める方法で詩を読みます。注釈なしで、1行ずつ、語尾と韻律から始めて。</p>
      <p>その詩は、CEDが勧める、教師が選ぶ読解の1つで、オウィディウスの<b>ダイダロスとイカロス</b>の物語(<i>変身物語</i> 8.183–235)です。オウィディウス(紀元前43年–紀元17年)は、ウェルギリウスより一世代若く、彼の<i>変身物語</i>(紀元8年ごろ完成)は、<i>アエネーイス</i>と同じ韻律の、変身をめぐる叙事詩ですが、より軽快で機知に富み、帝国よりも感情に関心を向けています。図は飛行を追います。クレタから北へ、デロスとパロスを後ろに、左にサモス、右にレビントスとカリュムネを見ながら、イカロスが高く昇りすぎて、自分の名を負う海に落ちるまで。</p>
      <p>そのあとは<b>コースプロジェクト</b>(CED単元6)です。毎夏公開される、シラバス外の${P.passages}つの文章(散文${P.prose}つと詩${P.poetry}つ)、授業内の2つのチェックポイント、そして試験の自由記述問題4と5。合わせて${M.PROJECT_PTS}点で、AP得点の${M.PROJECT_WEIGHT}%です。</p>`,
    cam: { target: geoAt(25.8, 37.0, 0), az: 0, el: 62, dist: 44 }, lit: 'flight', look: {}, scene: 'map',
    fig: "クレタからの飛行",
  },
  {
    kicker: '6.1', title: "詩を初見で読む", sub: "まず動詞、次に語尾、そして韻律",
    body: `
      <p class="lede">初見では、詩の行を何度かに分けて読みます。動詞を見つけ、次にすべての語尾を合わせ、語尾が決めきれないことを、韻律に決めさせます。</p>
      ${poem(188, 189, "彼は言い、未知の技へと心を向け、自然を新たにする。彼は羽を順に並べ…")}
      <ol>
        <li><b>動詞</b>(赤):${la('dixit')}、${la('dimittit')}。語尾が主語を教えます。彼、ダイダロスです。</li>
        <li><b>語尾</b>:${la('animum')}は対格で、${la('dimittit')}の目的語です。${la('ignotas')}と${la('artes')}(青)はどちらも複数対格の女性形なので、「未知の技」と組になり、対格をとる${la('in')}は「〜の中へ」の意味です。この組は行の後半を囲み、オウィディウスもウェルギリウスも好んだ型です。</li>
        <li><b>韻律</b>:語尾が2通りに取れるときは、韻律を読みます。語末の-aは、主格では短く、単数奪格では長いので、韻律がどちらかを教えてくれます。</li>
      </ol>
      <p>役に立つほかの習慣:<b>分詞</b>は名詞に属し、しばしば節ひとつを隠しています(${la("motaque pependit in aura")}、「彼は自分が動かした空気の中にぶら下がった」)。<b>-que</b>は、それがつく語を、前にあるものにつなげます。前置詞のない<b>奪格</b>は、たいてい手段、様態、または奪格絶対です。詩は${la('esse')}を落とし、短い形を使います(${la('maduere')} = ${la('maduerunt')})。</p>
      <p><i>試験では:</i>初見の設問は、文脈の中での語の意味、名詞の格と用法、代名詞が何を指すか、句のいちばんよい訳を問います。何かに答える前に、文章全体を一度読みましょう。</p>`,
    cam: { target: [ST.sight, 1.6, 0], az: 0, el: 34, dist: 26 }, lit: 'pair188', look: {}, scene: 'sight',
    fig: "初見で読むオウィディウスの一行",
  },
  {
    kicker: '6.1', title: "ダイダロスが翼を作る", sub: "変身物語 8.183–195",
    body: `
      <p class="lede">クレタ王ミノスに閉じ込められた発明家ダイダロスは、陸と海がふさがれていても、空は開いていると決心します。</p>
      ${poem(183, 187, "一方ダイダロスは、クレタと長い追放を憎み、生まれた地への愛に心を動かされて、海に閉じ込められていた。「陸と波をふさいでも」と彼は言った。「空はせめて開いている。そこを行こう。ミノスはすべてを所有してよい。だが空気は所有していない。」")}
      <p>ひねりのある反復に注目しましょう。${la("possideat … non possidet")}、「所有してよい…所有していない」。そして、${la('aera')}(空気)という語が最後にとっておかれています。それから作業です。</p>
      ${poem(189, 195, "…彼は羽を順に並べる。いちばん小さいものから始め、長いものが短いものに続くようにして、斜面に育ったかのように見えるほどだ。かつて羊飼いの笛が、長さの違う葦から、少しずつ高くなってゆくように。それから真ん中を糸で、下を蝋で束ね、そのように整えて、本物の鳥をまねるように、小さく曲げる。少年イカロスはそばに立っていた…")}
      <p>図は、オウィディウスと同じように翼を作ります。羽(赤)を最小のものから順に並べ、それぞれが前より長く(${la("longam breviore sequenti")}、奪格絶対:「長いものを、短いものが続く」)、真ん中に糸、根元に蝋(青)、そしてゆるやかな曲がり。羊飼いの笛(${la('fistula')})の<b>直喩</b>が形を与えます。高さを増す葦です。</p>
      <p>オウィディウスの<b>語順</b>は注意深く読む価値があります。${la("lino medias et ceris alligat imas")}は、2つの組を並行に置き(糸と真ん中、蝋と下)、動詞をその間に置きます。そして、詩がダイダロスに与える称号に注目しましょう。彼は自然を新たにします(${la("naturamque novat")})。この物語の問いは、そうすべきかどうかです。</p>`,
    cam: { target: [ST.wings + 1, 2, 0], az: 0, el: 12, dist: 22 }, lit: 'feathers', look: {}, scene: 'wings',
    fig: "小さいものから並べた羽",
  },
  {
    kicker: '6.1', title: "オウィディウスの韻律", sub: "同じ6歩格、より軽い手つき",
    body: `
      <p class="lede">Ovid writes the same dactylic hexameter as Vergil, with the same rules. His lines tend to be quicker: more dactyls, fewer elisions.</p>
      <p>The three rows of the figure are lines 187–189:</p>
      ${poem(187, 187, "ミノスはすべてを所有してよい。だが空気は所有していない。")}
      ${scanned('8.187')}
      <p>Two things to note. First, ${la('aera')} here is the Greek accusative of ${la('aer')}, “air,” and it has three syllables, ${la('ā-ĕ-ră')}: the a and e are not a diphthong. (The same letters in ${la('aera')} from ${la('aes')}, “bronzes,” as in <i>Aeneid</i> 6.847, make two: ${la('ae-ra')}.) The meter decides: only three syllables fit. Second, the line has ${M.nDactyls('8.187')} dactyls in its first five feet, so it has ${12 + M.nDactyls('8.187')} syllables.</p>
      ${scanned('8.188')}
      ${scanned('8.189')}
      <p>Line 189 opens with a spondee, ${la('nātū-')}, both vowels long by nature (from ${la('nātūra')}), then ${la("-ramque no-")}: the ${la('-ram')} is long because m and q follow. When you scan, mark these first: diphthongs, vowels before two consonants, and any vowel you know is long (endings like the ablative ${la('-ā')}, ${la('-ō')}, or ${la('-īs')}). Then fill the feet from both ends: the line always ends ¯ ˘ ˘ | ¯ ×.</p>
      <p><i>On the exam:</i> a sight poetry set may include a scansion question: “Which is the correct scansion of the first four feet of line 3?” Count syllables after elision first: 12 plus the number of dactyls.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'ovidMeter', look: {}, scene: 'meter',
    fig: "8.187–189行の韻律",
  },
  {
    kicker: '6.2', title: "中の道", sub: "変身物語 8.200–216",
    body: `
      <p class="lede">翼が完成します。ダイダロスは試し飛びをし、それから息子に、物語全体が懸かる警告を与えます。</p>
      ${poem(203, 208, "彼は息子にも教える。「イカロスよ」と彼は言う。「中の道を走るように、私は警告する。低く行きすぎれば水が羽を重くし、高く行きすぎれば火がそれを焦がすからだ。2つの間を飛べ。そして、ブーテースやヘリケーや、抜かれたオーリーオーンの剣を見ることも、私は命じない。私を案内役にして、道を進め。」")}
      <p>警告の文法:${la("moneo, ne … unda gravet … ignis adurat")}は、接続法の<b>否定の目的</b>(または危惧)の節です。2つの条件、${la("si demissior ibis … si celsior")}は、比較級(「低すぎる」、「高すぎる」)を使っています。命令法は最後に、短く来ます。${la("inter utrumque vola")}、${la("me duce carpe viam")}、奪格絶対${la("me duce")}、「私を導き手として」。</p>
      <p>図では、ダイダロス(青)は淡い中の帯にとどまり、イカロス(赤)はあとに続き、太陽に向かって昇り、落ちます。オウィディウスは、感情をこめて落下に備えます。翼を取りつけるとき、老人の頬は濡れ、手は震え(${la("genae maduere seniles, et patriae tremuere manus")})、彼は息子に${la("non iterum repetenda")}、「二度とは繰り返せない口づけ」をします。そして<b>直喩</b>:彼は、高い巣から雛を空へ導いた鳥のように、先に飛びます。</p>
      <p>釣り人、羊飼い、農夫が見上げ、彼らを神々だと思います(8.217–220)。オウィディウスは、惨事の前に、地上から見た驚きを示します。</p>`,
    cam: { target: [ST.middle, 4.4, 0], az: 0, el: 6, dist: 30 }, lit: 'middle', look: {}, scene: 'middle',
    fig: "海と太陽の間",
  },
  {
    kicker: '6.2', title: "イカロスの墜落", sub: "変身物語 8.220–235",
    body: `
      <p class="lede">島々を過ぎると、少年は大胆な飛行を楽しみはじめ、案内役のもとを離れて昇ります。太陽が蝋を溶かします。</p>
      ${poem(223, 230, "少年が大胆な飛行を喜びはじめ、導き手を離れ、空への憧れに引かれて、さらに高く進路を取ったとき、焼けつく太陽の近さが、香る蝋、羽を留める絆を溶かす。蝋は溶け、彼は裸の腕を振り、櫂がなく、空気をつかめず、父の名を叫ぶその口は、その名を彼から受けた、暗青色の水に飲まれる。")}
      ${poem(231, 235, "だが不幸な父は、もはや父ではなく、言った。「イカロスよ」と彼は言った。「イカロスよ、どこにいる。どの地方でおまえを探せばよいのか。」彼は「イカロス」と言い続けた。波の上に羽が見え、彼は自分の技をのろい、遺体を墓に納め、その土地は、そこに葬られた者の名で呼ばれた。")}
      <p>結びを胸を打つものにしているものを探しましょう。${la("Icare")}の3度の<b>反復</b>で、そのたびに動詞が違います(${la("dixit, dixit, dicebat")})。逆説${la("pater infelix, nec iam pater")}、「もはや父ではない父」。<b>隠喩</b>${la("remigio … carens")}、「櫂を欠いた」、彼の腕は、いまや水かきのない櫂です。そして、両方の結びにある<b>起源譚</b>(名の由来の説明)。イカロスの海(${la("quae nomen traxit ab illo")})と、そこに葬られた少年にちなんで名づけられた土地イカリアです。</p>
      <p>そして皮肉。「自然を新たにした」発明家が、自分の技をのろいます(${la("devovitque suas artes")})。小論文では、これは強い主張になります。オウィディウスは、人間の発明を、驚くべきものであり、同時に危険なものとして示しているのです。</p>`,
    cam: { target: geoAt(26.1, 37.4, 0), az: 0, el: 58, dist: 22 }, lit: 'isles', look: {}, scene: 'map',
    fig: "イカロスの海へ",
  },
  {
    kicker: "プロジェクト", title: "コースプロジェクト", sub: "4つの文章、2つのチェックポイント",
    body: `
      <p class="lede">コースプロジェクトは、2025年のCEDから新しくなりました。毎夏、AP Latinプログラムが、本物のラテン語の文章を${P.passages}つ公開し、学生は1年をかけて学びます。</p>
      <ul>
        <li><b>文章:</b>散文${P.prose}つと詩${P.poetry}つで、それぞれ${P.words[0]}–${P.words[1]}語、さまざまな作家、主題、時代のもの。それぞれに、題、出典、短い導入、ラテン語の本文、必須語彙表にない語の語彙集、短い解説がつきます。AP Digital Portfolioを通じて教師に公開されます。</li>
        <li><b>チェックポイント1</b>(${P.cp1}点):1つの文章についての書かれた要約の下書き。</li>
        <li><b>チェックポイント2</b>(${P.cp2}点):1つの文章を解釈し、本文の根拠で裏づけた成果物または発表。</li>
        <li>教師が、CEDの採点基準で2つのチェックポイントを採点します。合わせてAP得点の${M.WEIGHT.checkpoints}%です。</li>
      </ul>
      <p>試験では、自由記述問題4と5が、それぞれ文章を1つ、散文1つと詩1つ、授業で与えられたままの形で、ただし題、出典、導入、語彙集、解説なしで示します。どの2つが出るかは事前にわからないので、4つすべてに備えましょう。</p>
      <p>文章の準備の仕方:逐語的に訳し、すべての形を確かめる。始め、中、終わりを含む4〜5文の要約を書く。主な考え、視点、文体上の技法を、それぞれのラテン語とともに挙げる。導入が与える文脈を学ぶ。出典となる大きな作品は、ラテン語でも英語でも読んでよいのですが、必須ではなく、試験でもそれは評価されません。</p>
      <p>Atlasは、その年の文章を印刷できません(教室に公開されるものです)。そのため、練習の自由記述問題には、同じ長さと種類のパブリックドメインの文章を使います。</p>`,
    cam: { target: [ST.project, 2, 0], az: 0, el: 14, dist: 30 }, lit: 'passages', look: {}, scene: 'project',
    fig: "散文2つ、詩2つ",
  },
  {
    kicker: "プロジェクト", title: "自由記述問題4と5を書く", sub: "要約と短い小論文",
    body: `
      <p class="lede">Each project FRQ is worth ${M.FRQ_PTS} points, ${M.WEIGHT.frq4}% of the score, with about 30 minutes to write: Part A, a summary, ${P.partA} points; Part B, a short essay, ${P.partB} points.</p>
      <p><b>Part A</b> (blue): “In your own words, summarize the passage in 4 to 5 complete sentences.” The four points are the CED’s rows:</p>
      <ul>${M.PART_A.map(([t, n]) => `<li>${t}:${n}点</li>`).join('')}</ul>
      <p>Start with one sentence that says what the whole passage is about; then cover the beginning, the middle and the end. A summary that skips the last third loses a point however good the rest is.</p>
      <p><b>Part B</b> (red): a short essay that makes a specific interpretation and supports it with Latin. The prompt is unique to the passage but always draws on one of three kinds of interpretation: a main idea or meaning; an intended effect or purpose; or the points of view in the text. The seven points:</p>
      <ul>${M.PART_B.map(([t, n]) => (n > 1 ? `<li>${t}：${n}点</li>` : `<li>${t}:${n}点</li>`)).join('')}</ul>
      <p>Each example needs both a Latin citation (quoted from the passage) and an explanation of how it supports your interpretation: a quotation with no explanation, or an explanation with no Latin, does not earn the full two points. The last two points ask for something about the text’s <b>context</b> (its author, period, genre) or its <b>style</b> (a device, word order, meter), explained in relation to your claim.</p>
      <p>A model of the shape, on Ovid: “Ovid presents Daedalus’s invention as both a triumph and a curse. ${la("naturamque novat")} (189) … ${la("devovitque suas artes")} (234) … The repetition of ${la("Icare")} (231–233) …” Claim, Latin, why it matters; then do it again.</p>`,
    cam: { target: [ST.essay - 1, 1.6, 0], az: 0, el: 22, dist: 30 }, lit: 'partB', look: {}, scene: 'essay',
    fig: "11点",
  },
];

export const PLATES = {
  flight: { text: "クレタからの飛行は、島々の間を北へ。イカロスは、のちにイカリアと呼ばれる島の近くで落ちる(8.220-235)。", facts: () => [['from', "クレタ島"], ['falls', "イカロスの海"]] },
  isles: { text: "オウィディウスが挙げる島々:デロスとパロスは後ろに、サモスは左に、レビントスとカリュムネは右に。", facts: () => M.ISLES.filter(p => p.side).map(p => [p.name, p.side]) },
  line188: { text: "変身物語 8.188を語タイルとして:動詞は赤、一致する組は青。", facts: () => [['translation', M.SIGHT_EN]] },
  pair188: { text: "ignotas … artes:複数対格の女性形、inの目的語。", facts: () => [] },
  feathers: { text: "羽を最小のものから順に並べ、それぞれが前のものより長い(8.189-190)。", facts: () => [['shown', String(M.FEATHERS)]] },
  thread: { text: "糸が、羽を真ん中で束ねる(8.193)。", facts: () => [] },
  wax: { text: "蝋が、羽を根元で束ねる(8.193)。太陽がそれを溶かす(8.226-227)。", facts: () => [] },
  panpipe: { text: "直喩:長さの違う葦でできた羊飼いの笛(8.191-192)。", facts: () => [] },
  ovidMeter: { text: "8.187-189行の韻律:各ブロックが1音節で、長音節は短音節の2倍の幅。", facts: () => M.ROWS.map(k => [k, M.PATTERN[k] + ' + ¯ ×']) },
  beatOvid: { text: "読み手の拍、1音節ずつ。", facts: () => [] },
  sea: { text: "低すぎれば、しぶきが羽を重くする(8.205)。", facts: () => [] },
  sun: { text: "高すぎれば、太陽が羽を焦がす(8.205)。", facts: () => [] },
  middle: { text: "中の道:“medio … limite curras … inter utrumque vola”(8.203-206)。", facts: () => [] },
  daedalus: { text: "ダイダロスは、雛を巣から導く鳥のように、先に飛ぶ(8.213-215)。", facts: () => [] },
  icarus: { text: "イカロスは案内役を離れて昇り、蝋が溶けて落ちる(8.223-230)。", facts: () => [] },
  passages: { text: "4つのプロジェクトの文章:散文2つと詩2つ、それぞれ100-150語で、毎夏公開される。", facts: () => [['prose', String(P.prose)], ['poetry', String(P.poetry)]] },
  checkpoints: { text: "授業内の2つのチェックポイント。教師が採点する。", facts: () => [["チェックポイント1", `${P.cp1} points`], ["チェックポイント2", `${P.cp2} points`], ['weight', `${M.WEIGHT.checkpoints}%`]] },
  partA: { text: "パートA:要約、4点(CEDの観点)。", facts: () => M.PART_A.map(([t, n]) => [t, String(n)]) },
  partB: { text: "パートB:短い小論文、7点(CEDの観点)。", facts: () => M.PART_B.map(([t, n]) => [t, String(n)]) },
};
