// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, rule and quotation comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const q = s => `“${s}”`;
const rule = row => tbl(['', "判断の規則（2026-27）", "「いいえ」なら"], M.RULES[row].steps.map((st, i) => [`${i + 1}`, st.q.replace(/ AND /g, ' <b>AND</b> '), `${st.no}`]).concat([['', "すべての答えが「はい」", `${M.RULES[row].yes}`]]));
const desc = row => tbl(['score', "ルーブリックの記述"], M.DESC[row].map((d, i) => [`${i + 1}`, d]));
const W = M.WEIGHT, F = M.field;

export const PAGES = [
  {
    kicker: "第6章", title: "探究の継続（Sustained Investigation）", sub: "問い、練習、実験、見直し",
    body: `
      <p class="lede">AP 2-D Art and Design のポートフォリオには、筆記試験がありません。得点の${M.SI.share}%は、あなたが選んだ問いに導かれた1年間の制作である、${M.SI.images}枚の画像の <b>Sustained Investigation</b> という1つのセクションから生まれます。</p>
      <p>ルーブリックはこう定義します。持続的探究とは、${q(`時間をかけた、問いに基づく、素材、プロセス、アイデアの徹底した研究`)}です。CEDはそれを${q("一つの導く問いによってまとまった作品")}と呼んでいます。そこには練習、実験、見直しが含まれ、素材、プロセス、アイデアの巧みな統合を示すことが期待されます。</p>
      <p>この図では、壁一面に、ある仮想の生徒の${M.SI.images}枚の画像が、彼女が選んだ順に並びます。赤い糸は彼女の問いで、そのすべてを貫く一つの問いです。それぞれの版画は、赤い円盤の上に半透明の青いシートを重ねたもので、制作した時刻を表しています。画像ごとに層の数と順番が変わるのは、それが彼女の探究していたことだからです。</p>
      <p>この章では、このセクションを最初から最後まで順にたどります。求められること、問いとテーマの違い、可能性の出し方とリサーチのしかた、ルーブリックが言う練習、実験、見直しとは何か、素材、プロセス、アイデアがどう関係するか、ルーブリックの4つの行がそれぞれどう採点されるか、文章と各画像の記入欄、出典の示し方とAIの規則、そして1年の計画です。もう一つの Selected Works は、残りの${M.SW.share}%で、第7章で扱います。</p>`,
    cam: { target: [ST.wall, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'thread', look: { tags: 0 }, scene: 'wall',
    fig: "15枚の画像、一つの問い",
  },
  {
    kicker: '6.1', title: "このセクションが求めること", sub: "15枚の画像：作品、制作過程、ディテール",
    body: `
      <p class="lede">デジタル画像を${M.SI.images}枚提出します。画像は一枚ずつではなく、一つのまとまった証拠として、いっしょに評価されます。</p>
      <p>CEDは、${M.SI.images}枚の画像が次のことを示すよう求めています。</p>
      <ul>${M.NEEDS.map(n => `<li>${n}</li>`).join('')}</ul>
      <p>画像は、<b>完成作品</b>、<b>制作過程の記録</b>（スタディ、テスト、制作中の作品）、<b>ディテール</b>のどれでもかまいません。ディテール画像は、練習、実験、見直しや統合の証拠として、作品の接写を見ることが重要な場合にだけ提出します。制作過程の画像は、あなたの問い、考え、制作についての洞察を与えるものにします。採点ガイドラインは、完成作品と制作過程の記録を同じ基準で評価するよう定めています。</p>
      <p><b>決まった順番はありません</b>。探究が発展していく様子が最もよく伝わるように画像を並べ、文章とどう関係するかも考えましょう。図では、仮想の生徒の${M.SI.images}枚は、作品が${M.KIND_N('work')}枚、制作過程の画像が${M.KIND_N('process')}枚、ディテールが${M.KIND_N('detail')}枚です。タグは、サイズを「該当なし（N/A）」と入力する画像を示しています。</p>
      <p>2次元の形式ならどれでも使えます。グラフィックデザイン、デジタルイメージング、写真、コラージュ、ファブリックデザイン、織り、ファッションデザイン、ファッションイラストレーション、絵画、版画のほか、動画や映画からの静止画や合成画像も可能です。作品は授業中でも自分の時間につくったものでもよく、複数の学年にまたがってもかまいません。このセクションの作品を Selected Works に提出してもよいですが、必ずしもそうする必要はありません。</p>`,
    cam: { target: [ST.wall, 0.6, 0], az: 4, el: 10, dist: 44 }, lit: 'process', look: { tags: 1 }, scene: 'wall',
    fig: "作品、制作過程、ディテール",
  },
  {
    kicker: '6.2', title: "テーマではなく、問い", sub: "ルーブリックの最初の判断規則",
    body: `
      <p class="lede">ルーブリックの行Aは、1つの問いから始まり、多くのポートフォリオはそこで止まってしまいます。文章による証拠は、<i>発見と探索を述べることで</i>問いを明らかにしていますか。</p>
      <p>ルーブリックはこう加えています。${q("テーマやトピックを挙げているだけの問いや文は、問いではない。")} 用語の定義が、その違いをはっきり示しています。</p>
      <ul>
        <li><b>問い</b>：${q(M.TERMS.inquiry)}。</li>
        <li><b>テーマ</b>：${q(M.TERMS.theme)}。</li>
      </ul>
      <p>テーマは、作品が<i>何について</i>のものかを語ります。問いは、つくることで何を<i>見つけ出す</i>かを語ります。どの素材、プロセス、アイデアを試し、何が変わりうるかです。疑問符がついていても問いにはなりません（${q(M.STATEMENTS[2].text)}はテーマを挙げているだけです）。また、問いは疑問文である必要もありません。何を探るかを述べる文でもかまいません。</p>
      <p>図は、6つの仮想の文を門に通します。</p>
      ${tbl(['statement', 'verdict'], M.STATEMENTS.map(s => [s.text, s.inquiry ? "<b>問い</b>" : "テーマまたはトピック"]))}
      <p>基準は、意欲の大きさや長さではありません。短い問いでも、発見と探索を述べていれば通ります。ある主題についての、長くて思いのこもった文章でも、通らないことがあります。</p>`,
    cam: { target: [ST.sort - 1.5, 1.2, 0], az: -4, el: 6, dist: 56 }, lit: 'gate', look: {}, scene: 'sort',
    fig: "問い、それともテーマ？",
  },
  {
    kicker: '6.2', title: "育っていく問い", sub: "問いを立てて磨く（スキル1.B、2.A）",
    body: `
      <p class="lede">問いは、たいていポートフォリオづくりの初めに、自分の経験とアイデアから立て、そのあとずっと発展させていきます。問いは絶えず立てられ、記録され、発展し、評価されます。</p>
      <p>CEDは、問いを見つける方法を挙げています。自分の経験の記録を振り返る。過去と現在の作品、知識、スキル、意図、目標を考える。素材、プロセス、アイデアについて問う。<i>もしも</i>、<i>どのように</i>、<i>なぜ</i>で始まる、答えが決まっていない問いかけを書く。似た問いをまとめる。そして、<b>発見の可能性</b>によって評価し、順位をつける。友だちと、それぞれの問いが1年間の制作を支えられるかについて意見を交換します。</p>
      <p>制作は問いに答え、そして問いを変えます。この図では、仮想の生徒が${M.QUESTS[0].when}に${q(M.QUESTS[0].q)}から始めます。テストの結果、${M.QUESTS[0].found}とわかったので、${M.QUESTS[1].when}には${q(M.QUESTS[1].q)}と問います。講評で${M.QUESTS[1].found}とわかり、${M.QUESTS[2].when}には彼女の問いは${q(M.QUESTS[2].q)}となります。</p>
      <p>どのバージョンも、前よりしぼられ、試しやすくなっていて、変化はどれも作品が明らかにしたことから生まれました。画像と文章で記録された、この道すじこそが、ルーブリックの言う、探究を<b>導く</b>問いです。${q(M.TERMS.guides)}。</p>`,
    cam: { target: [ST.qtree, 0.6, 0], az: -4, el: 6, dist: 62 }, lit: 'questions', look: {}, scene: 'qtree',
    fig: "制作によって見直される問い",
  },
  {
    kicker: '6.3', title: "可能性を生み出す", sub: 'experience, documentation and feedback',
    body: `
      <p class="lede">The first skill is to generate possibilities for investigation. Possibilities start in experience, and survive by being documented.</p>
      <ul>
        <li>An <b>experience</b> is an event or occurrence: interacting with your actual surroundings, imagining abstract and fictional concepts, communication, and research. Reflecting on experiences often sparks questions.</li>
        <li><b>Documentation</b> is recording information. It takes many formats: ${M.DOC_FORMATS.join(', ')}. It becomes a resource you return to, and it can be shared with viewers or become part of the investigation itself.</li>
        <li><b>Feedback</b> is information about how someone responds to a work, informal or structured, spoken, written or nonverbal. Ideally it is constructive.</li>
      </ul>
      <p>The figure fills a sketchbook page with ${M.THUMBS} thumbnails, each a different arrangement of the same few parts. The student ranks ${M.RANKED.length} by their potential for discovery and enlarges one into a study. Quantity first, then judgment: a page of possibilities gives you something to choose between, and the rejected ones are still documentation.</p>
      <p>Thumbnails, photographs of the places you return to, swatches of a material, a list of what-if questions, a recording of a conversation: all of it can become evidence later. Date it and keep it.</p>`,
    cam: { target: [ST.thumbs - 0.2, 0.4, 0], az: -6, el: 8, dist: 44 }, lit: 'ranked', look: {}, scene: 'thumbs',
    fig: "9つの可能性、1つを追求",
  },
  {
    kicker: '6.3', title: "リサーチ、伝統、コンテクスト", sub: "素材、プロセス、アイデアを調べる（スキル1.C–1.E）",
    body: `
      <p class="lede">Investigation includes research: discovering or verifying information. It can confirm your thinking or challenge it.</p>
      <ul>
        <li><b>Indirect and direct research.</b> Research can be indirect, such as examining how a designer’s work shows evidence of inquiry, or direct, such as talking with a physicist about the questions they asked and how they investigated them.</li>
        <li><b>Selecting components</b>. Choosing a material can be spontaneous or strategic. Consider its <b>inherent</b> attributes (observable, physical) and its <b>interpreted</b> ones (determined by context). Selecting one component leads to questions about the others: a material raises questions of process (how can it be used?) and of idea (what concepts and connotations go with it?).</li>
        <li><b>Context</b> is information about when, where, how, why and by whom a work was made and viewed. It affects how the maker and viewers interpret the work.</li>
        <li><b>Traditions.</b> Comparing your materials, processes and ideas with those of artists and designers in other contexts reveals what is distinctive about each. Knowing a tradition lets you decide whether to align with it or challenge it, and documenting its influence demonstrates integrity by acknowledging your references.</li>
        <li><b>Interpretation</b> is understanding based on personal experiences and perspectives. Viewers associate what they see with their own experiences, so asking them what they see is research too.</li>
      </ul>
      <p>In the figure, three kinds of research feed one material, ${M.MATERIAL.name}. Inherent: ${M.MATERIAL.inherent.join(', ')}. Interpreted: ${M.MATERIAL.interpreted.join(', ')}. Choosing it at once raises a question of process and a question of idea.</p>`,
    cam: { target: [ST.select, 0.4, 0], az: -4, el: 6, dist: 60 }, lit: 'material', look: {}, scene: 'select',
    fig: "1つの素材、3つの情報源、2つの問い",
  },
  {
    kicker: '6.4', title: "練習、実験、見直し", sub: "ルーブリックの3つの語の定義",
    body: `
      <p class="lede">行Bは、練習、実験、見直しで採点され、ルーブリックはそれぞれを定義しています。書くときは、その言葉をそのまま使いましょう。</p>
      ${tbl(['term', "ルーブリックの用語", "図中"], [["<b>練習</b>", q(M.TERMS.practice), `1本の線のスタディを${M.PRACTICE_N}回試す。線が安定していく`], ["<b>実験</b>", q(M.TERMS.experimentation), "1つのモチーフ、タイルごとに変えるのは1つの変数"], ["<b>見直し</b>", q(M.TERMS.revision), "手を止めて評価したあとに変えた版画"]])}
      <p>CEDは詳細を加えています。練習は、学びと成長を支えるものであるべきです。実験は<i>もしも…？</i>のような単純な問いから始められ、何か違うことを試すことを含み、結果は意外なものになりえます。見直しは、とっさのもの（制作中の素早い変更）でも、計画的なもの（手を止めて評価したあとの大きな変更）でもよく、作品の<b>現状と望ましい状態</b>を近づけることにもとづくことが多いです。</p>
      <p>この図の実験は、一度に1つの変数だけを変えます：${M.TRIALS.slice(1).map(t => t.v).join(', ')}。一度に1つだけ変えるから、結果が読み取れます。何が違いを生んだのかが言えるのです。</p>
      <p>3つとも、探究と関係しているときにだけ行Bの得点になります。関係のない15の実験は、好奇心を示しますが、持続的探究にはなりません。</p>`,
    cam: { target: [ST.per - 0.5, 0, 0], az: -4, el: 6, dist: 46 }, lit: 'experiment', look: {}, scene: 'per',
    fig: "練習、実験、見直し",
  },
  {
    kicker: '6.4', title: "制作過程の記録", sub: "発展と作者であることの証拠",
    body: `
      <p class="lede">探究のあいだずっと、練習、実験、見直しを画像と言葉で記録します。その記録から、それを最もよく示す画像を選びます。</p>
      <p>ルーブリックの用語：<b>制作過程の記録</b>とは、${q(M.TERMS.processDoc)}</p>
      <ul>
        <li>使ったスタディや試作の素材を含めてもかまいませんが、あなたが作者であること、そしてアイデア、素材、プロセスの発展がはっきりわかるものに限ります。</li>
        <li>制作過程の画像は、練習、実験、見直し、または統合の証拠を示すべきです。つまり、あなたの問い、考え、制作についての洞察です。</li>
        <li>制作過程を記録する画像やディテールを示す画像は、サイズに N/A を入力します。完成作品は、高さ × 幅 × 奥行きをインチで書きます。デジタル作品や仮想の作品は、想定する表示のサイズを書きます。</li>
        <li>採点ガイドラインは注意しています。制作過程の記録だけでは、作者であることは立証されません。採点者は、制作過程の画像と作品の間の視覚的な関係と統合を探します。</li>
      </ul>
      <p>この図は、仮想の1つの作品を追います。${M.STAGES.slice(0, -1).join(', a ')}、次に${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} インチの完成した版画、そして3つの層が重なる場所のディテールです。画像全体では小さすぎて示せない証拠です。</p>
      <p>制作しながら撮影しましょう。CEDは、不鮮明、ピンボケ、コントラスト不足、ゆがみ、明るすぎる・暗すぎる、背景が気を散らす画像は、成功の助けにならないと注意しています。</p>`,
    cam: { target: [ST.doc - 1.8, 0.2, 0], az: -4, el: 6, dist: 58 }, lit: 'stages', look: {}, scene: 'doc',
    fig: "段階、作品、ディテール",
  },
  {
    kicker: '6.5', title: "素材、プロセス、アイデア", sub: "無関係、関係、統合",
    body: `
      <p class="lede">どの作品も3種類の構成要素でできており、行Cはそれらがどう関係するかを問います。</p>
      ${tbl(['component', "ルーブリックの用語"], M.MPI.map(c => [`<b>${c.name}</b>`, `${c.def}`]))}
      <p>用語はこう加えています：${q(M.AI_NOT_MATERIAL)}</p>
      <p>CEDは3つの可能性を示しています。素材、プロセス、アイデアは、作品のなかで視覚的に無関係でばらばらかもしれません。関係している、つながっているかもしれません。あるいは<b>統合</b>されているかもしれず、それは${q(M.TERMS.synthesis)}ことです。この図は、3つの面をそれらの状態に動かします。これが行Cの3つの得点です。</p>
      <p>目立たない構成要素について書きましょう。CEDの例：地面で見つけた紙に、焦げた小枝で木を描いた絵。${q("紙に木炭")}と${q('drawing')}と書くかわりに、素材は${q("拾った紙に焦げた小枝")}、プロセスは${q("採集、焼く、再利用、観察描画")}と書きます。後者のほうが、素材とプロセスがアイデアをどう運んでいるかを示します。</p>
      <p>CEDの、統合に向かう例：デジタル写真で人間が環境に与える悪い影響を探究している生徒が、植物由来の感光性素材ではかない画像をつくる<b>アントタイプ</b>のプロセスに切り替えると、素材とプロセスそのものが、アイデアの言いたいことを語ります。</p>`,
    cam: { target: [ST.mpi, 0.4, 0], az: -6, el: 8, dist: 38 }, lit: 'ideas', look: {}, scene: 'mpi',
    fig: "集まる3つの構成要素",
  },
  {
    kicker: '6.6', title: "行A：問い", sub: "問いの文章と視覚による証拠",
    body: `
      <p class="lede">行Aは、文章プロンプト1への答えを読み、続いて画像を見ます。判断の規則は得点1から順に進み、最初の「いいえ」が得点を決めます。</p>
      ${rule('A')}
      <p>最初の規則には、6.2ページの注意が含まれています。テーマやトピックを挙げているだけの問いや文は、問いではなく、画像がどれほどよくても1点です。規則2は、問いが探索されているところを画像が示しているかを問います。<b>探索</b>とは、${q("問いに導かれた実験と発見の旅")}ことです。規則3は、問いが発展を<b>導いて</b>いるか、つまり、方向づけられた実験、構図の選択、素材の判断、概念の深まりを導き、目に見える変化に結びついているかを問います。</p>
      ${desc('A')}
      <p>この図は、3つの仮想のポートフォリオをこの梯子の上から降ろします。問いが明確で画像がそれを探索していても、作品の変化が早く止まるポートフォリオは、規則3で止まり、得点は2です。</p>`,
    cam: { target: [ST.rowA + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleA', look: {}, scene: 'rowA',
    fig: "行A、判断ごとに",
  },
  {
    kicker: '6.6', title: "行B：練習、実験、見直し", sub: "視覚による証拠と、それを述べる文章",
    body: `
      <p class="lede">行Bは、文章プロンプト2への答えを画像とあわせて読みます。両方の証拠が必要で、最高得点では、それぞれが特定のはたらきをする必要があります。</p>
      ${rule('B')}
      ${desc('B')}
      <p>段階の上がり方に注目してください。2点では、練習、実験、見直しの視覚的な証拠と文章による証拠が、探究と<i>関係して</i>いなければなりません。3点では、画像が<i>発展を示し</i>（${q(M.TERMS.development)}）、文章が探究がどう発展したかを<i>述べて</i>いなければなりません。手順を並べる文（「版画を1枚つくって、もう1枚つくった」）は関係しているだけで、各テストが何を示し、次の作品がそれによってどう変わったかを書く文が、発展を述べています。</p>
      <p>発展を見えるようにするのは、よい制作過程の画像です。作品の隣に置いた、それを変えたテスト、または、前と後の比較です。</p>`,
    cam: { target: [ST.rowB + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleB', look: {}, scene: 'rowB',
    fig: "行B、判断ごとに",
  },
  {
    kicker: '6.6', title: "行CとD：統合と2次元のスキル", sub: "画像だけで採点",
    body: `
      <p class="lede">行CとDは、視覚による証拠から判断します。行Cでは文章による証拠は採点されませんが、答えを読むことで、視覚的な関係の証拠の手がかりになる場合があります。</p>
      <p><b>行C：素材、プロセス、アイデア。</b></p>
      ${rule('C')}
      <p><b>行D：2次元のスキル。</b>水準は次のように定義されます。初歩的とは${M.LEVELS.rudimentary}、中程度は${M.LEVELS.moderate}、よいは${M.LEVELS.good}、高度は${M.LEVELS.advanced}ことです。</p>
      ${rule('D')}
      <p>行Dで計画しておくべきは3つ目の規則です。3点には、1つの目玉作品ではなく、<b>すべての作品を通した、よい水準から高度な水準までのスキルの幅</b>が必要です。弱い作品のなかに高度な作品が1つあるだけでは、2点で止まります。</p>
      <p>2次元のスキルとは、要素（${M.ELEMENTS.join(', ')}）と原理（${M.PRINCIPLES.join(', ')}）です。採点ガイドラインはこう加えています。${q("自動生成された画像は、スキルの証拠ではない。")} 評価の基準は、すべてのメディアに等しく適用されます。</p>`,
    cam: { target: [ST.rowCD - 0.5, 0.6, 0], az: -4, el: 6, dist: 56 }, lit: 'ruleD', look: {}, scene: 'rowCD',
    fig: "行CとD",
  },
  {
    kicker: '6.6', title: "行はどう合算されるか", sub: "独立した行、重みづけ、証拠の優勢",
    body: `
      <p class="lede">${M.SI.images}枚の画像は、4つの基準に照らしてまとめて評価され、それぞれが1から3で別々に採点されます。</p>
      <p>採点の一般的な注意：ルーブリックの基準、判断の規則、<b>証拠の優勢</b>を使って、各行を独立に採点する。得点1から始める。行によって得点が異なってもよい。用語は、優勢を${q(M.TERMS.preponderance)}と定義しています。この図の仮想の行では、${M.PREP.of}枚のうち${M.PREP.k}枚が基準を示しており、半分より多い状態です。1枚のすばらしい画像が行を支えることはなく、1枚の弱い画像が行を沈めることもありません。</p>
      <p>セクションの得点は、4つの行の相対的な重みから計算されます。</p>
      ${tbl(['row', 'criterion', 'weight'], [['A', "問い", `${W.A}%`], ['B', "練習、実験、見直し", `${W.B}%`], ['C', "素材、プロセス、アイデア（統合）", `${W.C}%`], ['D', "2次元のスキル", `${W.D}%`]])}
      <p>行BとCを合わせると、セクションの${W.B + W.C}%になります。この図は、パターンの異なる3つの仮想のポートフォリオを順に見せます。行は本当に独立しているので、問いは1点、統合は3点ということも起こります。</p>
      <p>各セクションは、少なくとも${M.READERS}人の採点者が読みます。セクションの得点がどう合わさって1から5のAPスコアになるかは、第7章で扱います。</p>`,
    cam: { target: [ST.weights - 0.8, 0.6, 0], az: -6, el: 8, dist: 46 }, lit: 'weights', look: {}, scene: 'weights',
    fig: "4つの行、重みづけ",
  },
  {
    kicker: '6.7', title: "文章と記入欄", sub: "850文字のプロンプトが2つ、画像ごとに5つの欄",
    body: `
      <p class="lede">2つのプロンプトに答えます。それぞれスペースを含めて最大${M.SI.prompt}文字です。綴り、文法、句読点は評価されませんが、関連性は評価されます。</p>
      <p><b>プロンプト1</b>（行Aで採点）：${q(M.PROMPTS[0])}</p>
      <p><b>プロンプト2</b>（行Bで採点）：${q(M.PROMPTS[1])}</p>
      <p>最も成功する答えは、画像とはっきり関係し、プロンプトに直接かつ十分に応え、練習、実験、見直しを通した、問いに基づく持続的探究の証拠を示しています。</p>
      <p>各画像について、次のことも示します。</p>
      ${tbl(['field', 'maximum'], M.FIELDS.map(f => [f.name, f.max ? `スペースを含めて${f.max}文字` : "制作過程の画像やディテール画像は N/A"]))}
      <p>プロセスは、ここでは${F('proc').max}文字で、Selected Works の${M.SW_PROC}文字と比べて余裕があります。各画像の背景にあるテストと変更を挙げる余地です。</p>
      <p>プロンプト1への仮想の答え、${M.SAMPLE1_LEN}文字：${q(M.SAMPLE1)} 概念（アイデア）で試したプロセスを挙げ、何を発見したかを述べ、リサーチとAIチャットが画像ではなく問いをどう形づくったかを書いています。</p>`,
    cam: { target: [ST.write - 4.5, 0.8, 0], az: -4, el: 6, dist: 48 }, lit: 'prompts', look: {}, scene: 'write',
    fig: "2つのプロンプトと5つの欄",
  },
  {
    kicker: '6.8', title: "誠実さ、出典、AI", sub: "アーティスティック・インテグリティ同意書と2026-27年のAIの規則",
    body: `
      <p class="lede">提出するすべての作品は、あなた自身のオリジナルの創作でなければなりません。提出するとき、あなたはこう証明します：${q(M.AFFIRM)}</p>
      <p><b>既存の作品。</b>既存の写真、画像、あらゆる種類の作品を使った提出物は、次のどちらも満たさなければなりません。</p>
      <ul>${M.PREEXISTING.map(p => `<li>${p}</li>`).join('')}</ul>
      <p>出典は、画像の出典表記の欄に書きます。<b>自動生成された画像</b>とは、${q(M.TERMS.automated)} これは既存の元素材として扱われ、出典を示して変化させる必要があり、最終作品の主要な視覚的要素にしてはいけません。</p>
      <p><b>AI</b>について、2026-27年の採点ガイドラインは次のように定めています。</p>
      ${tbl(['allowed', "認められない"], [[M.AI_ALLOWED[0], M.AI_NOT[0]], [M.AI_ALLOWED[1], M.AI_NOT[1]]])}
      <p>生成AIによる画像が提出する最終作品に含まれる場合、採点者はそれを証拠として評価せず、生徒自身が作った部分だけを採点します。既存の作品の出典を示さないこと、最終作品に生成AIを使うこと、他人の作品を自分のものとして出すことは、College Board による得点の取り消しにつながることがあります。同じ作品を、複数の AP Art and Design ポートフォリオに提出してはいけません。</p>`,
    cam: { target: [ST.ai, 1.2, 0], az: -4, el: 6, dist: 62 }, lit: 'genAI', look: {}, scene: 'ai',
    fig: "AIが認められる場面",
  },
  {
    kicker: '6.9', title: "1年の計画", sub: "最初の可能性から5月の締め切りまで",
    body: `
      <p class="lede">AP Digital Portfolio は${M.OPENS}に開きます。締め切りは${M.DEADLINE}です。その間に1年分の制作があり、テストや見直しを数えると、${M.SI.images}枚の画像は思うより少ない数です。</p>
      <p>この図は、1つの仮想の計画を月ごとに示します。</p>
      ${tbl(['month', 'images', 'focus'], M.PLAN.map((p, i) => [p.m, `${M.PLAN_CUM[i]}`, p.task]))}
      <p>すべての行に役立つ習慣：</p>
      <ul>
        <li><b>問いを早く書き、見直し続ける。</b>各バージョンに日付を入れ、何が変化のきっかけになったかを書き留めます。その記録が、プロンプト1の大部分になります。</li>
        <li><b>すべての段階を撮影する。</b>明るく、ピントを合わせて撮っておけば、あとで制作過程の画像を選べて、「撮っておけばよかった」と思わずにすみます。</li>
        <li><b>実験では一度に1つだけ変える。</b>各テストが何を示したかを書き留めます。その記録が、プロンプト2の大部分になります。</li>
        <li><b>ルーブリックを制作しながら使う。</b>CEDは、1年を通して、クラスメートや先生との講評で形成的に使うことを勧めています。</li>
        <li><b>最後の1か月は、選択と並べ方に使う。</b>発展を最もよく示す${M.SI.images}枚の画像を選び、それを語る順番に並べ、制限内で文章を書きます。</li>
      </ul>`,
    cam: { target: [ST.year + 0.6, 1.0, 0], az: -4, el: 6, dist: 70 }, lit: 'images', look: {}, scene: 'year',
    fig: "1年、月ごと",
  },
];

const wallU = s => M.U(s, 'wall');
const ruleFacts = row => s => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k]; return [['portfolio', x.who], ['answers', x.ans.map(a => a ? 'yes' : 'no').slice(0, M.stopAt(x.ans) + 1).join(', ')], ['score', `${M.score(row, x.ans)}`]]; };
const ruleText = row => `行${row}、${M.RULES[row].name}：${M.RULES[row].steps.length}個の判断、得点1から順に読む。`;
export const PLATES = {
  thread: { text: "問い：セクション全体を、画像から画像へと貫く、一つの導く問い。", facts: s => [["表示している画像", `${M.wallShown(wallU(s))} of ${M.SI.images}`], ['section', `得点の${M.SI.share}%`]] },
  works: { text: "完成作品：各版画は、その時間の赤い円盤の上に半透明のシートを重ねている（仮想の例）。", facts: () => [['works', `${M.KIND_N('work')}`], ['size', "高さ × 幅 × 奥行き、インチ"]] },
  process: { text: "制作過程の画像：スタディとテスト。完成作品と同じ基準で評価される。", facts: () => [["制作過程の画像", `${M.KIND_N('process')}`], ['size', 'N/A']] },
  detail: { text: "ディテール：接写。画像全体では示せない証拠があるときだけ提出する。", facts: () => [['details', `${M.KIND_N('detail')}`], ['size', 'N/A']] },
  belt: { text: "生徒がプロンプト1に書くかもしれない仮想の文を、1つずつ。", facts: s => { const c = M.cycle(s, 'sort', M.STATEMENTS.length); return [['statement', `${c.k + 1} of ${M.STATEMENTS.length}`]]; } },
  gate: { text: "行Aの最初の判断：文章による証拠は、発見と探索を述べて問いを明らかにしているか。", facts: () => [["問いではない", "テーマやトピックを挙げているだけの問いや文"]] },
  inquiryTray: { text: "何を探索し発見するかを述べている文。", facts: () => [['count', `${M.STATEMENTS.filter(s => s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  themeTray: { text: "主題を挙げているだけの文：テーマまたはトピック。行Aは1点。", facts: () => [['count', `${M.STATEMENTS.filter(s => !s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  statement: { text: "判断される文。", facts: s => { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return [['verdict', st.inquiry ? 'inquiry' : "テーマまたはトピック"], ['why', st.why]]; } },
  questions: { text: "1つの仮想の問いの3つのバージョン。それぞれ、制作で見つかったことで磨かれている。", facts: () => M.QUESTS.map(x => [x.when, x.q]) },
  making: { text: "バージョンの間の制作：問いに答え、問いを変える練習と実験。", facts: () => M.QUESTS.slice(0, -1).map(x => [x.when, `found: ${x.found}`]) },
  book: { text: "スケッチブック：経験の記録が、アーティストの資料になる。", facts: () => [['formats', M.DOC_FORMATS.slice(0, 4).join(', ') + ' …']] },
  thumbs: { text: "サムネイル：素早い可能性。それぞれ同じ要素の別の配置。", facts: () => [['thumbnails', `${M.THUMBS}`]] },
  ranked: { text: 'The possibilities ranked by their potential for discovery.', facts: () => [['ranked', `${M.RANKED.length} of ${M.THUMBS}`]] },
  pursued: { text: "追求する1つ：拡大してスタディにしたもの。", facts: () => [['pursued', '1']] },
  material: { text: `選ばれた1つの素材、${M.MATERIAL.name}。`, facts: () => [['inherent', M.MATERIAL.inherent.join(', ')], ['interpreted', M.MATERIAL.interpreted.join(', ')]] },
  research: { text: "リサーチ：情報の発見や確認。間接的（作品を調べる）または直接的（人と話す）。", facts: () => M.SOURCES.map(x => [x.name.toLowerCase(), x.text]) },
  asks: { text: 'Selecting one component leads to questions about the others.', facts: () => M.ASKS.map(a => [a.to.toLowerCase(), a.q]) },
  practice: { text: `練習：「${M.TERMS.practice}」。`, facts: () => [['tries', `${M.PRACTICE_N}`], ['shows', "線が安定していく"]] },
  experiment: { text: `実験：「${M.TERMS.experimentation}」。`, facts: () => M.TRIALS.slice(1).map((t, i) => [`test ${i + 1}`, t.v]) },
  revision: { text: `見直し：「${M.TERMS.revision}」。`, facts: () => [["基づくもの", "作品の現状と望ましい状態"]] },
  stages: { text: "制作過程の記録：作者であることを示すために使う、発展の証拠。", facts: () => M.STAGES.slice(0, -1).map(x => [x, "サイズは N/A"]) },
  final: { text: "その段階がたどり着いた完成作品（仮想の例）。", facts: () => [['size', `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`]] },
  detailD: { text: "ディテール画像：3つの層が重なる場所の接写。", facts: () => [['size', 'N/A']] },
  materials: { text: `素材：${M.MPI[0].def}。`, facts: () => [["素材ではないもの", "AIツール（採点上）"]] },
  processes: { text: `プロセス：${M.MPI[1].def}。`, facts: () => [["欄の上限", `画像ごとに${F('proc').max}文字`]] },
  ideas: { text: `アイデア：${M.MPI[2].def}。`, facts: s => [['now', M.MPI_STATES[M.mpiAt(M.U(s, 'mpi')).k]]] },
  unified: { text: "統合：3つが一つのまとまった結果に統合されたもの。", facts: () => [["行C", '3']] },
  ...Object.fromEntries(M.ROWS.flatMap(r => [
    [`rule${r}`, { text: ruleText(r), facts: () => M.RULES[r].steps.map((st, i) => [`${i + 1}. if no`, `${st.no}`]).concat([["すべて「はい」", `${M.RULES[r].yes}`]]) }],
    [`score${r}`, { text: "得点1から3。最初の「いいえ」が、その横の得点になる。", facts: ruleFacts(r) }],
    [`token${r}`, { text: "規則を降りていく仮想のポートフォリオ。", facts: ruleFacts(r) }],
  ])),
  weights: { text: "4つの行のセクション内の重み。", facts: () => M.ROWS.map(r => [`row ${r}`, `${W[r]}%`]) },
  rowScores: { text: "各行はそれぞれの基準で1から3に採点される。行によって得点が異なってもよい。", facts: s => { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return [[p.name, M.ROWS.map(r => `${r} ${p.s[r]}`).join(' · ')]]; } },
  prep: { text: "優勢：証拠の半分より多く。", facts: () => [["示している", `${M.PREP.k} of ${M.PREP.of}`]] },
  prompts: { text: `2つのプロンプト、それぞれスペースを含めて最大${M.SI.prompt}文字。`, facts: () => [["プロンプト1", "行A"], ["プロンプト2", "行B"], ['sample', `${M.SAMPLE1_LEN} characters`]] },
  fields: { text: "15枚の画像それぞれについて示すこと。", facts: () => M.FIELDS.map(f => [f.name.toLowerCase(), f.max ? `${f.max}` : "制作過程・ディテールは N/A"]) },
  phases: { text: "リサーチから提出する最終作品までの、アートの制作過程。", facts: () => [['stages', M.PHASES.join(', ')]] },
  genAI: { text: "生成AI：初期の段階では可、提出する最終作品では禁止。", facts: () => [['allowed', M.PHASES.filter((_, i) => M.genAllowed(i)).join(', ')], ['prohibited', M.PHASES.at(-1)]] },
  editAI: { text: "生成を伴わないAIは、すべての段階で、生徒自身が作った画像の編集に使ってよい。", facts: () => [['allowed', "すべての段階"]] },
  source: { text: "既存の画像：十分なクレジットを示し、生徒自身の練習、実験、見直しによって、見てわかるように変化させる。", facts: () => [['field', `画像の出典表記、${F('cite').max}文字`]] },
  months: { text: "学年暦、8月から5月まで。", facts: () => [['opens', M.OPENS], ['deadline', M.DEADLINE]] },
  images: { text: "月ごとにつくる画像（仮想の計画）。", facts: s => { const k = M.yearMonth(M.U(s, 'year')); return [['month', M.PLAN[k].m], ['images', `${M.PLAN_CUM[k]} of ${M.SI.images}`]]; } },
  deadline: { text: "2027年の提出締め切り。", facts: () => [['deadline', M.DEADLINE]] },
};
