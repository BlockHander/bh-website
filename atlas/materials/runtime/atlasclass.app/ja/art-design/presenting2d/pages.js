// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; quotations are the College Board's words (AP Art and Design Course
// and Exam Description, Fall 2026, and the 2026 Scoring Guidelines).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a quotation from the College Board, set off, with where it is from
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const lim = k => M.limit(k), F = M.SW_FIELDS, SIR = k => M.SI_ROWS.find(r => r.key === k);
const n = M.SW.works;

export const PAGES = [
  {
    kicker: "第7章", title: "選抜作品（Selected Works）と発表", sub: "統合、講評、文章、そして得点",
    body: `
      <p class="lede">The AP 2-D Art and Design exam has no test day and no written exam. It is a portfolio: images of your work, and the words you write about them. This chapter is about the part that rests on ${n} works, and about presenting work so that readers can see what you did.</p>
      <p>The figure shows the Selected Works section as a reader meets it: ${n} works, each with its <b>written evidence</b> underneath. The two are read together. The writing is not an essay; it is a few short fields per work, each with a character limit, and it is scored.</p>
      <p>This is Big Idea 3 of the course framework, Present Art and Design:</p>
      ${q("アーティストやデザイナーは、作品をどう提示するかを選びます。その選択は、見る人の解釈に影響します。", "CED、ビッグアイデア3")}
      <p>The chapter follows that idea through the exam: what Selected Works asks for (${M.SW.weight}% of the score); <b>synthesis</b> of materials, processes and ideas, and how to describe it; the rubric and its decision rules, exactly; writing the fields for each work; citing sources; critique, context and presenting work to viewers; photographing 2-D work; how the two sections become one AP score; and choosing which ${n} works to send. The Sustained Investigation and its rubric are Chapter 6.</p>
      <p>The portfolio is submitted through the AP Digital Portfolio. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 1.6, 0], az: -6, el: 8, dist: 56 }, lit: 'works', look: {}, scene: 'wall',
    fig: "5つの作品とその文章",
  },
  {
    kicker: '7.1', title: "Selected Works が求めること", sub: "5つの作品：関連している、関連していない、または両方",
    body: `
      <p class="lede">Selected Works is your strongest finished work: ${n} digital images of ${n} works that each, in the CED’s words, “demonstrate synthesis of materials, processes, and ideas using 2-D art and design skills.”</p>
      <ul>
        <li><b>Any mix.</b> “The submission can be a group of related works, unrelated works, or a combination of related and unrelated works.” In the figure the first three are related (one red circle, worked three ways) and the last two are unrelated: a combination.</li>
        <li><b>Overlap is allowed.</b> These works “may also be submitted in the Sustained Investigation section, but they don’t have to be.”</li>
        <li><b>No preferred style.</b> “There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.” For 2-D: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities; still images from videos or film and composite images are accepted.</li>
        <li><b>2-D skills.</b> Each work should show the 2-D elements and principles at work (Chapters 1–5). Work in another form can go in, but the CED notes it is more likely to succeed if it shows synthesis “using skills related to the designated portfolio type”: here, 2-D skills.</li>
      </ul>
      <p>The ${n} works are scored <b>collectively and holistically</b> on three criteria:</p>
      ${tbl(["採点の基準"], [["2次元のスキルを示す作品をつくる"], ["素材、プロセス、アイデアの統合を示す作品をつくる"], ["使った素材、プロセス、アイデアを文章で明らかにする"]])}
      <p>The CED names what the most successful submissions show: advanced 2-D skills, synthesis of materials, processes, and ideas, and “visual evidence of the written idea in all five works of art.”</p>`,
    cam: { target: [ST.wall, 2.4, 0], az: 4, el: 6, dist: 52 }, lit: 'motif', look: { rel: 1 }, scene: 'wall',
    fig: "関連している、関連していない、または両方",
  },
  {
    kicker: '7.2', title: "統合", sub: "無関係、関係、統合",
    body: `
      <p class="lede">Synthesis is the word the whole section turns on. The rubric defines it in four words: “coalescence/integration of materials, processes, and ideas.”</p>
      <p>The CED describes three conditions a work can be in, and the figure moves through them:</p>
      <ul>
        <li><b>Unrelated</b>: the materials, processes and ideas are “visually unrelated or disconnected within a work.” The circles stand apart.</li>
        <li><b>Related</b>: they are “related or connected.” Lines join the circles, but each is still its own thing.</li>
        <li><b>Synthesized</b>: they coalesce. The circles overlap until no one of them can be taken out without changing the others: the material carries the idea, and the process is part of the meaning.</li>
      </ul>
      <p>The test the CED gives is “the effect of combined components being greater than the effect of individual ones.” Its own example: a student photographing human damage to the environment switches to an <b>anthotype</b>, “making ephemeral images with plant-based photosensitive materials.” The image fades as the plant pigment does, so the material (plants), the process (a slow, fragile print) and the idea (a damaged environment) all say the same thing.</p>
      <p>Making for synthesis, from the CED’s list: choose materials, processes and ideas by considering their individual and combined characteristics; make “deliberate, clear, visual connections” among them; practice, experiment and revise the combinations; and ask for feedback about whether the relationships are clear.</p>`,
    cam: { target: [ST.synth, 3.6, 0], az: -4, el: 6, dist: 48 }, lit: 'whole', look: {}, scene: 'synth',
    fig: "3つの構成要素、1つの作品",
  },
  {
    kicker: '7.2', title: "素材、プロセス、アイデア", sub: "それぞれの語の意味と、統合の述べ方",
    body: `
      <p class="lede">The rubric uses the three words in exact senses, and the written fields ask for each one separately.</p>
      ${tbl(['term', "ルーブリックの定義", "例"], [["素材", `“${M.MPI[0].def}”`, "ガッシュ、拾った段ボール、サイアノタイプ用紙、糸、スマートフォンのカメラのセンサー"], ["プロセス", `“${M.MPI[1].def}”`, "切る、重ねる、マスキングする、刷る、縫う、スキャンする。そして概念的なもの：集める、並べる、翻訳する、消す"], ["アイデア", `“${M.MPI[2].def}”`, "共有される儀式としての待つこと。すり減っていくものとしての記憶。一種の肖像としての地図"]])}
      <p>Note that processes include <i>conceptual</i> activities. Choosing to collect a material from a place, or to repeat an image until it breaks down, is a process, and it can be named in the processes field.</p>
      <p><b>Describing synthesis</b> is a skill in its own right. The CED’s steps:</p>
      <ul>
        <li>observe carefully, and identify the components one by one: point them out, list them;</li>
        <li>compare one component with another: similarities and differences;</li>
        <li>describe the relationships among all three kinds, “giving examples of visual evidence of their connections”;</li>
        <li>consider how the connections could be strengthened to show synthesis.</li>
      </ul>
      <p>A hypothetical example: “The figures are cut from bus-route maps (material), so the routes run through their bodies (process), tying strangers into one city (idea).” One sentence names all three and points at what a reader can see.</p>`,
    cam: { target: [ST.synth, 3.4, 0], az: 8, el: 10, dist: 52 }, lit: 'idea', look: {}, scene: 'synth',
    fig: "素材、プロセス、アイデア",
  },
  {
    kicker: '7.3', title: "Selected Works のルーブリック", sub: "3つの基準にわたる、1から5の1つの得点",
    body: `
      <p class="lede">Selected Works には、1から5の総合的な得点が1つつきます。3つの基準がいっしょに読まれます。A：文章による証拠、B：2次元のスキル、C：素材、プロセス、アイデアです。</p>
      ${tbl(['', "A. 文章による証拠", "B. 2次元のスキルの視覚的な証拠", "C. 素材、プロセス、アイデアの間の視覚的な関係"], M.LEVELS.slice().reverse().map(l => [`<b>${l}</b>`, M.RUB_A[l], M.RUB_B[l], M.RUB_C[l]]))}
      <p>列を読んでみましょう。<b>A</b>は、2と3の間で一度だけ変わります。“may identify” が “identifies” になります。<b>B</b>は一段階ずつ上がります。ほとんど、またはまったくない、初歩的、中程度、よい、高度。<b>C</b>は、1と2では “little to no evidence”、次に明らかだが不明確、明らか、そして5だけが “evident and demonstrate synthesis” です。</p>
      <p>採点の一般的な注意：</p>
      ${q("ルーブリックを適用するときは、証拠の優勢にもとづいて得点を与える。答えが、すべての基準を満たしていなくてもよい。文章による証拠が作品とまったく関係がない場合、得られる最高得点は2である。", "2026年採点ガイドライン、Selected Works")}
      <p><b>優勢</b>は、ルーブリックの用語で “more than half” と定義されています。${n}つの作品はひとまとまりで採点されるので、得点は証拠の大半がある場所であり、最高の作品でも最低の作品でもありません。図では、仮想のポートフォリオの証拠がある場所のタイルが薄い赤になり、下のマーカーが得られる得点を示します。</p>`,
    cam: { target: [ST.rubric - 0.6, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "3つの基準、5つの水準",
  },
  {
    kicker: '7.3', title: "判断の規則", sub: "文章による証拠の門、スキルの水準、統合",
    body: `
      <p class="lede">ルーブリックの判断の規則は、読み方を3つの手順で示しています。</p>
      <p><b>A. 文章による証拠を確認する。</b></p>
      ${q("文章による証拠が素材、プロセス、アイデアを明らかにしていない場合、そのポートフォリオは得点1と2の対象にしかならない。文章による証拠が素材、プロセス、アイデアを明らかにしている場合、そのポートフォリオは5つのすべての得点の対象になる。", "判断の規則 A")}
      <p>これは門で、図の青い壁です。作品がどれほど強くても、3つすべてを明らかにしていない文章は、得点を2に抑えます。“completely unrelated to the works” な文章も、同じく2に抑えられます。</p>
      <p><b>B. 2次元のスキルを確認</b>して、その到達水準を見つける。</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['skills', ...M.LEVELS.map(l => M.SKILL_LVL[l])]])}
      <p><b>C. 文章による証拠を読み、そのあと素材、プロセス、アイデアの間の視覚的な関係を評価する。</b></p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['relationships', ...M.LEVELS.map(l => M.MPI_LVL[l])]])}
      <p>この図は、${M.CASES.length}つの仮想のポートフォリオを動かします。同じよい作品（水準4）をもつ2つは、${M.swScore('identifies', 4)}点と${M.swScore('missing', 4)}点になります。後者は、アイデアの欄をタイトルのままにしていました。採点は、生徒が実際につくったものだけも見ます。“Automated imagery is not evidence of skill,” 最終作品の生成AIによる画像は評価されず、採点者は生徒自身が作った部分だけを採点します。</p>`,
    cam: { target: [ST.rubric - 0.6, 3.4, 0], az: 6, el: 10, dist: 54 }, lit: 'gate', look: {}, scene: 'rubric',
    fig: "文章による証拠の門",
  },
  {
    kicker: '7.4', title: "文章の欄", sub: "作品ごとに5つの欄と、その上限",
    body: `
      <p class="lede">${n}つの作品それぞれについて、5つの短い欄を埋めます。各欄には文字数の上限があり、“including spaces.” です。</p>
      ${tbl(['field', "Selected Works", "Sustained Investigation"], [["アイデアが視覚的に明らか", `${lim('ideas')}`, '—'], ["使用した素材", `${lim('materials')}`, `${M.limit('materials', 'SI')}`], ["使用したプロセス", `${lim('processes')}`, `${M.limit('processes', 'SI')}`], ["デジタルツール", `${lim('digital')}`, `${M.limit('digital', 'SI')}`], ["画像の出典表記", `${lim('citation')}`, `${M.limit('citation', 'SI')}`]])}
      <p>Sustained Investigation との違いは2つあります。Selected Works は、各作品に<b>視覚的に明らかなアイデア</b>を求め、プロセスの欄が短くなっています（${M.limit('processes', 'SI')}文字ではなく${lim('processes')}文字）。Sustained Investigation は、各作品のサイズと、${M.SI.prompt}文字の2つのプロンプトも求めます（第6章）。</p>
      <p>CEDは、採点者が評価するものを述べています。</p>
      ${q("評価の点で最も成功する答えは、提出した作品の画像と明確に関係し、プロンプトに直接かつ十分に応え、作品に示された、素材、プロセス、アイデアの巧みな統合のさらなる証拠を示すものである。答えは、綴り、文法、句読点の正しさでは評価されない。", "CED、Selected Works セクション")}
      <p>図では、各棒がその欄に許される長さまで伸びます。綴りは問われませんが、関連性は問われます。欄は、隣にある作品について、その欄自身のプロンプトに答えなければなりません。</p>`,
    cam: { target: [ST.fields + 0.4, 3.0, 0], az: -4, el: 6, dist: 50 }, lit: 'tracks', look: {}, scene: 'fields',
    fig: "5つの欄と、その上限",
  },
  {
    kicker: '7.4', title: "強い証拠を書く", sub: "具体的で、見えにくく、作品に見えるもの",
    body: `
      <p class="lede">Weak entries are true but say only what a reader can already see. Strong ones name what matters and is harder to see, and point at the work.</p>
      <p>The CED’s own example: a drawing of a tree made with a charred twig on paper found on the ground. Instead of materials “charcoal on paper” and process “drawing,” the artist could write materials “burned twig on found paper” and processes “foraging, burning, recycling, and observational drawing.” As it puts it, “it’s important to make strong connections between visual evidence seen in the work and the words used in writing.”</p>
      <p>The figure types two sets of entries for one hypothetical work, ${M.WORK}:</p>
      ${tbl(['field', 'weak', 'strong'], F.slice(0, 3).map(f => [`${f.name} (${f.max})`, `${M.WEAK[f.key]} <span style="color:var(--muted)">${M.LEN(M.WEAK[f.key])}</span>`, `${M.STRONG[f.key]} <span style="color:var(--muted)">${M.LEN(M.STRONG[f.key])}</span>`]))}
      <ul>
        <li><b>Ideas</b> names an idea a reader can find in the work, not a title or a topic. “A bus stop” is a subject; “waiting as a quiet ritual shared by strangers” is an idea, and the pools of light show it.</li>
        <li><b>Materials</b> are specific substances: “transit maps,” not “paper.”</li>
        <li><b>Processes</b> are what you did, as verbs, including the conceptual choices.</li>
        <li><b>Digital tools</b> names software or devices used, or says none were; <b>image citation</b> names any source (next page).</li>
      </ul>
      <p>You do not need to fill every character: the strong ideas entry uses ${M.LEN(M.STRONG.ideas)} of ${lim('ideas')}. Every word should do work.</p>`,
    cam: { target: [ST.fields + 0.4, 3.4, 0], az: 6, el: 8, dist: 52 }, lit: 'entries', look: {}, scene: 'fields',
    fig: "弱い記入、そして強い記入",
  },
  {
    kicker: '7.4', title: "出典、出典表記、AI", sub: "アーティスティック・インテグリティ：出典を示し、変化させる",
    body: `
      <p class="lede">提出するすべての作品は、生徒自身のオリジナルの創作でなければなりません。すでにあったものを使ったら、クレジットを示し、あなたが変化させなければなりません。</p>
      <p>提出するとき、あなたはこう宣言します。“I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.” “preexisting photographs, images, or works of any kind” を使った作品は、次のどちらも満たさなければなりません。</p>
      <ul>
        <li>“Give full credit to any preexisting work”（<b>画像の出典表記</b>の欄、最大${lim('citation')}文字）。</li>
        <li>“Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>
      <p>図では、出典を示した元の写真（青）が、帯状に切られ、ずらされ、広げられ、上から描き込まれます（赤）。変化は、文章で言うだけでなく、作品そのものに見えています。</p>
      <p><b>AI</b>について、2026年の採点ガイドラインは次のように定めています。</p>
      ${tbl(['allowed', "認められない"], [["制作過程の初期段階での生成AI：リサーチ、アイデア出し、練習、実験、見直し", "提出する最終作品をつくるための生成AI"], ["自分の画像を編集するための、どの段階でも使える生成を伴わないAI", "最終作品の編集ソフトに組み込まれた生成機能：“Any AI feature that generates or inserts new content … is treated as generative.”"]])}
      <p>既存の画像には “imagery generated by tools or systems” も含まれます。これも出典を示し、見てわかるように変化させなければなりません。出典のクレジットを示さないことや最終作品に生成AIを使うことは、得点の取り消しにつながることがあります。また、同じ作品を複数の AP Art and Design ポートフォリオに提出してはいけません。</p>`,
    cam: { target: [ST.source - 0.4, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'transform', look: {}, scene: 'source',
    fig: "出典を示し、変化させたもの",
  },
  {
    kicker: '7.5', title: "講評", sub: "記述、分析、解釈、評価",
    body: `
      <p class="lede">Critique is looking at a work in a fixed order, from what is there to what it is worth. The same habits write your fields and judge your five.</p>
      <ul>
        <li><b>Describe</b>: “using words to communicate relevant information” (rubric terms). Point out and list the components, as the CED keeps saying: a red circle, three gray bars, a blue square.</li>
        <li><b>Analyze</b>: how the components interact (“analyzing interactions of components”). The red circle contrasts with the gray bars; the square balances the circle across the diagonal.</li>
        <li><b>Interpret</b>: “Interpretation is understanding based on personal experiences and perspectives”. Three viewers in the figure read the same work three ways. The CED counts the maker as a viewer too.</li>
        <li><b>Evaluate</b>: “using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work”. For the AP portfolio the criteria are the rubric’s.</li>
      </ul>
      <p>The CED’s method for evaluating: identify the components; focus on one and its visual connections to the others; ask whether the relationships are “clear and strong,” and whether other viewers read them the same way; consider how they could be strengthened to show synthesis; and identify specific skills, for example “how color is skillfully used to emphasize shapes that are integral to a graphic design concept.” Describing skills that way, with visual evidence, is what the course asks for.</p>
      <p><b>Feedback</b> is “information about how someone responds to a work,” spontaneous or structured, spoken, written or nonverbal; “ideally, feedback is constructive (useful).” Evaluative claims, by you or a viewer, “should be supported by visual evidence within the work.”</p>`,
    cam: { target: [ST.critique + 1.2, 2.8, 1], az: -6, el: 8, dist: 56 }, lit: 'describe', look: {}, scene: 'critique',
    fig: "4つの見方",
  },
  {
    kicker: '7.5', title: "コンテクストと提示", sub: "いつ、どこで、どのように、なぜ、誰によって。見る人への作品の見せ方",
    body: `
      <p class="lede">The same work means different things in different places and to different people. That is context, and presenting is choosing it.</p>
      ${q("コンテクストとは、作品がいつ、どこで、どのように、なぜ、誰によってつくられ、見られたかという情報である。コンテクストは、つくり手と見る人が作品をどう解釈するかに影響する。", 'CED')}
      <p>The course asks you to describe how materials, processes and ideas relate to context. One part of context is <b>art and design traditions</b>: comparing your materials, processes and ideas with those of other makers, “from the artist or designer working next to them to prehistoric cave painters,” and deciding “whether to align with or challenge those traditions.” Documenting those influences “can demonstrate integrity by acknowledging references and influences.”</p>
      <p><b>Presenting</b> is a set of decisions: “what to show, when to show it, how to show it, and to whom it is shown,” and “different ways of presenting work can lead to different interpretations—even for the artist or designer who made the work.” It can be:</p>
      <ul>
        <li><b>informal</b>: work in progress, with questions to get feedback on one component;</li>
        <li><b>formal</b>: a collection of finished works shown publicly to many viewers, perhaps with information about materials, processes and ideas.</li>
      </ul>
      <p>Showing work and recording what viewers say (what was shown, why, how and to whom, and how they read it) “can inform thinking and making.” For the exam, the portfolio is the presentation: the CED notes that the writing is part of it too.</p>`,
    cam: { target: [ST.critique, 3.0, 1], az: 6, el: 10, dist: 56 }, lit: 'context', look: { ctx: 1 }, scene: 'critique',
    fig: "つくられ、見られる",
  },
  {
    kicker: '7.6', title: "2次元作品の撮影", sub: "均一な光、レンズに正対、縁までトリミング",
    body: `
      <p class="lede">採点者が見るのは、あなたの画像だけです。暗く、傾き、散らかった写真のよい作品は、その写真が示す内容で採点されます。</p>
      ${q("アートとデザインの作品と、ポートフォリオ用の制作過程の記録をデジタルで撮影するときは、各画像の明るさ、ピント、全体の鮮明さを確認し、見やすさを確保することが重要である。", 'CED')}
      <p>CEDは、助けにならないものとして、${M.BAD_IMAGES.slice(0, -1).join(', ')}の画像や、${M.BAD_IMAGES.at(-1)}のある画像を挙げています。この図は、仮想の${M.PHOTO.W} × ${M.PHOTO.H}インチの作品で、よくある対処法を順に見ていきます。</p>
      <ul>
        <li><b>均一な光。</b>左から${M.PHOTO.ANG}°、中心から${M.PHOTO.L}インチの位置に置いた1つのランプでは、遠い縁に届く光は、近い縁に届く光の${pc(M.ONE_LAMP)}になります（逆二乗の法則と角度の効果）。右に同じランプをもう1つ置くと、どの点も中心の約${pc(M.TWO_LAMP - 1)}以内になります。窓からの拡散した日光（直射日光を避けたもの）も使えます。</li>
        <li><b>レンズに正対。</b>作品を${M.PHOTO.tilt}°傾けて${M.PHOTO.cam}インチ離れたカメラで撮ると、遠い縁は近い縁より${pc(1 - M.KEY)}狭くなります。これが台形ゆがみです。カメラは作品の中心線上に置き、レンズを表面と平行にします。</li>
        <li><b>縁までトリミング。</b>フレームいっぱいに撮り、壁、イーゼル、自分の手をトリミングで切り落とします。気を散らす背景はなしです。</li>
        <li><b>色が正確で、ピントが合っている。</b>写真を実物の見え方に合わせ（ホワイトバランス、フィルターなし）、シャープに保ちます。あなたは、画像が “accurately represent my actual work.” であることを宣言します。</li>
      </ul>
      <p>CEDのファイルについての助言：高解像度のファイルで編集し、AP Digital Portfolio の仕様（apstudents.org/digitalportfolio に掲載）を満たすコピーを保存し、画像を “in more than one location.” に保管します。</p>`,
    cam: { target: [ST.photo + 6.5, 2.6, 3], az: 6, el: 22, dist: 76 }, lit: 'lamps', look: {}, scene: 'photo',
    fig: "光、角度、トリミング",
  },
  {
    kicker: '7.7', title: "ポートフォリオが得点になるまで", sub: "重みづけされた2つのセクション、採点者、2025年の得点",
    body: `
      <p class="lede">各セクションにそれぞれ得点がつき、2つは重みづけされて、1から5の1つのAPスコアになります。</p>
      ${tbl(['part', "セクション内での重み", "APスコアに占める割合"], [...M.SI_ROWS.map(r => [`Sustained Investigation、行${r.key}：${r.name}`, `${r.w}%`, `${M.ofTotal(r.w)}%`]), ["Selected Works（総合的な1つの得点、1–5）", '—', `${M.SW.weight}%`]])}
      <p>つまり、Selected Works は Sustained Investigation のどの1つの行より重みがあります。行BやCの${M.ofTotal(SIR('B').w)}%に対して${M.SW.weight}%です。</p>
      <p><b>採点者。</b>ポートフォリオは、大学の教員と、専門のAP教員が採点します。両方のセクションで、“multiple readers independently score student work”（各セクションは少なくとも${M.READERS}人の採点者が読みます）。得点が食い違った場合は、“an experienced reading leader adjudicates and assigns a final score.” 得点は “are weighted and converted into a composite AP score on a 1–5 scale.” APの得点は基準にもとづく絶対評価で、相対評価ではありません。</p>
      <p><b>2025年の得点</b>、AP 2-D Art and Design（${M.N2025.toLocaleString('en-US')}人の生徒）：</p>
      ${tbl(["APスコア", ...M.DIST.map(d => d.s)], [['students', ...M.DIST.map(d => `${d.p}%`)]])}
      <p>${M.PASS}%が3以上でした。いちばん多かった得点は3でした。</p>`,
    cam: { target: [ST.score - 3, 3.0, 0], az: -4, el: 6, dist: 58 }, lit: 'weights', look: {}, scene: 'score',
    fig: "重みと2025年の得点",
  },
  {
    kicker: '7.8', title: "5つを選ぶ", sub: "最も強い統合、最も強いスキル、見えるアイデア",
    body: `
      <p class="lede">たぶん、枠よりも完成作品のほうが多いでしょう。ルーブリックが評価するものを最もよく示す${n}つを選びます。セットとしていっしょに採点されるからです。</p>
      <ul>
        <li><b>まず統合。</b>水準5は、“evident and demonstrate synthesis” の関係を求めます。素材とアイデアが互いに無関係な美しい作品は、低い水準の証拠になります。</li>
        <li><b>スキル。</b>よい水準から高度な水準の2次元スキル、つまり要素と原理の明確なコントロールをもつ作品を選びます。</li>
        <li><b>見えるアイデア。</b>CEDは “visual evidence of the written idea in all five works” を求めます。アイデアがどこに表れているか指し示せないなら、別の作品を選ぶか、文章を書き直しましょう。</li>
        <li><b>一貫性。</b>得点は、証拠の優勢、つまり半分より多いかどうかに従います。強い作品が4つで弱い作品が1つなら、証拠の大半は強く、3つと2つなら、多数派は1つの作品にかかります。多様性のために作品を足すより、最も弱いものを入れ替えましょう。</li>
        <li><b>関連させるかどうか</b>はあなたが決めます。どちらも認められています。関連したセットは幅を示せ、関連していないセットは作品ごとに独り立ちしなければなりません。</li>
        <li><b>それから文章。</b>すべての欄、${n}つすべての作品で、素材、プロセス、アイデアを明らかにします。それがなければ、セットは2点で止まります。</li>
      </ul>
      <p>この図は、仮想の候補${M.POOL.length}つを振り分け、それぞれにスキルと統合の水準のラベルがつきます。両方が最も強く、アイデアが見える${n}つが壁へ上がります。Selected Works には、Sustained Investigation の作品を含めてもかまいません。${M.DEADLINE}までに、撮影と文章を書く時間を残しておきましょう。</p>`,
    cam: { target: [ST.choose, 2.8, 1], az: -4, el: 14, dist: 58 }, lit: 'chosen', look: {}, scene: 'choose',
    fig: "10の候補から5つを選ぶ",
  },
];

const fieldOf = s => M.fieldsAt(M.U(s, 'fields'));
const cs = s => M.caseAt(s);
export const PLATES = {
  works: { text: `${n}つの Selected Works：それぞれ完成作品で、ほかとあわせて1つのセットとして採点される。`, facts: s => [['now', `${n}点中の作品${M.cycle(s, 'wall', n).k + 1}`], ["セクションの重み", `${M.SW.weight}%`]] },
  motif: { text: "共通のモチーフ：赤い円が3つの作品を結びつけている。残りの2つは関連しておらず、セットは組み合わせになっている。CEDはこれを認めている。", facts: () => [['allowed', "関連している、関連していない、または両方"]] },
  cards: { text: "各作品の横にある文章による証拠：視覚的に明らかなアイデア、素材、プロセス、デジタルツール、画像の出典表記。", facts: () => F.map(f => [f.name, `${f.max} characters`]) },
  mat: { text: `素材：${M.MPI[0].def}。`, facts: () => [["文章の欄", `${lim('materials')} characters`]] },
  proc: { text: `プロセス：${M.MPI[1].def}。`, facts: () => [["文章の欄", `${lim('processes')} characters`]] },
  idea: { text: `アイデア：${M.MPI[2].def}。`, facts: () => [["文章の欄", `${lim('ideas')} characters`]] },
  links: { text: "構成要素の間の目に見えるつながり：作品は関連しているが、各部分はまだ取り出せる。", facts: () => [["ルーブリックの水準", "3から4：明らか"]] },
  whole: { text: "統合：“coalescence/integration of materials, processes, and ideas.” 組み合わせた効果は、部分よりも大きい。", facts: s => [['now', M.STAGES[M.synthStage(M.U(s, 'synth'))]], ["ルーブリックの水準", '5']] },
  rubric: { text: "ルーブリック：行A（文章による証拠）、B（2次元のスキル）、C（素材、プロセス、アイデア）。列は5つの得点。赤：証拠のある場所。", facts: s => [['case', cs(s).text], ['score', `${cs(s).score}`]] },
  gate: { text: "判断の規則A：素材、プロセス、アイデアを明らかにしていない文章は、得点1と2だけを残す。完全に無関係な文章は、得点を2に抑える。", facts: s => [['writing', M.WRITTEN[cs(s).written]], ['capped', cs(s).capped ? 'yes' : 'no']] },
  score: { text: "得点：視覚的な証拠のある場所。ただし、文章による証拠の規則が抑える場合を除く。", facts: s => [["視覚的な証拠", `${cs(s).level}`], ['score', `${cs(s).score}`]] },
  tracks: { text: "各欄の上限、スペースを含む文字数。", facts: () => F.map(f => [f.name, `${f.max}`]) },
  entries: { text: `仮想の1つの作品、${M.WORK}の記入。弱い組、そして強い組。`, facts: s => { const p = fieldOf(s), e = p.strong ? M.STRONG : M.WEAK; return [['set', p.strong ? 'strong' : 'weak'], ...F.slice(0, 3).map(f => [f.name, `${M.LEN(e[f.key])} of ${f.max}`])]; } },
  sourceA: { text: "既存の写真。使うことは認められるが、出典を示し、見てわかるように変化させた場合に限る。", facts: () => [['must', "十分なクレジットを示す"]] },
  transform: { text: "生徒の作品：元の写真を帯状に切り、ずらし、広げ、上から描き込んだもの。変化が作品に見える。", facts: () => [['must', "単なる複製を超える"]] },
  cite: { text: "画像の出典表記：出典がどこから来たか、作品自身の欄に書く。", facts: () => [['limit', `${lim('citation')} characters`]] },
  workC: { text: "仮想の生徒作品：明るいボード上の赤い円、3本の灰色の棒、青い四角。", facts: () => [['components', "3つの形"]] },
  describe: { text: "記述する：そこにあるものを指し示して並べる。まだ判断はしない。", facts: () => [['found', "赤い円、灰色の棒、青い四角"]] },
  analyze: { text: "分析する：構成要素がどう作用し合うか。コントラスト（灰色に対する赤）とバランス（円に対する四角）。", facts: () => [['principles', "コントラスト、バランス、反復"]] },
  viewers: { text: "解釈する：見る人は自分の経験を通して作品を読む。つくり手も見る人の一人。", facts: () => [['readings', "3人、すべて違う"]] },
  criteria: { text: "評価する：視覚的な証拠を使って、作品を基準と比べる。ポートフォリオでは、ルーブリックの基準。", facts: () => [['criteria', "統合、2次元のスキル、明らかなアイデア"]] },
  context: { text: "コンテクスト：作品がいつ、どこで、どのように、なぜ、誰によってつくられ、見られたか。", facts: () => M.CONTEXT.map(c => [c, "つくられ・見られる"]) },
  workP: { text: `壁にかけた仮想の${M.PHOTO.W} × ${M.PHOTO.H}インチの作品。灰色の濃淡は、各部分がどれだけ光を受けるかを示す。`, facts: s => { const p = M.photoU(M.U(s, 'photo')); return [["ランプ点灯", p.two > 0.5 ? '2' : '1'], ['tilt', `${Math.round(M.PHOTO.tilt * p.tilt)}°`]]; } },
  lamps: { text: `中心から${M.PHOTO.L}インチ、${M.PHOTO.ANG}°の位置に左右1つずつ置いた、そろいの2つのランプ。`, facts: () => [["1つのランプ：遠い縁", `近い縁の${pc(M.ONE_LAMP)}`], ["2つのランプ：縁", `中心の${pc(M.TWO_LAMP)}`]] },
  camera: { text: `作品の中心線上、${M.PHOTO.cam}インチ離れたカメラ。レンズは表面と平行。`, facts: () => [[`${M.PHOTO.tilt}°傾けた`, `遠い縁の幅は${pc(M.KEY)}`]] },
  photo: { text: "カメラが記録するもの。最後に作品の縁までトリミングし、周りの壁を残さない。", facts: s => [['now', M.photoStep(M.U(s, 'photo'))]] },
  weights: { text: `APスコアの重み：Selected Works ${M.SW.weight}%。Sustained Investigation の4つの行は${M.SI_ROWS.map(r => `${M.ofTotal(r.w)}%`).join(', ')}。`, facts: () => [["Selected Works", `${M.SW.weight}%`], ["Sustained Investigation", `${M.SI.weight}%`]] },
  readers: { text: `採点者：各セクションは少なくとも${M.READERS}人が個別に読む。得点が食い違った場合は、リーディング・リーダーが調整する。`, facts: () => [["セクションごとの採点者", `少なくとも${M.READERS}`]] },
  dist: { text: `AP 2-D Art and Design、2025年：${M.N2025.toLocaleString('en-US')}人の生徒。赤：3以上の得点。`, facts: () => M.DIST.map(d => [`score ${d.s}`, `${d.p}%`]) },
  pool: { text: "テーブルに残った候補：スキルや統合が弱い、またはアイデアが作品に表れていない。", facts: () => [['candidates', `${M.POOL.length}`]] },
  chosen: { text: `選ばれた${n}つ：スキルと統合がともに最も強く、それぞれアイデアが見える。`, facts: () => M.CHOSEN.map(i => [`work ${i + 1}`, `スキル${M.POOL[i].skill} · 統合${M.POOL[i].mpi}`]) },
};
